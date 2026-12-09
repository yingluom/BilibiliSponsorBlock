import {
    attachCommunityIdentity, extractCommunityIdentity, pickCommunityIdentity,
    readCommunityIdentity, validateCommunityIdentity,
} from "../src/utils/communityIdentity";
import { importCommunityIdentity } from "../src/requests/background-request-proxy";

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
                remove: async (keys: string | string[]) => {
                    for (const key of Array.isArray(keys) ? keys : [keys]) delete storage[key];
                },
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
    expect(await importCommunityIdentity(imported)).toBe(true);
    expect(await readCommunityIdentity()).toEqual(identity);
});

test("old exports without the identity field import cleanly", async () => {
    const parsed = JSON.parse(JSON.stringify({ unsubmittedSegments: {}, alreadyInstalled: true }));
    const { config, identity } = extractCommunityIdentity(parsed);
    expect(config).toEqual(parsed);
    expect(identity).toEqual({});
    expect(await importCommunityIdentity(identity)).toBe(false);
    expect(storage).toEqual({});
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
    expect(await importCommunityIdentity(identity)).toBe(true);
    expect(storage["bsbCommunityInstallToken"]).toBeUndefined();
    expect(storage[`bsbCommunityInstallToken:${BASE}`]).toBe(TOKEN);
});

test("non-object identity input is rejected without touching storage", async () => {
    for (const bad of [null, undefined, "token", 42, [TOKEN]]) {
        expect(validateCommunityIdentity(bad)).toEqual({});
        expect(await importCommunityIdentity(bad)).toBe(false);
    }
    expect(storage).toEqual({});
});

test("export without identity stays in the old format", () => {
    const localExport = { unsubmittedSegments: {} };
    expect(attachCommunityIdentity(localExport, {})).toBe(localExport);
    expect(pickCommunityIdentity({ bsbCommunityInstallToken: "bad", other: 1 })).toEqual({});
});

test("importing a backup removes stale community identity keys from the target browser", async () => {
    storage = {
        bsbCommunityInstallToken: "123e4567-e89b-42d3-a456-426614174999",
        [`communityLocalName:${BASE}`]: "旧设备昵称",
        "communityLocalName:https://other.example/community": "其他服务器旧名",
        unsubmittedSegments: { BV1keep: [] },
    };
    const nextToken = TOKEN;
    expect(await importCommunityIdentity({ bsbCommunityInstallToken: nextToken })).toBe(true);
    expect(storage).toEqual({
        bsbCommunityInstallToken: nextToken,
        unsubmittedSegments: { BV1keep: [] },
    });
});

test("top-level raw identity keys are stripped on both attach and extract", () => {
    const identity = { bsbCommunityInstallToken: TOKEN, [`communityLocalName:${BASE}`]: "官方名" };
    const attached = attachCommunityIdentity(
        { darkMode: true, bsbCommunityInstallToken: "123e4567-e89b-42d3-a456-426614174999", [`communityLocalName:${BASE}`]: "旧名" },
        identity
    );
    expect(attached).toEqual({ darkMode: true, __communityIdentity: identity });

    const extracted = extractCommunityIdentity({
        darkMode: true,
        bsbCommunityInstallToken: "123e4567-e89b-42d3-a456-426614174999",
        [`communityLocalName:${BASE}`]: "旧名",
        __communityIdentity: identity,
    });
    expect(extracted.config).toEqual({ darkMode: true });
    expect(extracted.identity).toEqual(identity);
});
