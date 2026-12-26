import type { WebAudioRenderer } from '../../../../hal/audio/WebAudioRenderer';
import type { class_65 } from '../../../../unidentified/class_65';
import { SoundInstance } from '../../../../audio/SoundInstance';
import { SoundResourceState } from '../../../../audio/SoundResourceState';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { Priority } from '../../../../constants/Priority';
import { AudioChannelConstants } from '../../../../hal/audio/AudioChannelConstants';

// 855 obf: bootstrap.lo
export interface StreamingSoundResource {
    // 855 obf: bootstrap.lo._btu
    method_1471: () => number;

    // 855 obf: bootstrap.lo.getData
    getData: (arg0: number) => unknown;

    // 855 obf: bootstrap.lo._btw
    method_1491: () => undefined;

    // 855 obf: bootstrap.lo._btx
    method_1492: () => unknown;

    // 855 obf: bootstrap.lo._btz
    method_1472: () => boolean;

    // 855 obf: bootstrap.lo._xs
    method_1145: () => number;

    // 855 obf: bootstrap.lo._bua
    method_1493: () => number;

    // 855 obf: bootstrap.lo._bub
    method_1407: () => void;
}

// 855 obf: bootstrap.lo.a
// 855 obf: bootstrap.lo
export const StreamingSoundResource = (
    arg0: { getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => { data: unknown } },
    arg1: class_65,
    arg2: number,
    arg3: WebAudioRenderer | undefined,
    arg4?: (arg0: StreamingSoundResource, arg1: undefined, arg2: number, arg3: boolean) => void
) => {
    let var1: number = SoundResourceState.field_1671;

    let var2: {
        // 855 obf: bootstrap.data
        data: unknown;
    };

    const var3 = 0;

    const var4: StreamingSoundResource = {
        // 855 obf: bootstrap.lo._btu
        method_1471(): number {
            return var1;
        },

        // 855 obf: bootstrap.lo.getData
        getData(arg0_2: number) {
            let var1 = arg0_2;
            if (var1 === 0) {
                var1 = arg2;
            }
            var2 = arg0.getFile(arg1, var1, 0, Js5FetchPriority.field_324, Priority.HIGH);
            if (var2 === null || var2 === undefined) {
                return var2;
            }
            return var2.data;
        },

        // 855 obf: bootstrap.lo._btw
        method_1491() {
            return undefined;
        },

        // 855 obf: bootstrap.lo._btx
        method_1492() {
            const var1 = (SoundInstance as ((arg0: typeof arg3) => SoundInstance) & typeof SoundInstance)(arg3);
            (var1.method_1423 as ((arg0: typeof var4) => void) & typeof var1.method_1423)(var4);
            return var1;
        },

        // 855 obf: bootstrap.lo._btz
        method_1472(): boolean {
            return true;
        },

        // 855 obf: bootstrap.lo._xs
        method_1145(): number {
            return AudioChannelConstants.field_1646;
        },

        // 855 obf: bootstrap.lo._bua
        method_1493(): number {
            return arg2;
        },

        // 855 obf: bootstrap.lo._bub
        method_1407(): void {
            method_7715();
        }
    };
    const method_7715 = (): void => {
        if (var1 === SoundResourceState.field_1671) {
            method_7716();
            var1 = SoundResourceState.field_1672;
            if (arg4 !== undefined) {
                arg4(var4, var4.method_1491(), arg2, true);
            }
        }
    };

    const method_7716 = (): void => {};
    return var4;
};
