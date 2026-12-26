import { GameShell } from '../../../framework/baseapp/GameShell';
import { quat4 } from '../../../glMatrix/quat4';
import { vec3 } from '../../../glMatrix/vec3';
// 858 obf: bootstrap.bqu.d
let method_3474: (arg0: number, arg1: Float32Array, arg2: Float32Array, arg3: number[], arg4: Float32Array) => Float32Array<ArrayBuffer>;

// 858 obf: bootstrap.bqu.g
const field_3790 = vec3.create();
// 858 obf: bootstrap.bqu.k
const field_3791 = vec3.create();
// 858 obf: bootstrap.bqu.n
const field_3792 = vec3.create();
// 858 obf: bootstrap.bqu.j
let field_3793 = vec3.create();
// 858 obf: bootstrap.bqu.h
const field_3794 = vec3.create();
// 858 obf: bootstrap.bqu.m
const field_3795 = vec3.create();
// 858 obf: bootstrap.bqu.e
const field_3796 = vec3.create();

// 858 obf: bootstrap.bqu.c
// 858 obf: bootstrap.bqu
export class CameraMovement {
    // 858 obf: bootstrap.bqu.i
    static readonly #field_3797 = vec3.create();

    // 858 obf: bootstrap.bqu.a
    static readonly #field_3798 = quat4.create();

    // 858 obf: bootstrap.bqu.b
    static readonly #field_3800 = 0.8;

    private constructor() {}

    // 858 obf: bootstrap.bqu._voh
    static readonly field_1429: number = 0;

    // 858 obf: bootstrap.bqu._voj
    static readonly field_1430: number = 1;

    // 858 obf: bootstrap.bqu._vok
    static readonly field_1431: number = 2;

    // 858 obf: bootstrap.bqu._vom
    static method_1424(arg0: number): boolean {
        return arg0 === CameraMovement.field_1429 || arg0 === CameraMovement.field_1430;
    }

    // 858 obf: bootstrap.bqu._von
    static method_1425(arg0: number): boolean {
        return arg0 === CameraMovement.field_1429 || arg0 === CameraMovement.field_1430 || arg0 === CameraMovement.field_1431;
    }

    // 858 obf: bootstrap.bqu._vop
    static readonly field_1432: number = Number.POSITIVE_INFINITY;

    // 858 obf: bootstrap.bqu._vor
    static method_1426(
        arg0: number,
        arg1: Float32Array | number[],
        arg2: Float32Array | number[],
        arg3: number[],
        arg4: number[] | Float32Array,
        arg5: number[],
        arg6: number,
        arg7: number,
        arg8: number,
        arg9: number
    ): undefined {
        vec3.subtract(arg2, arg1, field_3790);
        const var1 = vec3.length(field_3790);
        if (var1 === 0) {
            return;
        }
        if (arg4[0] === CameraMovement.field_1432 || (arg8 > 0 && var1 > arg8)) {
            vec3.set(arg2, arg1);
            vec3.identity(arg3);
            return;
        }
        const var2 = arg0 / GameShell.field_916;
        vec3.set(arg4, field_3791);
        if (arg6 > 0) {
            vec3.scale(field_3791, (var1 / arg6) * arg7);
        }
        field_3793 = (
            method_3474 as ((
                arg0: number,
                arg1: typeof arg3,
                arg2: typeof arg4,
                arg3_2: typeof arg5,
                arg4_2: typeof field_3790
            ) => Float32Array<ArrayBuffer>) &
                typeof method_3474
        )(var2, arg3, arg4, arg5, field_3790);
        vec3.lerp(arg3, field_3793, CameraMovement.#field_3800);
        if (var1 < arg9 && vec3.length(arg3) < arg9) {
            vec3.set(arg2, arg1);
            vec3.identity(arg3);
        } else {
            vec3.scale(arg3, var2, field_3790);
            vec3.add(arg1, field_3790);
        }
    }

    // 858 obf: bootstrap.bqu._vos
    static method_1427(
        arg0: number,
        arg1: Float32Array | number[],
        arg2: Float32Array,
        arg3: Float32Array | number[],
        arg4: Float32Array | number[],
        arg5: number[] | Float32Array,
        arg6: number[],
        arg7: number,
        arg8: number,
        arg9: number,
        arg10: number
    ): undefined {
        vec3.subtract(arg3, arg1, field_3790);
        quat4.multiplyVec3(arg2, field_3790);
        const var1 = vec3.length(field_3790);
        if (var1 === 0) {
            return;
        }
        if (arg5[0] === CameraMovement.field_1432 || (arg9 > 0 && var1 > arg9) || var1 < arg10) {
            vec3.set(arg3, arg1);
            vec3.identity(arg4);
            return;
        }
        const var2 = arg0 / GameShell.field_916;
        vec3.set(arg5, field_3791);
        if (arg7 > 0) {
            vec3.scale(field_3791, (var1 / arg7) * arg8);
        }
        quat4.multiplyVec3(arg2, arg4, field_3795);
        field_3793 = method_3474(var2, field_3795, field_3791, arg6, field_3790);
        quat4.conjugate(arg2, CameraMovement.#field_3798);
        quat4.multiplyVec3(CameraMovement.#field_3798, field_3793);
        vec3.lerp(arg4, field_3793, CameraMovement.#field_3800);
        vec3.scale(arg4, var2, field_3790);
        vec3.add(arg1, field_3790);
    }

    // 858 obf: bootstrap.bqu._vot
    static method_1428(
        arg0: number,
        arg1: Float32Array | number[],
        arg2: Float32Array,
        arg3: Float32Array | number[],
        arg4: Float32Array | number[],
        arg5: ArrayLike<number>,
        arg6: number,
        arg7: number,
        arg8: number
    ): undefined {
        vec3.subtract(arg3, arg1, field_3790);
        quat4.multiplyVec3(arg2, field_3790);
        const var1 = vec3.length(field_3790);
        if (var1 === 0) {
            return;
        }
        if (arg5[0] === CameraMovement.field_1432 || (arg7 > 0 && var1 > arg7) || var1 < arg8) {
            vec3.set(arg3, arg1);
            vec3.identity(arg4);
            return;
        }
        const var2 = arg0 / GameShell.field_916;
        quat4.multiplyVec3(arg2, arg4, field_3795);
        for (let var3 = 0; var3 < 3; var3++) {
            field_3791[var3] = arg5[var3] * field_3790[var3];
        }
        vec3.set(field_3795, field_3793);
        vec3.add(field_3793, vec3.scale(field_3791, var2));
        vec3.scale(field_3793, 1 / arg6);
        quat4.conjugate(arg2, CameraMovement.#field_3798);
        quat4.multiplyVec3(CameraMovement.#field_3798, field_3793);
        vec3.set(field_3793, arg4);
        vec3.scale(arg4, var2, field_3790);
        vec3.add(arg1, field_3790);
    }
}

// 858 obf: bootstrap.bqu.d
method_3474 = (arg0: number, arg1: Float32Array, arg2: Float32Array, arg3: number[], arg4: Float32Array) => {
    vec3.set(arg1, field_3793);
    vec3.multiply(arg1, arg1, field_3792);
    vec3.scale(arg2, 2, field_3796);
    vec3.method_141(field_3792, field_3796);
    for (let var1 = 0; var1 < 3; var1++) {
        if (field_3792[var1] > Math.abs(arg4[var1])) {
            if (arg4[var1] < 0) {
                field_3793[var1] += arg2[var1] * arg0;
                if (field_3793[var1] > 0) {
                    field_3793[var1] = 0;
                }
            } else {
                field_3793[var1] -= arg2[var1] * arg0;
                if (field_3793[var1] < 0) {
                    field_3793[var1] = 0;
                }
            }
        } else if (Math.abs(arg1[var1]) < arg3[var1]) {
            if (arg4[var1] < 0) {
                field_3793[var1] -= arg2[var1] * arg0;
                if (field_3793[var1] < -arg3[var1]) {
                    field_3793[var1] = -arg3[var1];
                }
            } else {
                field_3793[var1] += arg2[var1] * arg0;
                if (field_3793[var1] > arg3[var1]) {
                    field_3793[var1] = arg3[var1];
                }
            }
        }
    }
    return field_3793;
};
