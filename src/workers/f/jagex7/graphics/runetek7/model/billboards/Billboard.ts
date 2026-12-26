import type { BillboardType } from './BillboardType';
import { vec3 } from '../../../../glMatrix/vec3';
import { BillboardManager } from './BillboardManager';

// 831 obf: f.fvh
export interface Billboard {
    // 831 obf: f.fvh._bhw
    method_6777: () => { method_6455: () => unknown } | null;

    // 831 obf: f.fvh._bhy
    method_6778: () => Float32Array | null;

    // 831 obf: f.fvh._bhz
    method_6779: () => number | undefined;

    // 831 obf: f.fvh._bib
    method_6780: () => unknown;

    // 831 obf: f.fvh._bic
    method_6781: () => unknown;

    // 831 obf: f.fvh._bid
    method_6782: () => number;

    // 831 obf: f.fvh._wq
    getRGBA: () => number;

    // 831 obf: f.fvh._rv
    serialize: () => {
        field_9031: unknown;
        field_9032: Float32Array<ArrayBufferLike> | null;
        field_8951: number;
        field_9027: number;
        field_9029: unknown;
        field_9030: unknown;
    };
}

// 831 obf: f.fvh.a
// 831 obf: f.fvh
export const Billboard = (arg0: {
    // 831 obf: f._bie
    field_9026: BillboardType | null;
    // 831 obf: f._cbl
    vertexA: Float32Array | number[];
    // 831 obf: f._cbm
    vertexB: unknown;
    // 831 obf: f._cbn
    vertexC: Float32Array | number[];
    // 831 obf: f._bii
    field_9027: number;
    // 831 obf: f._bim
    field_9028: number;
    // 831 obf: f._bif
    field_8951: number;
    // 831 obf: f._bik
    field_9029: unknown;
    // 831 obf: f._bil
    field_9030: unknown;
    // 831 obf: f._hqh
    field_8588: {
        field_9031: number;
        field_9032: Float32Array;
        field_8951: number;
        field_9027: number;
        field_9029: unknown;
        field_9030: unknown;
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
    if (arg0.field_9026 !== undefined && arg0.vertexA !== undefined && arg0.vertexB !== undefined && arg0.vertexC !== undefined && arg0.field_9027 !== undefined && arg0.field_9028 !== undefined) {
        var1 = arg0.field_9026;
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
        var3 = arg0.field_8951;
        var4 = arg0.field_9027;
        var5 = arg0.field_9029;
        var6 = arg0.field_9030;
        var7 = arg0.field_9028;
        var8 = var4;
    } else if (arg0.field_8588 !== undefined) {
        var1 = BillboardManager.method_6777(arg0.field_8588.field_9031);
        var2 = arg0.field_8588.field_9032;
        var3 = arg0.field_8588.field_8951 === -1 ? undefined : arg0.field_8588.field_8951;
        var4 = arg0.field_8588.field_9027;
        var5 = arg0.field_8588.field_9029;
        var6 = arg0.field_8588.field_9030;
        var8 = var4;
    } else {
        throw new Error('2267 ');
    }

    const var14: Billboard = {
        // 831 obf: f.fvh._bhw
        method_6777() {
            return var1;
        },

        // 831 obf: f.fvh._bhy
        method_6778() {
            return var2;
        },

        // 831 obf: f.fvh._bhz
        method_6779() {
            return var3;
        },

        // 831 obf: f.fvh._bib
        method_6780() {
            return var5;
        },

        // 831 obf: f.fvh._bic
        method_6781() {
            return var6;
        },

        // 831 obf: f.fvh._bid
        method_6782(): number {
            return var7;
        },

        // 831 obf: f.fvh._wq
        getRGBA(): number {
            return var8;
        },

        // 831 obf: f.fvh._rv
        serialize() {
            return {
                field_9031: var1!.method_6455(),
                field_9032: var2,
                field_8951: var3 ?? -1,
                field_9027: var4,
                field_9029: var5,
                field_9030: var6
            };
        }
    };
    return var14;
};
