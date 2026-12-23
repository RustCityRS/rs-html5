// 858 bootstrap.dr (module 266)
import type { AudioBuss } from './AudioBuss';
import type { AudioNodeList } from './AudioNodeList';
import type { WebAudioRenderer } from './WebAudioRenderer';
import { AudioChannelConstants } from './AudioChannelConstants';
import { VoiceState } from './VoiceState';
import { Packet } from '../../bytepacking/Packet';
import { AudioNodeType } from './AudioNodeType';
import { PlaybackState } from './PlaybackState';

// The original probe yields itself until init assigns a resource allocator.
interface AllocatorProbe {
    (): boolean | AllocatorProbe;
}

type VoiceNodeList = AudioNodeList;
export interface SpatialSound {
    nodes?: VoiceNodeList;
    setPosition?(nodes: VoiceNodeList, position: Float32Array): void;
    setVelocity?(nodes: VoiceNodeList, velocity: Float32Array): void;
    setChannelGains?(nodes: VoiceNodeList, gain: number[], sound: SpatialSound, scale?: number): void;
    highPassEnabled?: boolean | number;
    farFrequency?: number;
    nearFrequency?: number;
    resonance?: number;
    setLowPass?(nodes: VoiceNodeList, frequency: number, resonance: number, delay: number): void;
    setHighPass?(nodes: VoiceNodeList, frequency: number, gain: number, delay: number): void;
    usePanner?: boolean;
    outputChannels?: number;
}

export type SpatialUpdate = (position: Float32Array, velocity: Float32Array, parameters: SpatialSound) => void;

interface VoiceSource {
    getData(group?: number): ArrayBuffer | null | undefined;
    getDecodedBuffer?(index: number): AudioBuffer | undefined;
    cacheDecodedBuffer?(index: number, buffer: AudioBuffer): void;
}

interface VoiceOwner {
    getResource(): VoiceSource;
}

export class VoiceInstance {
    readonly hasResourceAllocator: AllocatorProbe;

    private allocatorState: boolean | AllocatorProbe = false;
    private channel: number;
    private state: number;
    private renderer: WebAudioRenderer | undefined;
    private soundData: ArrayBuffer | undefined;
    private fetchGroup: ((group: number) => ArrayBuffer | undefined | null) | undefined;
    private groupIndex: number;
    private channelCount: number;
    private sourceSampleRate: number;
    private loopStartSample: number;
    private loopEndSample: number;
    private volume: number;
    private fadeStartVolume: number;
    private targetVolume: number;
    private fadeEnd: number;
    private fadeStart: number;
    private buss: AudioBuss | undefined;
    private spatial: boolean;
    private spatialUpdate: SpatialUpdate | undefined;
    private spatialParameters: SpatialSound | undefined;
    private position: Float32Array | undefined;
    private velocity: Float32Array | undefined;
    private referenceDistance: number;
    private maxDistance: number;
    private playbackRate: number;
    private sources: VoiceNodeList[];
    private packetCount: number;
    private packetSizes: number[];
    private packetOffsets: number[];
    private packetGroups: number[];
    private queuedPackets: number;
    private packetsRequested: number;
    private numPacketsDecoded: number;
    private decodedPacketIndex: number;
    private numPacketsDecodedOptimal: number;
    private prebufferLimit: number;
    private decodedBuffers: AudioBuffer[] | undefined;
    private durations: number[] | undefined;
    private startTimes: (number | undefined)[] | undefined;
    private writeSlot: number;
    private packetIndex: number;
    private packetsPlayed: number;
    private streaming: boolean;
    private useScriptProcessor: boolean;
    private readSlot: number;
    private outputOffsets: number[];
    private sourceOffsets: number[];
    private nextStartTime: number;
    private decodedSamples: number;
    private loopStartPacket: number;
    private loopEndPacket: number;
    private loopsDecoded: number;
    private loopsRequested: number;
    private looping: boolean;
    private repeatCount: number;
    private paused: boolean;
    private pauseTime: number = 0;

    private readonly pausedPackets: (() => void)[] = [];

    private priority: number;
    private priorityChanged: boolean;
    private owner: VoiceOwner | undefined;
    private highPassEnabled: boolean | number = false;
    private farFrequency: number = 3000;
    private nearFrequency: number = 0;
    private resonance: number = 1;

    constructor() {
        this.channel = AudioChannelConstants.UNASSIGNED;
        this.state = VoiceState.UNINITIALIZED;
        this.allocatorState = () => this.allocatorState;
        this.hasResourceAllocator = this.allocatorState;
    }

    init(prebufferLimit: number, channel: number, renderer: WebAudioRenderer, bm: boolean) {
        this.reset();

        this.channel = channel;
        this.state = VoiceState.AVAILABLE;
        this.renderer = renderer;
        this.prebufferLimit = prebufferLimit;
        this.allocatorState = true;
        return true;
    }

    shutdown() {
        this.soundData = undefined;
        this.channel = AudioChannelConstants.UNASSIGNED;
        this.state = VoiceState.UNINITIALIZED;
    }

    prepare(
        soundData: ArrayBuffer | undefined,
        fetchGroup: ((group: number) => ArrayBuffer | null | undefined) | undefined,
        buss: AudioBuss,
        volume: number,
        spatial: boolean,
        looping: boolean,
        repeatCount: number,
        playbackRate: number
    ) {
        this.soundData = soundData;
        if ((this.soundData === null || this.soundData === undefined) && (fetchGroup === null || fetchGroup === undefined)) {
            return false;
        }
        if (this.soundData === undefined) {
            this.fetchGroup = fetchGroup;
        }
        this.buss = buss;
        this.volume = volume;
        this.spatial = spatial;
        this.looping = looping;
        this.repeatCount = repeatCount;
        this.playbackRate = playbackRate > 0 ? playbackRate : 1;
        this.streaming = true;
        return this.decodeHeader();
    }

    setVolume(volume: number, fadeDuration?: number) {
        if (fadeDuration !== undefined && fadeDuration > 0) {
            this.fadeStartVolume = this.volume;
            this.targetVolume = volume;
            this.fadeEnd = this.renderer.getCurrentTime() + fadeDuration;
            this.fadeStart = this.renderer.getCurrentTime();
        } else {
            this.fadeStartVolume = -1;
            this.targetVolume = -1;
            this.fadeEnd = -1;
            this.fadeStart = -1;
            this.volume = volume;
        }
    }

    start() {
        if (this.state === VoiceState.STOPPED) {
            if (this.sources.length > 0) {
                this.state = VoiceState.PLAYING;
            } else {
                this.state = VoiceState.LOADING;
            }
            return;
        }
        if (this.state >= VoiceState.LOADING) {
            return;
        }
        this.state = VoiceState.LOADING;
        this.requestPacket();
        if (this.numPacketsDecoded >= this.numPacketsDecodedOptimal) {
            this.scheduleInitialBuffers();
        }
    }

    preload() {
        if (this.state >= VoiceState.LOADING) {
            return;
        }
        this.state = VoiceState.LOADING;
        for (let bl = this.numPacketsDecoded; bl < this.numPacketsDecodedOptimal; bl++) {
            this.requestPacket();
        }
    }

    pause() {
        if (this.paused) {
            return;
        }
        this.paused = true;
        this.pauseTime = this.renderer.getCurrentTime();
        for (let bl = 0; bl < this.sources.length; bl++) {
            this.renderer.stopSource(this.sources[bl], 0);
        }
    }

    resume() {
        if (!this.paused) {
            return;
        }
        this.paused = false;
        const br = this.renderer.getCurrentTime() - this.pauseTime;
        this.nextStartTime += br;
        for (let index = 0; index < this.startTimes.length; index++) {
            if (this.startTimes[index] !== undefined) {
                this.startTimes[index] += br;
            }
        }
        for (let bl = 0; bl < this.sources.length; bl++) {
            const node = this.sources[bl].findNode(AudioNodeType.SOURCE).getNode();
            if (!('buffer' in node)) {
                continue;
            }
            if (node.endTime >= 0 && node.endTime <= this.pauseTime) {
                this.sources.splice(bl--, 1);
                continue;
            }
            const offset = (node.bufferOffset ?? 0) + Math.max(0, this.pauseTime - node.scheduledStartTime) * this.playbackRate;
            const endTime = node.endTime < 0 ? -1 : node.endTime + br;
            this.sources[bl] = this.scheduleBuffer(
                node.buffer,
                Math.max(this.pauseTime, node.scheduledStartTime) + br,
                endTime,
                node.loopStart,
                node.loopEnd,
                offset,
                this.buss,
                this.volume,
                this.playbackRate
            );
        }
        for (const decode of this.pausedPackets.splice(0)) {
            decode();
        }
    }

    resetForPlayback(owner: VoiceOwner) {
        if (this.state >= VoiceState.ALLOCATED) {
        }
        this.reset();
        this.owner = owner;
        this.state = VoiceState.ALLOCATED;
        return;
    }

    destruct() {
        if (this.state < VoiceState.ALLOCATED) {
        }
        this.state = VoiceState.RELEASING;
        return;
    }

    isFinished() {
        return this.state === VoiceState.FINISHED;
    }

    isStopped() {
        return this.state === VoiceState.STOPPED;
    }

    getOwner() {
        return this.owner;
    }

    getPriority() {
        return this.priority;
    }

    consumePriorityChange() {
        const bl = this.priorityChanged;
        this.priorityChanged = false;
        return bl;
    }

    setHighPassFilter(highPassEnabled: boolean | number, farFrequency: number, nearFrequency: number, resonance: number) {
        this.highPassEnabled = highPassEnabled;
        this.farFrequency = farFrequency;
        this.nearFrequency = nearFrequency;
        this.resonance = resonance;
    }

    updateData() {
        if (this.state === VoiceState.RELEASING) {
            if (this.renderer.cancelPendingDecodes(this)) {
                this.releaseVoice();
            }
            return;
        }
        // A game tick must not raise the gain again during a source's final release.
        if (this.paused || this.state >= VoiceState.STOPPED) {
            return;
        }
        this.updatePriority();
        if (this.state >= VoiceState.LOADING) {
            const requiredPackets = this.streaming ? this.numPacketsDecodedOptimal : this.packetCount;
            if (this.numPacketsDecoded < requiredPackets) {
                this.requestPacket();
            } else if (this.state < VoiceState.PLAYING) {
                this.scheduleInitialBuffers();
            }
        }
        this.updatePlayback();
    }

    setSpatialUpdate(update: SpatialUpdate | undefined, parameters: SpatialSound | undefined) {
        this.spatialUpdate = update;
        this.spatialParameters = parameters;
        if (parameters !== undefined && update !== undefined) {
            parameters.setPosition = this.renderer.setSourcePosition.bind(this.renderer);
            parameters.setVelocity = this.renderer.setSourceVelocity.bind(this.renderer);
            parameters.setChannelGains = this.renderer.setChannelGains.bind(this.renderer);
            parameters.setLowPass = this.renderer.setLowPass.bind(this.renderer);
            parameters.setHighPass = this.renderer.setHighPass.bind(this.renderer);
        }
    }

    getState() {
        return this.state;
    }

    getChannel() {
        return this.channel;
    }

    setPosition(position: Float32Array) {
        this.position = position;
    }

    setVelocity(velocity: Float32Array) {
        this.velocity = velocity;
    }

    setDistanceRange(referenceDistance: number, maxDistance: number) {
        this.referenceDistance = referenceDistance;
        this.maxDistance = maxDistance;
    }

    isAudible() {
        for (let bl = 0; bl < this.sources.length; bl++) {
            const bm = this.sources[bl];
            if (this.renderer.isSourceAudible(bm)) {
                return true;
            }
        }
        return this.volume > 0.01 && this.sources.length > 0;
    }

    private decodeHeader() {
        let br: ArrayBuffer | null | undefined;
        if (this.soundData !== undefined) {
            br = this.soundData;
        } else if (this.fetchGroup !== undefined) {
            this.groupIndex = 0;
            br = this.fetchGroup(this.groupIndex);
        }
        if (br !== undefined && br !== null) {
            const packet = new Packet(undefined, br);
            if (packet.g1() !== 74 || packet.g1() != 65 || packet.g1() !== 71 || packet.g1() !== 65) {
                throw new Error('1682 ');
            }
            this.loopStartSample = packet.g4();
            this.loopEndSample = packet.g4s();
            if (this.loopEndSample < 0) {
                this.loopEndSample = ~this.loopEndSample;
            }
            this.sourceSampleRate = packet.g4() || 22050;
            this.channelCount = packet.g4();
            this.packetCount = packet.g4();
            this.numPacketsDecodedOptimal = this.prebufferLimit > this.packetCount ? this.packetCount : this.prebufferLimit;
            for (let bl = 0; bl < this.packetCount; bl++) {
                this.packetSizes[bl] = packet.g4();
                this.packetGroups[bl] = packet.g4();
            }

            for (let bl = 0; bl < (this.fetchGroup === undefined ? this.packetCount : 1); bl++) {
                const bq = packet.getPos();
                const bo = bq + this.packetSizes[bl];
                this.packetOffsets[bl] = bq;
                packet.setPos(bo);
            }
            this.decodedBuffers = this.streaming ? new Array(this.numPacketsDecodedOptimal) : new Array(this.packetCount);
            this.durations = new Array(this.decodedBuffers.length);
            this.startTimes = new Array(this.decodedBuffers.length);
            return true;
        }
        return br === undefined ? undefined : false;
    }

    stop(): void {
        if (this.state >= VoiceState.STOPPED || this.state < VoiceState.ALLOCATED) {
            return;
        }
        this.state = VoiceState.STOPPED;
        for (const source of this.sources) {
            if (!this.renderer.isSourceFinished(source)) {
                this.renderer.stopSource(source, 0);
            }
        }
        this.sources = this.sources.filter((source) => !this.renderer.isSourceFinished(source));
    }

    private scheduleInitialBuffers(): void {
        if (!this.canDecode()) {
            return;
        }
        this.state = VoiceState.PLAYING;
        if (!this.streaming || this.useScriptProcessor) {
            for (let channel = 0; channel < this.channelCount; channel++) {
                this.sourceOffsets[channel] = 0;
            }
        }
        if (this.streaming && this.useScriptProcessor) {
            this.createScriptSource(1, this.channelCount, this.processAudio, this.buss, this.volume);
            return;
        }

        const singleLoop = this.packetCount === 1 && this.looping;
        this.nextStartTime = this.renderer.getCurrentTime();
        for (let slot = 0; slot < this.decodedBuffers.length; slot++) {
            const buffer = this.decodedBuffers[slot];
            const loopStart = this.resampleOffset(this.loopStartSample, this.sourceSampleRate, buffer.sampleRate) / buffer.sampleRate;
            const loopEnd = this.resampleOffset(this.loopEndSample, this.sourceSampleRate, buffer.sampleRate) / buffer.sampleRate;
            const start = this.nextStartTime;
            const duration = buffer.duration / this.playbackRate;
            const end = this.repeatCount < 0 ? -1 : start + duration * (singleLoop ? this.repeatCount : 1);
            this.sources.push(this.scheduleBuffer(buffer, start, end, loopStart, loopEnd, 0, this.buss, this.volume, this.playbackRate));
            this.startTimes[slot] = start;
            this.durations[slot] = duration;
            this.nextStartTime = start + duration;
        }
    }

    private readonly processAudio = (bv: AudioProcessingEvent) => {
        if (this.packetsPlayed < this.packetOffsets.length) {
            let bq = this.decodedBuffers[this.readSlot];
            const br = new Array<Float32Array>(bv.outputBuffer.numberOfChannels);
            const bm = new Array<Float32Array | undefined>();
            let bo = false;
            for (let bt = 0; bt < bv.outputBuffer.numberOfChannels; bt++) {
                this.outputOffsets[bt] = 0;
                br[bt] = bv.outputBuffer.getChannelData(bt);
                if (bq.numberOfChannels > bt) {
                    bm[bt] = bq.getChannelData(bt);
                } else {
                    bm[bt] = undefined;
                }
            }
            while (bo == false) {
                for (let bt = 0; bt < bv.outputBuffer.numberOfChannels; bt++) {
                    for (let bl: number = this.outputOffsets[bt]; bl < br[bt].length; bl++) {
                        if (bm[bt] != undefined) {
                            br[bt][bl] = bm[bt][this.sourceOffsets[bt]];
                            this.sourceOffsets[bt]++;
                            this.outputOffsets[bt]++;
                        } else {
                            br[bt][bl] = 0;
                            this.outputOffsets[bt]++;
                        }
                        if (bm[bt] != undefined && this.sourceOffsets[bt] >= bm[bt].length) {
                            break;
                        }
                    }
                }
                if (bm[0] != undefined && this.sourceOffsets[0] >= bm[0].length) {
                    ++this.packetsPlayed;
                    if (this.packetsPlayed >= this.decodedPacketIndex) {
                        for (let bt = 0; bt < bv.outputBuffer.numberOfChannels; bt++) {
                            bm[bt] = undefined;
                        }
                        if (this.numPacketsDecoded > 0) {
                            this.numPacketsDecoded--;
                        }
                        if (this.queuedPackets > 0) {
                            --this.queuedPackets;
                        }
                    } else {
                        this.readSlot++;
                        if (this.packetsPlayed == this.decodedPacketIndex) {
                            console.log('===AUDIO BUFFERING STARVING!===');
                        }
                        if (this.numPacketsDecoded > 0) {
                            this.numPacketsDecoded--;
                        }
                        if (this.queuedPackets > 0) {
                            --this.queuedPackets;
                        }
                        if (this.readSlot >= this.decodedBuffers.length) {
                            this.readSlot = 0;
                        }
                        bq = this.decodedBuffers[this.readSlot];
                        for (let bt = 0; bt < bv.outputBuffer.numberOfChannels; bt++) {
                            if (bq.numberOfChannels > bt) {
                                bm[bt] = bq.getChannelData(bt);
                            } else {
                                bm[bt] = undefined;
                            }
                            this.sourceOffsets[bt] = 0;
                        }
                    }
                }
                if (this.outputOffsets[0] >= br[0].length) {
                    bo = true;
                }
            }
        } else {
            for (let bt = 0; bt < bv.outputBuffer.numberOfChannels; bt++) {
                const br: Float32Array = bv.outputBuffer.getChannelData(bt);
                for (let bl: number = 0; bl < br.length; bl++) {
                    br[bl] = 0;
                }
            }
        }
    };

    private requestPacket() {
        let bm: ArrayBuffer | null | undefined;
        let bl: number;
        let bo: number;

        if (this.canDecode() === false) {
            return;
        }
        if (this.streaming == true) {
            if (this.numPacketsDecoded < this.numPacketsDecodedOptimal && this.queuedPackets < this.numPacketsDecodedOptimal) {
                let br =
                    this.looping === false || (this.looping === true && (this.loopsRequested < this.repeatCount || this.repeatCount < 0));
                if (
                    (br && this.packetsRequested < this.packetCount) ||
                    (this.packetCount > 1 && this.looping === true && this.loopStartPacket >= 0)
                ) {
                    if (this.fetchGroup !== undefined) {
                        bm = this.fetchGroup(this.packetGroups[this.groupIndex]);
                        if (bm === null || bm === undefined) {
                            return;
                        }
                    }
                    if (this.packetIndex >= this.packetCount) {
                        this.packetIndex = this.loopStartPacket;
                        this.loopStartPacket = -1;
                        ++this.loopsRequested;
                        if (this.loopsRequested < this.repeatCount && this.repeatCount >= 0) {
                            this.decodedPacketIndex = 0;
                            this.packetsRequested = 0;
                        }
                    }
                    br =
                        this.looping === false ||
                        (this.looping === true && (this.loopsRequested < this.repeatCount || this.repeatCount < 0));
                    if (br) {
                        const bt = this.loopStartPacket < 0;
                        if (bm === undefined) {
                            bm = this.soundData.slice(
                                this.packetOffsets[this.packetIndex],
                                this.packetOffsets[this.packetIndex] + this.packetSizes[this.packetIndex]
                            );
                        } else if (this.groupIndex === 0) {
                            bm = bm.slice(this.packetOffsets[0], this.packetOffsets[0] + this.packetSizes[0]);
                        } else {
                            // Chrome takes ownership of decodeAudioData input. Keep shared JS5 groups reusable.
                            bm = bm.slice(0, this.packetSizes[this.groupIndex]);
                        }
                        if (bm === null || bm === undefined) {
                            return;
                        }
                        this.groupIndex++;
                        if (this.groupIndex >= this.packetCount) {
                            this.groupIndex = 0;
                        }
                        bl = this.writeSlot;
                        const bv = bt;
                        const cached = this.owner.getResource().getDecodedBuffer?.(this.packetIndex);
                        if (cached === undefined) {
                            this.renderer.decodeAudioData(
                                this,
                                bv,
                                bm,
                                (bx) => {
                                    this.onPacketDecoded(bx, bl, true);
                                },
                                this.onDecodeFailure
                            );
                        } else {
                            this.onPacketDecoded(cached, bl, false, bv);
                        }
                        ++this.packetIndex;
                        ++this.queuedPackets;
                        ++this.packetsRequested;
                        ++this.writeSlot;
                        bo = this.streaming ? this.numPacketsDecodedOptimal : this.packetCount;
                        if (this.writeSlot >= bo) {
                            this.writeSlot = 0;
                        }
                    }
                }
            }
        } else if (
            this.numPacketsDecoded < this.packetCount &&
            this.queuedPackets < this.packetCount &&
            this.packetsRequested < this.packetCount
        ) {
            if (this.packetIndex < this.packetOffsets.length) {
                bm = this.soundData.slice(
                    this.packetOffsets[this.packetIndex],
                    this.packetOffsets[this.packetIndex] + this.packetSizes[this.packetIndex]
                );
                this.packetIndex++;
                ++this.queuedPackets;
                ++this.packetsRequested;
                bl = this.writeSlot;
                this.renderer.decodeAudioData(
                    this,
                    false,
                    bm,
                    (bx) => {
                        this.onPacketDecoded(bx, bl);
                    },
                    this.onDecodeFailure
                );
                ++this.writeSlot;
                bo = this.streaming ? this.numPacketsDecodedOptimal : this.packetCount;
                if (this.writeSlot >= bo) {
                    this.writeSlot = 0;
                }
            }
        }
    }

    private updatePlayback() {
        if (this.paused) {
            return;
        }
        const bo = this.renderer.getCurrentTime();
        if (this.targetVolume >= 0) {
            if (bo >= this.fadeEnd) {
                this.volume = this.targetVolume;
                this.fadeStartVolume = -1;
                this.targetVolume = -1;
                this.fadeEnd = -1;
                this.fadeStart = -1;
            } else {
                const br = this.targetVolume - this.fadeStartVolume;
                const bE = this.fadeEnd - this.fadeStart;
                const bx = br / bE;
                this.volume = this.fadeStartVolume + bx * (bo - this.fadeStart);
                this.volume = Math.max(0, Math.min(1, this.volume));
            }
        }
        if (this.state >= VoiceState.PLAYING && this.streaming === true && this.useScriptProcessor === false) {
            let bA = Number.MAX_VALUE;
            let bD = 0;
            for (let bC = 0; bC < this.durations.length; bC++) {
                const bv = this.startTimes[bC];
                const bF = this.durations[bC];
                bD += bF;
                if (bv < bA) {
                    bA = bv;
                }
                // An expired slot stays empty until its replacement has actually decoded.
                if (bv !== undefined && bv + bF <= bo && !(this.looping && this.packetCount === 1)) {
                    this.startTimes[bC] = undefined;
                    if (this.numPacketsDecoded > 0) {
                        this.numPacketsDecoded--;
                    }
                    if (this.queuedPackets > 0) {
                        --this.queuedPackets;
                    }
                }
            }
            for (let bC = 0; bC < this.sources.length; bC++) {
                const bl = this.sources[bC];
                const bt = this.renderer.isSourceFinished(bl);
                if (bt === true) {
                    this.sources.splice(bC, 1);
                    --bC;
                    continue;
                }
                this.renderer.setSourceGain(bl, this.volume);
                if (this.spatial === true) {
                    this.updateSpatialAudio(bl);
                }
            }
            if (this.state == VoiceState.PLAYING) {
                const bB = this.packetCount <= 1 && this.looping === true;
                if (bB) {
                    if (this.repeatCount > 0 && bA + bD * this.repeatCount < bo) {
                        this.state = VoiceState.FINISHED;
                    }
                } else if (
                    (this.looping === false || (this.loopsDecoded >= this.repeatCount && this.repeatCount >= 0)) &&
                    this.decodedPacketIndex >= this.packetCount &&
                    this.nextStartTime <= bo
                ) {
                    this.state = VoiceState.FINISHED;
                }
            }
        }
    }

    private releaseVoice() {
        this.reset();
        this.state = VoiceState.AVAILABLE;
    }

    private reset() {
        this.soundData = undefined;
        this.fetchGroup = undefined;
        this.groupIndex = 0;
        this.decodedBuffers = undefined;
        this.channelCount = 1;
        this.sourceSampleRate = 22050;

        this.volume = 1;
        this.fadeStartVolume = -1;
        this.targetVolume = -1;
        this.fadeEnd = -1;
        this.fadeStart = -1;
        this.buss = undefined;
        this.spatial = false;
        this.spatialUpdate = undefined;
        this.spatialParameters = {};
        this.position = undefined;
        this.velocity = undefined;
        this.referenceDistance = 0;
        this.maxDistance = 0;
        this.playbackRate = 1;
        this.sources = [];

        this.packetCount = 0;
        this.packetSizes = new Array();
        this.packetOffsets = new Array();
        this.packetGroups = new Array();
        this.queuedPackets = 0;
        this.packetsRequested = 0;
        this.numPacketsDecoded = 0;
        this.decodedPacketIndex = 0;

        this.writeSlot = 0;
        this.packetIndex = 0;
        this.packetsPlayed = 0;
        this.streaming = true;
        this.useScriptProcessor = false;
        this.readSlot = 0;
        this.outputOffsets = new Array();
        this.sourceOffsets = new Array();

        this.nextStartTime = 0;
        this.paused = false;
        this.pauseTime = 0;
        this.pausedPackets.length = 0;
        this.decodedSamples = 0;
        this.loopStartPacket = -1;
        this.loopEndPacket = -1;
        this.numPacketsDecodedOptimal = 3;
        this.loopsDecoded = 0;
        this.loopsRequested = 0;
        this.looping = false;
        this.repeatCount = -1;
        this.priority = -1;
        this.priorityChanged = true;
        this.owner = undefined;
        this.highPassEnabled = false;
        this.farFrequency = 3000;
        this.nearFrequency = 0;
        this.resonance = 1;
    }

    private updatePriority() {
        if (this.state >= VoiceState.AVAILABLE && this.buss != undefined) {
            const bq = this.buss.getEffectivePriority();
            let bo = bq;
            let br = this.volume;
            for (let bm = 0; bm < this.sources.length; bm++) {
                const bl = this.renderer.getSourceGain(this.sources[bm]);
                if (bl > br) {
                    br = bl;
                }
            }
            bo *= br;
            if (!this.isAudible() && this.state == VoiceState.PLAYING && !(this.streaming && this.decodedPacketIndex < this.packetCount)) {
                bo = -1;
            }
            if (this.priority != bo) {
                this.priority = bo;
                this.priorityChanged = true;
            }
        }
    }

    private updateSpatialAudio(bl: AudioNodeList) {
        if (this.spatial === false) {
            return;
        }
        if (this.spatialUpdate === undefined) {
            this.renderer.setSourcePosition(bl, this.position);
            this.renderer.setSourceVelocity(bl, this.velocity);
            this.renderer.useLinearAttenuation(bl);
            this.renderer.setDistanceParameters(bl, this.referenceDistance, this.maxDistance, 0.9);
        } else {
            this.spatialParameters.nodes = bl;
            this.spatialParameters.highPassEnabled = this.highPassEnabled;
            this.spatialParameters.farFrequency = this.farFrequency;
            this.spatialParameters.nearFrequency = this.nearFrequency;
            this.spatialParameters.resonance = this.resonance;
            this.spatialUpdate(this.position, this.velocity, this.spatialParameters);
            this.renderer.useLinearAttenuation(bl);
            // The game attenuates from the player. The Web Audio panner only follows the camera.
            this.renderer.setDistanceParameters(bl, 1, 10000, 0);
        }
    }

    private scheduleBuffer(
        bq: AudioBuffer,
        bm: number,
        bt: number,
        bA: number,
        bv: number,
        bx: number,
        bB: AudioBuss,
        bC: number,
        br: number
    ) {
        let bl = undefined;
        const bo = this.looping === true && this.packetCount <= 1;
        if (this.spatialUpdate !== undefined && this.spatialParameters !== undefined && this.spatialParameters.usePanner !== undefined) {
            bl = this.renderer.createSpatialSource(
                bq,
                bm,
                bt,
                bx,
                bo,
                bo ? bA : -1,
                bo ? bv : -1,
                bB,
                bC,
                this.spatialParameters,
                br,
                this.highPassEnabled,
                this.farFrequency,
                this.nearFrequency,
                this.resonance
            );
        } else {
            bl = this.renderer.createSource(bq, bm, bt, bx, bo, bo ? bA : -1, bo ? bv : -1, bB, bC, this.spatial, br);
        }
        if (bl !== undefined) {
            const source = bl.findNode(AudioNodeType.SOURCE).getNode();
            if ('buffer' in source) {
                source.onended = () => {
                    source.clientPlaybackState = PlaybackState.FINISHED_STATE;
                };
            }
            source.clientPlaybackState = PlaybackState.PLAYING_STATE;
            if (this.spatial) {
                this.updateSpatialAudio(bl);
            }
            return bl;
        }
    }

    private createScriptSource(bm: number, bt: number, bq: (event: AudioProcessingEvent) => void, bo: AudioBuss, bl: number) {
        const br = this.renderer.createScriptSource(bm, bt, bq, bo.getGainNode(), bl, this.spatial);
        br.findNode(AudioNodeType.SOURCE).getNode().clientPlaybackState = PlaybackState.PLAYING_STATE;
        this.sources.push(br);
    }

    private resampleOffset(bm: number, bo: number, bl: number) {
        return Math.max(Math.floor((bl / bo) * bm), 0);
    }

    private onPacketDecoded(bJ: AudioBuffer, bH: number, bv?: boolean, bm?: boolean) {
        if (this.state >= VoiceState.STOPPED) {
            return;
        }
        const bq = bv ? this.renderer.canDecodeLoop(this) : bm;
        if (this.paused) {
            // A jingle can pause the voice while the browser is decoding a packet.
            this.pausedPackets.push(() => this.onPacketDecoded(bJ, bH, false, bq));
            return;
        }
        const bF = this.decodedSamples;

        let bI = false;
        let bG = 0;
        let bL = 0;
        let bx = 0;

        let bK = 0;
        this.decodedSamples += bJ.length;
        const bD = this.resampleOffset(this.loopStartSample, this.sourceSampleRate, bJ.sampleRate);
        let bE = this.resampleOffset(this.loopEndSample, this.sourceSampleRate, bJ.sampleRate);
        if (this.decodedPacketIndex % this.packetCount >= this.packetCount - 1) {
            if (bE > this.decodedSamples) {
                bE = this.decodedSamples;
            }
        }
        if (bq === true && this.looping === true && this.loopStartPacket < 0 && this.decodedSamples >= bD) {
            this.loopStartPacket = this.decodedPacketIndex % this.packetCount;

            bx = this.loopsDecoded > 0 ? bD - bF : 0;
            bK = bx / bJ.sampleRate;
            this.loopEndPacket = -1;
        }
        if (this.looping === true && this.loopEndPacket < 0 && this.decodedSamples >= bE) {
            this.loopEndPacket = this.decodedPacketIndex % this.packetCount;
            bI = true;

            bL = (bE - bF) / bJ.sampleRate;
            this.decodedSamples = 0;
        }
        this.decodedBuffers[bH] = bJ;
        this.owner.getResource().cacheDecodedBuffer?.(this.decodedPacketIndex, bJ);
        if (this.streaming === true && this.state == VoiceState.PLAYING && this.useScriptProcessor === false) {
            // Network stalls and background tabs can leave the old deadline in the past.
            this.nextStartTime = Math.max(this.nextStartTime, this.renderer.getCurrentTime());
            const duration = (bJ.duration - bK) / this.playbackRate;
            this.durations[bH] = duration;
            this.startTimes[bH] = this.nextStartTime;
            bG = this.nextStartTime + (bI ? (bL - bK) / this.playbackRate : duration);
            this.sources.push(
                this.scheduleBuffer(this.decodedBuffers[bH], this.nextStartTime, bG, bK, bL, bK, this.buss, this.volume, this.playbackRate)
            );
            this.nextStartTime += duration;
        }
        if (bI === true) {
            ++this.loopsDecoded;
        }
        ++this.numPacketsDecoded;
        ++this.decodedPacketIndex;
    }

    private readonly onDecodeFailure = () => {
        // Never leave a voice waiting forever for a packet that failed to decode.
        this.stop();
    };

    private canDecode() {
        if (this.state === VoiceState.UNINITIALIZED || this.state === VoiceState.AVAILABLE) {
            return false;
        }
        if (this.soundData === undefined && this.fetchGroup === undefined) {
            return false;
        }
        if (this.renderer === undefined) {
            return false;
        }
        return true;
    }
}
