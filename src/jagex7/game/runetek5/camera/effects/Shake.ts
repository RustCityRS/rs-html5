import { mat4 } from '../../../../glMatrix/mat4';
import { vec3 } from '../../../../glMatrix/vec3';
import { class_25 } from '../../../../unidentified/class_25';
import { ShakeMode } from './ShakeMode';

// 783 obf: bootstrap.bxm
export interface Shake {
    // 783 obf: bootstrap.bxm._dso
    method_1495: () => number;

    // 783 obf: bootstrap.bxm._dsq
    method_1496: () => unknown;

    // 783 obf: bootstrap.bxm._jq
    method_1497: (arg0: number) => void;

    // 783 obf: bootstrap.bxm.apply
    apply: (arg0: number[] | Float32Array<ArrayBufferLike>) => void;

    // 783 obf: bootstrap.bxm._jw
    method_1498: (arg0: {
        // 783 obf: bootstrap._itb
        g1: () => number;

        // 783 obf: bootstrap._iuc
        method_481: () => number;
    }) => void;
}

// 783 obf: bootstrap.bxm.a
// 783 obf: bootstrap.bxm
export const Shake = (arg0: {
    // 783 obf: bootstrap._dsu
    field_1515: number;
    // 783 obf: bootstrap._chf
    field_559: number;
    // 783 obf: bootstrap._dnq
    field_1516: number;
    // 783 obf: bootstrap._dnr
    field_1517: number;
    // 783 obf: bootstrap._jz
    field_1518?: { g1: () => number; method_481: () => number };
}) => {
    const var1 = vec3.create();
    const var2 = class_25.field_1505;

    let var3: number;

    let var4: number;
    let var5: number;
    let var6: number;
    let var7 = 0;

    const var8: Shake = {
        // 783 obf: bootstrap.bxm._dso
        method_1495(): number {
            return var2;
        },

        // 783 obf: bootstrap.bxm._dsq
        method_1496() {
            return var3;
        },

        // 783 obf: bootstrap.bxm._jq
        method_1497(arg0: number): void {
            var7 += var6 * arg0;
        },

        // 783 obf: bootstrap.bxm.apply
        apply(arg0: number[] | Float32Array<ArrayBufferLike>): void {
            const var1_2 = Math.sin(var7) * var5;
            const selector = var4;
            if (selector === ShakeMode.field_1507) {
                var1[0] = var1_2;
                var1[1] = 0;
                var1[2] = 0;
                mat4.translate(arg0, var1);
            } else if (selector === ShakeMode.field_1508) {
                var1[0] = 0;
                var1[1] = var1_2;
                var1[2] = 0;
                mat4.translate(arg0, var1);
            } else if (selector === ShakeMode.field_1509) {
                var1[0] = 0;
                var1[1] = 0;
                var1[2] = var1_2;
                mat4.translate(arg0, var1);
            } else if (selector === ShakeMode.field_1510) {
                mat4.method_616(arg0, var1_2);
            } else if (selector === ShakeMode.field_1511) {
                mat4.method_617(arg0, var1_2);
            } else if (selector === ShakeMode.field_1512) {
                mat4.method_618(arg0, var1_2);
            }
        },

        // 783 obf: bootstrap.bxm._jw
        method_1498(arg0): void {
            var4 = arg0.g1();
            var5 = arg0.method_481();
            var6 = arg0.method_481();
        }
    };
    const var9 = var8.method_1498;
    if (arg0.field_1515 !== undefined && arg0.field_559 !== undefined && arg0.field_1516 !== undefined && arg0.field_1517 !== undefined) {
        var3 = arg0.field_1515;
        var4 = arg0.field_559;
        var5 = arg0.field_1516;
        var6 = arg0.field_1517;
    } else if (arg0.field_1515 !== undefined && arg0.field_1518 !== undefined) {
        var3 = arg0.field_1515;
        var9(arg0.field_1518);
    } else {
        throw new Error('1377 ');
    }

    return var8;
};
