import { GameShell } from '../../../framework/baseapp/GameShell';
import { quat4 } from '../../../glMatrix/quat4';
import { vec3 } from '../../../glMatrix/vec3';
// 822 obf: bootstrap.yr.e
let method_4770: (
    arg0: number,
    arg1: Float32Array,
    arg2: Float32Array,
    arg3: number[],
    arg4: Float32Array
) => Float32Array<ArrayBufferLike>;

// 822 obf: bootstrap.yr.h
const field_5881 = vec3.create();
// 822 obf: bootstrap.yr.c
const field_5882 = vec3.create();
// 822 obf: bootstrap.yr.n
const field_5883 = vec3.create();
// 822 obf: bootstrap.yr.k
let field_5884 = vec3.create();
// 822 obf: bootstrap.yr.i
const field_5885 = vec3.create();
// 822 obf: bootstrap.yr.m
const field_5886 = vec3.create();
// 822 obf: bootstrap.yr.g
const field_5887 = vec3.create();

// 822 obf: bootstrap.yr.d
// 822 obf: bootstrap.yr
export class CameraMovement {
    // 822 obf: bootstrap.yr.j
    static readonly #field_5888 = vec3.create();

    // 822 obf: bootstrap.yr.a
    static readonly #field_5889 = quat4.create();

    // 822 obf: bootstrap.yr.b
    static readonly #field_5891 = 0.8;

    private constructor() {}

    // 822 obf: bootstrap.yr._vcm
    static readonly field_3043: number = 0;

    // 822 obf: bootstrap.yr._vco
    static readonly field_3044: number = 1;

    // 822 obf: bootstrap.yr._vcp
    static readonly field_3045: number = 2;

    // 822 obf: bootstrap.yr._vcq
    static method_2539(arg0: number): boolean {
        return arg0 === CameraMovement.field_3043 || arg0 === CameraMovement.field_3044;
    }

    // 822 obf: bootstrap.yr._vcs
    static method_2540(arg0: number): boolean {
        return arg0 === CameraMovement.field_3043 || arg0 === CameraMovement.field_3044 || arg0 === CameraMovement.field_3045;
    }

    // 822 obf: bootstrap.yr._vct
    static readonly field_3046: number = Number.POSITIVE_INFINITY;

    // 822 obf: bootstrap.yr._vcv
    static method_2541(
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
        (vec3.method_226 as ((arg0: number[], arg1_2: typeof arg1, arg2: typeof field_5881) => number[]) & typeof vec3.method_226)(
            arg2,
            arg1,
            field_5881
        );
        const var1 = (vec3.length as ((arg0: typeof field_5881) => number) & typeof vec3.length)(field_5881);
        if (var1 === 0) {
            return;
        }
        if (arg4[0] === CameraMovement.field_3046 || (arg8 > 0 && var1 > arg8)) {
            (vec3.set as ((arg0: unknown[], arg1_2: typeof arg1) => unknown[]) & typeof vec3.set)(arg2, arg1);
            vec3.method_225(arg3);
            return;
        }
        const var2 = arg0 / GameShell.field_1006;
        vec3.set(arg4, field_5882);
        if (arg6 > 0) {
            (vec3.scale as ((arg0: typeof field_5882, arg1: number) => number[]) & typeof vec3.scale)(field_5882, (var1 / arg6) * arg7);
        }
        field_5884 = (
            method_4770 as ((
                arg0: number,
                arg1: typeof arg3,
                arg2: typeof arg4,
                arg3_2: typeof arg5,
                arg4_2: typeof field_5881
            ) => Float32Array<ArrayBufferLike>) &
                typeof method_4770
        )(var2, arg3, arg4, arg5, field_5881);
        vec3.method_233(arg3, field_5884, CameraMovement.#field_5891);
        if (var1 < arg9 && vec3.length(arg3) < arg9) {
            (vec3.set as ((arg0: unknown[], arg1_2: typeof arg1) => unknown[]) & typeof vec3.set)(arg2, arg1);
            vec3.method_225(arg3);
        } else {
            (vec3.scale as ((arg0: typeof arg3, arg1: number, arg2: typeof field_5881) => number[]) & typeof vec3.scale)(
                arg3,
                var2,
                field_5881
            );
            (vec3.add as ((arg0: unknown[], arg1: typeof field_5881) => unknown[]) & typeof vec3.add)(arg1 as unknown[], field_5881);
        }
    }

    // 822 obf: bootstrap.yr._vcx
    static method_2542(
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
        (vec3.method_226 as ((arg0: number[], arg1_2: typeof arg1, arg2: typeof field_5881) => number[]) & typeof vec3.method_226)(
            arg3,
            arg1,
            field_5881
        );
        quat4.method_243(arg2, field_5881);
        const var1 = (vec3.length as ((arg0: typeof field_5881) => number) & typeof vec3.length)(field_5881);
        if (var1 === 0) {
            return;
        }
        if (arg5[0] === CameraMovement.field_3046 || (arg9 > 0 && var1 > arg9) || var1 < arg10) {
            (vec3.set as ((arg0: unknown[], arg1_2: typeof arg1) => unknown[]) & typeof vec3.set)(arg3, arg1);
            vec3.method_225(arg4);
            return;
        }
        const var2 = arg0 / GameShell.field_1006;
        vec3.set(arg5, field_5882);
        if (arg7 > 0) {
            (vec3.scale as ((arg0: typeof field_5882, arg1: number) => number[]) & typeof vec3.scale)(field_5882, (var1 / arg7) * arg8);
        }

        quat4.method_243(arg2, arg4, field_5886);
        field_5884 = method_4770(var2, field_5886, field_5882, arg6, field_5881);
        quat4.method_548(arg2, CameraMovement.#field_5889);
        quat4.method_243(CameraMovement.#field_5889, field_5884);
        vec3.method_233(arg4, field_5884, CameraMovement.#field_5891);
        (vec3.scale as ((arg0: number[], arg1: number, arg2: typeof field_5881) => number[]) & typeof vec3.scale)(arg4, var2, field_5881);
        (vec3.add as ((arg0: unknown[], arg1: typeof field_5881) => unknown[]) & typeof vec3.add)(arg1 as unknown[], field_5881);
    }

    // 822 obf: bootstrap.yr._vcy
    static method_2543(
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
        (vec3.method_226 as ((arg0: number[], arg1_2: typeof arg1, arg2: typeof field_5881) => number[]) & typeof vec3.method_226)(
            arg3,
            arg1,
            field_5881
        );
        quat4.method_243(arg2, field_5881);
        const var1 = (vec3.length as ((arg0: typeof field_5881) => number) & typeof vec3.length)(field_5881);
        if (var1 === 0) {
            return;
        }
        if (arg5[0] === CameraMovement.field_3046 || (arg7 > 0 && var1 > arg7) || var1 < arg8) {
            (vec3.set as ((arg0: unknown[], arg1_2: typeof arg1) => unknown[]) & typeof vec3.set)(arg3, arg1);
            vec3.method_225(arg4);
            return;
        }
        const var2 = arg0 / GameShell.field_1006;

        quat4.method_243(arg2, arg4, field_5886);
        for (let var3 = 0; var3 < 3; var3++) {
            field_5882[var3] = arg5[var3] * field_5881[var3];
        }
        vec3.set(field_5886, field_5884);
        (vec3.add as ((arg0: typeof field_5884, arg1: number[]) => unknown[]) & typeof vec3.add)(
            field_5884,
            (vec3.scale as ((arg0: typeof field_5882, arg1: number) => number[]) & typeof vec3.scale)(field_5882, var2)
        );
        (vec3.scale as ((arg0: typeof field_5884, arg1: number) => number[]) & typeof vec3.scale)(field_5884, 1 / arg6);
        quat4.method_548(arg2, CameraMovement.#field_5889);
        quat4.method_243(CameraMovement.#field_5889, field_5884);
        vec3.set(field_5884, arg4);
        (vec3.scale as ((arg0: number[], arg1: number, arg2: typeof field_5881) => number[]) & typeof vec3.scale)(arg4, var2, field_5881);
        (vec3.add as ((arg0: unknown[], arg1: typeof field_5881) => unknown[]) & typeof vec3.add)(arg1 as unknown[], field_5881);
    }
}

// 822 obf: bootstrap.yr.e
method_4770 = (arg0: number, arg1: Float32Array, arg2: Float32Array, arg3: number[], arg4: Float32Array) => {
    vec3.set(arg1, field_5884);
    (vec3.method_227 as ((arg0: typeof arg1, arg1_2: typeof arg1, arg2: typeof field_5883) => number[]) & typeof vec3.method_227)(
        arg1,
        arg1,
        field_5883
    );
    (vec3.scale as ((arg0: typeof arg2, arg1: number, arg2_2: typeof field_5887) => number[]) & typeof vec3.scale)(arg2, 2, field_5887);
    (vec3.method_237 as ((arg0: typeof field_5883, arg1: typeof field_5887) => number[]) & typeof vec3.method_237)(field_5883, field_5887);
    for (let var1 = 0; var1 < 3; var1++) {
        if (field_5883[var1] > Math.abs(arg4[var1])) {
            if (arg4[var1] < 0) {
                field_5884[var1] += arg2[var1] * arg0;
                if (field_5884[var1] > 0) {
                    field_5884[var1] = 0;
                }
            } else {
                field_5884[var1] -= arg2[var1] * arg0;
                if (field_5884[var1] < 0) {
                    field_5884[var1] = 0;
                }
            }
        } else if (Math.abs(arg1[var1]) < arg3[var1]) {
            if (arg4[var1] < 0) {
                field_5884[var1] -= arg2[var1] * arg0;
                if (field_5884[var1] < -arg3[var1]) {
                    field_5884[var1] = -arg3[var1];
                }
            } else {
                field_5884[var1] += arg2[var1] * arg0;
                if (field_5884[var1] > arg3[var1]) {
                    field_5884[var1] = arg3[var1];
                }
            }
        }
    }
    return field_5884;
};
