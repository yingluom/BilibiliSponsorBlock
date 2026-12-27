import { getVideoIDHash } from "../../utils/hash";
import { serverRouter } from "../background-request-proxy";
import type { RequestClientOptions } from "../type/requestType";

/** A prefix is only meaningful within the configured legacy service and its trusted read mirrors. */
export async function legacyCacheScope(prefix: string, privateTab: boolean) {
    const { signature } = await serverRouter.getConfiguration();
    const options: RequestClientOptions = { serverSignature: signature };
    if (privateTab) options.privateTab = true;
    return {
        key: privateTab ? null : "legacy:" + await getVideoIDHash(JSON.stringify([signature, prefix])),
        options,
        isCurrent: async () => signature === (await serverRouter.getConfiguration()).signature,
    };
}
