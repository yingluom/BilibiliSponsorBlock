import { uiMessage } from "../../utils/uiLocale";
import * as React from "react";

import * as CompileConfig from "../../../config.json";
import { Category } from "../../types";
import {CategorySkipOptionsComponent, DynamicSponsorHideOptionsComponent} from "./CategorySkipOptionsComponent";

export interface CategoryChooserProps {}

export interface CategoryChooserState {}

class CategoryChooserComponent extends React.Component<CategoryChooserProps, CategoryChooserState> {
    constructor(props: CategoryChooserProps) {
        super(props);

        // Setup state
        this.state = {};
    }

    render(): React.ReactElement {
        return (
            <table id="categoryChooserTable" className="categoryChooserTable">
                <tbody>
                    {/* Headers */}
                    <tr id={"CategoryOptionsRow"} className="categoryTableElement categoryTableHeader">
                        <th id={"CategoryOptionName"}>{uiMessage("category")}</th>

                        <th className="categoryInlineDescription">{uiMessage("rules_categoryDescription")}</th>

                        <th id={"CategorySkipOption"} className="skipOption">
                            {uiMessage("skipOption")}
                        </th>

                        <th id={"CategoryColorOption"} className="colorOption">
                            {uiMessage("seekBarColor")}
                        </th>

                        <th id={"CategoryPreviewColorOption"} className="previewColorOption">
                            {uiMessage("previewColor")}
                        </th>
                    </tr>

                    {this.getCategorySkipOptions()}
                </tbody>
            </table>
        );
    }

    getCategorySkipOptions(): JSX.Element[] {
        const elements: JSX.Element[] = [];

        for (const category of CompileConfig.categoryList) {
            elements.push(
                <CategorySkipOptionsComponent
                    category={category as Category}
                    key={category}
                ></CategorySkipOptionsComponent>
            );
        }

        return elements;
    }
}

class DynamicSponsorChooserComponent extends React.Component<CategoryChooserProps, CategoryChooserState> {
    constructor(props: CategoryChooserProps) {
        super(props);

        // Setup state
        this.state = {};
    }

    render(): React.ReactElement {
        return (
            <table id="categoryChooserTable" className="categoryChooserTable">
                <tbody>
                    <tr id={"CategoryOptionsRow"} className="categoryTableElement categoryTableHeader">
                        <th id={"CategoryOptionName"}>
                            {uiMessage("category")}
                        </th>

                        <th className="categoryInlineDescription">{uiMessage("rules_categoryDescription")}</th>

                        <th id={"CategoryHideOption"} className="HideOption">
                            {uiMessage("skipOptionDynamicSponsor")}
                        </th>
                        
                        <th id={"CategoryColorOption"} className="ColorOption">
                            {uiMessage("colorDynamicSponsor")}
                        </th>
                    </tr>


                    {this.getCategorySkipOptions()}
                </tbody>
            </table>
        );
    }

    getCategorySkipOptions(): JSX.Element[] {
        const elements: JSX.Element[] = [];
        const list = ["dynamicSponsor_sponsor", "dynamicSponsor_forward_sponsor", "dynamicSponsor_suspicion_sponsor"]

        for (const category of list) {
            elements.push(
                <DynamicSponsorHideOptionsComponent
                    category={category as Category}
                    key={category}
                ></DynamicSponsorHideOptionsComponent>
            );
        }

        return elements;
    }
}

export {CategoryChooserComponent, DynamicSponsorChooserComponent}
