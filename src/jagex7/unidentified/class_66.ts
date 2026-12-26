import type { class_23 } from './class_23';
import { vec3 } from '../glMatrix/vec3';
import { BillboardManager } from '../graphics/runetek7/model/billboards/BillboardManager';

// 854 obf: bootstrap.bvk
export interface class_66 {
    // 854 obf: bootstrap.bvk._bcd
    method_884: () => { method_798: () => unknown } | null;

    // 854 obf: bootstrap.bvk._bce
    method_885: () => Float32Array | null;

    // 854 obf: bootstrap.bvk._bcg
    method_727: () => number | undefined;

    // 854 obf: bootstrap.bvk._bci
    method_721: () => unknown;

    // 854 obf: bootstrap.bvk._bcj
    method_887: () => unknown;

    // 854 obf: bootstrap.bvk._bck
    method_886: () => number;

    // 854 obf: bootstrap.bvk._bcl
    getRGBA: () => number;

    // 854 obf: bootstrap.bvk._bcw
    serialize: () => {
        billboardTypeId: unknown;
        field_914: Float32Array<ArrayBufferLike> | null;
        field_879: number;
        field_750: number;
        field_912: unknown;
        field_913: unknown;
    };
}

// 854 obf: bootstrap.bvk.a
// 854 obf: bootstrap.bvk
export const class_66 = (arg0: {
    // 854 obf: bootstrap._bcn
    field_910: class_23 | null;
    // 854 obf: bootstrap._bpk
    vertexA: unknown;
    // 854 obf: bootstrap._bpl
    vertexB: unknown;
    // 854 obf: bootstrap._bpn
    vertexC: unknown;
    // 854 obf: bootstrap._bcp
    field_750: number;
    // 854 obf: bootstrap._bcs
    field_911: number;
    // 854 obf: bootstrap._bco
    field_879: number;
    // 854 obf: bootstrap._bcq
    field_912: unknown;
    // 854 obf: bootstrap._bcr
    field_913: unknown;
    // 854 obf: bootstrap._jyf
    serializedModel: {
        billboardTypeId: number;
        field_914: unknown;
        field_879: number;
        field_750: number;
        field_912: unknown;
        field_913: unknown;
    };
}) => {
    let var1: class_23 | null = null;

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
    if (arg0.field_910 !== undefined && arg0.vertexA !== undefined && arg0.vertexB !== undefined && arg0.vertexC !== undefined && arg0.field_750 !== undefined && arg0.field_911 !== undefined) {
        var1 = arg0.field_910;
        var2 = new Float32Array(3);
        (vec3.add as ((arg0: unknown[], arg1: {} | null, arg2: typeof var2) => unknown[]) & typeof vec3.add)(
            arg0.vertexA as unknown[],
            arg0.vertexB,
            var2
        );
        (vec3.add as ((arg0: typeof var2, arg1: {} | null, arg2: typeof var2) => unknown[]) & typeof vec3.add)(var2, arg0.vertexC, var2);
        (vec3.scale as ((arg0: typeof var2, arg1: number) => number[]) & typeof vec3.scale)(var2, 1 / 3);
        var3 = arg0.field_879;
        var4 = arg0.field_750;
        var5 = arg0.field_912;
        var6 = arg0.field_913;
        var7 = arg0.field_911;
        var8 = var4;
    } else if (arg0.serializedModel !== undefined) {
        var1 = BillboardManager.method_884(arg0.serializedModel.billboardTypeId);
        var2 = arg0.serializedModel.field_914 as Float32Array<ArrayBufferLike> | null;
        var3 = arg0.serializedModel.field_879 === -1 ? undefined : arg0.serializedModel.field_879;
        var4 = arg0.serializedModel.field_750;
        var5 = arg0.serializedModel.field_912;
        var6 = arg0.serializedModel.field_913;
        var8 = var4;
    } else {
        throw new Error('1017 ');
    }

    const var14: class_66 = {
        // 854 obf: bootstrap.bvk._bcd
        method_884() {
            return var1;
        },

        // 854 obf: bootstrap.bvk._bce
        method_885() {
            return var2;
        },

        // 854 obf: bootstrap.bvk._bcg
        method_727() {
            return var3;
        },

        // 854 obf: bootstrap.bvk._bci
        method_721() {
            return var5;
        },

        // 854 obf: bootstrap.bvk._bcj
        method_887() {
            return var6;
        },

        // 854 obf: bootstrap.bvk._bck
        method_886(): number {
            return var7;
        },

        // 854 obf: bootstrap.bvk._bcl
        getRGBA(): number {
            return var8;
        },

        // 854 obf: bootstrap.bvk._bcw
        serialize() {
            return {
                billboardTypeId: var1!.method_798(),
                field_914: var2,
                field_879: var3 ?? -1,
                field_750: var4,
                field_912: var5,
                field_913: var6
            };
        }
    };
    return var14;
};
