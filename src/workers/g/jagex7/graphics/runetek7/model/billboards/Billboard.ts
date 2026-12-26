import type { BillboardType } from './BillboardType';
import { vec3 } from '../../../../glMatrix/vec3';
import { BillboardManager } from './BillboardManager';

// 783 obf: g.fvh
export interface Billboard {
    // 783 obf: g.fvh._bhw
    method_6562: () => { method_6239: () => unknown } | null;

    // 783 obf: g.fvh._bhy
    method_6563: () => Float32Array | null;

    // 783 obf: g.fvh._bhz
    method_6564: () => number | undefined;

    // 783 obf: g.fvh._bib
    method_6565: () => unknown;

    // 783 obf: g.fvh._bic
    method_6566: () => unknown;

    // 783 obf: g.fvh._bid
    method_6567: () => number;

    // 783 obf: g.fvh._wq
    getRGBA: () => number;

    // 783 obf: g.fvh._rv
    serialize: () => {
        field_8653: unknown;
        field_8654: Float32Array<ArrayBufferLike> | null;
        field_8573: number;
        field_8649: number;
        field_8651: unknown;
        field_8652: unknown;
    };
}

// 783 obf: g.fvh.a
// 783 obf: g.fvh
export const Billboard = (arg0: {
    // 783 obf: g._bie
    field_8648: BillboardType | null;
    // 783 obf: g._cbl
    vertexA: Float32Array | number[];
    // 783 obf: g._cbm
    vertexB: unknown;
    // 783 obf: g._cbn
    vertexC: Float32Array | number[];
    // 783 obf: g._bii
    field_8649: number;
    // 783 obf: g._bim
    field_8650: number;
    // 783 obf: g._bif
    field_8573: number;
    // 783 obf: g._bik
    field_8651: unknown;
    // 783 obf: g._bil
    field_8652: unknown;
    // 783 obf: g._hqh
    field_8208: {
        field_8653: number;
        field_8654: Float32Array;
        field_8573: number;
        field_8649: number;
        field_8651: unknown;
        field_8652: unknown;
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
    if (arg0.field_8648 !== undefined && arg0.vertexA !== undefined && arg0.vertexB !== undefined && arg0.vertexC !== undefined && arg0.field_8649 !== undefined && arg0.field_8650 !== undefined) {
        var1 = arg0.field_8648;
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
        var3 = arg0.field_8573;
        var4 = arg0.field_8649;
        var5 = arg0.field_8651;
        var6 = arg0.field_8652;
        var7 = arg0.field_8650;
        var8 = var4;
    } else if (arg0.field_8208 !== undefined) {
        var1 = BillboardManager.method_6562(arg0.field_8208.field_8653);
        var2 = arg0.field_8208.field_8654;
        var3 = arg0.field_8208.field_8573 === -1 ? undefined : arg0.field_8208.field_8573;
        var4 = arg0.field_8208.field_8649;
        var5 = arg0.field_8208.field_8651;
        var6 = arg0.field_8208.field_8652;
        var8 = var4;
    } else {
        throw new Error('2267 ');
    }

    const var14: Billboard = {
        // 783 obf: g.fvh._bhw
        method_6562() {
            return var1;
        },

        // 783 obf: g.fvh._bhy
        method_6563() {
            return var2;
        },

        // 783 obf: g.fvh._bhz
        method_6564() {
            return var3;
        },

        // 783 obf: g.fvh._bib
        method_6565() {
            return var5;
        },

        // 783 obf: g.fvh._bic
        method_6566() {
            return var6;
        },

        // 783 obf: g.fvh._bid
        method_6567(): number {
            return var7;
        },

        // 783 obf: g.fvh._wq
        getRGBA(): number {
            return var8;
        },

        // 783 obf: g.fvh._rv
        serialize() {
            return {
                field_8653: var1!.method_6239(),
                field_8654: var2,
                field_8573: var3 ?? -1,
                field_8649: var4,
                field_8651: var5,
                field_8652: var6
            };
        }
    };
    return var14;
};
