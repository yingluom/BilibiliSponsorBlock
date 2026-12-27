/** @jest-environment jsdom */
import * as React from "react";
import { act } from "react";
import { createRoot } from "react-dom/client";
import VideoInfo from "../src/popup/VideoInfo/VideoInfo";
import { ActionType, SponsorHideType, SponsorSourceType, SponsorTime } from "../src/types";

jest.mock("../src/config", () => ({ __esModule: true, default: { config: { barTypes: { sponsor: {} } } } }));
jest.mock("../src/utils/uiLocale", () => ({ uiMessage: (key: string, count?: string) => key + (count ?? "") }));
jest.mock("../src/components/icon/refresh", () => ({ RefreshIcon: () => null }));
jest.mock("antd", () => ({ Button: () => null, Spin: ({ children }) => children }));

test("popup expands the original rows, acts on the selected UUID and exports all timestamps", async () => {
    const env = globalThis as typeof globalThis & { IS_REACT_ACT_ENVIRONMENT?: boolean };
    env.IS_REACT_ACT_ENVIRONMENT = true;
    const parent = document.createElement("div");
    document.body.appendChild(parent);
    const root = createRoot(parent);
    const ref = React.createRef<VideoInfo>();
    const send = jest.fn();
    const vote = jest.fn().mockResolvedValue({ successType: 1 });
    const copy = jest.fn();
    const messageApi = { success: jest.fn() } as unknown as React.ComponentProps<typeof VideoInfo>["messageApi"];
    const segments = [[51.142, 65.055], [54.404, 62], [51.138, 65.063], [51.143, 65.061]].map((segment, index) =>
        Object.freeze({ segment, cid: "1", category: "sponsor", actionType: ActionType.Skip,
            source: SponsorSourceType.Server, UUID: String(index) })) as unknown as SponsorTime[];
    const click = async (selector: string) => act(async () => parent.querySelector<HTMLElement>(selector).click());
    try {
        await act(async () => root.render(<VideoInfo ref={ref} sendTabMessage={send} sendTabMessageAsync={vote}
            copyToClipboard={copy} messageApi={messageApi} />));
        await act(async () => ref.current.displayDownloadedSponsorTimes(segments, 53));
        const details = parent.querySelector<HTMLDetailsElement>(".similarSegments");
        expect(details.open).toBe(false);
        expect(details.querySelector("summary").textContent).toBe("popupSimilarSegments2");
        expect(details.querySelectorAll(".votingButtons")).toHaveLength(2);
        expect(parent.querySelectorAll(".votingButtons")).toHaveLength(4);
        expect(parent.querySelector('[data-uuid="1"]').closest(".segmentGroup")).toBeNull();
        await click(".similarSegments > summary");
        expect(details.open).toBe(true);
        const target = '.similarSegments [data-uuid="0"]';
        await click(target + " > summary");
        await click(target + ' [aria-label="upvote"]');
        expect(vote).toHaveBeenCalledWith({ message: "submitVote", UUID: "0", type: 1 });
        await click(target + ' [aria-label="copySegmentID"]');
        expect(copy).toHaveBeenCalledWith("0");
        await click(target + ' [aria-label="hideSegment"]');
        expect(send).toHaveBeenCalledWith({ message: "hideSegment", UUID: "0", type: SponsorHideType.Hidden });
        await click(target + ' [aria-label="skipSegment"]');
        expect(send).toHaveBeenCalledWith({ message: "reskip", UUID: "0" });
        await click(".similarSegments > summary");
        expect(details.open).toBe(false);
        await click('button[title="exportSegments"]');
        expect(copy.mock.calls.at(-1)[0].split("\n")).toHaveLength(4);
        expect(segments.map(row => row.UUID)).toEqual(["0", "1", "2", "3"]);
    } finally {
        await act(async () => root.unmount());
        parent.remove();
        delete env.IS_REACT_ACT_ENVIRONMENT;
    }
});
