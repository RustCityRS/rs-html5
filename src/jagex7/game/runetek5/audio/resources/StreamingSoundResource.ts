// 858 bootstrap.ue (module 297)
import type { ResourceReady } from '../../../../audio/SoundManager';
import type { WebAudioRenderer } from '../../../../hal/audio/WebAudioRenderer';
import type { Js5ArchiveSettings } from '../../../../js5/Js5ArchiveSettings';
import type { Js5ResourceProvider } from '../../../../js5/Js5ResourceProvider';
import type { Packet } from '../../../../bytepacking/Packet';
import { SoundResourceState } from '../../../../audio/SoundResourceState';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { Priority } from '../../../../constants/Priority';
import { SoundInstance } from '../../../../audio/SoundInstance';
import { AudioChannelConstants } from '../../../../hal/audio/AudioChannelConstants';

export class StreamingSoundResource {
    private readonly provider: typeof Js5ResourceProvider;
    private readonly archive: Js5ArchiveSettings;
    private readonly id: number;
    private readonly renderer: WebAudioRenderer;
    private readonly onReady: ResourceReady | undefined;

    private state: number;
    private file: Packet | undefined | null;

    constructor(
        provider: typeof Js5ResourceProvider,
        archive: Js5ArchiveSettings,
        resourceId: number,
        renderer: WebAudioRenderer,
        onReady?: ResourceReady
    ) {
        this.provider = provider;
        this.archive = archive;
        this.id = resourceId;
        this.renderer = renderer;
        this.onReady = onReady;
        this.state = SoundResourceState.LOADING;
    }

    getState() {
        return this.state;
    }

    getData(q?: number): ArrayBuffer | null | undefined {
        let o = q;
        if (o === 0) {
            o = this.id;
        }
        this.file = this.provider.getFile(this.archive, o, 0, Js5FetchPriority.SHARED, Priority.HIGH);
        if (this.file === null) {
            return null;
        }
        if (this.file === undefined) {
            return undefined;
        }
        return this.file.data;
    }

    getByteLength(): undefined {
        return undefined;
    }

    createInstance() {
        const o = new SoundInstance(this.renderer);
        o.resetForPlayback(this);
        return o;
    }

    isStreaming() {
        return true;
    }

    getChannel() {
        return AudioChannelConstants.SAMPLE;
    }

    getId() {
        return this.id;
    }

    updateData() {
        this.load();
    }

    private load() {
        if (this.state === SoundResourceState.LOADING) {
            this.onLoad();
            this.state = SoundResourceState.READY;
            if (this.onReady !== undefined) {
                this.onReady(this, this.getByteLength(), this.id, true);
            }
        }
    }

    private onLoad() {}
}
