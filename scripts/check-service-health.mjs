import { appendFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { apiBase, checkServices, healthWindow } from "../site/health-check.mjs";

export function inspectHistory(payload, now = Date.now()) {
    const { ok, failed, missing, passed } = healthWindow(payload, now);
    return { ok, failed, missing, passed };
}

export async function checkHistory(request = fetch) {
    const response = await request(apiBase + "healthHistory", {
        credentials: "omit", referrerPolicy: "no-referrer", cache: "no-store",
        redirect: "error", signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) throw Error("History HTTP " + response.status);
    return inspectHistory(await response.json());
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
    const [live, history] = await Promise.all([
        checkServices(),
        checkHistory().catch(() => null),
    ]);
    console.table(live);
    const summary = [
        "### 公网与服务端自检",
        "公网通过 " + live.filter(result => result.ok).length + " / " + live.length + " 项。",
        history ? "最近 48 个时段通过 " + history.passed + " 次，异常 " + history.failed +
            " 次，缺少 " + history.missing + " 次。" : "无法读取有效自检记录。",
    ].join("\n\n");
    console.log(summary);
    if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, summary + "\n");
    if (!history?.ok || live.some(result => !result.ok)) {
        if (!history?.ok) console.error("::error::Latest scheduled Worker check is missing, invalid or failed");
        process.exitCode = 1;
    } else if (history.failed || history.missing) {
        console.warn("::warning::Latest checks passed, but the 24-hour history has failures or gaps");
    }
}
