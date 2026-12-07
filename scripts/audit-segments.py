"""Audit anonymous segment CSV files and optionally export unique rows."""
import argparse
import csv
from decimal import Decimal, InvalidOperation
from pathlib import Path
import tempfile

FIELDS = ["videoID", "cid", "startTime", "endTime", "category"]


def audit(source, target=None):
    seen = set()
    total = 0
    with source.open(encoding="utf-8-sig", newline="") as stream, tempfile.TemporaryFile(
        mode="w+", encoding="utf-8", newline=""
    ) as spool:
        reader = csv.reader(stream)
        if next(reader, None) != FIELDS:
            raise ValueError("Expected the five anonymous segment columns: " + ", ".join(FIELDS))
        writer = csv.writer(spool)
        writer.writerow(FIELDS)
        for row in reader:
            if len(row) != len(FIELDS):
                raise ValueError(f"Unexpected column count at line {reader.line_num}")
            video, cid, start, end, category = row
            try:
                times = Decimal(start), Decimal(end)
            except InvalidOperation as error:
                raise ValueError(f"Invalid timestamp at line {reader.line_num}") from error
            if not all(t.is_finite() for t in times) or not 0 <= times[0] <= times[1]:
                raise ValueError(f"Invalid interval at line {reader.line_num}")
            key = video, cid, *times, category
            total += 1
            if key not in seen:
                seen.add(key)
                if target:
                    writer.writerow(row)
        if target:
            spool.seek(0)
            with target.open("x", encoding="utf-8", newline="") as output:
                import shutil
                shutil.copyfileobj(spool, output)
    return total, len(seen)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("source", type=Path)
    parser.add_argument("--output", type=Path, help="Create a new CSV with exact duplicates removed")
    args = parser.parse_args()
    total, unique = audit(args.source, args.output)
    print(f"rows={total} unique={unique} duplicates={total - unique}")
