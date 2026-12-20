import { categoryList } from "../../config.json";

export function submissionGuidePath(category?: string): string {
    const anchor = categoryList.includes(category) ? "category-" + category : "submit";
    return "help/index.html#" + anchor;
}

// A page injected into bilibili.com cannot navigate directly to a private extension resource.
export function openSubmissionGuide(category?: string): void {
    void chrome.runtime.sendMessage({ message: "openPage", url: submissionGuidePath(category) });
}
