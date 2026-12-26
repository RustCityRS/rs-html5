import type { BillboardType } from './BillboardType';
import { vec3 } from '../../../../glMatrix/vec3';
import { BillboardManager } from './BillboardManager';

// 854 obf: g.fvh
export interface Billboard {
    // 854 obf: g.fvh._bhw
    method_6785: () => { method_6462: () => unknown } | null;

    // 854 obf: g.fvh._bhy
    method_6786: () => Float32Array | null;

    // 854 obf: g.fvh._bhz
    method_6787: () => number | undefined;

    // 854 obf: g.fvh._bib
    method_6788: () => unknown;

    // 854 obf: g.fvh._bic
    method_6789: () => unknown;

    // 854 obf: g.fvh._bid
    method_6790: () => number;

    // 854 obf: g.fvh._wq
    getRGBA: () => number;

    // 854 obf: g.fvh._rv
    serialize: () => {
        field_8967: unknown;
        field_8968: Float32Array<ArrayBufferLike> | null;
        field_8887: number;
        field_8963: number;
        field_8965: unknown;
        field_8966: unknown;
    };
}

// 854 obf: g.fvh.a
// 854 obf: g.fvh
export const Billboard = (arg0: {
    // 854 obf: g._bie
    field_8962: BillboardType | null;
    // 854 obf: g._cbl
    vertexA: Float32Array | number[];
    // 854 obf: g._cbm
    vertexB: unknown;
    // 854 obf: g._cbn
    vertexC: Float32Array | number[];
    // 854 obf: g._bii
    field_8963: number;
    // 854 obf: g._bim
    field_8964: number;
    // 854 obf: g._bif
    field_8887: number;
    // 854 obf: g._bik
    field_8965: unknown;
    // 854 obf: g._bil
    field_8966: unknown;
    // 854 obf: g._hqh
    field_8524: {
        field_8967: number;
        field_8968: Float32Array;
        field_8887: number;
        field_8963: number;
        field_8965: unknown;
        field_8966: unknown;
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
    if (arg0.field_8962 !== undefined && arg0.vertexA !== undefined && arg0.vertexB !== undefined && arg0.vertexC !== undefined && arg0.field_8963 !== undefined && arg0.field_8964 !== undefined) {
        var1 = arg0.field_8962;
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
        var3 = arg0.field_8887;
        var4 = arg0.field_8963;
        var5 = arg0.field_8965;
        var6 = arg0.field_8966;
        var7 = arg0.field_8964;
        var8 = var4;
    } else if (arg0.field_8524 !== undefined) {
        var1 = BillboardManager.method_6785(arg0.field_8524.field_8967);
        var2 = arg0.field_8524.field_8968;
        var3 = arg0.field_8524.field_8887 === -1 ? undefined : arg0.field_8524.field_8887;
        var4 = arg0.field_8524.field_8963;
        var5 = arg0.field_8524.field_8965;
        var6 = arg0.field_8524.field_8966;
        var8 = var4;
    } else {
        throw new Error('2267 ');
    }

    const var14: Billboard = {
        // 854 obf: g.fvh._bhw
        method_6785() {
            return var1;
        },

        // 854 obf: g.fvh._bhy
        method_6786() {
            return var2;
        },

        // 854 obf: g.fvh._bhz
        method_6787() {
            return var3;
        },

        // 854 obf: g.fvh._bib
        method_6788() {
            return var5;
        },

        // 854 obf: g.fvh._bic
        method_6789() {
            return var6;
        },

        // 854 obf: g.fvh._bid
        method_6790(): number {
            return var7;
        },

        // 854 obf: g.fvh._wq
        getRGBA(): number {
            return var8;
        },

        // 854 obf: g.fvh._rv
        serialize() {
            return {
                field_8967: var1!.method_6462(),
                field_8968: var2,
                field_8887: var3 ?? -1,
                field_8963: var4,
                field_8965: var5,
                field_8966: var6
            };
        }
    };
    return var14;
};
