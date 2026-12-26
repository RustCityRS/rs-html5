import { quat4 } from '../../../glMatrix/quat4';
import { vec3 } from '../../../glMatrix/vec3';
import { AngleConversion } from '../../../math/conversion/AngleConversion';

// 780 obf: bootstrap.of.e
const field_5493 = vec3.create();
// 780 obf: bootstrap.of.a
const field_5494 = vec3.create();
// 780 obf: bootstrap.of.d
const field_5495 = vec3.create();

// 780 obf: bootstrap.of.b
// 780 obf: bootstrap.of
export class LegacyCameraMovement {
    // 780 obf: bootstrap.of.c
    static readonly #field_5496 = quat4.create();

    private constructor() {}

    // 780 obf: bootstrap.of._tkq
    static method_2321(arg0: number, arg1: number[], arg2: number[], arg3: number, arg4: number): undefined {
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

    // 780 obf: bootstrap.of._tks
    static method_2322(arg0: number, arg1: number[], arg2: number[], arg3: number[], arg4: number, arg5: number): undefined {
        if (arg5 >= 100) {
            vec3.set(arg3, arg2);
            return;
        }
        if (arg2[0] === arg3[0] && arg2[1] === arg3[1] && arg2[2] === arg3[2]) {
            return;
        }
        arg4 = AngleConversion.method_1822(arg4);
        (vec3.method_23 as ((arg0: typeof arg2, arg1_2: typeof arg1, arg2_2: typeof field_5493) => number[]) & typeof vec3.method_23)(
            arg2,
            arg1,
            field_5493
        );
        (vec3.method_23 as ((arg0: typeof arg3, arg1_2: typeof arg1, arg2: typeof field_5494) => number[]) & typeof vec3.method_23)(
            arg3,
            arg1,
            field_5494
        );
        (vec3.normalize as ((arg0: typeof field_5493) => number[]) & typeof vec3.normalize)(field_5493);
        (vec3.normalize as ((arg0: typeof field_5494) => number[]) & typeof vec3.normalize)(field_5494);
        const var1 = Math.acos(
            (vec3.method_28 as ((arg0: typeof field_5493, arg1: typeof field_5494) => number) & typeof vec3.method_28)(
                field_5493,
                field_5494
            )
        );
        const var2 = arg4 + (var1 * arg5) / 1e3;
        if (var2 > var1 || isNaN(var2)) {
            vec3.set(arg3, arg2);
            return;
        }
        (vec3.method_29 as ((arg0: typeof arg2, arg1: typeof arg3, arg2_2: typeof field_5495) => number[]) & typeof vec3.method_29)(
            arg2,
            arg3,
            field_5495
        );
        (
            vec3.method_26 as ((arg0: typeof field_5493, arg1: typeof field_5494, arg2: typeof field_5494) => number[]) &
                typeof vec3.method_26
        )(field_5493, field_5494, field_5494);
        (vec3.normalize as ((arg0: typeof field_5494) => number[]) & typeof vec3.normalize)(field_5494);
        quat4.method_957(field_5494, var2, LegacyCameraMovement.#field_5496);
        quat4.method_38(LegacyCameraMovement.#field_5496, field_5493);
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
            field_5493[var4] * arg2[var3] - field_5493[var3] * arg2[var4] + field_5493[var3] * arg1[var4] - field_5493[var4] * arg1[var3];
        const var6 = field_5495[var4] * field_5493[var3] - field_5493[var4] * field_5495[var3];
        if (var6 === 0) {
            vec3.set(arg3, arg2);
        } else {
            var5 = var5 / var6;
            (vec3.scale as ((arg0: typeof field_5495, arg1: number) => number[]) & typeof vec3.scale)(field_5495, var5);
            (vec3.add as ((arg0: typeof arg2, arg1: typeof field_5495) => unknown[]) & typeof vec3.add)(arg2, field_5495);
        }
    }
}
