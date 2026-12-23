// 858 bootstrap.bxw (module 270)
import type { AudioBuss } from './AudioBuss';
import type { AudioChannelSettings } from './AudioChannelSettings';
import type { SoundInstance } from '../../audio/SoundInstance';
import { VoiceState } from './VoiceState';
import { AudioChannelConstants } from './AudioChannelConstants';
import { AudioNodeHandle, type ScheduledSource } from './AudioNodeHandle';
import { AudioNodeType } from './AudioNodeType';
import { AudioNodeList } from './AudioNodeList';
import { PlaybackState } from './PlaybackState';
import { AudioDecodeRequest } from './AudioDecodeRequest';
import { AudioMixer } from './AudioMixer';
import { VoiceInstance, type SpatialSound } from './VoiceInstance';

// The music cache contains independent 44.1 kHz Vorbis streams. Mix at that rate
// so the browser resamples the continuous output instead of padding each packet.
const MUSIC_SAMPLE_RATE = 44100;
const GAIN_RAMP_SECONDS = 0.005;

export class WebAudioRenderer {
    audioContext?: AudioContext;

    private initialized: boolean = false;
    private context:
        | (AudioContext & {
              createGainNode?(): GainNode;
              createJavaScriptNode?(bufferSize: number, inputs: number, outputs: number): ScriptProcessorNode;
          })
        | undefined;
    private decodeLimit: number = 1;

    private readonly active: Map<VoiceInstance, AudioDecodeRequest>;
    private readonly pending: AudioDecodeRequest[] = [];

    private voicesByChannel: VoiceInstance[][];
    private mixer: AudioMixer;

    private readonly resumeAudio: (event: Event) => void;
    private readonly listeners: AbortController;

    constructor(options: { settings?: AudioChannelSettings }) {
        this.active = new Map<VoiceInstance, AudioDecodeRequest>();
        this.resumeAudio = (event: Event) => {
            if (!this.initialized || document.hidden || this.context.state === 'running' || this.context.state === 'closed') {
                return;
            }
            const gesture = event.type === 'pointerdown' || event.type === 'pointerup' || event.type === 'keydown';
            if (!gesture && navigator.userActivation && !navigator.userActivation.hasBeenActive) {
                return;
            }
            void this.context.resume().catch(() => {}); // A later gesture can retry.
        };
        this.listeners = new AbortController();

        if (options.settings !== undefined) {
            this.init(options.settings);
        }
    }

    isInitialized() {
        return this.initialized;
    }

    shutdown() {
        this.listeners.abort();
        this.initialized = false;
        this.pending.length = 0;
        this.active.clear();
        if (this.context && this.context.state !== 'closed') {
            void this.context.close().catch(() => {});
        }
    }

    getMixer() {
        if (!this.initialized) {
            return undefined;
        }
        return this.mixer;
    }

    acquireVoice(channel: number, owner: SoundInstance) {
        if (!this.initialized) {
            return undefined;
        }
        if (owner === undefined || owner === null) {
            return undefined;
        }
        for (let ag = 0; ag < this.voicesByChannel.length; ag++) {
            if (this.voicesByChannel[ag].length > 0) {
                const ai = this.voicesByChannel[ag][0];
                if (ai.getChannel() !== channel) {
                    continue;
                }
                for (let ah = 0; ah < this.voicesByChannel[ag].length; ah++) {
                    const aj = this.voicesByChannel[ag][ah];
                    const am = aj.getState();
                    if (am === VoiceState.AVAILABLE) {
                        aj.resetForPlayback(owner);
                        return aj;
                    }
                }
            }
        }
        return undefined;
    }

    acquireCustomVoice(owner?: SoundInstance | null) {
        if (!this.initialized) {
            return undefined;
        }
        if (owner === undefined || owner === null) {
            return undefined;
        }
        for (let ag = 0; ag < this.voicesByChannel.length; ag++) {
            if (this.voicesByChannel[ag].length > 0) {
                const ai = this.voicesByChannel[ag][0];
                if (ai.getChannel() !== AudioChannelConstants.CUSTOM) {
                    continue;
                }
                for (let ah = 0; ah < this.voicesByChannel[ag].length; ah++) {
                    const aj = this.voicesByChannel[ag][ah];
                    const al = aj.getState();
                    if (al === VoiceState.AVAILABLE) {
                        aj.resetForPlayback(owner);
                        return aj;
                    }
                }
            }
        }
        return undefined;
    }

    createSource(
        at: AudioBuffer,
        ax: number,
        endTime: number,
        av: number,
        ak: boolean,
        an: number,
        az: number,
        am: AudioBuss,
        ai: number,
        aj: boolean,
        aw: number
    ) {
        let au: PannerNode | undefined;

        if (!this.initialized) {
            return;
        }
        if (this.context == null) {
            return null;
        }
        const al = this.createGain();
        al.connect(am.getGainNode().getNode());
        al.gain.setValueAtTime(ai, this.getCurrentTime());
        if (aj) {
            au = this.createPanner();
            au.connect(al);
        }
        const ap: ScheduledSource = this.context.createBufferSource();
        ap.buffer = at;
        ap.connect(aj ? au : al);
        if (ak) {
            ap.loop = true;
            ap.loopStart = an;
            ap.loopEnd = az;
        }
        ap.playbackRate.value = aw;
        if (ap.start !== undefined) {
            ap.start(ax, av);
        } else {
            ap.noteOn(ax);
        }
        ap.scheduledStartTime = ax;
        ap.bufferOffset = av;
        ap.endTime = endTime;
        if (endTime >= 0 && ak) {
            if (ap.stop !== undefined) {
                ap.stop(endTime);
            } else {
                ap.noteOff(endTime);
            }
        }
        const ao: AudioNodeHandle[] = [];
        const ar = new AudioNodeHandle(AudioNodeType.GAIN, al);
        ar.setLastValue(ai);
        const ay = new AudioNodeHandle(AudioNodeType.SOURCE, ap);
        ao.push(ar);
        if (aj) {
            const ag = new AudioNodeHandle(AudioNodeType.PANNER, au);
            ao.push(ag);
        }
        ao.push(ay);
        const ah = new AudioNodeList(ao);
        return ah;
    }

    createSpatialSource(
        aG: AudioBuffer,
        ai: number,
        aS: number,
        ag: number,
        aP: boolean,
        ah: number,
        aR: number,
        at: AudioBuss,
        aE: number,
        am: SpatialSound,
        aF: number,
        aC: boolean | number,
        az: number,
        ay: number,
        aw: number
    ) {
        let aA: BiquadFilterNode | undefined;
        let aJ: AudioNodeHandle<AudioNode>;

        if (!this.initialized) {
            return;
        }
        if (this.context === undefined || am === undefined) {
            return undefined;
        }
        const aj = this.createGain();
        const aM = this.createLowPassFilter();
        if (aC) {
            aA = this.createHighPassFilter();
            aA.connect(at.getGainNode().getNode());
            aM.connect(aA);
        } else {
            aM.connect(at.getGainNode().getNode());
        }
        aj.connect(aM);
        aj.gain.setValueAtTime(aE, this.getCurrentTime());
        const ak = am.usePanner ? 2 : aG.numberOfChannels;
        const aI = 2;
        am.outputChannels = aI;
        const ao = this.createChannelSplitter(aI);
        const an = this.createChannelMerger(aI);
        const aO: GainNode[] = [];
        let aq = 0;
        for (let aQ = 0; aQ < aI; aQ++) {
            const aN = this.createGain();
            ao.connect(aN, aq, 0);
            aN.connect(an, 0, aQ);
            aN.gain.setValueAtTime(0, this.getCurrentTime());
            aO.push(aN);
            ++aq;
            if (aq >= ak) {
                aq = ak - 1;
            }
        }
        let av = undefined;
        if (am.usePanner) {
            av = this.createPanner();
            av.connect(ao);
        }
        an.connect(aj);
        const ar: ScheduledSource = this.context.createBufferSource();
        ar.buffer = aG;
        ar.connect(av !== undefined ? av : ao);
        if (aP) {
            ar.loop = true;
            ar.loopStart = ah;
            ar.loopEnd = aR;
        }
        ar.playbackRate.value = aF;
        ar.scheduledStartTime = ai;
        ar.bufferOffset = ag;
        ar.endTime = aS;
        if (ar.start !== undefined) {
            ar.start(ai, ag);
        } else {
            ar.noteOn(ai);
        }
        if (aS >= 0 && aP) {
            if (ar.stop !== undefined) {
                ar.stop(aS);
            } else {
                ar.noteOff(aS);
            }
        }
        const aH: AudioNodeHandle[] = [];
        const al = new AudioNodeHandle(AudioNodeType.LOW_PASS, aM);
        if (aC) {
            aJ = new AudioNodeHandle(AudioNodeType.HIGH_PASS, aA);
        }
        const aL = new AudioNodeHandle(AudioNodeType.GAIN, aj);
        aL.setLastValue(aE);
        const au = new AudioNodeHandle(AudioNodeType.SOURCE, ar);
        const aB = new AudioNodeHandle(AudioNodeType.CHANNEL_SPLITTER, ao);
        const ap = new AudioNodeHandle(AudioNodeType.CHANNEL_MERGER, an);
        if (av !== undefined) {
            const ax = new AudioNodeHandle(AudioNodeType.PANNER, av);
            aH.push(ax);
        }
        for (let aQ = 0; aQ < aI; aQ++) {
            const aK = new AudioNodeHandle(AudioNodeType.CHANNEL_GAIN, aO[aQ]);
            aH.push(aK);
        }
        aH.push(al);
        if (aC) {
            aH.push(aJ);
        }
        aH.push(aL);
        aH.push(aB);
        aH.push(ap);
        aH.push(au);
        const aD = new AudioNodeList(aH);
        return aD;
    }

    createScriptSource(au: number, aq: number, al: (event: AudioProcessingEvent) => void, ak: AudioNodeHandle, at: number, ar: boolean) {
        let ai: PannerNode | undefined;
        let an: AudioNodeHandle<AudioNode>;

        if (!this.initialized) {
            return;
        }
        if (this.context == undefined) {
            return undefined;
        }
        const ap = this.createGain();
        ap.connect(ak.getNode());
        ap.gain.setValueAtTime(at, this.getCurrentTime());
        if (ar) {
            ai = this.createPanner();
            ai.connect(ap);
        }
        let ah: ScriptProcessorNode;
        if (this.context.createScriptProcessor !== undefined) {
            ah = this.context.createScriptProcessor(16384, au, aq);
        } else {
            ah = this.context.createJavaScriptNode(16384, au, aq);
        }
        ah.onaudioprocess = al;
        ah.connect(ar ? ai : ap);
        const aj: AudioNodeHandle[] = [];
        const ao = new AudioNodeHandle(AudioNodeType.GAIN, ap);
        an = new AudioNodeHandle(AudioNodeType.PANNER, ai);
        const am = new AudioNodeHandle(AudioNodeType.SOURCE, ah);
        aj.push(ao);
        if (ar) {
            an = new AudioNodeHandle(AudioNodeType.PANNER, ai);
            aj.push(an);
        }
        aj.push(am);
        const ag = new AudioNodeList(aj);
        return ag;
    }

    startSource(ai: AudioNodeList, ag: number) {
        if (!this.initialized) {
            return;
        }
        if (ai === undefined) {
            return;
        }
        const node = ai.findNode(AudioNodeType.SOURCE).getNode();
        if (node !== undefined && 'start' in node) {
            if (node.start !== undefined) {
                node.start(ag);
            } else {
                node.noteOn(ag);
            }
        }
    }

    stopSource(nodes: AudioNodeList, when: number): void {
        if (!this.initialized) {
            return;
        }
        const node = nodes.findNode(AudioNodeType.SOURCE)?.getNode();
        if (!node || !('stop' in node)) {
            return;
        }
        const now = this.getCurrentTime();
        const gain = nodes.findNode(AudioNodeType.GAIN);
        // Cancel queued packets immediately. Give audible ones a short release.
        if (gain && when <= now && (node.scheduledStartTime ?? 0) <= now) {
            this.rampGain(gain, 0, GAIN_RAMP_SECONDS);
            when = now + GAIN_RAMP_SECONDS;
        }
        node.stop(when);
    }

    isSourceAudible(ah: AudioNodeList) {
        if (!this.initialized) {
            return false;
        }
        if (ah === undefined) {
            return false;
        }
        const aj = ah.findNode(AudioNodeType.SOURCE);
        if (aj === undefined) {
            return false;
        }
        const an = ah.findNode(AudioNodeType.GAIN);
        const ao = ah.findNodes(AudioNodeType.CHANNEL_GAIN);
        const ak = aj.getNode().clientPlaybackState === PlaybackState.PLAYING_STATE;
        if (an === undefined && (ao === undefined || ao.length <= 0)) {
            return ak;
        }
        let ai = an.getNode().gain.value;
        let al = false;
        for (let am = 0; am < ao.length; am++) {
            const ag = an.getNode().gain.value * ao[am].getNode().gain.value;
            if (ag > ai || al === false) {
                ai = ag;
                al = true;
            }
        }
        return ak && ai > 0.01;
    }

    isSourceFinished(ah: AudioNodeList) {
        if (!this.initialized) {
            return;
        }
        if (ah === undefined) {
            return;
        }
        const ag = ah.findNode(AudioNodeType.SOURCE);
        return ag === undefined ? true : ag.getNode().clientPlaybackState === PlaybackState.FINISHED_STATE;
    }

    isSourcePlaying(ah: AudioNodeList) {
        if (!this.initialized) {
            return;
        }
        if (ah === undefined) {
            return;
        }
        const ag = ah.findNode(AudioNodeType.SOURCE);
        return ag === undefined ? false : ag.getNode().clientPlaybackState === PlaybackState.PLAYING_STATE;
    }

    createBussNodes(ak?: AudioBuss) {
        if (!this.initialized) {
            return;
        }
        if (this.context == undefined) {
            return undefined;
        }
        const ai: AudioNodeHandle[] = [];
        const aj = this.createGain();
        let ah = undefined;
        if (ak !== undefined) {
            ah = ak.getInputNode();
        }
        aj.connect(ah !== undefined ? ah.getNode() : this.context.destination);
        const ag = new AudioNodeHandle(AudioNodeType.GAIN, aj);
        ai.push(ag);
        return ai;
    }

    setBussGain(nodes: AudioNodeHandle[], volume: number): void {
        if (!this.initialized) {
            return;
        }
        for (const node of nodes) {
            if (node.isType(AudioNodeType.GAIN)) {
                this.rampGain(node, volume);
                return;
            }
        }
    }

    addBussFilter(ak: AudioNodeHandle[], ah?: AudioBuss) {
        if (!this.initialized) {
            return;
        }
        if (ak !== undefined) {
            let node = undefined;
            node = ak[ak.length - 1].getNode();
            const aj = this.createLowPassFilter();
            node.connect(aj);
            if (ah !== undefined) {
                const ag = ah.getInputNode();
                aj.connect(ag.getNode());
            } else {
                aj.connect(this.context.destination);
            }
            const al = new AudioNodeHandle(AudioNodeType.LOW_PASS, aj);
            ak.push(al);
        }
    }

    setFilterParameters(aj: AudioNodeHandle<BiquadFilterNode>, ai: number, ah: number, ag: number) {
        aj.getNode().Q.value = ah;
        aj.getNode().frequency.value = ai;
        aj.getNode().gain.value = ag;
    }

    private rampGain(handle: AudioNodeHandle<GainNode>, target: number, seconds = GAIN_RAMP_SECONDS): void {
        const previous = handle.getLastValue();
        if (previous === target) {
            return;
        }
        const gain = handle.getNode().gain;
        const now = this.getCurrentTime();
        if (previous === undefined) {
            gain.setValueAtTime(target, now);
        } else {
            // Retarget an in-progress fade from its current level, even on uneven game ticks.
            const current = gain.value;
            gain.cancelScheduledValues(now);
            gain.setValueAtTime(current, now);
            gain.linearRampToValueAtTime(target, now + Math.max(GAIN_RAMP_SECONDS, seconds));
        }
        handle.setLastValue(target);
    }

    setSourceGain(nodes: AudioNodeList, volume: number, seconds?: number): void {
        if (!this.initialized) {
            return;
        }
        const gain = nodes.findNode(AudioNodeType.GAIN);
        if (gain) {
            this.rampGain(gain, volume, seconds);
        }
    }

    getLastGain(ag: AudioNodeList) {
        if (!this.initialized) {
            return;
        }
        if (ag === undefined) {
            return;
        }
        const ah = ag.findNode(AudioNodeType.GAIN);
        if (ah !== undefined) {
            return ah.getLastValue();
        }
    }

    setLowPass(ah: AudioNodeList, aj: number, al: number, ak: number) {
        if (!this.initialized) {
            return;
        }
        if (ah === null || ah === undefined) {
            return;
        }
        const ai = ah.findNodes(AudioNodeType.LOW_PASS);
        if (ai !== null && ai != undefined) {
            for (let ag = 0; ag < ai.length; ag++) {
                ai[ag].getNode().frequency.value = aj;
                ai[ag].getNode().Q.value = al;
                ai[ag].getNode().gain.value = ak;
            }
        }
    }

    setHighPass(ag: AudioNodeList, ai: number, ak: number, aj: number) {
        if (!this.initialized) {
            return;
        }
        if (ag === null || ag === undefined) {
            return;
        }
        const ah = ag.findNode(AudioNodeType.HIGH_PASS);
        if (ah !== null && ah != undefined) {
            ah.getNode().frequency.value = ai;
            ah.getNode().Q.value = ak;
            ah.getNode().gain.value = aj;
        }
    }

    setSourcePosition(ah: AudioNodeList, ag: Float32Array) {
        if (!this.initialized) {
            return;
        }
        if (ah === null || ah === undefined || ag === null) {
            return;
        }
        const aj = ah.findNode(AudioNodeType.PANNER);
        if (aj !== null && aj != undefined) {
            const ai = aj.getLastValue();
            if (ai != ag) {
                aj.getNode().setPosition(ag[0], ag[1], ag[2]);
                aj.setLastValue(ag);
            }
        }
    }

    setSourceVelocity(ag: AudioNodeList, aj: Float32Array) {
        if (!this.initialized) {
            return;
        }
        if (ag === undefined || aj === undefined) {
            return;
        }
        const ai = ag.findNode(AudioNodeType.PANNER);
        if (ai !== undefined) {
            const ah = ai.getLastValue();
            if (ah !== aj) {
                ai.getNode().setVelocity?.(aj[0], aj[1], aj[2]);
                ai.setLastValue(aj);
            }
        }
    }

    useExponentialAttenuation(ag: AudioNodeList) {
        if (!this.initialized) {
            return;
        }
        if (ag === undefined) {
            return;
        }
        const ah = ag.findNode(AudioNodeType.PANNER);
        if (ah !== undefined && ah !== undefined) {
            ah.getNode().distanceModel = 'exponential';
        }
    }

    useLinearAttenuation(ag: AudioNodeList) {
        if (!this.initialized) {
            return;
        }
        if (ag === undefined) {
            return;
        }
        const ah = ag.findNode(AudioNodeType.PANNER);
        if (ah !== null && ah !== undefined) {
            ah.getNode().distanceModel = 'linear';
        }
    }

    useInverseAttenuation(ag: AudioNodeList) {
        if (!this.initialized) {
            return;
        }
        if (ag === undefined) {
            return;
        }
        const ah = ag.findNode(AudioNodeType.PANNER);
        if (ah !== undefined && ah !== undefined) {
            ah.getNode().distanceModel = 'inverse';
        }
    }

    setDistanceParameters(ag: AudioNodeList, ak: number, ai: number, ah: number) {
        if (!this.initialized) {
            return;
        }
        if (ag === undefined || ak === undefined || ai === undefined) {
            return;
        }
        const aj = ag.findNode(AudioNodeType.PANNER);
        if (aj !== undefined) {
            aj.getNode().refDistance = ak;
            aj.getNode().maxDistance = ai;
            aj.getNode().rolloffFactor = ah;
        }
    }

    setChannelGains(nodes: AudioNodeList, volumes: number[], _sound: SpatialSound, seconds?: number): void {
        if (!this.initialized) {
            return;
        }
        const channels = nodes.findNodes(AudioNodeType.CHANNEL_GAIN);
        for (let i = 0; i < Math.min(channels.length, volumes.length); i++) {
            this.rampGain(channels[i], volumes[i], seconds);
        }
    }

    getSourceGain(ai: AudioNodeList) {
        const ah = ai.findNodes(AudioNodeType.GAIN);
        const al = ai.findNodes(AudioNodeType.CHANNEL_GAIN);
        let aj = 1;
        if (ah !== undefined) {
            for (let ag = 0; ag < ah.length; ag++) {
                aj *= ah[ag].getNode().gain.value;
            }
        }
        if (al.length > 0) {
            let ak = 0;
            for (let ag = 0; ag < al.length; ag++) {
                ak += al[ag].getNode().gain.value;
            }
            ak /= al.length;
            aj *= ak;
        }
        return aj;
    }

    update() {
        let aj: number;
        let am: number;
        let ah: number;

        if (!this.initialized) {
            return;
        }
        if (this.mixer != undefined) {
            this.mixer.updateData();
        }
        for (let ak = 0; ak < this.voicesByChannel.length; ak++) {
            if (this.voicesByChannel[ak].length > 0) {
                let ap = false;
                for (aj = 0; aj < this.voicesByChannel[ak].length; aj++) {
                    this.voicesByChannel[ak][aj].updateData();
                    ap = this.voicesByChannel[ak][aj].consumePriorityChange() || ap;
                }
                if (ap) {
                    this.voicesByChannel[ak].sort(this.comparePriority);
                }
                const an = 3;
                let ag = false;
                aj = this.voicesByChannel[ak].length - 1;
                while (ag == false) {
                    am = this.voicesByChannel[ak][aj].getPriority();
                    ah = this.voicesByChannel[ak][aj].getState();
                    if (am < 0) {
                        if (ah === VoiceState.PLAYING) {
                            this.voicesByChannel[ak][aj].stop();
                            this.voicesByChannel[ak][aj].destruct();
                        }
                    } else {
                        ag = true;
                    }
                    --aj;
                    if (aj < 0) {
                        ag = true;
                    }
                }
                if (aj >= this.voicesByChannel[ak].length - an) {
                    while (aj >= this.voicesByChannel[ak].length - an) {
                        am = this.voicesByChannel[ak][aj].getPriority();
                        ah = this.voicesByChannel[ak][aj].getState();
                        if (ah === VoiceState.PLAYING) {
                            this.voicesByChannel[ak][aj].stop();
                            this.voicesByChannel[ak][aj].destruct();
                        }
                        aj--;
                    }
                }
            }
        }
        // Decode concurrently across voices, in order within each stream. All
        // packets play on the same clock, so no extra audio contexts are needed.
        for (let index = 0; index < this.pending.length && this.active.size < this.decodeLimit; index++) {
            const request = this.pending[index];
            const voice = request.getVoice();
            if (this.active.has(voice)) {
                continue;
            }
            this.pending.splice(index--, 1);
            this.active.set(voice, request);
            void this.context
                .decodeAudioData(request.getData())
                .then(
                    (buffer: AudioBuffer) => {
                        if (this.initialized) {
                            request.getSuccessCallback()(buffer);
                        }
                    },
                    (error: unknown) => {
                        if (this.initialized) {
                            request.getFailureCallback()(error);
                        }
                    }
                )
                .finally(() => this.active.delete(voice));
        }
    }

    decodeAudioData(ai: VoiceInstance, al: boolean, ag: ArrayBuffer, ah: (buffer: AudioBuffer) => void, ak?: (error: unknown) => void) {
        const aj = new AudioDecodeRequest();
        aj.init(ai, al, ag, ah, ak);
        this.pending.push(aj);
    }

    cancelPendingDecodes(ai: VoiceInstance) {
        for (let index = this.pending.length - 1; index >= 0; index--) {
            if (this.pending[index].getVoice() === ai) {
                this.pending.splice(index, 1);
            }
        }
        return !this.active.has(ai);
    }

    getActiveDecodeCount() {
        return this.active.size;
    }

    canDecodeLoop(aj: VoiceInstance) {
        return this.active.get(aj)?.canLoop();
    }

    updateListener(ah: Float32Array, ag: Float32Array) {
        this.context.listener.setPosition(ah[0], ah[1], ah[2]);
        this.context.listener.setOrientation(ag[0], ag[1], ag[2], 0, -1, 0);
    }

    createPanner() {
        if (!this.initialized) {
            return undefined;
        }
        const ag = this.context.createPanner();
        ag.panningModel = 'equalpower';
        return ag;
    }

    createChannelSplitter(ag: number) {
        if (!this.initialized) {
            return undefined;
        }
        const ai = this.context.createChannelSplitter(ag);
        return ai;
    }

    createChannelMerger(ag: number) {
        if (!this.initialized) {
            return undefined;
        }
        const ai = this.context.createChannelMerger(ag);
        return ai;
    }

    createGain() {
        if (!this.initialized) {
            return undefined;
        }
        let ag: GainNode;
        if (this.context.createGain !== undefined) {
            ag = this.context.createGain();
        } else {
            ag = this.context.createGainNode();
        }
        return ag;
    }

    createLowPassFilter() {
        if (!this.initialized) {
            return undefined;
        }
        let ag: BiquadFilterNode;
        if (this.context.createBiquadFilter !== undefined) {
            ag = this.context.createBiquadFilter();
            if (ag !== undefined) {
                ag.type = 'lowpass';
                ag.frequency.value = 22000;
            }
        } else {
            return undefined;
        }
        return ag;
    }

    private createHighPassFilter() {
        if (!this.initialized) {
            return undefined;
        }
        let ag: BiquadFilterNode;
        if (this.context.createBiquadFilter !== undefined) {
            ag = this.context.createBiquadFilter();
            if (ag !== undefined) {
                ag.type = 'highpass';
                ag.frequency.value = 0;
            }
        } else {
            return undefined;
        }
        return ag;
    }

    getCurrentTime() {
        return this.context.currentTime;
    }

    private readonly comparePriority = (ai: VoiceInstance, ah: VoiceInstance) => {
        const priority = ai.getPriority();
        const aj = ah.getPriority();
        return aj - priority;
    };

    private init(ao: AudioChannelSettings) {
        if (this.initialized === true) {
            return;
        }
        this.mixer = new AudioMixer();
        if (this.mixer.init(this) === false) {
            return;
        }
        try {
            const Context = window.AudioContext ?? window.webkitAudioContext;
            try {
                this.context = new Context({ sampleRate: MUSIC_SAMPLE_RATE, latencyHint: 'playback' });
            } catch {
                this.context = new Context();
            }
            if (this.context.sampleRate <= 0) {
                this.context = undefined;
            }
        } catch (an) {}
        if (!this.context) {
            return;
        }
        this.decodeLimit = Math.max(1, ao.maxConcurrentDecodes || 1);
        const options = { capture: true, signal: this.listeners.signal };
        for (const event of ['pointerdown', 'pointerup', 'keydown', 'focus', 'pageshow']) {
            window.addEventListener(event, this.resumeAudio, options);
        }
        document.addEventListener('visibilitychange', this.resumeAudio, options);
        this.audioContext = this.context;
        const am = ao.channelVoiceCounts[AudioChannelConstants.member3009];
        const aq = ao.channelVoiceCounts[AudioChannelConstants.SAMPLE];
        const ah = ao.channelVoiceCounts[AudioChannelConstants.member3011];
        const ag = AudioChannelConstants.CUSTOM_START + ao.numCustomChannels;
        this.voicesByChannel = new Array(ag);
        this.voicesByChannel[AudioChannelConstants.member3009] = new Array(am);
        this.voicesByChannel[AudioChannelConstants.SAMPLE] = new Array(aq);
        this.voicesByChannel[AudioChannelConstants.member3011] = new Array(ah);
        for (let ak = 0; ak < ao.numCustomChannels; ak++) {
            this.voicesByChannel[AudioChannelConstants.CUSTOM_START + ak] = new Array(ao.voicesPerCustomChannel[ak]);
        }
        for (let ak = 0; ak < ag; ak++) {
            const ai = this.voicesByChannel[ak];
            for (let aj = 0; aj < ai.length; aj++) {
                let ap = ak;
                if (ap >= AudioChannelConstants.CUSTOM_START) {
                    ap = AudioChannelConstants.CUSTOM;
                }
                ai[aj] = new VoiceInstance();
                ai[aj].init(3, ap, this, false);
            }
        }
        this.initialized = true;
    }
}
