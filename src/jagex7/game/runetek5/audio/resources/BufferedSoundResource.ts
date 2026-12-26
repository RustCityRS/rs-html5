import type { WebAudioRenderer } from '../../../../hal/audio/WebAudioRenderer';
import type { class_139 } from '../../../../unidentified/class_139';
import { SoundInstance } from '../../../../audio/SoundInstance';
import { SoundResourceState } from '../../../../audio/SoundResourceState';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { Priority } from '../../../../constants/Priority';
import { AudioChannelConstants } from '../../../../hal/audio/AudioChannelConstants';

// 780 obf: bootstrap.bah
export interface BufferedSoundResource {
    // 780 obf: bootstrap.bah._btw
    method_1183: () => number;

    // 780 obf: bootstrap.bah.getData
    getData: () => ArrayBuffer | undefined;

    // 780 obf: bootstrap.bah._bty
    method_1198: () => number | undefined;

    // 780 obf: bootstrap.bah._btz
    method_1199: () => { method_1137: (arg0: unknown) => void };

    // 780 obf: bootstrap.bah._bub
    method_1184: () => boolean;

    // 780 obf: bootstrap.bah._bfv
    method_1099: () => number;

    // 780 obf: bootstrap.bah._buc
    method_1200: () => unknown;

    // 780 obf: bootstrap.bah._bue
    method_1124: () => void;

    // 780 obf: bootstrap.bah._vbd
    method_1164: (
        arg0: number,
        arg1: {
            // 780 obf: bootstrap.length
            length: number;
            // 780 obf: bootstrap.sampleRate
            sampleRate: number;
            // 780 obf: bootstrap.numberOfChannels
            numberOfChannels: number;
        }
    ) => void;

    // 780 obf: bootstrap.bah._vbe
    method_1163: (arg0: number) => { length: number; sampleRate: number; numberOfChannels: number } | undefined;

    // 780 obf: bootstrap.bah._vbg
    method_1201: () => number;

    // 780 obf: bootstrap.bah._vbh
    method_1202: (arg0: number) => number | undefined;
}

// 780 obf: bootstrap.bah.a
// 780 obf: bootstrap.bah
export const BufferedSoundResource = (
    arg0: { getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: number) => { data: ArrayBuffer } },
    arg1: class_139,
    arg2: number,
    arg3: WebAudioRenderer | undefined,
    arg4?: (arg0: BufferedSoundResource, arg1: number | undefined, arg2: unknown, arg3: boolean) => void
) => {
    let method_7530: () => void;
    let method_7531: () => void;

    const var3: { length: number; sampleRate: number; numberOfChannels: number }[] = [];
    let var4: number = SoundResourceState.field_1169;

    let var5: {
        // 780 obf: bootstrap.data
        data: ArrayBuffer;
    };
    const var6 = {
        // 780 obf: bootstrap.bah._btw
        method_1183(): number {
            return var4;
        },

        // 780 obf: bootstrap.bah.getData
        getData() {
            if (var5 !== null && var5 !== undefined) {
                return var5.data;
            } else {
                return undefined;
            }
        }
    } as BufferedSoundResource;
    const method_7528 = () => {
        if (var5 !== null && var5 !== undefined && var5.data !== undefined && var5.data !== null) {
            return var5.data.byteLength;
        } else {
            return undefined;
        }
    };
    var6.method_1198 = method_7528;
    const method_7529 = () => {
        const var1 = (SoundInstance as ((arg0: typeof arg3) => SoundInstance) & typeof SoundInstance)(arg3);
        var1.method_1137(var6);
        return var1;
    };
    (var6.method_1199 as (() => { method_1137: (arg0: unknown) => void }) | typeof method_7529) = method_7529;

    // 780 obf: bootstrap.bah._bub
    var6.method_1184 = (): boolean => {
        return false;
    };

    // 780 obf: bootstrap.bah._bfv
    var6.method_1099 = (): number => {
        return AudioChannelConstants.field_1190;
    };

    // 780 obf: bootstrap.bah._buc
    var6.method_1200 = () => {
        return arg2;
    };

    // 780 obf: bootstrap.bah._bue
    var6.method_1124 = (): void => {
        method_7530();
    };
    method_7530 = () => {
        if (var4 === SoundResourceState.field_1169) {
            var5 = arg0.getFile(arg1, arg2, 0, Js5FetchPriority.COPY, Priority.LOW);
            if (var5 === undefined) {
                var4 = SoundResourceState.field_1168;
                return;
            }
            if (var5 !== null) {
                method_7531();
                var4 = SoundResourceState.field_1170;
                if (arg4 !== undefined) {
                    arg4(var6, method_7528(), arg2, false);
                }
            }
        }
    };

    // 780 obf: bootstrap.bah._vbd
    var6.method_1164 = (
        arg0: number,
        arg1: {
            // 780 obf: bootstrap.length
            length: number;
            // 780 obf: bootstrap.sampleRate
            sampleRate: number;
            // 780 obf: bootstrap.numberOfChannels
            numberOfChannels: number;
        }
    ): void => {
        if (var3.length <= arg0 || var3[arg0] === null) {
            var3.push(arg1);
        }
    };

    // 780 obf: bootstrap.bah._vbe
    var6.method_1163 = (arg0: number) => {
        if (var3.length > arg0) {
            return var3[arg0];
        }
        return undefined;
    };

    // 780 obf: bootstrap.bah._vbg
    var6.method_1201 = (): number => {
        let var1 = 0;
        for (let var2 = 0; var2 < var3.length; var2++) {
            var1 += var3[var2].length * var3[var2].sampleRate * var3[var2].numberOfChannels * 2;
        }
        return var1;
    };

    // 780 obf: bootstrap.bah._vbh
    var6.method_1202 = (arg0: number) => {
        if (var3.length <= arg0) {
            return undefined;
        }
        return var3[arg0].length * var3[arg0].sampleRate * var3[arg0].numberOfChannels * 2;
    };
    method_7531 = (): void => {};
    return var6;
};
