import { uiMessage } from "./uiLocale";
import { objectToURI } from ".";
import Config from "../config";
import GenericNotice, { NoticeOptions } from "../render/GenericNotice";
import { asyncRequestToServer } from "../requests/requests";
import { getHash } from "../utils/hash";

export interface ChatConfig {
    displayName: string;
    composerInitialValue?: string;
    customDescription?: string;
}

export async function openWarningDialog(): Promise<void> {
    const userInfo = await asyncRequestToServer("GET", "/api/userInfo", {
        publicUserID: await getHash(Config.config.userID),
        values: ["warningReason"],
    });

    if (userInfo.ok) {
        const warningReason = JSON.parse(userInfo.responseText)?.warningReason;
        const userNameData = await asyncRequestToServer("GET", "/api/getUsername?userID=" + Config.config.userID);
        const userName = userNameData.ok ? JSON.parse(userNameData.responseText).userName : "";
        const publicUserID = await getHash(Config.config.userID);

        let notice: GenericNotice = null;
        const options: NoticeOptions = {
            title: uiMessage("deArrowMessageReceived"),
            textBoxes: [
                {
                    text: uiMessage("warningChatInfo"),
                    icon: null,
                },
                ...warningReason.split("\n").map((reason) => ({
                    text: reason,
                    icon: null,
                })),
            ],
            buttons: [
                {
                    name: uiMessage("questionButton"),
                    listener: () =>
                        openChat({
                            displayName: `${userName ? userName : ``}${userName !== publicUserID ? ` | ${publicUserID}` : ``
                                }`,
                        }),
                },
                {
                    name: uiMessage("warningConfirmButton"),
                    listener: async () => {
                        const result = await asyncRequestToServer("POST", "/api/warnUser", {
                            userID: Config.config.userID,
                            enabled: false,
                        });

                        if (result.ok) {
                            notice?.close();
                        } else {
                            alert(`${uiMessage("warningError")} ${result.status}`);
                        }
                    },
                },
            ],
            timed: false,
        };

        notice = new GenericNotice("warningNotice", options);
    }
}

export function openChat(config: ChatConfig): void {
    window.open("https://chat.sponsor.ajay.app/#" + objectToURI("", config, false));
}
