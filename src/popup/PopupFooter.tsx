import { uiMessage } from "../utils/uiLocale";
import * as React from "react";
import Config from "../config";
import { showDonationLink } from "../config/configUtils";
import { getPopupUpdate } from "../options/githubUpdate";
import { isFirefoxOrSafari } from "../utils/";

interface PopupFooterProps {
    copyPageLogs: () => Promise<void>;
}

interface PopupFooterState {}

function CommunityUpdateLink() {
    const [update, setUpdate] = React.useState<Awaited<ReturnType<typeof getPopupUpdate>>>(null);
    React.useEffect(() => {
        if (isFirefoxOrSafari()) return undefined;
        let active = true;
        void getPopupUpdate().then(result => { if (active) setUpdate(result); });
        return () => { active = false; };
    }, []);
    if (!update) return null;
    return (
        <div className="sbPopupUpdate">
            <a href={update.releaseUrl} target="_blank" rel="noopener noreferrer">
                {uiMessage("communityUpdateAvailable", update.tag)}
            </a>
        </div>
    );
}

class PopupFooter extends React.Component<PopupFooterProps, PopupFooterState> {
    render(): React.ReactNode {
        return (
            <footer id="sbFooter">
                <CommunityUpdateLink />
                <a onClick={() => chrome.runtime.sendMessage({ message: "openHelp" })}>
                    {uiMessage("help")}
                </a>
                <a href="https://bsb.young-heart-7bbd.workers.dev/" target="_blank" rel="noopener noreferrer">
                    {uiMessage("website")}
                </a>
                <a href="https://bili-community-segments-pilot-20261205.young-heart-7bbd.workers.dev/stats" target="_blank" rel="noopener noreferrer">
                    {uiMessage("viewLeaderboard")}
                </a>
                <br />
                <a href="https://github.com/yingluom/BilibiliSponsorBlock" target="_blank" rel="noopener noreferrer">
                    {uiMessage("projectRepo")}
                </a>
                <a href="https://bili-community-segments-pilot-20261205.young-heart-7bbd.workers.dev/community/api/ready" target="_blank" rel="noopener noreferrer">
                    {uiMessage("serverStatus")}
                </a>
                {showDonationLink() && (
                    <a href="https://github.com/yingluom/BilibiliSponsorBlock/issues/new/choose" target="_blank" rel="noopener noreferrer">
                        {uiMessage("communityFeedback")}
                    </a>
                )}
                <button
                    className="sbFooterButton"
                    onClick={() => void this.props.copyPageLogs()}
                >
                    {uiMessage("copyPageLogs")}
                </button>

                {/* if the don't show notice again variable is true, an option to disable should be available */}
                <button
                    style={Config.config.dontShowNotice ? {} : { display: "none" }}
                    onClick={(e) => {
                        (e.target as HTMLElement).style.display = "none";
                        Config.config.dontShowNotice = false;
                    }}
                >
                    {uiMessage("showNotice")}
                </button>
            </footer>
        );
    }
}

export default PopupFooter;

