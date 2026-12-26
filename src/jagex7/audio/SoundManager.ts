import { BufferedSoundResource } from '../game/runetek5/audio/resources/BufferedSoundResource';
import { StreamingSoundResource } from '../game/runetek5/audio/resources/StreamingSoundResource';
import { WebAudioRenderer } from '../hal/audio/WebAudioRenderer';

// 789 obf: bootstrap.zy.a
let field_5102: WebAudioRenderer | undefined = undefined;

// 789 obf: bootstrap.zy.b
// 789 obf: bootstrap.zy
export class SoundManager {
    private constructor() {}

    // 789 obf: bootstrap.zy._ehj
    static method_1299(): WebAudioRenderer | undefined {
        return field_5102;
    }

    // 789 obf: bootstrap.zy._ehk
    static method_1300(arg0: unknown): boolean {
        field_5102 = (WebAudioRenderer as ((arg0: { field_1319: unknown }) => WebAudioRenderer) & typeof WebAudioRenderer)({
            field_1319: arg0
        });
        return field_5102.method_1290();
    }

    // 789 obf: bootstrap.zy._ehm
    static method_1296(): void {
        if (field_5102 !== undefined) {
            field_5102.method_1296();
        }
    }

    // 789 obf: bootstrap.zy._ehn
    static method_1298(arg0: unknown, arg1: unknown): void {
        if (field_5102 !== undefined) {
            (field_5102.method_1298 as ((arg0_2: typeof arg0, arg1_2: typeof arg1) => void) & typeof field_5102.method_1298)(arg0, arg1);
        }
    }

    // 789 obf: bootstrap.zy._ehp
    static closeAudio(): void {
        field_5102?.closeAudio();
        field_5102 = undefined;
    }

    // 789 obf: bootstrap.zy._ehq
    static addBuss(arg0: unknown, arg1: unknown, arg2: number, arg3?: unknown): void {
        (
            field_5102!.method_1240() as ReturnType<NonNullable<NonNullable<typeof field_5102>['method_1240']>> &
                ((
                    | { addBuss: (arg0: unknown, arg1: unknown, arg2: number, arg3: unknown) => void }
                    | { method_1089: (arg0: unknown) => unknown }
                ) & { addBuss: (arg0: unknown, arg1: unknown, arg2: number, arg3: unknown) => void })
        ).addBuss(arg0, arg1, arg2, arg3);
    }

    // 789 obf: bootstrap.zy._ehr
    static method_1089(arg0: unknown): unknown {
        return (
            field_5102!.method_1240() as ReturnType<NonNullable<NonNullable<typeof field_5102>['method_1240']>> &
                ((
                    | { addBuss: (arg0: unknown, arg1: unknown, arg2: number, arg3: unknown) => void }
                    | { method_1089: (arg0: unknown) => unknown }
                ) & { method_1089: (arg0: unknown) => unknown })
        ).method_1089(arg0);
    }

    // 789 obf: bootstrap.zy._ehs
    static method_1301(arg0?: unknown): void {}

    // 789 obf: bootstrap.zy._eht
    static method_1302(arg0?: unknown): void {}

    // 789 obf: bootstrap.zy._ehv
    static method_1303(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown): unknown {
        if (arg4) {
            return (
                StreamingSoundResource as ((
                    arg0_2: typeof arg0,
                    arg1_2: typeof arg1,
                    arg2_2: typeof arg2,
                    arg3_2: typeof field_5102,
                    arg4: typeof arg3
                ) => StreamingSoundResource) &
                    typeof StreamingSoundResource
            )(arg0, arg1, arg2, field_5102, arg3);
        }
        return (
            BufferedSoundResource as ((
                arg0_2: typeof arg0,
                arg1_2: typeof arg1,
                arg2_2: typeof arg2,
                arg3_2: typeof field_5102,
                arg4: typeof arg3
            ) => BufferedSoundResource) &
                typeof BufferedSoundResource
        )(arg0, arg1, arg2, field_5102, arg3);
    }

    // 789 obf: bootstrap.zy._ehw
    static toRotationMat4(): unknown {
        return field_5102!.toRotationMat4();
    }

    // 789 obf: bootstrap.zy._ehx
    static method_1304(arg0: unknown, arg1: unknown): boolean {
        if (field_5102 === undefined) {
            return false;
        }
        if (arg0 == arg1) {
            return true;
        }
        const var1 = (
            field_5102.method_1240() as ReturnType<typeof field_5102.method_1240> &
                ((
                    | { addBuss: (arg0: unknown, arg1: unknown, arg2: number, arg3: unknown) => void }
                    | { method_1089: (arg0: unknown) => unknown }
                ) & { method_1089: (arg0: unknown) => unknown })
        ).method_1089(arg0);
        const var2 = (
            field_5102.method_1240() as ReturnType<typeof field_5102.method_1240> &
                ((
                    | { addBuss: (arg0: unknown, arg1: unknown, arg2: number, arg3: unknown) => void }
                    | { method_1089: (arg0: unknown) => unknown }
                ) & { method_1089: (arg0: unknown) => unknown })
        ).method_1089(arg1);
        let var3 = var1;
        while (var3 != null) {
            var3 = (var3 as typeof var3 & { method_1082: () => unknown }).method_1082();
            if (var3 == var2) {
                return true;
            }
            if (var3 == var1) {
                return false;
            }
        }
        var3 = var2;
        while (var3 != null) {
            var3 = (var3 as typeof var3 & { method_1082: () => unknown }).method_1082();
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
