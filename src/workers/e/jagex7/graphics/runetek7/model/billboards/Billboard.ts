import type { BillboardType } from './BillboardType';
import { vec3 } from '../../../../glMatrix/vec3';
import { BillboardManager } from './BillboardManager';

// 789 obf: e.dvk
export interface Billboard {
    // 789 obf: e.dvk._bhw
    method_5685: () => { method_5392: () => unknown } | null;

    // 789 obf: e.dvk._bhy
    method_5686: () => Float32Array | null;

    // 789 obf: e.dvk._bhz
    method_5688: () => number | undefined;

    // 789 obf: e.dvk._bib
    method_5689: () => unknown;

    // 789 obf: e.dvk._bic
    method_5690: () => unknown;

    // 789 obf: e.dvk._bid
    method_5687: () => number;

    // 789 obf: e.dvk._wq
    getRGBA: () => number;

    // 789 obf: e.dvk._rv
    serialize: () => {
        billboardTypeId: unknown;
        field_7545: Float32Array<ArrayBufferLike> | null;
        field_7524: number;
        field_7472: number;
        field_7543: unknown;
        field_7544: unknown;
    };
}

// 789 obf: e.dvk.a
// 789 obf: e.dvk
export const Billboard = (arg0: {
    // 789 obf: e._bie
    field_7541: BillboardType | null;
    // 789 obf: e._bpb
    vertexA: Float32Array | number[];
    // 789 obf: e._bpd
    vertexB: unknown;
    // 789 obf: e._bpf
    vertexC: Float32Array | number[];
    // 789 obf: e._bcb
    field_7472: number;
    // 789 obf: e._bim
    field_7542: number;
    // 789 obf: e._bbz
    field_7524: number;
    // 789 obf: e._bcd
    field_7543: unknown;
    // 789 obf: e._bce
    field_7544: unknown;
    // 789 obf: e._jqj
    serializedModel: {
        billboardTypeId: number;
        field_7545: Float32Array;
        field_7524: number;
        field_7472: number;
        field_7543: unknown;
        field_7544: unknown;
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
    if (arg0.field_7541 !== undefined && arg0.vertexA !== undefined && arg0.vertexB !== undefined && arg0.vertexC !== undefined && arg0.field_7472 !== undefined && arg0.field_7542 !== undefined) {
        var1 = arg0.field_7541;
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
        var3 = arg0.field_7524;
        var4 = arg0.field_7472;
        var5 = arg0.field_7543;
        var6 = arg0.field_7544;
        var7 = arg0.field_7542;
        var8 = var4;
    } else if (arg0.serializedModel !== undefined) {
        var1 = BillboardManager.method_5685(arg0.serializedModel.billboardTypeId);
        var2 = arg0.serializedModel.field_7545;
        var3 = arg0.serializedModel.field_7524 === -1 ? undefined : arg0.serializedModel.field_7524;
        var4 = arg0.serializedModel.field_7472;
        var5 = arg0.serializedModel.field_7543;
        var6 = arg0.serializedModel.field_7544;
        var8 = var4;
    } else {
        throw new Error('1543 ');
    }

    const var14: Billboard = {
        // 789 obf: e.dvk._bhw
        method_5685() {
            return var1;
        },

        // 789 obf: e.dvk._bhy
        method_5686() {
            return var2;
        },

        // 789 obf: e.dvk._bhz
        method_5688() {
            return var3;
        },

        // 789 obf: e.dvk._bib
        method_5689() {
            return var5;
        },

        // 789 obf: e.dvk._bic
        method_5690() {
            return var6;
        },

        // 789 obf: e.dvk._bid
        method_5687(): number {
            return var7;
        },

        // 789 obf: e.dvk._wq
        getRGBA(): number {
            return var8;
        },

        // 789 obf: e.dvk._rv
        serialize() {
            return {
                billboardTypeId: var1!.method_5392(),
                field_7545: var2,
                field_7524: var3 ?? -1,
                field_7472: var4,
                field_7543: var5,
                field_7544: var6
            };
        }
    };
    return var14;
};
