import { GameShell } from '../../../../framework/baseapp/GameShell';
import { mat4 } from '../../../../glMatrix/mat4';
import { vec3 } from '../../../../glMatrix/vec3';
import { AngleConversion } from '../../../../math/conversion/AngleConversion';
import { class_51 } from '../../../../unidentified/class_51';
import { ShakeMode } from './ShakeMode';

// 831 obf: bootstrap.cbo.a
// 831 obf: bootstrap.cbo
export class OldShake {
    // 831 obf: bootstrap.cbo._dvv
    readonly method_2388: () => number;

    // 831 obf: bootstrap.cbo._dvw
    readonly method_2389: () => number;

    // 831 obf: bootstrap.cbo._kc
    readonly method_1367: (arg0: number) => void;

    // 831 obf: bootstrap.cbo.apply
    readonly apply: (arg0: number[] | Float32Array<ArrayBufferLike>) => void;

    // 831 obf: bootstrap.cbo.<init>
    constructor(arg0: {
        // 831 obf: bootstrap._cid
        field_371: number;
        // 831 obf: bootstrap._dqh
        field_3024: number;
        // 831 obf: bootstrap._dqi
        field_3025: number;
        // 831 obf: bootstrap.position
        position: number;
        // 831 obf: bootstrap.random
        random: number;
    }) {
        const var1 = [0, 0, 1];
        const var2 = vec3.create();
        const var3 = vec3.create();
        const var4 = mat4.create();
        const var5 = class_51.field_2818;
        let var6: number;
        let var7: number;
        let var8: number;
        let var9: number;
        let var10: number;
        let var11: number;
        this.method_2388 = () => {
            return var5;
        };
        this.method_2389 = () => {
            return var6;
        };
        this.method_1367 = (arg0: number) => {
            var10 += arg0 / GameShell.field_553;
        };
        this.apply = (arg0: number[] | Float32Array<ArrayBufferLike>) => {
            let var1_2: number | undefined = undefined;

            let var2_2 = Math.sin(var10 * (var9 / 100)) * var8;
            var2_2 += Math.random() * (var11 * 2 + 1) - var11;
            const selector = var7;
            if (selector === ShakeMode.field_3016) {
                var2[0] = var2_2;
                var2[1] = 0;
                var2[2] = 0;
                mat4.translate(arg0, var2);
            } else if (selector === ShakeMode.field_3017) {
                var2[0] = 0;
                var2[1] = var2_2;
                var2[2] = 0;
                mat4.translate(arg0, var2);
            } else if (selector === ShakeMode.field_3018) {
                var2[0] = 0;
                var2[1] = 0;
                var2[2] = var2_2;
                mat4.translate(arg0, var2);
            } else if (selector === ShakeMode.field_3023) {
                var2_2 = AngleConversion.method_1630(var2_2);
                mat4.method_369(arg0, var4);
                mat4.method_368(var4, var1, var2);
                (vec3.normalize as ((arg0: typeof var2) => number[]) & typeof vec3.normalize)(var2);
                vec3.set(var2, var3);
                var3[1] = 0;
                (vec3.normalize as ((arg0: typeof var3) => number[]) & typeof vec3.normalize)(var3);
                var1_2 =
                    Math.acos(
                        (vec3.method_189 as ((arg0: typeof var3, arg1: typeof var2) => number) & typeof vec3.method_189)(var3, var2)
                    ) - var2_2;
                if (var1_2 < Math.PI / 8) {
                    var2_2 -= Math.PI / 8 - var1_2;
                }
                if (var1_2 > (3 * Math.PI) / 8) {
                    var2_2 += var1_2 - (3 * Math.PI) / 8;
                }
                mat4.method_376(arg0, var2_2);
            } else if (selector === ShakeMode.field_3022) {
                var2_2 = AngleConversion.method_1630(var2_2);
                mat4.method_377(arg0, var2_2);
            }
        };
        if (arg0.field_371 === undefined || arg0.field_3024 === undefined || arg0.field_3025 === undefined || arg0.position === undefined || arg0.random === undefined) {
            throw new Error('465 ');
        }

        var6 = arg0.field_371;
        if (arg0.field_371 === ShakeMode.field_3021) {
            throw new Error('464 ');
        }
        var7 = arg0.field_371;
        var8 = arg0.field_3024;
        var9 = arg0.field_3025;
        var10 = arg0.position;
        var11 = arg0.random;
    }
}
