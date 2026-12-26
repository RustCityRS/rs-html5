import type { class_147 } from './class_147';
import { vec3 } from '../glMatrix/vec3';
import { BillboardManager } from '../graphics/runetek7/model/billboards/BillboardManager';

// 780 obf: bootstrap.zb
export interface class_169 {
    // 780 obf: bootstrap.zb._bcg
    method_899: () => { method_181: () => unknown } | null;

    // 780 obf: bootstrap.zb._bci
    method_900: () => Float32Array | null;

    // 780 obf: bootstrap.zb._bcj
    method_870: () => unknown;

    // 780 obf: bootstrap.zb._bck
    method_884: () => unknown;

    // 780 obf: bootstrap.zb._bcl
    method_901: () => unknown;

    // 780 obf: bootstrap.zb._bcm
    method_902: () => number;

    // 780 obf: bootstrap.zb._bcn
    getRGBA: () => number;

    // 780 obf: bootstrap.zb._bcy
    serialize: () => {
        billboardTypeId: unknown;
        field_1049: Float32Array<ArrayBufferLike> | null;
        field_1046: unknown;
        field_1044: number;
        field_1047: unknown;
        field_1048: unknown;
    };
}

// 780 obf: bootstrap.zb.a
// 780 obf: bootstrap.zb
export const class_169 = (arg0: {
    // 780 obf: bootstrap._bcp
    field_1043: class_147 | null;
    // 780 obf: bootstrap._bpd
    vertexA: unknown;
    // 780 obf: bootstrap._bpf
    vertexB: unknown;
    // 780 obf: bootstrap._bpg
    vertexC: unknown;
    // 780 obf: bootstrap._bcr
    field_1044: number;
    // 780 obf: bootstrap._bcv
    field_1045: number;
    // 780 obf: bootstrap._bcq
    field_1046: unknown;
    // 780 obf: bootstrap._bcs
    field_1047: unknown;
    // 780 obf: bootstrap._bct
    field_1048: unknown;
    // 780 obf: bootstrap._jnt
    serializedModel: {
        billboardTypeId: number;
        field_1049: unknown;
        field_1046: unknown;
        field_1044: number;
        field_1047: unknown;
        field_1048: unknown;
    };
}) => {
    let var1: class_147 | null = null;

    let var2: Float32Array | null = null;

    let var3: unknown = undefined;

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
    if (arg0.field_1043 !== undefined && arg0.vertexA !== undefined && arg0.vertexB !== undefined && arg0.vertexC !== undefined && arg0.field_1044 !== undefined && arg0.field_1045 !== undefined) {
        var1 = arg0.field_1043;
        var2 = new Float32Array(3);
        (vec3.add as ((arg0: unknown[], arg1: {} | null, arg2: typeof var2) => unknown[]) & typeof vec3.add)(
            arg0.vertexA as unknown[],
            arg0.vertexB,
            var2
        );
        (vec3.add as ((arg0: typeof var2, arg1: {} | null, arg2: typeof var2) => unknown[]) & typeof vec3.add)(var2, arg0.vertexC, var2);
        (vec3.scale as ((arg0: typeof var2, arg1: number) => number[]) & typeof vec3.scale)(var2, 1 / 3);
        var3 = arg0.field_1046;
        var4 = arg0.field_1044;
        var5 = arg0.field_1047;
        var6 = arg0.field_1048;
        var7 = arg0.field_1045;
        var8 = var4;
    } else if (arg0.serializedModel !== undefined) {
        var1 = BillboardManager.method_899(arg0.serializedModel.billboardTypeId);
        var2 = arg0.serializedModel.field_1049 as Float32Array<ArrayBufferLike> | null;
        var3 = arg0.serializedModel.field_1046;
        var4 = arg0.serializedModel.field_1044;
        var5 = arg0.serializedModel.field_1047;
        var6 = arg0.serializedModel.field_1048;
        var8 = var4;
    } else {
        throw new Error('651 ');
    }

    const var14: class_169 = {
        // 780 obf: bootstrap.zb._bcg
        method_899() {
            return var1;
        },

        // 780 obf: bootstrap.zb._bci
        method_900() {
            return var2;
        },

        // 780 obf: bootstrap.zb._bcj
        method_870() {
            return var3;
        },

        // 780 obf: bootstrap.zb._bck
        method_884() {
            return var5;
        },

        // 780 obf: bootstrap.zb._bcl
        method_901() {
            return var6;
        },

        // 780 obf: bootstrap.zb._bcm
        method_902(): number {
            return var7;
        },

        // 780 obf: bootstrap.zb._bcn
        getRGBA(): number {
            return var8;
        },

        // 780 obf: bootstrap.zb._bcy
        serialize() {
            return {
                billboardTypeId: var1!.method_181(),
                field_1049: var2,
                field_1046: var3,
                field_1044: var4,
                field_1047: var5,
                field_1048: var6
            };
        }
    };
    return var14;
};
