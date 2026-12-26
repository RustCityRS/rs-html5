import { GameShell } from '../../../../framework/baseapp/GameShell';
import { mat4 } from '../../../../glMatrix/mat4';
import { vec3 } from '../../../../glMatrix/vec3';
import { AngleConversion } from '../../../../math/conversion/AngleConversion';
import { class_108 } from '../../../../unidentified/class_108';
import { ShakeMode } from './ShakeMode';

// 855 obf: bootstrap.qb.a
// 855 obf: bootstrap.qb
export class OldShake {
    // 855 obf: bootstrap.qb._dss
    readonly method_354: () => number;

    // 855 obf: bootstrap.qb._dsu
    readonly method_355: () => number;

    // 855 obf: bootstrap.qb._jz
    readonly method_356: (arg0: number) => void;

    // 855 obf: bootstrap.qb.apply
    readonly apply: (arg0: number[] | Float32Array<ArrayBufferLike>) => void;

    // 855 obf: bootstrap.qb.<init>
    constructor(arg0: {
        // 855 obf: bootstrap._chb
        field_598: number;
        // 855 obf: bootstrap._dni
        field_599: number;
        // 855 obf: bootstrap._dnk
        field_600: number;
        // 855 obf: bootstrap.position
        position: number;
        // 855 obf: bootstrap.random
        random: number;
    }) {
        const var1 = [0, 0, 1];
        const var2 = vec3.create();
        const var3 = vec3.create();
        const var4 = mat4.create();
        const var5 = class_108.field_443;
        let var6: number;
        let var7: number;
        let var8: number;
        let var9: number;
        let var10: number;
        let var11: number;
        this.method_354 = () => {
            return var5;
        };
        this.method_355 = () => {
            return var6;
        };
        this.method_356 = (arg0: number) => {
            var10 += arg0 / GameShell.field_583;
        };
        this.apply = (arg0: number[] | Float32Array<ArrayBufferLike>) => {
            let var1_2: number | undefined = undefined;

            let var2_2 = Math.sin(var10 * (var9 / 100)) * var8;
            var2_2 += Math.random() * (var11 * 2 + 1) - var11;
            const selector = var7;
            if (selector === ShakeMode.field_435) {
                var2[0] = var2_2;
                var2[1] = 0;
                var2[2] = 0;
                mat4.translate(arg0, var2);
            } else if (selector === ShakeMode.field_436) {
                var2[0] = 0;
                var2[1] = var2_2;
                var2[2] = 0;
                mat4.translate(arg0, var2);
            } else if (selector === ShakeMode.field_437) {
                var2[0] = 0;
                var2[1] = 0;
                var2[2] = var2_2;
                mat4.translate(arg0, var2);
            } else if (selector === ShakeMode.field_442) {
                var2_2 = AngleConversion.method_311(var2_2);
                mat4.method_337(arg0, var4);
                mat4.method_322(var4, var1, var2);
                (vec3.normalize as ((arg0: typeof var2) => number[]) & typeof vec3.normalize)(var2);
                vec3.set(var2, var3);
                var3[1] = 0;
                (vec3.normalize as ((arg0: typeof var3) => number[]) & typeof vec3.normalize)(var3);
                var1_2 =
                    Math.acos(
                        (vec3.method_330 as ((arg0: typeof var3, arg1: typeof var2) => number) & typeof vec3.method_330)(var3, var2)
                    ) - var2_2;
                if (var1_2 < Math.PI / 8) {
                    var2_2 -= Math.PI / 8 - var1_2;
                }
                if (var1_2 > (3 * Math.PI) / 8) {
                    var2_2 += var1_2 - (3 * Math.PI) / 8;
                }
                mat4.method_344(arg0, var2_2);
            } else if (selector === ShakeMode.field_441) {
                var2_2 = AngleConversion.method_311(var2_2);
                mat4.method_345(arg0, var2_2);
            }
        };
        if (arg0.field_598 === undefined || arg0.field_599 === undefined || arg0.field_600 === undefined || arg0.position === undefined || arg0.random === undefined) {
            throw new Error('1257 ');
        }

        var6 = arg0.field_598;
        if (arg0.field_598 === ShakeMode.field_440) {
            throw new Error('1256 ');
        }
        var7 = arg0.field_598;
        var8 = arg0.field_599;
        var9 = arg0.field_600;
        var10 = arg0.position;
        var11 = arg0.random;
    }
}
