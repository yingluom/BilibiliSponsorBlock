import { PersistentTTLCache } from "../src/requests/apiCache";

let storage: Record<string, unknown>;
let setSpy: jest.Mock;

beforeEach(() => {
    jest.useFakeTimers().setSystemTime(new Date("2026-12-08T12:00:00+09:00"));
    storage = {};
    setSpy = jest.fn((items: Record<string, unknown>, callback?: () => void) => {
        Object.assign(storage, items);
        callback?.();
    });
    (global as unknown as { chrome: unknown }).chrome = {
        runtime: { lastError: null },
        storage: {
            local: {
                get: (key: string, callback: (items: Record<string, unknown>) => void) => callback({ [key]: storage[key] }),
                set: setSpy,
                remove: (key: string, callback?: () => void) => { delete storage[key]; callback?.(); },
            },
        },
    };
});
afterEach(() => jest.useRealTimers());

test("daily stats reset on a new calendar date, even with the same day-of-month", async () => {
    const cache = new PersistentTTLCache<string, string>("daily-test", 60_000);
    await cache.set("k", "v");
    await cache.get("k", true);
    const stats = cache.getCacheStats();
    expect(stats.dailyStats.date).toBe("2026-12-08");
    expect(stats.dailyStats.hits).toBe(1);

    // Same day-of-month, next month: the old getDate() key missed this.
    jest.setSystemTime(new Date("2027-01-08T12:00:00+09:00"));
    const rolled = cache.getCacheStats();
    expect(rolled.dailyStats.date).toBe("2027-01-08");
    expect(rolled.dailyStats.hits).toBe(0);
});

test("reading cache stats does not write to storage", async () => {
    const cache = new PersistentTTLCache<string, string>("stats-test", 60_000);
    await cache.set("k", "v");
    await jest.advanceTimersByTimeAsync(60_000); // flush the debounced persist
    setSpy.mockClear();

    cache.getCacheStats();
    await jest.advanceTimersByTimeAsync(60_000);
    expect(setSpy).not.toHaveBeenCalled();
});
