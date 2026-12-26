import { mat4 } from '../../../../glMatrix/mat4';
import { vec3 } from '../../../../glMatrix/vec3';
import { class_169 } from '../../../../unidentified/class_169';
import { ShakeMode } from './ShakeMode';

// 789 obf: bootstrap.bpw
export interface Shake {
    // 789 obf: bootstrap.bpw._dtz
    method_2970: () => number;

    // 789 obf: bootstrap.bpw._dua
    method_2971: () => unknown;

    // 789 obf: bootstrap.bpw._jw
    method_1512: (arg0: number) => void;

    // 789 obf: bootstrap.bpw.apply
    apply: (arg0: number[] | Float32Array<ArrayBufferLike>) => void;

    // 789 obf: bootstrap.bpw._kf
    method_2020: (arg0: {
        // 789 obf: bootstrap._ivn
        g1: () => number;

        // 789 obf: bootstrap._iwm
        method_47: () => number;
    }) => void;
}

// 789 obf: bootstrap.bpw.a
// 789 obf: bootstrap.bpw
export const Shake = (arg0: {
    // 789 obf: bootstrap._dud
    field_3340: number;
    // 789 obf: bootstrap._cho
    field_1177: number;
    // 789 obf: bootstrap._dou
    field_3341: number;
    // 789 obf: bootstrap._dow
    field_3342: number;
    // 789 obf: bootstrap._kg
    field_120?: { g1: () => number; method_47: () => number };
}) => {
    const var1 = vec3.create();
    const var2 = class_169.field_3338;

    let var3: number;

    let var4: number;
    let var5: number;
    let var6: number;
    let var7 = 0;

    const var8: Shake = {
        // 789 obf: bootstrap.bpw._dtz
        method_2970(): number {
            return var2;
        },

        // 789 obf: bootstrap.bpw._dua
        method_2971() {
            return var3;
        },

        // 789 obf: bootstrap.bpw._jw
        method_1512(arg0: number): void {
            var7 += var6 * arg0;
        },

        // 789 obf: bootstrap.bpw.apply
        apply(arg0: number[] | Float32Array<ArrayBufferLike>): void {
            const var1_2 = Math.sin(var7) * var5;
            const selector = var4;
            if (selector === ShakeMode.field_3303) {
                var1[0] = var1_2;
                var1[1] = 0;
                var1[2] = 0;
                mat4.translate(arg0, var1);
            } else if (selector === ShakeMode.field_3304) {
                var1[0] = 0;
                var1[1] = var1_2;
                var1[2] = 0;
                mat4.translate(arg0, var1);
            } else if (selector === ShakeMode.field_3305) {
                var1[0] = 0;
                var1[1] = 0;
                var1[2] = var1_2;
                mat4.translate(arg0, var1);
            } else if (selector === ShakeMode.field_3306) {
                mat4.method_423(arg0, var1_2);
            } else if (selector === ShakeMode.field_3307) {
                mat4.method_424(arg0, var1_2);
            } else if (selector === ShakeMode.field_3308) {
                mat4.method_425(arg0, var1_2);
            }
        },

        // 789 obf: bootstrap.bpw._kf
        method_2020(arg0): void {
            var4 = arg0.g1();
            var5 = arg0.method_47();
            var6 = arg0.method_47();
        }
    };
    const var9 = var8.method_2020;
    if (arg0.field_3340 !== undefined && arg0.field_1177 !== undefined && arg0.field_3341 !== undefined && arg0.field_3342 !== undefined) {
        var3 = arg0.field_3340;
        var4 = arg0.field_1177;
        var5 = arg0.field_3341;
        var6 = arg0.field_3342;
    } else if (arg0.field_3340 !== undefined && arg0.field_120 !== undefined) {
        var3 = arg0.field_3340;
        var9(arg0.field_120);
    } else {
        throw new Error('915 ');
    }

    return var8;
};
