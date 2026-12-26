import { BufferedSoundResource } from '../game/runetek5/audio/resources/BufferedSoundResource';
import { StreamingSoundResource } from '../game/runetek5/audio/resources/StreamingSoundResource';
import { WebAudioRenderer } from '../hal/audio/WebAudioRenderer';

// 822 obf: bootstrap.bbu.a
let field_5257: WebAudioRenderer | undefined = undefined;

// 822 obf: bootstrap.bbu.b
// 822 obf: bootstrap.bbu
export class SoundManager {
    private constructor() {}

    // 822 obf: bootstrap.bbu._ejt
    static method_1394(): WebAudioRenderer | undefined {
        return field_5257;
    }

    // 822 obf: bootstrap.bbu._eju
    static method_1395(arg0: unknown): boolean {
        field_5257 = (WebAudioRenderer as ((arg0: { field_1346: unknown }) => WebAudioRenderer) & typeof WebAudioRenderer)({
            field_1346: arg0
        });
        return field_5257.method_1383();
    }

    // 822 obf: bootstrap.bbu._ejw
    static method_1389(): void {
        if (field_5257 !== undefined) {
            field_5257.method_1389();
        }
    }

    // 822 obf: bootstrap.bbu._ejy
    static method_1391(arg0: unknown, arg1: unknown): void {
        if (field_5257 !== undefined) {
            (field_5257.method_1391 as ((arg0_2: typeof arg0, arg1_2: typeof arg1) => void) & typeof field_5257.method_1391)(arg0, arg1);
        }
    }

    // 822 obf: bootstrap.bbu._eka
    static closeAudio(): void {
        field_5257?.closeAudio();
        field_5257 = undefined;
    }

    // 822 obf: bootstrap.bbu._ekb
    static addBuss(arg0: unknown, arg1: unknown, arg2: number, arg3?: unknown): void {
        (
            field_5257!.method_1327() as ReturnType<NonNullable<NonNullable<typeof field_5257>['method_1327']>> &
                ((
                    | { addBuss: (arg0: unknown, arg1: unknown, arg2: number, arg3: unknown) => void }
                    | { method_1328: (arg0: unknown) => unknown }
                ) & { addBuss: (arg0: unknown, arg1: unknown, arg2: number, arg3: unknown) => void })
        ).addBuss(arg0, arg1, arg2, arg3);
    }

    // 822 obf: bootstrap.bbu._ekd
    static method_1328(arg0: unknown): unknown {
        return (
            field_5257!.method_1327() as ReturnType<NonNullable<NonNullable<typeof field_5257>['method_1327']>> &
                ((
                    | { addBuss: (arg0: unknown, arg1: unknown, arg2: number, arg3: unknown) => void }
                    | { method_1328: (arg0: unknown) => unknown }
                ) & { method_1328: (arg0: unknown) => unknown })
        ).method_1328(arg0);
    }

    // 822 obf: bootstrap.bbu._eke
    static method_1396(arg0?: unknown): void {}

    // 822 obf: bootstrap.bbu._ekf
    static method_1397(arg0?: unknown): void {}

    // 822 obf: bootstrap.bbu._ekh
    static method_1398(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown): unknown {
        if (arg4) {
            return (
                StreamingSoundResource as ((
                    arg0_2: typeof arg0,
                    arg1_2: typeof arg1,
                    arg2_2: typeof arg2,
                    arg3_2: typeof field_5257,
                    arg4: typeof arg3
                ) => StreamingSoundResource) &
                    typeof StreamingSoundResource
            )(arg0, arg1, arg2, field_5257, arg3);
        }
        return (
            BufferedSoundResource as ((
                arg0_2: typeof arg0,
                arg1_2: typeof arg1,
                arg2_2: typeof arg2,
                arg3_2: typeof field_5257,
                arg4: typeof arg3
            ) => BufferedSoundResource) &
                typeof BufferedSoundResource
        )(arg0, arg1, arg2, field_5257, arg3);
    }

    // 822 obf: bootstrap.bbu._ekj
    static toRotationMat4(): unknown {
        return field_5257!.toRotationMat4();
    }

    // 822 obf: bootstrap.bbu._ekl
    static method_1399(arg0: unknown, arg1: unknown): boolean {
        if (field_5257 === undefined) {
            return false;
        }
        if (arg0 == arg1) {
            return true;
        }
        const var1 = (
            field_5257.method_1327() as ReturnType<typeof field_5257.method_1327> &
                ((
                    | { addBuss: (arg0: unknown, arg1: unknown, arg2: number, arg3: unknown) => void }
                    | { method_1328: (arg0: unknown) => unknown }
                ) & { method_1328: (arg0: unknown) => unknown })
        ).method_1328(arg0);
        const var2 = (
            field_5257.method_1327() as ReturnType<typeof field_5257.method_1327> &
                ((
                    | { addBuss: (arg0: unknown, arg1: unknown, arg2: number, arg3: unknown) => void }
                    | { method_1328: (arg0: unknown) => unknown }
                ) & { method_1328: (arg0: unknown) => unknown })
        ).method_1328(arg1);
        let var3 = var1;
        while (var3 != null) {
            var3 = (var3 as typeof var3 & { method_1347: () => unknown }).method_1347();
            if (var3 == var2) {
                return true;
            }
            if (var3 == var1) {
                return false;
            }
        }
        var3 = var2;
        while (var3 != null) {
            var3 = (var3 as typeof var3 & { method_1347: () => unknown }).method_1347();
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
