/** @jest-environment jsdom */
import { getPopupUpdate, setupGitHubUpdate } from "../src/options/githubUpdate";

test("the Chrome store build uses browser-managed updates without checking GitHub", async () => {
    const previous = Object.getOwnPropertyDescriptor(globalThis, "chrome");
    const id = "jknlpoolafhfiiokeflifkdkdpngmbbe";
    const get = jest.fn();
    Object.defineProperty(globalThis, "chrome", { configurable: true, value: {
        runtime: { id, getManifest: () => ({ update_url: "https://clients2.google.com/service/update2/crx" }) },
        storage: { local: { get } }, i18n: { getMessage: (key: string) => key },
    } });
    try {
        document.body.innerHTML = '<div><button id="communityUpdateCheck"></button><span id="communityUpdateStatus"></span><a id="communityUpdateDownload" hidden></a><details></details></div>';
        setupGitHubUpdate();
        const link = document.querySelector<HTMLAnchorElement>("#communityUpdateDownload");
        expect(link.href).toBe("https://chromewebstore.google.com/detail/" + id);
        expect(link.hidden).toBe(false);
        expect(document.querySelector<HTMLButtonElement>("#communityUpdateCheck").hidden).toBe(true);
        expect(await getPopupUpdate()).toBeNull();
        expect(get).not.toHaveBeenCalled();
    } finally {
        if (previous) Object.defineProperty(globalThis, "chrome", previous);
        else Reflect.deleteProperty(globalThis, "chrome");
        document.body.replaceChildren();
    }
});
