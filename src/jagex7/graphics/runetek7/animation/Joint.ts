import { mat4 } from '../../../glMatrix/mat4';

// 822 obf: bootstrap.ps
export interface Joint {
    // 822 obf: bootstrap.ps._bcm
    method_592: () => number;

    // 822 obf: bootstrap.ps._oss
    method_1147: () => unknown;

    // 822 obf: bootstrap.ps._ost
    method_1235: (arg0: unknown) => void;

    // 822 obf: bootstrap.ps._fvy
    method_1145: () => Joint;

    // 822 obf: bootstrap.ps._gxr
    method_1236: () => unknown[];

    // 822 obf: bootstrap.ps._gyc
    method_1237: (arg0: unknown) => void;

    // 822 obf: bootstrap.ps._osu
    method_1238: () => Float32Array;

    // 822 obf: bootstrap.ps._osw
    method_1146: () => Float32Array;
}

// 822 obf: bootstrap.ps.a
// 822 obf: bootstrap.ps
export const Joint = (arg0: {
    // 822 obf: bootstrap._bcv
    field_826: number;
    // 822 obf: bootstrap._lqx
    field_1268: unknown;
    // 822 obf: bootstrap.parent
    parent: Joint;
}) => {
    let var1: number;

    let var2: unknown;

    let var3: unknown;

    let var4: Joint;

    let var5: unknown[];

    if (arg0.field_826 !== undefined && arg0.field_1268 !== undefined) {
        var1 = arg0.field_826;
        var2 = arg0.field_1268;
        var4 = arg0.parent;
    } else {
        throw new Error('1413 ');
    }

    const var6: Joint = {
        // 822 obf: bootstrap.ps._bcm
        method_592(): number {
            return var1;
        },

        // 822 obf: bootstrap.ps._oss
        method_1147() {
            return var2;
        },

        // 822 obf: bootstrap.ps._ost
        method_1235(arg0: unknown): void {
            var3 = arg0;
        },

        // 822 obf: bootstrap.ps._fvy
        method_1145() {
            return var4;
        },

        // 822 obf: bootstrap.ps._gxr
        method_1236() {
            return var5;
        },

        // 822 obf: bootstrap.ps._gyc
        method_1237(arg0: unknown): void {
            if (var5 === undefined) {
                var5 = new Array<unknown>(0);
            }
            var5.push(arg0);
        },

        // 822 obf: bootstrap.ps._osu
        method_1238() {
            let var1: Float32Array | number[];
            if (var4 !== undefined) {
                var1 = var4.method_1238();
            } else {
                var1 = mat4.method_225();
            }
            const var2_2 = mat4.create();
            if (var3 === undefined) {
                (
                    mat4.method_227 as ((
                        arg0: Float32Array<ArrayBufferLike> | number[],
                        arg1: typeof var2,
                        arg2: typeof var2_2
                    ) => number[] | Float32Array<ArrayBufferLike>) &
                        typeof mat4.method_227
                )(var1, var2, var2_2);
            } else {
                (
                    mat4.method_227 as ((
                        arg0: Float32Array<ArrayBufferLike> | number[],
                        arg1: typeof var3,
                        arg2: typeof var2_2
                    ) => number[] | Float32Array<ArrayBufferLike>) &
                        typeof mat4.method_227
                )(var1, var3, var2_2);
            }
            return var2_2;
        },

        // 822 obf: bootstrap.ps._osw
        method_1146() {
            let var1: Float32Array | number[];
            if (var4 !== undefined) {
                var1 = var4.method_1146();
            } else {
                var1 = mat4.method_225();
            }
            const var2_2 = mat4.create();
            (
                mat4.method_227 as ((
                    arg0: Float32Array<ArrayBufferLike> | number[],
                    arg1: typeof var2,
                    arg2: typeof var2_2
                ) => number[] | Float32Array<ArrayBufferLike>) &
                    typeof mat4.method_227
            )(var1, var2, var2_2);
            return var2_2;
        }
    };
    return var6;
};
