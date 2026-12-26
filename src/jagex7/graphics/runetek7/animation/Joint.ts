import { mat4 } from '../../../glMatrix/mat4';

// 858 obf: bootstrap.bmc
export interface Joint {
    // 858 obf: bootstrap.bmc._bci
    method_236: () => number;

    // 858 obf: bootstrap.bmc._ozo
    method_237: () => unknown;

    // 858 obf: bootstrap.bmc._ozp
    method_238: (arg0: unknown) => void;

    // 858 obf: bootstrap.bmc._ftt
    getParent: () => Joint;

    // 858 obf: bootstrap.bmc._gwu
    getChildren: () => unknown[];

    // 858 obf: bootstrap.bmc._gxh
    addChild: (arg0: unknown) => void;

    // 858 obf: bootstrap.bmc._ozr
    method_239: () => Float32Array;

    // 858 obf: bootstrap.bmc._ozt
    method_240: () => Float32Array;
}

// 858 obf: bootstrap.bmc.a
// 858 obf: bootstrap.bmc
export const Joint = (arg0: {
    // 858 obf: bootstrap._bcq
    field_370: number;
    // 858 obf: bootstrap._lvu
    field_371: unknown;
    // 858 obf: bootstrap.parent
    parent: Joint;
}) => {
    let var1: number;

    let var2: unknown;

    let var3: unknown;

    let var4: Joint;

    let var5: unknown[];

    if (arg0.field_370 !== undefined && arg0.field_371 !== undefined) {
        var1 = arg0.field_370;
        var2 = arg0.field_371;
        var4 = arg0.parent;
    } else {
        throw new Error('1545 ');
    }

    const var6: Joint = {
        // 858 obf: bootstrap.bmc._bci
        method_236(): number {
            return var1;
        },

        // 858 obf: bootstrap.bmc._ozo
        method_237() {
            return var2;
        },

        // 858 obf: bootstrap.bmc._ozp
        method_238(arg0: unknown): void {
            var3 = arg0;
        },

        // 858 obf: bootstrap.bmc._ftt
        getParent() {
            return var4;
        },

        // 858 obf: bootstrap.bmc._gwu
        getChildren() {
            return var5;
        },

        // 858 obf: bootstrap.bmc._gxh
        addChild(arg0: unknown): void {
            if (var5 === undefined) {
                var5 = new Array<unknown>(0);
            }
            var5.push(arg0);
        },

        // 858 obf: bootstrap.bmc._ozr
        method_239() {
            let var1: Float32Array | number[];
            if (var4 !== undefined) {
                var1 = var4.method_239();
            } else {
                var1 = mat4.identity();
            }
            const var2_2 = mat4.create();
            if (var3 === undefined) {
                (
                    mat4.multiply as ((
                        arg0: Float32Array<ArrayBufferLike> | number[],
                        arg1: typeof var2,
                        arg2: typeof var2_2
                    ) => number[] | Float32Array<ArrayBufferLike>) &
                        typeof mat4.multiply
                )(var1, var2, var2_2);
            } else {
                (
                    mat4.multiply as ((
                        arg0: Float32Array<ArrayBufferLike> | number[],
                        arg1: typeof var3,
                        arg2: typeof var2_2
                    ) => number[] | Float32Array<ArrayBufferLike>) &
                        typeof mat4.multiply
                )(var1, var3, var2_2);
            }
            return var2_2;
        },

        // 858 obf: bootstrap.bmc._ozt
        method_240() {
            let var1: Float32Array | number[];
            if (var4 !== undefined) {
                var1 = var4.method_240();
            } else {
                var1 = mat4.identity();
            }
            const var2_2 = mat4.create();
            (
                mat4.multiply as ((
                    arg0: Float32Array<ArrayBufferLike> | number[],
                    arg1: typeof var2,
                    arg2: typeof var2_2
                ) => number[] | Float32Array<ArrayBufferLike>) &
                    typeof mat4.multiply
            )(var1, var2, var2_2);
            return var2_2;
        }
    };
    return var6;
};
