import { BufferedSoundResource } from '../game/runetek5/audio/resources/BufferedSoundResource';
import { StreamingSoundResource } from '../game/runetek5/audio/resources/StreamingSoundResource';
import { WebAudioRenderer } from '../hal/audio/WebAudioRenderer';

// 854 obf: bootstrap.bvc.a
let field_5294: WebAudioRenderer | undefined = undefined;

// 854 obf: bootstrap.bvc.b
// 854 obf: bootstrap.bvc
export class SoundManager {
    private constructor() {}

    // 854 obf: bootstrap.bvc._ehj
    static method_1405(): WebAudioRenderer | undefined {
        return field_5294;
    }

    // 854 obf: bootstrap.bvc._ehl
    static method_1406(arg0: unknown): boolean {
        field_5294 = (WebAudioRenderer as ((arg0: { field_1447: unknown }) => WebAudioRenderer) & typeof WebAudioRenderer)({
            field_1447: arg0
        });
        return field_5294.method_1396();
    }

    // 854 obf: bootstrap.bvc._eho
    static method_1402(): void {
        if (field_5294 !== undefined) {
            field_5294.method_1402();
        }
    }

    // 854 obf: bootstrap.bvc._ehq
    static method_1404(arg0: unknown, arg1: unknown): void {
        if (field_5294 !== undefined) {
            (field_5294.method_1404 as ((arg0_2: typeof arg0, arg1_2: typeof arg1) => void) & typeof field_5294.method_1404)(arg0, arg1);
        }
    }

    // 854 obf: bootstrap.bvc._ehs
    static closeAudio(): void {
        field_5294?.closeAudio();
        field_5294 = undefined;
    }

    // 854 obf: bootstrap.bvc._ehu
    static addBuss(arg0: unknown, arg1: unknown, arg2: number, arg3?: unknown): void {
        (
            field_5294!.method_1058() as ReturnType<NonNullable<NonNullable<typeof field_5294>['method_1058']>> &
                ((
                    | { addBuss: (arg0: unknown, arg1: unknown, arg2: number, arg3: unknown) => void }
                    | { method_1059: (arg0: unknown) => unknown }
                ) & { addBuss: (arg0: unknown, arg1: unknown, arg2: number, arg3: unknown) => void })
        ).addBuss(arg0, arg1, arg2, arg3);
    }

    // 854 obf: bootstrap.bvc._ehw
    static method_1059(arg0: unknown): unknown {
        return (
            field_5294!.method_1058() as ReturnType<NonNullable<NonNullable<typeof field_5294>['method_1058']>> &
                ((
                    | { addBuss: (arg0: unknown, arg1: unknown, arg2: number, arg3: unknown) => void }
                    | { method_1059: (arg0: unknown) => unknown }
                ) & { method_1059: (arg0: unknown) => unknown })
        ).method_1059(arg0);
    }

    // 854 obf: bootstrap.bvc._ehy
    static method_1407(arg0?: unknown): void {}

    // 854 obf: bootstrap.bvc._eia
    static method_1408(arg0?: unknown): void {}

    // 854 obf: bootstrap.bvc._eib
    static method_1409(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown): unknown {
        if (arg4) {
            return (
                StreamingSoundResource as ((
                    arg0_2: typeof arg0,
                    arg1_2: typeof arg1,
                    arg2_2: typeof arg2,
                    arg3_2: typeof field_5294,
                    arg4: typeof arg3
                ) => StreamingSoundResource) &
                    typeof StreamingSoundResource
            )(arg0, arg1, arg2, field_5294, arg3);
        }
        return (
            BufferedSoundResource as ((
                arg0_2: typeof arg0,
                arg1_2: typeof arg1,
                arg2_2: typeof arg2,
                arg3_2: typeof field_5294,
                arg4: typeof arg3
            ) => BufferedSoundResource) &
                typeof BufferedSoundResource
        )(arg0, arg1, arg2, field_5294, arg3);
    }

    // 854 obf: bootstrap.bvc._eid
    static toRotationMat4(): unknown {
        return field_5294!.toRotationMat4();
    }

    // 854 obf: bootstrap.bvc._eif
    static method_1410(arg0: unknown, arg1: unknown): boolean {
        if (field_5294 === undefined) {
            return false;
        }
        if (arg0 == arg1) {
            return true;
        }
        const var1 = (
            field_5294.method_1058() as ReturnType<typeof field_5294.method_1058> &
                ((
                    | { addBuss: (arg0: unknown, arg1: unknown, arg2: number, arg3: unknown) => void }
                    | { method_1059: (arg0: unknown) => unknown }
                ) & { method_1059: (arg0: unknown) => unknown })
        ).method_1059(arg0);
        const var2 = (
            field_5294.method_1058() as ReturnType<typeof field_5294.method_1058> &
                ((
                    | { addBuss: (arg0: unknown, arg1: unknown, arg2: number, arg3: unknown) => void }
                    | { method_1059: (arg0: unknown) => unknown }
                ) & { method_1059: (arg0: unknown) => unknown })
        ).method_1059(arg1);
        let var3 = var1;
        while (var3 != null) {
            var3 = (var3 as typeof var3 & { method_1384: () => unknown }).method_1384();
            if (var3 == var2) {
                return true;
            }
            if (var3 == var1) {
                return false;
            }
        }
        var3 = var2;
        while (var3 != null) {
            var3 = (var3 as typeof var3 & { method_1384: () => unknown }).method_1384();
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
