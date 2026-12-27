import Config from "../../config";
import { isCategoryEnabled } from "../../config/categoryConfig";
import { BVID, Category, NewVideoID } from "../../types";
import { getVideoIDHash } from "../../utils/hash";
import { parseBvidAndCidFromVideoId } from "../../utils/videoIdUtils";
import { callAPI } from "../background-request-proxy";
import { LabelBlock, RequestClientOptions } from "../type/requestType";
import { videoLabelCache } from "./backgroundCache";
import { legacyCacheScope } from "./legacyCache";

async function fetchLabelBlock(prefix: string, skipServerCache: boolean, options: RequestClientOptions): Promise<LabelBlock | null> {
    const response = await callAPI("GET", `/api/videoLabels/${prefix}`, {}, skipServerCache, {}, options);

    if (!response.ok || response.status !== 200) return null;

    const data = JSON.parse(response.responseText) as Array<{ videoID: BVID; segments: Array<{ category: Category }> }>;
    const block: LabelBlock = Object.fromEntries(
        (data || []).map((video) => [video.videoID, video.segments?.[0]?.category]).filter(([, c]) => !!c)
    ) as LabelBlock;
    return block;
}

async function getOrFetchLabelBlock(prefix: string, refreshCache: boolean, privateTab: boolean): Promise<LabelBlock | null> {
    const scope = await legacyCacheScope(prefix, privateTab);
    if (scope.key && !refreshCache) {
        const cached = await videoLabelCache.get(scope.key, true);
        if (cached) return await scope.isCurrent() ? cached : null;
    }

    const block = await fetchLabelBlock(prefix, refreshCache, scope.options);
    if (!block || !await scope.isCurrent()) return null;
    if (scope.key) {
        await videoLabelCache.set(scope.key, block);
        if (!await scope.isCurrent()) return null;
    }
    return block;
}

export async function getVideoLabelBackground(videoID: NewVideoID, refreshCache: boolean, privateTab = false): Promise<Category | null> {
    const { bvId } = parseBvidAndCidFromVideoId(videoID);
    if (!bvId) return null;

    const prefix = (await getVideoIDHash(bvId)).slice(0, 4);
    const block = await getOrFetchLabelBlock(prefix, refreshCache, privateTab);
    const category = block?.[bvId];
    if (!category) return null;

    return isCategoryEnabled(Config?.config?.categorySelections?.find(selection => selection.name === category)) ? category : null;
}
