import { GameShell } from '../../../framework/baseapp/GameShell';
import { quat4 } from '../../../glMatrix/quat4';
import { vec3 } from '../../../glMatrix/vec3';
// 855 obf: bootstrap.kc.d
let method_4704: (
    arg0: number,
    arg1: Float32Array,
    arg2: Float32Array,
    arg3: number[],
    arg4: Float32Array
) => Float32Array<ArrayBufferLike>;

// 855 obf: bootstrap.kc.g
const field_5690 = vec3.create();
// 855 obf: bootstrap.kc.k
const field_5691 = vec3.create();
// 855 obf: bootstrap.kc.n
const field_5692 = vec3.create();
// 855 obf: bootstrap.kc.j
let field_5693 = vec3.create();
// 855 obf: bootstrap.kc.h
const field_5694 = vec3.create();
// 855 obf: bootstrap.kc.m
const field_5695 = vec3.create();
// 855 obf: bootstrap.kc.e
const field_5696 = vec3.create();

// 855 obf: bootstrap.kc.c
// 855 obf: bootstrap.kc
export class CameraMovement {
    // 855 obf: bootstrap.kc.i
    static readonly #field_5697 = vec3.create();

    // 855 obf: bootstrap.kc.a
    static readonly #field_5698 = quat4.create();

    // 855 obf: bootstrap.kc.b
    static readonly #field_5700 = 0.8;

    private constructor() {}

    // 855 obf: bootstrap.kc._vpa
    static readonly field_2323: number = 0;

    // 855 obf: bootstrap.kc._vpb
    static readonly field_2324: number = 1;

    // 855 obf: bootstrap.kc._vpd
    static readonly field_2325: number = 2;

    // 855 obf: bootstrap.kc._vpf
    static method_2026(arg0: number): boolean {
        return arg0 === CameraMovement.field_2323 || arg0 === CameraMovement.field_2324;
    }

    // 855 obf: bootstrap.kc._vpg
    static method_2027(arg0: number): boolean {
        return arg0 === CameraMovement.field_2323 || arg0 === CameraMovement.field_2324 || arg0 === CameraMovement.field_2325;
    }

    // 855 obf: bootstrap.kc._vph
    static readonly field_2326: number = Number.POSITIVE_INFINITY;

    // 855 obf: bootstrap.kc._vpj
    static method_2028(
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
        (vec3.method_325 as ((arg0: number[], arg1_2: typeof arg1, arg2: typeof field_5690) => number[]) & typeof vec3.method_325)(
            arg2,
            arg1,
            field_5690
        );
        const var1 = (vec3.length as ((arg0: typeof field_5690) => number) & typeof vec3.length)(field_5690);
        if (var1 === 0) {
            return;
        }
        if (arg4[0] === CameraMovement.field_2326 || (arg8 > 0 && var1 > arg8)) {
            (vec3.set as ((arg0: unknown[], arg1_2: typeof arg1) => unknown[]) & typeof vec3.set)(arg2, arg1);
            vec3.method_316(arg3);
            return;
        }
        const var2 = arg0 / GameShell.field_583;
        vec3.set(arg4, field_5691);
        if (arg6 > 0) {
            (vec3.scale as ((arg0: typeof field_5691, arg1: number) => number[]) & typeof vec3.scale)(field_5691, (var1 / arg6) * arg7);
        }
        field_5693 = (
            method_4704 as ((
                arg0: number,
                arg1: typeof arg3,
                arg2: typeof arg4,
                arg3_2: typeof arg5,
                arg4_2: typeof field_5690
            ) => Float32Array<ArrayBufferLike>) &
                typeof method_4704
        )(var2, arg3, arg4, arg5, field_5690);
        vec3.method_332(arg3, field_5693, CameraMovement.#field_5700);
        if (var1 < arg9 && vec3.length(arg3) < arg9) {
            (vec3.set as ((arg0: unknown[], arg1_2: typeof arg1) => unknown[]) & typeof vec3.set)(arg2, arg1);
            vec3.method_316(arg3);
        } else {
            (vec3.scale as ((arg0: typeof arg3, arg1: number, arg2: typeof field_5690) => number[]) & typeof vec3.scale)(
                arg3,
                var2,
                field_5690
            );
            (vec3.add as ((arg0: unknown[], arg1: typeof field_5690) => unknown[]) & typeof vec3.add)(arg1 as unknown[], field_5690);
        }
    }

    // 855 obf: bootstrap.kc._vpl
    static method_2029(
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
        (vec3.method_325 as ((arg0: number[], arg1_2: typeof arg1, arg2: typeof field_5690) => number[]) & typeof vec3.method_325)(
            arg3,
            arg1,
            field_5690
        );
        quat4.method_322(arg2, field_5690);
        const var1 = (vec3.length as ((arg0: typeof field_5690) => number) & typeof vec3.length)(field_5690);
        if (var1 === 0) {
            return;
        }
        if (arg5[0] === CameraMovement.field_2326 || (arg9 > 0 && var1 > arg9) || var1 < arg10) {
            (vec3.set as ((arg0: unknown[], arg1_2: typeof arg1) => unknown[]) & typeof vec3.set)(arg3, arg1);
            vec3.method_316(arg4);
            return;
        }
        const var2 = arg0 / GameShell.field_583;
        vec3.set(arg5, field_5691);
        if (arg7 > 0) {
            (vec3.scale as ((arg0: typeof field_5691, arg1: number) => number[]) & typeof vec3.scale)(field_5691, (var1 / arg7) * arg8);
        }

        quat4.method_322(arg2, arg4, field_5695);
        field_5693 = method_4704(var2, field_5695, field_5691, arg6, field_5690);
        quat4.method_783(arg2, CameraMovement.#field_5698);
        quat4.method_322(CameraMovement.#field_5698, field_5693);
        vec3.method_332(arg4, field_5693, CameraMovement.#field_5700);
        (vec3.scale as ((arg0: number[], arg1: number, arg2: typeof field_5690) => number[]) & typeof vec3.scale)(arg4, var2, field_5690);
        (vec3.add as ((arg0: unknown[], arg1: typeof field_5690) => unknown[]) & typeof vec3.add)(arg1 as unknown[], field_5690);
    }

    // 855 obf: bootstrap.kc._vpn
    static method_2030(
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
        (vec3.method_325 as ((arg0: number[], arg1_2: typeof arg1, arg2: typeof field_5690) => number[]) & typeof vec3.method_325)(
            arg3,
            arg1,
            field_5690
        );
        quat4.method_322(arg2, field_5690);
        const var1 = (vec3.length as ((arg0: typeof field_5690) => number) & typeof vec3.length)(field_5690);
        if (var1 === 0) {
            return;
        }
        if (arg5[0] === CameraMovement.field_2326 || (arg7 > 0 && var1 > arg7) || var1 < arg8) {
            (vec3.set as ((arg0: unknown[], arg1_2: typeof arg1) => unknown[]) & typeof vec3.set)(arg3, arg1);
            vec3.method_316(arg4);
            return;
        }
        const var2 = arg0 / GameShell.field_583;

        quat4.method_322(arg2, arg4, field_5695);
        for (let var3 = 0; var3 < 3; var3++) {
            field_5691[var3] = arg5[var3] * field_5690[var3];
        }
        vec3.set(field_5695, field_5693);
        (vec3.add as ((arg0: typeof field_5693, arg1: number[]) => unknown[]) & typeof vec3.add)(
            field_5693,
            (vec3.scale as ((arg0: typeof field_5691, arg1: number) => number[]) & typeof vec3.scale)(field_5691, var2)
        );
        (vec3.scale as ((arg0: typeof field_5693, arg1: number) => number[]) & typeof vec3.scale)(field_5693, 1 / arg6);
        quat4.method_783(arg2, CameraMovement.#field_5698);
        quat4.method_322(CameraMovement.#field_5698, field_5693);
        vec3.set(field_5693, arg4);
        (vec3.scale as ((arg0: number[], arg1: number, arg2: typeof field_5690) => number[]) & typeof vec3.scale)(arg4, var2, field_5690);
        (vec3.add as ((arg0: unknown[], arg1: typeof field_5690) => unknown[]) & typeof vec3.add)(arg1 as unknown[], field_5690);
    }
}

// 855 obf: bootstrap.kc.d
method_4704 = (arg0: number, arg1: Float32Array, arg2: Float32Array, arg3: number[], arg4: Float32Array) => {
    vec3.set(arg1, field_5693);
    (vec3.method_326 as ((arg0: typeof arg1, arg1_2: typeof arg1, arg2: typeof field_5692) => number[]) & typeof vec3.method_326)(
        arg1,
        arg1,
        field_5692
    );
    (vec3.scale as ((arg0: typeof arg2, arg1: number, arg2_2: typeof field_5696) => number[]) & typeof vec3.scale)(arg2, 2, field_5696);
    (vec3.method_335 as ((arg0: typeof field_5692, arg1: typeof field_5696) => number[]) & typeof vec3.method_335)(field_5692, field_5696);
    for (let var1 = 0; var1 < 3; var1++) {
        if (field_5692[var1] > Math.abs(arg4[var1])) {
            if (arg4[var1] < 0) {
                field_5693[var1] += arg2[var1] * arg0;
                if (field_5693[var1] > 0) {
                    field_5693[var1] = 0;
                }
            } else {
                field_5693[var1] -= arg2[var1] * arg0;
                if (field_5693[var1] < 0) {
                    field_5693[var1] = 0;
                }
            }
        } else if (Math.abs(arg1[var1]) < arg3[var1]) {
            if (arg4[var1] < 0) {
                field_5693[var1] -= arg2[var1] * arg0;
                if (field_5693[var1] < -arg3[var1]) {
                    field_5693[var1] = -arg3[var1];
                }
            } else {
                field_5693[var1] += arg2[var1] * arg0;
                if (field_5693[var1] > arg3[var1]) {
                    field_5693[var1] = arg3[var1];
                }
            }
        }
    }
    return field_5693;
};
