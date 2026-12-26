import { quat4 } from '../../../glMatrix/quat4';
import { vec3 } from '../../../glMatrix/vec3';
import { AngleConversion } from '../../../math/conversion/AngleConversion';

// 789 obf: bootstrap.bzr.e
const field_5920 = vec3.create();
// 789 obf: bootstrap.bzr.a
const field_5921 = vec3.create();
// 789 obf: bootstrap.bzr.d
const field_5922 = vec3.create();

// 789 obf: bootstrap.bzr.b
// 789 obf: bootstrap.bzr
export class LegacyCameraMovement {
    // 789 obf: bootstrap.bzr.c
    static readonly #field_5923 = quat4.create();

    private constructor() {}

    // 789 obf: bootstrap.bzr._twr
    static method_2968(arg0: number, arg1: number[], arg2: number[], arg3: number, arg4: number): undefined {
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

    // 789 obf: bootstrap.bzr._twt
    static method_2969(arg0: number, arg1: number[], arg2: number[], arg3: number[], arg4: number, arg5: number): undefined {
        if (arg5 >= 100) {
            vec3.set(arg3, arg2);
            return;
        }
        if (arg2[0] === arg3[0] && arg2[1] === arg3[1] && arg2[2] === arg3[2]) {
            return;
        }
        arg4 = AngleConversion.method_1578(arg4);
        (vec3.method_370 as ((arg0: typeof arg2, arg1_2: typeof arg1, arg2_2: typeof field_5920) => number[]) & typeof vec3.method_370)(
            arg2,
            arg1,
            field_5920
        );
        (vec3.method_370 as ((arg0: typeof arg3, arg1_2: typeof arg1, arg2: typeof field_5921) => number[]) & typeof vec3.method_370)(
            arg3,
            arg1,
            field_5921
        );
        (vec3.normalize as ((arg0: typeof field_5920) => number[]) & typeof vec3.normalize)(field_5920);
        (vec3.normalize as ((arg0: typeof field_5921) => number[]) & typeof vec3.normalize)(field_5921);
        const var1 = Math.acos(
            (vec3.method_375 as ((arg0: typeof field_5920, arg1: typeof field_5921) => number) & typeof vec3.method_375)(
                field_5920,
                field_5921
            )
        );
        const var2 = arg4 + (var1 * arg5) / 1e3;
        if (var2 > var1 || isNaN(var2)) {
            vec3.set(arg3, arg2);
            return;
        }
        (vec3.method_376 as ((arg0: typeof arg2, arg1: typeof arg3, arg2_2: typeof field_5922) => number[]) & typeof vec3.method_376)(
            arg2,
            arg3,
            field_5922
        );
        (
            vec3.method_373 as ((arg0: typeof field_5920, arg1: typeof field_5921, arg2: typeof field_5921) => number[]) &
                typeof vec3.method_373
        )(field_5920, field_5921, field_5921);
        (vec3.normalize as ((arg0: typeof field_5921) => number[]) & typeof vec3.normalize)(field_5921);
        quat4.method_567(field_5921, var2, LegacyCameraMovement.#field_5923);
        quat4.method_414(LegacyCameraMovement.#field_5923, field_5920);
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
            field_5920[var4] * arg2[var3] - field_5920[var3] * arg2[var4] + field_5920[var3] * arg1[var4] - field_5920[var4] * arg1[var3];
        const var6 = field_5922[var4] * field_5920[var3] - field_5920[var4] * field_5922[var3];
        if (var6 === 0) {
            vec3.set(arg3, arg2);
        } else {
            var5 = var5 / var6;
            (vec3.scale as ((arg0: typeof field_5922, arg1: number) => number[]) & typeof vec3.scale)(field_5922, var5);
            (vec3.add as ((arg0: typeof arg2, arg1: typeof field_5922) => unknown[]) & typeof vec3.add)(arg2, field_5922);
        }
    }
}
