import { uiMessage } from "../../utils/uiLocale";
import * as React from "react";

import Config from "../../config";
import { setCategorySelection } from "../../config/categoryConfig";
import { submissionGuidePath } from "../../utils/submissionGuide";
import { Category, CategorySkipOption, DynamicSponsorOption } from "../../types";

import { getCategorySuffix } from "../../utils/categoryUtils";
import ToggleOptionComponent from "./ToggleOptionComponent";

export interface CategorySkipOptionsProps {
    category: Category;
    colors?: boolean;
    defaultColor?: string;
    defaultPreviewColor?: string;
    children?: React.ReactNode;
}

export interface CategorySkipOptionsState {
    color: string;
    previewColor?: string;
}

export interface ToggleOption {
    configKey: string;
    label: string;
    dontDisable?: boolean;
}

class CategorySkipOptionsComponent extends React.Component<CategorySkipOptionsProps, CategorySkipOptionsState> {
    setBarColorTimeout: NodeJS.Timeout;

    constructor(props: CategorySkipOptionsProps) {
        super(props);

        // Setup state
        this.state = {
            color: props.defaultColor || Config.config.barTypes[this.props.category]?.color,
            previewColor: props.defaultPreviewColor || Config.config.barTypes["preview-" + this.props.category]?.color,
        };
    }

    render(): React.ReactElement {
        let defaultOption = "disable";
        // Set the default opton properly
        for (const categorySelection of Config.config.categorySelections) {
            if (categorySelection.name === this.props.category) {
                switch (categorySelection.option) {
                    case CategorySkipOption.ShowOverlay:
                        defaultOption = "showOverlay";
                        break;
                    case CategorySkipOption.ManualSkip:
                        defaultOption = "manualSkip";
                        break;
                    case CategorySkipOption.AutoSkip:
                        defaultOption = "autoSkip";
                        break;
                }

                break;
            }
        }

        return (
            <>
                <tr id={this.props.category + "OptionsRow"} className={`categoryTableElement`}>
                    <td className="category-name-cell">
                        <details className="category-help">
                            <summary id={this.props.category + "OptionName"} className="categoryTableLabel">
                                <span className="category-dot" style={{ backgroundColor: this.state.color }} aria-hidden="true"/>
                                {uiMessage("category_" + this.props.category)}
                            </summary>
                            <div className="category-explanation">{this.renderDescription()}</div>
                        </details>
                    </td>

                    <td id={this.props.category + "SkipOption"} className="skipOption">
                        <select
                            className="optionsSelector"
                            aria-labelledby={this.props.category + "OptionName"}
                            defaultValue={defaultOption}
                            onChange={this.skipOptionSelected.bind(this)}
                        >
                            {this.getCategorySkipOptions()}
                        </select>
                    </td>

                    <td id={this.props.category + "ColorOption"} className="colorOption" data-label={uiMessage("seekBarColor")}>
                        <input
                            className="categoryColorTextBox option-text-box"
                            type="color"
                            aria-label={uiMessage("category_" + this.props.category) + " · " + uiMessage("seekBarColor")}
                            onChange={(event) => this.setColorState(event, false)}
                            value={this.state.color}
                        />
                    </td>

                    {!["exclusive_access"].includes(this.props.category) && (
                        <td id={this.props.category + "PreviewColorOption"} className="previewColorOption" data-label={uiMessage("previewColor")}>
                            <input
                                className="categoryColorTextBox option-text-box"
                                type="color"
                                aria-label={uiMessage("category_" + this.props.category) + " · " + uiMessage("previewColor")}
                                onChange={(event) => this.setColorState(event, true)}
                                value={this.state.previewColor}
                            />
                        </td>
                    )}
                </tr>

                {this.getExtraOptionComponents(this.props.category)}
            </>
        );
    }

    renderDescription(): JSX.Element {
        const description = uiMessage("category_" + this.props.category + "_description");
        return <><span title={description}>{description}</span>{" "}
            <a href={chrome.runtime.getURL(submissionGuidePath(this.props.category))} target="_blank" rel="noreferrer">
                {uiMessage("LearnMore")}
            </a></>;
    }

    skipOptionSelected(event: React.ChangeEvent<HTMLSelectElement>): void {
        let option: CategorySkipOption;

        switch (event.target.value) {
            case "disable":
                option = CategorySkipOption.Disabled;
                break;
            case "showOverlay":
                option = CategorySkipOption.ShowOverlay;

                break;
            case "manualSkip":
                option = CategorySkipOption.ManualSkip;

                break;
            case "autoSkip":
                option = CategorySkipOption.AutoSkip;

                if (this.props.category === "filler" && !Config.config.isVip) {
                    if (!confirm(uiMessage("FillerWarning"))) {
                        event.target.value = "disable";
                    }
                }

                break;
        }

        Config.config.categorySelections = setCategorySelection(Config.config.categorySelections, this.props.category, option);
    }

    getCategorySkipOptions(): JSX.Element[] {
        const elements: JSX.Element[] = [];

        let optionNames = ["disable", "showOverlay", "manualSkip", "autoSkip"];
        if (this.props.category === "exclusive_access") optionNames = ["disable", "showOverlay"];

        for (const optionName of optionNames) {
            elements.push(
                <option key={optionName} value={optionName}>
                    {uiMessage(
                        optionName !== "disable" ? optionName + getCategorySuffix(this.props.category) : optionName
                    )}
                </option>
            );
        }

        return elements;
    }

    setColorState(event: React.FormEvent<HTMLInputElement>, preview: boolean): void {
        clearTimeout(this.setBarColorTimeout);

        if (preview) {
            this.setState({
                previewColor: event.currentTarget.value,
            });

            Config.config.barTypes["preview-" + this.props.category].color = event.currentTarget.value;
        } else {
            this.setState({
                color: event.currentTarget.value,
            });

            Config.config.barTypes[this.props.category].color = event.currentTarget.value;
        }

        // Make listener get called
        this.setBarColorTimeout = setTimeout(() => {
            Config.config.barTypes = Config.config.barTypes;
        }, 50);
    }

    getExtraOptionComponents(category: string): JSX.Element[] {
        const result = [];
        for (const option of this.getExtraOptions(category)) {
            result.push(
                <tr key={option.configKey}>
                    <td id={`${category}_${option.configKey}`} className="categoryExtraOptions" colSpan={this.props.colors ? 4 : 2}>
                        <ToggleOptionComponent
                            configKey={option.configKey}
                            label={option.label}
                            style={{ width: "inherit" }}
                        />
                    </td>
                </tr>
            );
        }

        return result;
    }

    getExtraOptions(category: string): ToggleOption[] {
        switch (category) {
            case "music_offtopic":
                return [
                    {
                        configKey: "autoSkipOnMusicVideos",
                        label: uiMessage("autoSkipOnMusicVideos"),
                    },
                ];
            default:
                return [];
        }
    }
}

class DynamicSponsorHideOptionsComponent extends React.Component<CategorySkipOptionsProps, CategorySkipOptionsState> {
    setBarColorTimeout: NodeJS.Timeout;

    constructor(props: CategorySkipOptionsProps) {
        super(props);

        // Setup state
        this.state = {
            color: props.defaultColor || Config.config.dynamicSponsorTypes[this.props.category]?.color
        };
    }

    render(): React.ReactElement {
        let defaultOption = "disable";
        // Set the default opton properly
        for (const categorySelection of Config.config.dynamicSponsorSelections) {
            if (categorySelection.name === this.props.category) {
                switch (categorySelection.option) {
                    case DynamicSponsorOption.ShowOverlay:
                        defaultOption = "showOverlay_DynamicSponsor";
                        break;
                    case DynamicSponsorOption.Hide:
                        defaultOption = "Hide_DynamicSponsor";
                        break;
                }

                break;
            }
        }

        return (
            <>
                <tr id={this.props.category + "OptionsRow"} className={`categoryTableElement`}>
                    <td id={this.props.category + "OptionName"} className="categoryTableLabel">
                        {uiMessage("category_" + this.props.category)}
                    </td>

                    <td className="categoryInlineDescription">
                        {uiMessage("category_" + this.props.category + "_description")}
                    </td>

                    <td id={this.props.category + "SkipOption"} className="skipOption">
                        <select
                            className="optionsSelector"
                            defaultValue={defaultOption}
                            onChange={this.skipOptionSelected.bind(this)}
                        >
                            {this.getCategorySkipOptions()}
                        </select>
                    </td>

                    <td id={this.props.category + "ColorOption"} className="colorOption">
                        <input
                            className="categoryColorTextBox option-text-box"
                            type="color"
                            onChange={(event) => this.setColorState(event)}
                            value={this.state.color}
                        />
                    </td>
                </tr>

                <tr
                    id={this.props.category + "DescriptionRow"}
                    className={`small-description categoryTableDescription`}
                >
                    <td colSpan={2}>
                        {uiMessage("category_" + this.props.category + "_description")}
                    </td>
                </tr>
            </>
        );
    }

    skipOptionSelected(event: React.ChangeEvent<HTMLSelectElement>): void {
        let option: DynamicSponsorOption;

        switch (event.target.value) {
            case "disable":
                Config.config.dynamicSponsorSelections = Config.config.dynamicSponsorSelections.filter(
                    (dynamicSponsorSelections) => dynamicSponsorSelections.name !== this.props.category
                );
                return;
            case "showOverlay_DynamicSponsor":
                option = DynamicSponsorOption.ShowOverlay;

                break;
            case "Hide_DynamicSponsor":
                option = DynamicSponsorOption.Hide;

                break;
        }

        const existingSelection = Config.config.dynamicSponsorSelections.find(
            (selection) => selection.name === this.props.category
        );
        if (existingSelection) {
            existingSelection.option = option;
        } else {
            Config.config.dynamicSponsorSelections.push({
                name: this.props.category,
                option: option,
            });
        }

        Config.forceSyncUpdate("dynamicSponsorSelections");
    }

    getCategorySkipOptions(): JSX.Element[] {
        const elements: JSX.Element[] = [];

        const optionNames = ["disable", "showOverlay_DynamicSponsor", "Hide_DynamicSponsor"];

        for (const optionName of optionNames) {
            elements.push(
                <option key={optionName} value={optionName}>
                    {uiMessage(optionName)}
                </option>
            );
        }

        return elements;
    }

    setColorState(event: React.FormEvent<HTMLInputElement>): void {
        clearTimeout(this.setBarColorTimeout);

        this.setState({
            color: event.currentTarget.value,
        });

        Config.config.dynamicSponsorTypes[this.props.category].color = event.currentTarget.value;


        // Make listener get called
        this.setBarColorTimeout = setTimeout(() => {
            Config.config.dynamicSponsorTypes = Config.config.dynamicSponsorTypes;
        }, 50);
    }
}

export {CategorySkipOptionsComponent, DynamicSponsorHideOptionsComponent}
