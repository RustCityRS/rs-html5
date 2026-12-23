// 858 bootstrap.btk (module 315)
import type { ResourceReady } from '../../../../audio/SoundManager';
import type { WebAudioRenderer } from '../../../../hal/audio/WebAudioRenderer';
import type { Js5ArchiveSettings } from '../../../../js5/Js5ArchiveSettings';
import type { Js5ResourceProvider } from '../../../../js5/Js5ResourceProvider';
import type { Packet } from '../../../../bytepacking/Packet';
import { SoundResourceState } from '../../../../audio/SoundResourceState';
import { SoundInstance } from '../../../../audio/SoundInstance';
import { AudioChannelConstants } from '../../../../hal/audio/AudioChannelConstants';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { Priority } from '../../../../constants/Priority';

export class BufferedSoundResource {
    private readonly provider: typeof Js5ResourceProvider;
    private readonly archive: Js5ArchiveSettings;
    private readonly id: number;
    private readonly renderer: WebAudioRenderer;
    private readonly onReady: ResourceReady | undefined;

    private readonly decodedBuffers: AudioBuffer[] = [];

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

    getData() {
        if (this.file !== null && this.file !== undefined) {
            return this.file.data;
        } else {
            return undefined;
        }
    }

    createInstance() {
        const r = new SoundInstance(this.renderer);
        r.resetForPlayback(this);
        return r;
    }

    isStreaming() {
        return false;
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

    cacheDecodedBuffer(s: number, r: AudioBuffer) {
        if (this.decodedBuffers.length <= s || this.decodedBuffers[s] === null) {
            this.decodedBuffers.push(r);
        }
    }

    getDecodedBuffer(r: number) {
        if (this.decodedBuffers.length > r) {
            return this.decodedBuffers[r];
        }
        return undefined;
    }

    getDecodedSize() {
        let s = 0;
        for (let r = 0; r < this.decodedBuffers.length; r++) {
            s += this.decodedBuffers[r].length * this.decodedBuffers[r].sampleRate * this.decodedBuffers[r].numberOfChannels * 2;
        }
        return s;
    }

    getDecodedBufferSize(s: number) {
        if (this.decodedBuffers.length <= s) {
            return undefined;
        }
        const r = this.decodedBuffers[s].length * this.decodedBuffers[s].sampleRate * this.decodedBuffers[s].numberOfChannels * 2;
        return r;
    }

    getByteLength() {
        if (this.file !== null && this.file !== undefined && this.file.data !== undefined && this.file.data !== null) {
            return this.file.data.byteLength;
        } else {
            return undefined;
        }
    }

    private load() {
        if (this.state === SoundResourceState.LOADING) {
            this.file = this.provider.getFile(this.archive, this.id, 0, Js5FetchPriority.COPY, Priority.LOW);
            if (this.file === undefined) {
                this.state = SoundResourceState.UNAVAILABLE;
                return;
            }
            if (this.file !== null) {
                this.onLoad();
                this.state = SoundResourceState.READY;
                if (this.onReady !== undefined) {
                    this.onReady(this, this.getByteLength(), this.id, false);
                }
            }
        }
    }

    private onLoad() {}
}
