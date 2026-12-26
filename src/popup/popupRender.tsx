import { initUiLocale, uiMessage } from "../utils/uiLocale";
import * as React from "react";
import { createRoot } from "react-dom/client";
import Config from "../config";
import { waitFor } from "../utils/index";
import App from "./app";

// To prevent clickjacking
let allowPopup = window === window.top;
window.addEventListener("message", async (e): Promise<void> => {
    if (e.source !== window.parent) return;
    if (e.origin.endsWith(".bilibili.com")) {
        // An already-open video may still send the pre-1.0.8 empty initialization message.
        if (e.data === "bsb:popup-init" || e.data === "") allowPopup = true;

        if (e.data && e.data?.type === "style") {
            const style = document.createElement("style");
            style.textContent = e.data.css;
            document.head.appendChild(style);
        }
    }
});

if (!allowPopup) window.parent.postMessage("bsb:popup-ready", "*");

waitFor(() => Config.config !== null && allowPopup, 5000, 5).then(async () => {
    await initUiLocale();
    document.title = uiMessage("openPopup");
    const root = createRoot(document.getElementById("app"));
    root.render(<App />);
    setTimeout(() => {
        document.getElementById("sponsorblockPopup")?.classList.remove("sb-preload");
    }, 10);
}).catch((error) => {
    // The parent offers retry and close if this embedded view cannot mount.
    console.warn("Popup initialization failed", error);
});
