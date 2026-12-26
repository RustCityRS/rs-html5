import type { BillboardType } from './BillboardType';
import { vec3 } from '../../../../glMatrix/vec3';
import { BillboardManager } from './BillboardManager';

// 783 obf: e.dvk
export interface Billboard {
    // 783 obf: e.dvk._bhw
    method_5601: () => { method_5310: () => unknown } | null;

    // 783 obf: e.dvk._bhy
    method_5602: () => Float32Array | null;

    // 783 obf: e.dvk._bhz
    method_5604: () => number | undefined;

    // 783 obf: e.dvk._bib
    method_5605: () => unknown;

    // 783 obf: e.dvk._bic
    method_5606: () => unknown;

    // 783 obf: e.dvk._bid
    method_5603: () => number;

    // 783 obf: e.dvk._wq
    getRGBA: () => number;

    // 783 obf: e.dvk._rv
    serialize: () => {
        billboardTypeId: unknown;
        field_7437: Float32Array<ArrayBufferLike> | null;
        field_7416: number;
        field_7364: number;
        field_7435: unknown;
        field_7436: unknown;
    };
}

// 783 obf: e.dvk.a
// 783 obf: e.dvk
export const Billboard = (arg0: {
    // 783 obf: e._bie
    field_7433: BillboardType | null;
    // 783 obf: e._box
    vertexA: Float32Array | number[];
    // 783 obf: e._boy
    vertexB: unknown;
    // 783 obf: e._boz
    vertexC: Float32Array | number[];
    // 783 obf: e._bch
    field_7364: number;
    // 783 obf: e._bim
    field_7434: number;
    // 783 obf: e._bcf
    field_7416: number;
    // 783 obf: e._bci
    field_7435: unknown;
    // 783 obf: e._bck
    field_7436: unknown;
    // 783 obf: e._jnw
    serializedModel: {
        billboardTypeId: number;
        field_7437: Float32Array;
        field_7416: number;
        field_7364: number;
        field_7435: unknown;
        field_7436: unknown;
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
    if (arg0.field_7433 !== undefined && arg0.vertexA !== undefined && arg0.vertexB !== undefined && arg0.vertexC !== undefined && arg0.field_7364 !== undefined && arg0.field_7434 !== undefined) {
        var1 = arg0.field_7433;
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
        var3 = arg0.field_7416;
        var4 = arg0.field_7364;
        var5 = arg0.field_7435;
        var6 = arg0.field_7436;
        var7 = arg0.field_7434;
        var8 = var4;
    } else if (arg0.serializedModel !== undefined) {
        var1 = BillboardManager.method_5601(arg0.serializedModel.billboardTypeId);
        var2 = arg0.serializedModel.field_7437;
        var3 = arg0.serializedModel.field_7416 === -1 ? undefined : arg0.serializedModel.field_7416;
        var4 = arg0.serializedModel.field_7364;
        var5 = arg0.serializedModel.field_7435;
        var6 = arg0.serializedModel.field_7436;
        var8 = var4;
    } else {
        throw new Error('1543 ');
    }

    const var14: Billboard = {
        // 783 obf: e.dvk._bhw
        method_5601() {
            return var1;
        },

        // 783 obf: e.dvk._bhy
        method_5602() {
            return var2;
        },

        // 783 obf: e.dvk._bhz
        method_5604() {
            return var3;
        },

        // 783 obf: e.dvk._bib
        method_5605() {
            return var5;
        },

        // 783 obf: e.dvk._bic
        method_5606() {
            return var6;
        },

        // 783 obf: e.dvk._bid
        method_5603(): number {
            return var7;
        },

        // 783 obf: e.dvk._wq
        getRGBA(): number {
            return var8;
        },

        // 783 obf: e.dvk._rv
        serialize() {
            return {
                billboardTypeId: var1!.method_5310(),
                field_7437: var2,
                field_7416: var3 ?? -1,
                field_7364: var4,
                field_7435: var5,
                field_7436: var6
            };
        }
    };
    return var14;
};
