import type { BillboardType } from './BillboardType';
import { vec3 } from '../../../../glMatrix/vec3';
import { BillboardManager } from './BillboardManager';

// 831 obf: d.dvk
export interface Billboard {
    // 831 obf: d.dvk._bhw
    method_5811: () => { method_5522: () => unknown } | null;

    // 831 obf: d.dvk._bhy
    method_5812: () => Float32Array | null;

    // 831 obf: d.dvk._bhz
    method_5814: () => number | undefined;

    // 831 obf: d.dvk._bib
    method_5815: () => unknown;

    // 831 obf: d.dvk._bic
    method_5816: () => unknown;

    // 831 obf: d.dvk._bid
    method_5813: () => number;

    // 831 obf: d.dvk._wq
    getRGBA: () => number;

    // 831 obf: d.dvk._rv
    serialize: () => {
        billboardTypeId: unknown;
        field_7813: Float32Array<ArrayBufferLike> | null;
        field_7792: number;
        field_7740: number;
        field_7811: unknown;
        field_7812: unknown;
    };
}

// 831 obf: d.dvk.a
// 831 obf: d.dvk
export const Billboard = (arg0: {
    // 831 obf: d._bie
    field_7809: BillboardType | null;
    // 831 obf: d._bqf
    vertexA: Float32Array | number[];
    // 831 obf: d._bqg
    vertexB: unknown;
    // 831 obf: d._bqi
    vertexC: Float32Array | number[];
    // 831 obf: d._bdh
    field_7740: number;
    // 831 obf: d._bim
    field_7810: number;
    // 831 obf: d._bdf
    field_7792: number;
    // 831 obf: d._bdj
    field_7811: unknown;
    // 831 obf: d._bdk
    field_7812: unknown;
    // 831 obf: d._kat
    serializedModel: {
        billboardTypeId: number;
        field_7813: Float32Array;
        field_7792: number;
        field_7740: number;
        field_7811: unknown;
        field_7812: unknown;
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
    if (arg0.field_7809 !== undefined && arg0.vertexA !== undefined && arg0.vertexB !== undefined && arg0.vertexC !== undefined && arg0.field_7740 !== undefined && arg0.field_7810 !== undefined) {
        var1 = arg0.field_7809;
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
        var3 = arg0.field_7792;
        var4 = arg0.field_7740;
        var5 = arg0.field_7811;
        var6 = arg0.field_7812;
        var7 = arg0.field_7810;
        var8 = var4;
    } else if (arg0.serializedModel !== undefined) {
        var1 = BillboardManager.method_5811(arg0.serializedModel.billboardTypeId);
        var2 = arg0.serializedModel.field_7813;
        var3 = arg0.serializedModel.field_7792 === -1 ? undefined : arg0.serializedModel.field_7792;
        var4 = arg0.serializedModel.field_7740;
        var5 = arg0.serializedModel.field_7811;
        var6 = arg0.serializedModel.field_7812;
        var8 = var4;
    } else {
        throw new Error('1543 ');
    }

    const var14: Billboard = {
        // 831 obf: d.dvk._bhw
        method_5811() {
            return var1;
        },

        // 831 obf: d.dvk._bhy
        method_5812() {
            return var2;
        },

        // 831 obf: d.dvk._bhz
        method_5814() {
            return var3;
        },

        // 831 obf: d.dvk._bib
        method_5815() {
            return var5;
        },

        // 831 obf: d.dvk._bic
        method_5816() {
            return var6;
        },

        // 831 obf: d.dvk._bid
        method_5813(): number {
            return var7;
        },

        // 831 obf: d.dvk._wq
        getRGBA(): number {
            return var8;
        },

        // 831 obf: d.dvk._rv
        serialize() {
            return {
                billboardTypeId: var1!.method_5522(),
                field_7813: var2,
                field_7792: var3 ?? -1,
                field_7740: var4,
                field_7811: var5,
                field_7812: var6
            };
        }
    };
    return var14;
};
