import { GameShell } from '../../../framework/baseapp/GameShell';
import { quat4 } from '../../../glMatrix/quat4';
import { vec3 } from '../../../glMatrix/vec3';
// 783 obf: bootstrap.buw.d
let method_4171: (
    arg0: number,
    arg1: Float32Array,
    arg2: Float32Array,
    arg3: number[],
    arg4: Float32Array
) => Float32Array<ArrayBufferLike>;

// 783 obf: bootstrap.buw.f
const field_4464 = vec3.create();
// 783 obf: bootstrap.buw.m
const field_4465 = vec3.create();
// 783 obf: bootstrap.buw.k
const field_4466 = vec3.create();
// 783 obf: bootstrap.buw.i
let field_4467 = vec3.create();
// 783 obf: bootstrap.buw.g
const field_4468 = vec3.create();
// 783 obf: bootstrap.buw.j
const field_4469 = vec3.create();
// 783 obf: bootstrap.buw.e
const field_4470 = vec3.create();

// 783 obf: bootstrap.buw.c
// 783 obf: bootstrap.buw
export class CameraMovement {
    // 783 obf: bootstrap.buw.h
    static readonly #field_4471 = vec3.create();

    // 783 obf: bootstrap.buw.a
    static readonly #field_4472 = quat4.create();

    // 783 obf: bootstrap.buw.b
    static readonly #field_4474 = 0.8;

    private constructor() {}

    // 783 obf: bootstrap.buw._ubx
    static readonly field_659: number = 0;

    // 783 obf: bootstrap.buw._ubz
    static readonly field_660: number = 1;

    // 783 obf: bootstrap.buw._ucb
    static readonly field_661: number = 2;

    // 783 obf: bootstrap.buw._ucc
    static method_632(arg0: number): boolean {
        return arg0 === CameraMovement.field_659 || arg0 === CameraMovement.field_660;
    }

    // 783 obf: bootstrap.buw._ucd
    static method_633(arg0: number): boolean {
        return arg0 === CameraMovement.field_659 || arg0 === CameraMovement.field_660 || arg0 === CameraMovement.field_661;
    }

    // 783 obf: bootstrap.buw._uce
    static readonly field_662: number = Number.POSITIVE_INFINITY;

    // 783 obf: bootstrap.buw._ucg
    static method_634(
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
        (vec3.method_597 as ((arg0: number[], arg1_2: typeof arg1, arg2: typeof field_4464) => number[]) & typeof vec3.method_597)(
            arg2,
            arg1,
            field_4464
        );
        const var1 = (vec3.length as ((arg0: typeof field_4464) => number) & typeof vec3.length)(field_4464);
        if (var1 === 0) {
            return;
        }
        if (arg4[0] === CameraMovement.field_662 || (arg8 > 0 && var1 > arg8)) {
            (vec3.set as ((arg0: unknown[], arg1_2: typeof arg1) => unknown[]) & typeof vec3.set)(arg2, arg1);
            vec3.method_590(arg3);
            return;
        }
        const var2 = arg0 / GameShell.field_542;
        vec3.set(arg4, field_4465);
        if (arg6 > 0) {
            (vec3.scale as ((arg0: typeof field_4465, arg1: number) => number[]) & typeof vec3.scale)(field_4465, (var1 / arg6) * arg7);
        }
        field_4467 = (
            method_4171 as ((
                arg0: number,
                arg1: typeof arg3,
                arg2: typeof arg4,
                arg3_2: typeof arg5,
                arg4_2: typeof field_4464
            ) => Float32Array<ArrayBufferLike>) &
                typeof method_4171
        )(var2, arg3, arg4, arg5, field_4464);
        vec3.method_604(arg3, field_4467, CameraMovement.#field_4474);
        if (var1 < arg9 && vec3.length(arg3) < arg9) {
            (vec3.set as ((arg0: unknown[], arg1_2: typeof arg1) => unknown[]) & typeof vec3.set)(arg2, arg1);
            vec3.method_590(arg3);
        } else {
            (vec3.scale as ((arg0: typeof arg3, arg1: number, arg2: typeof field_4464) => number[]) & typeof vec3.scale)(
                arg3,
                var2,
                field_4464
            );
            (vec3.add as ((arg0: unknown[], arg1: typeof field_4464) => unknown[]) & typeof vec3.add)(arg1 as unknown[], field_4464);
        }
    }

    // 783 obf: bootstrap.buw._uci
    static method_635(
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
        (vec3.method_597 as ((arg0: number[], arg1_2: typeof arg1, arg2: typeof field_4464) => number[]) & typeof vec3.method_597)(
            arg3,
            arg1,
            field_4464
        );
        quat4.method_594(arg2, field_4464);
        const var1 = (vec3.length as ((arg0: typeof field_4464) => number) & typeof vec3.length)(field_4464);
        if (var1 === 0) {
            return;
        }
        if (arg5[0] === CameraMovement.field_662 || (arg9 > 0 && var1 > arg9) || var1 < arg10) {
            (vec3.set as ((arg0: unknown[], arg1_2: typeof arg1) => unknown[]) & typeof vec3.set)(arg3, arg1);
            vec3.method_590(arg4);
            return;
        }
        const var2 = arg0 / GameShell.field_542;
        vec3.set(arg5, field_4465);
        if (arg7 > 0) {
            (vec3.scale as ((arg0: typeof field_4465, arg1: number) => number[]) & typeof vec3.scale)(field_4465, (var1 / arg7) * arg8);
        }

        quat4.method_594(arg2, arg4, field_4469);
        field_4467 = method_4171(var2, field_4469, field_4465, arg6, field_4464);
        quat4.method_628(arg2, CameraMovement.#field_4472);
        quat4.method_594(CameraMovement.#field_4472, field_4467);
        vec3.method_604(arg4, field_4467, CameraMovement.#field_4474);
        (vec3.scale as ((arg0: number[], arg1: number, arg2: typeof field_4464) => number[]) & typeof vec3.scale)(arg4, var2, field_4464);
        (vec3.add as ((arg0: unknown[], arg1: typeof field_4464) => unknown[]) & typeof vec3.add)(arg1 as unknown[], field_4464);
    }

    // 783 obf: bootstrap.buw._uck
    static method_636(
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
        (vec3.method_597 as ((arg0: number[], arg1_2: typeof arg1, arg2: typeof field_4464) => number[]) & typeof vec3.method_597)(
            arg3,
            arg1,
            field_4464
        );
        quat4.method_594(arg2, field_4464);
        const var1 = (vec3.length as ((arg0: typeof field_4464) => number) & typeof vec3.length)(field_4464);
        if (var1 === 0) {
            return;
        }
        if (arg5[0] === CameraMovement.field_662 || (arg7 > 0 && var1 > arg7) || var1 < arg8) {
            (vec3.set as ((arg0: unknown[], arg1_2: typeof arg1) => unknown[]) & typeof vec3.set)(arg3, arg1);
            vec3.method_590(arg4);
            return;
        }
        const var2 = arg0 / GameShell.field_542;

        quat4.method_594(arg2, arg4, field_4469);
        for (let var3 = 0; var3 < 3; var3++) {
            field_4465[var3] = arg5[var3] * field_4464[var3];
        }
        vec3.set(field_4469, field_4467);
        (vec3.add as ((arg0: typeof field_4467, arg1: number[]) => unknown[]) & typeof vec3.add)(
            field_4467,
            (vec3.scale as ((arg0: typeof field_4465, arg1: number) => number[]) & typeof vec3.scale)(field_4465, var2)
        );
        (vec3.scale as ((arg0: typeof field_4467, arg1: number) => number[]) & typeof vec3.scale)(field_4467, 1 / arg6);
        quat4.method_628(arg2, CameraMovement.#field_4472);
        quat4.method_594(CameraMovement.#field_4472, field_4467);
        vec3.set(field_4467, arg4);
        (vec3.scale as ((arg0: number[], arg1: number, arg2: typeof field_4464) => number[]) & typeof vec3.scale)(arg4, var2, field_4464);
        (vec3.add as ((arg0: unknown[], arg1: typeof field_4464) => unknown[]) & typeof vec3.add)(arg1 as unknown[], field_4464);
    }
}

// 783 obf: bootstrap.buw.d
method_4171 = (arg0: number, arg1: Float32Array, arg2: Float32Array, arg3: number[], arg4: Float32Array) => {
    vec3.set(arg1, field_4467);
    (vec3.method_598 as ((arg0: typeof arg1, arg1_2: typeof arg1, arg2: typeof field_4466) => number[]) & typeof vec3.method_598)(
        arg1,
        arg1,
        field_4466
    );
    (vec3.scale as ((arg0: typeof arg2, arg1: number, arg2_2: typeof field_4470) => number[]) & typeof vec3.scale)(arg2, 2, field_4470);
    (vec3.method_607 as ((arg0: typeof field_4466, arg1: typeof field_4470) => number[]) & typeof vec3.method_607)(field_4466, field_4470);
    for (let var1 = 0; var1 < 3; var1++) {
        if (field_4466[var1] > Math.abs(arg4[var1])) {
            if (arg4[var1] < 0) {
                field_4467[var1] += arg2[var1] * arg0;
                if (field_4467[var1] > 0) {
                    field_4467[var1] = 0;
                }
            } else {
                field_4467[var1] -= arg2[var1] * arg0;
                if (field_4467[var1] < 0) {
                    field_4467[var1] = 0;
                }
            }
        } else if (Math.abs(arg1[var1]) < arg3[var1]) {
            if (arg4[var1] < 0) {
                field_4467[var1] -= arg2[var1] * arg0;
                if (field_4467[var1] < -arg3[var1]) {
                    field_4467[var1] = -arg3[var1];
                }
            } else {
                field_4467[var1] += arg2[var1] * arg0;
                if (field_4467[var1] > arg3[var1]) {
                    field_4467[var1] = arg3[var1];
                }
            }
        }
    }
    return field_4467;
};
