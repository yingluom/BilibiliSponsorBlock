import * as React from "react";
import { createRoot, Root } from "react-dom/client";
import UploaderSkipRulesComponent from "../components/options/UploaderSkipRulesComponent";

class UploaderSkipRules {
    ref: React.RefObject<UploaderSkipRulesComponent>;

    constructor(element: Element) {
        this.ref = React.createRef();
        const root: Root = createRoot(element);
        root.render(<UploaderSkipRulesComponent ref={this.ref} />);
    }
}

export default UploaderSkipRules;
