import { uiMessage } from "../../utils/uiLocale";
import * as React from "react";
import Config from "../../config";
import {
    removeUploaderSkipRule,
    upsertUploaderSkipRule,
} from "../../config/uploaderSkipRules";

export interface UploaderSkipRulesProps {}

interface UploaderSkipRulesState {
    uploaderID: string;
    uploaderName: string;
    introSeconds: string;
    outroSeconds: string;
    error: string;
}

class UploaderSkipRulesComponent extends React.Component<UploaderSkipRulesProps, UploaderSkipRulesState> {
    private syncListener = () => this.forceUpdate();

    constructor(props: UploaderSkipRulesProps) {
        super(props);
        this.state = {
            uploaderID: "",
            uploaderName: "",
            introSeconds: "15",
            outroSeconds: "0",
            error: "",
        };
    }

    componentDidMount(): void {
        if (!Config.configSyncListeners.includes(this.syncListener)) {
            Config.configSyncListeners.push(this.syncListener);
        }
    }

    componentWillUnmount(): void {
        Config.configSyncListeners = Config.configSyncListeners.filter((cb) => cb !== this.syncListener);
    }

    private handleAdd = (event: React.FormEvent): void => {
        event.preventDefault();
        const uploaderID = this.state.uploaderID.trim();
        const intro = Number(this.state.introSeconds || 0);
        const outro = Number(this.state.outroSeconds || 0);
        if (!/^[1-9]\d*$/.test(uploaderID) || ((!Number.isFinite(intro) || intro <= 0) && (!Number.isFinite(outro) || outro <= 0))) {
            this.setState({ error: uiMessage("uploaderRuleInvalidInput") });
            return;
        }
        Config.config.uploaderSkipRules = upsertUploaderSkipRule(Config.config.uploaderSkipRules || [], {
            uploaderID,
            uploaderName: this.state.uploaderName.trim() || undefined,
            introSeconds: Number.isFinite(intro) ? intro : 0,
            outroSeconds: Number.isFinite(outro) ? outro : 0,
            enabled: true,
        });
        this.setState({ uploaderID: "", uploaderName: "", error: "" });
        this.forceUpdate();
    };

    private toggleRule(uploaderID: string): void {
        const current = (Config.config.uploaderSkipRules || []).find((rule) => rule.uploaderID === uploaderID);
        if (!current) return;
        Config.config.uploaderSkipRules = upsertUploaderSkipRule(Config.config.uploaderSkipRules || [], {
            ...current,
            enabled: !current.enabled,
        });
        this.forceUpdate();
    }

    private deleteRule(uploaderID: string): void {
        Config.config.uploaderSkipRules = removeUploaderSkipRule(Config.config.uploaderSkipRules || [], uploaderID);
        this.forceUpdate();
    }

    render(): React.ReactElement {
        const rules = Config.config.uploaderSkipRules || [];

        return (
            <div className="uploader-skip-rules-section">
                <h2>{uiMessage("uploaderRuleTitle")}</h2>
                <div className="small-description" style={{ marginBottom: "10px" }}>
                    {uiMessage("uploaderRuleDescription")}
                </div>

                <form className="uploader-rule-form" onSubmit={this.handleAdd}>
                    <input
                        id="uploaderRuleIdInput"
                        className="option-text-box"
                        type="text"
                        placeholder={uiMessage("whitelistUploaderId")}
                        value={this.state.uploaderID}
                        onChange={(e) => this.setState({ uploaderID: e.target.value, error: "" })}
                    />
                    <input
                        id="uploaderRuleNameInput"
                        className="option-text-box"
                        type="text"
                        placeholder={uiMessage("uploaderRuleNameOptional")}
                        value={this.state.uploaderName}
                        onChange={(e) => this.setState({ uploaderName: e.target.value })}
                    />
                    <label className="uploader-rule-seconds-field">
                        <span>{uiMessage("uploaderRuleIntroSeconds")}</span>
                        <input
                            id="uploaderRuleIntroInput"
                            className="option-text-box"
                            type="number"
                            min="0"
                            max="3600"
                            step="1"
                            value={this.state.introSeconds}
                            onChange={(e) => this.setState({ introSeconds: e.target.value, error: "" })}
                        />
                    </label>
                    <label className="uploader-rule-seconds-field">
                        <span>{uiMessage("uploaderRuleOutroSeconds")}</span>
                        <input
                            id="uploaderRuleOutroInput"
                            className="option-text-box"
                            type="number"
                            min="0"
                            max="3600"
                            step="1"
                            value={this.state.outroSeconds}
                            onChange={(e) => this.setState({ outroSeconds: e.target.value, error: "" })}
                        />
                    </label>
                    <button id="uploaderRuleAddButton" type="submit" className="option-button inline">
                        {uiMessage("uploaderRuleAdd")}
                    </button>
                </form>
                {this.state.error && <div className="uploader-rule-error" role="alert">{this.state.error}</div>}

                {rules.length === 0 ? (
                    <div style={{ marginTop: "12px", color: "var(--description, #888)" }}>
                        {uiMessage("uploaderRuleEmpty")}
                    </div>
                ) : (
                    <div style={{ maxHeight: "300px", overflowY: "auto", marginTop: "12px" }}>
                        <table className="categoryChooserTable">
                            <thead>
                                <tr className="categoryTableElement categoryTableHeader">
                                    <th>{uiMessage("whitelistUploaderName")}</th>
                                    <th>{uiMessage("whitelistUploaderId")}</th>
                                    <th>{uiMessage("uploaderRuleIntroSeconds")}</th>
                                    <th>{uiMessage("uploaderRuleOutroSeconds")}</th>
                                    <th>{uiMessage("whitelistActions")}</th>
                                </tr>
                            </thead>
                            <tbody>
                                {rules.map((rule) => (
                                    <tr key={rule.uploaderID} className="categoryTableElement" style={{ opacity: rule.enabled ? 1 : 0.6 }}>
                                        <td>
                                            <a
                                                href={`https://space.bilibili.com/${rule.uploaderID}`}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                style={{ color: "inherit", textDecoration: "underline" }}
                                            >
                                                {rule.uploaderName || rule.uploaderID}
                                            </a>
                                        </td>
                                        <td>{rule.uploaderID}</td>
                                        <td>{rule.introSeconds}s</td>
                                        <td>{rule.outroSeconds}s</td>
                                        <td>
                                            <div className="uploader-rule-row-actions">
                                                <button
                                                    type="button"
                                                    className="option-button inline"
                                                    style={{ fontSize: "0.88em", padding: "4px 9px" }}
                                                    onClick={() => this.toggleRule(rule.uploaderID)}
                                                >
                                                    {uiMessage(rule.enabled ? "uploaderRuleDisable" : "uploaderRuleEnable")}
                                                </button>
                                                <button
                                                    type="button"
                                                    className="option-button inline"
                                                    style={{ fontSize: "0.88em", padding: "4px 9px" }}
                                                    onClick={() => this.deleteRule(rule.uploaderID)}
                                                >
                                                    {uiMessage("whitelistRemove")}
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        );
    }
}

export default UploaderSkipRulesComponent;
