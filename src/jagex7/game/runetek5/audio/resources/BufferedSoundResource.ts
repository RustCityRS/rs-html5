import type { WebAudioRenderer } from '../../../../hal/audio/WebAudioRenderer';
import type { Js5ArchiveSettings } from '../../../../js5/Js5ArchiveSettings';
import { SoundInstance } from '../../../../audio/SoundInstance';
import { SoundResourceState } from '../../../../audio/SoundResourceState';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { Priority } from '../../../../constants/Priority';
import { AudioChannelConstants } from '../../../../hal/audio/AudioChannelConstants';

// 858 obf: bootstrap.btk
export interface BufferedSoundResource {
    // 858 obf: bootstrap.btk._bux
    method_921: () => number;

    // 858 obf: bootstrap.btk.getData
    getData: () => ArrayBuffer | undefined;

    // 858 obf: bootstrap.btk._buy
    method_941: () => number | undefined;

    // 858 obf: bootstrap.btk._bva
    method_942: () => { method_742: (arg0: unknown) => void };

    // 858 obf: bootstrap.btk._bvb
    method_922: () => boolean;

    // 858 obf: bootstrap.btk._xu
    method_33: () => number;

    // 858 obf: bootstrap.btk._bvd
    method_943: () => unknown;

    // 858 obf: bootstrap.btk._bvf
    updateData: () => void;

    // 858 obf: bootstrap.btk._wrh
    method_767: (
        arg0: number,
        arg1: {
            // 858 obf: bootstrap.length
            length: number;
            // 858 obf: bootstrap.sampleRate
            sampleRate: number;
            // 858 obf: bootstrap.numberOfChannels
            numberOfChannels: number;
        }
    ) => void;

    // 858 obf: bootstrap.btk._wri
    method_766: (arg0: number) => { length: number; sampleRate: number; numberOfChannels: number } | undefined;

    // 858 obf: bootstrap.btk._wrk
    method_973: () => number;

    // 858 obf: bootstrap.btk._wrl
    method_974: (arg0: number) => number | undefined;
}

// 858 obf: bootstrap.btk.a
// 858 obf: bootstrap.btk
export const BufferedSoundResource = (
    arg0: { getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: number) => { data: ArrayBuffer } },
    arg1: Js5ArchiveSettings,
    arg2: number,
    arg3: WebAudioRenderer | undefined,
    arg4?: (arg0: BufferedSoundResource, arg1: number | undefined, arg2: unknown, arg3: boolean) => void
) => {
    let method_6470: () => void;
    let method_6471: () => void;

    const var3: { length: number; sampleRate: number; numberOfChannels: number }[] = [];
    let var4: number = SoundResourceState.field_936;

    let var5: {
        // 858 obf: bootstrap.data
        data: ArrayBuffer;
    };
    const var6 = {
        // 858 obf: bootstrap.btk._bux
        method_921(): number {
            return var4;
        },

        // 858 obf: bootstrap.btk.getData
        getData() {
            if (var5 !== null && var5 !== undefined) {
                return var5.data;
            } else {
                return undefined;
            }
        }
    } as BufferedSoundResource;
    const method_6468 = () => {
        if (var5 !== null && var5 !== undefined && var5.data !== undefined && var5.data !== null) {
            return var5.data.byteLength;
        } else {
            return undefined;
        }
    };
    var6.method_941 = method_6468;
    const method_6469 = () => {
        const var1 = (SoundInstance as ((arg0: typeof arg3) => SoundInstance) & typeof SoundInstance)(arg3);
        var1.method_742(var6);
        return var1;
    };
    (var6.method_942 as (() => { method_742: (arg0: unknown) => void }) | typeof method_6469) = method_6469;

    // 858 obf: bootstrap.btk._bvb
    var6.method_922 = (): boolean => {
        return false;
    };

    // 858 obf: bootstrap.btk._xu
    var6.method_33 = (): number => {
        return AudioChannelConstants.SAMPLE;
    };

    // 858 obf: bootstrap.btk._bvd
    var6.method_943 = () => {
        return arg2;
    };

    // 858 obf: bootstrap.btk._bvf
    var6.updateData = (): void => {
        method_6470();
    };
    method_6470 = () => {
        if (var4 === SoundResourceState.field_936) {
            var5 = arg0.getFile(arg1, arg2, 0, Js5FetchPriority.COPY, Priority.LOW);
            if (var5 === undefined) {
                var4 = SoundResourceState.field_802;
                return;
            }
            if (var5 !== null) {
                method_6471();
                var4 = SoundResourceState.field_937;
                if (arg4 !== undefined) {
                    arg4(var6, method_6468(), arg2, false);
                }
            }
        }
    };

    // 858 obf: bootstrap.btk._wrh
    var6.method_767 = (
        arg0: number,
        arg1: {
            // 858 obf: bootstrap.length
            length: number;
            // 858 obf: bootstrap.sampleRate
            sampleRate: number;
            // 858 obf: bootstrap.numberOfChannels
            numberOfChannels: number;
        }
    ): void => {
        if (var3.length <= arg0 || var3[arg0] === null) {
            var3.push(arg1);
        }
    };

    // 858 obf: bootstrap.btk._wri
    var6.method_766 = (arg0: number) => {
        if (var3.length > arg0) {
            return var3[arg0];
        }
        return undefined;
    };

    // 858 obf: bootstrap.btk._wrk
    var6.method_973 = (): number => {
        let var1 = 0;
        for (let var2 = 0; var2 < var3.length; var2++) {
            var1 += var3[var2].length * var3[var2].sampleRate * var3[var2].numberOfChannels * 2;
        }
        return var1;
    };

    // 858 obf: bootstrap.btk._wrl
    var6.method_974 = (arg0: number) => {
        if (var3.length <= arg0) {
            return undefined;
        }
        return var3[arg0].length * var3[arg0].sampleRate * var3[arg0].numberOfChannels * 2;
    };
    method_6471 = (): void => {};
    return var6;
};
