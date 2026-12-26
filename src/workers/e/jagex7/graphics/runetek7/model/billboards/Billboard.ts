import type { BillboardType } from './BillboardType';
import { vec3 } from '../../../../glMatrix/vec3';
import { BillboardManager } from './BillboardManager';

// 822 obf: e.dvk
export interface Billboard {
    // 822 obf: e.dvk._bhw
    method_5836: () => { method_5545: () => unknown } | null;

    // 822 obf: e.dvk._bhy
    method_5837: () => Float32Array | null;

    // 822 obf: e.dvk._bhz
    method_5839: () => number | undefined;

    // 822 obf: e.dvk._bib
    method_5840: () => unknown;

    // 822 obf: e.dvk._bic
    method_5841: () => unknown;

    // 822 obf: e.dvk._bid
    method_5838: () => number;

    // 822 obf: e.dvk._wq
    getRGBA: () => number;

    // 822 obf: e.dvk._rv
    serialize: () => {
        billboardTypeId: unknown;
        field_7769: Float32Array<ArrayBufferLike> | null;
        field_7748: number;
        field_7696: number;
        field_7767: unknown;
        field_7768: unknown;
    };
}

// 822 obf: e.dvk.a
// 822 obf: e.dvk
export const Billboard = (arg0: {
    // 822 obf: e._bie
    field_7765: BillboardType | null;
    // 822 obf: e._bpd
    vertexA: Float32Array | number[];
    // 822 obf: e._bpf
    vertexB: unknown;
    // 822 obf: e._bph
    vertexC: Float32Array | number[];
    // 822 obf: e._bcx
    field_7696: number;
    // 822 obf: e._bim
    field_7766: number;
    // 822 obf: e._bcv
    field_7748: number;
    // 822 obf: e._bcy
    field_7767: unknown;
    // 822 obf: e._bcz
    field_7768: unknown;
    // 822 obf: e._jvb
    serializedModel: {
        billboardTypeId: number;
        field_7769: Float32Array;
        field_7748: number;
        field_7696: number;
        field_7767: unknown;
        field_7768: unknown;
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
    if (arg0.field_7765 !== undefined && arg0.vertexA !== undefined && arg0.vertexB !== undefined && arg0.vertexC !== undefined && arg0.field_7696 !== undefined && arg0.field_7766 !== undefined) {
        var1 = arg0.field_7765;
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
        var3 = arg0.field_7748;
        var4 = arg0.field_7696;
        var5 = arg0.field_7767;
        var6 = arg0.field_7768;
        var7 = arg0.field_7766;
        var8 = var4;
    } else if (arg0.serializedModel !== undefined) {
        var1 = BillboardManager.method_5836(arg0.serializedModel.billboardTypeId);
        var2 = arg0.serializedModel.field_7769;
        var3 = arg0.serializedModel.field_7748 === -1 ? undefined : arg0.serializedModel.field_7748;
        var4 = arg0.serializedModel.field_7696;
        var5 = arg0.serializedModel.field_7767;
        var6 = arg0.serializedModel.field_7768;
        var8 = var4;
    } else {
        throw new Error('1543 ');
    }

    const var14: Billboard = {
        // 822 obf: e.dvk._bhw
        method_5836() {
            return var1;
        },

        // 822 obf: e.dvk._bhy
        method_5837() {
            return var2;
        },

        // 822 obf: e.dvk._bhz
        method_5839() {
            return var3;
        },

        // 822 obf: e.dvk._bib
        method_5840() {
            return var5;
        },

        // 822 obf: e.dvk._bic
        method_5841() {
            return var6;
        },

        // 822 obf: e.dvk._bid
        method_5838(): number {
            return var7;
        },

        // 822 obf: e.dvk._wq
        getRGBA(): number {
            return var8;
        },

        // 822 obf: e.dvk._rv
        serialize() {
            return {
                billboardTypeId: var1!.method_5545(),
                field_7769: var2,
                field_7748: var3 ?? -1,
                field_7696: var4,
                field_7767: var5,
                field_7768: var6
            };
        }
    };
    return var14;
};
