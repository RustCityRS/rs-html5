import type { class_38 } from './class_38';
import { vec3 } from '../glMatrix/vec3';
import { BillboardManager } from '../graphics/runetek7/model/billboards/BillboardManager';

// 831 obf: bootstrap.bba
export interface class_4 {
    // 831 obf: bootstrap.bba._bcs
    method_675: () => { method_658: () => unknown } | null;

    // 831 obf: bootstrap.bba._bcu
    method_837: () => Float32Array | null;

    // 831 obf: bootstrap.bba._bcv
    method_315: () => number | undefined;

    // 831 obf: bootstrap.bba._bcx
    method_329: () => unknown;

    // 831 obf: bootstrap.bba._bcy
    method_839: () => unknown;

    // 831 obf: bootstrap.bba._bcz
    method_838: () => number;

    // 831 obf: bootstrap.bba._bdb
    getRGBA: () => number;

    // 831 obf: bootstrap.bba._bdo
    serialize: () => {
        billboardTypeId: unknown;
        field_1496: Float32Array<ArrayBufferLike> | null;
        field_1360: number;
        field_1416: number;
        field_1494: unknown;
        field_1495: unknown;
    };
}

// 831 obf: bootstrap.bba.a
// 831 obf: bootstrap.bba
export const class_4 = (arg0: {
    // 831 obf: bootstrap._bdd
    field_1492: class_38 | null;
    // 831 obf: bootstrap._bqf
    vertexA: unknown;
    // 831 obf: bootstrap._bqg
    vertexB: unknown;
    // 831 obf: bootstrap._bqi
    vertexC: unknown;
    // 831 obf: bootstrap._bdh
    field_1416: number;
    // 831 obf: bootstrap._bdm
    field_1493: number;
    // 831 obf: bootstrap._bdf
    field_1360: number;
    // 831 obf: bootstrap._bdj
    field_1494: unknown;
    // 831 obf: bootstrap._bdk
    field_1495: unknown;
    // 831 obf: bootstrap._kat
    serializedModel: {
        billboardTypeId: number;
        field_1496: unknown;
        field_1360: number;
        field_1416: number;
        field_1494: unknown;
        field_1495: unknown;
    };
}) => {
    let var1: class_38 | null = null;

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
    if (arg0.field_1492 !== undefined && arg0.vertexA !== undefined && arg0.vertexB !== undefined && arg0.vertexC !== undefined && arg0.field_1416 !== undefined && arg0.field_1493 !== undefined) {
        var1 = arg0.field_1492;
        var2 = new Float32Array(3);
        (vec3.add as ((arg0: unknown[], arg1: {} | null, arg2: typeof var2) => unknown[]) & typeof vec3.add)(
            arg0.vertexA as unknown[],
            arg0.vertexB,
            var2
        );
        (vec3.add as ((arg0: typeof var2, arg1: {} | null, arg2: typeof var2) => unknown[]) & typeof vec3.add)(var2, arg0.vertexC, var2);
        (vec3.scale as ((arg0: typeof var2, arg1: number) => number[]) & typeof vec3.scale)(var2, 1 / 3);
        var3 = arg0.field_1360;
        var4 = arg0.field_1416;
        var5 = arg0.field_1494;
        var6 = arg0.field_1495;
        var7 = arg0.field_1493;
        var8 = var4;
    } else if (arg0.serializedModel !== undefined) {
        var1 = BillboardManager.method_675(arg0.serializedModel.billboardTypeId);
        var2 = arg0.serializedModel.field_1496 as Float32Array<ArrayBufferLike> | null;
        var3 = arg0.serializedModel.field_1360 === -1 ? undefined : arg0.serializedModel.field_1360;
        var4 = arg0.serializedModel.field_1416;
        var5 = arg0.serializedModel.field_1494;
        var6 = arg0.serializedModel.field_1495;
        var8 = var4;
    } else {
        throw new Error('22 ');
    }

    const var14: class_4 = {
        // 831 obf: bootstrap.bba._bcs
        method_675() {
            return var1;
        },

        // 831 obf: bootstrap.bba._bcu
        method_837() {
            return var2;
        },

        // 831 obf: bootstrap.bba._bcv
        method_315() {
            return var3;
        },

        // 831 obf: bootstrap.bba._bcx
        method_329() {
            return var5;
        },

        // 831 obf: bootstrap.bba._bcy
        method_839() {
            return var6;
        },

        // 831 obf: bootstrap.bba._bcz
        method_838(): number {
            return var7;
        },

        // 831 obf: bootstrap.bba._bdb
        getRGBA(): number {
            return var8;
        },

        // 831 obf: bootstrap.bba._bdo
        serialize() {
            return {
                billboardTypeId: var1!.method_658(),
                field_1496: var2,
                field_1360: var3 ?? -1,
                field_1416: var4,
                field_1494: var5,
                field_1495: var6
            };
        }
    };
    return var14;
};
