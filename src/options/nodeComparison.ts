import { readResponseText } from "../requests/readResponseText";
import { uiMessage } from "../utils/uiLocale";
import { getEffectiveServers } from "../config/serverPreferences";

type Probe = { ms: number | null; problem?: string; readOnly?: boolean };
type Result = { address: string; readiness: number | null; lookup: number | null; issue?: string; readOnly?: boolean };

async function measure(url: string, check: (text: string) => Partial<Probe>): Promise<Probe> {
    const start = performance.now();
    try {
        const response = await fetch(url, {
            credentials: "omit", referrerPolicy: "no-referrer", cache: "no-store",
            redirect: "error", signal: AbortSignal.timeout(6000),
        });
        if (!response.ok) {
            await response.body?.cancel();
            return { ms: null, problem: response.status === 429 ? "nodeLimited" : "HTTP " + response.status };
        }
        const text = await readResponseText(response, 512 * 1024);
        const result = check(text);
        return { ms: result.problem && result.problem !== "nodeSampleEmpty" ? null : Math.round(performance.now() - start), ...result };
    } catch (error) {
        const timeout = error instanceof Error && ["TimeoutError", "AbortError"].includes(error.name);
        return { ms: null, problem: timeout ? "nodeSlow" : error instanceof TypeError ? "nodeNoConnection" : "nodeSampleInvalid" };
    }
}

function ready(text: string): Partial<Probe> {
    if (text.trim() === "OK") return {};
    const payload = JSON.parse(text);
    return payload?.ready === true ? { readOnly: payload.readOnly === true } : { problem: "nodeNotReady" };
}

function validateSample(text: string, exact: boolean): Partial<Probe> {
    const rows = JSON.parse(text);
    const invalid = { problem: "nodeSampleInvalid" };
    const empty = { problem: "nodeSampleEmpty" };
    if (!Array.isArray(rows)) return invalid;
    if (!rows.length) return empty;
    const valid = (start: number, end: number, action: string) => Number.isFinite(start) && start >= 0 && Number.isFinite(end) &&
        (action === "poi" ? end === start : action === "full" ? start === 0 && end === 0 : end > start);
    if (exact) {
        return rows.every(row => row?.videoID === "BV111421b7mp" &&
            (row.cid === undefined || row.cid === "1616064807" || row.cid === 1616064807) &&
            valid(row.startTime, row.endTime, row.actionType)) ? {} : invalid;
    }
    if (!rows.every(row => typeof row?.videoID === "string" && /^BV[a-zA-Z0-9]{10}$/.test(row.videoID) &&
        Array.isArray(row.segments))) return invalid;
    if (rows.every(row => !row.segments.length)) return empty;
    return rows.every(row => row.segments.every((item: { segment: number[]; actionType: string }) =>
        Array.isArray(item?.segment) && item.segment.length === 2 && valid(item.segment[0], item.segment[1], item.actionType))) ? {} : invalid;
}

export async function measureNode(address: string): Promise<Result> {
    const base = new URL(address);
    if (!["http:", "https:"].includes(base.protocol) || base.username || base.password || base.search || base.hash) {
        throw new Error("Invalid node address");
    }
    const prefix = base.href.replace(/\/+$/, "");
    const community = /\/(community|readonly)$/.test(base.pathname.replace(/\/+$/, ""));
    const query = community ? "/api/segments?bv=BV111421b7mp&cid=1616064807" : "/api/skipSegments/0000";
    const [readiness, lookup] = await Promise.all([
        measure(prefix + "/api/ready", ready),
        measure(prefix + query, text => validateSample(text, community)),
    ]);
    return {
        address, readiness: readiness.ms, lookup: lookup.ms, issue: readiness.problem ?? lookup.problem,
        readOnly: readiness.readOnly || prefix.endsWith("/readonly"),
    };
}

function configuredAddresses(): string[] {
    const { primary, mirrors } = getEffectiveServers();
    return [...new Set([primary, ...mirrors])];
}

export function setupNodeComparison(
    button: HTMLButtonElement | null,
    output: HTMLOListElement | null,
    onSelectPrimary?: (address: string) => Promise<boolean> | boolean
) {
    if (!button || !output) return;
    button.addEventListener("click", async () => {
        button.disabled = true;
        output.replaceChildren();
        output.setAttribute("aria-busy", "true");
        try {
            const addresses = configuredAddresses();
            const signature = JSON.stringify(addresses);
            const stale = () => {
                if (signature === JSON.stringify(configuredAddresses())) return false;
                const message = document.createElement("li");
                message.textContent = uiMessage("nodeTestStale");
                output.replaceChildren(message);
                return true;
            };
            const results: Result[] = [];
            // Bound concurrency and keep the configured order when latency ties.
            let next = 0;
            const worker = async () => {
                while (next < addresses.length && !stale()) {
                    const index = next++;
                    const address = addresses[index];
                    try { results[index] = await measureNode(address); }
                    catch { results[index] = { address, readiness: null, lookup: null, issue: "nodeSampleInvalid" }; }
                }
            };
            await Promise.all(Array.from({ length: Math.min(3, addresses.length) }, worker));
            if (stale()) return;
            const score = (r: Result) => !r.issue && r.lookup !== null && r.readiness !== null ? r.lookup : Infinity;
            results.sort((a, b) => score(a) - score(b));
            const fastest = results.find(r => Number.isFinite(score(r)))?.address;
            const time = (ms: number | null) => ms === null ? uiMessage("nodeUnverified") : ms + " ms";
            for (const result of results) {
                const row = document.createElement("li");
                const ok = Number.isFinite(score(result));
                row.dataset.status = ok ? (result.lookup <= 250 ? "fast" : "ok") : "offline";
                if (result.address === fastest) row.dataset.fastest = "true";

                const head = document.createElement("div");
                head.className = "node-timing-head";
                const label = document.createElement("strong");
                label.textContent = result.address;
                head.append(label);
                if (result.address === fastest) {
                    const badge = document.createElement("span");
                    badge.className = "node-timing-badge";
                    badge.textContent = uiMessage("nodeFastest");
                    head.append(badge);
                }

                const meta = document.createElement("div");
                meta.className = "node-timing-meta";
                const timing = document.createElement("span");
                timing.textContent = uiMessage("nodeTiming", [time(result.readiness), time(result.lookup)]);
                if (result.issue) {
                    const reason = result.issue.startsWith("HTTP ") ? result.issue : uiMessage(result.issue);
                    timing.textContent += " · " + reason;
                }
                if (result.readOnly) timing.textContent += " · " + uiMessage("nodeQueryOnly");
                meta.append(timing);

                if (ok && onSelectPrimary && result.address !== getEffectiveServers().primary) {
                    const apply = document.createElement("button");
                    apply.type = "button";
                    apply.className = "server-node-action node-apply-primary";
                    apply.textContent = uiMessage("nodeUsePrimary");
                    apply.addEventListener("click", async () => {
                        if (stale()) return;
                        apply.disabled = true;
                        try {
                            const updated = await onSelectPrimary(result.address);
                            if (updated) {
                                output.querySelectorAll<HTMLButtonElement>(".node-apply-primary").forEach(btn => {
                                    btn.hidden = btn === apply;
                                });
                            }
                        } finally {
                            apply.disabled = false;
                        }
                    });
                    meta.append(apply);
                }
                row.append(head, meta);
                output.append(row);
            }
        } finally {
            output.removeAttribute("aria-busy");
            button.disabled = false;
        }
    });
}
