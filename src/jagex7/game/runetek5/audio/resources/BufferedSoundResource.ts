import type { WebAudioRenderer } from '../../../../hal/audio/WebAudioRenderer';
import type { class_86 } from '../../../../unidentified/class_86';
import { SoundInstance } from '../../../../audio/SoundInstance';
import { SoundResourceState } from '../../../../audio/SoundResourceState';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { Priority } from '../../../../constants/Priority';
import { AudioChannelConstants } from '../../../../hal/audio/AudioChannelConstants';

// 822 obf: bootstrap.bmu
export interface BufferedSoundResource {
    // 822 obf: bootstrap.bmu._bue
    method_1294: () => number;

    // 822 obf: bootstrap.bmu.getData
    getData: () => ArrayBuffer | undefined;

    // 822 obf: bootstrap.bmu._bug
    method_1331: () => number | undefined;

    // 822 obf: bootstrap.bmu._buh
    method_1332: () => { method_1311: (arg0: unknown) => void };

    // 822 obf: bootstrap.bmu._bui
    method_1295: () => boolean;

    // 822 obf: bootstrap.bmu._xr
    method_24: () => number;

    // 822 obf: bootstrap.bmu._buj
    method_1333: () => unknown;

    // 822 obf: bootstrap.bmu._bul
    method_1316: () => void;

    // 822 obf: bootstrap.bmu._wei
    method_1381: (
        arg0: number,
        arg1: {
            // 822 obf: bootstrap.length
            length: number;
            // 822 obf: bootstrap.sampleRate
            sampleRate: number;
            // 822 obf: bootstrap.numberOfChannels
            numberOfChannels: number;
        }
    ) => void;

    // 822 obf: bootstrap.bmu._wek
    method_1380: (arg0: number) => { length: number; sampleRate: number; numberOfChannels: number } | undefined;

    // 822 obf: bootstrap.bmu._wel
    method_1392: () => number;

    // 822 obf: bootstrap.bmu._wen
    method_1393: (arg0: number) => number | undefined;
}

// 822 obf: bootstrap.bmu.a
// 822 obf: bootstrap.bmu
export const BufferedSoundResource = (
    arg0: { getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: number) => { data: ArrayBuffer } },
    arg1: class_86,
    arg2: number,
    arg3: WebAudioRenderer | undefined,
    arg4?: (arg0: BufferedSoundResource, arg1: number | undefined, arg2: unknown, arg3: boolean) => void
) => {
    let method_7794: () => void;
    let method_7795: () => void;

    const var3: { length: number; sampleRate: number; numberOfChannels: number }[] = [];
    let var4: number = SoundResourceState.field_1098;

    let var5: {
        // 822 obf: bootstrap.data
        data: ArrayBuffer;
    };
    const var6 = {
        // 822 obf: bootstrap.bmu._bue
        method_1294(): number {
            return var4;
        },

        // 822 obf: bootstrap.bmu.getData
        getData() {
            if (var5 !== null && var5 !== undefined) {
                return var5.data;
            } else {
                return undefined;
            }
        }
    } as BufferedSoundResource;
    const method_7792 = () => {
        if (var5 !== null && var5 !== undefined && var5.data !== undefined && var5.data !== null) {
            return var5.data.byteLength;
        } else {
            return undefined;
        }
    };
    var6.method_1331 = method_7792;
    const method_7793 = () => {
        const var1 = (SoundInstance as ((arg0: typeof arg3) => SoundInstance) & typeof SoundInstance)(arg3);
        var1.method_1311(var6);
        return var1;
    };
    (var6.method_1332 as (() => { method_1311: (arg0: unknown) => void }) | typeof method_7793) = method_7793;

    // 822 obf: bootstrap.bmu._bui
    var6.method_1295 = (): boolean => {
        return false;
    };

    // 822 obf: bootstrap.bmu._xr
    var6.method_24 = (): number => {
        return AudioChannelConstants.field_1329;
    };

    // 822 obf: bootstrap.bmu._buj
    var6.method_1333 = () => {
        return arg2;
    };

    // 822 obf: bootstrap.bmu._bul
    var6.method_1316 = (): void => {
        method_7794();
    };
    method_7794 = () => {
        if (var4 === SoundResourceState.field_1098) {
            var5 = arg0.getFile(arg1, arg2, 0, Js5FetchPriority.COPY, Priority.LOW);
            if (var5 === undefined) {
                var4 = SoundResourceState.field_1054;
                return;
            }
            if (var5 !== null) {
                method_7795();
                var4 = SoundResourceState.field_1099;
                if (arg4 !== undefined) {
                    arg4(var6, method_7792(), arg2, false);
                }
            }
        }
    };

    // 822 obf: bootstrap.bmu._wei
    var6.method_1381 = (
        arg0: number,
        arg1: {
            // 822 obf: bootstrap.length
            length: number;
            // 822 obf: bootstrap.sampleRate
            sampleRate: number;
            // 822 obf: bootstrap.numberOfChannels
            numberOfChannels: number;
        }
    ): void => {
        if (var3.length <= arg0 || var3[arg0] === null) {
            var3.push(arg1);
        }
    };

    // 822 obf: bootstrap.bmu._wek
    var6.method_1380 = (arg0: number) => {
        if (var3.length > arg0) {
            return var3[arg0];
        }
        return undefined;
    };

    // 822 obf: bootstrap.bmu._wel
    var6.method_1392 = (): number => {
        let var1 = 0;
        for (let var2 = 0; var2 < var3.length; var2++) {
            var1 += var3[var2].length * var3[var2].sampleRate * var3[var2].numberOfChannels * 2;
        }
        return var1;
    };

    // 822 obf: bootstrap.bmu._wen
    var6.method_1393 = (arg0: number) => {
        if (var3.length <= arg0) {
            return undefined;
        }
        return var3[arg0].length * var3[arg0].sampleRate * var3[arg0].numberOfChannels * 2;
    };
    method_7795 = (): void => {};
    return var6;
};
