"""Serve the published anonymous snapshot to a local BilibiliSponsorBlock client."""
import argparse
import csv
import hashlib
import io
import json
import re
import sqlite3
import sys
import threading
import zipfile
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import parse_qs, urlsplit


SNAPSHOT = "2026-11-22"
DIGEST = "9d460cec64b5484771dd057c2780b126a8194afec86f80863bc795f8d608a1dc"
LICENSE = "https://creativecommons.org/licenses/by-nc-sa/4.0/"
SOURCE = "https://github.com/yingluom/BilibiliSponsorBlock/releases/tag/data-2026-11-22"
FIELDS = ["videoID", "cid", "startTime", "endTime", "category"]


def load_snapshot(archive, db):
    # Hash and import from the same open file. Only the published anonymous
    # export has this digest. Never extract archive members to disk.
    with archive.open("rb") as stream:
        digest = hashlib.sha256()
        for block in iter(lambda: stream.read(1024 * 1024), b""):
            digest.update(block)
        if digest.hexdigest() != DIGEST:
            raise ValueError("Expected the anonymous data-2026-11-22 release ZIP (SHA-256 mismatch)")
        stream.seek(0)
        with zipfile.ZipFile(stream) as bundle:
            with bundle.open(f"public-skip-segments-{SNAPSHOT}.csv") as member:
                rows = csv.reader(io.TextIOWrapper(member, encoding="utf-8", newline=""))
                if next(rows, None) != FIELDS:
                    raise ValueError("Unexpected CSV header")
                schema = Path(__file__).resolve().parents[1] / "worker" / "schema.sql"
                db.executescript(schema.read_text(encoding="utf-8"))
                db.execute(
                    "CREATE TABLE segment_prefixes ("
                    "prefix TEXT NOT NULL, videoID TEXT NOT NULL, cid TEXT NOT NULL,"
                    "startTime REAL NOT NULL, endTime REAL NOT NULL, category TEXT NOT NULL)"
                )
                prefix_cache = {}
                def iter_rows():
                    for row in rows:
                        bv = row[0]
                        prefix = prefix_cache.get(bv)
                        if prefix is None:
                            prefix = hashlib.sha256(bv.encode("utf-8")).hexdigest()[:4]
                            prefix_cache[bv] = prefix
                        yield row, (prefix, bv, row[1], float(row[2]), float(row[3]), row[4])

                with db:
                    batch_public = []
                    batch_prefix = []
                    for pub_row, pre_row in iter_rows():
                        batch_public.append(pub_row)
                        batch_prefix.append(pre_row)
                        if len(batch_public) >= 10000:
                            db.executemany("INSERT INTO public_segments VALUES (?,?,?,?,?)", batch_public)
                            db.executemany("INSERT INTO segment_prefixes VALUES (?,?,?,?,?,?)", batch_prefix)
                            batch_public.clear()
                            batch_prefix.clear()
                    if batch_public:
                        db.executemany("INSERT INTO public_segments VALUES (?,?,?,?,?)", batch_public)
                        db.executemany("INSERT INTO segment_prefixes VALUES (?,?,?,?,?,?)", batch_prefix)
                db.execute("CREATE INDEX idx_segment_prefixes_prefix ON segment_prefixes(prefix)")
    db.execute("PRAGMA query_only=ON")
    return db.execute("SELECT COUNT(*) FROM public_segments").fetchone()[0]


def segment_uuid(bv, cid, start, end, category):
    payload = json.dumps([bv, cid, start, end, category], separators=(",", ":"), ensure_ascii=False)
    return hashlib.sha256(payload.encode("utf-8")).hexdigest()


def group_prefix_rows(rows):
    grouped = {}
    for row in rows:
        key = (row["videoID"], row["cid"])
        bucket = grouped.setdefault(key, {"videoID": row["videoID"], "cid": row["cid"], "segments": []})
        bucket["segments"].append({
            "segment": [row["startTime"], row["endTime"]],
            "cid": row["cid"],
            "category": row["category"],
            "actionType": "skip",
            "UUID": segment_uuid(row["videoID"], row["cid"], row["startTime"], row["endTime"], row["category"]),
        })
    return list(grouped.values())


class LocalMirror(ThreadingHTTPServer):
    def get_request(self):
        conn, address = super().get_request()
        conn.settimeout(3)
        return conn, address


class Handler(BaseHTTPRequestHandler):
    def log_request(self, code="-", size="-"):
        pass  # BV and CID stay out of console logs.

    def reply(self, status, data):
        body = json.dumps(data, separators=(",", ":"), ensure_ascii=False).encode()
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "public, max-age=300" if status == 200 else "no-store")
        self.send_header("Link", f'<{LICENSE}>; rel="license"')
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, HEAD, OPTIONS")
        if status == 405:
            self.send_header("Allow", "GET, HEAD, OPTIONS")
        self.end_headers()
        if self.command != "HEAD":
            self.wfile.write(body)

    def do_OPTIONS(self):
        self.send_response(204)
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, HEAD, OPTIONS")
        self.send_header("Access-Control-Max-Age", "86400")
        self.end_headers()

    def do_HEAD(self):
        self.do_GET()

    def do_GET(self):
        url = urlsplit(self.path)
        path = re.sub(r"^/readonly(?=/|$)", "", url.path) or "/"
        if path == "/api/ready":
            self.reply(200, {"ready": True, "readOnly": True, "snapshot": SNAPSHOT})
        elif path == "/license":
            self.reply(200, {
                "attribution": "BilibiliSponsorBlock / 小电视空降助手及其社区贡献者",
                "license": "CC BY-NC-SA 4.0", "licenseUrl": LICENSE,
                "snapshot": SNAPSHOT, "source": SOURCE,
            })
        elif path == "/api/stats":
            with self.server.lock:
                row = self.server.db.execute(
                    "SELECT COUNT(*) AS segments, COUNT(DISTINCT videoID) AS videos, "
                    "COUNT(DISTINCT videoID || ':' || cid) AS parts FROM public_segments"
                ).fetchone()
            self.reply(200, {
                "snapshot": SNAPSHOT, "readOnly": True, "license": "CC BY-NC-SA 4.0",
                "segments": row["segments"], "videos": row["videos"], "parts": row["parts"],
            })
        elif re.fullmatch(r"/api/skipSegments/[a-f0-9]{4}", path):
            prefix = path[-4:]
            with self.server.lock:
                rows = self.server.db.execute(
                    "SELECT videoID, cid, startTime, endTime, category FROM segment_prefixes "
                    "WHERE prefix = ? ORDER BY videoID, cid, startTime, endTime, category", (prefix,)
                ).fetchall()
            self.reply(200, group_prefix_rows(rows))
        elif path == "/api/segments":
            try:
                params = parse_qs(url.query, keep_blank_values=True, max_num_fields=2)
                bv, = params.get("bv", [])
                cid, = params.get("cid", [])
                if not re.fullmatch(r"BV[0-9A-Za-z]{10}", bv) or not re.fullmatch(r"[1-9][0-9]{0,19}", cid):
                    raise ValueError
            except ValueError:
                self.reply(400, {"error": "valid_bv_and_cid_required"})
                return
            with self.server.lock:
                rows = self.server.db.execute(
                    "SELECT videoID, startTime, endTime, category FROM public_segments "
                    "WHERE videoID = ? AND cid = ? ORDER BY startTime, endTime, category", (bv, cid)
                ).fetchall()
            self.reply(200, [dict(row) for row in rows])
        else:
            self.reply(404, {"error": "not_found"})

    def reject_write(self):
        self.reply(405, {"error": "read_only"})

    do_POST = do_PUT = do_DELETE = do_PATCH = reject_write


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("archive", type=Path, help="public-skip-segments-2026-11-22.zip")
    parser.add_argument("--host", default="127.0.0.1", help="Bind address (default 127.0.0.1; use 0.0.0.0 for LAN/NAS)")
    parser.add_argument("--port", type=int, default=8765)
    args = parser.parse_args()
    if not 1 <= args.port <= 65535:
        parser.error("--port must be between 1 and 65535")
    db = sqlite3.connect(":memory:", check_same_thread=False)
    db.row_factory = sqlite3.Row
    try:
        count = load_snapshot(args.archive, db)
        with LocalMirror((args.host, args.port), Handler) as server:
            server.db = db
            server.lock = threading.Lock()
            display_host = "127.0.0.1" if args.host == "0.0.0.0" else args.host
            print(f"{count} segments ready at http://{display_host}:{args.port}/readonly", flush=True)
            server.serve_forever()
    except KeyboardInterrupt:
        pass
    except (ValueError, OSError, sqlite3.Error, zipfile.BadZipFile) as exc:
        sys.exit(str(exc))
    finally:
        db.close()


if __name__ == "__main__":
    main()
