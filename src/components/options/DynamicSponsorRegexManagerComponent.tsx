import { uiMessage, getUiLanguage } from "../../utils/uiLocale";
import * as React from "react";
import Config from "../../config";
import {
    DynamicSponsorRegexRule,
    SPONSOR_REGEX_FLAGS,
    SponsorRegexFlag,
    compileSponsorPattern,
    formatSponsorRuleDate,
    resolveSponsorRuleDisplayName,
    sanitizeSponsorRegexFlags,
    todaySponsorRuleDate,
} from "../../utils/sponsorRegex";
import {
    getBuiltinSponsorRegexRule,
    getDefaultSponsorRegexRules,
    getEffectiveSponsorRegexRules,
    getLatestDefaultUpdateDate,
    getUserSponsorRegexRules,
    setUserSponsorRegexRules,
} from "../../config/sponsorRegexOTA";

export interface DynamicSponsorRegexManagerProps {}

export type SponsorRegexCheckState = "idle" | "checking" | "updated" | "up-to-date" | "failed";

export interface DynamicSponsorRegexManagerState {
    rules: DynamicSponsorRegexRule[];
    flags: string;
    invalidRuleIds: string[];
    checkState: SponsorRegexCheckState;
}

function isBuiltinRule(ruleId: string): boolean {
    return getBuiltinSponsorRegexRule(ruleId) !== undefined;
}

function getRuleName(rule: DynamicSponsorRegexRule): string {
    return resolveSponsorRuleDisplayName(rule, getUiLanguage()) || rule.id;
}

/**
 * 内置规则只同步 id、pattern、enabled 和当前显示名称，其他元数据从默认规则继承。
 * 保存名称可在默认规则被移除后继续显示；已保存的名称也会覆盖后续 OTA 改名。
 */
function toSyncedUserRule(
    rule: DynamicSponsorRegexRule,
    builtin: DynamicSponsorRegexRule | undefined
): DynamicSponsorRegexRule {
    if (!builtin) return rule;

    const name = resolveSponsorRuleDisplayName(rule, getUiLanguage(), builtin.locales);
    const synced: DynamicSponsorRegexRule = { id: rule.id, pattern: rule.pattern, enabled: rule.enabled };
    if (name !== undefined) synced.name = name;

    return synced;
}

function getInvalidRuleIds(rules: DynamicSponsorRegexRule[], flags: string): string[] {
    return rules
        .filter((rule) => rule.pattern.trim() !== "" && compileSponsorPattern(rule.pattern, flags) === null)
        .map((rule) => rule.id);
}

function loadRules(flags: string): Pick<DynamicSponsorRegexManagerState, "rules" | "invalidRuleIds"> {
    const rules = getEffectiveSponsorRegexRules();

    return { rules, invalidRuleIds: getInvalidRuleIds(rules, flags) };
}

class DynamicSponsorRegexManagerComponent extends React.Component<
    DynamicSponsorRegexManagerProps,
    DynamicSponsorRegexManagerState
> {
    constructor(props: DynamicSponsorRegexManagerProps) {
        super(props);

        const flags = sanitizeSponsorRegexFlags(Config.config.dynamicAndCommentSponsorRegexFlags);

        this.state = { flags, ...loadRules(flags), checkState: "idle" };
    }

    /** 存储事件刷新规则时保留本次手动检查的状态。 */
    update(): void {
        const flags = sanitizeSponsorRegexFlags(Config.config.dynamicAndCommentSponsorRegexFlags);

        this.setState({ flags, ...loadRules(flags) });
    }

    render(): React.ReactElement {
        const rules = this.state.rules;
        const enabledCount = rules.filter((rule) => rule.enabled && rule.pattern.trim()).length;

        return (
            <>
                <div className="medium-description" style={{ marginBottom: "5px" }}>
                    <span className="optionLabel">{uiMessage("dynamicAndCommentSponsorRegexPattern")}</span>
                </div>
                <div className="small-description" style={{ marginBottom: "15px" }}>
                    {uiMessage("dynamicAndCommentSponsorRegexPatternDescription")}
                </div>

                <label className="input-container">
                    <span className="optionLabel">{uiMessage("dynamicAndCommentSponsorRegexFlags")}</span>
                    <span style={{ display: "inline-flex", gap: "12px", flexWrap: "wrap" }}>
                        {SPONSOR_REGEX_FLAGS.map((flag) => (
                            <span key={flag} style={{ display: "inline-flex", alignItems: "center", gap: "4px" }}>
                                <input
                                    id={`sponsorRegexFlag_${flag}`}
                                    type="checkbox"
                                    checked={this.state.flags.includes(flag)}
                                    onChange={(event) => this.toggleFlag(flag, event.target.checked)}
                                />
                                <label htmlFor={`sponsorRegexFlag_${flag}`}>
                                    {uiMessage(`dynamicSponsorRegexFlag_${flag}`)}
                                </label>
                            </span>
                        ))}
                    </span>
                </label>
                <div className="small-description" style={{ marginBottom: "15px" }}>
                    {uiMessage("dynamicAndCommentSponsorRegexFlagsDescription")}
                </div>

                {rules.length === 0 ? (
                    <div style={{ margin: "15px 0", color: "#888" }}>
                        {uiMessage("dynamicSponsorRegexRuleEmpty")}
                    </div>
                ) : (
                    <table className="categoryChooserTable" style={{ width: "100%" }}>
                        <thead>
                            <tr className="categoryTableElement categoryTableHeader">
                                <th>{uiMessage("dynamicSponsorRegexRuleEnabled")}</th>
                                <th>{uiMessage("dynamicSponsorRegexRuleName")}</th>
                                <th>{uiMessage("dynamicSponsorRegexRulePattern")}</th>
                                <th>{uiMessage("dynamicSponsorRegexRuleUpdateDate")}</th>
                                <th>{uiMessage("dynamicSponsorRegexRuleActions")}</th>
                            </tr>
                        </thead>
                        <tbody>
                            {rules.map((rule) => (
                                <tr key={rule.id} className="categoryTableElement" data-rule-id={rule.id}>
                                    <td>
                                        <input
                                            type="checkbox"
                                            checked={rule.enabled}
                                            onChange={(event) => this.updateRule(rule.id, { enabled: event.target.checked })}
                                        />
                                    </td>
                                    <td>{this.renderName(rule)}</td>
                                    <td>
                                        <input
                                            className="option-text-box"
                                            data-rule-pattern
                                            style={{
                                                width: "100%",
                                                minWidth: "220px",
                                                ...(this.state.invalidRuleIds.includes(rule.id)
                                                    ? { borderColor: "#e06c75" }
                                                    : {}),
                                            }}
                                            type="text"
                                            value={rule.pattern}
                                            spellCheck={false}
                                            placeholder={uiMessage("dynamicSponsorRegexRulePatternPlaceholder")}
                                            onChange={(event) => this.updateRule(rule.id, { pattern: event.target.value })}
                                        />
                                        {this.state.invalidRuleIds.includes(rule.id) && (
                                            <div className="small-description" style={{ color: "#e06c75" }}>
                                                {uiMessage("dynamicSponsorRegexRulePatternInvalid")}
                                            </div>
                                        )}
                                    </td>
                                    <td style={{ whiteSpace: "nowrap" }}>
                                        {formatSponsorRuleDate(rule.updateAt) ?? "—"}
                                    </td>
                                    <td style={{ whiteSpace: "nowrap" }}>
                                        {isBuiltinRule(rule.id) ? (
                                            <div
                                                className="option-button inline"
                                                style={{ fontSize: "0.9em", padding: "5px 10px" }}
                                                onClick={() => this.resetRule(rule.id)}
                                            >
                                                {uiMessage("dynamicSponsorRegexRuleReset")}
                                            </div>
                                        ) : (
                                            <div
                                                className="option-button inline"
                                                style={{ fontSize: "0.9em", padding: "5px 10px" }}
                                                onClick={() => this.removeRule(rule.id)}
                                            >
                                                {uiMessage("dynamicSponsorRegexRuleDelete")}
                                            </div>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}

                <div className="sponsor-regex-rule-actions">
                    <div id="addSponsorRegexRule" className="option-button inline" onClick={this.addCustomRule.bind(this)}>
                        {uiMessage("dynamicSponsorRegexRuleAdd")}
                    </div>
                    <div
                        id="resetSponsorRegexRules"
                        className="option-button inline"
                        onClick={this.resetAllRules.bind(this)}
                    >
                        {uiMessage("dynamicSponsorRegexRuleResetAll")}
                    </div>
                    <span className="sponsor-regex-rule-status">
                        {uiMessage("dynamicSponsorRegexRuleEnabledCount", [String(enabledCount)])}
                    </span>
                </div>

                <div className="sponsor-regex-rule-actions">
                    <div
                        id="checkSponsorRegexUpdate"
                        className="option-button inline"
                        onClick={this.checkRemoteConfig.bind(this)}
                    >
                        {uiMessage(
                            this.state.checkState === "checking"
                                ? "dynamicSponsorRegexConfigChecking"
                                : "dynamicSponsorRegexConfigCheck"
                        )}
                    </div>
                    <span id="sponsorRegexConfigStatus" className="sponsor-regex-rule-status">
                        {this.renderConfigStatus()}
                    </span>
                </div>
            </>
        );
    }

    private renderConfigStatus(): string {
        const latestDate = getLatestDefaultUpdateDate() ?? "";

        switch (this.state.checkState) {
            case "updated":
                return uiMessage("dynamicSponsorRegexConfigUpdated", [
                    String(getDefaultSponsorRegexRules().length),
                ]);
            case "up-to-date":
                return uiMessage("dynamicSponsorRegexConfigUpToDate");
            case "failed":
                return uiMessage("dynamicSponsorRegexConfigFailed");
            case "checking":
                return uiMessage("dynamicSponsorRegexConfigChecking");
            case "idle":
            default: {
                const remote = Config.local?.sponsorRegexRemoteConfig;
                return remote
                    ? uiMessage("dynamicSponsorRegexConfigSourceRemote", [latestDate])
                    : uiMessage("dynamicSponsorRegexConfigSourceBuiltin", [latestDate]);
            }
        }
    }

    private renderName(rule: DynamicSponsorRegexRule): React.ReactNode {
        if (isBuiltinRule(rule.id)) return getRuleName(rule);

        return (
            <input
                className="option-text-box"
                data-rule-name
                style={{ width: "100%", minWidth: "100px" }}
                type="text"
                value={rule.name ?? ""}
                placeholder={uiMessage("dynamicSponsorRegexRuleNamePlaceholder")}
                onChange={(event) => this.updateRule(rule.id, { name: event.target.value })}
            />
        );
    }

    private async checkRemoteConfig(): Promise<void> {
        if (this.state.checkState === "checking") return;

        this.setState({ checkState: "checking" });
        const result = await new Promise<{ status: "updated" | "up-to-date" | "failed" }>((resolve) => {
            chrome.runtime.sendMessage({ message: "checkSponsorRegexConfigUpdate" }, (response) => {
                resolve(chrome.runtime.lastError ? { status: "failed" } : response ?? { status: "failed" });
            });
        });
        // 先读取当前页面的配置；后台写入尚未同步到本页时，由存储事件补充刷新。
        this.update();
        this.setState({ checkState: result.status });
    }

    private toggleFlag(flag: SponsorRegexFlag, enabled: boolean): void {
        const selected = new Set(this.state.flags.split(""));
        if (enabled) {
            selected.add(flag);
        } else {
            selected.delete(flag);
        }

        // 按控件顺序序列化，保证相同选项生成相同的 flags。
        const flags = SPONSOR_REGEX_FLAGS.filter((candidate) => selected.has(candidate)).join("");

        this.setState({ flags, invalidRuleIds: getInvalidRuleIds(this.state.rules, flags) });
        Config.config.dynamicAndCommentSponsorRegexFlags = flags;
    }

    private updateRule(ruleId: string, changes: Partial<DynamicSponsorRegexRule>): void {
        const userRules = [...getUserSponsorRegexRules()];
        const index = userRules.findIndex((rule) => rule.id === ruleId);
        const builtin = getBuiltinSponsorRegexRule(ruleId);
        const base = index >= 0 ? userRules[index] : builtin ?? { id: ruleId, pattern: "", enabled: true };
        const updated: DynamicSponsorRegexRule = {
            ...base,
            ...changes,
            // 默认规则的日期由 OTA 提供；自定义规则记录用户修改日期。
            ...(builtin ? {} : { updateAt: todaySponsorRuleDate() }),
        };

        const synced = toSyncedUserRule(updated, builtin);
        if (index >= 0) userRules[index] = synced;
        else userRules.push(synced);

        setUserSponsorRegexRules(userRules);
        this.refreshState();
    }

    private resetRule(ruleId: string): void {
        setUserSponsorRegexRules(getUserSponsorRegexRules().filter((rule) => rule.id !== ruleId));
        this.refreshState();
    }

    private refreshState(): void {
        this.setState(loadRules(this.state.flags));
    }

    private addCustomRule(): void {
        // 随机后缀降低同一毫秒创建多条规则时的 id 冲突概率。
        const id = `custom_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
        setUserSponsorRegexRules([
            ...getUserSponsorRegexRules(),
            { id, name: "", pattern: "", enabled: true, updateAt: todaySponsorRuleDate() },
        ]);
        this.refreshState();
    }

    private removeRule(ruleId: string): void {
        if (!confirm(uiMessage("dynamicSponsorRegexRuleConfirmDelete"))) return;

        setUserSponsorRegexRules(getUserSponsorRegexRules().filter((rule) => rule.id !== ruleId));
        this.refreshState();
    }

    private resetAllRules(): void {
        if (!confirm(uiMessage("dynamicSponsorRegexRuleConfirmReset"))) return;

        setUserSponsorRegexRules([]);
        this.refreshState();
    }
}

export default DynamicSponsorRegexManagerComponent;
