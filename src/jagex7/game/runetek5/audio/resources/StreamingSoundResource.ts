import type { WebAudioRenderer } from '../../../../hal/audio/WebAudioRenderer';
import type { class_108 } from '../../../../unidentified/class_108';
import { SoundInstance } from '../../../../audio/SoundInstance';
import { SoundResourceState } from '../../../../audio/SoundResourceState';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { Priority } from '../../../../constants/Priority';
import { AudioChannelConstants } from '../../../../hal/audio/AudioChannelConstants';

// 831 obf: bootstrap.bai
export interface StreamingSoundResource {
    // 831 obf: bootstrap.bai._buu
    method_1210: () => number;

    // 831 obf: bootstrap.bai.getData
    getData: (arg0: number) => unknown;

    // 831 obf: bootstrap.bai._buv
    method_1246: () => undefined;

    // 831 obf: bootstrap.bai._bux
    method_1247: () => unknown;

    // 831 obf: bootstrap.bai._buy
    method_1211: () => boolean;

    // 831 obf: bootstrap.bai._yn
    method_1163: () => number;

    // 831 obf: bootstrap.bai._bva
    method_1248: () => number;

    // 831 obf: bootstrap.bai._bvb
    method_1177: () => void;
}

// 831 obf: bootstrap.bai.a
// 831 obf: bootstrap.bai
export const StreamingSoundResource = (
    arg0: { getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => { data: unknown } },
    arg1: class_108,
    arg2: number,
    arg3: WebAudioRenderer | undefined,
    arg4?: (arg0: StreamingSoundResource, arg1: undefined, arg2: number, arg3: boolean) => void
) => {
    let var1: number = SoundResourceState.field_1709;

    let var2: {
        // 831 obf: bootstrap.data
        data: unknown;
    };

    const var3 = 0;

    const var4: StreamingSoundResource = {
        // 831 obf: bootstrap.bai._buu
        method_1210(): number {
            return var1;
        },

        // 831 obf: bootstrap.bai.getData
        getData(arg0_2: number) {
            let var1 = arg0_2;
            if (var1 === 0) {
                var1 = arg2;
            }
            var2 = arg0.getFile(arg1, var1, 0, Js5FetchPriority.field_1050, Priority.HIGH);
            if (var2 === null || var2 === undefined) {
                return var2;
            }
            return var2.data;
        },

        // 831 obf: bootstrap.bai._buv
        method_1246() {
            return undefined;
        },

        // 831 obf: bootstrap.bai._bux
        method_1247() {
            const var1 = (SoundInstance as ((arg0: typeof arg3) => SoundInstance) & typeof SoundInstance)(arg3);
            (var1.method_1228 as ((arg0: typeof var4) => void) & typeof var1.method_1228)(var4);
            return var1;
        },

        // 831 obf: bootstrap.bai._buy
        method_1211(): boolean {
            return true;
        },

        // 831 obf: bootstrap.bai._yn
        method_1163(): number {
            return AudioChannelConstants.field_1705;
        },

        // 831 obf: bootstrap.bai._bva
        method_1248(): number {
            return arg2;
        },

        // 831 obf: bootstrap.bai._bvb
        method_1177(): void {
            method_7680();
        }
    };
    const method_7680 = (): void => {
        if (var1 === SoundResourceState.field_1709) {
            method_7681();
            var1 = SoundResourceState.field_1710;
            if (arg4 !== undefined) {
                arg4(var4, var4.method_1246(), arg2, true);
            }
        }
    };

    const method_7681 = (): void => {};
    return var4;
};
