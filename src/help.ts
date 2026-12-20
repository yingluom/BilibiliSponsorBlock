import { getUiLanguage, initUiLocale, uiMessage } from "./utils/uiLocale";
import { categoryList } from "../config.json";
import Config from "./config";
import { waitFor } from "./utils/";
import { localizeHtmlPage } from "./utils/setup";

function setupSubmissionGuide(): void {
    const guide = document.querySelector<HTMLDetailsElement>("#submit");
    const categories = document.getElementById("categoryGuide");
    for (const category of categoryList) {
        const entry = document.createElement("details");
        entry.id = "category-" + category;
        const label = document.createElement("summary");
        label.textContent = uiMessage("category_" + category);
        const description = document.createElement("p");
        description.textContent = uiMessage("category_" + category + "_description");
        entry.append(label, description);
        categories.append(entry);
    }

    const showTarget = () => {
        const target = document.getElementById(location.hash.slice(1));
        if (!(target instanceof HTMLDetailsElement) || !guide.contains(target)) return;
        guide.open = true;
        target.open = true;
        target.querySelector("summary").focus({ preventScroll: true });
        target.scrollIntoView({ block: "start" });
    };
    window.addEventListener("hashchange", showTarget);
    showTarget();
}

async function init() {
    await initUiLocale();
    localizeHtmlPage();
    setupSubmissionGuide();
    const language = getUiLanguage().toLowerCase().replace("_", "-");
    const locale = /^(en|ja)\b/.exec(language)?.[1] ??
        (/^zh-(tw|hk|mo|hant)\b/.test(language) ? "zh-TW" : "zh-CN");
    for (const link of document.querySelectorAll<HTMLAnchorElement>("a[data-site]")) {
        const route = link.dataset.site;
        const prefix = locale !== "zh-CN" || route === "privacy/" ? locale + "/" : "";
        link.href = "https://yingluom.github.io/" + prefix + route;
    }
    await waitFor(() => Config.config !== null);
    document.documentElement.dataset.theme = Config.config.darkMode ? "dark" : "light";
}

void init();
