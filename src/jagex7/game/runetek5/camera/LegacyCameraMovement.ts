import { quat4 } from '../../../glMatrix/quat4';
import { vec3 } from '../../../glMatrix/vec3';
import { AngleConversion } from '../../../math/conversion/AngleConversion';

// 858 obf: bootstrap.rk.b
// 858 obf: bootstrap.rk
export class LegacyCameraMovement {
    // 858 obf: bootstrap.rk.e
    static readonly #field_4254 = vec3.create();

    // 858 obf: bootstrap.rk.a
    static readonly #field_4255 = vec3.create();

    // 858 obf: bootstrap.rk.d
    static readonly #field_4256 = vec3.create();

    // 858 obf: bootstrap.rk.c
    static readonly #field_4257 = quat4.create();

    private constructor() {}

    // 858 obf: bootstrap.rk._uws
    static method_2218(arg0: number, arg1: number[], arg2: number[], arg3: number, arg4: number): undefined {
        if (arg4 >= 100) {
            vec3.set(arg2, arg1);
            return;
        }
        for (let var1 = 0; var1 < 3; var1++) {
            const var2 = arg2[var1] - arg1[var1];
            if (var2 > 0) {
                arg1[var1] += arg3 + (var2 * arg4) / 1e3;
                if (arg1[var1] > arg2[var1]) {
                    arg1[var1] = arg2[var1];
                }
            } else {
                arg1[var1] -= arg3 - (var2 * arg4) / 1e3;
                if (arg1[var1] < arg2[var1]) {
                    arg1[var1] = arg2[var1];
                }
            }
        }
    }

    // 858 obf: bootstrap.rk._uwu
    static method_2219(arg0: number, arg1: number[], arg2: number[] | Float32Array, arg3: number[], arg4: number, arg5: number): undefined {
        if (arg5 >= 100) {
            vec3.set(arg3, arg2);
            return;
        }
        if (arg2[0] === arg3[0] && arg2[1] === arg3[1] && arg2[2] === arg3[2]) {
            return;
        }
        arg4 = AngleConversion.method_1385(arg4);
        vec3.subtract(arg2, arg1, LegacyCameraMovement.#field_4254);
        vec3.subtract(arg3, arg1, LegacyCameraMovement.#field_4255);
        vec3.normalize(LegacyCameraMovement.#field_4254);
        vec3.normalize(LegacyCameraMovement.#field_4255);
        const var1 = Math.acos(vec3.dot(LegacyCameraMovement.#field_4254, LegacyCameraMovement.#field_4255));
        const var2 = arg4 + (var1 * arg5) / 1e3;
        if (var2 > var1 || isNaN(var2)) {
            vec3.set(arg3, arg2);
            return;
        }
        vec3.method_140(arg2, arg3, LegacyCameraMovement.#field_4256);
        vec3.cross(LegacyCameraMovement.#field_4254, LegacyCameraMovement.#field_4255, LegacyCameraMovement.#field_4255);
        vec3.normalize(LegacyCameraMovement.#field_4255);
        quat4.fromAngleAxis(LegacyCameraMovement.#field_4255, var2, LegacyCameraMovement.#field_4257);
        quat4.multiplyVec3(LegacyCameraMovement.#field_4257, LegacyCameraMovement.#field_4254);
        let var3: number;
        let var4: number;
        if (arg1[0] === arg2[0]) {
            var3 = 1;
            var4 = 2;
        } else {
            var3 = 0;
            if (arg1[1] === arg2[1]) {
                var4 = 2;
            } else {
                var4 = 1;
            }
        }
        let var5 =
            LegacyCameraMovement.#field_4254[var4] * arg2[var3] -
            LegacyCameraMovement.#field_4254[var3] * arg2[var4] +
            LegacyCameraMovement.#field_4254[var3] * arg1[var4] -
            LegacyCameraMovement.#field_4254[var4] * arg1[var3];
        const var6 =
            LegacyCameraMovement.#field_4256[var4] * LegacyCameraMovement.#field_4254[var3] -
            LegacyCameraMovement.#field_4254[var4] * LegacyCameraMovement.#field_4256[var3];
        if (var6 === 0) {
            vec3.set(arg3, arg2);
        } else {
            var5 = var5 / var6;
            vec3.scale(LegacyCameraMovement.#field_4256, var5);
            vec3.add(arg2, LegacyCameraMovement.#field_4256);
        }
    }
}
