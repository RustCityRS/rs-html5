import type { World } from './World';
import { mat4 } from '../../../glMatrix/mat4';

// 783 obf: bootstrap.bcf.c
// 783 obf: bootstrap.bcf
export class ScreenSpace {
    // 783 obf: bootstrap.bcf.b
    static readonly #field_5545 = new Float32Array(4);

    // 783 obf: bootstrap.bcf.a
    static readonly #field_5546 = mat4.create();

    private constructor() {}

    // 783 obf: bootstrap.bcf._mba
    static method_2271(arg0: number[], arg1: World, arg2?: boolean): undefined {
        if (arg1 === null) {
            arg0[0] = arg0[1] = arg0[2] = -1;
            return;
        }
        ScreenSpace.#field_5545[0] = arg0[0];
        ScreenSpace.#field_5545[1] = arg0[1];
        ScreenSpace.#field_5545[2] = arg0[2];
        ScreenSpace.#field_5545[3] = 1;
        const var1 = arg1.method_2273();
        const var2 = arg1.method_2274();
        const var3 = var1[14] + var1[2] * arg0[0] + var1[6] * arg0[1] + var1[10] * arg0[2];
        mat4.method_608(var2, ScreenSpace.#field_5545);
        arg0[0] = ScreenSpace.#field_5545[0] / ScreenSpace.#field_5545[3];
        arg0[1] = -ScreenSpace.#field_5545[1] / ScreenSpace.#field_5545[3];
        arg0[2] = arg2 ? -var3 : var3;
    }

    // 783 obf: bootstrap.bcf._mbc
    static method_2272(arg0: ArrayLike<number>): boolean {
        if (arg0[0] < -1 || arg0[0] > 1 || arg0[1] < -1 || arg0[1] > 1) {
            return false;
        }
        return true;
    }
}
