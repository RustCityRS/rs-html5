import { quat4 } from '../../../glMatrix/quat4';
import { vec3 } from '../../../glMatrix/vec3';
import { AngleConversion } from '../../../math/conversion/AngleConversion';

// 855 obf: bootstrap.th.e
const field_5683 = vec3.create();
// 855 obf: bootstrap.th.a
const field_5684 = vec3.create();
// 855 obf: bootstrap.th.d
const field_5685 = vec3.create();

// 855 obf: bootstrap.th.b
// 855 obf: bootstrap.th
export class LegacyCameraMovement {
    // 855 obf: bootstrap.th.c
    static readonly #field_5686 = quat4.create();

    private constructor() {}

    // 855 obf: bootstrap.th._uye
    static method_2006(arg0: number, arg1: number[], arg2: number[], arg3: number, arg4: number): undefined {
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

    // 855 obf: bootstrap.th._uyg
    static method_2007(arg0: number, arg1: number[], arg2: number[], arg3: number[], arg4: number, arg5: number): undefined {
        if (arg5 >= 100) {
            vec3.set(arg3, arg2);
            return;
        }
        if (arg2[0] === arg3[0] && arg2[1] === arg3[1] && arg2[2] === arg3[2]) {
            return;
        }
        arg4 = AngleConversion.method_312(arg4);
        (vec3.method_325 as ((arg0: typeof arg2, arg1_2: typeof arg1, arg2_2: typeof field_5683) => number[]) & typeof vec3.method_325)(
            arg2,
            arg1,
            field_5683
        );
        (vec3.method_325 as ((arg0: typeof arg3, arg1_2: typeof arg1, arg2: typeof field_5684) => number[]) & typeof vec3.method_325)(
            arg3,
            arg1,
            field_5684
        );
        (vec3.normalize as ((arg0: typeof field_5683) => number[]) & typeof vec3.normalize)(field_5683);
        (vec3.normalize as ((arg0: typeof field_5684) => number[]) & typeof vec3.normalize)(field_5684);
        const var1 = Math.acos(
            (vec3.method_330 as ((arg0: typeof field_5683, arg1: typeof field_5684) => number) & typeof vec3.method_330)(
                field_5683,
                field_5684
            )
        );
        const var2 = arg4 + (var1 * arg5) / 1e3;
        if (var2 > var1 || isNaN(var2)) {
            vec3.set(arg3, arg2);
            return;
        }
        (vec3.method_331 as ((arg0: typeof arg2, arg1: typeof arg3, arg2_2: typeof field_5685) => number[]) & typeof vec3.method_331)(
            arg2,
            arg3,
            field_5685
        );
        (
            vec3.method_328 as ((arg0: typeof field_5683, arg1: typeof field_5684, arg2: typeof field_5684) => number[]) &
                typeof vec3.method_328
        )(field_5683, field_5684, field_5684);
        (vec3.normalize as ((arg0: typeof field_5684) => number[]) & typeof vec3.normalize)(field_5684);
        quat4.method_781(field_5684, var2, LegacyCameraMovement.#field_5686);
        quat4.method_322(LegacyCameraMovement.#field_5686, field_5683);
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
            field_5683[var4] * arg2[var3] - field_5683[var3] * arg2[var4] + field_5683[var3] * arg1[var4] - field_5683[var4] * arg1[var3];
        const var6 = field_5685[var4] * field_5683[var3] - field_5683[var4] * field_5685[var3];
        if (var6 === 0) {
            vec3.set(arg3, arg2);
        } else {
            var5 = var5 / var6;
            (vec3.scale as ((arg0: typeof field_5685, arg1: number) => number[]) & typeof vec3.scale)(field_5685, var5);
            (vec3.add as ((arg0: typeof arg2, arg1: typeof field_5685) => unknown[]) & typeof vec3.add)(arg2, field_5685);
        }
    }
}
