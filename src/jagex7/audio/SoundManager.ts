import { BufferedSoundResource } from '../game/runetek5/audio/resources/BufferedSoundResource';
import { StreamingSoundResource } from '../game/runetek5/audio/resources/StreamingSoundResource';
import { WebAudioRenderer } from '../hal/audio/WebAudioRenderer';

// 780 obf: bootstrap.bt.a
let field_4850: WebAudioRenderer | undefined = undefined;

// 780 obf: bootstrap.bt.b
// 780 obf: bootstrap.bt
export class SoundManager {
    private constructor() {}

    // 780 obf: bootstrap.bt._efc
    static method_1203(): WebAudioRenderer | undefined {
        return field_4850;
    }

    // 780 obf: bootstrap.bt._efd
    static method_1204(arg0: unknown): boolean {
        field_4850 = (WebAudioRenderer as ((arg0: { field_1200: unknown }) => WebAudioRenderer) & typeof WebAudioRenderer)({
            field_1200: arg0
        });
        return field_4850.method_1172();
    }

    // 780 obf: bootstrap.bt._efg
    static method_1180(): void {
        if (field_4850 !== undefined) {
            field_4850.method_1180();
        }
    }

    // 780 obf: bootstrap.bt._efi
    static method_1182(arg0: unknown, arg1: unknown): void {
        if (field_4850 !== undefined) {
            (field_4850.method_1182 as ((arg0_2: typeof arg0, arg1_2: typeof arg1) => void) & typeof field_4850.method_1182)(arg0, arg1);
        }
    }

    // 780 obf: bootstrap.bt._efk
    static closeAudio(): void {
        field_4850?.closeAudio();
        field_4850 = undefined;
    }

    // 780 obf: bootstrap.bt._efl
    static addBuss(arg0: unknown, arg1: unknown, arg2: number, arg3?: unknown): void {
        (
            field_4850!.method_1173() as ReturnType<NonNullable<NonNullable<typeof field_4850>['method_1173']>> &
                ((
                    | { addBuss: (arg0: unknown, arg1: unknown, arg2: number, arg3: unknown) => void }
                    | { method_1127: (arg0: unknown) => unknown }
                ) & { addBuss: (arg0: unknown, arg1: unknown, arg2: number, arg3: unknown) => void })
        ).addBuss(arg0, arg1, arg2, arg3);
    }

    // 780 obf: bootstrap.bt._efn
    static method_1127(arg0: unknown): unknown {
        return (
            field_4850!.method_1173() as ReturnType<NonNullable<NonNullable<typeof field_4850>['method_1173']>> &
                ((
                    | { addBuss: (arg0: unknown, arg1: unknown, arg2: number, arg3: unknown) => void }
                    | { method_1127: (arg0: unknown) => unknown }
                ) & { method_1127: (arg0: unknown) => unknown })
        ).method_1127(arg0);
    }

    // 780 obf: bootstrap.bt._efp
    static method_1205(arg0?: unknown): void {}

    // 780 obf: bootstrap.bt._efr
    static method_1206(arg0?: unknown): void {}

    // 780 obf: bootstrap.bt._eft
    static method_1207(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown): unknown {
        if (arg4) {
            return (
                StreamingSoundResource as ((
                    arg0_2: typeof arg0,
                    arg1_2: typeof arg1,
                    arg2_2: typeof arg2,
                    arg3_2: typeof field_4850,
                    arg4: typeof arg3
                ) => StreamingSoundResource) &
                    typeof StreamingSoundResource
            )(arg0, arg1, arg2, field_4850, arg3);
        }
        return (
            BufferedSoundResource as ((
                arg0_2: typeof arg0,
                arg1_2: typeof arg1,
                arg2_2: typeof arg2,
                arg3_2: typeof field_4850,
                arg4: typeof arg3
            ) => BufferedSoundResource) &
                typeof BufferedSoundResource
        )(arg0, arg1, arg2, field_4850, arg3);
    }

    // 780 obf: bootstrap.bt._efv
    static toRotationMat4(): unknown {
        return field_4850!.toRotationMat4();
    }

    // 780 obf: bootstrap.bt._efx
    static method_1208(arg0: unknown, arg1: unknown): boolean {
        if (field_4850 === undefined) {
            return false;
        }
        if (arg0 == arg1) {
            return true;
        }
        const var1 = (
            field_4850.method_1173() as ReturnType<typeof field_4850.method_1173> &
                ((
                    | { addBuss: (arg0: unknown, arg1: unknown, arg2: number, arg3: unknown) => void }
                    | { method_1127: (arg0: unknown) => unknown }
                ) & { method_1127: (arg0: unknown) => unknown })
        ).method_1127(arg0);
        const var2 = (
            field_4850.method_1173() as ReturnType<typeof field_4850.method_1173> &
                ((
                    | { addBuss: (arg0: unknown, arg1: unknown, arg2: number, arg3: unknown) => void }
                    | { method_1127: (arg0: unknown) => unknown }
                ) & { method_1127: (arg0: unknown) => unknown })
        ).method_1127(arg1);
        let var3 = var1;
        while (var3 != null) {
            var3 = (var3 as typeof var3 & { method_1120: () => unknown }).method_1120();
            if (var3 == var2) {
                return true;
            }
            if (var3 == var1) {
                return false;
            }
        }
        var3 = var2;
        while (var3 != null) {
            var3 = (var3 as typeof var3 & { method_1120: () => unknown }).method_1120();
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
