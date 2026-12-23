// 858 bootstrap.bte (module 296)
import type { WebAudioRenderer } from '../hal/audio/WebAudioRenderer';
import type { VoiceInstance, SpatialSound, SpatialUpdate } from '../hal/audio/VoiceInstance';
import type { SoundResource } from './SoundManager';
import { SoundInstanceState } from './SoundInstanceState';
import { SoundResourceState } from './SoundResourceState';

export interface SoundProperties {
    type: number;
    maxDistance?: number;
    member3985?: number;
    member4021?: SoundInstance;
    member4022?: object;
    is3D?: boolean;
}

export class SoundInstance {
    groupId?: number;

    private readonly renderer: WebAudioRenderer;

    private voices: VoiceInstance[] = [];
    private resource: SoundResource | undefined;
    private state: number;
    private volume: number;
    private startRequested: boolean | undefined;
    private spatial: boolean | undefined;
    private looping: boolean | undefined;
    private repeatCount: number;
    private spatialUpdate: SpatialUpdate | undefined;
    private spatialParameters: SpatialSound | undefined;
    private properties: SoundProperties | undefined;
    private position: Float32Array | undefined;
    private velocity: Float32Array | undefined;
    private referenceDistance: number;
    private maxDistance: number;
    private startDelay: number;
    private waitingForGroup: boolean | undefined;
    private pauseTicks: number;
    private playbackRate: number;
    private owner: object | undefined;
    private bussId: number | undefined;
    private highPassEnabled: boolean | number = false;
    private farFrequency: number = 3000;
    private nearFrequency: number = 0;
    private resonance: number = 1;

    constructor(renderer: WebAudioRenderer) {
        this.renderer = renderer;
        this.state = SoundInstanceState.UNINITIALIZED;
    }

    getResource() {
        return this.resource;
    }

    getState() {
        return this.state;
    }

    setVolume(volume: number) {
        this.volume = volume;
    }

    setSpatial(spatial: boolean) {
        this.spatial = spatial;
    }

    isSpatial() {
        return this.spatial;
    }

    setLoop(looping: boolean, repeatCount: number) {
        this.looping = looping;
        this.repeatCount = repeatCount;
    }

    isLooping() {
        return this.looping;
    }

    setSpatialUpdate(spatialUpdate: SpatialUpdate, spatialParameters: SpatialSound) {
        this.spatialUpdate = spatialUpdate;
        this.spatialParameters = spatialParameters;
    }

    setProperties(properties: SoundProperties) {
        this.properties = properties;
    }

    getProperties() {
        return this.properties;
    }

    setPosition(position: Float32Array) {
        this.position = position;
    }

    getPosition() {
        return this.position;
    }

    setVelocity(velocity: Float32Array) {
        this.velocity = velocity;
    }

    setDistanceRange(referenceDistance: number, maxDistance: number) {
        this.referenceDistance = referenceDistance;
        this.maxDistance = maxDistance;
    }

    setPlaybackRate(playbackRate: number) {
        this.playbackRate = playbackRate;
    }

    setOwner(owner: object) {
        this.owner = owner;
    }

    getOwner() {
        return this.owner;
    }

    setBussId(bussId: number) {
        this.bussId = bussId;
    }

    getBussId() {
        return this.bussId;
    }

    getPriority() {
        let highestPriority = -1;
        for (let index = 0; index < this.voices.length; index++) {
            const voice = this.voices[index];
            const priority = voice.getPriority();
            if (priority > highestPriority) {
                highestPriority = priority;
            }
        }
        return highestPriority;
    }

    resetForPlayback(resource: SoundResource) {
        this.resource = resource;
        this.volume = 1;
        this.startRequested = false;
        this.spatial = false;
        this.looping = false;
        this.repeatCount = -1;
        this.referenceDistance = 10;
        this.maxDistance = 100;
        this.playbackRate = 1;
        this.spatialUpdate = undefined;
        this.spatialParameters = undefined;
        this.properties = undefined;
        this.position = undefined;
        this.velocity = undefined;
        this.owner = undefined;
        this.state = SoundInstanceState.INITIALIZED;
    }

    start() {
        this.startRequested = true;
        if (this.state >= SoundInstanceState.INITIALIZED && this.state < SoundInstanceState.LOADING) {
            this.state = SoundInstanceState.LOADING;
        }
    }

    pauseForTicks(pauseTicks: number) {
        this.pauseTicks = pauseTicks;
        if (pauseTicks > 0) {
            for (let index = 0; index < this.voices.length; index++) {
                const voice = this.voices[index];
                voice.pause();
            }
        }
    }

    preload() {
        if (this.state >= SoundInstanceState.INITIALIZED && this.state < SoundInstanceState.LOADING) {
            this.state = SoundInstanceState.LOADING;
        }
    }

    release() {
        if (this.state !== SoundInstanceState.STOPPED && this.state !== SoundInstanceState.FINISHED) {
            this.stop();
        }
        this.reset();
        this.state = SoundInstanceState.RELEASED;
    }

    updateData() {
        this.updateVoices();
    }

    setHighPassFilter(highPassEnabled: boolean | number, farFrequency: number, nearFrequency: number, resonance: number) {
        this.highPassEnabled = highPassEnabled;
        this.farFrequency = farFrequency;
        this.nearFrequency = nearFrequency;
        this.resonance = resonance;
    }

    isAudible() {
        for (let index = 0; index < this.voices.length; index++) {
            const voice = this.voices[index];
            if (voice.isAudible()) {
                return true;
            }
        }
        return false;
    }

    setStartDelay(startDelay: number, waitingForGroup: boolean) {
        this.waitingForGroup = waitingForGroup;
        this.startDelay = startDelay;
    }

    releaseGroupDelay() {
        this.waitingForGroup = false;
        return this.startDelay !== 0;
    }

    tickStartDelay() {
        if (this.startDelay > -1 && !this.waitingForGroup) {
            this.startDelay--;
        }
        if (this.startDelay === 0) {
            this.start();
        }
    }

    tickPause() {
        if (this.pauseTicks > -1) {
            this.pauseTicks--;
        }
        if (this.pauseTicks === 0) {
            for (let J = 0; J < this.voices.length; J++) {
                const K = this.voices[J];
                K.resume();
            }
        }
    }

    private reset() {
        this.voices = [];
        this.resource = undefined;
        this.state = SoundInstanceState.UNINITIALIZED;
        this.volume = 1;
        this.startRequested = false;
        this.spatial = undefined;
        this.looping = false;
        this.repeatCount = 0;
        this.spatialUpdate = undefined;
        this.spatialParameters = undefined;
        this.properties = undefined;
        this.position = undefined;
        this.velocity = undefined;
        this.referenceDistance = 0;
        this.maxDistance = 0;
        this.startDelay = 0;
        this.waitingForGroup = false;
        this.playbackRate = 1;
        this.owner = undefined;
        this.highPassEnabled = false;
        this.farFrequency = 3000;
        this.nearFrequency = 0;
        this.resonance = 1;
    }

    stop(fadeDuration?: number) {
        let voice: VoiceInstance;

        if (fadeDuration === undefined || fadeDuration <= 0) {
            for (let index = 0; index < this.voices.length; index++) {
                voice = this.voices[index];
                voice.stop();
            }
            this.state = SoundInstanceState.STOPPED;
            this.startRequested = false;
        } else {
            this.state = SoundInstanceState.FADING_OUT;
            for (let index = 0; index < this.voices.length; index++) {
                voice = this.voices[index];
                voice.setVolume(0, fadeDuration);
            }
        }
    }

    private updateVoices() {
        let voice: VoiceInstance | undefined;

        for (let index = 0; index < this.voices.length; index++) {
            voice = this.voices[index];
            if (voice.getOwner() !== this) {
                this.voices.splice(index, 1);
                --index;
                if (this.voices.length <= 0) {
                    this.state = SoundInstanceState.FINISHED;
                }
            }
        }
        if (this.state === SoundInstanceState.FADING_OUT) {
            if (this.isAudible() === false) {
                this.stop();
            }
        }
        if (this.state === SoundInstanceState.LOADING) {
            const resourceState = this.resource.getState();
            if (resourceState === SoundResourceState.READY) {
                this.state = SoundInstanceState.READY;
            }
        }
        if (this.state === SoundInstanceState.READY && this.startRequested) {
            voice = this.renderer.acquireVoice(this.resource.getChannel(), this);
            if (voice !== undefined) {
                const buss = this.renderer.getMixer().getBuss(this.bussId);
                const streaming = this.resource.isStreaming();
                const prepared = voice.prepare(
                    streaming ? undefined : this.resource.getData(),
                    streaming ? this.resource.getData.bind(this.resource) : undefined,
                    buss,
                    1,
                    this.spatial,
                    this.looping,
                    this.repeatCount,
                    this.playbackRate
                );
                if (prepared === true) {
                    this.state = SoundInstanceState.PLAYING;
                    voice.setSpatialUpdate(this.spatialUpdate, this.spatialParameters);
                    voice.setPosition(this.position);
                    voice.setVelocity(this.velocity);
                    voice.setDistanceRange(this.referenceDistance, this.maxDistance);
                    voice.setHighPassFilter(this.highPassEnabled, this.farFrequency, this.nearFrequency, this.resonance);
                    voice.setVolume(this.volume);
                    voice.start();
                    this.voices.push(voice);
                    this.startRequested = false;
                } else {
                    voice.destruct();
                }
            }
        }
        for (let index = 0; index < this.voices.length; index++) {
            voice = this.voices[index];
            voice.setHighPassFilter(this.highPassEnabled, this.farFrequency, this.nearFrequency, this.resonance);
            if (voice.isFinished() || voice.isStopped()) {
                this.state = SoundInstanceState.FINISHED;
                this.startRequested = false;
                voice.destruct();
                this.voices.splice(index, 1);
                --index;
            }
        }
    }
}
