import type { World } from './World';
import { mat4 } from '../../../glMatrix/mat4';

// 780 obf: bootstrap.mo.c
// 780 obf: bootstrap.mo
export class ScreenSpace {
    // 780 obf: bootstrap.mo.b
    static readonly #field_5715 = new Float32Array(4);

    // 780 obf: bootstrap.mo.a
    static readonly #field_5716 = mat4.create();

    private constructor() {}

    // 780 obf: bootstrap.mo._mbp
    static method_2844(arg0: number[], arg1: World, arg2?: boolean): undefined {
        if (arg1 === null) {
            arg0[0] = arg0[1] = arg0[2] = -1;
            return;
        }
        ScreenSpace.#field_5715[0] = arg0[0];
        ScreenSpace.#field_5715[1] = arg0[1];
        ScreenSpace.#field_5715[2] = arg0[2];
        ScreenSpace.#field_5715[3] = 1;
        const var1 = arg1.method_2846();
        const var2 = arg1.method_2847();
        const var3 = var1[14] + var1[2] * arg0[0] + var1[6] * arg0[1] + var1[10] * arg0[2];
        mat4.method_35(var2, ScreenSpace.#field_5715);
        arg0[0] = ScreenSpace.#field_5715[0] / ScreenSpace.#field_5715[3];
        arg0[1] = -ScreenSpace.#field_5715[1] / ScreenSpace.#field_5715[3];
        arg0[2] = arg2 ? -var3 : var3;
    }

    // 780 obf: bootstrap.mo._mbr
    static method_2845(arg0: ArrayLike<number>): boolean {
        if (arg0[0] < -1 || arg0[0] > 1 || arg0[1] < -1 || arg0[1] > 1) {
            return false;
        }
        return true;
    }
}
