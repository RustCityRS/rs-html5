import type { BillboardType } from './BillboardType';
import { vec3 } from '../../../../glMatrix/vec3';
import { BillboardManager } from './BillboardManager';

// 780 obf: e.dvk
export interface Billboard {
    // 780 obf: e.dvk._bhw
    method_5573: () => { method_5280: () => unknown } | null;

    // 780 obf: e.dvk._bhy
    method_5574: () => Float32Array | null;

    // 780 obf: e.dvk._bhz
    method_5576: () => number | undefined;

    // 780 obf: e.dvk._bib
    method_5577: () => unknown;

    // 780 obf: e.dvk._bic
    method_5578: () => unknown;

    // 780 obf: e.dvk._bid
    method_5575: () => number;

    // 780 obf: e.dvk._wq
    getRGBA: () => number;

    // 780 obf: e.dvk._rv
    serialize: () => {
        billboardTypeId: unknown;
        field_7407: Float32Array<ArrayBufferLike> | null;
        field_7386: number;
        field_7334: number;
        field_7405: unknown;
        field_7406: unknown;
    };
}

// 780 obf: e.dvk.a
// 780 obf: e.dvk
export const Billboard = (arg0: {
    // 780 obf: e._bie
    field_7403: BillboardType | null;
    // 780 obf: e._bpd
    vertexA: Float32Array | number[];
    // 780 obf: e._bpf
    vertexB: unknown;
    // 780 obf: e._bpg
    vertexC: Float32Array | number[];
    // 780 obf: e._bcr
    field_7334: number;
    // 780 obf: e._bim
    field_7404: number;
    // 780 obf: e._bcq
    field_7386: number;
    // 780 obf: e._bcs
    field_7405: unknown;
    // 780 obf: e._bct
    field_7406: unknown;
    // 780 obf: e._jnt
    serializedModel: {
        billboardTypeId: number;
        field_7407: Float32Array;
        field_7386: number;
        field_7334: number;
        field_7405: unknown;
        field_7406: unknown;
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
    if (arg0.field_7403 !== undefined && arg0.vertexA !== undefined && arg0.vertexB !== undefined && arg0.vertexC !== undefined && arg0.field_7334 !== undefined && arg0.field_7404 !== undefined) {
        var1 = arg0.field_7403;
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
        var3 = arg0.field_7386;
        var4 = arg0.field_7334;
        var5 = arg0.field_7405;
        var6 = arg0.field_7406;
        var7 = arg0.field_7404;
        var8 = var4;
    } else if (arg0.serializedModel !== undefined) {
        var1 = BillboardManager.method_5573(arg0.serializedModel.billboardTypeId);
        var2 = arg0.serializedModel.field_7407;
        var3 = arg0.serializedModel.field_7386 === -1 ? undefined : arg0.serializedModel.field_7386;
        var4 = arg0.serializedModel.field_7334;
        var5 = arg0.serializedModel.field_7405;
        var6 = arg0.serializedModel.field_7406;
        var8 = var4;
    } else {
        throw new Error('1543 ');
    }

    const var14: Billboard = {
        // 780 obf: e.dvk._bhw
        method_5573() {
            return var1;
        },

        // 780 obf: e.dvk._bhy
        method_5574() {
            return var2;
        },

        // 780 obf: e.dvk._bhz
        method_5576() {
            return var3;
        },

        // 780 obf: e.dvk._bib
        method_5577() {
            return var5;
        },

        // 780 obf: e.dvk._bic
        method_5578() {
            return var6;
        },

        // 780 obf: e.dvk._bid
        method_5575(): number {
            return var7;
        },

        // 780 obf: e.dvk._wq
        getRGBA(): number {
            return var8;
        },

        // 780 obf: e.dvk._rv
        serialize() {
            return {
                billboardTypeId: var1!.method_5280(),
                field_7407: var2,
                field_7386: var3 ?? -1,
                field_7334: var4,
                field_7405: var5,
                field_7406: var6
            };
        }
    };
    return var14;
};
