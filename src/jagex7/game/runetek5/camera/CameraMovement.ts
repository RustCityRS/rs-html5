import { GameShell } from '../../../framework/baseapp/GameShell';
import { quat4 } from '../../../glMatrix/quat4';
import { vec3 } from '../../../glMatrix/vec3';
// 789 obf: bootstrap.btf.e
let method_4690: (
    arg0: number,
    arg1: Float32Array,
    arg2: Float32Array,
    arg3: number[],
    arg4: Float32Array
) => Float32Array<ArrayBufferLike>;

// 789 obf: bootstrap.btf.g
const field_5907 = vec3.create();
// 789 obf: bootstrap.btf.a
const field_5908 = vec3.create();
// 789 obf: bootstrap.btf.m
const field_5909 = vec3.create();
// 789 obf: bootstrap.btf.j
let field_5910 = vec3.create();
// 789 obf: bootstrap.btf.h
const field_5911 = vec3.create();
// 789 obf: bootstrap.btf.k
const field_5912 = vec3.create();
// 789 obf: bootstrap.btf.f
const field_5913 = vec3.create();

// 789 obf: bootstrap.btf.d
// 789 obf: bootstrap.btf
export class CameraMovement {
    // 789 obf: bootstrap.btf.i
    static readonly #field_5914 = vec3.create();

    // 789 obf: bootstrap.btf.b
    static readonly #field_5915 = quat4.create();

    // 789 obf: bootstrap.btf.c
    static readonly #field_5917 = 0.8;

    private constructor() {}

    // 789 obf: bootstrap.btf._una
    static readonly field_3295: number = 0;

    // 789 obf: bootstrap.btf._unc
    static readonly field_3296: number = 1;

    // 789 obf: bootstrap.btf._une
    static readonly field_3297: number = 2;

    // 789 obf: bootstrap.btf._unf
    static method_2945(arg0: number): boolean {
        return arg0 === CameraMovement.field_3295 || arg0 === CameraMovement.field_3296;
    }

    // 789 obf: bootstrap.btf._ung
    static method_2946(arg0: number): boolean {
        return arg0 === CameraMovement.field_3295 || arg0 === CameraMovement.field_3296 || arg0 === CameraMovement.field_3297;
    }

    // 789 obf: bootstrap.btf._unh
    static readonly field_3298: number = Number.POSITIVE_INFINITY;

    // 789 obf: bootstrap.btf._unj
    static method_2947(
        arg0: number,
        arg1: unknown,
        arg2: number[],
        arg3: number[],
        arg4: number[],
        arg5: number[],
        arg6: number,
        arg7: number,
        arg8: number,
        arg9: number
    ): undefined {
        (vec3.method_370 as ((arg0: number[], arg1_2: typeof arg1, arg2: typeof field_5907) => number[]) & typeof vec3.method_370)(
            arg2,
            arg1,
            field_5907
        );
        const var1 = (vec3.length as ((arg0: typeof field_5907) => number) & typeof vec3.length)(field_5907);
        if (var1 === 0) {
            return;
        }
        if (arg4[0] === CameraMovement.field_3298 || (arg8 > 0 && var1 > arg8)) {
            (vec3.set as ((arg0: unknown[], arg1_2: typeof arg1) => unknown[]) & typeof vec3.set)(arg2, arg1);
            vec3.method_369(arg3);
            return;
        }
        const var2 = arg0 / GameShell.field_1030;
        vec3.set(arg4, field_5908);
        if (arg6 > 0) {
            (vec3.scale as ((arg0: typeof field_5908, arg1: number) => number[]) & typeof vec3.scale)(field_5908, (var1 / arg6) * arg7);
        }
        field_5910 = (
            method_4690 as ((
                arg0: number,
                arg1: typeof arg3,
                arg2: typeof arg4,
                arg3_2: typeof arg5,
                arg4_2: typeof field_5907
            ) => Float32Array<ArrayBufferLike>) &
                typeof method_4690
        )(var2, arg3, arg4, arg5, field_5907);
        vec3.method_377(arg3, field_5910, CameraMovement.#field_5917);
        if (var1 < arg9 && vec3.length(arg3) < arg9) {
            (vec3.set as ((arg0: unknown[], arg1_2: typeof arg1) => unknown[]) & typeof vec3.set)(arg2, arg1);
            vec3.method_369(arg3);
        } else {
            (vec3.scale as ((arg0: typeof arg3, arg1: number, arg2: typeof field_5907) => number[]) & typeof vec3.scale)(
                arg3,
                var2,
                field_5907
            );
            (vec3.add as ((arg0: unknown[], arg1: typeof field_5907) => unknown[]) & typeof vec3.add)(arg1 as unknown[], field_5907);
        }
    }

    // 789 obf: bootstrap.btf._unl
    static method_2948(
        arg0: number,
        arg1: unknown,
        arg2: number[] | Float32Array<ArrayBufferLike>,
        arg3: number[],
        arg4: number[],
        arg5: number[],
        arg6: number[],
        arg7: number,
        arg8: number,
        arg9: number,
        arg10: number
    ): undefined {
        (vec3.method_370 as ((arg0: number[], arg1_2: typeof arg1, arg2: typeof field_5907) => number[]) & typeof vec3.method_370)(
            arg3,
            arg1,
            field_5907
        );
        quat4.method_414(arg2, field_5907);
        const var1 = (vec3.length as ((arg0: typeof field_5907) => number) & typeof vec3.length)(field_5907);
        if (var1 === 0) {
            return;
        }
        if (arg5[0] === CameraMovement.field_3298 || (arg9 > 0 && var1 > arg9) || var1 < arg10) {
            (vec3.set as ((arg0: unknown[], arg1_2: typeof arg1) => unknown[]) & typeof vec3.set)(arg3, arg1);
            vec3.method_369(arg4);
            return;
        }
        const var2 = arg0 / GameShell.field_1030;
        vec3.set(arg5, field_5908);
        if (arg7 > 0) {
            (vec3.scale as ((arg0: typeof field_5908, arg1: number) => number[]) & typeof vec3.scale)(field_5908, (var1 / arg7) * arg8);
        }

        quat4.method_414(arg2, arg4, field_5912);
        field_5910 = method_4690(var2, field_5912, field_5908, arg6, field_5907);
        quat4.method_569(arg2, CameraMovement.#field_5915);
        quat4.method_414(CameraMovement.#field_5915, field_5910);
        vec3.method_377(arg4, field_5910, CameraMovement.#field_5917);
        (vec3.scale as ((arg0: number[], arg1: number, arg2: typeof field_5907) => number[]) & typeof vec3.scale)(arg4, var2, field_5907);
        (vec3.add as ((arg0: unknown[], arg1: typeof field_5907) => unknown[]) & typeof vec3.add)(arg1 as unknown[], field_5907);
    }

    // 789 obf: bootstrap.btf._unn
    static method_2949(
        arg0: number,
        arg1: unknown,
        arg2: number[] | Float32Array<ArrayBufferLike>,
        arg3: number[],
        arg4: number[],
        arg5: number[],
        arg6: number,
        arg7: number,
        arg8: number
    ): undefined {
        (vec3.method_370 as ((arg0: number[], arg1_2: typeof arg1, arg2: typeof field_5907) => number[]) & typeof vec3.method_370)(
            arg3,
            arg1,
            field_5907
        );
        quat4.method_414(arg2, field_5907);
        const var1 = (vec3.length as ((arg0: typeof field_5907) => number) & typeof vec3.length)(field_5907);
        if (var1 === 0) {
            return;
        }
        if (arg5[0] === CameraMovement.field_3298 || (arg7 > 0 && var1 > arg7) || var1 < arg8) {
            (vec3.set as ((arg0: unknown[], arg1_2: typeof arg1) => unknown[]) & typeof vec3.set)(arg3, arg1);
            vec3.method_369(arg4);
            return;
        }
        const var2 = arg0 / GameShell.field_1030;

        quat4.method_414(arg2, arg4, field_5912);
        for (let var3 = 0; var3 < 3; var3++) {
            field_5908[var3] = arg5[var3] * field_5907[var3];
        }
        vec3.set(field_5912, field_5910);
        (vec3.add as ((arg0: typeof field_5910, arg1: number[]) => unknown[]) & typeof vec3.add)(
            field_5910,
            (vec3.scale as ((arg0: typeof field_5908, arg1: number) => number[]) & typeof vec3.scale)(field_5908, var2)
        );
        (vec3.scale as ((arg0: typeof field_5910, arg1: number) => number[]) & typeof vec3.scale)(field_5910, 1 / arg6);
        quat4.method_569(arg2, CameraMovement.#field_5915);
        quat4.method_414(CameraMovement.#field_5915, field_5910);
        vec3.set(field_5910, arg4);
        (vec3.scale as ((arg0: number[], arg1: number, arg2: typeof field_5907) => number[]) & typeof vec3.scale)(arg4, var2, field_5907);
        (vec3.add as ((arg0: unknown[], arg1: typeof field_5907) => unknown[]) & typeof vec3.add)(arg1 as unknown[], field_5907);
    }
}

// 789 obf: bootstrap.btf.e
method_4690 = (arg0: number, arg1: Float32Array, arg2: Float32Array, arg3: number[], arg4: Float32Array) => {
    vec3.set(arg1, field_5910);
    (vec3.method_371 as ((arg0: typeof arg1, arg1_2: typeof arg1, arg2: typeof field_5909) => number[]) & typeof vec3.method_371)(
        arg1,
        arg1,
        field_5909
    );
    (vec3.scale as ((arg0: typeof arg2, arg1: number, arg2_2: typeof field_5913) => number[]) & typeof vec3.scale)(arg2, 2, field_5913);
    (vec3.method_381 as ((arg0: typeof field_5909, arg1: typeof field_5913) => number[]) & typeof vec3.method_381)(field_5909, field_5913);
    for (let var1 = 0; var1 < 3; var1++) {
        if (field_5909[var1] > Math.abs(arg4[var1])) {
            if (arg4[var1] < 0) {
                field_5910[var1] += arg2[var1] * arg0;
                if (field_5910[var1] > 0) {
                    field_5910[var1] = 0;
                }
            } else {
                field_5910[var1] -= arg2[var1] * arg0;
                if (field_5910[var1] < 0) {
                    field_5910[var1] = 0;
                }
            }
        } else if (Math.abs(arg1[var1]) < arg3[var1]) {
            if (arg4[var1] < 0) {
                field_5910[var1] -= arg2[var1] * arg0;
                if (field_5910[var1] < -arg3[var1]) {
                    field_5910[var1] = -arg3[var1];
                }
            } else {
                field_5910[var1] += arg2[var1] * arg0;
                if (field_5910[var1] > arg3[var1]) {
                    field_5910[var1] = arg3[var1];
                }
            }
        }
    }
    return field_5910;
};
