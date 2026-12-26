import { GameShell } from '../../../../framework/baseapp/GameShell';
import { mat4 } from '../../../../glMatrix/mat4';
import { vec3 } from '../../../../glMatrix/vec3';
import { class_51 } from '../../../../unidentified/class_51';
import { ShakeMode } from './ShakeMode';

// 831 obf: bootstrap.bzw
export interface Shake {
    // 831 obf: bootstrap.bzw._dvv
    method_2388: () => number;

    // 831 obf: bootstrap.bzw._dvw
    method_2389: () => unknown;

    // 831 obf: bootstrap.bzw._kc
    method_1367: (arg0: number) => void;

    // 831 obf: bootstrap.bzw.apply
    apply: (arg0: number[] | Float32Array<ArrayBufferLike>) => void;

    // 831 obf: bootstrap.bzw._kj
    method_2391: (arg0: {
        // 831 obf: bootstrap._jgn
        g1: () => number;

        // 831 obf: bootstrap._jhl
        method_182: () => number;
    }) => void;
}

// 831 obf: bootstrap.bzw.a
// 831 obf: bootstrap.bzw
export const Shake = (arg0: {
    // 831 obf: bootstrap._dwa
    field_2821: number;
    // 831 obf: bootstrap._cid
    field_371: number;
    // 831 obf: bootstrap._dqh
    field_3024: number;
    // 831 obf: bootstrap._dqi
    field_3025: number;
    // 831 obf: bootstrap._kl
    field_1991?: { g1: () => number; method_182: () => number };
}) => {
    const var1 = vec3.create();
    const var2 = class_51.field_2819;

    let var3: number;

    let var4: number;
    let var5: number;
    let var6: number;
    let var7 = 0;

    const var8: Shake = {
        // 831 obf: bootstrap.bzw._dvv
        method_2388(): number {
            return var2;
        },

        // 831 obf: bootstrap.bzw._dvw
        method_2389() {
            return var3;
        },

        // 831 obf: bootstrap.bzw._kc
        method_1367(arg0: number): void {
            var7 += (var6 * arg0) / GameShell.field_553;
        },

        // 831 obf: bootstrap.bzw.apply
        apply(arg0: number[] | Float32Array<ArrayBufferLike>): void {
            const var1_2 = Math.sin(var7) * var5;
            const selector = var4;
            if (selector === ShakeMode.field_3016) {
                var1[0] = var1_2;
                var1[1] = 0;
                var1[2] = 0;
                mat4.translate(arg0, var1);
            } else if (selector === ShakeMode.field_3017) {
                var1[0] = 0;
                var1[1] = var1_2;
                var1[2] = 0;
                mat4.translate(arg0, var1);
            } else if (selector === ShakeMode.field_3018) {
                var1[0] = 0;
                var1[1] = 0;
                var1[2] = var1_2;
                mat4.translate(arg0, var1);
            } else if (selector === ShakeMode.field_3019) {
                mat4.method_376(arg0, var1_2);
            } else if (selector === ShakeMode.field_3020) {
                mat4.method_377(arg0, var1_2);
            } else if (selector === ShakeMode.field_3021) {
                mat4.method_378(arg0, var1_2);
            }
        },

        // 831 obf: bootstrap.bzw._kj
        method_2391(arg0): void {
            var4 = arg0.g1();
            var5 = arg0.method_182();
            var6 = arg0.method_182();
        }
    };
    const var9 = var8.method_2391;
    if (arg0.field_2821 !== undefined && arg0.field_371 !== undefined && arg0.field_3024 !== undefined && arg0.field_3025 !== undefined) {
        var3 = arg0.field_2821;
        var4 = arg0.field_371;
        var5 = arg0.field_3024;
        var6 = arg0.field_3025;
    } else if (arg0.field_2821 !== undefined && arg0.field_1991 !== undefined) {
        var3 = arg0.field_2821;
        var9(arg0.field_1991);
    } else {
        throw new Error('483 ');
    }

    return var8;
};
