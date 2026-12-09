import { readResponseText } from "../requests/readResponseText";
import { uiMessage } from "../utils/uiLocale";
import { getEffectiveServers } from "../config/serverPreferences";

async function measure(url: string, validate: (text: string) => boolean): Promise<number | null> {
    const start = performance.now();
    try {
        const response = await fetch(url, {
            credentials: "omit", referrerPolicy: "no-referrer", cache: "no-store",
            redirect: "error", signal: AbortSignal.timeout(6000),
        });
        if (!response.ok) return null;
        const text = await readResponseText(response, 512 * 1024);
        return validate(text) ? Math.round(performance.now() - start) : null;
    } catch {
        return null;
    }
}

function ready(text: string): boolean {
    return text.trim() === "OK" || JSON.parse(text)?.ready === true;
}

export async function measureNode(address: string) {
    const base = new URL(address);
    if (!["http:", "https:"].includes(base.protocol) || base.username || base.password || base.search || base.hash) {
        throw new Error("Invalid node address");
    }
    const prefix = base.href.replace(/\/+$/, "");
    const community = /\/(community|readonly)$/.test(base.pathname.replace(/\/+$/, ""));
    const query = community ? "/api/segments?bv=BV111421b7mp&cid=1616064807" : "/api/skipSegments/0000";
    const [readiness, lookup] = await Promise.all([
        measure(prefix + "/api/ready", ready),
        measure(prefix + query, text => {
            const rows: unknown = JSON.parse(text);
            return Array.isArray(rows) && rows.every(row => community
                ? typeof row?.videoID === "string" && Number.isFinite(row.startTime) && Number.isFinite(row.endTime)
                : typeof row?.videoID === "string" && Array.isArray(row.segments));
        }),
    ]);
    return { address, readiness, lookup };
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
            const { primary, mirrors } = getEffectiveServers();
            const addresses = [...new Set([primary, ...mirrors])];
            const results: Awaited<ReturnType<typeof measureNode>>[] = [];
            for (const address of addresses) {
                try { results.push(await measureNode(address)); }
                catch { results.push({ address, readiness: null, lookup: null }); }
            }
            const score = (r: typeof results[number]) => r.lookup !== null && r.readiness !== null ? r.lookup : Infinity;
            results.sort((a, b) => score(a) - score(b));
            const fastest = results.find(r => Number.isFinite(score(r)))?.address;
            const time = (ms: number | null) => ms === null ? uiMessage("nodeUnverified") : ms + " ms";
            for (const result of results) {
                const row = document.createElement("li");
                const ok = result.readiness !== null && result.lookup !== null;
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
                meta.append(timing);

                if (ok && onSelectPrimary && result.address !== getEffectiveServers().primary) {
                    const apply = document.createElement("button");
                    apply.type = "button";
                    apply.className = "server-node-action node-apply-primary";
                    apply.textContent = uiMessage("nodeUsePrimary");
                    apply.addEventListener("click", async () => {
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
