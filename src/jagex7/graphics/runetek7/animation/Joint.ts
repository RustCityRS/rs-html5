import { mat4 } from '../../../glMatrix/mat4';

// 854 obf: bootstrap.bvt
export interface Joint {
    // 854 obf: bootstrap.bvt._bcg
    method_727: () => number;

    // 854 obf: bootstrap.bvt._ozs
    method_780: () => unknown;

    // 854 obf: bootstrap.bvt._ozt
    method_852: (arg0: unknown) => void;

    // 854 obf: bootstrap.bvt._fug
    method_778: () => Joint;

    // 854 obf: bootstrap.bvt._gxx
    method_853: () => unknown[];

    // 854 obf: bootstrap.bvt._gyg
    method_854: (arg0: unknown) => void;

    // 854 obf: bootstrap.bvt._ozu
    method_855: () => Float32Array;

    // 854 obf: bootstrap.bvt._ozv
    method_779: () => Float32Array;
}

// 854 obf: bootstrap.bvt.a
// 854 obf: bootstrap.bvt
export const Joint = (arg0: {
    // 854 obf: bootstrap._bco
    field_879: number;
    // 854 obf: bootstrap._lwd
    field_880: unknown;
    // 854 obf: bootstrap.parent
    parent: Joint;
}) => {
    let var1: number;

    let var2: unknown;

    let var3: unknown;

    let var4: Joint;

    let var5: unknown[];

    if (arg0.field_879 !== undefined && arg0.field_880 !== undefined) {
        var1 = arg0.field_879;
        var2 = arg0.field_880;
        var4 = arg0.parent;
    } else {
        throw new Error('1681 ');
    }

    const var6: Joint = {
        // 854 obf: bootstrap.bvt._bcg
        method_727(): number {
            return var1;
        },

        // 854 obf: bootstrap.bvt._ozs
        method_780() {
            return var2;
        },

        // 854 obf: bootstrap.bvt._ozt
        method_852(arg0: unknown): void {
            var3 = arg0;
        },

        // 854 obf: bootstrap.bvt._fug
        method_778() {
            return var4;
        },

        // 854 obf: bootstrap.bvt._gxx
        method_853() {
            return var5;
        },

        // 854 obf: bootstrap.bvt._gyg
        method_854(arg0: unknown): void {
            if (var5 === undefined) {
                var5 = new Array<unknown>(0);
            }
            var5.push(arg0);
        },

        // 854 obf: bootstrap.bvt._ozu
        method_855() {
            let var1: Float32Array | number[];
            if (var4 !== undefined) {
                var1 = var4.method_855();
            } else {
                var1 = mat4.method_22();
            }
            const var2_2 = mat4.create();
            if (var3 === undefined) {
                (
                    mat4.method_24 as ((
                        arg0: Float32Array<ArrayBufferLike> | number[],
                        arg1: typeof var2,
                        arg2: typeof var2_2
                    ) => number[] | Float32Array<ArrayBufferLike>) &
                        typeof mat4.method_24
                )(var1, var2, var2_2);
            } else {
                (
                    mat4.method_24 as ((
                        arg0: Float32Array<ArrayBufferLike> | number[],
                        arg1: typeof var3,
                        arg2: typeof var2_2
                    ) => number[] | Float32Array<ArrayBufferLike>) &
                        typeof mat4.method_24
                )(var1, var3, var2_2);
            }
            return var2_2;
        },

        // 854 obf: bootstrap.bvt._ozv
        method_779() {
            let var1: Float32Array | number[];
            if (var4 !== undefined) {
                var1 = var4.method_779();
            } else {
                var1 = mat4.method_22();
            }
            const var2_2 = mat4.create();
            (
                mat4.method_24 as ((
                    arg0: Float32Array<ArrayBufferLike> | number[],
                    arg1: typeof var2,
                    arg2: typeof var2_2
                ) => number[] | Float32Array<ArrayBufferLike>) &
                    typeof mat4.method_24
            )(var1, var2, var2_2);
            return var2_2;
        }
    };
    return var6;
};
