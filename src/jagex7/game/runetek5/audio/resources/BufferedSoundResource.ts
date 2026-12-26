import type { WebAudioRenderer } from '../../../../hal/audio/WebAudioRenderer';
import type { class_45 } from '../../../../unidentified/class_45';
import { SoundInstance } from '../../../../audio/SoundInstance';
import { SoundResourceState } from '../../../../audio/SoundResourceState';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { Priority } from '../../../../constants/Priority';
import { AudioChannelConstants } from '../../../../hal/audio/AudioChannelConstants';

// 854 obf: bootstrap.bzg
export interface BufferedSoundResource {
    // 854 obf: bootstrap.bzg._buk
    method_1025: () => number;

    // 854 obf: bootstrap.bzg.getData
    getData: () => ArrayBuffer | undefined;

    // 854 obf: bootstrap.bzg._bul
    method_1062: () => number | undefined;

    // 854 obf: bootstrap.bzg._bum
    method_1063: () => { method_1042: (arg0: unknown) => void };

    // 854 obf: bootstrap.bzg._buo
    method_1026: () => boolean;

    // 854 obf: bootstrap.bzg._ye
    method_353: () => number;

    // 854 obf: bootstrap.bzg._bup
    method_1064: () => unknown;

    // 854 obf: bootstrap.bzg._bur
    method_1047: () => void;

    // 854 obf: bootstrap.bzg._wrw
    method_1065: (
        arg0: number,
        arg1: {
            // 854 obf: bootstrap.length
            length: number;
            // 854 obf: bootstrap.sampleRate
            sampleRate: number;
            // 854 obf: bootstrap.numberOfChannels
            numberOfChannels: number;
        }
    ) => void;

    // 854 obf: bootstrap.bzg._wrx
    method_1066: (arg0: number) => { length: number; sampleRate: number; numberOfChannels: number } | undefined;

    // 854 obf: bootstrap.bzg._wry
    method_1067: () => number;

    // 854 obf: bootstrap.bzg._wrz
    method_1068: (arg0: number) => number | undefined;
}

// 854 obf: bootstrap.bzg.a
// 854 obf: bootstrap.bzg
export const BufferedSoundResource = (
    arg0: { getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: number) => { data: ArrayBuffer } },
    arg1: class_45,
    arg2: number,
    arg3: WebAudioRenderer | undefined,
    arg4?: (arg0: BufferedSoundResource, arg1: number | undefined, arg2: unknown, arg3: boolean) => void
) => {
    let method_7668: () => void;
    let method_7669: () => void;

    const var3: { length: number; sampleRate: number; numberOfChannels: number }[] = [];
    let var4: number = SoundResourceState.field_1111;

    let var5: {
        // 854 obf: bootstrap.data
        data: ArrayBuffer;
    };
    const var6 = {
        // 854 obf: bootstrap.bzg._buk
        method_1025(): number {
            return var4;
        },

        // 854 obf: bootstrap.bzg.getData
        getData() {
            if (var5 !== null && var5 !== undefined) {
                return var5.data;
            } else {
                return undefined;
            }
        }
    } as BufferedSoundResource;
    const method_7666 = () => {
        if (var5 !== null && var5 !== undefined && var5.data !== undefined && var5.data !== null) {
            return var5.data.byteLength;
        } else {
            return undefined;
        }
    };
    var6.method_1062 = method_7666;
    const method_7667 = () => {
        const var1 = (SoundInstance as ((arg0: typeof arg3) => SoundInstance) & typeof SoundInstance)(arg3);
        var1.method_1042(var6);
        return var1;
    };
    (var6.method_1063 as (() => { method_1042: (arg0: unknown) => void }) | typeof method_7667) = method_7667;

    // 854 obf: bootstrap.bzg._buo
    var6.method_1026 = (): boolean => {
        return false;
    };

    // 854 obf: bootstrap.bzg._ye
    var6.method_353 = (): number => {
        return AudioChannelConstants.field_1107;
    };

    // 854 obf: bootstrap.bzg._bup
    var6.method_1064 = () => {
        return arg2;
    };

    // 854 obf: bootstrap.bzg._bur
    var6.method_1047 = (): void => {
        method_7668();
    };
    method_7668 = () => {
        if (var4 === SoundResourceState.field_1111) {
            var5 = arg0.getFile(arg1, arg2, 0, Js5FetchPriority.COPY, Priority.LOW);
            if (var5 === undefined) {
                var4 = SoundResourceState.field_936;
                return;
            }
            if (var5 !== null) {
                method_7669();
                var4 = SoundResourceState.field_1112;
                if (arg4 !== undefined) {
                    arg4(var6, method_7666(), arg2, false);
                }
            }
        }
    };

    // 854 obf: bootstrap.bzg._wrw
    var6.method_1065 = (
        arg0: number,
        arg1: {
            // 854 obf: bootstrap.length
            length: number;
            // 854 obf: bootstrap.sampleRate
            sampleRate: number;
            // 854 obf: bootstrap.numberOfChannels
            numberOfChannels: number;
        }
    ): void => {
        if (var3.length <= arg0 || var3[arg0] === null) {
            var3.push(arg1);
        }
    };

    // 854 obf: bootstrap.bzg._wrx
    var6.method_1066 = (arg0: number) => {
        if (var3.length > arg0) {
            return var3[arg0];
        }
        return undefined;
    };

    // 854 obf: bootstrap.bzg._wry
    var6.method_1067 = (): number => {
        let var1 = 0;
        for (let var2 = 0; var2 < var3.length; var2++) {
            var1 += var3[var2].length * var3[var2].sampleRate * var3[var2].numberOfChannels * 2;
        }
        return var1;
    };

    // 854 obf: bootstrap.bzg._wrz
    var6.method_1068 = (arg0: number) => {
        if (var3.length <= arg0) {
            return undefined;
        }
        return var3[arg0].length * var3[arg0].sampleRate * var3[arg0].numberOfChannels * 2;
    };
    method_7669 = (): void => {};
    return var6;
};
