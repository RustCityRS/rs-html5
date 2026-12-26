import type { BillboardType } from './BillboardType';
import { vec3 } from '../../../../glMatrix/vec3';
import { BillboardManager } from './BillboardManager';

// 822 obf: g.fvh
export interface Billboard {
    // 822 obf: g.fvh._bhw
    method_6801: () => { method_6478: () => unknown } | null;

    // 822 obf: g.fvh._bhy
    method_6802: () => Float32Array | null;

    // 822 obf: g.fvh._bhz
    method_6803: () => number | undefined;

    // 822 obf: g.fvh._bib
    method_6804: () => unknown;

    // 822 obf: g.fvh._bic
    method_6805: () => unknown;

    // 822 obf: g.fvh._bid
    method_6806: () => number;

    // 822 obf: g.fvh._wq
    getRGBA: () => number;

    // 822 obf: g.fvh._rv
    serialize: () => {
        field_8988: unknown;
        field_8989: Float32Array<ArrayBufferLike> | null;
        field_8908: number;
        field_8984: number;
        field_8986: unknown;
        field_8987: unknown;
    };
}

// 822 obf: g.fvh.a
// 822 obf: g.fvh
export const Billboard = (arg0: {
    // 822 obf: g._bie
    field_8983: BillboardType | null;
    // 822 obf: g._cbl
    vertexA: Float32Array | number[];
    // 822 obf: g._cbm
    vertexB: unknown;
    // 822 obf: g._cbn
    vertexC: Float32Array | number[];
    // 822 obf: g._bii
    field_8984: number;
    // 822 obf: g._bim
    field_8985: number;
    // 822 obf: g._bif
    field_8908: number;
    // 822 obf: g._bik
    field_8986: unknown;
    // 822 obf: g._bil
    field_8987: unknown;
    // 822 obf: g._hqh
    field_8544: {
        field_8988: number;
        field_8989: Float32Array;
        field_8908: number;
        field_8984: number;
        field_8986: unknown;
        field_8987: unknown;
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
    if (arg0.field_8983 !== undefined && arg0.vertexA !== undefined && arg0.vertexB !== undefined && arg0.vertexC !== undefined && arg0.field_8984 !== undefined && arg0.field_8985 !== undefined) {
        var1 = arg0.field_8983;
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
        var3 = arg0.field_8908;
        var4 = arg0.field_8984;
        var5 = arg0.field_8986;
        var6 = arg0.field_8987;
        var7 = arg0.field_8985;
        var8 = var4;
    } else if (arg0.field_8544 !== undefined) {
        var1 = BillboardManager.method_6801(arg0.field_8544.field_8988);
        var2 = arg0.field_8544.field_8989;
        var3 = arg0.field_8544.field_8908 === -1 ? undefined : arg0.field_8544.field_8908;
        var4 = arg0.field_8544.field_8984;
        var5 = arg0.field_8544.field_8986;
        var6 = arg0.field_8544.field_8987;
        var8 = var4;
    } else {
        throw new Error('2267 ');
    }

    const var14: Billboard = {
        // 822 obf: g.fvh._bhw
        method_6801() {
            return var1;
        },

        // 822 obf: g.fvh._bhy
        method_6802() {
            return var2;
        },

        // 822 obf: g.fvh._bhz
        method_6803() {
            return var3;
        },

        // 822 obf: g.fvh._bib
        method_6804() {
            return var5;
        },

        // 822 obf: g.fvh._bic
        method_6805() {
            return var6;
        },

        // 822 obf: g.fvh._bid
        method_6806(): number {
            return var7;
        },

        // 822 obf: g.fvh._wq
        getRGBA(): number {
            return var8;
        },

        // 822 obf: g.fvh._rv
        serialize() {
            return {
                field_8988: var1!.method_6478(),
                field_8989: var2,
                field_8908: var3 ?? -1,
                field_8984: var4,
                field_8986: var5,
                field_8987: var6
            };
        }
    };
    return var14;
};
