import type { WebAudioRenderer } from '../../../../hal/audio/WebAudioRenderer';
import type { class_139 } from '../../../../unidentified/class_139';
import { SoundInstance } from '../../../../audio/SoundInstance';
import { SoundResourceState } from '../../../../audio/SoundResourceState';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { Priority } from '../../../../constants/Priority';
import { AudioChannelConstants } from '../../../../hal/audio/AudioChannelConstants';

// 780 obf: bootstrap.biv
export interface StreamingSoundResource {
    // 780 obf: bootstrap.biv._btw
    method_1183: () => number;

    // 780 obf: bootstrap.biv.getData
    getData: (arg0: number) => unknown;

    // 780 obf: bootstrap.biv._bty
    method_1198: () => undefined;

    // 780 obf: bootstrap.biv._btz
    method_1199: () => unknown;

    // 780 obf: bootstrap.biv._bub
    method_1184: () => boolean;

    // 780 obf: bootstrap.biv._bfv
    method_1099: () => number;

    // 780 obf: bootstrap.biv._buc
    method_1200: () => number;

    // 780 obf: bootstrap.biv._bue
    method_1124: () => void;
}

// 780 obf: bootstrap.biv.a
// 780 obf: bootstrap.biv
export const StreamingSoundResource = (
    arg0: { getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => { data: unknown } },
    arg1: class_139,
    arg2: number,
    arg3: WebAudioRenderer | undefined,
    arg4?: (arg0: StreamingSoundResource, arg1: undefined, arg2: number, arg3: boolean) => void
) => {
    let var1: number = SoundResourceState.field_1169;

    let var2: {
        // 780 obf: bootstrap.data
        data: unknown;
    };

    const var3 = 0;

    const var4: StreamingSoundResource = {
        // 780 obf: bootstrap.biv._btw
        method_1183(): number {
            return var1;
        },

        // 780 obf: bootstrap.biv.getData
        getData(arg0_2: number) {
            let var1 = arg0_2;
            if (var1 === 0) {
                var1 = arg2;
            }
            var2 = arg0.getFile(arg1, var1, 0, Js5FetchPriority.field_574, Priority.HIGH);
            if (var2 === null || var2 === undefined) {
                return var2;
            }
            return var2.data;
        },

        // 780 obf: bootstrap.biv._bty
        method_1198() {
            return undefined;
        },

        // 780 obf: bootstrap.biv._btz
        method_1199() {
            const var1 = (SoundInstance as ((arg0: typeof arg3) => SoundInstance) & typeof SoundInstance)(arg3);
            (var1.method_1137 as ((arg0: typeof var4) => void) & typeof var1.method_1137)(var4);
            return var1;
        },

        // 780 obf: bootstrap.biv._bub
        method_1184(): boolean {
            return true;
        },

        // 780 obf: bootstrap.biv._bfv
        method_1099(): number {
            return AudioChannelConstants.field_1190;
        },

        // 780 obf: bootstrap.biv._buc
        method_1200(): number {
            return arg2;
        },

        // 780 obf: bootstrap.biv._bue
        method_1124(): void {
            method_7526();
        }
    };
    const method_7526 = (): void => {
        if (var1 === SoundResourceState.field_1169) {
            method_7527();
            var1 = SoundResourceState.field_1170;
            if (arg4 !== undefined) {
                arg4(var4, var4.method_1198(), arg2, true);
            }
        }
    };

    const method_7527 = (): void => {};
    return var4;
};
