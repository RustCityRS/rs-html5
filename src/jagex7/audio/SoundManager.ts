import type { AudioChannelSettings } from '../hal/audio/AudioChannelSettings';
import type { Js5ArchiveSettings } from '../js5/Js5ArchiveSettings';
import type { Js5ResourceProvider } from '../js5/Js5ResourceProvider';
import { BufferedSoundResource } from '../game/runetek5/audio/resources/BufferedSoundResource';
import { StreamingSoundResource } from '../game/runetek5/audio/resources/StreamingSoundResource';
import { WebAudioRenderer } from '../hal/audio/WebAudioRenderer';

// 858 obf: bootstrap.cn.a
let field_3587: WebAudioRenderer | undefined = undefined;

// 858 obf: bootstrap.cn.b
// 858 obf: bootstrap.cn
export class SoundManager {
    private constructor() {}

    // 858 obf: bootstrap.cn._ehh
    static method_1054(): WebAudioRenderer | undefined {
        return field_3587;
    }

    // 858 obf: bootstrap.cn._ehi
    static method_1055(arg0: AudioChannelSettings): boolean {
        field_3587 = WebAudioRenderer({
            field_812: arg0
        });
        return field_3587.method_779();
    }

    // 858 obf: bootstrap.cn._ehl
    static method_787(): void {
        if (field_3587 !== undefined) {
            field_3587.method_787();
        }
    }

    // 858 obf: bootstrap.cn._ehm
    static method_789(arg0: unknown, arg1: unknown): void {
        if (field_3587 !== undefined) {
            (field_3587.method_789 as ((arg0_2: typeof arg0, arg1_2: typeof arg1) => void) & typeof field_3587.method_789)(arg0, arg1);
        }
    }

    // 858 obf: bootstrap.cn._ehn
    static closeAudio(): void {
        field_3587?.closeAudio();
        field_3587 = undefined;
    }

    // 858 obf: bootstrap.cn._ehp
    static addBuss(arg0: number, arg1: number | undefined, arg2: number, arg3?: unknown): void {
        (
            field_3587!.method_780() as ReturnType<NonNullable<NonNullable<typeof field_3587>['method_780']>> &
                ((
                    | { addBuss: (arg0: unknown, arg1: unknown, arg2: number, arg3: unknown) => void }
                    | { method_729: (arg0: unknown) => unknown }
                ) & { addBuss: (arg0: unknown, arg1: unknown, arg2: number, arg3: unknown) => void })
        ).addBuss(arg0, arg1, arg2, arg3);
    }

    // 858 obf: bootstrap.cn._ehq
    static method_729(arg0: unknown): unknown {
        return (
            field_3587!.method_780() as ReturnType<NonNullable<NonNullable<typeof field_3587>['method_780']>> &
                ((
                    | { addBuss: (arg0: unknown, arg1: unknown, arg2: number, arg3: unknown) => void }
                    | { method_729: (arg0: unknown) => unknown }
                ) & { method_729: (arg0: unknown) => unknown })
        ).method_729(arg0);
    }

    // 858 obf: bootstrap.cn._ehs
    static method_1056(arg0?: unknown): void {}

    // 858 obf: bootstrap.cn._eht
    static method_1057(arg0?: unknown): void {}

    // 858 obf: bootstrap.cn._ehv
    static method_1058(arg0: typeof Js5ResourceProvider, arg1: Js5ArchiveSettings, arg2: number, arg3: unknown, arg4: boolean): unknown {
        if (arg4) {
            return (
                StreamingSoundResource as ((
                    arg0_2: typeof arg0,
                    arg1_2: typeof arg1,
                    arg2_2: typeof arg2,
                    arg3_2: typeof field_3587,
                    arg4: typeof arg3
                ) => StreamingSoundResource) &
                    typeof StreamingSoundResource
            )(arg0, arg1, arg2, field_3587, arg3);
        }
        return (
            BufferedSoundResource as ((
                arg0_2: typeof arg0,
                arg1_2: typeof arg1,
                arg2_2: typeof arg2,
                arg3_2: typeof field_3587,
                arg4: typeof arg3
            ) => BufferedSoundResource) &
                typeof BufferedSoundResource
        )(arg0, arg1, arg2, field_3587, arg3);
    }

    // 858 obf: bootstrap.cn._ehx
    static toRotationMat4(): unknown {
        return field_3587!.toRotationMat4();
    }

    // 858 obf: bootstrap.cn._ehy
    static method_1059(arg0: unknown, arg1: number): boolean {
        if (field_3587 === undefined) {
            return false;
        }
        if (arg0 == arg1) {
            return true;
        }
        const var1 = (
            field_3587.method_780() as ReturnType<typeof field_3587.method_780> &
                ((
                    | { addBuss: (arg0: unknown, arg1: unknown, arg2: number, arg3: unknown) => void }
                    | { method_729: (arg0: unknown) => unknown }
                ) & { method_729: (arg0: unknown) => unknown })
        ).method_729(arg0);
        const var2 = (
            field_3587.method_780() as ReturnType<typeof field_3587.method_780> &
                ((
                    | { addBuss: (arg0: unknown, arg1: unknown, arg2: number, arg3: unknown) => void }
                    | { method_729: (arg0: unknown) => unknown }
                ) & { method_729: (arg0: unknown) => unknown })
        ).method_729(arg1);
        let var3 = var1;
        while (var3 != null) {
            var3 = (var3 as typeof var3 & { method_723: () => unknown }).method_723();
            if (var3 == var2) {
                return true;
            }
            if (var3 == var1) {
                return false;
            }
        }
        var3 = var2;
        while (var3 != null) {
            var3 = (var3 as typeof var3 & { method_723: () => unknown }).method_723();
            if (var3 == var1) {
                return true;
            }
            if (var3 == var2) {
                return false;
            }
        }
        return false;
    }
}
