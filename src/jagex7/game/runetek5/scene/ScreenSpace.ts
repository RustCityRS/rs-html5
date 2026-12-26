import type { World } from './World';
import { mat4 } from '../../../glMatrix/mat4';

// 822 obf: bootstrap.jm.c
// 822 obf: bootstrap.jm
export class ScreenSpace {
    // 822 obf: bootstrap.jm.b
    static readonly #field_5774 = new Float32Array(4);

    // 822 obf: bootstrap.jm.a
    static readonly #field_5775 = mat4.create();

    private constructor() {}

    // 822 obf: bootstrap.jm._mld
    static method_2213(arg0: number[], arg1: World, arg2?: boolean): undefined {
        if (arg1 === null) {
            arg0[0] = arg0[1] = arg0[2] = -1;
            return;
        }
        ScreenSpace.#field_5774[0] = arg0[0];
        ScreenSpace.#field_5774[1] = arg0[1];
        ScreenSpace.#field_5774[2] = arg0[2];
        ScreenSpace.#field_5774[3] = 1;
        const var1 = arg1.method_2215();
        const var2 = arg1.method_2216();
        const var3 = var1[14] + var1[2] * arg0[0] + var1[6] * arg0[1] + var1[10] * arg0[2];
        mat4.method_238(var2, ScreenSpace.#field_5774);
        arg0[0] = ScreenSpace.#field_5774[0] / ScreenSpace.#field_5774[3];
        arg0[1] = -ScreenSpace.#field_5774[1] / ScreenSpace.#field_5774[3];
        arg0[2] = arg2 ? -var3 : var3;
    }

    // 822 obf: bootstrap.jm._mlf
    static method_2214(arg0: ArrayLike<number>): boolean {
        if (arg0[0] < -1 || arg0[0] > 1 || arg0[1] < -1 || arg0[1] > 1 || arg0[2] > 0) {
            return false;
        }
        return true;
    }
}
