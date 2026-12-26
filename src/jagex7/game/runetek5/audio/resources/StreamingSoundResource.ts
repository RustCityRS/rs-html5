import type { WebAudioRenderer } from '../../../../hal/audio/WebAudioRenderer';
import type { class_136 } from '../../../../unidentified/class_136';
import { SoundInstance } from '../../../../audio/SoundInstance';
import { SoundResourceState } from '../../../../audio/SoundResourceState';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { Priority } from '../../../../constants/Priority';
import { AudioChannelConstants } from '../../../../hal/audio/AudioChannelConstants';

// 783 obf: bootstrap.bic
export interface StreamingSoundResource {
    // 783 obf: bootstrap.bic._btr
    method_1396: () => number;

    // 783 obf: bootstrap.bic.getData
    getData: (arg0: number) => unknown;

    // 783 obf: bootstrap.bic._bts
    method_1416: () => undefined;

    // 783 obf: bootstrap.bic._btu
    method_1417: () => unknown;

    // 783 obf: bootstrap.bic._btw
    method_1397: () => boolean;

    // 783 obf: bootstrap.bic._bfk
    method_199: () => number;

    // 783 obf: bootstrap.bic._btx
    method_1418: () => number;

    // 783 obf: bootstrap.bic._bty
    method_740: () => void;
}

// 783 obf: bootstrap.bic.a
// 783 obf: bootstrap.bic
export const StreamingSoundResource = (
    arg0: { getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => { data: unknown } },
    arg1: class_136,
    arg2: number,
    arg3: WebAudioRenderer | undefined,
    arg4?: (arg0: StreamingSoundResource, arg1: undefined, arg2: number, arg3: boolean) => void
) => {
    let var1: number = SoundResourceState.field_1450;

    let var2: {
        // 783 obf: bootstrap.data
        data: unknown;
    };

    const var3 = 0;

    const var4: StreamingSoundResource = {
        // 783 obf: bootstrap.bic._btr
        method_1396(): number {
            return var1;
        },

        // 783 obf: bootstrap.bic.getData
        getData(arg0_2: number) {
            let var1 = arg0_2;
            if (var1 === 0) {
                var1 = arg2;
            }
            var2 = arg0.getFile(arg1, var1, 0, Js5FetchPriority.field_393, Priority.HIGH);
            if (var2 === null || var2 === undefined) {
                return var2;
            }
            return var2.data;
        },

        // 783 obf: bootstrap.bic._bts
        method_1416() {
            return undefined;
        },

        // 783 obf: bootstrap.bic._btu
        method_1417() {
            const var1 = (SoundInstance as ((arg0: typeof arg3) => SoundInstance) & typeof SoundInstance)(arg3);
            (var1.method_1348 as ((arg0: typeof var4) => void) & typeof var1.method_1348)(var4);
            return var1;
        },

        // 783 obf: bootstrap.bic._btw
        method_1397(): boolean {
            return true;
        },

        // 783 obf: bootstrap.bic._bfk
        method_199(): number {
            return AudioChannelConstants.field_1429;
        },

        // 783 obf: bootstrap.bic._btx
        method_1418(): number {
            return arg2;
        },

        // 783 obf: bootstrap.bic._bty
        method_740(): void {
            method_7564();
        }
    };
    const method_7564 = (): void => {
        if (var1 === SoundResourceState.field_1450) {
            method_7565();
            var1 = SoundResourceState.field_1451;
            if (arg4 !== undefined) {
                arg4(var4, var4.method_1416(), arg2, true);
            }
        }
    };

    const method_7565 = (): void => {};
    return var4;
};
