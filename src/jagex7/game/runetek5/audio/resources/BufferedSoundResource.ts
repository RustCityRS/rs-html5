import type { WebAudioRenderer } from '../../../../hal/audio/WebAudioRenderer';
import type { class_108 } from '../../../../unidentified/class_108';
import { SoundInstance } from '../../../../audio/SoundInstance';
import { SoundResourceState } from '../../../../audio/SoundResourceState';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { Priority } from '../../../../constants/Priority';
import { AudioChannelConstants } from '../../../../hal/audio/AudioChannelConstants';

// 831 obf: bootstrap.ck
export interface BufferedSoundResource {
    // 831 obf: bootstrap.ck._buu
    method_1210: () => number;

    // 831 obf: bootstrap.ck.getData
    getData: () => ArrayBuffer | undefined;

    // 831 obf: bootstrap.ck._buv
    method_1246: () => number | undefined;

    // 831 obf: bootstrap.ck._bux
    method_1247: () => { method_1228: (arg0: unknown) => void };

    // 831 obf: bootstrap.ck._buy
    method_1211: () => boolean;

    // 831 obf: bootstrap.ck._yn
    method_1163: () => number;

    // 831 obf: bootstrap.ck._bva
    method_1248: () => unknown;

    // 831 obf: bootstrap.ck._bvb
    method_1177: () => void;

    // 831 obf: bootstrap.ck._wny
    method_1316: (
        arg0: number,
        arg1: {
            // 831 obf: bootstrap.length
            length: number;
            // 831 obf: bootstrap.sampleRate
            sampleRate: number;
            // 831 obf: bootstrap.numberOfChannels
            numberOfChannels: number;
        }
    ) => void;

    // 831 obf: bootstrap.ck._wnz
    method_1315: (arg0: number) => { length: number; sampleRate: number; numberOfChannels: number } | undefined;

    // 831 obf: bootstrap.ck._wob
    method_1327: () => number;

    // 831 obf: bootstrap.ck._woc
    method_1328: (arg0: number) => number | undefined;
}

// 831 obf: bootstrap.ck.a
// 831 obf: bootstrap.ck
export const BufferedSoundResource = (
    arg0: { getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: number) => { data: ArrayBuffer } },
    arg1: class_108,
    arg2: number,
    arg3: WebAudioRenderer | undefined,
    arg4?: (arg0: BufferedSoundResource, arg1: number | undefined, arg2: unknown, arg3: boolean) => void
) => {
    let method_7767: () => void;
    let method_7768: () => void;

    const var3: { length: number; sampleRate: number; numberOfChannels: number }[] = [];
    let var4: number = SoundResourceState.field_1709;

    let var5: {
        // 831 obf: bootstrap.data
        data: ArrayBuffer;
    };
    const var6 = {
        // 831 obf: bootstrap.ck._buu
        method_1210(): number {
            return var4;
        },

        // 831 obf: bootstrap.ck.getData
        getData() {
            if (var5 !== null && var5 !== undefined) {
                return var5.data;
            } else {
                return undefined;
            }
        }
    } as BufferedSoundResource;
    const method_7765 = () => {
        if (var5 !== null && var5 !== undefined && var5.data !== undefined && var5.data !== null) {
            return var5.data.byteLength;
        } else {
            return undefined;
        }
    };
    var6.method_1246 = method_7765;
    const method_7766 = () => {
        const var1 = (SoundInstance as ((arg0: typeof arg3) => SoundInstance) & typeof SoundInstance)(arg3);
        var1.method_1228(var6);
        return var1;
    };
    (var6.method_1247 as (() => { method_1228: (arg0: unknown) => void }) | typeof method_7766) = method_7766;

    // 831 obf: bootstrap.ck._buy
    var6.method_1211 = (): boolean => {
        return false;
    };

    // 831 obf: bootstrap.ck._yn
    var6.method_1163 = (): number => {
        return AudioChannelConstants.field_1705;
    };

    // 831 obf: bootstrap.ck._bva
    var6.method_1248 = () => {
        return arg2;
    };

    // 831 obf: bootstrap.ck._bvb
    var6.method_1177 = (): void => {
        method_7767();
    };
    method_7767 = () => {
        if (var4 === SoundResourceState.field_1709) {
            var5 = arg0.getFile(arg1, arg2, 0, Js5FetchPriority.COPY, Priority.LOW);
            if (var5 === undefined) {
                var4 = SoundResourceState.field_1626;
                return;
            }
            if (var5 !== null) {
                method_7768();
                var4 = SoundResourceState.field_1710;
                if (arg4 !== undefined) {
                    arg4(var6, method_7765(), arg2, false);
                }
            }
        }
    };

    // 831 obf: bootstrap.ck._wny
    var6.method_1316 = (
        arg0: number,
        arg1: {
            // 831 obf: bootstrap.length
            length: number;
            // 831 obf: bootstrap.sampleRate
            sampleRate: number;
            // 831 obf: bootstrap.numberOfChannels
            numberOfChannels: number;
        }
    ): void => {
        if (var3.length <= arg0 || var3[arg0] === null) {
            var3.push(arg1);
        }
    };

    // 831 obf: bootstrap.ck._wnz
    var6.method_1315 = (arg0: number) => {
        if (var3.length > arg0) {
            return var3[arg0];
        }
        return undefined;
    };

    // 831 obf: bootstrap.ck._wob
    var6.method_1327 = (): number => {
        let var1 = 0;
        for (let var2 = 0; var2 < var3.length; var2++) {
            var1 += var3[var2].length * var3[var2].sampleRate * var3[var2].numberOfChannels * 2;
        }
        return var1;
    };

    // 831 obf: bootstrap.ck._woc
    var6.method_1328 = (arg0: number) => {
        if (var3.length <= arg0) {
            return undefined;
        }
        return var3[arg0].length * var3[arg0].sampleRate * var3[arg0].numberOfChannels * 2;
    };
    method_7768 = (): void => {};
    return var6;
};
