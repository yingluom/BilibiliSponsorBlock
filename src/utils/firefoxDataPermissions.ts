import { isFirefox } from "./index";
import { chromeP } from "./browserApi";

type FirefoxDataPermission = "authenticationInfo" | "personallyIdentifyingInfo" | "technicalAndInteraction";

// Use Firefox's promise-based API. The shared browser typings predate data_collection.
interface FirefoxDataPermissions {
    getAll(): Promise<{ data_collection?: FirefoxDataPermission[] }>;
    request(permissions: { data_collection: FirefoxDataPermission[] }): Promise<boolean>;
}

export async function hasFirefoxDataPermission(permission: FirefoxDataPermission): Promise<boolean> {
    if (!isFirefox()) return true;
    try {
        const api = chromeP.permissions as unknown as FirefoxDataPermissions;
        const granted = await api.getAll();
        return granted.data_collection?.includes(permission) ?? false;
    } catch {
        return false;
    }
}

export async function requestFirefoxDataPermission(permission: FirefoxDataPermission): Promise<boolean> {
    if (!isFirefox()) return true;
    try {
        const api = chromeP.permissions as unknown as FirefoxDataPermissions;
        return await api.request({ data_collection: [permission] });
    } catch {
        return false;
    }
}
