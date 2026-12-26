import type { BillboardType } from './BillboardType';
import { vec3 } from '../../../../glMatrix/vec3';
import { BillboardManager } from './BillboardManager';

// 855 obf: h.fvh
export interface Billboard {
    // 855 obf: h.fvh._bhw
    method_6790: () => { method_6467: () => unknown } | null;

    // 855 obf: h.fvh._bhy
    method_6791: () => Float32Array | null;

    // 855 obf: h.fvh._bhz
    method_6792: () => number | undefined;

    // 855 obf: h.fvh._bib
    method_6793: () => unknown;

    // 855 obf: h.fvh._bic
    method_6794: () => unknown;

    // 855 obf: h.fvh._bid
    method_6795: () => number;

    // 855 obf: h.fvh._wq
    getRGBA: () => number;

    // 855 obf: h.fvh._rv
    serialize: () => {
        field_8961: unknown;
        field_8962: Float32Array<ArrayBufferLike> | null;
        field_8881: number;
        field_8957: number;
        field_8959: unknown;
        field_8960: unknown;
    };
}

// 855 obf: h.fvh.a
// 855 obf: h.fvh
export const Billboard = (arg0: {
    // 855 obf: h._bie
    field_8956: BillboardType | null;
    // 855 obf: h._cbl
    vertexA: Float32Array | number[];
    // 855 obf: h._cbm
    vertexB: unknown;
    // 855 obf: h._cbn
    vertexC: Float32Array | number[];
    // 855 obf: h._bii
    field_8957: number;
    // 855 obf: h._bim
    field_8958: number;
    // 855 obf: h._bif
    field_8881: number;
    // 855 obf: h._bik
    field_8959: unknown;
    // 855 obf: h._bil
    field_8960: unknown;
    // 855 obf: h._hqh
    field_8516: {
        field_8961: number;
        field_8962: Float32Array;
        field_8881: number;
        field_8957: number;
        field_8959: unknown;
        field_8960: unknown;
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
    if (arg0.field_8956 !== undefined && arg0.vertexA !== undefined && arg0.vertexB !== undefined && arg0.vertexC !== undefined && arg0.field_8957 !== undefined && arg0.field_8958 !== undefined) {
        var1 = arg0.field_8956;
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
        var3 = arg0.field_8881;
        var4 = arg0.field_8957;
        var5 = arg0.field_8959;
        var6 = arg0.field_8960;
        var7 = arg0.field_8958;
        var8 = var4;
    } else if (arg0.field_8516 !== undefined) {
        var1 = BillboardManager.method_6790(arg0.field_8516.field_8961);
        var2 = arg0.field_8516.field_8962;
        var3 = arg0.field_8516.field_8881 === -1 ? undefined : arg0.field_8516.field_8881;
        var4 = arg0.field_8516.field_8957;
        var5 = arg0.field_8516.field_8959;
        var6 = arg0.field_8516.field_8960;
        var8 = var4;
    } else {
        throw new Error('2267 ');
    }

    const var14: Billboard = {
        // 855 obf: h.fvh._bhw
        method_6790() {
            return var1;
        },

        // 855 obf: h.fvh._bhy
        method_6791() {
            return var2;
        },

        // 855 obf: h.fvh._bhz
        method_6792() {
            return var3;
        },

        // 855 obf: h.fvh._bib
        method_6793() {
            return var5;
        },

        // 855 obf: h.fvh._bic
        method_6794() {
            return var6;
        },

        // 855 obf: h.fvh._bid
        method_6795(): number {
            return var7;
        },

        // 855 obf: h.fvh._wq
        getRGBA(): number {
            return var8;
        },

        // 855 obf: h.fvh._rv
        serialize() {
            return {
                field_8961: var1!.method_6467(),
                field_8962: var2,
                field_8881: var3 ?? -1,
                field_8957: var4,
                field_8959: var5,
                field_8960: var6
            };
        }
    };
    return var14;
};
