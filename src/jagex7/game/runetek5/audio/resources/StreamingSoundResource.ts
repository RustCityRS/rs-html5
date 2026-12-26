import type { WebAudioRenderer } from '../../../../hal/audio/WebAudioRenderer';
import type { class_45 } from '../../../../unidentified/class_45';
import { SoundInstance } from '../../../../audio/SoundInstance';
import { SoundResourceState } from '../../../../audio/SoundResourceState';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { Priority } from '../../../../constants/Priority';
import { AudioChannelConstants } from '../../../../hal/audio/AudioChannelConstants';

// 854 obf: bootstrap.bdc
export interface StreamingSoundResource {
    // 854 obf: bootstrap.bdc._buk
    method_1025: () => number;

    // 854 obf: bootstrap.bdc.getData
    getData: (arg0: number) => unknown;

    // 854 obf: bootstrap.bdc._bul
    method_1062: () => undefined;

    // 854 obf: bootstrap.bdc._bum
    method_1063: () => unknown;

    // 854 obf: bootstrap.bdc._buo
    method_1026: () => boolean;

    // 854 obf: bootstrap.bdc._ye
    method_353: () => number;

    // 854 obf: bootstrap.bdc._bup
    method_1064: () => number;

    // 854 obf: bootstrap.bdc._bur
    method_1047: () => void;
}

// 854 obf: bootstrap.bdc.a
// 854 obf: bootstrap.bdc
export const StreamingSoundResource = (
    arg0: { getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => { data: unknown } },
    arg1: class_45,
    arg2: number,
    arg3: WebAudioRenderer | undefined,
    arg4?: (arg0: StreamingSoundResource, arg1: undefined, arg2: number, arg3: boolean) => void
) => {
    let var1: number = SoundResourceState.field_1111;

    let var2: {
        // 854 obf: bootstrap.data
        data: unknown;
    };

    const var3 = 0;

    const var4: StreamingSoundResource = {
        // 854 obf: bootstrap.bdc._buk
        method_1025(): number {
            return var1;
        },

        // 854 obf: bootstrap.bdc.getData
        getData(arg0_2: number) {
            let var1 = arg0_2;
            if (var1 === 0) {
                var1 = arg2;
            }
            var2 = arg0.getFile(arg1, var1, 0, Js5FetchPriority.field_463, Priority.HIGH);
            if (var2 === null || var2 === undefined) {
                return var2;
            }
            return var2.data;
        },

        // 854 obf: bootstrap.bdc._bul
        method_1062() {
            return undefined;
        },

        // 854 obf: bootstrap.bdc._bum
        method_1063() {
            const var1 = (SoundInstance as ((arg0: typeof arg3) => SoundInstance) & typeof SoundInstance)(arg3);
            (var1.method_1042 as ((arg0: typeof var4) => void) & typeof var1.method_1042)(var4);
            return var1;
        },

        // 854 obf: bootstrap.bdc._buo
        method_1026(): boolean {
            return true;
        },

        // 854 obf: bootstrap.bdc._ye
        method_353(): number {
            return AudioChannelConstants.field_1107;
        },

        // 854 obf: bootstrap.bdc._bup
        method_1064(): number {
            return arg2;
        },

        // 854 obf: bootstrap.bdc._bur
        method_1047(): void {
            method_7703();
        }
    };
    const method_7703 = (): void => {
        if (var1 === SoundResourceState.field_1111) {
            method_7704();
            var1 = SoundResourceState.field_1112;
            if (arg4 !== undefined) {
                arg4(var4, var4.method_1062(), arg2, true);
            }
        }
    };

    const method_7704 = (): void => {};
    return var4;
};
