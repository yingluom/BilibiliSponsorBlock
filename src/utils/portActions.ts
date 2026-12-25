import Config from "../config";
import { getEffectiveServers } from "../config/serverPreferences";
import type { FetchResponse } from "../requests/type/requestType";
import { FIREFOX_DATA_PERMISSION_PREFIX } from "./firefoxDataPermissions";

export function portService(): "legacy" | "community" | "readonly" {
    if (Config.config.testingServer) return "legacy";
    const address = getEffectiveServers().primary;
    if (address.endsWith("/readonly")) return "readonly";
    return address.endsWith("/community") ? "community" : "legacy";
}

// Only send known localization keys to the UI, never arbitrary server responses.
export function portErrorKey(error: unknown): string {
    const { status, responseText } = (error ?? {}) as Partial<FetchResponse>;
    if (status === 429) return "segmentRateLimited";
    if (status === 403 && responseText === FIREFOX_DATA_PERMISSION_PREFIX + "authenticationInfo") {
        return "firefoxContributionPermissionRequired";
    }
    if (status === 409 || status === 404) return "portChanged";
    if (status === 422) {
        try {
            if (JSON.parse(responseText)?.error === "no_matching_segments") return "portNoSegments";
        } catch { /* A legacy server may respond with plain text. */ }
        return "portMismatch";
    }
    if (status === 0 && responseText === "COMMUNITY_TIMEOUT") return "communityTimeout";
    if (status === 0 && responseText === "COMMUNITY_UNREACHABLE") return "communityUnreachable";
    if (status === 0 && responseText === "COMMUNITY_STORAGE_UNAVAILABLE") return "communityStorageUnavailable";
    return "portFailed";
}
