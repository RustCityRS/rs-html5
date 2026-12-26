import { vec3 } from '../../../glMatrix/vec3';
import { CameraMovement } from './CameraMovement';

// 783 obf: bootstrap.bbi.a
// 783 obf: bootstrap.bbi
export class SplineMovement {
    private constructor() {}

    // 783 obf: bootstrap.bbi._ewg
    static readonly field_3669: number = 0;

    // 783 obf: bootstrap.bbi._ewh
    static readonly field_3670: number = 1;

    // 783 obf: bootstrap.bbi._ewi
    static readonly field_3671: number = 2;

    // 783 obf: bootstrap.bbi._ewk
    static method_3417(arg0: number, arg1: number, arg2: number, arg3: number, arg4?: number): number {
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

    // 783 obf: bootstrap.bbi._ewn
    static method_3418(arg0: number, arg1: number, arg2: number, arg3: number, arg4: unknown, arg5: unknown[]): number {
        if (arg5[0] === CameraMovement.field_662) {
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
