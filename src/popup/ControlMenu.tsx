import { uiMessage } from "../utils/uiLocale";
import { ConfigProvider, Switch, theme } from "antd";
import { MessageInstance } from "antd/es/message/interface";
import * as React from "react";
import Config from "../config";
import { getUploaderSkipRule, removeUploaderSkipRule, upsertUploaderSkipRule } from "../config/uploaderSkipRules";
import { GetChannelIDResponse, GetChannelInfoResponse, Message } from "../messageTypes";

interface ControlMenuProps {
    messageApi: MessageInstance;

    openOptionsAt: (section: string) => void;
    sendTabMessage: (data: Message, callback?) => void;
    sendTabMessageAsync: (data: Message) => Promise<unknown>;
}

interface ControlMenuState {
    hasVideo: boolean;
    hasWhiteListed: boolean;
    disableSkipping: boolean;
    uploaderRuleOpen: boolean;
    uploaderID: string;
    uploaderName: string;
    introSeconds: string;
    outroSeconds: string;
}

class ControlMenu extends React.Component<ControlMenuProps, ControlMenuState> {
    constructor(props: ControlMenuProps) {
        super(props);
        this.state = {
            hasVideo: false,
            hasWhiteListed: false,
            disableSkipping: Config.config.disableSkipping,
            uploaderRuleOpen: false,
            uploaderID: "",
            uploaderName: "",
            introSeconds: "0",
            outroSeconds: "0",
        };
    }

    componentDidUpdate(_prevProps: ControlMenuProps, prevState: ControlMenuState): void {
        if (!prevState.hasVideo && this.state.hasVideo) {
            void this.refreshUploaderInfo();
        } else if (prevState.hasVideo && !this.state.hasVideo && this.state.uploaderRuleOpen) {
            this.setState({ uploaderRuleOpen: false, uploaderID: "", uploaderName: "" });
        }
    }

    async refreshUploaderInfo(): Promise<void> {
        const response = (await this.props.sendTabMessageAsync({ message: "getChannelInfo" })) as GetChannelInfoResponse | undefined;
        const uploaderID = response?.channelID ?? "";
        const rule = getUploaderSkipRule(Config.config.uploaderSkipRules, uploaderID);
        this.setState({
            uploaderID,
            uploaderName: response?.channelName || "",
            introSeconds: rule ? String(rule.introSeconds) : "0",
            outroSeconds: rule ? String(rule.outroSeconds) : "0",
        });
    }

    async toggleUploaderRulePanel(): Promise<void> {
        if (!this.state.uploaderRuleOpen && !this.state.uploaderID) {
            await this.refreshUploaderInfo();
        }
        this.setState((prev) => ({ uploaderRuleOpen: !prev.uploaderRuleOpen }));
    }

    saveUploaderRule = (): void => {
        const { uploaderID, uploaderName } = this.state;
        if (!uploaderID) {
            this.props.messageApi.error(uiMessage("channelDataNotFound"));
            return;
        }
        const introSeconds = Math.max(0, Number(this.state.introSeconds || 0));
        const outroSeconds = Math.max(0, Number(this.state.outroSeconds || 0));
        if (!Number.isFinite(introSeconds) || !Number.isFinite(outroSeconds) || (introSeconds <= 0 && outroSeconds <= 0)) {
            this.clearUploaderRule();
            return;
        }
        Config.config.uploaderSkipRules = upsertUploaderSkipRule(Config.config.uploaderSkipRules || [], {
            uploaderID,
            uploaderName: uploaderName || undefined,
            introSeconds,
            outroSeconds,
            enabled: true,
        });
        this.props.sendTabMessage({ message: "uploaderSkipRuleChanged" });
        this.props.messageApi.success(uiMessage("uploaderRuleSaved"));
        this.setState({ uploaderRuleOpen: false });
    };

    clearUploaderRule = (): void => {
        if (!this.state.uploaderID) return;
        Config.config.uploaderSkipRules = removeUploaderSkipRule(Config.config.uploaderSkipRules || [], this.state.uploaderID);
        this.props.sendTabMessage({ message: "uploaderSkipRuleChanged" });
        this.props.messageApi.success(uiMessage("uploaderRuleCleared"));
        this.setState({ introSeconds: "0", outroSeconds: "0", uploaderRuleOpen: false });
    };

    toggleWhiteList() {
        if (this.state.hasWhiteListed) {
            this.unwhitelistChannel();
        } else {
            this.whitelistChannel();
        }
    }

    async whitelistChannel() {
        //get the channel info
        const response = (await this.props.sendTabMessageAsync({ message: "getChannelInfo" })) as import("../messageTypes").GetChannelInfoResponse;
        if (!response.channelID) {
            this.props.messageApi.error(
                uiMessage("channelDataNotFound") +
                    " https://github.com/yingluom/BilibiliSponsorBlock/issues/new/choose"
            );
            return;
        }

        //get whitelisted channels
        let whitelistedChannels = Config.config.whitelistedChannels;
        if (whitelistedChannels == undefined) {
            whitelistedChannels = [];
        }

        // add on this channel with name
        whitelistedChannels.push({
            id: response.channelID,
            name: response.channelName,
        });

        //change button
        this.setState({ hasWhiteListed: true });

        //save this
        Config.config.whitelistedChannels = whitelistedChannels;

        //send a message to the client
        this.props.sendTabMessage({
            message: "whitelistChange",
            value: true,
        });
    }

    async unwhitelistChannel() {
        //get the channel id
        const response = (await this.props.sendTabMessageAsync({ message: "getChannelID" })) as GetChannelIDResponse;

        //get whitelisted channels
        let whitelistedChannels = Config.config.whitelistedChannels;
        if (whitelistedChannels == undefined) {
            whitelistedChannels = [];
        }

        //remove this channel
        const index = whitelistedChannels.findIndex(ch => ch.id === response.channelID);
        if (index !== -1) {
            whitelistedChannels.splice(index, 1);
        }

        //change button
        this.setState({ hasWhiteListed: false });

        //save this
        Config.config.whitelistedChannels = whitelistedChannels;

        //send a message to the client
        this.props.sendTabMessage({
            message: "whitelistChange",
            value: false,
        });
    }

    /**
     * Should skipping be disabled (visuals stay)
     */
    toggleSkipping() {
        Config.config.disableSkipping = !Config.config.disableSkipping;
        this.setState({ disableSkipping: Config.config.disableSkipping });
    }

    render() {
        return (
            <>
                {/* <!-- Toggle Box --> */}
                <div className="sbControlsMenu">
                    <button
                        type="button"
                        aria-pressed={this.state.hasWhiteListed}
                        className={"sbControlsMenu-item" + (this.state.hasVideo ? "" : " hidden")}
                        onClick={this.toggleWhiteList.bind(this)}
                    >
                        <svg
                            viewBox="0 0 24 24"
                            width="23"
                            height="23"
                            className={
                                "SBWhitelistIcon sbControlsMenu-itemIcon" +
                                (this.state.hasWhiteListed ? " rotated" : "")
                            }
                        >
                            <path d="M24 10H14V0h-4v10H0v4h10v10h4V14h10z" />
                        </svg>

                        <span>
                            {uiMessage(
                                this.state.hasWhiteListed ? "removeFromWhitelist" : "whitelistChannel"
                            )}
                        </span>
                    </button>

                    <label htmlFor="toggleSwitch" className="toggleSwitchContainer sbControlsMenu-item">
                        <ConfigProvider
                            theme={{
                                algorithm: theme.defaultAlgorithm,
                                token: {
                                    colorPrimary: "#387666",
                                    colorTextQuaternary: "#697d78",
                                    colorTextTertiary: "#526a63",
                                },
                                components: { Switch: { trackMinWidth: 50, trackHeight: 23 } },
                            }}
                        >
                            <Switch
                                id="toggleSwitch"
                                checked={!this.state.disableSkipping}
                                onChange={this.toggleSkipping.bind(this)}
                                className="toggleSwitchContainer-switch"
                            ></Switch>
                        </ConfigProvider>
                        <span>
                            {uiMessage(this.state.disableSkipping ? "enableSkipping" : "disableSkipping")}
                        </span>
                    </label>
                    <button
                        className="sbControlsMenu-item"
                        title={uiMessage("optionsInfo")}
                        onClick={() => this.props.openOptionsAt("behavior")}
                    >
                        <img
                            src="/icons/settings.svg"
                            alt=""
                            width="23"
                            height="23"
                            className="sbControlsMenu-itemIcon"
                        />
                        {uiMessage("Options")}
                    </button>
                </div>

                {this.state.hasVideo && (
                    <div className="sbUploaderRuleBar">
                        <button
                            id="uploaderRuleToggle"
                            type="button"
                            className="sbUploaderRuleToggle"
                            aria-expanded={this.state.uploaderRuleOpen}
                            onClick={() => void this.toggleUploaderRulePanel()}
                        >
                            <span>{uiMessage("uploaderRuleButton")}</span>
                            {(() => {
                                const activeRule = getUploaderSkipRule(Config.config.uploaderSkipRules, this.state.uploaderID);
                                if (!activeRule || !activeRule.enabled) return null;
                                const parts: string[] = [];
                                if (activeRule.introSeconds > 0) parts.push(`${uiMessage("uploaderRuleIntroShort")} ${activeRule.introSeconds}s`);
                                if (activeRule.outroSeconds > 0) parts.push(`${uiMessage("uploaderRuleOutroShort")} ${activeRule.outroSeconds}s`);
                                return parts.length ? <span className="sbUploaderRuleBadge">{parts.join(" · ")}</span> : null;
                            })()}
                        </button>
                        {this.state.uploaderRuleOpen && (
                            <div className="sbUploaderRuleEditor" id="uploaderRuleEditor">
                                <div className="sbUploaderRuleMeta">
                                    <strong>{this.state.uploaderName || uiMessage("whitelistUnknownUploader")}</strong>
                                    {this.state.uploaderID && <span>UID {this.state.uploaderID}</span>}
                                </div>
                                <div className="sbUploaderRuleField">
                                    <label htmlFor="popupUploaderIntro">{uiMessage("uploaderRuleIntroSeconds")}</label>
                                    <div className="sbUploaderRuleInputs">
                                        <input
                                            id="popupUploaderIntro"
                                            type="number"
                                            min="0"
                                            max="3600"
                                            step="1"
                                            value={this.state.introSeconds}
                                            onChange={(e) => this.setState({ introSeconds: e.target.value })}
                                        />
                                        {[0, 10, 15, 30].map((sec) => (
                                            <button
                                                key={`intro-${sec}`}
                                                type="button"
                                                className="sbUploaderPresetBtn"
                                                onClick={() => this.setState({ introSeconds: String(sec) })}
                                            >
                                                {sec}s
                                            </button>
                                        ))}
                                    </div>
                                </div>
                                <div className="sbUploaderRuleField">
                                    <label htmlFor="popupUploaderOutro">{uiMessage("uploaderRuleOutroSeconds")}</label>
                                    <div className="sbUploaderRuleInputs">
                                        <input
                                            id="popupUploaderOutro"
                                            type="number"
                                            min="0"
                                            max="3600"
                                            step="1"
                                            value={this.state.outroSeconds}
                                            onChange={(e) => this.setState({ outroSeconds: e.target.value })}
                                        />
                                        {[0, 10, 20, 30].map((sec) => (
                                            <button
                                                key={`outro-${sec}`}
                                                type="button"
                                                className="sbUploaderPresetBtn"
                                                onClick={() => this.setState({ outroSeconds: String(sec) })}
                                            >
                                                {sec}s
                                            </button>
                                        ))}
                                    </div>
                                </div>
                                <div className="sbUploaderRuleActions">
                                    <button id="popupUploaderSave" type="button" className="sbMediumButton" onClick={this.saveUploaderRule}>
                                        {uiMessage("save")}
                                    </button>
                                    <button id="popupUploaderClear" type="button" className="sbUploaderPresetBtn" onClick={this.clearUploaderRule}>
                                        {uiMessage("uploaderRuleClear")}
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                )}

                <a
                    id="whitelistForceCheck"
                    className={this.state.hasWhiteListed && !Config.config.forceChannelCheck ? "" : "hidden"}
                    onClick={() => this.props.openOptionsAt("behavior")}
                >
                    {uiMessage("forceChannelCheckPopup")}
                </a>
            </>
        );
    }
}

export default ControlMenu;
