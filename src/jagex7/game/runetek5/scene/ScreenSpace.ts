import type { World } from './World';
import { mat4 } from '../../../glMatrix/mat4';

// 855 obf: bootstrap.brk.c
// 855 obf: bootstrap.brk
export class ScreenSpace {
    // 855 obf: bootstrap.brk.b
    static readonly #field_6352 = new Float32Array(4);

    // 855 obf: bootstrap.brk.a
    static readonly #field_6353 = mat4.create();

    private constructor() {}

    // 855 obf: bootstrap.brk._mqb
    static method_3662(arg0: number[], arg1: World, arg2?: boolean): undefined {
        if (arg1 === null) {
            arg0[0] = arg0[1] = arg0[2] = -1;
            return;
        }
        ScreenSpace.#field_6352[0] = arg0[0];
        ScreenSpace.#field_6352[1] = arg0[1];
        ScreenSpace.#field_6352[2] = arg0[2];
        ScreenSpace.#field_6352[3] = 1;
        const var1 = arg1.method_1325();
        const var2 = arg1.method_3664();
        const var3 = var1[14] + var1[2] * arg0[0] + var1[6] * arg0[1] + var1[10] * arg0[2];
        mat4.method_336(var2, ScreenSpace.#field_6352);
        arg0[0] = ScreenSpace.#field_6352[0] / ScreenSpace.#field_6352[3];
        arg0[1] = -ScreenSpace.#field_6352[1] / ScreenSpace.#field_6352[3];
        arg0[2] = arg2 ? -var3 : var3;
    }

    // 855 obf: bootstrap.brk._mqc
    static method_3663(arg0: ArrayLike<number>): boolean {
        if (arg0[0] < -1 || arg0[0] > 1 || arg0[1] < -1 || arg0[1] > 1 || arg0[2] > 0) {
            return false;
        }
        return true;
    }
}
