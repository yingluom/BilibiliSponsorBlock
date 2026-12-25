import * as React from "react";
import { uiMessage } from "../utils/uiLocale";
import { parseYoutubeID, validateYoutubeID } from "../utils/youtubeSource";
import { portService } from "../utils/portActions";
import { YTID } from "../types";
import { RefreshIcon } from "./icon/refresh";

interface SourceProps {
    busy: boolean;
    readSource(): string | null | Promise<string | null>;
    submit(id: YTID): void;
    preview?(id: YTID | null): void;
    warn(key: string): void;
}

// Only a deliberate submission sends the selected source to the server.
export function PortSourceField({ busy, readSource, submit, preview, warn }: SourceProps) {
    const [value, setValue] = React.useState("");
    const [reading, setReading] = React.useState(false);
    const input = React.useRef<HTMLInputElement>(null);
    const change = (text: string) => {
        setValue(text);
        preview?.(parseYoutubeID(text));
    };
    const fill = async () => {
        setReading(true);
        try {
            const source = await readSource();
            if (!input.current || input.current.value.trim()) return;
            if (source && validateYoutubeID(source)) change(source);
            else warn("portNoSource");
        } catch {
            if (input.current) warn("portFailed");
        } finally {
            if (input.current) {
                setReading(false);
                input.current.focus();
            }
        }
    };
    const send = () => {
        if (busy || reading) return;
        const id = parseYoutubeID(value);
        if (id) submit(id);
        else warn("portInvalidSource");
    };
    return <>
        <div className="inputWrapper">
            <input className="portVideoInput" ref={input} value={value} disabled={busy}
                aria-label={uiMessage("enterPortVideoURL")} placeholder={uiMessage("enterPortVideoURL")}
                onChange={event => change(event.target.value)}
                onKeyDown={event => {
                    if (event.key === "Enter" && !event.nativeEvent.isComposing && value.trim()) {
                        event.preventDefault();
                        send();
                    }
                }}/>
        </div>
        <button type="button" className="portVideoButton active" disabled={reading || busy}
            onClick={value.trim() ? send : fill}>
            {uiMessage(value.trim() ? "submit" : "portUseSource")}
        </button>
    </>;
}

interface LinkedProps {
    id: string;
    busy: boolean;
    refresh(): void;
    vote(type: 0 | 1): void;
}

export function PortLinkControls({ id, busy, refresh, vote }: LinkedProps) {
    return <>
        <span>{uiMessage("hasBoundPortVideo")}</span>
        <a id="ytbLink" className="portSourceLink" href={"https://www.youtube.com/watch?v=" + encodeURIComponent(id)}
            target="_blank" rel="noopener noreferrer">{id}</a>
        {portService() === "legacy" && ([1, 0] as const).map(type => {
            const label = uiMessage(type ? "upvote" : "downvote");
            return <button type="button" key={type} className="portAction" aria-label={label}
                disabled={busy} title={label} onClick={() => vote(type)}>
                <img width="17" height="17" alt="" src={chrome.runtime.getURL(type ? "icons/thumbs_up_blue.svg" : "icons/thumbs_down_blue.svg")}/>
            </button>;
        })}
        <button type="button" className="portAction portRefresh" disabled={busy}
            aria-label={uiMessage("refreshPortedSegments")} title={uiMessage("refreshPortedSegments")} onClick={refresh}>
            <RefreshIcon color="currentColor" style={{ height: 18, width: 18 }} />
        </button>
    </>;
}
