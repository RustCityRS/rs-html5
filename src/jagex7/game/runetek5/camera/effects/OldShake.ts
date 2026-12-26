import { GameShell } from '../../../../framework/baseapp/GameShell';
import { mat4 } from '../../../../glMatrix/mat4';
import { vec3 } from '../../../../glMatrix/vec3';
import { AngleConversion } from '../../../../math/conversion/AngleConversion';
import { class_35 } from '../../../../unidentified/class_35';
import { ShakeMode } from './ShakeMode';

// 854 obf: bootstrap.oy.a
// 854 obf: bootstrap.oy
export class OldShake {
    // 854 obf: bootstrap.oy._dtf
    readonly method_2353: () => number;

    // 854 obf: bootstrap.oy._dth
    readonly method_2354: () => number;

    // 854 obf: bootstrap.oy._kf
    readonly method_87: (arg0: number) => void;

    // 854 obf: bootstrap.oy.apply
    readonly apply: (arg0: number[] | Float32Array<ArrayBufferLike>) => void;

    // 854 obf: bootstrap.oy.<init>
    constructor(arg0: {
        // 854 obf: bootstrap._cho
        field_1066: number;
        // 854 obf: bootstrap._dob
        field_1569: number;
        // 854 obf: bootstrap._doc
        field_2928: number;
        // 854 obf: bootstrap.position
        position: number;
        // 854 obf: bootstrap.random
        random: number;
    }) {
        const var1 = [0, 0, 1];
        const var2 = vec3.create();
        const var3 = vec3.create();
        const var4 = mat4.create();
        const var5 = class_35.field_2724;
        let var6: number;
        let var7: number;
        let var8: number;
        let var9: number;
        let var10: number;
        let var11: number;
        this.method_2353 = () => {
            return var5;
        };
        this.method_2354 = () => {
            return var6;
        };
        this.method_87 = (arg0: number) => {
            var10 += arg0 / GameShell.field_1329;
        };
        this.apply = (arg0: number[] | Float32Array<ArrayBufferLike>) => {
            let var1_2: number | undefined = undefined;

            let var2_2 = Math.sin(var10 * (var9 / 100)) * var8;
            var2_2 += Math.random() * (var11 * 2 + 1) - var11;
            const selector = var7;
            if (selector === ShakeMode.field_2912) {
                var2[0] = var2_2;
                var2[1] = 0;
                var2[2] = 0;
                mat4.translate(arg0, var2);
            } else if (selector === ShakeMode.field_2913) {
                var2[0] = 0;
                var2[1] = var2_2;
                var2[2] = 0;
                mat4.translate(arg0, var2);
            } else if (selector === ShakeMode.field_2914) {
                var2[0] = 0;
                var2[1] = 0;
                var2[2] = var2_2;
                mat4.translate(arg0, var2);
            } else if (selector === ShakeMode.field_2919) {
                var2_2 = AngleConversion.method_1848(var2_2);
                mat4.method_42(arg0, var4);
                mat4.method_40(var4, var1, var2);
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
                mat4.method_49(arg0, var2_2);
            } else if (selector === ShakeMode.field_2918) {
                var2_2 = AngleConversion.method_1848(var2_2);
                mat4.method_50(arg0, var2_2);
            }
        };
        if (arg0.field_1066 === undefined || arg0.field_1569 === undefined || arg0.field_2928 === undefined || arg0.position === undefined || arg0.random === undefined) {
            throw new Error('1466 ');
        }

        var6 = arg0.field_1066;
        if (arg0.field_1066 === ShakeMode.field_2917) {
            throw new Error('1465 ');
        }
        var7 = arg0.field_1066;
        var8 = arg0.field_1569;
        var9 = arg0.field_2928;
        var10 = arg0.position;
        var11 = arg0.random;
    }
}
