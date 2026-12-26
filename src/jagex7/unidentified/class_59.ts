import type { class_49 } from './class_49';
import { vec3 } from '../glMatrix/vec3';
import { BillboardManager } from '../graphics/runetek7/model/billboards/BillboardManager';

// 855 obf: bootstrap.cad
export interface class_59 {
    // 855 obf: bootstrap.cad._bca
    method_757: () => { method_358: () => unknown } | null;

    // 855 obf: bootstrap.cad._bcb
    method_758: () => Float32Array | null;

    // 855 obf: bootstrap.cad._bcc
    method_735: () => number | undefined;

    // 855 obf: bootstrap.cad._bcd
    method_749: () => unknown;

    // 855 obf: bootstrap.cad._bce
    method_759: () => unknown;

    // 855 obf: bootstrap.cad._bcg
    method_760: () => number;

    // 855 obf: bootstrap.cad._bch
    getRGBA: () => number;

    // 855 obf: bootstrap.cad._bcq
    serialize: () => {
        billboardTypeId: unknown;
        field_867: Float32Array<ArrayBufferLike> | null;
        field_864: number;
        field_862: number;
        field_865: unknown;
        field_866: unknown;
    };
}

// 855 obf: bootstrap.cad.a
// 855 obf: bootstrap.cad
export const class_59 = (arg0: {
    // 855 obf: bootstrap._bcj
    field_861: class_49 | null;
    // 855 obf: bootstrap._bpd
    vertexA: unknown;
    // 855 obf: bootstrap._bpg
    vertexB: unknown;
    // 855 obf: bootstrap._bph
    vertexC: unknown;
    // 855 obf: bootstrap._bcl
    field_862: number;
    // 855 obf: bootstrap._bco
    field_863: number;
    // 855 obf: bootstrap._bck
    field_864: number;
    // 855 obf: bootstrap._bcm
    field_865: unknown;
    // 855 obf: bootstrap._bcn
    field_866: unknown;
    // 855 obf: bootstrap._jys
    serializedModel: {
        billboardTypeId: number;
        field_867: unknown;
        field_864: number;
        field_862: number;
        field_865: unknown;
        field_866: unknown;
    };
}) => {
    let var1: class_49 | null = null;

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
    if (arg0.field_861 !== undefined && arg0.vertexA !== undefined && arg0.vertexB !== undefined && arg0.vertexC !== undefined && arg0.field_862 !== undefined && arg0.field_863 !== undefined) {
        var1 = arg0.field_861;
        var2 = new Float32Array(3);
        (vec3.add as ((arg0: unknown[], arg1: {} | null, arg2: typeof var2) => unknown[]) & typeof vec3.add)(
            arg0.vertexA as unknown[],
            arg0.vertexB,
            var2
        );
        (vec3.add as ((arg0: typeof var2, arg1: {} | null, arg2: typeof var2) => unknown[]) & typeof vec3.add)(var2, arg0.vertexC, var2);
        (vec3.scale as ((arg0: typeof var2, arg1: number) => number[]) & typeof vec3.scale)(var2, 1 / 3);
        var3 = arg0.field_864;
        var4 = arg0.field_862;
        var5 = arg0.field_865;
        var6 = arg0.field_866;
        var7 = arg0.field_863;
        var8 = var4;
    } else if (arg0.serializedModel !== undefined) {
        var1 = BillboardManager.method_757(arg0.serializedModel.billboardTypeId);
        var2 = arg0.serializedModel.field_867 as Float32Array<ArrayBufferLike> | null;
        var3 = arg0.serializedModel.field_864 === -1 ? undefined : arg0.serializedModel.field_864;
        var4 = arg0.serializedModel.field_862;
        var5 = arg0.serializedModel.field_865;
        var6 = arg0.serializedModel.field_866;
        var8 = var4;
    } else {
        throw new Error('808 ');
    }

    const var14: class_59 = {
        // 855 obf: bootstrap.cad._bca
        method_757() {
            return var1;
        },

        // 855 obf: bootstrap.cad._bcb
        method_758() {
            return var2;
        },

        // 855 obf: bootstrap.cad._bcc
        method_735() {
            return var3;
        },

        // 855 obf: bootstrap.cad._bcd
        method_749() {
            return var5;
        },

        // 855 obf: bootstrap.cad._bce
        method_759() {
            return var6;
        },

        // 855 obf: bootstrap.cad._bcg
        method_760(): number {
            return var7;
        },

        // 855 obf: bootstrap.cad._bch
        getRGBA(): number {
            return var8;
        },

        // 855 obf: bootstrap.cad._bcq
        serialize() {
            return {
                billboardTypeId: var1!.method_358(),
                field_867: var2,
                field_864: var3 ?? -1,
                field_862: var4,
                field_865: var5,
                field_866: var6
            };
        }
    };
    return var14;
};
