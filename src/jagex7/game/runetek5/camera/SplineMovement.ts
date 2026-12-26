import { vec3 } from '../../../glMatrix/vec3';
import { CameraMovement } from './CameraMovement';

// 858 obf: bootstrap.hz.a
// 858 obf: bootstrap.hz
export class SplineMovement {
    private constructor() {}

    // 858 obf: bootstrap.hz._eym
    static readonly field_1941: number = 0;

    // 858 obf: bootstrap.hz._eyo
    static readonly field_1942: number = 1;

    // 858 obf: bootstrap.hz._eyq
    static readonly field_1943: number = 2;

    // 858 obf: bootstrap.hz._eys
    static method_2236(arg0: number, arg1: number, arg2: number, arg3: number, arg4?: number): number {
        let var1 = arg0 / arg1;
        if (var1 < 0) {
            var1 = 0;
        }
        if (var1 > 1) {
            var1 = 1;
        }
        let var2 = arg2 + (arg3 - arg2) * var1;
        if (arg4 !== undefined) {
            var2 = (var2 * arg1) / arg4;
        }
        return var2;
    }

    // 858 obf: bootstrap.hz._eyv
    static method_2237(
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: Float32Array | Float64Array | number[],
        arg5: unknown[]
    ): number {
        if (arg5[0] === CameraMovement.field_1432) {
            return vec3.length(arg4);
        }
        const var1 = vec3.length(arg4);
        const var2 = (vec3.length as ((arg0: typeof arg5) => number) & typeof vec3.length)(arg5);
        const var3 = arg1 - arg0;
        const var4 = arg3 / var2;
        const var5 = arg3 / (2 * var4);
        let var6 = arg3;
        if (var5 > var3) {
            var6 -= var2 * arg2;
            if (var6 < 0) {
                var6 = 0;
            }
        } else if (arg3 < var1) {
            var6 += var2 * arg2;
            if (var6 > var1) {
                var6 = var1;
            }
        }

        return var6;
    }
}
