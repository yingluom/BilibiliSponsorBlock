import * as React from "react";
import { asyncRequestToServer } from "../requests/requests";
import { uiMessage } from "../utils/uiLocale";
import { requestFirefoxDataPermission } from "../utils/firefoxDataPermissions";

export default function PublicNickname({ onUpdated }:{onUpdated:()=>void}) {
    const [value,setValue]=React.useState("");
    const [published,setPublished]=React.useState<string|null>(null);
    const [busy,setBusy]=React.useState(false);
    const [error,setError]=React.useState<"firefoxNicknamePermissionRequired" | "nicknameFailed" | null>(null);
    const [supported,setSupported]=React.useState(false);
    React.useEffect(()=>{
        let current=true;
        void asyncRequestToServer("POST","/api/publicNickname",{operation:"get"}).then(response=>{
            if(!current || !response.ok)return;
            const name=JSON.parse(response.responseText).nickname;
            setPublished(name);setValue(name??"");setSupported(true);
        }).catch(()=>{});
        return ()=>{current=false;};
    },[]);
    if(!supported)return null;
    const update=async(remove:boolean)=>{
        setBusy(true);setError(null);
        try {
            if (!remove && !await requestFirefoxDataPermission("personallyIdentifyingInfo")) {
                setError("firefoxNicknamePermissionRequired");
                return;
            }
            const result=await asyncRequestToServer("POST","/api/publicNickname",
                remove ? {operation:"remove"} : {operation:"publish",nickname:value.trim()});
            if(!result.ok)throw Error("nickname");
            const name=JSON.parse(result.responseText).nickname;
            setPublished(name);setValue(name??"");onUpdated();
        } catch {setError("nicknameFailed");} finally {setBusy(false);}
    };
    return <section className="panel public-nickname">
        <form onSubmit={event=>{event.preventDefault();void update(false);}}>
            <label htmlFor="publicNickname">{uiMessage("publicNickname")}</label>{" "}
            <input id="publicNickname" value={value} maxLength={48} disabled={busy} onChange={event=>setValue(event.target.value)} aria-describedby="nicknameNotice"/>
            {" "}<button disabled={busy||!value.trim()||value.trim()===published}>{uiMessage("publishNickname")}</button>
            {published && <>{" "}<button type="button" disabled={busy} onClick={()=>void update(true)}>{uiMessage("withdrawNickname")}</button></>}
            <p id="nicknameNotice">{uiMessage("nicknameNotice")}</p>
            {error&&<p role="alert">{uiMessage(error)}</p>}
        </form>
    </section>;
}
