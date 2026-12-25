import { uiMessage } from "../utils/uiLocale";
import { LoadingOutlined } from "@ant-design/icons";
import { Spin } from "antd";
import { MessageInstance } from "antd/es/message/interface";
import * as React from "react";
import { Message, PortActionResponse } from "../messageTypes";
import { PortVideo } from "../types";
import { PortLinkControls, PortSourceField } from "../components/PortControls";
import { portService } from "../utils/portActions";
import Config from "../config";

interface PortVideoProps {
    messageApi: MessageInstance;
    sendTabMessageAsync: (data: Message) => Promise<unknown>;
}

interface PortVideoState {
    show: boolean;
    loading: boolean;
    portVideo: PortVideo;
}

export class PortVideoSection extends React.Component<PortVideoProps, PortVideoState> {
    state: PortVideoState = { show: false, loading: false, portVideo: null };
    private generation = 0;

    componentWillUnmount(): void {
        this.generation++;
    }

    displayNoVideo(): void {
        this.generation++;
        this.setState({ portVideo: null, show: false, loading: false });
    }

    setPortVideo(portVideo: PortVideo): void {
        this.setState({ portVideo, show: true });
    }

    private async perform(data: Message, success: string) {
        if (this.state.loading) return;
        const generation = this.generation;
        this.setState({ loading: true });
        try {
            const response = await this.props.sendTabMessageAsync(data) as PortActionResponse;
            if (generation !== this.generation) return;
            if (response?.ok) this.props.messageApi.success(uiMessage(success));
            else this.props.messageApi.error(uiMessage(response?.errorKey || "portFailed"));
        } catch {
            if (generation === this.generation) this.props.messageApi.error(uiMessage("portFailed"));
        } finally {
            if (generation === this.generation) this.setState({ loading: false });
        }
    }

    render() {
        if (!this.state.show || !Config.config.showPortVideoButton || portService() === "readonly") return null;
        const { portVideo, loading } = this.state;
        return (
            <div className="portVideoBox">
                <h1 className="sbHeader">{uiMessage("bindPortVideo")}</h1>
                <Spin indicator={<LoadingOutlined spin />} delay={100} spinning={loading}>
                    <div className="portVideoSection" aria-busy={loading}>
                        {portVideo?.UUID ? (
                            <PortLinkControls id={portVideo.ytbID} busy={loading}
                                vote={vote => this.perform({ message: "votePortVideo", vote, bvid: portVideo.bvID, UUID: portVideo.UUID }, "voted")}
                                refresh={() => this.perform({ message: "updatePortedSegments", UUID: portVideo.UUID }, "refreshSuccess")}/>
                        ) : (
                            <PortSourceField key={this.generation} busy={loading}
                                readSource={async () => {
                                    const result = await this.props.sendTabMessageAsync({ message: "getPortSource" }) as { source: string };
                                    return result?.source;
                                }}
                                submit={ytbID => this.perform({ message: "submitPortVideo", ytbID }, "portLinked")}
                                warn={key => this.props.messageApi.warning(uiMessage(key))}/>
                        )}
                    </div>
                </Spin>
            </div>
        );
    }
}
