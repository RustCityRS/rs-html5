// 858 bootstrap.il (module 268)

import type { AudioNodeType } from './AudioNodeType';

export interface ScheduledSource extends AudioBufferSourceNode {
    scheduledStartTime?: number;
    bufferOffset?: number;
    endTime?: number;
    clientPlaybackState?: number;
    noteOn?(time: number): void;
    noteOff?(time: number): void;
}

interface SpatialPanner extends PannerNode {
    setVelocity?(x: number, y: number, z: number): void;
}

export type PlaybackNode = ScheduledSource | (ScriptProcessorNode & { clientPlaybackState?: number });

export type AudioNodeFor<K extends number> = K extends typeof AudioNodeType.SOURCE
    ? PlaybackNode
    : K extends typeof AudioNodeType.PANNER
      ? SpatialPanner
      : K extends typeof AudioNodeType.GAIN | typeof AudioNodeType.CHANNEL_GAIN
        ? GainNode
        : K extends typeof AudioNodeType.LOW_PASS | typeof AudioNodeType.HIGH_PASS
          ? BiquadFilterNode
          : K extends typeof AudioNodeType.CHANNEL_SPLITTER
            ? ChannelSplitterNode
            : K extends typeof AudioNodeType.CHANNEL_MERGER
              ? ChannelMergerNode
              : AudioNode;

export class AudioNodeHandle<T extends AudioNode = AudioNode> {
    private readonly type: number;
    private readonly node: T;

    private lastValue: number | Float32Array | undefined;

    constructor(type: number, node: T) {
        this.type = type;
        this.node = node;
    }

    isType<K extends number>(kind: K): this is AudioNodeHandle<AudioNodeFor<K>> {
        return this.type === kind;
    }

    getType() {
        return this.type;
    }

    getNode() {
        return this.node;
    }

    getLastValue() {
        return this.lastValue;
    }

    setLastValue(lastValue: number | Float32Array) {
        this.lastValue = lastValue;
    }
}
