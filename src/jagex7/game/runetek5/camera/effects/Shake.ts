import { GameShell } from '../../../../framework/baseapp/GameShell';
import { mat4 } from '../../../../glMatrix/mat4';
import { vec3 } from '../../../../glMatrix/vec3';
import { class_19 } from '../../../../unidentified/class_19';
import { ShakeMode } from './ShakeMode';

// 822 obf: bootstrap.ub
export interface Shake {
    // 822 obf: bootstrap.ub._dvt
    method_1934: () => number;

    // 822 obf: bootstrap.ub._dvv
    method_1935: () => unknown;

    // 822 obf: bootstrap.ub._kd
    method_1052: (arg0: number) => void;

    // 822 obf: bootstrap.ub.apply
    apply: (arg0: number[] | Float32Array<ArrayBufferLike>) => void;

    // 822 obf: bootstrap.ub._kj
    method_1936: (arg0: {
        // 822 obf: bootstrap._jao
        g1: () => number;

        // 822 obf: bootstrap._jbt
        method_130: () => number;
    }) => void;
}

// 822 obf: bootstrap.ub.a
// 822 obf: bootstrap.ub
export const Shake = (arg0: {
    // 822 obf: bootstrap._dvx
    field_1837: number;
    // 822 obf: bootstrap._chf
    field_1301: number;
    // 822 obf: bootstrap._dqk
    field_1838: number;
    // 822 obf: bootstrap._dql
    field_1839: number;
    // 822 obf: bootstrap._kl
    field_1521?: { g1: () => number; method_130: () => number };
}) => {
    const var1 = vec3.create();
    const var2 = class_19.field_1835;

    let var3: number;

    let var4: number;
    let var5: number;
    let var6: number;
    let var7 = 0;

    const var8: Shake = {
        // 822 obf: bootstrap.ub._dvt
        method_1934(): number {
            return var2;
        },

        // 822 obf: bootstrap.ub._dvv
        method_1935() {
            return var3;
        },

        // 822 obf: bootstrap.ub._kd
        method_1052(arg0: number): void {
            var7 += (var6 * arg0) / GameShell.field_1006;
        },

        // 822 obf: bootstrap.ub.apply
        apply(arg0: number[] | Float32Array<ArrayBufferLike>): void {
            const var1_2 = Math.sin(var7) * var5;
            const selector = var4;
            if (selector === ShakeMode.field_1826) {
                var1[0] = var1_2;
                var1[1] = 0;
                var1[2] = 0;
                mat4.translate(arg0, var1);
            } else if (selector === ShakeMode.field_1827) {
                var1[0] = 0;
                var1[1] = var1_2;
                var1[2] = 0;
                mat4.translate(arg0, var1);
            } else if (selector === ShakeMode.field_1828) {
                var1[0] = 0;
                var1[1] = 0;
                var1[2] = var1_2;
                mat4.translate(arg0, var1);
            } else if (selector === ShakeMode.field_1829) {
                mat4.method_252(arg0, var1_2);
            } else if (selector === ShakeMode.field_1830) {
                mat4.method_253(arg0, var1_2);
            } else if (selector === ShakeMode.field_1831) {
                mat4.method_254(arg0, var1_2);
            }
        },

        // 822 obf: bootstrap.ub._kj
        method_1936(arg0): void {
            var4 = arg0.g1();
            var5 = arg0.method_130();
            var6 = arg0.method_130();
        }
    };
    const var9 = var8.method_1936;
    if (arg0.field_1837 !== undefined && arg0.field_1301 !== undefined && arg0.field_1838 !== undefined && arg0.field_1839 !== undefined) {
        var3 = arg0.field_1837;
        var4 = arg0.field_1301;
        var5 = arg0.field_1838;
        var6 = arg0.field_1839;
    } else if (arg0.field_1837 !== undefined && arg0.field_1521 !== undefined) {
        var3 = arg0.field_1837;
        var9(arg0.field_1521);
    } else {
        throw new Error('1220 ');
    }

    return var8;
};
