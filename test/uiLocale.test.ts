import { formatUiMessage, parseUiLocale } from "../src/utils/uiLocale";
test("accepts known languages and ignores malformed stored settings", () => {
    expect(parseUiLocale("ja")).toBe("ja");
    expect(parseUiLocale("auto")).toBe("auto");
    expect(parseUiLocale("../whatever")).toBe("auto");
});
test("expands standard placeholders without interpreting substituted text again", () => {
    expect(formatUiMessage({message:"$VAL$ costs $$5; $2",placeholders:{val:{content:"$1"}}},["$2","ok"])).toBe("$2 costs $5; ok");
});
