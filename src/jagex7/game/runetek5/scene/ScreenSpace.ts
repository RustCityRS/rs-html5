import type { World } from './World';
import { mat4 } from '../../../glMatrix/mat4';

// 831 obf: bootstrap.bpa.c
// 831 obf: bootstrap.bpa
export class ScreenSpace {
    // 831 obf: bootstrap.bpa.b
    static readonly #field_5884 = new Float32Array(4);

    // 831 obf: bootstrap.bpa.a
    static readonly #field_5885 = mat4.create();

    private constructor() {}

    // 831 obf: bootstrap.bpa._mrn
    static method_2419(arg0: number[], arg1: World, arg2?: boolean): undefined {
        if (arg1 === null) {
            arg0[0] = arg0[1] = arg0[2] = -1;
            return;
        }
        ScreenSpace.#field_5884[0] = arg0[0];
        ScreenSpace.#field_5884[1] = arg0[1];
        ScreenSpace.#field_5884[2] = arg0[2];
        ScreenSpace.#field_5884[3] = 1;
        const var1 = arg1.method_2421();
        const var2 = arg1.method_2422();
        const var3 = var1[14] + var1[2] * arg0[0] + var1[6] * arg0[1] + var1[10] * arg0[2];
        mat4.method_195(var2, ScreenSpace.#field_5884);
        arg0[0] = ScreenSpace.#field_5884[0] / ScreenSpace.#field_5884[3];
        arg0[1] = -ScreenSpace.#field_5884[1] / ScreenSpace.#field_5884[3];
        arg0[2] = arg2 ? -var3 : var3;
    }

    // 831 obf: bootstrap.bpa._mrp
    static method_2420(arg0: ArrayLike<number>): boolean {
        if (arg0[0] < -1 || arg0[0] > 1 || arg0[1] < -1 || arg0[1] > 1 || arg0[2] > 0) {
            return false;
        }
        return true;
    }
}
