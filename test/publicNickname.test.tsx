/** @jest-environment jsdom */
import * as React from "react";
import { act } from "react";
import { createRoot } from "react-dom/client";
import PublicNickname from "../src/contributions/PublicNickname";
import { asyncRequestToServer } from "../src/requests/requests";
import { requestFirefoxDataPermission } from "../src/utils/firefoxDataPermissions";

jest.mock("../src/requests/requests", () => ({ asyncRequestToServer: jest.fn() }));
jest.mock("../src/utils/uiLocale", () => ({ uiMessage: (key: string) => key }));
jest.mock("../src/utils/firefoxDataPermissions", () => ({ requestFirefoxDataPermission: jest.fn() }));

test("denying nickname permission keeps the draft private, allows retry and never blocks withdrawal", async () => {
    const env = globalThis as typeof globalThis & { IS_REACT_ACT_ENVIRONMENT?: boolean };
    env.IS_REACT_ACT_ENVIRONMENT = true;
    const request = jest.mocked(asyncRequestToServer);
    const permission = jest.mocked(requestFirefoxDataPermission);
    const response = (nickname: string | null) => ({ status: 200, ok: true, responseText: JSON.stringify({ nickname }) });
    request.mockResolvedValueOnce(response(null)).mockResolvedValueOnce(response("Test")).mockResolvedValueOnce(response(null));
    permission.mockResolvedValueOnce(false).mockResolvedValueOnce(true);
    const updated = jest.fn();
    const container = document.createElement("div");
    document.body.appendChild(container);
    const root = createRoot(container);
    try {
        await act(async () => root.render(<PublicNickname onUpdated={updated} />));
        const input = container.querySelector("input");
        const publish = container.querySelector("button");
        await act(async () => {
            Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set.call(input, "Test");
            input.dispatchEvent(new Event("input", { bubbles: true }));
        });
        await act(async () => publish.click());
        expect(permission).toHaveBeenCalledWith("personallyIdentifyingInfo");
        expect(request).toHaveBeenCalledTimes(1);
        expect(request).toHaveBeenCalledWith("POST", "/api/publicNickname", { operation: "get" });
        expect(updated).not.toHaveBeenCalled();
        expect(container.querySelector('[role="alert"]').textContent).toBe("firefoxNicknamePermissionRequired");
        expect(input.value).toBe("Test");
        expect(publish.disabled).toBe(false);

        await act(async () => publish.click());
        expect(request).toHaveBeenLastCalledWith("POST", "/api/publicNickname", { operation: "publish", nickname: "Test" });
        expect(container.querySelector('[role="alert"]')).toBeNull();
        await act(async () => container.querySelector<HTMLButtonElement>('button[type="button"]').click());
        expect(request).toHaveBeenLastCalledWith("POST", "/api/publicNickname", { operation: "remove" });
        expect(permission).toHaveBeenCalledTimes(2);
        expect(updated).toHaveBeenCalledTimes(2);
        expect(input.value).toBe("");
    } finally {
        await act(async () => root.unmount());
        container.remove();
        delete env.IS_REACT_ACT_ENVIRONMENT;
    }
});
