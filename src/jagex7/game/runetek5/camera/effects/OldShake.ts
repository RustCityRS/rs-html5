import { mat4 } from '../../../../glMatrix/mat4';
import { vec3 } from '../../../../glMatrix/vec3';
import { AngleConversion } from '../../../../math/conversion/AngleConversion';
import { class_169 } from '../../../../unidentified/class_169';
import { ShakeMode } from './ShakeMode';

// 789 obf: bootstrap.dv.a
// 789 obf: bootstrap.dv
export class OldShake {
    // 789 obf: bootstrap.dv._dtz
    readonly method_2970: () => number;

    // 789 obf: bootstrap.dv._dua
    readonly method_2971: () => number;

    // 789 obf: bootstrap.dv._jw
    readonly method_1512: (arg0: number) => void;

    // 789 obf: bootstrap.dv.apply
    readonly apply: (arg0: number[] | Float32Array<ArrayBufferLike>) => void;

    // 789 obf: bootstrap.dv.<init>
    constructor(arg0: {
        // 789 obf: bootstrap._cho
        field_1177: number;
        // 789 obf: bootstrap._dou
        field_3341: number;
        // 789 obf: bootstrap._dow
        field_3342: number;
        // 789 obf: bootstrap.position
        position: number;
        // 789 obf: bootstrap.random
        random: number;
    }) {
        const var1 = [0, 0, 1];
        const var2 = vec3.create();
        const var3 = vec3.create();
        const var4 = mat4.create();
        const var5 = class_169.field_3337;
        let var6: number;
        let var7: number;
        let var8: number;
        let var9: number;
        let var10: number;
        let var11: number;
        this.method_2970 = () => {
            return var5;
        };
        this.method_2971 = () => {
            return var6;
        };
        this.method_1512 = (arg0: number) => {
            var10 += arg0;
        };
        this.apply = (arg0: number[] | Float32Array<ArrayBufferLike>) => {
            let var1_2: number | undefined = undefined;

            let var2_2 = Math.sin(var10 * (var9 / 100)) * var8;
            var2_2 += Math.random() * (var11 * 2 + 1) - var11;
            const selector = var7;
            if (selector === ShakeMode.field_3303) {
                var2[0] = var2_2;
                var2[1] = 0;
                var2[2] = 0;
                mat4.translate(arg0, var2);
            } else if (selector === ShakeMode.field_3304) {
                var2[0] = 0;
                var2[1] = var2_2;
                var2[2] = 0;
                mat4.translate(arg0, var2);
            } else if (selector === ShakeMode.field_3305) {
                var2[0] = 0;
                var2[1] = 0;
                var2[2] = var2_2;
                mat4.translate(arg0, var2);
            } else if (selector === ShakeMode.field_3310) {
                var2_2 = AngleConversion.method_1577(var2_2);
                mat4.method_416(arg0, var4);
                mat4.method_414(var4, var1, var2);
                (vec3.normalize as ((arg0: typeof var2) => number[]) & typeof vec3.normalize)(var2);
                vec3.set(var2, var3);
                var3[1] = 0;
                (vec3.normalize as ((arg0: typeof var3) => number[]) & typeof vec3.normalize)(var3);
                var1_2 =
                    Math.acos(
                        (vec3.method_375 as ((arg0: typeof var3, arg1: typeof var2) => number) & typeof vec3.method_375)(var3, var2)
                    ) - var2_2;
                if (var1_2 < Math.PI / 8) {
                    var2_2 -= Math.PI / 8 - var1_2;
                }
                if (var1_2 > (3 * Math.PI) / 8) {
                    var2_2 += var1_2 - (3 * Math.PI) / 8;
                }
                mat4.method_423(arg0, var2_2);
            } else if (selector === ShakeMode.field_3309) {
                var2_2 = AngleConversion.method_1577(var2_2);
                mat4.method_424(arg0, var2_2);
            }
        };
        if (arg0.field_1177 === undefined || arg0.field_3341 === undefined || arg0.field_3342 === undefined || arg0.position === undefined || arg0.random === undefined) {
            throw new Error('894 ');
        }

        var6 = arg0.field_1177;
        if (arg0.field_1177 === ShakeMode.field_3308) {
            throw new Error('893 ');
        }
        var7 = arg0.field_1177;
        var8 = arg0.field_3341;
        var9 = arg0.field_3342;
        var10 = arg0.position;
        var11 = arg0.random;
    }
}
