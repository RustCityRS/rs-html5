import type { WebAudioRenderer } from '../../../../hal/audio/WebAudioRenderer';
import type { class_25 } from '../../../../unidentified/class_25';
import { SoundInstance } from '../../../../audio/SoundInstance';
import { SoundResourceState } from '../../../../audio/SoundResourceState';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { Priority } from '../../../../constants/Priority';
import { AudioChannelConstants } from '../../../../hal/audio/AudioChannelConstants';

// 789 obf: bootstrap.bgu
export interface StreamingSoundResource {
    // 789 obf: bootstrap.bgu._bua
    method_1206: () => number;

    // 789 obf: bootstrap.bgu.getData
    getData: (arg0: number) => unknown;

    // 789 obf: bootstrap.bgu._bub
    method_1243: () => undefined;

    // 789 obf: bootstrap.bgu._bud
    method_1244: () => unknown;

    // 789 obf: bootstrap.bgu._buf
    method_1207: () => boolean;

    // 789 obf: bootstrap.bgu._bfh
    method_1072: () => number;

    // 789 obf: bootstrap.bgu._bug
    method_1245: () => number;

    // 789 obf: bootstrap.bgu._buh
    method_1086: () => void;
}

// 789 obf: bootstrap.bgu.a
// 789 obf: bootstrap.bgu
export const StreamingSoundResource = (
    arg0: { getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => { data: unknown } },
    arg1: class_25,
    arg2: number,
    arg3: WebAudioRenderer | undefined,
    arg4?: (arg0: StreamingSoundResource, arg1: undefined, arg2: number, arg3: boolean) => void
) => {
    let var1: number = SoundResourceState.field_1160;

    let var2: {
        // 789 obf: bootstrap.data
        data: unknown;
    };

    const var3 = 0;

    const var4: StreamingSoundResource = {
        // 789 obf: bootstrap.bgu._bua
        method_1206(): number {
            return var1;
        },

        // 789 obf: bootstrap.bgu.getData
        getData(arg0_2: number) {
            let var1 = arg0_2;
            if (var1 === 0) {
                var1 = arg2;
            }
            var2 = arg0.getFile(arg1, var1, 0, Js5FetchPriority.field_210, Priority.HIGH);
            if (var2 === null || var2 === undefined) {
                return var2;
            }
            return var2.data;
        },

        // 789 obf: bootstrap.bgu._bub
        method_1243() {
            return undefined;
        },

        // 789 obf: bootstrap.bgu._bud
        method_1244() {
            const var1 = (SoundInstance as ((arg0: typeof arg3) => SoundInstance) & typeof SoundInstance)(arg3);
            (var1.method_1224 as ((arg0: typeof var4) => void) & typeof var1.method_1224)(var4);
            return var1;
        },

        // 789 obf: bootstrap.bgu._buf
        method_1207(): boolean {
            return true;
        },

        // 789 obf: bootstrap.bgu._bfh
        method_1072(): number {
            return AudioChannelConstants.field_1155;
        },

        // 789 obf: bootstrap.bgu._bug
        method_1245(): number {
            return arg2;
        },

        // 789 obf: bootstrap.bgu._buh
        method_1086(): void {
            method_7658();
        }
    };
    const method_7658 = (): void => {
        if (var1 === SoundResourceState.field_1160) {
            method_7659();
            var1 = SoundResourceState.field_1161;
            if (arg4 !== undefined) {
                arg4(var4, var4.method_1243(), arg2, true);
            }
        }
    };

    const method_7659 = (): void => {};
    return var4;
};
