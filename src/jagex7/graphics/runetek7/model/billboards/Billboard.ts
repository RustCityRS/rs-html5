import type { BillboardType } from './BillboardType';
import { vec3 } from '../../../../glMatrix/vec3';
import { BillboardManager } from './BillboardManager';

// 858 obf: bootstrap.oy
export interface Billboard {
    // 858 obf: bootstrap.oy._bce
    method_98: () => { method_87: () => unknown } | null;

    // 858 obf: bootstrap.oy._bcg
    method_492: () => Float32Array | null;

    // 858 obf: bootstrap.oy._bci
    method_236: () => number | undefined;

    // 858 obf: bootstrap.oy._bck
    method_458: () => unknown;

    // 858 obf: bootstrap.oy._bcl
    method_494: () => unknown;

    // 858 obf: bootstrap.oy._bcn
    method_493: () => number;

    // 858 obf: bootstrap.oy._bco
    getRGBA: () => number;

    // 858 obf: bootstrap.oy._bdb
    serialize: () => {
        billboardTypeId: unknown;
        field_553: Float32Array<ArrayBufferLike> | null;
        field_370: number;
        field_504: number;
        field_551: unknown;
        field_552: unknown;
    };
}

// 858 obf: bootstrap.oy.a
// 858 obf: bootstrap.oy
export const Billboard = (arg0: {
    // 858 obf: bootstrap._bcp
    field_549: BillboardType | null;
    // 858 obf: bootstrap._bpw
    vertexA: Float32Array | number[];
    // 858 obf: bootstrap._bpy
    vertexB: unknown;
    // 858 obf: bootstrap._bqa
    vertexC: Float32Array | Float64Array | number[];
    // 858 obf: bootstrap._bcs
    field_504: number;
    // 858 obf: bootstrap._bcy
    field_550: number;
    // 858 obf: bootstrap._bcq
    field_370: number;
    // 858 obf: bootstrap._bcu
    field_551: unknown;
    // 858 obf: bootstrap._bcw
    field_552: unknown;
    // 858 obf: bootstrap._jyw
    serializedModel: {
        billboardTypeId: number;
        field_553: Float32Array;
        field_370: number;
        field_504: number;
        field_551: unknown;
        field_552: unknown;
    };
}) => {
    let var1: BillboardType | null = null;

    let var2: Float32Array | null = null;

    let var3: number | undefined = undefined;

    let var4 = 0xffffffff;
    let var5: unknown = undefined;

    let var6: unknown = undefined;

    let var7 = 0;

    let var8 = 0xffffffff;

    const var9 = 1;
    const var10 = 1;
    const var11 = 0;
    const var12 = 0;
    const var13 = 0;
    if (arg0.field_549 !== undefined && arg0.vertexA !== undefined && arg0.vertexB !== undefined && arg0.vertexC !== undefined && arg0.field_504 !== undefined && arg0.field_550 !== undefined) {
        var1 = arg0.field_549;
        var2 = new Float32Array(3);
        (
            vec3.add as ((
                arg0: Float32Array<ArrayBufferLike> | number[],
                arg1: {} | null,
                arg2: typeof var2
            ) => number[] | Float32Array<ArrayBufferLike>) &
                typeof vec3.add
        )(arg0.vertexA, arg0.vertexB, var2);
        vec3.add(var2, arg0.vertexC, var2);
        vec3.scale(var2, 1 / 3);
        var3 = arg0.field_370;
        var4 = arg0.field_504;
        var5 = arg0.field_551;
        var6 = arg0.field_552;
        var7 = arg0.field_550;
        var8 = var4;
    } else if (arg0.serializedModel !== undefined) {
        var1 = BillboardManager.method_98(arg0.serializedModel.billboardTypeId);
        var2 = arg0.serializedModel.field_553;
        var3 = arg0.serializedModel.field_370 === -1 ? undefined : arg0.serializedModel.field_370;
        var4 = arg0.serializedModel.field_504;
        var5 = arg0.serializedModel.field_551;
        var6 = arg0.serializedModel.field_552;
        var8 = var4;
    } else {
        throw new Error('881 ');
    }

    const var14: Billboard = {
        // 858 obf: bootstrap.oy._bce
        method_98() {
            return var1;
        },

        // 858 obf: bootstrap.oy._bcg
        method_492() {
            return var2;
        },

        // 858 obf: bootstrap.oy._bci
        method_236() {
            return var3;
        },

        // 858 obf: bootstrap.oy._bck
        method_458() {
            return var5;
        },

        // 858 obf: bootstrap.oy._bcl
        method_494() {
            return var6;
        },

        // 858 obf: bootstrap.oy._bcn
        method_493(): number {
            return var7;
        },

        // 858 obf: bootstrap.oy._bco
        getRGBA(): number {
            return var8;
        },

        // 858 obf: bootstrap.oy._bdb
        serialize() {
            return {
                billboardTypeId: var1!.method_87(),
                field_553: var2,
                field_370: var3 ?? -1,
                field_504: var4,
                field_551: var5,
                field_552: var6
            };
        }
    };
    return var14;
};
