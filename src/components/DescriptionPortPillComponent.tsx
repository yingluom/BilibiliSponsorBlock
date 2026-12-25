import { uiMessage } from "../utils/uiLocale";
import { LoadingOutlined } from "@ant-design/icons";
import { ConfigProvider, Spin } from "antd";
import * as React from "react";
import { showMessage } from "../render/MessageNotice";
import { PortVideo, BVID } from "../types";
import { pagePortSource } from "../requests/pagePortSource";
import { portErrorKey, portService } from "../utils/portActions";
import { PortSourceField, PortLinkControls } from "./PortControls";

export interface DescriptionPortPillProps {
    bvID: BVID;
    ytbID: BVID;
    showYtbVideoButton: boolean;
    onSubmitPortVideo: (ytbID: BVID) => Promise<PortVideo>;
    onVote(type: number): Promise<void>;
    onRefresh(): Promise<void>;
}

export interface DescriptionPortPillState {
    show: boolean;
    showPreviewYtbVideo: boolean;
    loading: boolean;
    ytbVideoID: BVID;
    previewYtbID: BVID;
}

export class DescriptionPortPillComponent extends React.Component<DescriptionPortPillProps, DescriptionPortPillState> {
    state: DescriptionPortPillState = {
        show: false,
        ytbVideoID: this.props.ytbID,
        loading: false,
        showPreviewYtbVideo: false,
        previewYtbID: this.props.ytbID,
    };
    private disposed = false;

    componentWillUnmount(): void {
        this.disposed = true;
    }

    setPortVideoData(portVideo: PortVideo): void {
        const id = portVideo?.ytbID ?? null;
        this.setState({ ytbVideoID: id, previewYtbID: id, showPreviewYtbVideo: false });
    }

    toggleInput(): void {
        this.setState(prev => ({ show: !prev.show, showPreviewYtbVideo: false }));
    }

    private async perform(action: () => Promise<unknown>, success: string) {
        if (this.state.loading) return;
        this.setState({ loading: true });
        try {
            await action();
            if (!this.disposed) showMessage(uiMessage(success), "success");
        } catch (error) {
            if (!this.disposed) showMessage(uiMessage(portErrorKey(error)), "error");
        } finally {
            if (!this.disposed) this.setState({ loading: false });
        }
    }

    render(): React.ReactElement {
        const { ytbVideoID, previewYtbID, loading, showPreviewYtbVideo } = this.state;
        if (portService() === "readonly") return null;
        return (
            <ConfigProvider>
                <Spin indicator={<LoadingOutlined spin />} delay={100} spinning={loading}>
                    <div hidden={!this.state.show} id="bsbDescriptionPortVideoPill" aria-busy={loading}>
                        {ytbVideoID ? (
                            <PortLinkControls busy={loading} id={ytbVideoID}
                                vote={type => this.perform(() => this.props.onVote(type), "voted")}
                                refresh={() => this.perform(this.props.onRefresh, "refreshSuccess")}/>
                        ) : (
                            <PortSourceField busy={loading} readSource={pagePortSource}
                                submit={id => this.perform(() => this.props.onSubmitPortVideo(id), "portLinked")}
                                preview={id => this.setState({ previewYtbID: id, showPreviewYtbVideo: false })}
                                warn={key => showMessage(uiMessage(key), "error")}/>
                        )}
                        {this.props.showYtbVideoButton && (
                            <button type="button" id="previewYtb" className={previewYtbID ? "active" : ""}
                                aria-expanded={showPreviewYtbVideo} disabled={!previewYtbID}
                                onClick={() => this.setState({ showPreviewYtbVideo: !showPreviewYtbVideo })}>
                                {uiMessage("previewYoutubeVideoButton")}
                            </button>
                        )}
                    </div>
                </Spin>
                {showPreviewYtbVideo && previewYtbID && this.props.showYtbVideoButton && (
                    <iframe id="ytbPreviewFrame"
                        src={`https://www.youtube.com/embed/${encodeURIComponent(previewYtbID)}`}
                        title="YouTube video player" allow="clipboard-write; encrypted-media; web-share"
                        referrerPolicy="strict-origin-when-cross-origin" allowFullScreen/>
                )}
            </ConfigProvider>
        );
    }
}
