import type { WebAudioRenderer } from '../../../../hal/audio/WebAudioRenderer';
import type { class_65 } from '../../../../unidentified/class_65';
import { SoundInstance } from '../../../../audio/SoundInstance';
import { SoundResourceState } from '../../../../audio/SoundResourceState';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { Priority } from '../../../../constants/Priority';
import { AudioChannelConstants } from '../../../../hal/audio/AudioChannelConstants';

// 855 obf: bootstrap.cbj
export interface BufferedSoundResource {
    // 855 obf: bootstrap.cbj._btu
    method_1471: () => number;

    // 855 obf: bootstrap.cbj.getData
    getData: () => ArrayBuffer | undefined;

    // 855 obf: bootstrap.cbj._btw
    method_1491: () => number | undefined;

    // 855 obf: bootstrap.cbj._btx
    method_1492: () => { method_1423: (arg0: unknown) => void };

    // 855 obf: bootstrap.cbj._btz
    method_1472: () => boolean;

    // 855 obf: bootstrap.cbj._xs
    method_1145: () => number;

    // 855 obf: bootstrap.cbj._bua
    method_1493: () => unknown;

    // 855 obf: bootstrap.cbj._bub
    method_1407: () => void;

    // 855 obf: bootstrap.cbj._wrs
    method_1448: (
        arg0: number,
        arg1: {
            // 855 obf: bootstrap.length
            length: number;
            // 855 obf: bootstrap.sampleRate
            sampleRate: number;
            // 855 obf: bootstrap.numberOfChannels
            numberOfChannels: number;
        }
    ) => void;

    // 855 obf: bootstrap.cbj._wrt
    method_1447: (arg0: number) => { length: number; sampleRate: number; numberOfChannels: number } | undefined;

    // 855 obf: bootstrap.cbj._wru
    method_1494: () => number;

    // 855 obf: bootstrap.cbj._wrw
    method_1495: (arg0: number) => number | undefined;
}

// 855 obf: bootstrap.cbj.a
// 855 obf: bootstrap.cbj
export const BufferedSoundResource = (
    arg0: { getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: number) => { data: ArrayBuffer } },
    arg1: class_65,
    arg2: number,
    arg3: WebAudioRenderer | undefined,
    arg4?: (arg0: BufferedSoundResource, arg1: number | undefined, arg2: unknown, arg3: boolean) => void
) => {
    let method_7719: () => void;
    let method_7720: () => void;

    const var3: { length: number; sampleRate: number; numberOfChannels: number }[] = [];
    let var4: number = SoundResourceState.field_1671;

    let var5: {
        // 855 obf: bootstrap.data
        data: ArrayBuffer;
    };
    const var6 = {
        // 855 obf: bootstrap.cbj._btu
        method_1471(): number {
            return var4;
        },

        // 855 obf: bootstrap.cbj.getData
        getData() {
            if (var5 !== null && var5 !== undefined) {
                return var5.data;
            } else {
                return undefined;
            }
        }
    } as BufferedSoundResource;
    const method_7717 = () => {
        if (var5 !== null && var5 !== undefined && var5.data !== undefined && var5.data !== null) {
            return var5.data.byteLength;
        } else {
            return undefined;
        }
    };
    var6.method_1491 = method_7717;
    const method_7718 = () => {
        const var1 = (SoundInstance as ((arg0: typeof arg3) => SoundInstance) & typeof SoundInstance)(arg3);
        var1.method_1423(var6);
        return var1;
    };
    (var6.method_1492 as (() => { method_1423: (arg0: unknown) => void }) | typeof method_7718) = method_7718;

    // 855 obf: bootstrap.cbj._btz
    var6.method_1472 = (): boolean => {
        return false;
    };

    // 855 obf: bootstrap.cbj._xs
    var6.method_1145 = (): number => {
        return AudioChannelConstants.field_1646;
    };

    // 855 obf: bootstrap.cbj._bua
    var6.method_1493 = () => {
        return arg2;
    };

    // 855 obf: bootstrap.cbj._bub
    var6.method_1407 = (): void => {
        method_7719();
    };
    method_7719 = () => {
        if (var4 === SoundResourceState.field_1671) {
            var5 = arg0.getFile(arg1, arg2, 0, Js5FetchPriority.COPY, Priority.LOW);
            if (var5 === undefined) {
                var4 = SoundResourceState.field_1650;
                return;
            }
            if (var5 !== null) {
                method_7720();
                var4 = SoundResourceState.field_1672;
                if (arg4 !== undefined) {
                    arg4(var6, method_7717(), arg2, false);
                }
            }
        }
    };

    // 855 obf: bootstrap.cbj._wrs
    var6.method_1448 = (
        arg0: number,
        arg1: {
            // 855 obf: bootstrap.length
            length: number;
            // 855 obf: bootstrap.sampleRate
            sampleRate: number;
            // 855 obf: bootstrap.numberOfChannels
            numberOfChannels: number;
        }
    ): void => {
        if (var3.length <= arg0 || var3[arg0] === null) {
            var3.push(arg1);
        }
    };

    // 855 obf: bootstrap.cbj._wrt
    var6.method_1447 = (arg0: number) => {
        if (var3.length > arg0) {
            return var3[arg0];
        }
        return undefined;
    };

    // 855 obf: bootstrap.cbj._wru
    var6.method_1494 = (): number => {
        let var1 = 0;
        for (let var2 = 0; var2 < var3.length; var2++) {
            var1 += var3[var2].length * var3[var2].sampleRate * var3[var2].numberOfChannels * 2;
        }
        return var1;
    };

    // 855 obf: bootstrap.cbj._wrw
    var6.method_1495 = (arg0: number) => {
        if (var3.length <= arg0) {
            return undefined;
        }
        return var3[arg0].length * var3[arg0].sampleRate * var3[arg0].numberOfChannels * 2;
    };
    method_7720 = (): void => {};
    return var6;
};
