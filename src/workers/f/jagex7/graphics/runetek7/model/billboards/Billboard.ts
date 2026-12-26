import type { BillboardType } from './BillboardType';
import { vec3 } from '../../../../glMatrix/vec3';
import { BillboardManager } from './BillboardManager';

// 789 obf: f.fvh
export interface Billboard {
    // 789 obf: f.fvh._bhw
    method_6646: () => { method_6323: () => unknown } | null;

    // 789 obf: f.fvh._bhy
    method_6647: () => Float32Array | null;

    // 789 obf: f.fvh._bhz
    method_6648: () => number | undefined;

    // 789 obf: f.fvh._bib
    method_6649: () => unknown;

    // 789 obf: f.fvh._bic
    method_6650: () => unknown;

    // 789 obf: f.fvh._bid
    method_6651: () => number;

    // 789 obf: f.fvh._wq
    getRGBA: () => number;

    // 789 obf: f.fvh._rv
    serialize: () => {
        field_8759: unknown;
        field_8760: Float32Array<ArrayBufferLike> | null;
        field_8679: number;
        field_8755: number;
        field_8757: unknown;
        field_8758: unknown;
    };
}

// 789 obf: f.fvh.a
// 789 obf: f.fvh
export const Billboard = (arg0: {
    // 789 obf: f._bie
    field_8754: BillboardType | null;
    // 789 obf: f._cbl
    vertexA: Float32Array | number[];
    // 789 obf: f._cbm
    vertexB: unknown;
    // 789 obf: f._cbn
    vertexC: Float32Array | number[];
    // 789 obf: f._bii
    field_8755: number;
    // 789 obf: f._bim
    field_8756: number;
    // 789 obf: f._bif
    field_8679: number;
    // 789 obf: f._bik
    field_8757: unknown;
    // 789 obf: f._bil
    field_8758: unknown;
    // 789 obf: f._hqh
    field_8317: {
        field_8759: number;
        field_8760: Float32Array;
        field_8679: number;
        field_8755: number;
        field_8757: unknown;
        field_8758: unknown;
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
    if (arg0.field_8754 !== undefined && arg0.vertexA !== undefined && arg0.vertexB !== undefined && arg0.vertexC !== undefined && arg0.field_8755 !== undefined && arg0.field_8756 !== undefined) {
        var1 = arg0.field_8754;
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
        var3 = arg0.field_8679;
        var4 = arg0.field_8755;
        var5 = arg0.field_8757;
        var6 = arg0.field_8758;
        var7 = arg0.field_8756;
        var8 = var4;
    } else if (arg0.field_8317 !== undefined) {
        var1 = BillboardManager.method_6646(arg0.field_8317.field_8759);
        var2 = arg0.field_8317.field_8760;
        var3 = arg0.field_8317.field_8679 === -1 ? undefined : arg0.field_8317.field_8679;
        var4 = arg0.field_8317.field_8755;
        var5 = arg0.field_8317.field_8757;
        var6 = arg0.field_8317.field_8758;
        var8 = var4;
    } else {
        throw new Error('2267 ');
    }

    const var14: Billboard = {
        // 789 obf: f.fvh._bhw
        method_6646() {
            return var1;
        },

        // 789 obf: f.fvh._bhy
        method_6647() {
            return var2;
        },

        // 789 obf: f.fvh._bhz
        method_6648() {
            return var3;
        },

        // 789 obf: f.fvh._bib
        method_6649() {
            return var5;
        },

        // 789 obf: f.fvh._bic
        method_6650() {
            return var6;
        },

        // 789 obf: f.fvh._bid
        method_6651(): number {
            return var7;
        },

        // 789 obf: f.fvh._wq
        getRGBA(): number {
            return var8;
        },

        // 789 obf: f.fvh._rv
        serialize() {
            return {
                field_8759: var1!.method_6323(),
                field_8760: var2,
                field_8679: var3 ?? -1,
                field_8755: var4,
                field_8757: var5,
                field_8758: var6
            };
        }
    };
    return var14;
};
