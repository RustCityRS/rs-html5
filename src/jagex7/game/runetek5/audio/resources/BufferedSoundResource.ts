import type { WebAudioRenderer } from '../../../../hal/audio/WebAudioRenderer';
import type { class_25 } from '../../../../unidentified/class_25';
import { SoundInstance } from '../../../../audio/SoundInstance';
import { SoundResourceState } from '../../../../audio/SoundResourceState';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { Priority } from '../../../../constants/Priority';
import { AudioChannelConstants } from '../../../../hal/audio/AudioChannelConstants';

// 789 obf: bootstrap.boy
export interface BufferedSoundResource {
    // 789 obf: bootstrap.boy._bua
    method_1206: () => number;

    // 789 obf: bootstrap.boy.getData
    getData: () => ArrayBuffer | undefined;

    // 789 obf: bootstrap.boy._bub
    method_1243: () => number | undefined;

    // 789 obf: bootstrap.boy._bud
    method_1244: () => { method_1224: (arg0: unknown) => void };

    // 789 obf: bootstrap.boy._buf
    method_1207: () => boolean;

    // 789 obf: bootstrap.boy._bfh
    method_1072: () => number;

    // 789 obf: bootstrap.boy._bug
    method_1245: () => unknown;

    // 789 obf: bootstrap.boy._buh
    method_1086: () => void;

    // 789 obf: bootstrap.boy._voq
    method_1246: (
        arg0: number,
        arg1: {
            // 789 obf: bootstrap.length
            length: number;
            // 789 obf: bootstrap.sampleRate
            sampleRate: number;
            // 789 obf: bootstrap.numberOfChannels
            numberOfChannels: number;
        }
    ) => void;

    // 789 obf: bootstrap.boy._vos
    method_1247: (arg0: number) => { length: number; sampleRate: number; numberOfChannels: number } | undefined;

    // 789 obf: bootstrap.boy._vou
    method_1248: () => number;

    // 789 obf: bootstrap.boy._vov
    method_1249: (arg0: number) => number | undefined;
}

// 789 obf: bootstrap.boy.a
// 789 obf: bootstrap.boy
export const BufferedSoundResource = (
    arg0: { getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: number) => { data: ArrayBuffer } },
    arg1: class_25,
    arg2: number,
    arg3: WebAudioRenderer | undefined,
    arg4?: (arg0: BufferedSoundResource, arg1: number | undefined, arg2: unknown, arg3: boolean) => void
) => {
    let method_7589: () => void;
    let method_7590: () => void;

    const var3: { length: number; sampleRate: number; numberOfChannels: number }[] = [];
    let var4: number = SoundResourceState.field_1160;

    let var5: {
        // 789 obf: bootstrap.data
        data: ArrayBuffer;
    };
    const var6 = {
        // 789 obf: bootstrap.boy._bua
        method_1206(): number {
            return var4;
        },

        // 789 obf: bootstrap.boy.getData
        getData() {
            if (var5 !== null && var5 !== undefined) {
                return var5.data;
            } else {
                return undefined;
            }
        }
    } as BufferedSoundResource;
    const method_7587 = () => {
        if (var5 !== null && var5 !== undefined && var5.data !== undefined && var5.data !== null) {
            return var5.data.byteLength;
        } else {
            return undefined;
        }
    };
    var6.method_1243 = method_7587;
    const method_7588 = () => {
        const var1 = (SoundInstance as ((arg0: typeof arg3) => SoundInstance) & typeof SoundInstance)(arg3);
        var1.method_1224(var6);
        return var1;
    };
    (var6.method_1244 as (() => { method_1224: (arg0: unknown) => void }) | typeof method_7588) = method_7588;

    // 789 obf: bootstrap.boy._buf
    var6.method_1207 = (): boolean => {
        return false;
    };

    // 789 obf: bootstrap.boy._bfh
    var6.method_1072 = (): number => {
        return AudioChannelConstants.field_1155;
    };

    // 789 obf: bootstrap.boy._bug
    var6.method_1245 = () => {
        return arg2;
    };

    // 789 obf: bootstrap.boy._buh
    var6.method_1086 = (): void => {
        method_7589();
    };
    method_7589 = () => {
        if (var4 === SoundResourceState.field_1160) {
            var5 = arg0.getFile(arg1, arg2, 0, Js5FetchPriority.COPY, Priority.LOW);
            if (var5 === undefined) {
                var4 = SoundResourceState.field_1159;
                return;
            }
            if (var5 !== null) {
                method_7590();
                var4 = SoundResourceState.field_1161;
                if (arg4 !== undefined) {
                    arg4(var6, method_7587(), arg2, false);
                }
            }
        }
    };

    // 789 obf: bootstrap.boy._voq
    var6.method_1246 = (
        arg0: number,
        arg1: {
            // 789 obf: bootstrap.length
            length: number;
            // 789 obf: bootstrap.sampleRate
            sampleRate: number;
            // 789 obf: bootstrap.numberOfChannels
            numberOfChannels: number;
        }
    ): void => {
        if (var3.length <= arg0 || var3[arg0] === null) {
            var3.push(arg1);
        }
    };

    // 789 obf: bootstrap.boy._vos
    var6.method_1247 = (arg0: number) => {
        if (var3.length > arg0) {
            return var3[arg0];
        }
        return undefined;
    };

    // 789 obf: bootstrap.boy._vou
    var6.method_1248 = (): number => {
        let var1 = 0;
        for (let var2 = 0; var2 < var3.length; var2++) {
            var1 += var3[var2].length * var3[var2].sampleRate * var3[var2].numberOfChannels * 2;
        }
        return var1;
    };

    // 789 obf: bootstrap.boy._vov
    var6.method_1249 = (arg0: number) => {
        if (var3.length <= arg0) {
            return undefined;
        }
        return var3[arg0].length * var3[arg0].sampleRate * var3[arg0].numberOfChannels * 2;
    };
    method_7590 = (): void => {};
    return var6;
};
