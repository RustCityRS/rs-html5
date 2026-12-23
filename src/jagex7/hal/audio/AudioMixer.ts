// 858 bootstrap.gg (module 263)
import type { BussVolume } from '../../audio/SoundManager';
import type { WebAudioRenderer } from './WebAudioRenderer';
import { AudioBuss } from './AudioBuss';

export class AudioMixer {
    private initialized: boolean = false;

    private readonly busses: AudioBuss[];

    private renderer: WebAudioRenderer | undefined;

    constructor() {
        this.busses = new Array(0);
    }

    isInitialized() {
        return this.initialized;
    }

    getRenderer() {
        return this.renderer;
    }

    init(renderer: WebAudioRenderer) {
        this.renderer = renderer;
        this.initialized = true;
        return true;
    }

    updateData() {
        for (let index = 0; index < this.busses.length; index++) {
            const buss = this.busses[index];
            buss.updateData();
        }
    }

    addBuss(id: number, parentId: number | undefined, priority: number, volumeSource?: BussVolume) {
        if (this.getBuss(id) !== undefined) {
            console.log('Audio Mixer Error: Attempting to add a buss with Id: ' + id + ' but a buss with this Id already exists!');
            return null;
        }
        let parent = undefined;
        if (parentId !== undefined) {
            parent = this.getBuss(parentId);
        }
        const buss = new AudioBuss();
        const nodes = this.renderer.createBussNodes(parent);
        buss.init(id, priority, nodes, this, volumeSource, parent);
        this.busses.push(buss);
        return buss;
    }

    member3274(h: number) {
        return false;
    }

    getBuss(id: number) {
        for (let index = 0; index < this.busses.length; index++) {
            const buss = this.busses[index];
            if (buss.getID() === id) {
                return this.busses[index];
            }
        }
        return undefined;
    }
}
