import { ActionType, SponsorHideType, SponsorSourceType, SponsorTime } from "../types";

// Presentation and reporting only. Never replace the playback or export list.
const edgeTolerance = 1;

function canGroup(s: SponsorTime): boolean {
    const [start, end] = s.segment;
    return s.source === SponsorSourceType.Server && s.actionType === ActionType.Skip &&
        s.hidden === SponsorHideType.Visible && !!s.cid && !!s.category && !!s.UUID &&
        Number.isFinite(start) && start >= 0 && Number.isFinite(end) && end > start;
}

function matches(a: SponsorTime, b: SponsorTime): boolean {
    const [start, end] = a.segment;
    const [otherStart, otherEnd] = b.segment;
    if (a.cid !== b.cid || a.category !== b.category ||
        Math.abs(start - otherStart) > edgeTolerance || Math.abs(end - otherEnd) > edgeTolerance) return false;
    // A short clip inside a long break is not another copy of the whole break.
    const overlap = Math.min(end, otherEnd) - Math.max(start, otherStart);
    return overlap >= Math.max(end - start, otherEnd - otherStart) * 0.9;
}

/** Group only within one video and one action. Preserve every member and its own UUID. */
export function groupSimilarSkips(segments: readonly SponsorTime[]): SponsorTime[][] {
    const groups: SponsorTime[][] = [];
    const candidates: SponsorTime[][] = [];
    for (const segment of segments) {
        if (canGroup(segment)) {
            // A≈B and B≈C need not imply A≈C. Check every member, even if B arrived first.
            const match = candidates.find(group => group.every(member => matches(member, segment)));
            if (match) {
                match.push(segment);
                continue;
            }
            const group = [segment];
            groups.push(group);
            candidates.push(group);
        } else {
            groups.push([segment]);
        }
    }
    return groups;
}
