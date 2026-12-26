import { quat4 } from '../../../glMatrix/quat4';
import { vec3 } from '../../../glMatrix/vec3';
import { AngleConversion } from '../../../math/conversion/AngleConversion';

// 783 obf: bootstrap.wj.e
const field_6067 = vec3.create();
// 783 obf: bootstrap.wj.a
const field_6068 = vec3.create();
// 783 obf: bootstrap.wj.d
const field_6069 = vec3.create();

// 783 obf: bootstrap.wj.b
// 783 obf: bootstrap.wj
export class LegacyCameraMovement {
    // 783 obf: bootstrap.wj.c
    static readonly #field_6070 = quat4.create();

    private constructor() {}

    // 783 obf: bootstrap.wj._tlr
    static method_3514(arg0: number, arg1: number[], arg2: number[], arg3: number, arg4: number): undefined {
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

    // 783 obf: bootstrap.wj._tls
    static method_3515(arg0: number, arg1: number[], arg2: number[], arg3: number[], arg4: number, arg5: number): undefined {
        if (arg5 >= 100) {
            vec3.set(arg3, arg2);
            return;
        }
        if (arg2[0] === arg3[0] && arg2[1] === arg3[1] && arg2[2] === arg3[2]) {
            return;
        }
        arg4 = AngleConversion.method_1327(arg4);
        (vec3.method_597 as ((arg0: typeof arg2, arg1_2: typeof arg1, arg2_2: typeof field_6067) => number[]) & typeof vec3.method_597)(
            arg2,
            arg1,
            field_6067
        );
        (vec3.method_597 as ((arg0: typeof arg3, arg1_2: typeof arg1, arg2: typeof field_6068) => number[]) & typeof vec3.method_597)(
            arg3,
            arg1,
            field_6068
        );
        (vec3.normalize as ((arg0: typeof field_6067) => number[]) & typeof vec3.normalize)(field_6067);
        (vec3.normalize as ((arg0: typeof field_6068) => number[]) & typeof vec3.normalize)(field_6068);
        const var1 = Math.acos(
            (vec3.method_602 as ((arg0: typeof field_6067, arg1: typeof field_6068) => number) & typeof vec3.method_602)(
                field_6067,
                field_6068
            )
        );
        const var2 = arg4 + (var1 * arg5) / 1e3;
        if (var2 > var1 || isNaN(var2)) {
            vec3.set(arg3, arg2);
            return;
        }
        (vec3.method_603 as ((arg0: typeof arg2, arg1: typeof arg3, arg2_2: typeof field_6069) => number[]) & typeof vec3.method_603)(
            arg2,
            arg3,
            field_6069
        );
        (
            vec3.method_600 as ((arg0: typeof field_6067, arg1: typeof field_6068, arg2: typeof field_6068) => number[]) &
                typeof vec3.method_600
        )(field_6067, field_6068, field_6068);
        (vec3.normalize as ((arg0: typeof field_6068) => number[]) & typeof vec3.normalize)(field_6068);
        quat4.method_626(field_6068, var2, LegacyCameraMovement.#field_6070);
        quat4.method_594(LegacyCameraMovement.#field_6070, field_6067);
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
            field_6067[var4] * arg2[var3] - field_6067[var3] * arg2[var4] + field_6067[var3] * arg1[var4] - field_6067[var4] * arg1[var3];
        const var6 = field_6069[var4] * field_6067[var3] - field_6067[var4] * field_6069[var3];
        if (var6 === 0) {
            vec3.set(arg3, arg2);
        } else {
            var5 = var5 / var6;
            (vec3.scale as ((arg0: typeof field_6069, arg1: number) => number[]) & typeof vec3.scale)(field_6069, var5);
            (vec3.add as ((arg0: typeof arg2, arg1: typeof field_6069) => unknown[]) & typeof vec3.add)(arg2, field_6069);
        }
    }
}
