import type { BillboardType } from './BillboardType';
import { vec3 } from '../../../../glMatrix/vec3';
import { BillboardManager } from './BillboardManager';

// 858 obf: g.fvh
export interface Billboard {
    // 858 obf: g.fvh._bhw
    method_5602: () => { method_5279: () => unknown } | null;

    // 858 obf: g.fvh._bhy
    method_5603: () => Float32Array | null;

    // 858 obf: g.fvh._bhz
    method_5604: () => number | undefined;

    // 858 obf: g.fvh._bib
    method_5605: () => unknown;

    // 858 obf: g.fvh._bic
    method_5606: () => unknown;

    // 858 obf: g.fvh._bid
    method_5607: () => number;

    // 858 obf: g.fvh._wq
    getRGBA: () => number;

    // 858 obf: g.fvh._rv
    serialize: () => {
        field_7245: unknown;
        field_7246: Float32Array<ArrayBufferLike> | null;
        field_7165: number;
        field_7241: number;
        field_7243: unknown;
        field_7244: unknown;
    };
}

// 858 obf: g.fvh.a
// 858 obf: g.fvh
export const Billboard = (arg0: {
    // 858 obf: g._bie
    field_7240: BillboardType | null;
    // 858 obf: g._cbl
    vertexA: Float32Array | number[];
    // 858 obf: g._cbm
    vertexB: unknown;
    // 858 obf: g._cbn
    vertexC: Float32Array | number[];
    // 858 obf: g._bii
    field_7241: number;
    // 858 obf: g._bim
    field_7242: number;
    // 858 obf: g._bif
    field_7165: number;
    // 858 obf: g._bik
    field_7243: unknown;
    // 858 obf: g._bil
    field_7244: unknown;
    // 858 obf: g._hqh
    field_6800: {
        field_7245: number;
        field_7246: Float32Array;
        field_7165: number;
        field_7241: number;
        field_7243: unknown;
        field_7244: unknown;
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
    if (arg0.field_7240 !== undefined && arg0.vertexA !== undefined && arg0.vertexB !== undefined && arg0.vertexC !== undefined && arg0.field_7241 !== undefined && arg0.field_7242 !== undefined) {
        var1 = arg0.field_7240;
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
        var3 = arg0.field_7165;
        var4 = arg0.field_7241;
        var5 = arg0.field_7243;
        var6 = arg0.field_7244;
        var7 = arg0.field_7242;
        var8 = var4;
    } else if (arg0.field_6800 !== undefined) {
        var1 = BillboardManager.method_5602(arg0.field_6800.field_7245);
        var2 = arg0.field_6800.field_7246;
        var3 = arg0.field_6800.field_7165 === -1 ? undefined : arg0.field_6800.field_7165;
        var4 = arg0.field_6800.field_7241;
        var5 = arg0.field_6800.field_7243;
        var6 = arg0.field_6800.field_7244;
        var8 = var4;
    } else {
        throw new Error('2267 ');
    }

    const var14: Billboard = {
        // 858 obf: g.fvh._bhw
        method_5602() {
            return var1;
        },

        // 858 obf: g.fvh._bhy
        method_5603() {
            return var2;
        },

        // 858 obf: g.fvh._bhz
        method_5604() {
            return var3;
        },

        // 858 obf: g.fvh._bib
        method_5605() {
            return var5;
        },

        // 858 obf: g.fvh._bic
        method_5606() {
            return var6;
        },

        // 858 obf: g.fvh._bid
        method_5607(): number {
            return var7;
        },

        // 858 obf: g.fvh._wq
        getRGBA(): number {
            return var8;
        },

        // 858 obf: g.fvh._rv
        serialize() {
            return {
                field_7245: var1!.method_5279(),
                field_7246: var2,
                field_7165: var3 ?? -1,
                field_7241: var4,
                field_7243: var5,
                field_7244: var6
            };
        }
    };
    return var14;
};
