import { BufferedSoundResource } from '../game/runetek5/audio/resources/BufferedSoundResource';
import { StreamingSoundResource } from '../game/runetek5/audio/resources/StreamingSoundResource';
import { WebAudioRenderer } from '../hal/audio/WebAudioRenderer';

// 831 obf: bootstrap.bbs.a
let field_5257: WebAudioRenderer | undefined = undefined;

// 831 obf: bootstrap.bbs.b
// 831 obf: bootstrap.bbs
export class SoundManager {
    private constructor() {}

    // 831 obf: bootstrap.bbs._ekd
    static method_1329(): WebAudioRenderer | undefined {
        return field_5257;
    }

    // 831 obf: bootstrap.bbs._eke
    static method_1330(arg0: unknown): boolean {
        field_5257 = (WebAudioRenderer as ((arg0: { field_1749: unknown }) => WebAudioRenderer) & typeof WebAudioRenderer)({
            field_1749: arg0
        });
        return field_5257.method_1318();
    }

    // 831 obf: bootstrap.bbs._ekg
    static method_1324(): void {
        if (field_5257 !== undefined) {
            field_5257.method_1324();
        }
    }

    // 831 obf: bootstrap.bbs._eki
    static method_1326(arg0: unknown, arg1: unknown): void {
        if (field_5257 !== undefined) {
            (field_5257.method_1326 as ((arg0_2: typeof arg0, arg1_2: typeof arg1) => void) & typeof field_5257.method_1326)(arg0, arg1);
        }
    }

    // 831 obf: bootstrap.bbs._ekk
    static closeAudio(): void {
        field_5257?.closeAudio();
        field_5257 = undefined;
    }

    // 831 obf: bootstrap.bbs._ekm
    static addBuss(arg0: unknown, arg1: unknown, arg2: number, arg3?: unknown): void {
        (
            field_5257!.method_1243() as ReturnType<NonNullable<NonNullable<typeof field_5257>['method_1243']>> &
                ((
                    | { addBuss: (arg0: unknown, arg1: unknown, arg2: number, arg3: unknown) => void }
                    | { method_1180: (arg0: unknown) => unknown }
                ) & { addBuss: (arg0: unknown, arg1: unknown, arg2: number, arg3: unknown) => void })
        ).addBuss(arg0, arg1, arg2, arg3);
    }

    // 831 obf: bootstrap.bbs._ekn
    static method_1180(arg0: unknown): unknown {
        return (
            field_5257!.method_1243() as ReturnType<NonNullable<NonNullable<typeof field_5257>['method_1243']>> &
                ((
                    | { addBuss: (arg0: unknown, arg1: unknown, arg2: number, arg3: unknown) => void }
                    | { method_1180: (arg0: unknown) => unknown }
                ) & { method_1180: (arg0: unknown) => unknown })
        ).method_1180(arg0);
    }

    // 831 obf: bootstrap.bbs._ekp
    static method_1331(arg0?: unknown): void {}

    // 831 obf: bootstrap.bbs._ekr
    static method_1332(arg0?: unknown): void {}

    // 831 obf: bootstrap.bbs._eks
    static method_1333(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown): unknown {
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

    // 831 obf: bootstrap.bbs._eku
    static toRotationMat4(): unknown {
        return field_5257!.toRotationMat4();
    }

    // 831 obf: bootstrap.bbs._ekv
    static method_1334(arg0: unknown, arg1: unknown): boolean {
        if (field_5257 === undefined) {
            return false;
        }
        if (arg0 == arg1) {
            return true;
        }
        const var1 = (
            field_5257.method_1243() as ReturnType<typeof field_5257.method_1243> &
                ((
                    | { addBuss: (arg0: unknown, arg1: unknown, arg2: number, arg3: unknown) => void }
                    | { method_1180: (arg0: unknown) => unknown }
                ) & { method_1180: (arg0: unknown) => unknown })
        ).method_1180(arg0);
        const var2 = (
            field_5257.method_1243() as ReturnType<typeof field_5257.method_1243> &
                ((
                    | { addBuss: (arg0: unknown, arg1: unknown, arg2: number, arg3: unknown) => void }
                    | { method_1180: (arg0: unknown) => unknown }
                ) & { method_1180: (arg0: unknown) => unknown })
        ).method_1180(arg1);
        let var3 = var1;
        while (var3 != null) {
            var3 = (var3 as typeof var3 & { method_1173: () => unknown }).method_1173();
            if (var3 == var2) {
                return true;
            }
            if (var3 == var1) {
                return false;
            }
        }
        var3 = var2;
        while (var3 != null) {
            var3 = (var3 as typeof var3 & { method_1173: () => unknown }).method_1173();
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
