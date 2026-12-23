// 858 bootstrap.bjf (module 262)
import type { AudioNodeHandle } from './AudioNodeHandle';
import type { AudioMixer } from './AudioMixer';
import type { BussVolume } from '../../audio/SoundManager';
import { AudioNodeType } from './AudioNodeType';

export class AudioBuss {
    private initialized: boolean = false;
    private id: number = -1;
    private priority: number = 1;
    private volume: number = 1;
    private appliedVolume: number = -1;
    private nodes: AudioNodeHandle[] | undefined;
    private mixer: AudioMixer | undefined;
    private volumeSource: BussVolume | undefined;
    private parent: AudioBuss | undefined;
    private targetVolume: number;
    private startVolume: number;
    private fadeStart: number;
    private fadeEnd: number;

    constructor() {}

    isInitialized() {
        return this.initialized;
    }

    getID() {
        if (!this.initialized) {
            return undefined;
        }
        return this.id;
    }

    setVolume(volume: number) {
        if (this.volumeSource == undefined) {
            this.targetVolume = volume;
            this.startVolume = this.volume;
            this.fadeStart = this.mixer.getRenderer().getCurrentTime();
            this.fadeEnd = this.fadeStart + 0.1;
        }
    }

    getVolume() {
        if (!this.initialized) {
            return undefined;
        }
        return this.volume;
    }

    getNodes() {
        if (!this.initialized) {
            return undefined;
        }
        return this.nodes;
    }

    init(s: number, priority: number, nodes: AudioNodeHandle[], mixer: AudioMixer, volumeSource?: BussVolume, parent?: AudioBuss) {
        if (nodes === undefined || mixer === undefined) {
            return false;
        }
        this.id = s;
        this.nodes = nodes;
        this.volumeSource = volumeSource;
        this.mixer = mixer;
        this.initialized = true;
        this.priority = priority;
        this.parent = parent;
        this.targetVolume = -1;
        this.startVolume = -1;
        this.fadeStart = -1;
        this.fadeEnd = -1;
        return true;
    }

    getInputNode() {
        return this.nodes !== undefined && this.nodes.length > 0 ? this.nodes[0] : undefined;
    }

    getGainNode() {
        if (!this.initialized) {
            return undefined;
        }
        for (let index = 0; index < this.nodes.length; index++) {
            const node = this.nodes[index];
            if (node.isType(AudioNodeType.GAIN)) {
                return node;
            }
        }
        return undefined;
    }

    getLowPassFilter() {
        if (!this.initialized) {
            return undefined;
        }
        for (let index = 0; index < this.nodes.length; index++) {
            const node = this.nodes[index];
            if (node.isType(AudioNodeType.LOW_PASS)) {
                return node;
            }
        }
        return undefined;
    }

    setLowPassFilter(v: boolean, s: number, u: number, t: number) {
        let x = this.getLowPassFilter();
        if (v === true) {
            if (x === undefined) {
                this.mixer.getRenderer().addBussFilter(this.nodes, this.getParent());
                x = this.getLowPassFilter();
            }
            if (x !== undefined) {
                this.mixer.getRenderer().setFilterParameters(x, s, u, t);
            }
        } else if (x !== undefined) {
            this.mixer.getRenderer().setFilterParameters(x, 22000, 1, 1);
        }
    }

    getPriority() {
        return this.priority;
    }

    getEffectivePriority() {
        let s = this.getPriority();
        let t = this.getParent();
        while (t != undefined) {
            s *= t.getPriority();
            t = t.getParent();
        }
        return s;
    }

    getEffectiveVolume() {
        let t = this.getVolume();
        let s = this.getParent();
        while (s != undefined) {
            t *= s.getVolume();
            s = s.getParent();
        }
        return t;
    }

    getParent() {
        return this.parent;
    }

    updateData() {
        if (!this.initialized) {
            return;
        }
        if (this.volumeSource !== undefined) {
            let v: number | undefined;
            if (this.volumeSource.readVolume() !== undefined) {
                v = this.volumeSource.readVolume();
            } else {
                v = this.volumeSource.preference.value;
            }
            if (this.volumeSource.maxVolume !== undefined) {
                v /= this.volumeSource.maxVolume;
            }
            if (this.volume !== v && this.targetVolume < 0) {
                this.targetVolume = v;
                this.startVolume = this.volume;
                this.fadeStart = this.mixer.getRenderer().getCurrentTime();
                this.fadeEnd = this.fadeStart + 0.1;
            }
        }
        if (this.targetVolume >= 0) {
            const x = this.mixer.getRenderer().getCurrentTime();
            if (x > this.fadeEnd) {
                this.volume = this.targetVolume;
                this.targetVolume = -1;
            } else {
                const s = this.targetVolume - this.startVolume;
                const t = this.fadeEnd - this.fadeStart;
                const u = s / t;
                this.volume = this.startVolume + u * (x - this.fadeStart);
                if (this.volume == this.targetVolume) {
                    this.targetVolume = -1;
                }
            }
        }
        if (this.volume !== this.appliedVolume) {
            this.mixer.getRenderer().setBussGain(this.nodes, this.volume);
            this.appliedVolume = this.volume;
        }
    }
}
