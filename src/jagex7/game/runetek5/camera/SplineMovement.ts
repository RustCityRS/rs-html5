import { vec3 } from '../../../glMatrix/vec3';
import { CameraMovement } from './CameraMovement';

// 780 obf: bootstrap.bzw.a
// 780 obf: bootstrap.bzw
export class SplineMovement {
    private constructor() {}

    // 780 obf: bootstrap.bzw._ewt
    static readonly field_2877: number = 0;

    // 780 obf: bootstrap.bzw._ewv
    static readonly field_2878: number = 1;

    // 780 obf: bootstrap.bzw._eww
    static readonly field_2879: number = 2;

    // 780 obf: bootstrap.bzw._ewy
    static method_2284(arg0: number, arg1: number, arg2: number, arg3: number, arg4?: number): number {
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

    // 780 obf: bootstrap.bzw._exa
    static method_2285(arg0: number, arg1: number, arg2: number, arg3: number, arg4: unknown, arg5: unknown[]): number {
        if (arg5[0] === CameraMovement.field_2876) {
            return (vec3.length as ((arg0: typeof arg4) => number) & typeof vec3.length)(arg4);
        }
        const var1 = (vec3.length as ((arg0: typeof arg4) => unknown) & typeof vec3.length)(arg4);
        const var2 = (vec3.length as ((arg0: typeof arg5) => unknown) & typeof vec3.length)(arg5);
        const var3 = arg1 - arg0;
        const var4 = arg3 / (var2 as number);
        const var5 = arg3 / (2 * var4);
        let var6 = arg3;
        if (var5 > var3) {
            var6 -= (var2 as number) * arg2;
            if (var6 < 0) {
                var6 = 0;
            }
        } else if (arg3 < (var1 as number)) {
            var6 += (var2 as number) * arg2;
            if (var6 > (var1 as number)) {
                var6 = var1 as number;
            }
        }

        return var6;
    }
}
