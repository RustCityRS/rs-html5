import { BufferedSoundResource } from '../game/runetek5/audio/resources/BufferedSoundResource';
import { StreamingSoundResource } from '../game/runetek5/audio/resources/StreamingSoundResource';
import { WebAudioRenderer } from '../hal/audio/WebAudioRenderer';

// 783 obf: bootstrap.bma.a
let field_4901: WebAudioRenderer | undefined = undefined;

// 783 obf: bootstrap.bma.b
// 783 obf: bootstrap.bma
export class SoundManager {
    private constructor() {}

    // 783 obf: bootstrap.bma._een
    static method_1421(): WebAudioRenderer | undefined {
        return field_4901;
    }

    // 783 obf: bootstrap.bma._eeo
    static method_1422(arg0: unknown): boolean {
        field_4901 = (WebAudioRenderer as ((arg0: { field_1440: unknown }) => WebAudioRenderer) & typeof WebAudioRenderer)({
            field_1440: arg0
        });
        return field_4901.method_1385();
    }

    // 783 obf: bootstrap.bma._eer
    static method_1393(): void {
        if (field_4901 !== undefined) {
            field_4901.method_1393();
        }
    }

    // 783 obf: bootstrap.bma._eet
    static method_1395(arg0: unknown, arg1: unknown): void {
        if (field_4901 !== undefined) {
            (field_4901.method_1395 as ((arg0_2: typeof arg0, arg1_2: typeof arg1) => void) & typeof field_4901.method_1395)(arg0, arg1);
        }
    }

    // 783 obf: bootstrap.bma._eev
    static closeAudio(): void {
        field_4901?.closeAudio();
        field_4901 = undefined;
    }

    // 783 obf: bootstrap.bma._eew
    static addBuss(arg0: unknown, arg1: unknown, arg2: number, arg3?: unknown): void {
        (
            field_4901!.method_1386() as ReturnType<NonNullable<NonNullable<typeof field_4901>['method_1386']>> &
                ((
                    | { addBuss: (arg0: unknown, arg1: unknown, arg2: number, arg3: unknown) => void }
                    | { method_1335: (arg0: unknown) => unknown }
                ) & { addBuss: (arg0: unknown, arg1: unknown, arg2: number, arg3: unknown) => void })
        ).addBuss(arg0, arg1, arg2, arg3);
    }

    // 783 obf: bootstrap.bma._eey
    static method_1335(arg0: unknown): unknown {
        return (
            field_4901!.method_1386() as ReturnType<NonNullable<NonNullable<typeof field_4901>['method_1386']>> &
                ((
                    | { addBuss: (arg0: unknown, arg1: unknown, arg2: number, arg3: unknown) => void }
                    | { method_1335: (arg0: unknown) => unknown }
                ) & { method_1335: (arg0: unknown) => unknown })
        ).method_1335(arg0);
    }

    // 783 obf: bootstrap.bma._efa
    static method_1423(arg0?: unknown): void {}

    // 783 obf: bootstrap.bma._efc
    static method_1424(arg0?: unknown): void {}

    // 783 obf: bootstrap.bma._efe
    static method_1425(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown): unknown {
        if (arg4) {
            return (
                StreamingSoundResource as ((
                    arg0_2: typeof arg0,
                    arg1_2: typeof arg1,
                    arg2_2: typeof arg2,
                    arg3_2: typeof field_4901,
                    arg4: typeof arg3
                ) => StreamingSoundResource) &
                    typeof StreamingSoundResource
            )(arg0, arg1, arg2, field_4901, arg3);
        }
        return (
            BufferedSoundResource as ((
                arg0_2: typeof arg0,
                arg1_2: typeof arg1,
                arg2_2: typeof arg2,
                arg3_2: typeof field_4901,
                arg4: typeof arg3
            ) => BufferedSoundResource) &
                typeof BufferedSoundResource
        )(arg0, arg1, arg2, field_4901, arg3);
    }

    // 783 obf: bootstrap.bma._efh
    static toRotationMat4(): unknown {
        return field_4901!.toRotationMat4();
    }

    // 783 obf: bootstrap.bma._efj
    static method_1426(arg0: unknown, arg1: unknown): boolean {
        if (field_4901 === undefined) {
            return false;
        }
        if (arg0 == arg1) {
            return true;
        }
        const var1 = (
            field_4901.method_1386() as ReturnType<typeof field_4901.method_1386> &
                ((
                    | { addBuss: (arg0: unknown, arg1: unknown, arg2: number, arg3: unknown) => void }
                    | { method_1335: (arg0: unknown) => unknown }
                ) & { method_1335: (arg0: unknown) => unknown })
        ).method_1335(arg0);
        const var2 = (
            field_4901.method_1386() as ReturnType<typeof field_4901.method_1386> &
                ((
                    | { addBuss: (arg0: unknown, arg1: unknown, arg2: number, arg3: unknown) => void }
                    | { method_1335: (arg0: unknown) => unknown }
                ) & { method_1335: (arg0: unknown) => unknown })
        ).method_1335(arg1);
        let var3 = var1;
        while (var3 != null) {
            var3 = (var3 as typeof var3 & { method_736: () => unknown }).method_736();
            if (var3 == var2) {
                return true;
            }
            if (var3 == var1) {
                return false;
            }
        }
        var3 = var2;
        while (var3 != null) {
            var3 = (var3 as typeof var3 & { method_736: () => unknown }).method_736();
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
