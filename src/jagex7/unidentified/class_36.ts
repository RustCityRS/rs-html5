import type { class_110 } from './class_110';
import { vec3 } from '../glMatrix/vec3';
import { BillboardManager } from '../graphics/runetek7/model/billboards/BillboardManager';

// 822 obf: bootstrap.blx
export interface class_36 {
    // 822 obf: bootstrap.blx._bci
    method_586: () => { method_681: () => unknown } | null;

    // 822 obf: bootstrap.blx._bck
    method_590: () => Float32Array | null;

    // 822 obf: bootstrap.blx._bcm
    method_592: () => number | undefined;

    // 822 obf: bootstrap.blx._bco
    method_593: () => unknown;

    // 822 obf: bootstrap.blx._bcp
    method_594: () => unknown;

    // 822 obf: bootstrap.blx._bcq
    method_591: () => number;

    // 822 obf: bootstrap.blx._bcs
    getRGBA: () => number;

    // 822 obf: bootstrap.blx._bdd
    serialize: () => {
        billboardTypeId: unknown;
        field_984: Float32Array<ArrayBufferLike> | null;
        field_826: number;
        field_802: number;
        field_982: unknown;
        field_983: unknown;
    };
}

// 822 obf: bootstrap.blx.a
// 822 obf: bootstrap.blx
export const class_36 = (arg0: {
    // 822 obf: bootstrap._bct
    field_980: class_110 | null;
    // 822 obf: bootstrap._bpd
    vertexA: unknown;
    // 822 obf: bootstrap._bpf
    vertexB: unknown;
    // 822 obf: bootstrap._bph
    vertexC: unknown;
    // 822 obf: bootstrap._bcx
    field_802: number;
    // 822 obf: bootstrap._bda
    field_981: number;
    // 822 obf: bootstrap._bcv
    field_826: number;
    // 822 obf: bootstrap._bcy
    field_982: unknown;
    // 822 obf: bootstrap._bcz
    field_983: unknown;
    // 822 obf: bootstrap._jvb
    serializedModel: {
        billboardTypeId: number;
        field_984: unknown;
        field_826: number;
        field_802: number;
        field_982: unknown;
        field_983: unknown;
    };
}) => {
    let var1: class_110 | null = null;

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
    if (arg0.field_980 !== undefined && arg0.vertexA !== undefined && arg0.vertexB !== undefined && arg0.vertexC !== undefined && arg0.field_802 !== undefined && arg0.field_981 !== undefined) {
        var1 = arg0.field_980;
        var2 = new Float32Array(3);
        (vec3.add as ((arg0: unknown[], arg1: {} | null, arg2: typeof var2) => unknown[]) & typeof vec3.add)(
            arg0.vertexA as unknown[],
            arg0.vertexB,
            var2
        );
        (vec3.add as ((arg0: typeof var2, arg1: {} | null, arg2: typeof var2) => unknown[]) & typeof vec3.add)(var2, arg0.vertexC, var2);
        (vec3.scale as ((arg0: typeof var2, arg1: number) => number[]) & typeof vec3.scale)(var2, 1 / 3);
        var3 = arg0.field_826;
        var4 = arg0.field_802;
        var5 = arg0.field_982;
        var6 = arg0.field_983;
        var7 = arg0.field_981;
        var8 = var4;
    } else if (arg0.serializedModel !== undefined) {
        var1 = BillboardManager.method_586(arg0.serializedModel.billboardTypeId);
        var2 = arg0.serializedModel.field_984 as Float32Array<ArrayBufferLike> | null;
        var3 = arg0.serializedModel.field_826 === -1 ? undefined : arg0.serializedModel.field_826;
        var4 = arg0.serializedModel.field_802;
        var5 = arg0.serializedModel.field_982;
        var6 = arg0.serializedModel.field_983;
        var8 = var4;
    } else {
        throw new Error('760 ');
    }

    const var14: class_36 = {
        // 822 obf: bootstrap.blx._bci
        method_586() {
            return var1;
        },

        // 822 obf: bootstrap.blx._bck
        method_590() {
            return var2;
        },

        // 822 obf: bootstrap.blx._bcm
        method_592() {
            return var3;
        },

        // 822 obf: bootstrap.blx._bco
        method_593() {
            return var5;
        },

        // 822 obf: bootstrap.blx._bcp
        method_594() {
            return var6;
        },

        // 822 obf: bootstrap.blx._bcq
        method_591(): number {
            return var7;
        },

        // 822 obf: bootstrap.blx._bcs
        getRGBA(): number {
            return var8;
        },

        // 822 obf: bootstrap.blx._bdd
        serialize() {
            return {
                billboardTypeId: var1!.method_681(),
                field_984: var2,
                field_826: var3 ?? -1,
                field_802: var4,
                field_982: var5,
                field_983: var6
            };
        }
    };
    return var14;
};
