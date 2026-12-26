import { mat4 } from '../../../../glMatrix/mat4';
import { vec3 } from '../../../../glMatrix/vec3';
import { AngleConversion } from '../../../../math/conversion/AngleConversion';
import { class_28 } from '../../../../unidentified/class_28';
import { ShakeMode } from './ShakeMode';

// 780 obf: bootstrap.bqh.a
// 780 obf: bootstrap.bqh
export class OldShake {
    // 780 obf: bootstrap.bqh._dtj
    readonly method_57: () => number;

    // 780 obf: bootstrap.bqh._dtl
    readonly method_58: () => number;

    // 780 obf: bootstrap.bqh._jl
    readonly method_60: (arg0: number) => void;

    // 780 obf: bootstrap.bqh.apply
    readonly apply: (arg0: number[] | Float32Array<ArrayBufferLike>) => void;

    // 780 obf: bootstrap.bqh.<init>
    constructor(arg0: {
        // 780 obf: bootstrap._chn
        field_559: number;
        // 780 obf: bootstrap._dop
        field_2918: number;
        // 780 obf: bootstrap._doq
        field_2919: number;
        // 780 obf: bootstrap.position
        position: number;
        // 780 obf: bootstrap.random
        random: number;
    }) {
        const var1 = [0, 0, 1];
        const var2 = vec3.create();
        const var3 = vec3.create();
        const var4 = mat4.create();
        const var5 = class_28.field_39;
        let var6: number;
        let var7: number;
        let var8: number;
        let var9: number;
        let var10: number;
        let var11: number;
        this.method_57 = () => {
            return var5;
        };
        this.method_58 = () => {
            return var6;
        };
        this.method_60 = (arg0: number) => {
            var10 += arg0;
        };
        this.apply = (arg0: number[] | Float32Array<ArrayBufferLike>) => {
            let var1_2: number | undefined = undefined;

            let var2_2 = Math.sin(var10 * (var9 / 100)) * var8;
            var2_2 += Math.random() * (var11 * 2 + 1) - var11;
            const selector = var7;
            if (selector === ShakeMode.field_2906) {
                var2[0] = var2_2;
                var2[1] = 0;
                var2[2] = 0;
                mat4.translate(arg0, var2);
            } else if (selector === ShakeMode.field_2907) {
                var2[0] = 0;
                var2[1] = var2_2;
                var2[2] = 0;
                mat4.translate(arg0, var2);
            } else if (selector === ShakeMode.field_2908) {
                var2[0] = 0;
                var2[1] = 0;
                var2[2] = var2_2;
                mat4.translate(arg0, var2);
            } else if (selector === ShakeMode.field_2913) {
                var2_2 = AngleConversion.method_1821(var2_2);
                mat4.method_40(arg0, var4);
                mat4.method_38(var4, var1, var2);
                (vec3.normalize as ((arg0: typeof var2) => number[]) & typeof vec3.normalize)(var2);
                vec3.set(var2, var3);
                var3[1] = 0;
                (vec3.normalize as ((arg0: typeof var3) => number[]) & typeof vec3.normalize)(var3);
                var1_2 =
                    Math.acos((vec3.method_28 as ((arg0: typeof var3, arg1: typeof var2) => number) & typeof vec3.method_28)(var3, var2)) -
                    var2_2;
                if (var1_2 < Math.PI / 8) {
                    var2_2 -= Math.PI / 8 - var1_2;
                }
                if (var1_2 > (3 * Math.PI) / 8) {
                    var2_2 += var1_2 - (3 * Math.PI) / 8;
                }
                mat4.method_47(arg0, var2_2);
            } else if (selector === ShakeMode.field_2912) {
                var2_2 = AngleConversion.method_1821(var2_2);
                mat4.method_48(arg0, var2_2);
            }
        };
        if (arg0.field_559 === undefined || arg0.field_2918 === undefined || arg0.field_2919 === undefined || arg0.position === undefined || arg0.random === undefined) {
            throw new Error('1079 ');
        }

        var6 = arg0.field_559;
        if (arg0.field_559 === ShakeMode.field_2911) {
            throw new Error('1078 ');
        }
        var7 = arg0.field_559;
        var8 = arg0.field_2918;
        var9 = arg0.field_2919;
        var10 = arg0.position;
        var11 = arg0.random;
    }
}
