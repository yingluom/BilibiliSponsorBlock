import Config from "../config";
import { getEffectiveServers } from "../config/serverPreferences";
import { showMessage } from "../render/MessageNotice";
import { FetchResponse } from "../requests/type/requestType";
import {
    attachCommunityIdentity, communityTokenKey, extractCommunityIdentity, identityFingerprint, identityForServer,
    isCommunityIdentityKey, isCommunityTokenKey, pickCommunityIdentity, readCommunityIdentity, skipHistory, SkipHistory,
} from "../utils/communityIdentity";
import { FIREFOX_DATA_PERMISSION_PREFIX } from "../utils/firefoxDataPermissions";
import { promiseStorage } from "../utils/storage";
import { uiMessage } from "../utils/uiLocale";

type Backup = ReturnType<typeof extractCommunityIdentity>;

function communityBase(): string {
    const base = getEffectiveServers().primary;
    return !Config.config.testingServer && base.endsWith("/community") ? base : "";
}

async function currentIdentity(base: string) {
    if (!base) return {};
    const keys = [communityTokenKey(base), "communityLocalName:" + base];
    return identityForServer(pickCommunityIdentity(await promiseStorage().local.get(keys)), base);
}

export async function importCommunityIdentityToBackground(identity: Record<string, string>, base?: string): Promise<boolean> {
    if (!Object.keys(identity).some(isCommunityTokenKey)) return base === undefined;
    if (base) {
        // During an unpacked update an older worker can still treat this as a
        // full replacement. Keep the other servers intact on those versions too.
        const existing = await readCommunityIdentity();
        delete existing["communityLocalName:" + base];
        identity = { ...existing, ...identity };
    }
    return new Promise(resolve => {
        chrome.runtime.sendMessage({ message: "importCommunityIdentity", identity, base }, applied => {
            resolve(!chrome.runtime.lastError && applied === true);
        });
    });
}

export function downloadBackup(data: Record<string, unknown>, kind: "Config" | "OtherData" | "Identity") {
    const link = document.createElement("a");
    const stamp = new Date().toISOString().slice(0, 19).replace("T", "_").replace(/:/g, ".");
    const url = URL.createObjectURL(new Blob([JSON.stringify(data)], { type: "application/json" }));
    link.href = url;
    link.download = "BilibiliSponsorBlock" + kind + "_" + stamp + ".json";
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 30000);
}

function historyText({ skipCount, minutesSaved }: SkipHistory): string {
    return uiMessage("migrationHistory", [skipCount.toLocaleString(), minutesSaved.toLocaleString(undefined, { maximumFractionDigits: 2 })]);
}

function backupNotice(backup: Backup, base: string): string {
    if (!Object.keys(backup.identity).some(isCommunityTokenKey)) return uiMessage("migrationLegacy");
    return backup.identity[communityTokenKey(base)] ? "" : uiMessage("migrationOtherServer");
}

export function backupConfirmation(backup: Backup): string {
    const history = skipHistory(backup.config);
    const message = Object.keys(backup.identity).some(isCommunityTokenKey)
        ? uiMessage("exportOptionsWarning") : uiMessage("migrationSettingsOnly");
    return [backupNotice(backup, communityBase()), history && historyText(history), message].filter(Boolean).join("\n\n");
}

export function setupIdentityTransfer() {
    const element = (id: string) => document.getElementById(id);
    const button = (id: string) => element(id) as HTMLButtonElement;
    const fingerprint = element("identityFingerprint");
    const stats = element("identityStats");
    const refresh = button("identityRefresh");
    const save = button("identityExport");
    const inspect = button("identityInspect");
    const file = element("identityFile") as HTMLInputElement;
    const preview = element("identityPreview");
    const apply = button("identityApply");
    const restoreHistory = button("historyApply");
    let selection: { base: string; identity: Record<string, string>; history: SkipHistory | null } | undefined;
    let revision = 0;
    let inspection = 0;

    function clearPreview() {
        inspection++;
        selection = undefined;
        preview.textContent = "";
        apply.hidden = restoreHistory.hidden = true;
    }

    async function update(fetchStats = false) {
        const request = ++revision;
        const base = communityBase();
        const key = communityTokenKey(base);
        save.disabled = refresh.disabled = true;
        stats.textContent = "";
        fingerprint.textContent = "…";
        element("identityHistory").textContent = historyText(Config.config);
        try {
            const token = (await currentIdentity(base))[key];
            const code = token ? await identityFingerprint(base, token) : uiMessage(base ? "migrationNoIdentity" : "migrationOtherServer");
            if (request !== revision) return;
            fingerprint.textContent = code;
            if (!token) return;
            save.disabled = false;
            refresh.disabled = false;
            if (!fetchStats) return;
            refresh.disabled = true;
            stats.textContent = "…";
            const result = await new Promise<FetchResponse>(resolve => {
                // Use the same route as the popup so the page works across a
                // rolling update. A current worker also verifies the server.
                chrome.runtime.sendMessage({
                    message: "sendRequest", type: "GET", endpoint: "/api/userInfo", data: {}, existingCommunityBase: base,
                }, response => {
                    resolve(chrome.runtime.lastError ? null : response);
                });
            });
            if (request !== revision) return;
            if (result?.status === 403 && result.responseText === FIREFOX_DATA_PERMISSION_PREFIX + "authenticationInfo") {
                stats.textContent = uiMessage("firefoxContributionPermissionRequired");
                return;
            }
            if (result?.status === 429) {
                stats.textContent = uiMessage("segmentRateLimited");
                return;
            }
            if (result?.status === 0 && result.responseText === "COMMUNITY_STORAGE_UNAVAILABLE") {
                stats.textContent = uiMessage("communityStorageUnavailable");
                return;
            }
            if (!result?.ok) throw new Error();
            const { segmentCount, viewCount, minutesSaved } = JSON.parse(result.responseText);
            if (![segmentCount, viewCount].every(n => Number.isSafeInteger(n) && n >= 0)
                || !Number.isFinite(minutesSaved) || minutesSaved < 0) throw new Error();
            stats.textContent = uiMessage("migrationCounts", [segmentCount.toLocaleString(), viewCount.toLocaleString(),
                minutesSaved.toLocaleString(undefined, { maximumFractionDigits: 2 })]);
        } catch {
            if (request !== revision) return;
            if (save.disabled) fingerprint.textContent = "—";
            stats.textContent = uiMessage(save.disabled ? "communityStorageUnavailable" : "migrationUnavailable");
        } finally {
            if (request === revision) refresh.disabled = save.disabled;
        }
    }

    refresh.onclick = () => void update(true);
    save.onclick = async () => {
        try {
            const identity = await currentIdentity(communityBase());
            if (!Object.keys(identity).length) throw new Error();
            downloadBackup(attachCommunityIdentity({}, identity), "Identity");
        } catch {
            showMessage(uiMessage("migrationUnavailable"), "error");
        }
    };
    inspect.onclick = () => file.click();
    file.onchange = async () => {
        const chosen = file.files?.[0];
        file.value = "";
        if (!chosen) return;
        clearPreview();
        const check = inspection;
        const base = communityBase();
        try {
            const backup = extractCommunityIdentity(JSON.parse(await chosen.text()));
            const identity = identityForServer(backup.identity, base);
            const history = skipHistory(backup.config);
            const token = identity[communityTokenKey(base)];
            let notice = backupNotice(backup, base);
            let canApply = false;
            if (token) {
                const current = await currentIdentity(base).catch(() => null);
                if (check !== inspection) return;
                if (!current) {
                    notice = uiMessage("communityStorageUnavailable");
                } else {
                    // Compare credentials locally, not just the short display code.
                    // An explicit nickname change can still be applied to the same identity.
                    canApply = Object.entries(identity).some(([key, value]) => current[key] !== value);
                    notice = uiMessage("migrationCode") + " " + await identityFingerprint(base, token);
                    if (!canApply) notice += "\n" + uiMessage("migrationSameIdentity");
                }
            }
            if (check !== inspection) return;
            selection = { base, identity: canApply ? identity : {}, history };
            preview.textContent = [notice, history && historyText(history)].filter(Boolean).join("\n");
            apply.hidden = !canApply;
            restoreHistory.hidden = !history;
        } catch {
            if (check === inspection) preview.textContent = uiMessage("incorrectlyFormattedOptions");
        }
    };
    apply.onclick = async () => {
        if (!selection || apply.hidden || !confirm(uiMessage("migrationConfirm"))) return;
        const { base, identity, history } = selection;
        clearPreview();
        inspect.disabled = true;
        try {
            if (base !== communityBase() || !await importCommunityIdentityToBackground(identity, base)) throw new Error();
            showMessage(uiMessage("migrationDone"), "success");
            // A slow statistics request must not delay restoring local history or
            // replace a newer file's preview when the response arrives.
            if (history && !selection && base === communityBase()) {
                selection = { base, identity: {}, history };
                preview.textContent = historyText(history);
                restoreHistory.hidden = false;
            }
            if (base === communityBase()) void update(true);
        } catch {
            showMessage(uiMessage("backupRestoreFailed"), "error");
        } finally {
            inspect.disabled = false;
        }
    };
    restoreHistory.onclick = async () => {
        const history = selection?.history;
        if (!history || !confirm([uiMessage("migrationReplace"), historyText(Config.config) + " → " + historyText(history)].join("\n"))) return;
        inspect.disabled = apply.disabled = restoreHistory.disabled = true;
        try {
            await promiseStorage().sync.set(history);
            if (selection) selection.history = null;
            restoreHistory.hidden = true;
            element("identityHistory").textContent = historyText(history);
            showMessage(uiMessage("migrationDone"), "success");
        } catch {
            showMessage(uiMessage("backupRestoreFailed"), "error");
        } finally {
            inspect.disabled = apply.disabled = restoreHistory.disabled = false;
        }
    };
    Config.configLocalListeners.push(changes => {
        if (!changes.officialServers && !Object.keys(changes).some(isCommunityIdentityKey)) return;
        const base = communityBase();
        if (changes[communityTokenKey(base)] || changes.officialServers) {
            clearPreview();
            void update();
        } else if (changes["communityLocalName:" + base]) {
            clearPreview();
        }
    });
    Config.configSyncListeners.push(changes => {
        if (changes.serverPreferences || changes.testingServer) {
            clearPreview();
            void update();
        } else if (changes.skipCount || changes.minutesSaved) {
            element("identityHistory").textContent = historyText(Config.config);
        }
    });
    void update();
}
