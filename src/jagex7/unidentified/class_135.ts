import type { class_45 } from './class_45';
import { vec3 } from '../glMatrix/vec3';
import { BillboardManager } from '../graphics/runetek7/model/billboards/BillboardManager';

// 789 obf: bootstrap.gw
export interface class_135 {
    // 789 obf: bootstrap.gw._bbp
    method_861: () => { method_741: () => unknown } | null;

    // 789 obf: bootstrap.gw._bbr
    method_862: () => Float32Array | null;

    // 789 obf: bootstrap.gw._bbt
    method_394: () => unknown;

    // 789 obf: bootstrap.gw._bbu
    method_408: () => unknown;

    // 789 obf: bootstrap.gw._bbv
    method_864: () => unknown;

    // 789 obf: bootstrap.gw._bbw
    method_863: () => number;

    // 789 obf: bootstrap.gw._bbx
    getRGBA: () => number;

    // 789 obf: bootstrap.gw._bch
    serialize: () => {
        billboardTypeId: unknown;
        field_1036: Float32Array<ArrayBufferLike> | null;
        field_587: unknown;
        field_1032: number;
        field_1034: unknown;
        field_1035: unknown;
    };
}

// 789 obf: bootstrap.gw.a
// 789 obf: bootstrap.gw
export const class_135 = (arg0: {
    // 789 obf: bootstrap._bby
    field_1031: class_45 | null;
    // 789 obf: bootstrap._bpb
    vertexA: unknown;
    // 789 obf: bootstrap._bpd
    vertexB: unknown;
    // 789 obf: bootstrap._bpf
    vertexC: unknown;
    // 789 obf: bootstrap._bcb
    field_1032: number;
    // 789 obf: bootstrap._bcf
    field_1033: number;
    // 789 obf: bootstrap._bbz
    field_587: unknown;
    // 789 obf: bootstrap._bcd
    field_1034: unknown;
    // 789 obf: bootstrap._bce
    field_1035: unknown;
    // 789 obf: bootstrap._jqj
    serializedModel: {
        billboardTypeId: number;
        field_1036: unknown;
        field_587: unknown;
        field_1032: number;
        field_1034: unknown;
        field_1035: unknown;
    };
}) => {
    let var1: class_45 | null = null;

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
    if (arg0.field_1031 !== undefined && arg0.vertexA !== undefined && arg0.vertexB !== undefined && arg0.vertexC !== undefined && arg0.field_1032 !== undefined && arg0.field_1033 !== undefined) {
        var1 = arg0.field_1031;
        var2 = new Float32Array(3);
        (vec3.add as ((arg0: unknown[], arg1: {} | null, arg2: typeof var2) => unknown[]) & typeof vec3.add)(
            arg0.vertexA as unknown[],
            arg0.vertexB,
            var2
        );
        (vec3.add as ((arg0: typeof var2, arg1: {} | null, arg2: typeof var2) => unknown[]) & typeof vec3.add)(var2, arg0.vertexC, var2);
        (vec3.scale as ((arg0: typeof var2, arg1: number) => number[]) & typeof vec3.scale)(var2, 1 / 3);
        var3 = arg0.field_587;
        var4 = arg0.field_1032;
        var5 = arg0.field_1034;
        var6 = arg0.field_1035;
        var7 = arg0.field_1033;
        var8 = var4;
    } else if (arg0.serializedModel !== undefined) {
        var1 = BillboardManager.method_861(arg0.serializedModel.billboardTypeId);
        var2 = arg0.serializedModel.field_1036 as Float32Array<ArrayBufferLike> | null;
        var3 = arg0.serializedModel.field_587;
        var4 = arg0.serializedModel.field_1032;
        var5 = arg0.serializedModel.field_1034;
        var6 = arg0.serializedModel.field_1035;
        var8 = var4;
    } else {
        throw new Error('465 ');
    }

    const var14: class_135 = {
        // 789 obf: bootstrap.gw._bbp
        method_861() {
            return var1;
        },

        // 789 obf: bootstrap.gw._bbr
        method_862() {
            return var2;
        },

        // 789 obf: bootstrap.gw._bbt
        method_394() {
            return var3;
        },

        // 789 obf: bootstrap.gw._bbu
        method_408() {
            return var5;
        },

        // 789 obf: bootstrap.gw._bbv
        method_864() {
            return var6;
        },

        // 789 obf: bootstrap.gw._bbw
        method_863(): number {
            return var7;
        },

        // 789 obf: bootstrap.gw._bbx
        getRGBA(): number {
            return var8;
        },

        // 789 obf: bootstrap.gw._bch
        serialize() {
            return {
                billboardTypeId: var1!.method_741(),
                field_1036: var2,
                field_587: var3,
                field_1032: var4,
                field_1034: var5,
                field_1035: var6
            };
        }
    };
    return var14;
};
