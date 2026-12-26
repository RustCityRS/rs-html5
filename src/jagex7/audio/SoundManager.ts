import { BufferedSoundResource } from '../game/runetek5/audio/resources/BufferedSoundResource';
import { StreamingSoundResource } from '../game/runetek5/audio/resources/StreamingSoundResource';
import { WebAudioRenderer } from '../hal/audio/WebAudioRenderer';

// 855 obf: bootstrap.eq.a
let field_5284: WebAudioRenderer | undefined = undefined;

// 855 obf: bootstrap.eq.b
// 855 obf: bootstrap.eq
export class SoundManager {
    private constructor() {}

    // 855 obf: bootstrap.eq._egt
    static method_1496(): WebAudioRenderer | undefined {
        return field_5284;
    }

    // 855 obf: bootstrap.eq._egu
    static method_1497(arg0: unknown): boolean {
        field_5284 = (WebAudioRenderer as ((arg0: { field_1664: unknown }) => WebAudioRenderer) & typeof WebAudioRenderer)({
            field_1664: arg0
        });
        return field_5284.method_1460();
    }

    // 855 obf: bootstrap.eq._egx
    static method_1468(): void {
        if (field_5284 !== undefined) {
            field_5284.method_1468();
        }
    }

    // 855 obf: bootstrap.eq._egy
    static method_1470(arg0: unknown, arg1: unknown): void {
        if (field_5284 !== undefined) {
            (field_5284.method_1470 as ((arg0_2: typeof arg0, arg1_2: typeof arg1) => void) & typeof field_5284.method_1470)(arg0, arg1);
        }
    }

    // 855 obf: bootstrap.eq._egz
    static closeAudio(): void {
        field_5284?.closeAudio();
        field_5284 = undefined;
    }

    // 855 obf: bootstrap.eq._eha
    static addBuss(arg0: unknown, arg1: unknown, arg2: number, arg3?: unknown): void {
        (
            field_5284!.method_1461() as ReturnType<NonNullable<NonNullable<typeof field_5284>['method_1461']>> &
                ((
                    | { addBuss: (arg0: unknown, arg1: unknown, arg2: number, arg3: unknown) => void }
                    | { method_1410: (arg0: unknown) => unknown }
                ) & { addBuss: (arg0: unknown, arg1: unknown, arg2: number, arg3: unknown) => void })
        ).addBuss(arg0, arg1, arg2, arg3);
    }

    // 855 obf: bootstrap.eq._ehb
    static method_1410(arg0: unknown): unknown {
        return (
            field_5284!.method_1461() as ReturnType<NonNullable<NonNullable<typeof field_5284>['method_1461']>> &
                ((
                    | { addBuss: (arg0: unknown, arg1: unknown, arg2: number, arg3: unknown) => void }
                    | { method_1410: (arg0: unknown) => unknown }
                ) & { method_1410: (arg0: unknown) => unknown })
        ).method_1410(arg0);
    }

    // 855 obf: bootstrap.eq._ehc
    static method_1498(arg0?: unknown): void {}

    // 855 obf: bootstrap.eq._ehe
    static method_1499(arg0?: unknown): void {}

    // 855 obf: bootstrap.eq._ehg
    static method_1500(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown): unknown {
        if (arg4) {
            return (
                StreamingSoundResource as ((
                    arg0_2: typeof arg0,
                    arg1_2: typeof arg1,
                    arg2_2: typeof arg2,
                    arg3_2: typeof field_5284,
                    arg4: typeof arg3
                ) => StreamingSoundResource) &
                    typeof StreamingSoundResource
            )(arg0, arg1, arg2, field_5284, arg3);
        }
        return (
            BufferedSoundResource as ((
                arg0_2: typeof arg0,
                arg1_2: typeof arg1,
                arg2_2: typeof arg2,
                arg3_2: typeof field_5284,
                arg4: typeof arg3
            ) => BufferedSoundResource) &
                typeof BufferedSoundResource
        )(arg0, arg1, arg2, field_5284, arg3);
    }

    // 855 obf: bootstrap.eq._ehh
    static toRotationMat4(): unknown {
        return field_5284!.toRotationMat4();
    }

    // 855 obf: bootstrap.eq._ehj
    static method_1501(arg0: unknown, arg1: unknown): boolean {
        if (field_5284 === undefined) {
            return false;
        }
        if (arg0 == arg1) {
            return true;
        }
        const var1 = (
            field_5284.method_1461() as ReturnType<typeof field_5284.method_1461> &
                ((
                    | { addBuss: (arg0: unknown, arg1: unknown, arg2: number, arg3: unknown) => void }
                    | { method_1410: (arg0: unknown) => unknown }
                ) & { method_1410: (arg0: unknown) => unknown })
        ).method_1410(arg0);
        const var2 = (
            field_5284.method_1461() as ReturnType<typeof field_5284.method_1461> &
                ((
                    | { addBuss: (arg0: unknown, arg1: unknown, arg2: number, arg3: unknown) => void }
                    | { method_1410: (arg0: unknown) => unknown }
                ) & { method_1410: (arg0: unknown) => unknown })
        ).method_1410(arg1);
        let var3 = var1;
        while (var3 != null) {
            var3 = (var3 as typeof var3 & { method_1403: () => unknown }).method_1403();
            if (var3 == var2) {
                return true;
            }
            if (var3 == var1) {
                return false;
            }
        }
        var3 = var2;
        while (var3 != null) {
            var3 = (var3 as typeof var3 & { method_1403: () => unknown }).method_1403();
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
