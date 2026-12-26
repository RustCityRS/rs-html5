import type { class_163 } from './class_163';
import { vec3 } from '../glMatrix/vec3';
import { BillboardManager } from '../graphics/runetek7/model/billboards/BillboardManager';

// 783 obf: bootstrap.bad
export interface class_2 {
    // 783 obf: bootstrap.bad._bbs
    method_1157: () => { method_1154: () => unknown } | null;

    // 783 obf: bootstrap.bad._bbu
    method_1221: () => Float32Array | null;

    // 783 obf: bootstrap.bad._bbv
    method_1092: () => unknown;

    // 783 obf: bootstrap.bad._bbx
    method_1086: () => unknown;

    // 783 obf: bootstrap.bad._bby
    method_1223: () => unknown;

    // 783 obf: bootstrap.bad._bca
    method_1222: () => number;

    // 783 obf: bootstrap.bad._bcc
    getRGBA: () => number;

    // 783 obf: bootstrap.bad._bcp
    serialize: () => {
        billboardTypeId: unknown;
        field_1374: Float32Array<ArrayBufferLike> | null;
        field_1268: unknown;
        field_1226: number;
        field_1372: unknown;
        field_1373: unknown;
    };
}

// 783 obf: bootstrap.bad.a
// 783 obf: bootstrap.bad
export const class_2 = (arg0: {
    // 783 obf: bootstrap._bcd
    field_1370: class_163 | null;
    // 783 obf: bootstrap._box
    vertexA: unknown;
    // 783 obf: bootstrap._boy
    vertexB: unknown;
    // 783 obf: bootstrap._boz
    vertexC: unknown;
    // 783 obf: bootstrap._bch
    field_1226: number;
    // 783 obf: bootstrap._bcm
    field_1371: number;
    // 783 obf: bootstrap._bcf
    field_1268: unknown;
    // 783 obf: bootstrap._bci
    field_1372: unknown;
    // 783 obf: bootstrap._bck
    field_1373: unknown;
    // 783 obf: bootstrap._jnw
    serializedModel: {
        billboardTypeId: number;
        field_1374: unknown;
        field_1268: unknown;
        field_1226: number;
        field_1372: unknown;
        field_1373: unknown;
    };
}) => {
    let var1: class_163 | null = null;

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
    if (arg0.field_1370 !== undefined && arg0.vertexA !== undefined && arg0.vertexB !== undefined && arg0.vertexC !== undefined && arg0.field_1226 !== undefined && arg0.field_1371 !== undefined) {
        var1 = arg0.field_1370;
        var2 = new Float32Array(3);
        (vec3.add as ((arg0: unknown[], arg1: {} | null, arg2: typeof var2) => unknown[]) & typeof vec3.add)(
            arg0.vertexA as unknown[],
            arg0.vertexB,
            var2
        );
        (vec3.add as ((arg0: typeof var2, arg1: {} | null, arg2: typeof var2) => unknown[]) & typeof vec3.add)(var2, arg0.vertexC, var2);
        (vec3.scale as ((arg0: typeof var2, arg1: number) => number[]) & typeof vec3.scale)(var2, 1 / 3);
        var3 = arg0.field_1268;
        var4 = arg0.field_1226;
        var5 = arg0.field_1372;
        var6 = arg0.field_1373;
        var7 = arg0.field_1371;
        var8 = var4;
    } else if (arg0.serializedModel !== undefined) {
        var1 = BillboardManager.method_1157(arg0.serializedModel.billboardTypeId);
        var2 = arg0.serializedModel.field_1374 as Float32Array<ArrayBufferLike> | null;
        var3 = arg0.serializedModel.field_1268;
        var4 = arg0.serializedModel.field_1226;
        var5 = arg0.serializedModel.field_1372;
        var6 = arg0.serializedModel.field_1373;
        var8 = var4;
    } else {
        throw new Error('927 ');
    }

    const var14: class_2 = {
        // 783 obf: bootstrap.bad._bbs
        method_1157() {
            return var1;
        },

        // 783 obf: bootstrap.bad._bbu
        method_1221() {
            return var2;
        },

        // 783 obf: bootstrap.bad._bbv
        method_1092() {
            return var3;
        },

        // 783 obf: bootstrap.bad._bbx
        method_1086() {
            return var5;
        },

        // 783 obf: bootstrap.bad._bby
        method_1223() {
            return var6;
        },

        // 783 obf: bootstrap.bad._bca
        method_1222(): number {
            return var7;
        },

        // 783 obf: bootstrap.bad._bcc
        getRGBA(): number {
            return var8;
        },

        // 783 obf: bootstrap.bad._bcp
        serialize() {
            return {
                billboardTypeId: var1!.method_1154(),
                field_1374: var2,
                field_1268: var3,
                field_1226: var4,
                field_1372: var5,
                field_1373: var6
            };
        }
    };
    return var14;
};
