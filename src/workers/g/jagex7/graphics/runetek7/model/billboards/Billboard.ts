import type { BillboardType } from './BillboardType';
import { vec3 } from '../../../../glMatrix/vec3';
import { BillboardManager } from './BillboardManager';

// 780 obf: g.fvh
export interface Billboard {
    // 780 obf: g.fvh._bhw
    method_6535: () => { method_6212: () => unknown } | null;

    // 780 obf: g.fvh._bhy
    method_6536: () => Float32Array | null;

    // 780 obf: g.fvh._bhz
    method_6537: () => number | undefined;

    // 780 obf: g.fvh._bib
    method_6538: () => unknown;

    // 780 obf: g.fvh._bic
    method_6539: () => unknown;

    // 780 obf: g.fvh._bid
    method_6540: () => number;

    // 780 obf: g.fvh._wq
    getRGBA: () => number;

    // 780 obf: g.fvh._rv
    serialize: () => {
        field_8624: unknown;
        field_8625: Float32Array<ArrayBufferLike> | null;
        field_8545: number;
        field_8620: number;
        field_8622: unknown;
        field_8623: unknown;
    };
}

// 780 obf: g.fvh.a
// 780 obf: g.fvh
export const Billboard = (arg0: {
    // 780 obf: g._bie
    field_8619: BillboardType | null;
    // 780 obf: g._cbl
    vertexA: Float32Array | number[];
    // 780 obf: g._cbm
    vertexB: unknown;
    // 780 obf: g._cbn
    vertexC: Float32Array | number[];
    // 780 obf: g._bii
    field_8620: number;
    // 780 obf: g._bim
    field_8621: number;
    // 780 obf: g._bif
    field_8545: number;
    // 780 obf: g._bik
    field_8622: unknown;
    // 780 obf: g._bil
    field_8623: unknown;
    // 780 obf: g._hqh
    field_8180: {
        field_8624: number;
        field_8625: Float32Array;
        field_8545: number;
        field_8620: number;
        field_8622: unknown;
        field_8623: unknown;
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
    if (arg0.field_8619 !== undefined && arg0.vertexA !== undefined && arg0.vertexB !== undefined && arg0.vertexC !== undefined && arg0.field_8620 !== undefined && arg0.field_8621 !== undefined) {
        var1 = arg0.field_8619;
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
        var3 = arg0.field_8545;
        var4 = arg0.field_8620;
        var5 = arg0.field_8622;
        var6 = arg0.field_8623;
        var7 = arg0.field_8621;
        var8 = var4;
    } else if (arg0.field_8180 !== undefined) {
        var1 = BillboardManager.method_6535(arg0.field_8180.field_8624);
        var2 = arg0.field_8180.field_8625;
        var3 = arg0.field_8180.field_8545 === -1 ? undefined : arg0.field_8180.field_8545;
        var4 = arg0.field_8180.field_8620;
        var5 = arg0.field_8180.field_8622;
        var6 = arg0.field_8180.field_8623;
        var8 = var4;
    } else {
        throw new Error('2267 ');
    }

    const var14: Billboard = {
        // 780 obf: g.fvh._bhw
        method_6535() {
            return var1;
        },

        // 780 obf: g.fvh._bhy
        method_6536() {
            return var2;
        },

        // 780 obf: g.fvh._bhz
        method_6537() {
            return var3;
        },

        // 780 obf: g.fvh._bib
        method_6538() {
            return var5;
        },

        // 780 obf: g.fvh._bic
        method_6539() {
            return var6;
        },

        // 780 obf: g.fvh._bid
        method_6540(): number {
            return var7;
        },

        // 780 obf: g.fvh._wq
        getRGBA(): number {
            return var8;
        },

        // 780 obf: g.fvh._rv
        serialize() {
            return {
                field_8624: var1!.method_6212(),
                field_8625: var2,
                field_8545: var3 ?? -1,
                field_8620: var4,
                field_8622: var5,
                field_8623: var6
            };
        }
    };
    return var14;
};
