// Community identity (install token + local display name) lives in raw
// chrome.storage.local keys, outside Config.local, so settings export/import
// used to drop it: reinstall + import meant a new token and a new anonymous
// name (issue #5). These helpers carry the identity keys through the local
// ("OtherData") export under a dedicated field.

export const COMMUNITY_IDENTITY_FIELD = "__communityIdentity";

const TOKEN_KEY = "bsbCommunityInstallToken";
const TOKEN_KEY_PREFIX = "bsbCommunityInstallToken:";
const NAME_KEY_PREFIX = "communityLocalName:";
const TOKEN_PATTERN = /^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/;
const MAX_NAME_LENGTH = 128;

export function isCommunityIdentityKey(key: string): boolean {
    return key === TOKEN_KEY || key.startsWith(TOKEN_KEY_PREFIX) || key.startsWith(NAME_KEY_PREFIX);
}

function isValidIdentityEntry(key: string, value: unknown): value is string {
    if (typeof value !== "string") return false;
    if (key === TOKEN_KEY || key.startsWith(TOKEN_KEY_PREFIX)) return TOKEN_PATTERN.test(value);
    if (key.startsWith(NAME_KEY_PREFIX)) return value.length > 0 && value.length <= MAX_NAME_LENGTH;
    return false;
}

// Picks the valid identity entries out of a storage snapshot.
export function pickCommunityIdentity(storage: Record<string, unknown>): Record<string, string> {
    const identity: Record<string, string> = {};
    for (const [key, value] of Object.entries(storage)) {
        if (isValidIdentityEntry(key, value)) identity[key] = value;
    }
    return identity;
}

// Validates an identity object from an imported file. Anything malformed is
// dropped rather than failing the whole import.
export function validateCommunityIdentity(input: unknown): Record<string, string> {
    if (typeof input !== "object" || input === null || Array.isArray(input)) return {};
    return pickCommunityIdentity(input as Record<string, unknown>);
}

// Reads the identity keys currently in local storage, for export.
export async function readCommunityIdentity(): Promise<Record<string, string>> {
    const all = await chrome.storage.local.get(null);
    return pickCommunityIdentity(all ?? {});
}

// Returns a copy of a local-storage export with the identity attached.
// Exports without any identity stay byte-identical to the old format.
export function attachCommunityIdentity(
    localExport: Record<string, unknown>,
    identity: Record<string, string>
): Record<string, unknown> {
    if (Object.keys(identity).length === 0) return localExport;
    return { ...localExport, [COMMUNITY_IDENTITY_FIELD]: identity };
}

// Splits an imported local config into the Config.local entries and the
// validated identity. Old exports have no identity field and pass through.
export function extractCommunityIdentity(parsed: Record<string, unknown>): {
    config: Record<string, unknown>;
    identity: Record<string, string>;
} {
    const { [COMMUNITY_IDENTITY_FIELD]: rawIdentity, ...config } = parsed;
    return { config, identity: validateCommunityIdentity(rawIdentity) };
}
