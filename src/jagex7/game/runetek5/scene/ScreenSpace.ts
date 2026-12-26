import type { World } from './World';
import { mat4 } from '../../../glMatrix/mat4';

// 789 obf: bootstrap.wm.c
// 789 obf: bootstrap.wm
export class ScreenSpace {
    // 789 obf: bootstrap.wm.b
    static readonly #field_5295 = new Float32Array(4);

    // 789 obf: bootstrap.wm.a
    static readonly #field_5296 = mat4.create();

    private constructor() {}

    // 789 obf: bootstrap.wm._mfz
    static method_1835(arg0: number[], arg1: World, arg2?: boolean): undefined {
        if (arg1 === null) {
            arg0[0] = arg0[1] = arg0[2] = -1;
            return;
        }
        ScreenSpace.#field_5295[0] = arg0[0];
        ScreenSpace.#field_5295[1] = arg0[1];
        ScreenSpace.#field_5295[2] = arg0[2];
        ScreenSpace.#field_5295[3] = 1;
        const var1 = arg1.method_1837();
        const var2 = arg1.method_1838();
        const var3 = var1[14] + var1[2] * arg0[0] + var1[6] * arg0[1] + var1[10] * arg0[2];
        mat4.method_382(var2, ScreenSpace.#field_5295);
        arg0[0] = ScreenSpace.#field_5295[0] / ScreenSpace.#field_5295[3];
        arg0[1] = -ScreenSpace.#field_5295[1] / ScreenSpace.#field_5295[3];
        arg0[2] = arg2 ? -var3 : var3;
    }

    // 789 obf: bootstrap.wm._mgb
    static method_1836(arg0: ArrayLike<number>): boolean {
        if (arg0[0] < -1 || arg0[0] > 1 || arg0[1] < -1 || arg0[1] > 1) {
            return false;
        }
        return true;
    }
}
