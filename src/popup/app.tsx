import { segmentStatusMessage } from "./VideoInfo/segmentStatusMessage";
import { uiMessage } from "../utils/uiLocale";
import { ConfigProvider, message, theme } from "antd";
import * as React from "react";
import Config from "../config";
import { StorageChangesObject } from "../config/config";
import { IsChannelWhitelistedResponse, IsInfoFoundMessageResponse, Message, PageLogsResponse, PopupMessage } from "../messageTypes";
import { NewVideoID, PortVideo, SponsorTime } from "../types";
import { waitFor } from "../utils/index";
import ControlMenu from "./ControlMenu";
import PopupFooter from "./PopupFooter";
import { MessageHandler } from "./PopupMessageHandler";
import { PortVideoSection } from "./PortVideoSection";
import SubmitBox from "./SubmitBox";
import UserWork from "./UserWork";
import VideoInfo from "./VideoInfo/VideoInfo";

function app() {
    const videoInfoRef = React.createRef<VideoInfo>();
    const controlMenuRef = React.createRef<ControlMenu>();
    const portVideoRef = React.createRef<PortVideoSection>();
    const submitBoxRef = React.createRef<SubmitBox>();

    const [messageApi, messageContextHolder] = message.useMessage();

    const isEmbed = window !== window.top;
    React.useEffect(() => {
        if (isEmbed) window.parent.postMessage("bsb:popup-rendered", "*");
    }, [isEmbed]);

    const messageHandler = new MessageHandler();
    let port: chrome.runtime.Port = null;

    // Preserve native controls in the embedded popup instead of sending their keystrokes to the player.
    React.useEffect(() => {
        if (!isEmbed) return undefined;
        const forwardKey = (e: KeyboardEvent) => {
            if (e.defaultPrevented || e.isComposing || e.key === "ArrowUp" || e.key === "ArrowDown") return;
            const target = e.target;
            if (target instanceof Element) {
                if (target.closest('input, textarea, select, [contenteditable="true"]')) return;
                if ((e.key === " " || e.key === "Enter") &&
                    target.closest('summary, button, a[href], [role="button"], [role="switch"]')) return;
            }

            if (e.key === " ") {
                // No scrolling
                e.preventDefault();
            }

            sendTabMessage({
                message: "keydown",
                key: e.key,
                keyCode: e.keyCode,
                code: e.code,
                which: e.which,
                shiftKey: e.shiftKey,
                ctrlKey: e.ctrlKey,
                altKey: e.altKey,
                metaKey: e.metaKey,
            });
        };
        document.addEventListener("keydown", forwardKey);
        return () => document.removeEventListener("keydown", forwardKey);
    }, [isEmbed, sendTabMessage]);

    getSegmentsFromContentScript(false);

    if (!Config.configLocalListeners.includes(contentConfigUpdateListener)) {
        Config.configLocalListeners.push(contentConfigUpdateListener);
    }

    setupComPort();

    // For loading video info from the page
    let loadRetryCount = 0;
    function onTabs(tabs, updating: boolean): void {
        if (tabs[0]?.id == null) {
            displayNoVideo();
            return;
        }
        messageHandler.sendMessage(tabs[0].id, { message: "getVideoID" }, function (result) {
            if (result !== undefined && result.videoID) {
                setCurrentVideoID(result.videoID);
                loadTabData(tabs, updating);
            } else {
                // Handle error if it exists
                chrome.runtime.lastError;

                // This isn't a Bilibili video then, or at least the content script is not loaded
                displayNoVideo();

                // Try again in some time if a failure
                loadRetryCount++;
                if (loadRetryCount < 6) {
                    setTimeout(() => getSegmentsFromContentScript(false), 100 * loadRetryCount);
                }
            }
        });
    }

    async function loadTabData(tabs, updating: boolean): Promise<void> {
        await waitFor(() => Config.config !== null, 5000, 10);
        updateUnsubmittedSegments();

        messageHandler.sendMessage(tabs[0].id, { message: "isInfoFound", updating }, infoFound);
    }

    function getSegmentsFromContentScript(updating: boolean): void {
        messageHandler.query({ active: true, currentWindow: true }, (tabs) => onTabs(tabs, updating));
    }

    async function infoFound(request: IsInfoFoundMessageResponse) {
        // End any loading animation
        videoInfoRef.current.stopLoading();

        if (chrome.runtime.lastError || request?.found == undefined) {
            // This page doesn't have the injected content script, or at least not yet
            // or if request is undefined, then the page currently being browsed is not Bilibili
            displayNoVideo();
            return;
        }

        // show control menus
        submitBoxRef.current?.showSubmitBox();
        controlMenuRef.current.setState({ hasVideo: true });

        displayDownloadedSponsorTimes(request.sponsorTimes ?? [], request.time);
        displayPortVideo(request.portVideo);
        videoInfoRef.current.displayVideoWithMessage(uiMessage(segmentStatusMessage(request.found, request.status, request.usingCachedSegments)));

        // update whitelist status
        const response = (await sendTabMessageAsync({
            message: "isChannelWhitelisted",
        })) as IsChannelWhitelistedResponse;
        if (response) controlMenuRef.current.setState({ hasWhiteListed: response.value });
    }

    //display the video times from the array at the top, in a different section
    function displayDownloadedSponsorTimes(sponsorTimes: SponsorTime[], time: number) {
        videoInfoRef.current.displayDownloadedSponsorTimes(sponsorTimes, time);
    }

    function displayPortVideo(portVideo: PortVideo) {
        portVideoRef.current?.setPortVideo(portVideo);
    }

    /** this is not a Bilibili video page */
    function displayNoVideo() {
        controlMenuRef.current.setState({ hasVideo: false, hasWhiteListed: false });
        videoInfoRef.current.displayNoVideo();
        submitBoxRef.current?.hideSubmitBox();
        portVideoRef.current?.displayNoVideo();
    }

    /** Update Unsubmitted Segments when Config changes */
    function updateUnsubmittedSegments() {
        submitBoxRef.current?.updateUnsubmittedSegments();
    }

    function setCurrentVideoID(videoID: NewVideoID) {
        submitBoxRef.current?.setState({ currentVideoID: videoID });
    }

    function startLoadingAnimation() {
        videoInfoRef.current.startLoading();
    }

    function updateCurrentTime(currentTime: number) {
        videoInfoRef.current.setState({ currentTime: currentTime });
    }

    function copyToClipboard(text: string): void {
        if (!isEmbed) {
            window.navigator.clipboard.writeText(text);
        } else {
            sendTabMessage({
                message: "copyToClipboard",
                text,
            });
        }
    }

    function openOptionsAt(location: string) {
        chrome.runtime.sendMessage({ message: "openConfig", hash: location });
    }

    async function copyPageLogs(): Promise<void> {
        const response = (await sendTabMessageAsync({ message: "getLogs" })) as PageLogsResponse;
        if (!response?.page) {
            messageApi.error(uiMessage("copyPageLogsFailed"));
            return;
        }

        const exportPayload = {
            exportedAt: new Date().toISOString(),
            extensionVersion: chrome.runtime.getManifest().version,
            page: response.page,
            counts: response.counts,
            lifecycleSummary: response.lifecycleSummary,
            logs: response.logs,
        };

        copyToClipboard(JSON.stringify(exportPayload, null, 2));
        messageApi.success(uiMessage("copyPageLogsSuccess"));
    }

    function sendTabMessage(data: Message, callback?) {
        messageHandler.query(
            {
                active: true,
                currentWindow: true,
            },
            (tabs) => {
                if (tabs[0]?.id == null) {
                    callback?.();
                    return;
                }
                messageHandler.sendMessage(tabs[0].id, data, callback);
            }
        );
    }

    function sendTabMessageAsync(data: Message): Promise<unknown> {
        return new Promise((resolve) => sendTabMessage(data, (response) => resolve(response)));
    }

    function contentConfigUpdateListener(changes: StorageChangesObject) {
        for (const key in changes) {
            switch (key) {
                case "unsubmittedSegments":
                    updateUnsubmittedSegments();
                    break;
            }
        }
    }

    function setupComPort(): void {
        port = chrome.runtime.connect({ name: "popup" });
        port.onDisconnect.addListener(() => setupComPort());
        port.onMessage.addListener((msg) => onMessage(msg));
    }

    function onMessage(msg: PopupMessage) {
        switch (msg.message) {
            case "time":
                updateCurrentTime(msg.time);
                break;
            case "infoUpdated":
                infoFound(msg);
                break;
            case "videoChanged":
                setCurrentVideoID(msg.videoID);
                updateUnsubmittedSegments();
                controlMenuRef.current.setState({ hasWhiteListed: msg.whitelisted });

                // Clear segments list & start loading animation
                // We'll get a ping once they're loaded
                startLoadingAnimation();
                displayDownloadedSponsorTimes([], 0);
                portVideoRef.current?.displayNoVideo();
                break;
        }
    }

    return (
        <ConfigProvider theme={{ algorithm: theme.darkAlgorithm }}>
            {messageContextHolder}
            <div id="sponsorblockPopup" className="sponsorBlockPageBody sb-preload">
                <button
                    title={uiMessage("closePopup")}
                    className={"sbCloseButton" + (isEmbed ? "" : " hidden")}
                    onClick={() => {
                        if (isEmbed) window.parent.postMessage("bsb:popup-close", "*");
                        else sendTabMessage({ message: "closePopup" });
                    }}
                >
                    <img src="icons/close.png" width="15" height="15" alt="Close icon" />
                </button>

                {Config.config.testingServer && (
                    <div
                        id="sbBetaServerWarning"
                        title={uiMessage("openOptionsPage")}
                        onClick={() => openOptionsAt("advanced")}
                    >
                        {uiMessage("betaServerWarning")}
                    </div>
                )}

                {!Config.config.cleanPopup && (
                    <header className={"sbPopupLogo"}>
                        <img
                            src="icons/IconSponsorBlocker.svg"
                            alt={uiMessage("fullName")}
                            width="40"
                            height="40"
                            id="sponsorBlockPopupLogo"
                        />
                        <p className="u-mZ">{uiMessage("fullName")}</p>
                    </header>
                )}

                <VideoInfo
                    ref={videoInfoRef}
                    messageApi={messageApi}
                    sendTabMessage={sendTabMessage}
                    sendTabMessageAsync={sendTabMessageAsync}
                    copyToClipboard={copyToClipboard}
                />

                <ControlMenu
                    ref={controlMenuRef}
                    messageApi={messageApi}
                    openOptionsAt={openOptionsAt}
                    sendTabMessage={sendTabMessage}
                    sendTabMessageAsync={sendTabMessageAsync}
                />

                <PortVideoSection
                    ref={portVideoRef}
                    messageApi={messageApi}
                    sendTabMessageAsync={sendTabMessageAsync}
                />

                {/* <!-- Submit box --> */}
                {!Config.config.cleanPopup && (
                    <>
                        <SubmitBox
                            ref={submitBoxRef}
                            sendTabMessage={sendTabMessage}
                            sendTabMessageAsync={sendTabMessageAsync}
                        />

                        <UserWork messageApi={messageApi} copyToClipboard={copyToClipboard} />

                        <PopupFooter copyPageLogs={copyPageLogs} />
                    </>
                )}
            </div>
        </ConfigProvider>
    );
}

export default app;
