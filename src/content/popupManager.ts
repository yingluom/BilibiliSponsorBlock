import { getContentApp } from "./app";
import { CONTENT_EVENTS } from "./app/events";
import { uiMessage } from "../utils/uiLocale";

let popup: HTMLDivElement = null;
let observer: MutationObserver = null;
let sidebarObserver: MutationObserver = null;
let sidebar: HTMLElement = null;
let initialised = false;
let loadingTimer: number;

function watchPopupLoad(): void {
    window.clearTimeout(loadingTimer);
    popup.querySelector(".sb-popup-recovery")?.remove();
    loadingTimer = window.setTimeout(() => {
        if (!popup?.isConnected) return;
        const panel = document.createElement("div");
        panel.className = "sb-popup-recovery";
        const message = document.createElement("p");
        message.setAttribute("role", "status");
        message.textContent = uiMessage("popupLoadFailed");
        const retry = document.createElement("button");
        retry.type = "button";
        retry.textContent = uiMessage("migrationRetry");
        retry.addEventListener("click", () => {
            initialised = false;
            watchPopupLoad();
            popup.querySelector("iframe").src = chrome.runtime.getURL("popup.html");
        });
        const close = document.createElement("button");
        close.type = "button";
        close.textContent = uiMessage("closePopup");
        close.addEventListener("click", closeInfoMenu);
        panel.append(message, retry, close);
        popup.append(panel);
    }, 6500);
}

function onPopupMessage(event: MessageEvent): void {
    if (!["bsb:popup-ready", "bsb:popup-rendered", "bsb:popup-close"].includes(event.data)) return;
    const frame = popup?.querySelector("iframe");
    if (!frame?.contentWindow || event.source !== frame.contentWindow ||
        event.origin + "/popup.html" !== chrome.runtime.getURL("popup.html")) return;
    if (event.data === "bsb:popup-close") {
        closeInfoMenu();
    } else if (event.data === "bsb:popup-ready") {
        // A delayed parent load event should not hold up a ready popup.
        frame.contentWindow.postMessage("bsb:popup-init", event.origin);
    } else {
        window.clearTimeout(loadingTimer);
        popup.querySelector(".sb-popup-recovery")?.remove();
    }
}

export function registerPopupManager(): void {
    const app = getContentApp();
    app.commands.register("popup/openInfoMenu", openInfoMenu);
    app.commands.register("popup/closeInfoMenu", (options) => {
        if (!options || !options.onlyOverlay || popup?.classList.contains("sb-popup-wide")) closeInfoMenu();
    });
    app.bus.on(CONTENT_EVENTS.VIDEO_RESET_REQUESTED, closeInfoMenu);
}

export function handlePopupInfoRequest(updating: boolean): void {
    // A new popup's initial request closes an already-initialised embedded popup.
    if (!updating && initialised && popup?.isConnected) closeInfoMenu();
    initialised = true;
}

function openInfoMenu(): void {
    if (popup) return;
    initialised = false;
    popup = document.createElement("div");
    popup.id = "sponsorBlockPopupContainer";

    const frame = document.createElement("iframe");
    frame.title = uiMessage("fullName") + " v" + chrome.runtime.getManifest().version;
    window.addEventListener("message", onPopupMessage);
    frame.width = "374";
    frame.height = "500";
    frame.style.borderRadius = "6px";
    frame.style.margin = "0px auto 20px";
    frame.addEventListener("load", () => {
        if (!frame.isConnected || !frame.contentWindow) return;
        const origin = chrome.runtime.getURL("popup.html");
        frame.contentWindow.postMessage("bsb:popup-init", origin);
        const stylusStyle = document.querySelector(".stylus");
        if (stylusStyle) {
            frame.contentWindow.postMessage({ type: "style", css: stylusStyle.textContent }, origin);
        }
    });
    frame.src = chrome.runtime.getURL("popup.html");
    popup.appendChild(frame);
    updateHost();
    // Observe outside the player so replacing the host does not stop recovery.
    observer = new MutationObserver(updateHost);
    observer.observe(document.body, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ["data-screen"],
    });
}

function updateHost(): void {
    const player = document.querySelector(".bpx-player-container");
    const wide = player?.getAttribute("data-screen") === "wide";
    const box = document.querySelector<HTMLElement>("#danmukuBox");
    if (box !== sidebar) {
        sidebarObserver?.disconnect();
        sidebar = box;
        if (box) {
            sidebarObserver = new MutationObserver(updateHost);
            sidebarObserver.observe(box, { attributes: true, attributeFilter: ["class", "hidden", "style"] });
        }
    }
    // Some international layouts keep a hidden danmaku box in the DOM.
    // Mount in the visible column without overriding the site's visibility rules.
    const column = box?.closest<HTMLElement>(".video-pod-above-modules__inner, .right-container-inner");
    const hideBox = column && (box.hidden || box.classList.contains("overseas-hidden") || box.style.display === "none");
    const host = wide
        ? player.querySelector<HTMLElement>(".bpx-player-video-area")
        : hideBox ? column : box;
    if (!host) return;

    popup.classList.toggle("sb-popup-wide", wide);
    if (popup.parentElement === host) return;

    // Preserve iframe state where supported; detached hosts require a reload.
    const movableHost = host as HTMLElement & { moveBefore?: (node: Node, child: Node | null) => void };
    if (popup.isConnected && movableHost.moveBefore) {
        movableHost.moveBefore(popup, host.firstChild);
    } else {
        initialised = false;
        watchPopupLoad();
        host.prepend(popup);
    }
}

function closeInfoMenu(): void {
    if (!popup) return;
    observer?.disconnect();
    observer = null;
    sidebarObserver?.disconnect();
    sidebarObserver = null;
    sidebar = null;
    window.clearTimeout(loadingTimer);
    window.removeEventListener("message", onPopupMessage);
    popup.remove();
    popup = null;
    initialised = false;
    window.dispatchEvent(new Event("closePopupMenu"));
    getContentApp().bus.emit(CONTENT_EVENTS.UI_POPUP_CLOSED, {}, { source: "popupManager.closeInfoMenu" });
}
