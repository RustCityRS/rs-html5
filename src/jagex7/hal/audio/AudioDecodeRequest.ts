// 858 bootstrap.bby (module 267)
import type { VoiceInstance } from './VoiceInstance';

export class AudioDecodeRequest<Tag = unknown> {
    private voice: VoiceInstance;
    private data: ArrayBuffer;
    private onSuccess: (buffer: AudioBuffer) => void;
    private onFailure: (error: unknown) => void;
    private tag: Tag | undefined;
    private loopEnabled: boolean;

    init(
        voice: VoiceInstance,
        loopEnabled: boolean,
        data: ArrayBuffer,
        onSuccess: (buffer: AudioBuffer) => void,
        onFailure: (error: unknown) => void
    ) {
        this.voice = voice;
        this.loopEnabled = loopEnabled;
        this.data = data;
        this.onSuccess = onSuccess;
        this.onFailure = onFailure;
    }

    setTag(tag: Tag) {
        this.tag = tag;
    }

    getTag() {
        return this.tag;
    }

    getVoice() {
        return this.voice;
    }

    canLoop() {
        return this.loopEnabled;
    }

    getData() {
        return this.data;
    }

    getSuccessCallback() {
        return this.onSuccess;
    }

    getFailureCallback() {
        return this.onFailure;
    }
}
