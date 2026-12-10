import { ActionType, Category, CID, SponsorHideType, SponsorSourceType, SponsorTime, UploaderSkipRule } from "../types";

const UPLOADER_ID_PATTERN = /^[1-9]\d*$/;
const MAX_RULE_SECONDS = 3600;

function clampSeconds(value: unknown): number {
    if (typeof value !== "number" || !Number.isFinite(value) || value <= 0) return 0;
    return Math.min(MAX_RULE_SECONDS, Math.round(value * 10) / 10);
}

/** Normalize persisted uploader skip rules, dropping malformed or zero-duration entries. */
export function normalizeUploaderSkipRules(value: unknown): UploaderSkipRule[] {
    if (!Array.isArray(value)) return [];
    const byId = new Map<string, UploaderSkipRule>();
    for (const raw of value) {
        if (!raw || typeof raw !== "object") continue;
        const entry = raw as Record<string, unknown>;
        const uploaderID = typeof entry.uploaderID === "string" ? entry.uploaderID.trim() : "";
        if (!UPLOADER_ID_PATTERN.test(uploaderID)) continue;
        const introSeconds = clampSeconds(entry.introSeconds);
        const outroSeconds = clampSeconds(entry.outroSeconds);
        if (introSeconds <= 0 && outroSeconds <= 0) continue;
        const rawName = typeof entry.uploaderName === "string" ? entry.uploaderName.trim() : "";
        byId.set(uploaderID, {
            uploaderID,
            ...(rawName ? { uploaderName: rawName } : {}),
            introSeconds,
            outroSeconds,
            enabled: entry.enabled !== false,
        });
    }
    return [...byId.values()];
}

export function getUploaderSkipRule(rules: unknown, uploaderID: string | null | undefined): UploaderSkipRule | null {
    if (!uploaderID || !UPLOADER_ID_PATTERN.test(uploaderID.trim())) return null;
    const normalizedId = uploaderID.trim();
    return normalizeUploaderSkipRules(rules).find((rule) => rule.uploaderID === normalizedId) ?? null;
}

export function upsertUploaderSkipRule(rules: readonly UploaderSkipRule[], next: UploaderSkipRule): UploaderSkipRule[] {
    const normalized = normalizeUploaderSkipRules(rules);
    const uploaderID = typeof next.uploaderID === "string" ? next.uploaderID.trim() : "";
    if (!UPLOADER_ID_PATTERN.test(uploaderID)) return normalized;
    const introSeconds = clampSeconds(next.introSeconds);
    const outroSeconds = clampSeconds(next.outroSeconds);
    const filtered = normalized.filter((rule) => rule.uploaderID !== uploaderID);
    if (introSeconds <= 0 && outroSeconds <= 0) return filtered;
    const rawName = typeof next.uploaderName === "string" ? next.uploaderName.trim() : "";
    return [
        ...filtered,
        {
            uploaderID,
            ...(rawName ? { uploaderName: rawName } : {}),
            introSeconds,
            outroSeconds,
            enabled: next.enabled !== false,
        },
    ];
}

export function removeUploaderSkipRule(rules: readonly UploaderSkipRule[], uploaderID: string): UploaderSkipRule[] {
    const normalizedId = typeof uploaderID === "string" ? uploaderID.trim() : "";
    return normalizeUploaderSkipRules(rules).filter((rule) => rule.uploaderID !== normalizedId);
}

/** Generate virtual intro/outro skip segments for a channel when no matching visible server segment covers them. */
export function buildUploaderSkipSegments(
    rule: UploaderSkipRule | null,
    cid: CID,
    videoDuration: number,
    existingSegments: readonly SponsorTime[] = []
): SponsorTime[] {
    if (!rule || !rule.enabled || !Number.isFinite(videoDuration) || videoDuration <= 1) return [];
    const result: SponsorTime[] = [];
    const visibleServer = existingSegments.filter(
        (segment) =>
            segment.source === SponsorSourceType.Server &&
            segment.actionType === ActionType.Skip &&
            segment.hidden === SponsorHideType.Visible
    );

    const introEnd = rule.introSeconds > 0 && rule.introSeconds < videoDuration - 1 ? rule.introSeconds : 0;
    if (introEnd > 0) {
        const coveredByServer = visibleServer.some(
            (segment) => segment.segment[0] <= 1 && segment.segment[1] >= introEnd - 1
        );
        if (!coveredByServer) {
            result.push({
                cid,
                segment: [0, introEnd],
                UUID: (`uploader-intro-${rule.uploaderID}-${cid}`) as SponsorTime["UUID"],
                category: "intro" as Category,
                actionType: ActionType.Skip,
                source: SponsorSourceType.UploaderRule,
                videoDuration,
            });
        }
    }

    if (rule.outroSeconds > 0) {
        const outroStart = Math.round(Math.max(0, videoDuration - rule.outroSeconds) * 10) / 10;
        const minOutroStart = introEnd > 0 ? introEnd + 0.5 : 0.5;
        if (outroStart > minOutroStart && videoDuration - outroStart >= 0.5) {
            const coveredByServer = visibleServer.some(
                (segment) => segment.segment[0] <= outroStart + 1 && segment.segment[1] >= videoDuration - 1
            );
            if (!coveredByServer) {
                result.push({
                    cid,
                    segment: [outroStart, videoDuration],
                    UUID: (`uploader-outro-${rule.uploaderID}-${cid}`) as SponsorTime["UUID"],
                    category: "outro" as Category,
                    actionType: ActionType.Skip,
                    source: SponsorSourceType.UploaderRule,
                    videoDuration,
                });
            }
        }
    }

    return result;
}
