import { GameShell } from '../../../../framework/baseapp/GameShell';
import { mat4 } from '../../../../glMatrix/mat4';
import { vec3 } from '../../../../glMatrix/vec3';
import { AngleConversion } from '../../../../math/conversion/AngleConversion';
import { class_19 } from '../../../../unidentified/class_19';
import { ShakeMode } from './ShakeMode';

// 822 obf: bootstrap.ry.a
// 822 obf: bootstrap.ry
export class OldShake {
    // 822 obf: bootstrap.ry._dvt
    readonly method_1934: () => number;

    // 822 obf: bootstrap.ry._dvv
    readonly method_1935: () => number;

    // 822 obf: bootstrap.ry._kd
    readonly method_1052: (arg0: number) => void;

    // 822 obf: bootstrap.ry.apply
    apply: (arg0: number[] | Float32Array<ArrayBufferLike>) => void;

    // 822 obf: bootstrap.ry.<init>
    constructor(arg0: {
        // 822 obf: bootstrap._chf
        field_1301: number;
        // 822 obf: bootstrap._dqk
        field_1838: number;
        // 822 obf: bootstrap._dql
        field_1839: number;
        // 822 obf: bootstrap.position
        position: number;
        // 822 obf: bootstrap.random
        random: number;
    }) {
        const var1 = [0, 0, 1];
        const var2 = vec3.create();
        const var3 = vec3.create();
        const var4 = mat4.create();
        const var5 = class_19.field_1834;
        let var6: number;
        let var7: number;
        let var8: number;
        let var9: number;
        let var10: number;
        let var11: number;
        this.method_1934 = () => {
            return var5;
        };
        this.method_1935 = () => {
            return var6;
        };
        this.method_1052 = (arg0: number) => {
            var10 += arg0 / GameShell.field_1006;
        };
        this.apply = (arg0: number[] | Float32Array<ArrayBufferLike>) => {
            let var1_2: number | undefined = undefined;

            let var2_2 = Math.sin(var10 * (var9 / 100)) * var8;
            var2_2 += Math.random() * (var11 * 2 + 1) - var11;
            const selector = var7;
            if (selector === ShakeMode.field_1826) {
                var2[0] = var2_2;
                var2[1] = 0;
                var2[2] = 0;
                mat4.translate(arg0, var2);
            } else if (selector === ShakeMode.field_1827) {
                var2[0] = 0;
                var2[1] = var2_2;
                var2[2] = 0;
                mat4.translate(arg0, var2);
            } else if (selector === ShakeMode.field_1828) {
                var2[0] = 0;
                var2[1] = 0;
                var2[2] = var2_2;
                mat4.translate(arg0, var2);
            } else if (selector === ShakeMode.field_1833) {
                var2_2 = AngleConversion.method_1603(var2_2);
                mat4.method_245(arg0, var4);
                mat4.method_243(var4, var1, var2);
                (vec3.normalize as ((arg0: typeof var2) => number[]) & typeof vec3.normalize)(var2);
                vec3.set(var2, var3);
                var3[1] = 0;
                (vec3.normalize as ((arg0: typeof var3) => number[]) & typeof vec3.normalize)(var3);
                var1_2 =
                    Math.acos(
                        (vec3.method_231 as ((arg0: typeof var3, arg1: typeof var2) => number) & typeof vec3.method_231)(var3, var2)
                    ) - var2_2;
                if (var1_2 < Math.PI / 8) {
                    var2_2 -= Math.PI / 8 - var1_2;
                }
                if (var1_2 > (3 * Math.PI) / 8) {
                    var2_2 += var1_2 - (3 * Math.PI) / 8;
                }
                mat4.method_252(arg0, var2_2);
            } else if (selector === ShakeMode.field_1832) {
                var2_2 = AngleConversion.method_1603(var2_2);
                mat4.method_253(arg0, var2_2);
            }
        };
        if (arg0.field_1301 === undefined || arg0.field_1838 === undefined || arg0.field_1839 === undefined || arg0.position === undefined || arg0.random === undefined) {
            throw new Error('1202 ');
        }

        var6 = arg0.field_1301;
        if (arg0.field_1301 === ShakeMode.field_1831) {
            throw new Error('1201 ');
        }
        var7 = arg0.field_1301;
        var8 = arg0.field_1838;
        var9 = arg0.field_1839;
        var10 = arg0.position;
        var11 = arg0.random;
    }
}
