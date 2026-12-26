import type { BillboardType } from './BillboardType';
import { vec3 } from '../../../../glMatrix/vec3';
import { BillboardManager } from './BillboardManager';

// 855 obf: f.dvk
export interface Billboard {
    // 855 obf: f.dvk._bhw
    method_5833: () => { method_5540: () => unknown } | null;

    // 855 obf: f.dvk._bhy
    method_5834: () => Float32Array | null;

    // 855 obf: f.dvk._bhz
    method_5836: () => number | undefined;

    // 855 obf: f.dvk._bib
    method_5837: () => unknown;

    // 855 obf: f.dvk._bic
    method_5838: () => unknown;

    // 855 obf: f.dvk._bid
    method_5835: () => number;

    // 855 obf: f.dvk._wq
    getRGBA: () => number;

    // 855 obf: f.dvk._rv
    serialize: () => {
        billboardTypeId: unknown;
        field_7741: Float32Array<ArrayBufferLike> | null;
        field_7721: number;
        field_7669: number;
        field_7739: unknown;
        field_7740: unknown;
    };
}

// 855 obf: f.dvk.a
// 855 obf: f.dvk
export const Billboard = (arg0: {
    // 855 obf: f._bie
    field_7737: BillboardType | null;
    // 855 obf: f._bpd
    vertexA: Float32Array | number[];
    // 855 obf: f._bpg
    vertexB: unknown;
    // 855 obf: f._bph
    vertexC: Float32Array | number[];
    // 855 obf: f._bcl
    field_7669: number;
    // 855 obf: f._bim
    field_7738: number;
    // 855 obf: f._bck
    field_7721: number;
    // 855 obf: f._bcm
    field_7739: unknown;
    // 855 obf: f._bcn
    field_7740: unknown;
    // 855 obf: f._jys
    serializedModel: {
        billboardTypeId: number;
        field_7741: Float32Array;
        field_7721: number;
        field_7669: number;
        field_7739: unknown;
        field_7740: unknown;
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
    if (arg0.field_7737 !== undefined && arg0.vertexA !== undefined && arg0.vertexB !== undefined && arg0.vertexC !== undefined && arg0.field_7669 !== undefined && arg0.field_7738 !== undefined) {
        var1 = arg0.field_7737;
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
        var3 = arg0.field_7721;
        var4 = arg0.field_7669;
        var5 = arg0.field_7739;
        var6 = arg0.field_7740;
        var7 = arg0.field_7738;
        var8 = var4;
    } else if (arg0.serializedModel !== undefined) {
        var1 = BillboardManager.method_5833(arg0.serializedModel.billboardTypeId);
        var2 = arg0.serializedModel.field_7741;
        var3 = arg0.serializedModel.field_7721 === -1 ? undefined : arg0.serializedModel.field_7721;
        var4 = arg0.serializedModel.field_7669;
        var5 = arg0.serializedModel.field_7739;
        var6 = arg0.serializedModel.field_7740;
        var8 = var4;
    } else {
        throw new Error('1543 ');
    }

    const var14: Billboard = {
        // 855 obf: f.dvk._bhw
        method_5833() {
            return var1;
        },

        // 855 obf: f.dvk._bhy
        method_5834() {
            return var2;
        },

        // 855 obf: f.dvk._bhz
        method_5836() {
            return var3;
        },

        // 855 obf: f.dvk._bib
        method_5837() {
            return var5;
        },

        // 855 obf: f.dvk._bic
        method_5838() {
            return var6;
        },

        // 855 obf: f.dvk._bid
        method_5835(): number {
            return var7;
        },

        // 855 obf: f.dvk._wq
        getRGBA(): number {
            return var8;
        },

        // 855 obf: f.dvk._rv
        serialize() {
            return {
                billboardTypeId: var1!.method_5540(),
                field_7741: var2,
                field_7721: var3 ?? -1,
                field_7669: var4,
                field_7739: var5,
                field_7740: var6
            };
        }
    };
    return var14;
};
