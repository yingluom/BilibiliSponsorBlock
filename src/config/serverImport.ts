import { normalizeServerAddress } from "./serverConfig";

export interface ParsedServerImport {
    urls: string[];
    fetchUrl?: string;
    rejected: string[];
}

function isPrivateOrLoopbackHost(hostname: string): boolean {
    if (hostname === "localhost" || hostname === "127.0.0.1" || hostname === "::1" || hostname === "[::1]") return true;
    const match = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.exec(hostname);
    if (!match) return false;
    const [a, b] = [Number(match[1]), Number(match[2])];
    return a === 10 || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168) || a === 127;
}

export function validateBatchServerUrl(candidate: string): string | null {
    const normalized = normalizeServerAddress(candidate);
    if (!normalized) return null;
    try {
        const parsed = new URL(normalized);
        if (parsed.username || parsed.password || parsed.search || parsed.hash) return null;
        if (parsed.protocol === "https:") return normalizeServerAddress(parsed.origin + parsed.pathname);
        if (parsed.protocol === "http:" && isPrivateOrLoopbackHost(parsed.hostname)) {
            return normalizeServerAddress(parsed.origin + parsed.pathname);
        }
        return null;
    } catch {
        return null;
    }
}

function collectFromJson(value: unknown, out: string[], rejected: string[]): void {
    if (typeof value === "string") {
        const valid = validateBatchServerUrl(value);
        if (valid) out.push(valid);
        else if (value.trim()) rejected.push(value.trim());
        return;
    }
    if (Array.isArray(value)) {
        for (const item of value) collectFromJson(item, out, rejected);
        return;
    }
    if (value && typeof value === "object") {
        const obj = value as Record<string, unknown>;
        if (Array.isArray(obj.servers)) {
            collectFromJson(obj.servers, out, rejected);
            return;
        }
        if (Array.isArray(obj.nodes)) {
            collectFromJson(obj.nodes, out, rejected);
            return;
        }
        const address = typeof obj.address === "string" ? obj.address : typeof obj.url === "string" ? obj.url : "";
        if (address) collectFromJson(address, out, rejected);
    }
}

/** Parse newline/comma server lists, JSON payloads, or a single `.json` subscription URL. */
export function parseServerImportInput(raw: string): ParsedServerImport {
    const trimmed = typeof raw === "string" ? raw.trim() : "";
    if (!trimmed) return { urls: [], rejected: [] };

    const urls: string[] = [];
    const rejected: string[] = [];

    if (trimmed.startsWith("[") || trimmed.startsWith("{")) {
        try {
            collectFromJson(JSON.parse(trimmed), urls, rejected);
            return { urls: [...new Set(urls)], rejected };
        } catch {
            return { urls: [], rejected: [trimmed] };
        }
    }

    const tokens = trimmed.split(/[\r\n,\s]+/).map((item) => item.trim()).filter(Boolean);
    if (tokens.length === 1) {
        try {
            const parsed = new URL(tokens[0]);
            if (parsed.username || parsed.password || parsed.search || parsed.hash) return { urls: [], rejected: [trimmed] };
            const lowerPath = parsed.pathname.toLowerCase();
            if ((parsed.protocol === "https:" || (parsed.protocol === "http:" && isPrivateOrLoopbackHost(parsed.hostname))) &&
                (lowerPath.endsWith(".json") || lowerPath.endsWith("/servers.json") || lowerPath.endsWith("/nodes.json"))) {
                return { urls: [], fetchUrl: parsed.toString(), rejected: [] };
            }
        } catch {
            // Fall through to token validation.
        }
    }

    for (const token of tokens) {
        const valid = validateBatchServerUrl(token);
        if (valid) urls.push(valid);
        else rejected.push(token);
    }
    return { urls: [...new Set(urls)], rejected };
}
