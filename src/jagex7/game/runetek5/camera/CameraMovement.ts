import { GameShell } from '../../../framework/baseapp/GameShell';
import { quat4 } from '../../../glMatrix/quat4';
import { vec3 } from '../../../glMatrix/vec3';
// 780 obf: bootstrap.bcl.d
let method_4474: (
    arg0: number,
    arg1: Float32Array,
    arg2: Float32Array,
    arg3: number[],
    arg4: Float32Array
) => Float32Array<ArrayBufferLike>;

// 780 obf: bootstrap.bcl.f
const field_5478 = vec3.create();
// 780 obf: bootstrap.bcl.h
const field_5479 = vec3.create();
// 780 obf: bootstrap.bcl.m
const field_5480 = vec3.create();
// 780 obf: bootstrap.bcl.j
let field_5481 = vec3.create();
// 780 obf: bootstrap.bcl.g
const field_5482 = vec3.create();
// 780 obf: bootstrap.bcl.k
const field_5483 = vec3.create();
// 780 obf: bootstrap.bcl.e
const field_5484 = vec3.create();

// 780 obf: bootstrap.bcl.c
// 780 obf: bootstrap.bcl
export class CameraMovement {
    // 780 obf: bootstrap.bcl.i
    static readonly #field_5485 = vec3.create();

    // 780 obf: bootstrap.bcl.a
    static readonly #field_5486 = quat4.create();

    // 780 obf: bootstrap.bcl.b
    static readonly #field_5488 = 0.8;

    private constructor() {}

    // 780 obf: bootstrap.bcl._uan
    static readonly field_2873: number = 0;

    // 780 obf: bootstrap.bcl._uap
    static readonly field_2874: number = 1;

    // 780 obf: bootstrap.bcl._uaq
    static readonly field_2875: number = 2;

    // 780 obf: bootstrap.bcl._uau
    static method_2279(arg0: number): boolean {
        return arg0 === CameraMovement.field_2873 || arg0 === CameraMovement.field_2874;
    }

    // 780 obf: bootstrap.bcl._uav
    static method_2280(arg0: number): boolean {
        return arg0 === CameraMovement.field_2873 || arg0 === CameraMovement.field_2874 || arg0 === CameraMovement.field_2875;
    }

    // 780 obf: bootstrap.bcl._uaw
    static readonly field_2876: number = Number.POSITIVE_INFINITY;

    // 780 obf: bootstrap.bcl._uax
    static method_2281(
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
        (vec3.method_23 as ((arg0: number[], arg1_2: typeof arg1, arg2: typeof field_5478) => number[]) & typeof vec3.method_23)(
            arg2,
            arg1,
            field_5478
        );
        const var1 = (vec3.length as ((arg0: typeof field_5478) => number) & typeof vec3.length)(field_5478);
        if (var1 === 0) {
            return;
        }
        if (arg4[0] === CameraMovement.field_2876 || (arg8 > 0 && var1 > arg8)) {
            (vec3.set as ((arg0: unknown[], arg1_2: typeof arg1) => unknown[]) & typeof vec3.set)(arg2, arg1);
            vec3.method_22(arg3);
            return;
        }
        const var2 = arg0 / GameShell.field_698;
        vec3.set(arg4, field_5479);
        if (arg6 > 0) {
            (vec3.scale as ((arg0: typeof field_5479, arg1: number) => number[]) & typeof vec3.scale)(field_5479, (var1 / arg6) * arg7);
        }
        field_5481 = (
            method_4474 as ((
                arg0: number,
                arg1: typeof arg3,
                arg2: typeof arg4,
                arg3_2: typeof arg5,
                arg4_2: typeof field_5478
            ) => Float32Array<ArrayBufferLike>) &
                typeof method_4474
        )(var2, arg3, arg4, arg5, field_5478);
        vec3.method_30(arg3, field_5481, CameraMovement.#field_5488);
        if (var1 < arg9 && vec3.length(arg3) < arg9) {
            (vec3.set as ((arg0: unknown[], arg1_2: typeof arg1) => unknown[]) & typeof vec3.set)(arg2, arg1);
            vec3.method_22(arg3);
        } else {
            (vec3.scale as ((arg0: typeof arg3, arg1: number, arg2: typeof field_5478) => number[]) & typeof vec3.scale)(
                arg3,
                var2,
                field_5478
            );
            (vec3.add as ((arg0: unknown[], arg1: typeof field_5478) => unknown[]) & typeof vec3.add)(arg1 as unknown[], field_5478);
        }
    }

    // 780 obf: bootstrap.bcl._uaz
    static method_2282(
        arg0: number,
        arg1: unknown,
        arg2: Float32Array<ArrayBufferLike> | number[],
        arg3: number[],
        arg4: number[],
        arg5: number[],
        arg6: number[],
        arg7: number,
        arg8: number,
        arg9: number,
        arg10: number
    ): undefined {
        (vec3.method_23 as ((arg0: number[], arg1_2: typeof arg1, arg2: typeof field_5478) => number[]) & typeof vec3.method_23)(
            arg3,
            arg1,
            field_5478
        );
        quat4.method_38(arg2, field_5478);
        const var1 = (vec3.length as ((arg0: typeof field_5478) => number) & typeof vec3.length)(field_5478);
        if (var1 === 0) {
            return;
        }
        if (arg5[0] === CameraMovement.field_2876 || (arg9 > 0 && var1 > arg9) || var1 < arg10) {
            (vec3.set as ((arg0: unknown[], arg1_2: typeof arg1) => unknown[]) & typeof vec3.set)(arg3, arg1);
            vec3.method_22(arg4);
            return;
        }
        const var2 = arg0 / GameShell.field_698;
        vec3.set(arg5, field_5479);
        if (arg7 > 0) {
            (vec3.scale as ((arg0: typeof field_5479, arg1: number) => number[]) & typeof vec3.scale)(field_5479, (var1 / arg7) * arg8);
        }

        quat4.method_38(arg2, arg4, field_5483);
        field_5481 = method_4474(var2, field_5483, field_5479, arg6, field_5478);
        quat4.method_959(arg2, CameraMovement.#field_5486);
        quat4.method_38(CameraMovement.#field_5486, field_5481);
        vec3.method_30(arg4, field_5481, CameraMovement.#field_5488);
        (vec3.scale as ((arg0: number[], arg1: number, arg2: typeof field_5478) => number[]) & typeof vec3.scale)(arg4, var2, field_5478);
        (vec3.add as ((arg0: unknown[], arg1: typeof field_5478) => unknown[]) & typeof vec3.add)(arg1 as unknown[], field_5478);
    }

    // 780 obf: bootstrap.bcl._ubb
    static method_2283(
        arg0: number,
        arg1: unknown,
        arg2: Float32Array<ArrayBufferLike> | number[],
        arg3: number[],
        arg4: number[],
        arg5: number[],
        arg6: number,
        arg7: number,
        arg8: number
    ): undefined {
        (vec3.method_23 as ((arg0: number[], arg1_2: typeof arg1, arg2: typeof field_5478) => number[]) & typeof vec3.method_23)(
            arg3,
            arg1,
            field_5478
        );
        quat4.method_38(arg2, field_5478);
        const var1 = (vec3.length as ((arg0: typeof field_5478) => number) & typeof vec3.length)(field_5478);
        if (var1 === 0) {
            return;
        }
        if (arg5[0] === CameraMovement.field_2876 || (arg7 > 0 && var1 > arg7) || var1 < arg8) {
            (vec3.set as ((arg0: unknown[], arg1_2: typeof arg1) => unknown[]) & typeof vec3.set)(arg3, arg1);
            vec3.method_22(arg4);
            return;
        }
        const var2 = arg0 / GameShell.field_698;

        quat4.method_38(arg2, arg4, field_5483);
        for (let var3 = 0; var3 < 3; var3++) {
            field_5479[var3] = arg5[var3] * field_5478[var3];
        }
        vec3.set(field_5483, field_5481);
        (vec3.add as ((arg0: typeof field_5481, arg1: number[]) => unknown[]) & typeof vec3.add)(
            field_5481,
            (vec3.scale as ((arg0: typeof field_5479, arg1: number) => number[]) & typeof vec3.scale)(field_5479, var2)
        );
        (vec3.scale as ((arg0: typeof field_5481, arg1: number) => number[]) & typeof vec3.scale)(field_5481, 1 / arg6);
        quat4.method_959(arg2, CameraMovement.#field_5486);
        quat4.method_38(CameraMovement.#field_5486, field_5481);
        vec3.set(field_5481, arg4);
        (vec3.scale as ((arg0: number[], arg1: number, arg2: typeof field_5478) => number[]) & typeof vec3.scale)(arg4, var2, field_5478);
        (vec3.add as ((arg0: unknown[], arg1: typeof field_5478) => unknown[]) & typeof vec3.add)(arg1 as unknown[], field_5478);
    }
}

// 780 obf: bootstrap.bcl.d
method_4474 = (arg0: number, arg1: Float32Array, arg2: Float32Array, arg3: number[], arg4: Float32Array) => {
    vec3.set(arg1, field_5481);
    (vec3.method_24 as ((arg0: typeof arg1, arg1_2: typeof arg1, arg2: typeof field_5480) => number[]) & typeof vec3.method_24)(
        arg1,
        arg1,
        field_5480
    );
    (vec3.scale as ((arg0: typeof arg2, arg1: number, arg2_2: typeof field_5484) => number[]) & typeof vec3.scale)(arg2, 2, field_5484);
    (vec3.method_34 as ((arg0: typeof field_5480, arg1: typeof field_5484) => number[]) & typeof vec3.method_34)(field_5480, field_5484);
    for (let var1 = 0; var1 < 3; var1++) {
        if (field_5480[var1] > Math.abs(arg4[var1])) {
            if (arg4[var1] < 0) {
                field_5481[var1] += arg2[var1] * arg0;
                if (field_5481[var1] > 0) {
                    field_5481[var1] = 0;
                }
            } else {
                field_5481[var1] -= arg2[var1] * arg0;
                if (field_5481[var1] < 0) {
                    field_5481[var1] = 0;
                }
            }
        } else if (Math.abs(arg1[var1]) < arg3[var1]) {
            if (arg4[var1] < 0) {
                field_5481[var1] -= arg2[var1] * arg0;
                if (field_5481[var1] < -arg3[var1]) {
                    field_5481[var1] = -arg3[var1];
                }
            } else {
                field_5481[var1] += arg2[var1] * arg0;
                if (field_5481[var1] > arg3[var1]) {
                    field_5481[var1] = arg3[var1];
                }
            }
        }
    }
    return field_5481;
};
