import { uiMessage } from "../../utils/uiLocale";
import { Button } from "antd";
import { MessageInstance } from "antd/es/message/interface";
import * as React from "react";
import { RefreshIcon } from "../../components/icon/refresh";
import Config from "../../config";
import { Message, RefreshSegmentsResponse } from "../../messageTypes";
import { SponsorTime } from "../../types";
import { exportTimes } from "../../utils/exporter";
import { groupSimilarSkips } from "../../utils/segmentGroups";
import PopupSegment from "./PopupSegment";

const BUTTON_REFRESH_DURATION = 349;

interface VideoInfoProps {
    messageApi: MessageInstance;
    sendTabMessage: (data: Message, callback?) => void;
    sendTabMessageAsync: (data: Message) => Promise<unknown>;
    copyToClipboard: (text: string) => void;
}

interface VideoInfoState {
    loading: boolean;
    videoFound: boolean;
    loadedMessage: string;
    importInputOpen: boolean;
    downloadedTimes: SponsorTime[];
    currentTime: number;
}

class VideoInfo extends React.Component<VideoInfoProps, VideoInfoState> {
    constructor(props: VideoInfoProps) {
        super(props);
        this.state = {
            loading: true,
            videoFound: false,
            loadedMessage: uiMessage("sponsorFound"),
            importInputOpen: false,

            downloadedTimes: [],
            currentTime: 0,
        };
    }

    private importTextRef = React.createRef<HTMLTextAreaElement>();
    private stopLoadingTimeout;
    private lastStartLoadingTime = performance.now();

    startLoading() {
        this.setState((prev) => ({...prev, loading: true}));
        this.lastStartLoadingTime = performance.now();
        if (this.stopLoadingTimeout) {
            clearTimeout(this.stopLoadingTimeout);
        }
    }

    stopLoading() {
        const timeSinceStart = performance.now() - this.lastStartLoadingTime;
        if (timeSinceStart < BUTTON_REFRESH_DURATION) {
            this.stopLoadingTimeout = setTimeout(() => {
                this.setState((prev) => ({...prev, loading: false}));
                this.stopLoadingTimeout = null;
            }, BUTTON_REFRESH_DURATION - timeSinceStart);
        } else {
            this.setState((prev) => ({...prev, loading: false}));
        }
    }

    displayNoVideo() {
        // 无法找到视频，不是播放页面
        this.setState({ videoFound: false, downloadedTimes: [], currentTime: 0, importInputOpen: false });
        this.stopLoading();
    }

    displayVideoWithMessage(message: string = uiMessage("sponsorFound")) {
        // 可以找到视频ID
        this.setState(prev => ({...prev, videoFound: true, loadedMessage: message}));
        this.stopLoading();
    }

    async refreshSegments() {
        this.startLoading();
        const response = (await this.props.sendTabMessageAsync({
            message: "refreshSegments",
        })) as RefreshSegmentsResponse;

        if (response == null || !response.hasVideo) {
            this.displayNoVideo();
        }
    }

    private showExport() {
        return this.state.downloadedTimes?.length > 0;
    }

    private toggleImportInput() {
        this.setState(prev => ({...prev, importInputOpen: !this.state.importInputOpen}));
    }

    private async importSegments() {
        const text = this.importTextRef.current.value;

        this.props.sendTabMessage({
            message: "importSegments",
            data: text,
        });

        this.setState(prev => ({...prev, importInputOpen: false}));
    }

    private exportSegments() {
        this.props.copyToClipboard(exportTimes(this.state.downloadedTimes));
        void this.props.messageApi.success(uiMessage(`CopiedExclamation`));
    }

    private computeIndicatorText() {
        let text: string;
        if (this.state.loading) {
            text = uiMessage("Loading");
        } else if (this.state.videoFound) {
            text = this.state.loadedMessage;
        } else {
            text = uiMessage("noVideoID");
        }

        return text.split("\n").map((str, index) => (
            <React.Fragment key={index}>
                {index > 0 && <br />}
                {str}
            </React.Fragment>
        ));
    }

    //display the video times from the array at the top, in a different section
    displayDownloadedSponsorTimes(sponsorTimes: SponsorTime[], time: number) {
        const downloadedTimes = [...sponsorTimes].sort((a, b) =>
            a.segment[0] - b.segment[0] || a.segment[1] - b.segment[1]);

        this.setState(prev => ({...prev, downloadedTimes: downloadedTimes, currentTime: time}));
    }

    private SegmentList(): React.ReactNode[] {
        const row = (seg: SponsorTime) => (
            <PopupSegment
                segment={seg}
                time={this.state.currentTime}
                key={seg.UUID}
                messageApi={this.props.messageApi}
                sendTabMessage={this.props.sendTabMessage}
                sendTabMessageAsync={this.props.sendTabMessageAsync}
                copyToClipboard={this.props.copyToClipboard}
            />
        );
        return groupSimilarSkips(this.state.downloadedTimes).map(([first, ...others]) => {
            if (!others.length) return row(first);
            return (
                <div className="segmentGroup" key={first.UUID}>
                    {row(first)}
                    <details className="similarSegments">
                        <summary>{uiMessage("popupSimilarSegments", String(others.length))}</summary>
                        {others.map(row)}
                    </details>
                </div>
            );
        });
    }

    render() {
        return (
            <div style={Config.config.cleanPopup ? { marginTop: 20 } : {}}>
                {/* Loading text */}
                <p role="status" className="u-mZ grey-text">{this.computeIndicatorText()}</p>
                <p className="videoListDisclaimer">{uiMessage("disclaimer")}</p>
                <Button id="refreshSegmentsButton" aria-label={uiMessage("refreshSegments")} title={uiMessage("refreshSegments")} shape="circle" type="text" onClick={this.refreshSegments.bind(this)}>
                    <RefreshIcon color="currentColor" spin={this.state.loading} style={{ fontSize: 16, padding: 1 }} />
                </Button>

                {/* Video Segments */}
                <div id="issueReporterContainer">
                    <div id="issueReporterTimeButtons">{this.SegmentList()}</div>
                    <div id="issueReporterImportExport" className={this.state.videoFound ? "" : "hidden"}>
                        <div>
                            <button
                                title={uiMessage("importSegments")}
                                onClick={this.toggleImportInput.bind(this)}
                            >
                                <img src="/icons/import.svg" alt="Import icon" />
                            </button>
                            {this.showExport() && (
                                <button
                                    title={uiMessage("exportSegments")}
                                    onClick={this.exportSegments.bind(this)}
                                >
                                    <img src="/icons/export.svg" alt="Export icon" />
                                </button>
                            )}
                        </div>

                        <span id="importSegmentsMenu" className={this.state.importInputOpen ? "" : "hidden"}>
                            <textarea ref={this.importTextRef} id="importSegmentsText" rows={5}></textarea>
                            <button
                                title={uiMessage("importSegments")}
                                onClick={this.importSegments.bind(this)}
                            >
                                {uiMessage("Import")}
                            </button>
                        </span>
                    </div>
                </div>
            </div>
        );
    }
}

export default VideoInfo;
