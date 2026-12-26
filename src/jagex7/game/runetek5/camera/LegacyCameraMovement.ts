import { quat4 } from '../../../glMatrix/quat4';
import { vec3 } from '../../../glMatrix/vec3';
import { AngleConversion } from '../../../math/conversion/AngleConversion';

// 831 obf: bootstrap.rw.e
const field_6137 = vec3.create();
// 831 obf: bootstrap.rw.a
const field_6138 = vec3.create();
// 831 obf: bootstrap.rw.d
const field_6139 = vec3.create();

// 831 obf: bootstrap.rw.b
// 831 obf: bootstrap.rw
export class LegacyCameraMovement {
    // 831 obf: bootstrap.rw.c
    static readonly #field_6140 = quat4.create();

    private constructor() {}

    // 831 obf: bootstrap.rw._uvt
    static method_2940(arg0: number, arg1: number[], arg2: number[], arg3: number, arg4: number): undefined {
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

    // 831 obf: bootstrap.rw._uvv
    static method_2941(arg0: number, arg1: number[], arg2: number[], arg3: number[], arg4: number, arg5: number): undefined {
        if (arg5 >= 100) {
            vec3.set(arg3, arg2);
            return;
        }
        if (arg2[0] === arg3[0] && arg2[1] === arg3[1] && arg2[2] === arg3[2]) {
            return;
        }
        arg4 = AngleConversion.method_1631(arg4);
        (vec3.method_184 as ((arg0: typeof arg2, arg1_2: typeof arg1, arg2_2: typeof field_6137) => number[]) & typeof vec3.method_184)(
            arg2,
            arg1,
            field_6137
        );
        (vec3.method_184 as ((arg0: typeof arg3, arg1_2: typeof arg1, arg2: typeof field_6138) => number[]) & typeof vec3.method_184)(
            arg3,
            arg1,
            field_6138
        );
        (vec3.normalize as ((arg0: typeof field_6137) => number[]) & typeof vec3.normalize)(field_6137);
        (vec3.normalize as ((arg0: typeof field_6138) => number[]) & typeof vec3.normalize)(field_6138);
        const var1 = Math.acos(
            (vec3.method_189 as ((arg0: typeof field_6137, arg1: typeof field_6138) => number) & typeof vec3.method_189)(
                field_6137,
                field_6138
            )
        );
        const var2 = arg4 + (var1 * arg5) / 1e3;
        if (var2 > var1 || isNaN(var2)) {
            vec3.set(arg3, arg2);
            return;
        }
        (vec3.method_190 as ((arg0: typeof arg2, arg1: typeof arg3, arg2_2: typeof field_6139) => number[]) & typeof vec3.method_190)(
            arg2,
            arg3,
            field_6139
        );
        (
            vec3.method_187 as ((arg0: typeof field_6137, arg1: typeof field_6138, arg2: typeof field_6138) => number[]) &
                typeof vec3.method_187
        )(field_6137, field_6138, field_6138);
        (vec3.normalize as ((arg0: typeof field_6138) => number[]) & typeof vec3.normalize)(field_6138);
        quat4.method_605(field_6138, var2, LegacyCameraMovement.#field_6140);
        quat4.method_368(LegacyCameraMovement.#field_6140, field_6137);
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
            field_6137[var4] * arg2[var3] - field_6137[var3] * arg2[var4] + field_6137[var3] * arg1[var4] - field_6137[var4] * arg1[var3];
        const var6 = field_6139[var4] * field_6137[var3] - field_6137[var4] * field_6139[var3];
        if (var6 === 0) {
            vec3.set(arg3, arg2);
        } else {
            var5 = var5 / var6;
            (vec3.scale as ((arg0: typeof field_6139, arg1: number) => number[]) & typeof vec3.scale)(field_6139, var5);
            (vec3.add as ((arg0: typeof arg2, arg1: typeof field_6139) => unknown[]) & typeof vec3.add)(arg2, field_6139);
        }
    }
}
