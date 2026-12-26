import { GameShell } from '../../../framework/baseapp/GameShell';
import { quat4 } from '../../../glMatrix/quat4';
import { vec3 } from '../../../glMatrix/vec3';
// 854 obf: bootstrap.bqv.d
let method_4658: (
    arg0: number,
    arg1: Float32Array,
    arg2: Float32Array,
    arg3: number[],
    arg4: Float32Array
) => Float32Array<ArrayBufferLike>;

// 854 obf: bootstrap.bqv.g
const field_5510 = vec3.create();
// 854 obf: bootstrap.bqv.j
const field_5511 = vec3.create();
// 854 obf: bootstrap.bqv.n
const field_5512 = vec3.create();
// 854 obf: bootstrap.bqv.k
let field_5513 = vec3.create();
// 854 obf: bootstrap.bqv.h
const field_5514 = vec3.create();
// 854 obf: bootstrap.bqv.m
const field_5515 = vec3.create();
// 854 obf: bootstrap.bqv.e
const field_5516 = vec3.create();

// 854 obf: bootstrap.bqv.c
// 854 obf: bootstrap.bqv
export class CameraMovement {
    // 854 obf: bootstrap.bqv.i
    static readonly #field_5517 = vec3.create();

    // 854 obf: bootstrap.bqv.a
    static readonly #field_5518 = quat4.create();

    // 854 obf: bootstrap.bqv.b
    static readonly #field_5520 = 0.8;

    private constructor() {}

    // 854 obf: bootstrap.bqv._vpk
    static readonly field_1906: number = 0;

    // 854 obf: bootstrap.bqv._vpm
    static readonly field_1907: number = 1;

    // 854 obf: bootstrap.bqv._vpo
    static readonly field_1908: number = 2;

    // 854 obf: bootstrap.bqv._vpq
    static method_1993(arg0: number): boolean {
        return arg0 === CameraMovement.field_1906 || arg0 === CameraMovement.field_1907;
    }

    // 854 obf: bootstrap.bqv._vpr
    static method_1994(arg0: number): boolean {
        return arg0 === CameraMovement.field_1906 || arg0 === CameraMovement.field_1907 || arg0 === CameraMovement.field_1908;
    }

    // 854 obf: bootstrap.bqv._vps
    static readonly field_1909: number = Number.POSITIVE_INFINITY;

    // 854 obf: bootstrap.bqv._vpt
    static method_1995(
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
        (vec3.method_23 as ((arg0: number[], arg1_2: typeof arg1, arg2: typeof field_5510) => number[]) & typeof vec3.method_23)(
            arg2,
            arg1,
            field_5510
        );
        const var1 = (vec3.length as ((arg0: typeof field_5510) => number) & typeof vec3.length)(field_5510);
        if (var1 === 0) {
            return;
        }
        if (arg4[0] === CameraMovement.field_1909 || (arg8 > 0 && var1 > arg8)) {
            (vec3.set as ((arg0: unknown[], arg1_2: typeof arg1) => unknown[]) & typeof vec3.set)(arg2, arg1);
            vec3.method_22(arg3);
            return;
        }
        const var2 = arg0 / GameShell.field_1329;
        vec3.set(arg4, field_5511);
        if (arg6 > 0) {
            (vec3.scale as ((arg0: typeof field_5511, arg1: number) => number[]) & typeof vec3.scale)(field_5511, (var1 / arg6) * arg7);
        }
        field_5513 = (
            method_4658 as ((
                arg0: number,
                arg1: typeof arg3,
                arg2: typeof arg4,
                arg3_2: typeof arg5,
                arg4_2: typeof field_5510
            ) => Float32Array<ArrayBufferLike>) &
                typeof method_4658
        )(var2, arg3, arg4, arg5, field_5510);
        vec3.method_30(arg3, field_5513, CameraMovement.#field_5520);
        if (var1 < arg9 && vec3.length(arg3) < arg9) {
            (vec3.set as ((arg0: unknown[], arg1_2: typeof arg1) => unknown[]) & typeof vec3.set)(arg2, arg1);
            vec3.method_22(arg3);
        } else {
            (vec3.scale as ((arg0: typeof arg3, arg1: number, arg2: typeof field_5510) => number[]) & typeof vec3.scale)(
                arg3,
                var2,
                field_5510
            );
            (vec3.add as ((arg0: unknown[], arg1: typeof field_5510) => unknown[]) & typeof vec3.add)(arg1 as unknown[], field_5510);
        }
    }

    // 854 obf: bootstrap.bqv._vpu
    static method_1996(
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
        (vec3.method_23 as ((arg0: number[], arg1_2: typeof arg1, arg2: typeof field_5510) => number[]) & typeof vec3.method_23)(
            arg3,
            arg1,
            field_5510
        );
        quat4.method_40(arg2, field_5510);
        const var1 = (vec3.length as ((arg0: typeof field_5510) => number) & typeof vec3.length)(field_5510);
        if (var1 === 0) {
            return;
        }
        if (arg5[0] === CameraMovement.field_1909 || (arg9 > 0 && var1 > arg9) || var1 < arg10) {
            (vec3.set as ((arg0: unknown[], arg1_2: typeof arg1) => unknown[]) & typeof vec3.set)(arg3, arg1);
            vec3.method_22(arg4);
            return;
        }
        const var2 = arg0 / GameShell.field_1329;
        vec3.set(arg5, field_5511);
        if (arg7 > 0) {
            (vec3.scale as ((arg0: typeof field_5511, arg1: number) => number[]) & typeof vec3.scale)(field_5511, (var1 / arg7) * arg8);
        }

        quat4.method_40(arg2, arg4, field_5515);
        field_5513 = method_4658(var2, field_5515, field_5511, arg6, field_5510);
        quat4.method_707(arg2, CameraMovement.#field_5518);
        quat4.method_40(CameraMovement.#field_5518, field_5513);
        vec3.method_30(arg4, field_5513, CameraMovement.#field_5520);
        (vec3.scale as ((arg0: number[], arg1: number, arg2: typeof field_5510) => number[]) & typeof vec3.scale)(arg4, var2, field_5510);
        (vec3.add as ((arg0: unknown[], arg1: typeof field_5510) => unknown[]) & typeof vec3.add)(arg1 as unknown[], field_5510);
    }

    // 854 obf: bootstrap.bqv._vpw
    static method_1997(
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
        (vec3.method_23 as ((arg0: number[], arg1_2: typeof arg1, arg2: typeof field_5510) => number[]) & typeof vec3.method_23)(
            arg3,
            arg1,
            field_5510
        );
        quat4.method_40(arg2, field_5510);
        const var1 = (vec3.length as ((arg0: typeof field_5510) => number) & typeof vec3.length)(field_5510);
        if (var1 === 0) {
            return;
        }
        if (arg5[0] === CameraMovement.field_1909 || (arg7 > 0 && var1 > arg7) || var1 < arg8) {
            (vec3.set as ((arg0: unknown[], arg1_2: typeof arg1) => unknown[]) & typeof vec3.set)(arg3, arg1);
            vec3.method_22(arg4);
            return;
        }
        const var2 = arg0 / GameShell.field_1329;

        quat4.method_40(arg2, arg4, field_5515);
        for (let var3 = 0; var3 < 3; var3++) {
            field_5511[var3] = arg5[var3] * field_5510[var3];
        }
        vec3.set(field_5515, field_5513);
        (vec3.add as ((arg0: typeof field_5513, arg1: number[]) => unknown[]) & typeof vec3.add)(
            field_5513,
            (vec3.scale as ((arg0: typeof field_5511, arg1: number) => number[]) & typeof vec3.scale)(field_5511, var2)
        );
        (vec3.scale as ((arg0: typeof field_5513, arg1: number) => number[]) & typeof vec3.scale)(field_5513, 1 / arg6);
        quat4.method_707(arg2, CameraMovement.#field_5518);
        quat4.method_40(CameraMovement.#field_5518, field_5513);
        vec3.set(field_5513, arg4);
        (vec3.scale as ((arg0: number[], arg1: number, arg2: typeof field_5510) => number[]) & typeof vec3.scale)(arg4, var2, field_5510);
        (vec3.add as ((arg0: unknown[], arg1: typeof field_5510) => unknown[]) & typeof vec3.add)(arg1 as unknown[], field_5510);
    }
}

// 854 obf: bootstrap.bqv.d
method_4658 = (arg0: number, arg1: Float32Array, arg2: Float32Array, arg3: number[], arg4: Float32Array) => {
    vec3.set(arg1, field_5513);
    (vec3.method_24 as ((arg0: typeof arg1, arg1_2: typeof arg1, arg2: typeof field_5512) => number[]) & typeof vec3.method_24)(
        arg1,
        arg1,
        field_5512
    );
    (vec3.scale as ((arg0: typeof arg2, arg1: number, arg2_2: typeof field_5516) => number[]) & typeof vec3.scale)(arg2, 2, field_5516);
    (vec3.method_34 as ((arg0: typeof field_5512, arg1: typeof field_5516) => number[]) & typeof vec3.method_34)(field_5512, field_5516);
    for (let var1 = 0; var1 < 3; var1++) {
        if (field_5512[var1] > Math.abs(arg4[var1])) {
            if (arg4[var1] < 0) {
                field_5513[var1] += arg2[var1] * arg0;
                if (field_5513[var1] > 0) {
                    field_5513[var1] = 0;
                }
            } else {
                field_5513[var1] -= arg2[var1] * arg0;
                if (field_5513[var1] < 0) {
                    field_5513[var1] = 0;
                }
            }
        } else if (Math.abs(arg1[var1]) < arg3[var1]) {
            if (arg4[var1] < 0) {
                field_5513[var1] -= arg2[var1] * arg0;
                if (field_5513[var1] < -arg3[var1]) {
                    field_5513[var1] = -arg3[var1];
                }
            } else {
                field_5513[var1] += arg2[var1] * arg0;
                if (field_5513[var1] > arg3[var1]) {
                    field_5513[var1] = arg3[var1];
                }
            }
        }
    }
    return field_5513;
};
