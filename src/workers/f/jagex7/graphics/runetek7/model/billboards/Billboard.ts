import type { BillboardType } from './BillboardType';
import { vec3 } from '../../../../glMatrix/vec3';
import { BillboardManager } from './BillboardManager';

// 858 obf: f.dvk
export interface Billboard {
    // 858 obf: f.dvk._bhw
    method_4635: () => { method_4340: () => unknown } | null;

    // 858 obf: f.dvk._bhy
    method_4636: () => Float32Array | null;

    // 858 obf: f.dvk._bhz
    method_4638: () => number | undefined;

    // 858 obf: f.dvk._bib
    method_4639: () => unknown;

    // 858 obf: f.dvk._bic
    method_4640: () => unknown;

    // 858 obf: f.dvk._bid
    method_4637: () => number;

    // 858 obf: f.dvk._wq
    getRGBA: () => number;

    // 858 obf: f.dvk._rv
    serialize: () => {
        billboardTypeId: unknown;
        field_6025: Float32Array<ArrayBufferLike> | null;
        field_6004: number;
        field_5952: number;
        field_6023: unknown;
        field_6024: unknown;
    };
}

// 858 obf: f.dvk.a
// 858 obf: f.dvk
export const Billboard = (arg0: {
    // 858 obf: f._bie
    field_6021: BillboardType | null;
    // 858 obf: f._cbl
    vertexA: Float32Array | number[];
    // 858 obf: f._cbm
    vertexB: unknown;
    // 858 obf: f._cbn
    vertexC: Float32Array | number[];
    // 858 obf: f._bii
    field_5952: number;
    // 858 obf: f._bim
    field_6022: number;
    // 858 obf: f._bif
    field_6004: number;
    // 858 obf: f._bik
    field_6023: unknown;
    // 858 obf: f._bil
    field_6024: unknown;
    // 858 obf: f._hqh
    serializedModel: {
        billboardTypeId: number;
        field_6025: Float32Array;
        field_6004: number;
        field_5952: number;
        field_6023: unknown;
        field_6024: unknown;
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
    if (arg0.field_6021 !== undefined && arg0.vertexA !== undefined && arg0.vertexB !== undefined && arg0.vertexC !== undefined && arg0.field_5952 !== undefined && arg0.field_6022 !== undefined) {
        var1 = arg0.field_6021;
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
        var3 = arg0.field_6004;
        var4 = arg0.field_5952;
        var5 = arg0.field_6023;
        var6 = arg0.field_6024;
        var7 = arg0.field_6022;
        var8 = var4;
    } else if (arg0.serializedModel !== undefined) {
        var1 = BillboardManager.method_4635(arg0.serializedModel.billboardTypeId);
        var2 = arg0.serializedModel.field_6025;
        var3 = arg0.serializedModel.field_6004 === -1 ? undefined : arg0.serializedModel.field_6004;
        var4 = arg0.serializedModel.field_5952;
        var5 = arg0.serializedModel.field_6023;
        var6 = arg0.serializedModel.field_6024;
        var8 = var4;
    } else {
        throw new Error('1543 ');
    }

    const var14: Billboard = {
        // 858 obf: f.dvk._bhw
        method_4635() {
            return var1;
        },

        // 858 obf: f.dvk._bhy
        method_4636() {
            return var2;
        },

        // 858 obf: f.dvk._bhz
        method_4638() {
            return var3;
        },

        // 858 obf: f.dvk._bib
        method_4639() {
            return var5;
        },

        // 858 obf: f.dvk._bic
        method_4640() {
            return var6;
        },

        // 858 obf: f.dvk._bid
        method_4637(): number {
            return var7;
        },

        // 858 obf: f.dvk._wq
        getRGBA(): number {
            return var8;
        },

        // 858 obf: f.dvk._rv
        serialize() {
            return {
                billboardTypeId: var1!.method_4340(),
                field_6025: var2,
                field_6004: var3 ?? -1,
                field_5952: var4,
                field_6023: var5,
                field_6024: var6
            };
        }
    };
    return var14;
};
