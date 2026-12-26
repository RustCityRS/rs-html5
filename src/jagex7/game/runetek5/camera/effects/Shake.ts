import { GameShell } from '../../../../framework/baseapp/GameShell';
import { mat4 } from '../../../../glMatrix/mat4';
import { vec3 } from '../../../../glMatrix/vec3';
import { class_35 } from '../../../../unidentified/class_35';
import { ShakeMode } from './ShakeMode';

// 854 obf: bootstrap.jf
export interface Shake {
    // 854 obf: bootstrap.jf._dtf
    method_2353: () => number;

    // 854 obf: bootstrap.jf._dth
    method_2354: () => unknown;

    // 854 obf: bootstrap.jf._kf
    method_87: (arg0: number) => void;

    // 854 obf: bootstrap.jf.apply
    apply: (arg0: number[] | Float32Array<ArrayBufferLike>) => void;

    // 854 obf: bootstrap.jf._kl
    method_2288: (arg0: {
        // 854 obf: bootstrap._jef
        g1: () => number;

        // 854 obf: bootstrap._jfh
        method_20: () => number;
    }) => void;
}

// 854 obf: bootstrap.jf.a
// 854 obf: bootstrap.jf
export const Shake = (arg0: {
    // 854 obf: bootstrap._dtk
    field_2926: number;
    // 854 obf: bootstrap._cho
    field_1066: number;
    // 854 obf: bootstrap._dob
    field_1569: number;
    // 854 obf: bootstrap._doc
    field_2928: number;
    // 854 obf: bootstrap._ko
    field_1519?: { g1: () => number; method_20: () => number };
}) => {
    const var1 = vec3.create();
    const var2 = class_35.field_2725;

    let var3: number;

    let var4: number;
    let var5: number;
    let var6: number;
    let var7 = 0;

    const var8: Shake = {
        // 854 obf: bootstrap.jf._dtf
        method_2353(): number {
            return var2;
        },

        // 854 obf: bootstrap.jf._dth
        method_2354() {
            return var3;
        },

        // 854 obf: bootstrap.jf._kf
        method_87(arg0: number): void {
            var7 += (var6 * arg0) / GameShell.field_1329;
        },

        // 854 obf: bootstrap.jf.apply
        apply(arg0: number[] | Float32Array<ArrayBufferLike>): void {
            const var1_2 = Math.sin(var7) * var5;
            const selector = var4;
            if (selector === ShakeMode.field_2912) {
                var1[0] = var1_2;
                var1[1] = 0;
                var1[2] = 0;
                mat4.translate(arg0, var1);
            } else if (selector === ShakeMode.field_2913) {
                var1[0] = 0;
                var1[1] = var1_2;
                var1[2] = 0;
                mat4.translate(arg0, var1);
            } else if (selector === ShakeMode.field_2914) {
                var1[0] = 0;
                var1[1] = 0;
                var1[2] = var1_2;
                mat4.translate(arg0, var1);
            } else if (selector === ShakeMode.field_2915) {
                mat4.method_49(arg0, var1_2);
            } else if (selector === ShakeMode.field_2916) {
                mat4.method_50(arg0, var1_2);
            } else if (selector === ShakeMode.field_2917) {
                mat4.method_51(arg0, var1_2);
            }
        },

        // 854 obf: bootstrap.jf._kl
        method_2288(arg0): void {
            var4 = arg0.g1();
            var5 = arg0.method_20();
            var6 = arg0.method_20();
        }
    };
    const var9 = var8.method_2288;
    if (arg0.field_2926 !== undefined && arg0.field_1066 !== undefined && arg0.field_1569 !== undefined && arg0.field_2928 !== undefined) {
        var3 = arg0.field_2926;
        var4 = arg0.field_1066;
        var5 = arg0.field_1569;
        var6 = arg0.field_2928;
    } else if (arg0.field_2926 !== undefined && arg0.field_1519 !== undefined) {
        var3 = arg0.field_2926;
        var9(arg0.field_1519);
    } else {
        throw new Error('1484 ');
    }

    return var8;
};
