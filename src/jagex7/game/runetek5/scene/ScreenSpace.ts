import type { World } from './World';
import { mat4 } from '../../../glMatrix/mat4';

// 854 obf: bootstrap.bzf.c
// 854 obf: bootstrap.bzf
export class ScreenSpace {
    // 854 obf: bootstrap.bzf.b
    static readonly #field_5742 = new Float32Array(4);

    // 854 obf: bootstrap.bzf.a
    static readonly #field_5743 = mat4.create();

    private constructor() {}

    // 854 obf: bootstrap.bzf._mpp
    static method_2089(arg0: number[], arg1: World, arg2?: boolean): undefined {
        if (arg1 === null) {
            arg0[0] = arg0[1] = arg0[2] = -1;
            return;
        }
        ScreenSpace.#field_5742[0] = arg0[0];
        ScreenSpace.#field_5742[1] = arg0[1];
        ScreenSpace.#field_5742[2] = arg0[2];
        ScreenSpace.#field_5742[3] = 1;
        const var1 = arg1.method_2091();
        const var2 = arg1.method_2092();
        const var3 = var1[14] + var1[2] * arg0[0] + var1[6] * arg0[1] + var1[10] * arg0[2];
        mat4.method_35(var2, ScreenSpace.#field_5742);
        arg0[0] = ScreenSpace.#field_5742[0] / ScreenSpace.#field_5742[3];
        arg0[1] = -ScreenSpace.#field_5742[1] / ScreenSpace.#field_5742[3];
        arg0[2] = arg2 ? -var3 : var3;
    }

    // 854 obf: bootstrap.bzf._mpq
    static method_2090(arg0: ArrayLike<number>): boolean {
        if (arg0[0] < -1 || arg0[0] > 1 || arg0[1] < -1 || arg0[1] > 1 || arg0[2] > 0) {
            return false;
        }
        return true;
    }
}
