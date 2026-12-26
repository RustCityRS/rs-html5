import type { World } from './World';
import { mat4 } from '../../../glMatrix/mat4';

// 858 obf: bootstrap.bia.c
// 858 obf: bootstrap.bia
export class ScreenSpace {
    // 858 obf: bootstrap.bia.b
    static readonly #field_4149 = new Float32Array(4);

    // 858 obf: bootstrap.bia.a
    static readonly #field_4150 = mat4.create();

    private constructor() {}

    // 858 obf: bootstrap.bia._mpv
    static method_2032(arg0: number[], arg1: World, arg2?: boolean): undefined {
        if (arg1 === null) {
            arg0[0] = arg0[1] = arg0[2] = -1;
            return;
        }
        ScreenSpace.#field_4149[0] = arg0[0];
        ScreenSpace.#field_4149[1] = arg0[1];
        ScreenSpace.#field_4149[2] = arg0[2];
        ScreenSpace.#field_4149[3] = 1;
        const var1 = arg1.method_2034();
        const var2 = arg1.method_2035();
        const var3 = var1[14] + var1[2] * arg0[0] + var1[6] * arg0[1] + var1[10] * arg0[2];
        mat4.multiplyVec4(var2, ScreenSpace.#field_4149);
        arg0[0] = ScreenSpace.#field_4149[0] / ScreenSpace.#field_4149[3];
        arg0[1] = -ScreenSpace.#field_4149[1] / ScreenSpace.#field_4149[3];
        arg0[2] = arg2 ? -var3 : var3;
    }

    // 858 obf: bootstrap.bia._mpx
    static method_2033(arg0: ArrayLike<number>): boolean {
        if (arg0[0] < -1 || arg0[0] > 1 || arg0[1] < -1 || arg0[1] > 1 || arg0[2] > 0) {
            return false;
        }
        return true;
    }
}
