export function segmentStatusMessage(found: boolean, status: number | undefined, usingCachedSegments = false): string {
    if (usingCachedSegments && status !== 200) return status === 429 ? "segmentCachedRateLimited" : "segmentCachedUnavailable";
    if (status === 429) return "segmentRateLimited";
    if (status !== undefined && status !== 0 && status !== 200 && status !== 404) return "segmentServiceUnavailable";
    if (found) return "sponsorFound";
    if (status === 200 || status === 404) return "sponsor404";
    return "segmentsStillLoading";
}
