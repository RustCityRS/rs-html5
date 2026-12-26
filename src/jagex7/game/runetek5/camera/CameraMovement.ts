import { GameShell } from '../../../framework/baseapp/GameShell';
import { quat4 } from '../../../glMatrix/quat4';
import { vec3 } from '../../../glMatrix/vec3';
// 831 obf: bootstrap.kv.d
let method_4811: (
    arg0: number,
    arg1: Float32Array,
    arg2: Float32Array,
    arg3: number[],
    arg4: Float32Array
) => Float32Array<ArrayBufferLike>;

// 831 obf: bootstrap.kv.g
const field_6144 = vec3.create();
// 831 obf: bootstrap.kv.m
const field_6145 = vec3.create();
// 831 obf: bootstrap.kv.n
const field_6146 = vec3.create();
// 831 obf: bootstrap.kv.j
let field_6147 = vec3.create();
// 831 obf: bootstrap.kv.h
const field_6148 = vec3.create();
// 831 obf: bootstrap.kv.k
const field_6149 = vec3.create();
// 831 obf: bootstrap.kv.e
const field_6150 = vec3.create();

// 831 obf: bootstrap.kv.c
// 831 obf: bootstrap.kv
export class CameraMovement {
    // 831 obf: bootstrap.kv.i
    static readonly #field_6151 = vec3.create();

    // 831 obf: bootstrap.kv.a
    static readonly #field_6152 = quat4.create();

    // 831 obf: bootstrap.kv.b
    static readonly #field_6154 = 0.8;

    private constructor() {}

    // 831 obf: bootstrap.kv._vms
    static readonly field_3508: number = 0;

    // 831 obf: bootstrap.kv._vmu
    static readonly field_3509: number = 1;

    // 831 obf: bootstrap.kv._vmw
    static readonly field_3510: number = 2;

    // 831 obf: bootstrap.kv._vmx
    static method_2952(arg0: number): boolean {
        return arg0 === CameraMovement.field_3508 || arg0 === CameraMovement.field_3509;
    }

    // 831 obf: bootstrap.kv._vmz
    static method_2953(arg0: number): boolean {
        return arg0 === CameraMovement.field_3508 || arg0 === CameraMovement.field_3509 || arg0 === CameraMovement.field_3510;
    }

    // 831 obf: bootstrap.kv._vnb
    static readonly field_3511: number = Number.POSITIVE_INFINITY;

    // 831 obf: bootstrap.kv._vnc
    static method_2954(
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
        (vec3.method_184 as ((arg0: number[], arg1_2: typeof arg1, arg2: typeof field_6144) => number[]) & typeof vec3.method_184)(
            arg2,
            arg1,
            field_6144
        );
        const var1 = (vec3.length as ((arg0: typeof field_6144) => number) & typeof vec3.length)(field_6144);
        if (var1 === 0) {
            return;
        }
        if (arg4[0] === CameraMovement.field_3511 || (arg8 > 0 && var1 > arg8)) {
            (vec3.set as ((arg0: unknown[], arg1_2: typeof arg1) => unknown[]) & typeof vec3.set)(arg2, arg1);
            vec3.method_168(arg3);
            return;
        }
        const var2 = arg0 / GameShell.field_553;
        vec3.set(arg4, field_6145);
        if (arg6 > 0) {
            (vec3.scale as ((arg0: typeof field_6145, arg1: number) => number[]) & typeof vec3.scale)(field_6145, (var1 / arg6) * arg7);
        }
        field_6147 = (
            method_4811 as ((
                arg0: number,
                arg1: typeof arg3,
                arg2: typeof arg4,
                arg3_2: typeof arg5,
                arg4_2: typeof field_6144
            ) => Float32Array<ArrayBufferLike>) &
                typeof method_4811
        )(var2, arg3, arg4, arg5, field_6144);
        vec3.method_191(arg3, field_6147, CameraMovement.#field_6154);
        if (var1 < arg9 && vec3.length(arg3) < arg9) {
            (vec3.set as ((arg0: unknown[], arg1_2: typeof arg1) => unknown[]) & typeof vec3.set)(arg2, arg1);
            vec3.method_168(arg3);
        } else {
            (vec3.scale as ((arg0: typeof arg3, arg1: number, arg2: typeof field_6144) => number[]) & typeof vec3.scale)(
                arg3,
                var2,
                field_6144
            );
            (vec3.add as ((arg0: unknown[], arg1: typeof field_6144) => unknown[]) & typeof vec3.add)(arg1 as unknown[], field_6144);
        }
    }

    // 831 obf: bootstrap.kv._vne
    static method_2955(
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
        (vec3.method_184 as ((arg0: number[], arg1_2: typeof arg1, arg2: typeof field_6144) => number[]) & typeof vec3.method_184)(
            arg3,
            arg1,
            field_6144
        );
        quat4.method_368(arg2, field_6144);
        const var1 = (vec3.length as ((arg0: typeof field_6144) => number) & typeof vec3.length)(field_6144);
        if (var1 === 0) {
            return;
        }
        if (arg5[0] === CameraMovement.field_3511 || (arg9 > 0 && var1 > arg9) || var1 < arg10) {
            (vec3.set as ((arg0: unknown[], arg1_2: typeof arg1) => unknown[]) & typeof vec3.set)(arg3, arg1);
            vec3.method_168(arg4);
            return;
        }
        const var2 = arg0 / GameShell.field_553;
        vec3.set(arg5, field_6145);
        if (arg7 > 0) {
            (vec3.scale as ((arg0: typeof field_6145, arg1: number) => number[]) & typeof vec3.scale)(field_6145, (var1 / arg7) * arg8);
        }

        quat4.method_368(arg2, arg4, field_6149);
        field_6147 = method_4811(var2, field_6149, field_6145, arg6, field_6144);
        quat4.method_607(arg2, CameraMovement.#field_6152);
        quat4.method_368(CameraMovement.#field_6152, field_6147);
        vec3.method_191(arg4, field_6147, CameraMovement.#field_6154);
        (vec3.scale as ((arg0: number[], arg1: number, arg2: typeof field_6144) => number[]) & typeof vec3.scale)(arg4, var2, field_6144);
        (vec3.add as ((arg0: unknown[], arg1: typeof field_6144) => unknown[]) & typeof vec3.add)(arg1 as unknown[], field_6144);
    }

    // 831 obf: bootstrap.kv._vng
    static method_2956(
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
        (vec3.method_184 as ((arg0: number[], arg1_2: typeof arg1, arg2: typeof field_6144) => number[]) & typeof vec3.method_184)(
            arg3,
            arg1,
            field_6144
        );
        quat4.method_368(arg2, field_6144);
        const var1 = (vec3.length as ((arg0: typeof field_6144) => number) & typeof vec3.length)(field_6144);
        if (var1 === 0) {
            return;
        }
        if (arg5[0] === CameraMovement.field_3511 || (arg7 > 0 && var1 > arg7) || var1 < arg8) {
            (vec3.set as ((arg0: unknown[], arg1_2: typeof arg1) => unknown[]) & typeof vec3.set)(arg3, arg1);
            vec3.method_168(arg4);
            return;
        }
        const var2 = arg0 / GameShell.field_553;

        quat4.method_368(arg2, arg4, field_6149);
        for (let var3 = 0; var3 < 3; var3++) {
            field_6145[var3] = arg5[var3] * field_6144[var3];
        }
        vec3.set(field_6149, field_6147);
        (vec3.add as ((arg0: typeof field_6147, arg1: number[]) => unknown[]) & typeof vec3.add)(
            field_6147,
            (vec3.scale as ((arg0: typeof field_6145, arg1: number) => number[]) & typeof vec3.scale)(field_6145, var2)
        );
        (vec3.scale as ((arg0: typeof field_6147, arg1: number) => number[]) & typeof vec3.scale)(field_6147, 1 / arg6);
        quat4.method_607(arg2, CameraMovement.#field_6152);
        quat4.method_368(CameraMovement.#field_6152, field_6147);
        vec3.set(field_6147, arg4);
        (vec3.scale as ((arg0: number[], arg1: number, arg2: typeof field_6144) => number[]) & typeof vec3.scale)(arg4, var2, field_6144);
        (vec3.add as ((arg0: unknown[], arg1: typeof field_6144) => unknown[]) & typeof vec3.add)(arg1 as unknown[], field_6144);
    }
}

// 831 obf: bootstrap.kv.d
method_4811 = (arg0: number, arg1: Float32Array, arg2: Float32Array, arg3: number[], arg4: Float32Array) => {
    vec3.set(arg1, field_6147);
    (vec3.method_185 as ((arg0: typeof arg1, arg1_2: typeof arg1, arg2: typeof field_6146) => number[]) & typeof vec3.method_185)(
        arg1,
        arg1,
        field_6146
    );
    (vec3.scale as ((arg0: typeof arg2, arg1: number, arg2_2: typeof field_6150) => number[]) & typeof vec3.scale)(arg2, 2, field_6150);
    (vec3.method_194 as ((arg0: typeof field_6146, arg1: typeof field_6150) => number[]) & typeof vec3.method_194)(field_6146, field_6150);
    for (let var1 = 0; var1 < 3; var1++) {
        if (field_6146[var1] > Math.abs(arg4[var1])) {
            if (arg4[var1] < 0) {
                field_6147[var1] += arg2[var1] * arg0;
                if (field_6147[var1] > 0) {
                    field_6147[var1] = 0;
                }
            } else {
                field_6147[var1] -= arg2[var1] * arg0;
                if (field_6147[var1] < 0) {
                    field_6147[var1] = 0;
                }
            }
        } else if (Math.abs(arg1[var1]) < arg3[var1]) {
            if (arg4[var1] < 0) {
                field_6147[var1] -= arg2[var1] * arg0;
                if (field_6147[var1] < -arg3[var1]) {
                    field_6147[var1] = -arg3[var1];
                }
            } else {
                field_6147[var1] += arg2[var1] * arg0;
                if (field_6147[var1] > arg3[var1]) {
                    field_6147[var1] = arg3[var1];
                }
            }
        }
    }
    return field_6147;
};
