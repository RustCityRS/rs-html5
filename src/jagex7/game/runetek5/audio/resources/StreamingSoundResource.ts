import type { WebAudioRenderer } from '../../../../hal/audio/WebAudioRenderer';
import type { class_86 } from '../../../../unidentified/class_86';
import { SoundInstance } from '../../../../audio/SoundInstance';
import { SoundResourceState } from '../../../../audio/SoundResourceState';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { Priority } from '../../../../constants/Priority';
import { AudioChannelConstants } from '../../../../hal/audio/AudioChannelConstants';

// 822 obf: bootstrap.bal
export interface StreamingSoundResource {
    // 822 obf: bootstrap.bal._bue
    method_1294: () => number;

    // 822 obf: bootstrap.bal.getData
    getData: (arg0: number) => unknown;

    // 822 obf: bootstrap.bal._bug
    method_1331: () => undefined;

    // 822 obf: bootstrap.bal._buh
    method_1332: () => unknown;

    // 822 obf: bootstrap.bal._bui
    method_1295: () => boolean;

    // 822 obf: bootstrap.bal._xr
    method_24: () => number;

    // 822 obf: bootstrap.bal._buj
    method_1333: () => number;

    // 822 obf: bootstrap.bal._bul
    method_1316: () => void;
}

// 822 obf: bootstrap.bal.a
// 822 obf: bootstrap.bal
export const StreamingSoundResource = (
    arg0: { getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => { data: unknown } },
    arg1: class_86,
    arg2: number,
    arg3: WebAudioRenderer | undefined,
    arg4?: (arg0: StreamingSoundResource, arg1: undefined, arg2: number, arg3: boolean) => void
) => {
    let var1: number = SoundResourceState.field_1098;

    let var2: {
        // 822 obf: bootstrap.data
        data: unknown;
    };

    const var3 = 0;

    const var4: StreamingSoundResource = {
        // 822 obf: bootstrap.bal._bue
        method_1294(): number {
            return var1;
        },

        // 822 obf: bootstrap.bal.getData
        getData(arg0_2: number) {
            let var1 = arg0_2;
            if (var1 === 0) {
                var1 = arg2;
            }
            var2 = arg0.getFile(arg1, var1, 0, Js5FetchPriority.field_191, Priority.HIGH);
            if (var2 === null || var2 === undefined) {
                return var2;
            }
            return var2.data;
        },

        // 822 obf: bootstrap.bal._bug
        method_1331() {
            return undefined;
        },

        // 822 obf: bootstrap.bal._buh
        method_1332() {
            const var1 = (SoundInstance as ((arg0: typeof arg3) => SoundInstance) & typeof SoundInstance)(arg3);
            (var1.method_1311 as ((arg0: typeof var4) => void) & typeof var1.method_1311)(var4);
            return var1;
        },

        // 822 obf: bootstrap.bal._bui
        method_1295(): boolean {
            return true;
        },

        // 822 obf: bootstrap.bal._xr
        method_24(): number {
            return AudioChannelConstants.field_1329;
        },

        // 822 obf: bootstrap.bal._buj
        method_1333(): number {
            return arg2;
        },

        // 822 obf: bootstrap.bal._bul
        method_1316(): void {
            method_7721();
        }
    };
    const method_7721 = (): void => {
        if (var1 === SoundResourceState.field_1098) {
            method_7722();
            var1 = SoundResourceState.field_1099;
            if (arg4 !== undefined) {
                arg4(var4, var4.method_1331(), arg2, true);
            }
        }
    };

    const method_7722 = (): void => {};
    return var4;
};
