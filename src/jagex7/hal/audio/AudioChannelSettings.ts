// 858 bootstrap.bou (module 248)
import { AudioChannelConstants } from './AudioChannelConstants';

export class AudioChannelSettings {
    channelVoiceCounts: number[];
    numCustomChannels: number;
    voicesPerCustomChannel: number[];
    maxConcurrentDecodes: number;

    private readonly voiceCounts: number[];

    private customChannelCount: number = 0;

    private readonly customVoiceCounts: number[];

    private decodeLimit: number = 0;

    constructor() {
        this.voiceCounts = new Array<number>();
        this.customVoiceCounts = new Array<number>();
    }

    setDefaults() {
        this.voiceCounts[AudioChannelConstants.member3009] = 0;
        this.voiceCounts[AudioChannelConstants.SAMPLE] = 100;
        this.voiceCounts[AudioChannelConstants.member3011] = 0;
        this.customChannelCount = 0;
        this.customVoiceCounts[0] = 0;
        this.decodeLimit = 5;
        this.channelVoiceCounts = this.voiceCounts;
        this.numCustomChannels = this.customChannelCount;
        this.voicesPerCustomChannel = this.customVoiceCounts;
        this.maxConcurrentDecodes = this.decodeLimit;
    }

    setDecodeLimit(j: number) {
        this.maxConcurrentDecodes = j;
    }
}
