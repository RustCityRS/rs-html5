// 858 bootstrap.cn (module 355)
import type { Js5ArchiveSettings } from '../js5/Js5ArchiveSettings';
import type { Js5ResourceProvider } from '../js5/Js5ResourceProvider';
import type { AudioChannelSettings } from '../hal/audio/AudioChannelSettings';
import { WebAudioRenderer } from '../hal/audio/WebAudioRenderer';
import { StreamingSoundResource } from '../game/runetek5/audio/resources/StreamingSoundResource';
import { BufferedSoundResource } from '../game/runetek5/audio/resources/BufferedSoundResource';

export type SoundResource = BufferedSoundResource | StreamingSoundResource;
export type ResourceReady = (resource: SoundResource, size: number | undefined, id: number, streaming: boolean) => void;

export interface BussVolume {
    readVolume(): number | undefined;
    preference: { value?: number };
    maxVolume?: number;
}

export class SoundManager {
    static getRenderer() {
        return renderer;
    }

    static init(settings: AudioChannelSettings) {
        renderer = new WebAudioRenderer({
            settings: settings
        });
        return renderer.isInitialized();
    }

    static update() {
        if (renderer !== undefined) {
            renderer.update();
        }
    }

    static updateListener(position: Float32Array, orientation: Float32Array) {
        if (renderer !== undefined) {
            renderer.updateListener(position, orientation);
        }
    }

    static shutdown() {
        renderer?.shutdown();
        renderer = undefined;
    }

    static addBuss(id: number, parentId: number | undefined, priority: number, volumeSource?: BussVolume) {
        renderer.getMixer().addBuss(id, parentId, priority, volumeSource);
    }

    static getBuss(id: number) {
        return renderer.getMixer().getBuss(id);
    }

    static member3989(c: number) {}

    static member3990(c: number) {}

    static createResource(
        provider: typeof Js5ResourceProvider,
        archive: Js5ArchiveSettings,
        id: number,
        onReady: ResourceReady,
        streaming: boolean
    ) {
        if (streaming) {
            return new StreamingSoundResource(provider, archive, id, renderer, onReady);
        }
        return new BufferedSoundResource(provider, archive, id, renderer, onReady);
    }

    static acquireCustomVoice() {
        return renderer.acquireCustomVoice();
    }

    static areBussesRelated(firstId: number, secondId: number) {
        if (renderer === undefined) {
            return false;
        }
        if (firstId == secondId) {
            return true;
        }
        const first = renderer.getMixer().getBuss(firstId);
        const second = renderer.getMixer().getBuss(secondId);
        let current = first;
        while (current != null) {
            current = current.getParent();
            if (current == second) {
                return true;
            }
            if (current == first) {
                return false;
            }
        }
        current = second;
        while (current != null) {
            current = current.getParent();
            if (current == first) {
                return true;
            }
            if (current == second) {
                return false;
            }
        }
        return false;
    }
}
let renderer: WebAudioRenderer | undefined = undefined;
