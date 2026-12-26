import { GameShell } from '../../../../framework/baseapp/GameShell';
import { mat4 } from '../../../../glMatrix/mat4';
import { vec3 } from '../../../../glMatrix/vec3';
import { CameraEffectType } from './CameraEffectType';
import { ShakeMode } from './ShakeMode';

// 858 obf: bootstrap.bzu
export interface Shake {
    // 858 obf: bootstrap.bzu._dtl
    method_2259: () => number;

    // 858 obf: bootstrap.bzu._dtm
    method_2260: () => unknown;

    // 858 obf: bootstrap.bzu._jp
    update: (arg0: number) => void;

    // 858 obf: bootstrap.bzu.apply
    apply: (arg0: number[] | Float32Array<ArrayBufferLike>) => void;

    // 858 obf: bootstrap.bzu._jz
    method_1457: (arg0: {
        // 858 obf: bootstrap._jed
        g1: () => number;

        // 858 obf: bootstrap._jfe
        gFloat: () => number;
    }) => void;
}

// 858 obf: bootstrap.bzu.a
// 858 obf: bootstrap.bzu
export const Shake = (arg0: {
    // 858 obf: bootstrap._dto
    field_1963: number;
    // 858 obf: bootstrap._cin
    field_938: number;
    // 858 obf: bootstrap._doi
    field_1399: number;
    // 858 obf: bootstrap._doj
    field_1964: number;
    // 858 obf: bootstrap._kb
    field_853?: { g1: () => number; gFloat: () => number };
}) => {
    const var1 = vec3.create();
    const var2 = CameraEffectType.SHAKE;

    let var3: number;

    let var4: number;
    let var5: number;
    let var6: number;
    let var7 = 0;

    const var8: Shake = {
        // 858 obf: bootstrap.bzu._dtl
        method_2259(): number {
            return var2;
        },

        // 858 obf: bootstrap.bzu._dtm
        method_2260() {
            return var3;
        },

        // 858 obf: bootstrap.bzu._jp
        update(arg0: number): void {
            var7 += (var6 * arg0) / GameShell.field_916;
        },

        // 858 obf: bootstrap.bzu.apply
        apply(arg0: number[] | Float32Array<ArrayBufferLike>): void {
            const var1_2 = Math.sin(var7) * var5;
            const selector = var4;
            if (selector === ShakeMode.TRANSLATE_X) {
                var1[0] = var1_2;
                var1[1] = 0;
                var1[2] = 0;
                mat4.translate(arg0, var1);
            } else if (selector === ShakeMode.TRANSLATE_Y) {
                var1[0] = 0;
                var1[1] = var1_2;
                var1[2] = 0;
                mat4.translate(arg0, var1);
            } else if (selector === ShakeMode.TRANSLATE_Z) {
                var1[0] = 0;
                var1[1] = 0;
                var1[2] = var1_2;
                mat4.translate(arg0, var1);
            } else if (selector === ShakeMode.ROTATE_X) {
                mat4.rotateX(arg0, var1_2);
            } else if (selector === ShakeMode.ROTATE_Y) {
                mat4.rotateY(arg0, var1_2);
            } else if (selector === ShakeMode.ROTATE_Z) {
                mat4.rotateZ(arg0, var1_2);
            }
        },

        // 858 obf: bootstrap.bzu._jz
        method_1457(arg0): void {
            var4 = arg0.g1();
            var5 = arg0.gFloat();
            var6 = arg0.gFloat();
        }
    };
    const var9 = var8.method_1457;
    if (arg0.field_1963 !== undefined && arg0.field_938 !== undefined && arg0.field_1399 !== undefined && arg0.field_1964 !== undefined) {
        var3 = arg0.field_1963;
        var4 = arg0.field_938;
        var5 = arg0.field_1399;
        var6 = arg0.field_1964;
    } else if (arg0.field_1963 !== undefined && arg0.field_853 !== undefined) {
        var3 = arg0.field_1963;
        var9(arg0.field_853);
    } else {
        throw new Error('1348 ');
    }

    return var8;
};
