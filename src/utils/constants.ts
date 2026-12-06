import { uiMessage } from "./uiLocale";
import { TextBox } from "../render/GenericNotice";
import { Category } from "../types";

export const BILI_DOMAINS = ["m.bilibili.com", "www.bilibili.com", "t.bilibili.com", "live.bilibili.com"];

export function getGuidelineInfo(category: Category): TextBox[] {
    switch (category) {
        case "sponsor":
            return [
                {
                    icon: "icons/money.svg",
                    text: uiMessage(`category_${category}_guideline1`),
                },
                {
                    icon: "icons/close-smaller.svg",
                    text: uiMessage(`category_${category}_guideline2`),
                },
                {
                    icon: "icons/segway.png",
                    text: uiMessage(`generic_guideline1`),
                },
                {
                    icon: "icons/right-arrow.svg",
                    text: uiMessage(`generic_guideline2`),
                },
            ];
        case "selfpromo":
            return [
                {
                    icon: "icons/money.svg",
                    text: uiMessage(`category_${category}_guideline1`),
                },
                {
                    icon: "icons/campaign.svg",
                    text: uiMessage(`category_${category}_guideline2`),
                },
                {
                    icon: "icons/close-smaller.svg",
                    text: uiMessage(`category_${category}_guideline3`),
                },
                {
                    icon: "icons/segway.png",
                    text: uiMessage(`generic_guideline1`),
                },
                {
                    icon: "icons/right-arrow.svg",
                    text: uiMessage(`generic_guideline2`),
                },
            ];
        case "exclusive_access":
            return [
                {
                    icon: "icons/money.svg",
                    text: uiMessage(`category_${category}_guideline1`),
                },
            ];
        case "interaction":
            return [
                {
                    icon: "icons/lightbulb.svg",
                    text: uiMessage(`category_${category}_guideline1`),
                },
                {
                    icon: "icons/lightbulb.svg",
                    text: uiMessage(`category_${category}_guideline2`),
                },
                {
                    icon: "icons/close-smaller.svg",
                    text: uiMessage(`category_${category}_guideline3`),
                },
                {
                    icon: "icons/segway.png",
                    text: uiMessage(`generic_guideline1`),
                },
                {
                    icon: "icons/right-arrow.svg",
                    text: uiMessage(`generic_guideline2`),
                },
            ];
        case "intro":
            return [
                {
                    icon: "icons/check-smaller.svg",
                    text: uiMessage(`category_${category}_guideline1`),
                },
                {
                    icon: "icons/close-smaller.svg",
                    text: uiMessage(`category_${category}_guideline2`),
                },
                {
                    icon: "icons/segway.png",
                    text: uiMessage(`generic_guideline1`),
                },
                {
                    icon: "icons/right-arrow.svg",
                    text: uiMessage(`generic_guideline2`),
                },
            ];
        case "outro":
            return [
                {
                    icon: "icons/close-smaller.svg",
                    text: uiMessage(`category_${category}_guideline1`),
                },
                {
                    icon: "icons/segway.png",
                    text: uiMessage(`generic_guideline1`),
                },
                {
                    icon: "icons/right-arrow.svg",
                    text: uiMessage(`generic_guideline2`),
                },
            ];
        case "preview":
            return [
                {
                    icon: "icons/check-smaller.svg",
                    text: uiMessage(`category_${category}_guideline1`),
                },
                {
                    icon: "icons/check-smaller.svg",
                    text: uiMessage(`category_${category}_guideline2`),
                },
                {
                    icon: "icons/close-smaller.svg",
                    text: uiMessage(`category_${category}_guideline3`),
                },
                {
                    icon: "icons/segway.png",
                    text: uiMessage(`generic_guideline1`),
                },
                {
                    icon: "icons/right-arrow.svg",
                    text: uiMessage(`generic_guideline2`),
                },
            ];
        case "filler":
            return [
                {
                    icon: "icons/stopwatch.svg",
                    text: uiMessage(`category_${category}_guideline1`),
                },
                {
                    icon: "icons/stopwatch.svg",
                    text: uiMessage(`category_${category}_guideline2`),
                },
                {
                    icon: "icons/close-smaller.svg",
                    text: uiMessage(`category_${category}_guideline3`),
                },
                {
                    icon: "icons/segway.png",
                    text: uiMessage(`generic_guideline1`),
                },
                {
                    icon: "icons/right-arrow.svg",
                    text: uiMessage(`generic_guideline2`),
                },
            ];
        case "music_offtopic":
            return [
                {
                    icon: "icons/music-note.svg",
                    text: uiMessage(`category_${category}_guideline1`),
                },
                {
                    icon: "icons/music-note.svg",
                    text: uiMessage(`category_${category}_guideline2`),
                },
                {
                    icon: "icons/right-arrow.svg",
                    text: uiMessage(`generic_guideline2`),
                },
            ];
        case "poi_highlight":
            return [
                {
                    icon: "icons/star.svg",
                    text: uiMessage(`category_${category}_guideline1`),
                },
                {
                    icon: "icons/bolt.svg",
                    text: uiMessage(`category_${category}_guideline2`),
                },
                {
                    icon: "icons/bolt.svg",
                    text: uiMessage(`category_${category}_guideline3`),
                },
            ];
        case "padding":
            return [
                {
                    icon: "icons/close-smaller.svg",
                    text: uiMessage(`category_${category}_guideline1`),
                },
                {
                    icon: "icons/close-smaller.svg",
                    text: uiMessage(`category_${category}_guideline2`),
                },
                {
                    icon: "icons/segway.png",
                    text: uiMessage(`generic_guideline1`),
                },
                {
                    icon: "icons/right-arrow.svg",
                    text: uiMessage(`generic_guideline2`),
                },
            ];
        default:
            return [
                {
                    icon: "icons/segway.png",
                    text: uiMessage(`generic_guideline1`),
                },
                {
                    icon: "icons/right-arrow.svg",
                    text: uiMessage(`generic_guideline2`),
                },
            ];
    }
}

export const defaultPreviewTime = 2;
