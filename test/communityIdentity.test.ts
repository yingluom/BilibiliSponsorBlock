import {
    attachCommunityIdentity, extractCommunityIdentity, pickCommunityIdentity,
    readCommunityIdentity, validateCommunityIdentity,
} from "../src/utils/communityIdentity";
import { restoreCommunityLocalBackup } from "../src/requests/background-request-proxy";

jest.mock("../src/config", () => ({ __esModule: true, default: {
    ready: Promise.resolve(), config: {}, local: {},
} }));
jest.mock("../src/config/serverPreferences", () => ({
    getEffectiveServers: () => ({ primary: "https://test.invalid" }),
}));
jest.mock("../src/utils/", () => ({ isFirefox: () => false, objectToURI: (url: string) => url }));
jest.mock("../src/utils/firefoxDataPermissions", () => ({
    hasFirefoxDataPermission: async () => true,
}));
jest.mock("../src/requests/serverRouter", () => ({ ServerRouter: class { } }));

const TOKEN = "123e4567-e89b-42d3-a456-426614174000";
const BASE = "https://bili-community-segments-pilot-20261205.young-heart-7bbd.workers.dev/community";

let storage: Record<string, unknown>;

beforeEach(() => {
    storage = {};
    (global as unknown as { chrome: unknown }).chrome = {
        storage: {
            local: {
                get: async (keys: string | string[] | null) => {
                    if (keys === null) return { ...storage };
                    const list = Array.isArray(keys) ? keys : [keys];
                    return Object.fromEntries(list.filter((k) => k in storage).map((k) => [k, storage[k]]));
                },
                set: async (items: Record<string, unknown>) => { Object.assign(storage, items); },
            },
        },
    };
});

test("identity survives export, wipe and import", async () => {
    storage = {
        bsbCommunityInstallToken: TOKEN,
        [`communityLocalName:${BASE}`]: "测试用户",
        [`bsbCommunityInstallToken:https://other.example/community`]: "123e4567-e89b-42d3-a456-426614174001",
        unsubmittedSegments: { BV1test: [] },
        someUnrelatedKey: "keep me out",
    };
    const identity = await readCommunityIdentity();
    expect(identity).toEqual({
        bsbCommunityInstallToken: TOKEN,
        [`communityLocalName:${BASE}`]: "测试用户",
        [`bsbCommunityInstallToken:https://other.example/community`]: "123e4567-e89b-42d3-a456-426614174001",
    });

    // Export file round-trips through JSON, like the real download/upload.
    const exported = attachCommunityIdentity({ unsubmittedSegments: { BV1test: [] } }, identity);
    const parsed = JSON.parse(JSON.stringify(exported));
    const { config, identity: imported } = extractCommunityIdentity(parsed);
    expect(config).toEqual({ unsubmittedSegments: { BV1test: [] } });
    expect(imported).toEqual(identity);

    // Fresh install: storage wiped, import must restore the same identity.
    storage = {};
    expect(await restoreCommunityLocalBackup(parsed)).toBe(true);
    expect(storage.unsubmittedSegments).toEqual({ BV1test: [] });
    expect(await readCommunityIdentity()).toEqual(identity);
});

test("old exports without the identity field import cleanly", async () => {
    const parsed = JSON.parse(JSON.stringify({ unsubmittedSegments: {}, alreadyInstalled: true }));
    const { config, identity } = extractCommunityIdentity(parsed);
    expect(config).toEqual(parsed);
    expect(identity).toEqual({});
    expect(await restoreCommunityLocalBackup(parsed)).toBe(true);
    expect(storage).toEqual(parsed);
});

test("malformed identity entries are dropped, valid ones kept", async () => {
    const identity = validateCommunityIdentity({
        bsbCommunityInstallToken: "not-a-uuid",
        [`bsbCommunityInstallToken:${BASE}`]: TOKEN,
        [`communityLocalName:${BASE}`]: "x".repeat(129),
        "communityLocalName:https://other.example/community": "正常名字",
        userID: "should-not-pass",
        "communityLocalName:": 42,
    });
    expect(identity).toEqual({
        [`bsbCommunityInstallToken:${BASE}`]: TOKEN,
        "communityLocalName:https://other.example/community": "正常名字",
    });
    expect(await restoreCommunityLocalBackup({ __communityIdentity: identity })).toBe(true);
    expect(storage["bsbCommunityInstallToken"]).toBeUndefined();
    expect(storage[`bsbCommunityInstallToken:${BASE}`]).toBe(TOKEN);
});

test("non-object identity input is rejected without touching storage", async () => {
    for (const bad of [null, undefined, "token", 42, [TOKEN]]) {
        expect(validateCommunityIdentity(bad)).toEqual({});
        expect(await restoreCommunityLocalBackup(bad)).toBe(false);
    }
    expect(storage).toEqual({});
});

test("export without identity stays in the old format", () => {
    const localExport = { unsubmittedSegments: {} };
    expect(attachCommunityIdentity(localExport, {})).toEqual(localExport);
    expect(pickCommunityIdentity({ bsbCommunityInstallToken: "bad", other: 1 })).toEqual({});
});

test("exports identity once even when local storage already includes raw identity keys", () => {
    const key = `communityLocalName:${BASE}`;
    const raw = { bsbCommunityInstallToken: TOKEN, [key]: "旧显示名", draft: true };
    expect(attachCommunityIdentity(raw, { bsbCommunityInstallToken: TOKEN, [key]: "新显示名" })).toEqual({
        draft: true,
        __communityIdentity: { bsbCommunityInstallToken: TOKEN, [key]: "新显示名" },
    });
});

test("recognizes legacy raw identity without passing its keys to ordinary config", () => {
    const key = `communityLocalName:${BASE}`;
    expect(extractCommunityIdentity({
        bsbCommunityInstallToken: TOKEN,
        [key]: "旧显示名",
        "bsbCommunityInstallToken:malformed": "invalid-token",
        draft: true,
    })).toEqual({
        config: { draft: true },
        identity: { bsbCommunityInstallToken: TOKEN, [key]: "旧显示名" },
    });
});

test("valid canonical identity takes precedence over conflicting raw keys", () => {
    const newer = "123e4567-e89b-42d3-a456-426614174002";
    const key = `communityLocalName:${BASE}`;
    expect(extractCommunityIdentity({
        bsbCommunityInstallToken: TOKEN,
        [key]: "旧显示名",
        __communityIdentity: { bsbCommunityInstallToken: newer, [key]: "新显示名" },
        draft: true,
    })).toEqual({
        config: { draft: true },
        identity: { bsbCommunityInstallToken: newer, [key]: "新显示名" },
    });
});


test("a failed storage write leaves config untouched and does not block the next restore", async () => {
    const local = chrome.storage.local;
    const write = local.set;
    local.set = jest.fn().mockRejectedValueOnce(new Error("storage full")).mockImplementation(write);
    const backup = { alreadyInstalled: true, __communityIdentity: { bsbCommunityInstallToken: TOKEN } };
    await expect(restoreCommunityLocalBackup(backup)).rejects.toThrow("storage full");
    expect(storage).toEqual({});
    await expect(restoreCommunityLocalBackup(backup)).resolves.toBe(true);
    expect(storage).toEqual({ alreadyInstalled: true, bsbCommunityInstallToken: TOKEN });
    expect(local.set).toHaveBeenCalledTimes(2);
});
