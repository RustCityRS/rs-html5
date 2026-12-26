import { GameShell } from '../../../../framework/baseapp/GameShell';
import { mat4 } from '../../../../glMatrix/mat4';
import { vec3 } from '../../../../glMatrix/vec3';
import { class_108 } from '../../../../unidentified/class_108';
import { ShakeMode } from './ShakeMode';

// 855 obf: bootstrap.bkr
export interface Shake {
    // 855 obf: bootstrap.bkr._dss
    method_354: () => number;

    // 855 obf: bootstrap.bkr._dsu
    method_355: () => unknown;

    // 855 obf: bootstrap.bkr._jz
    method_356: (arg0: number) => void;

    // 855 obf: bootstrap.bkr.apply
    apply: (arg0: number[] | Float32Array<ArrayBufferLike>) => void;

    // 855 obf: bootstrap.bkr._kh
    method_2009: (arg0: {
        // 855 obf: bootstrap._jeg
        g1: () => number;

        // 855 obf: bootstrap._jfg
        method_144: () => number;
    }) => void;
}

// 855 obf: bootstrap.bkr.a
// 855 obf: bootstrap.bkr
export const Shake = function method_4724(arg0: {
    // 855 obf: bootstrap._dsw
    field_2314: number;
    // 855 obf: bootstrap._chb
    field_598: number;
    // 855 obf: bootstrap._dni
    field_599: number;
    // 855 obf: bootstrap._dnk
    field_600: number;
    // 855 obf: bootstrap._kj
    field_2063: { g1: () => number; method_144: () => number };
}) {
    const var1 = vec3.create();
    const var2 = class_108.field_444;

    let var3: number;

    let var4: number;
    let var5: number;
    let var6: number;
    let var7 = 0;

    const var8: Shake = {
        // 855 obf: bootstrap.bkr._dss
        method_354(): number {
            return var2;
        },

        // 855 obf: bootstrap.bkr._dsu
        method_355() {
            return var3;
        },

        // 855 obf: bootstrap.bkr._jz
        method_356(arg0: number): void {
            var7 += (var6 * arg0) / GameShell.field_583;
        },

        // 855 obf: bootstrap.bkr.apply
        apply(arg0: number[] | Float32Array<ArrayBufferLike>): void {
            const var1_2 = Math.sin(var7) * var5;
            const selector = var4;
            if (selector === ShakeMode.field_435) {
                var1[0] = var1_2;
                var1[1] = 0;
                var1[2] = 0;
                mat4.translate(arg0, var1);
            } else if (selector === ShakeMode.field_436) {
                var1[0] = 0;
                var1[1] = var1_2;
                var1[2] = 0;
                mat4.translate(arg0, var1);
            } else if (selector === ShakeMode.field_437) {
                var1[0] = 0;
                var1[1] = 0;
                var1[2] = var1_2;
                mat4.translate(arg0, var1);
            } else if (selector === ShakeMode.field_438) {
                mat4.method_344(arg0, var1_2);
            } else if (selector === ShakeMode.field_439) {
                mat4.method_345(arg0, var1_2);
            } else if (selector === ShakeMode.field_440) {
                mat4.method_346(arg0, var1_2);
            }
        },

        // 855 obf: bootstrap.bkr._kh
        method_2009(arg0): void {
            var4 = arg0.g1();
            var5 = arg0.method_144();
            var6 = arg0.method_144();
        }
    };
    const var9 = var8.method_2009;
    if (arg0.field_2314 !== undefined && arg0.field_598 !== undefined && arg0.field_599 !== undefined && arg0.field_600 !== undefined) {
        var3 = arg0.field_2314;
        var4 = arg0.field_598;
        var5 = arg0.field_599;
        var6 = arg0.field_600;
    } else if (arg0.field_2314 !== undefined && arg0.field_2063 !== undefined) {
        var3 = arg0.field_2314;
        var9(arg0.field_2063);
    } else {
        throw new Error('1275 ');
    }

    return var8;
};
