import { mat4 } from '../../../../glMatrix/mat4';
import { vec3 } from '../../../../glMatrix/vec3';
import { class_28 } from '../../../../unidentified/class_28';
import { ShakeMode } from './ShakeMode';

// 780 obf: bootstrap.bga
export interface Shake {
    // 780 obf: bootstrap.bga._dtj
    method_57: () => number;

    // 780 obf: bootstrap.bga._dtl
    method_58: () => unknown;

    // 780 obf: bootstrap.bga._jl
    method_60: (arg0: number) => void;

    // 780 obf: bootstrap.bga.apply
    apply: (arg0: number[] | Float32Array<ArrayBufferLike>) => void;

    // 780 obf: bootstrap.bga._js
    method_61: (arg0: {
        // 780 obf: bootstrap._itl
        g1: () => number;

        // 780 obf: bootstrap._iun
        method_20: () => number;
    }) => void;
}

// 780 obf: bootstrap.bga.a
// 780 obf: bootstrap.bga
export const Shake = function method_4484(arg0: {
    // 780 obf: bootstrap._dto
    field_47: number;
    // 780 obf: bootstrap._chn
    field_559: number;
    // 780 obf: bootstrap._dop
    field_2918: number;
    // 780 obf: bootstrap._doq
    field_2919: number;
    // 780 obf: bootstrap._ju
    field_49: { g1: () => number; method_20: () => number };
}) {
    const var1 = vec3.create();
    const var2 = class_28.field_40;

    let var3: number;

    let var4: number;
    let var5: number;
    let var6: number;
    let var7 = 0;

    const var8: Shake = {
        // 780 obf: bootstrap.bga._dtj
        method_57(): number {
            return var2;
        },

        // 780 obf: bootstrap.bga._dtl
        method_58() {
            return var3;
        },

        // 780 obf: bootstrap.bga._jl
        method_60(arg0: number): void {
            var7 += var6 * arg0;
        },

        // 780 obf: bootstrap.bga.apply
        apply(arg0: number[] | Float32Array<ArrayBufferLike>): void {
            const var1_2 = Math.sin(var7) * var5;
            const selector = var4;
            if (selector === ShakeMode.field_2906) {
                var1[0] = var1_2;
                var1[1] = 0;
                var1[2] = 0;
                mat4.translate(arg0, var1);
            } else if (selector === ShakeMode.field_2907) {
                var1[0] = 0;
                var1[1] = var1_2;
                var1[2] = 0;
                mat4.translate(arg0, var1);
            } else if (selector === ShakeMode.field_2908) {
                var1[0] = 0;
                var1[1] = 0;
                var1[2] = var1_2;
                mat4.translate(arg0, var1);
            } else if (selector === ShakeMode.field_2909) {
                mat4.method_47(arg0, var1_2);
            } else if (selector === ShakeMode.field_2910) {
                mat4.method_48(arg0, var1_2);
            } else if (selector === ShakeMode.field_2911) {
                mat4.method_49(arg0, var1_2);
            }
        },

        // 780 obf: bootstrap.bga._js
        method_61(arg0): void {
            var4 = arg0.g1();
            var5 = arg0.method_20();
            var6 = arg0.method_20();
        }
    };
    const var9 = var8.method_61;
    if (arg0.field_47 !== undefined && arg0.field_559 !== undefined && arg0.field_2918 !== undefined && arg0.field_2919 !== undefined) {
        var3 = arg0.field_47;
        var4 = arg0.field_559;
        var5 = arg0.field_2918;
        var6 = arg0.field_2919;
    } else if (arg0.field_47 !== undefined && arg0.field_49 !== undefined) {
        var3 = arg0.field_47;
        var9(arg0.field_49);
    } else {
        throw new Error('1100 ');
    }

    return var8;
};
