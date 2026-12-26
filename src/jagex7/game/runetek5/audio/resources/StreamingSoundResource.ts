import type { WebAudioRenderer } from '../../../../hal/audio/WebAudioRenderer';
import type { Js5ArchiveSettings } from '../../../../js5/Js5ArchiveSettings';
import { SoundInstance } from '../../../../audio/SoundInstance';
import { SoundResourceState } from '../../../../audio/SoundResourceState';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { Priority } from '../../../../constants/Priority';
import { AudioChannelConstants } from '../../../../hal/audio/AudioChannelConstants';

// 858 obf: bootstrap.ue
export interface StreamingSoundResource {
    // 858 obf: bootstrap.ue._bux
    method_921: () => number;

    // 858 obf: bootstrap.ue.getData
    getData: (arg0: number) => unknown;

    // 858 obf: bootstrap.ue._buy
    method_941: () => undefined;

    // 858 obf: bootstrap.ue._bva
    method_942: () => unknown;

    // 858 obf: bootstrap.ue._bvb
    method_922: () => boolean;

    // 858 obf: bootstrap.ue._xu
    method_33: () => number;

    // 858 obf: bootstrap.ue._bvd
    method_943: () => number;

    // 858 obf: bootstrap.ue._bvf
    updateData: () => void;
}

// 858 obf: bootstrap.ue.a
// 858 obf: bootstrap.ue
export const StreamingSoundResource = (
    arg0: { getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => { data: unknown } },
    arg1: Js5ArchiveSettings,
    arg2: number,
    arg3: WebAudioRenderer | undefined,
    arg4?: (arg0: StreamingSoundResource, arg1: undefined, arg2: number, arg3: boolean) => void
) => {
    let var1: number = SoundResourceState.field_936;

    let var2: {
        // 858 obf: bootstrap.data
        data: unknown;
    };

    const var3 = 0;

    const var4: StreamingSoundResource = {
        // 858 obf: bootstrap.ue._bux
        method_921(): number {
            return var1;
        },

        // 858 obf: bootstrap.ue.getData
        getData(arg0_2: number) {
            let var1 = arg0_2;
            if (var1 === 0) {
                var1 = arg2;
            }
            var2 = arg0.getFile(arg1, var1, 0, Js5FetchPriority.SHARED, Priority.HIGH);
            if (var2 === null || var2 === undefined) {
                return var2;
            }
            return var2.data;
        },

        // 858 obf: bootstrap.ue._buy
        method_941() {
            return undefined;
        },

        // 858 obf: bootstrap.ue._bva
        method_942() {
            const var1 = (SoundInstance as ((arg0: typeof arg3) => SoundInstance) & typeof SoundInstance)(arg3);
            (var1.method_742 as ((arg0: typeof var4) => void) & typeof var1.method_742)(var4);
            return var1;
        },

        // 858 obf: bootstrap.ue._bvb
        method_922(): boolean {
            return true;
        },

        // 858 obf: bootstrap.ue._xu
        method_33(): number {
            return AudioChannelConstants.SAMPLE;
        },

        // 858 obf: bootstrap.ue._bvd
        method_943(): number {
            return arg2;
        },

        // 858 obf: bootstrap.ue._bvf
        updateData(): void {
            method_6454();
        }
    };
    const method_6454 = (): void => {
        if (var1 === SoundResourceState.field_936) {
            method_6455();
            var1 = SoundResourceState.field_937;
            if (arg4 !== undefined) {
                arg4(var4, var4.method_941(), arg2, true);
            }
        }
    };

    const method_6455 = (): void => {};
    return var4;
};
