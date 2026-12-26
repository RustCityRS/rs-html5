import type { BillboardType } from './BillboardType';
import { vec3 } from '../../../../glMatrix/vec3';
import { BillboardManager } from './BillboardManager';

// 854 obf: f.dvk
export interface Billboard {
    // 854 obf: f.dvk._bhw
    method_5826: () => { method_5532: () => unknown } | null;

    // 854 obf: f.dvk._bhy
    method_5827: () => Float32Array | null;

    // 854 obf: f.dvk._bhz
    method_5829: () => number | undefined;

    // 854 obf: f.dvk._bib
    method_5830: () => unknown;

    // 854 obf: f.dvk._bic
    method_5831: () => unknown;

    // 854 obf: f.dvk._bid
    method_5828: () => number;

    // 854 obf: f.dvk._wq
    getRGBA: () => number;

    // 854 obf: f.dvk._rv
    serialize: () => {
        billboardTypeId: unknown;
        field_7749: Float32Array<ArrayBufferLike> | null;
        field_7728: number;
        field_7676: number;
        field_7747: unknown;
        field_7748: unknown;
    };
}

// 854 obf: f.dvk.a
// 854 obf: f.dvk
export const Billboard = (arg0: {
    // 854 obf: f._bie
    field_7745: BillboardType | null;
    // 854 obf: f._bpk
    vertexA: Float32Array | number[];
    // 854 obf: f._bpl
    vertexB: unknown;
    // 854 obf: f._bpn
    vertexC: Float32Array | number[];
    // 854 obf: f._bcp
    field_7676: number;
    // 854 obf: f._bim
    field_7746: number;
    // 854 obf: f._bco
    field_7728: number;
    // 854 obf: f._bcq
    field_7747: unknown;
    // 854 obf: f._bcr
    field_7748: unknown;
    // 854 obf: f._jyf
    serializedModel: {
        billboardTypeId: number;
        field_7749: Float32Array;
        field_7728: number;
        field_7676: number;
        field_7747: unknown;
        field_7748: unknown;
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
    if (arg0.field_7745 !== undefined && arg0.vertexA !== undefined && arg0.vertexB !== undefined && arg0.vertexC !== undefined && arg0.field_7676 !== undefined && arg0.field_7746 !== undefined) {
        var1 = arg0.field_7745;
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
        var3 = arg0.field_7728;
        var4 = arg0.field_7676;
        var5 = arg0.field_7747;
        var6 = arg0.field_7748;
        var7 = arg0.field_7746;
        var8 = var4;
    } else if (arg0.serializedModel !== undefined) {
        var1 = BillboardManager.method_5826(arg0.serializedModel.billboardTypeId);
        var2 = arg0.serializedModel.field_7749;
        var3 = arg0.serializedModel.field_7728 === -1 ? undefined : arg0.serializedModel.field_7728;
        var4 = arg0.serializedModel.field_7676;
        var5 = arg0.serializedModel.field_7747;
        var6 = arg0.serializedModel.field_7748;
        var8 = var4;
    } else {
        throw new Error('1543 ');
    }

    const var14: Billboard = {
        // 854 obf: f.dvk._bhw
        method_5826() {
            return var1;
        },

        // 854 obf: f.dvk._bhy
        method_5827() {
            return var2;
        },

        // 854 obf: f.dvk._bhz
        method_5829() {
            return var3;
        },

        // 854 obf: f.dvk._bib
        method_5830() {
            return var5;
        },

        // 854 obf: f.dvk._bic
        method_5831() {
            return var6;
        },

        // 854 obf: f.dvk._bid
        method_5828(): number {
            return var7;
        },

        // 854 obf: f.dvk._wq
        getRGBA(): number {
            return var8;
        },

        // 854 obf: f.dvk._rv
        serialize() {
            return {
                billboardTypeId: var1!.method_5532(),
                field_7749: var2,
                field_7728: var3 ?? -1,
                field_7676: var4,
                field_7747: var5,
                field_7748: var6
            };
        }
    };
    return var14;
};
