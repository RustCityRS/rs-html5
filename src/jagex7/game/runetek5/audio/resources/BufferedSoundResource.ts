import type { WebAudioRenderer } from '../../../../hal/audio/WebAudioRenderer';
import type { class_136 } from '../../../../unidentified/class_136';
import { SoundInstance } from '../../../../audio/SoundInstance';
import { SoundResourceState } from '../../../../audio/SoundResourceState';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { Priority } from '../../../../constants/Priority';
import { AudioChannelConstants } from '../../../../hal/audio/AudioChannelConstants';

// 783 obf: bootstrap.bak
export interface BufferedSoundResource {
    // 783 obf: bootstrap.bak._btr
    method_1396: () => number;

    // 783 obf: bootstrap.bak.getData
    getData: () => ArrayBuffer | undefined;

    // 783 obf: bootstrap.bak._bts
    method_1416: () => number | undefined;

    // 783 obf: bootstrap.bak._btu
    method_1417: () => { method_1348: (arg0: unknown) => void };

    // 783 obf: bootstrap.bak._btw
    method_1397: () => boolean;

    // 783 obf: bootstrap.bak._bfk
    method_199: () => number;

    // 783 obf: bootstrap.bak._btx
    method_1418: () => unknown;

    // 783 obf: bootstrap.bak._bty
    method_740: () => void;

    // 783 obf: bootstrap.bak._vch
    method_1375: (
        arg0: number,
        arg1: {
            // 783 obf: bootstrap.length
            length: number;
            // 783 obf: bootstrap.sampleRate
            sampleRate: number;
            // 783 obf: bootstrap.numberOfChannels
            numberOfChannels: number;
        }
    ) => void;

    // 783 obf: bootstrap.bak._vci
    method_1374: (arg0: number) => { length: number; sampleRate: number; numberOfChannels: number } | undefined;

    // 783 obf: bootstrap.bak._vcj
    method_1419: () => number;

    // 783 obf: bootstrap.bak._vcl
    method_1420: (arg0: number) => number | undefined;
}

// 783 obf: bootstrap.bak.a
// 783 obf: bootstrap.bak
export const BufferedSoundResource = (
    arg0: { getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: number) => { data: ArrayBuffer } },
    arg1: class_136,
    arg2: number,
    arg3: WebAudioRenderer | undefined,
    arg4?: (arg0: BufferedSoundResource, arg1: number | undefined, arg2: unknown, arg3: boolean) => void
) => {
    let method_7568: () => void;
    let method_7569: () => void;

    const var3: { length: number; sampleRate: number; numberOfChannels: number }[] = [];
    let var4: number = SoundResourceState.field_1450;

    let var5: {
        // 783 obf: bootstrap.data
        data: ArrayBuffer;
    };
    const var6 = {
        // 783 obf: bootstrap.bak._btr
        method_1396(): number {
            return var4;
        },

        // 783 obf: bootstrap.bak.getData
        getData() {
            if (var5 !== null && var5 !== undefined) {
                return var5.data;
            } else {
                return undefined;
            }
        }
    } as BufferedSoundResource;
    const method_7566 = () => {
        if (var5 !== null && var5 !== undefined && var5.data !== undefined && var5.data !== null) {
            return var5.data.byteLength;
        } else {
            return undefined;
        }
    };
    var6.method_1416 = method_7566;
    const method_7567 = () => {
        const var1 = (SoundInstance as ((arg0: typeof arg3) => SoundInstance) & typeof SoundInstance)(arg3);
        var1.method_1348(var6);
        return var1;
    };
    (var6.method_1417 as (() => { method_1348: (arg0: unknown) => void }) | typeof method_7567) = method_7567;

    // 783 obf: bootstrap.bak._btw
    var6.method_1397 = (): boolean => {
        return false;
    };

    // 783 obf: bootstrap.bak._bfk
    var6.method_199 = (): number => {
        return AudioChannelConstants.field_1429;
    };

    // 783 obf: bootstrap.bak._btx
    var6.method_1418 = () => {
        return arg2;
    };

    // 783 obf: bootstrap.bak._bty
    var6.method_740 = (): void => {
        method_7568();
    };
    method_7568 = () => {
        if (var4 === SoundResourceState.field_1450) {
            var5 = arg0.getFile(arg1, arg2, 0, Js5FetchPriority.COPY, Priority.LOW);
            if (var5 === undefined) {
                var4 = SoundResourceState.field_1423;
                return;
            }
            if (var5 !== null) {
                method_7569();
                var4 = SoundResourceState.field_1451;
                if (arg4 !== undefined) {
                    arg4(var6, method_7566(), arg2, false);
                }
            }
        }
    };

    // 783 obf: bootstrap.bak._vch
    var6.method_1375 = (
        arg0: number,
        arg1: {
            // 783 obf: bootstrap.length
            length: number;
            // 783 obf: bootstrap.sampleRate
            sampleRate: number;
            // 783 obf: bootstrap.numberOfChannels
            numberOfChannels: number;
        }
    ): void => {
        if (var3.length <= arg0 || var3[arg0] === null) {
            var3.push(arg1);
        }
    };

    // 783 obf: bootstrap.bak._vci
    var6.method_1374 = (arg0: number) => {
        if (var3.length > arg0) {
            return var3[arg0];
        }
        return undefined;
    };

    // 783 obf: bootstrap.bak._vcj
    var6.method_1419 = (): number => {
        let var1 = 0;
        for (let var2 = 0; var2 < var3.length; var2++) {
            var1 += var3[var2].length * var3[var2].sampleRate * var3[var2].numberOfChannels * 2;
        }
        return var1;
    };

    // 783 obf: bootstrap.bak._vcl
    var6.method_1420 = (arg0: number) => {
        if (var3.length <= arg0) {
            return undefined;
        }
        return var3[arg0].length * var3[arg0].sampleRate * var3[arg0].numberOfChannels * 2;
    };
    method_7569 = (): void => {};
    return var6;
};
