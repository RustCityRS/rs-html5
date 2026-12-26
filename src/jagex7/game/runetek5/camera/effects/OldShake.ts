import { mat4 } from '../../../../glMatrix/mat4';
import { vec3 } from '../../../../glMatrix/vec3';
import { AngleConversion } from '../../../../math/conversion/AngleConversion';
import { class_25 } from '../../../../unidentified/class_25';
import { ShakeMode } from './ShakeMode';

// 783 obf: bootstrap.er.a
// 783 obf: bootstrap.er
export class OldShake {
    // 783 obf: bootstrap.er._dso
    readonly method_1495: () => number;

    // 783 obf: bootstrap.er._dsq
    readonly method_1496: () => number;

    // 783 obf: bootstrap.er._jq
    readonly method_1497: (arg0: number) => void;

    // 783 obf: bootstrap.er.apply
    readonly apply: (arg0: number[] | Float32Array<ArrayBufferLike>) => void;

    // 783 obf: bootstrap.er.<init>
    constructor(arg0: {
        // 783 obf: bootstrap._chf
        field_559: number;
        // 783 obf: bootstrap._dnq
        field_1516: number;
        // 783 obf: bootstrap._dnr
        field_1517: number;
        // 783 obf: bootstrap.position
        position: number;
        // 783 obf: bootstrap.random
        random: number;
    }) {
        const var1 = [0, 0, 1];
        const var2 = vec3.create();
        const var3 = vec3.create();
        const var4 = mat4.create();
        const var5 = class_25.field_1504;
        let var6: number;
        let var7: number;
        let var8: number;
        let var9: number;
        let var10: number;
        let var11: number;
        this.method_1495 = () => {
            return var5;
        };
        this.method_1496 = () => {
            return var6;
        };
        this.method_1497 = (arg0: number) => {
            var10 += arg0;
        };
        this.apply = (arg0: number[] | Float32Array<ArrayBufferLike>) => {
            let var1_2: number | undefined = undefined;

            let var2_2 = Math.sin(var10 * (var9 / 100)) * var8;
            var2_2 += Math.random() * (var11 * 2 + 1) - var11;
            const selector = var7;
            if (selector === ShakeMode.field_1507) {
                var2[0] = var2_2;
                var2[1] = 0;
                var2[2] = 0;
                mat4.translate(arg0, var2);
            } else if (selector === ShakeMode.field_1508) {
                var2[0] = 0;
                var2[1] = var2_2;
                var2[2] = 0;
                mat4.translate(arg0, var2);
            } else if (selector === ShakeMode.field_1509) {
                var2[0] = 0;
                var2[1] = 0;
                var2[2] = var2_2;
                mat4.translate(arg0, var2);
            } else if (selector === ShakeMode.field_1514) {
                var2_2 = AngleConversion.method_1326(var2_2);
                mat4.method_609(arg0, var4);
                mat4.method_594(var4, var1, var2);
                (vec3.normalize as ((arg0: typeof var2) => number[]) & typeof vec3.normalize)(var2);
                vec3.set(var2, var3);
                var3[1] = 0;
                (vec3.normalize as ((arg0: typeof var3) => number[]) & typeof vec3.normalize)(var3);
                var1_2 =
                    Math.acos(
                        (vec3.method_602 as ((arg0: typeof var3, arg1: typeof var2) => number) & typeof vec3.method_602)(var3, var2)
                    ) - var2_2;
                if (var1_2 < Math.PI / 8) {
                    var2_2 -= Math.PI / 8 - var1_2;
                }
                if (var1_2 > (3 * Math.PI) / 8) {
                    var2_2 += var1_2 - (3 * Math.PI) / 8;
                }
                mat4.method_616(arg0, var2_2);
            } else if (selector === ShakeMode.field_1513) {
                var2_2 = AngleConversion.method_1326(var2_2);
                mat4.method_617(arg0, var2_2);
            }
        };
        if (arg0.field_559 === undefined || arg0.field_1516 === undefined || arg0.field_1517 === undefined || arg0.position === undefined || arg0.random === undefined) {
            throw new Error('1356 ');
        }

        var6 = arg0.field_559;
        if (arg0.field_559 === ShakeMode.field_1512) {
            throw new Error('1355 ');
        }
        var7 = arg0.field_559;
        var8 = arg0.field_1516;
        var9 = arg0.field_1517;
        var10 = arg0.position;
        var11 = arg0.random;
    }
}
