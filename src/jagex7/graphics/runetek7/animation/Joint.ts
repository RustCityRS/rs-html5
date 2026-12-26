import { mat4 } from '../../../glMatrix/mat4';

// 855 obf: bootstrap.ox
export interface Joint {
    // 855 obf: bootstrap.ox._bcc
    method_735: () => number;

    // 855 obf: bootstrap.ox._paq
    method_1018: () => unknown;

    // 855 obf: bootstrap.ox._pas
    method_1019: (arg0: unknown) => void;

    // 855 obf: bootstrap.ox._fug
    method_1020: () => Joint;

    // 855 obf: bootstrap.ox._gxz
    method_1021: () => unknown[];

    // 855 obf: bootstrap.ox._gyl
    method_1022: (arg0: unknown) => void;

    // 855 obf: bootstrap.ox._pat
    method_1023: () => Float32Array;

    // 855 obf: bootstrap.ox._pau
    method_1024: () => Float32Array;
}

// 855 obf: bootstrap.ox.a
// 855 obf: bootstrap.ox
export const Joint = (arg0: {
    // 855 obf: bootstrap._bck
    field_864: number;
    // 855 obf: bootstrap._lwb
    field_1056: unknown;
    // 855 obf: bootstrap.parent
    parent: Joint;
}) => {
    let var1: number;

    let var2: unknown;

    let var3: unknown;

    let var4: Joint;

    let var5: unknown[];

    if (arg0.field_864 !== undefined && arg0.field_1056 !== undefined) {
        var1 = arg0.field_864;
        var2 = arg0.field_1056;
        var4 = arg0.parent;
    } else {
        throw new Error('1472 ');
    }

    const var6: Joint = {
        // 855 obf: bootstrap.ox._bcc
        method_735(): number {
            return var1;
        },

        // 855 obf: bootstrap.ox._paq
        method_1018() {
            return var2;
        },

        // 855 obf: bootstrap.ox._pas
        method_1019(arg0: unknown): void {
            var3 = arg0;
        },

        // 855 obf: bootstrap.ox._fug
        method_1020() {
            return var4;
        },

        // 855 obf: bootstrap.ox._gxz
        method_1021() {
            return var5;
        },

        // 855 obf: bootstrap.ox._gyl
        method_1022(arg0: unknown): void {
            if (var5 === undefined) {
                var5 = new Array<unknown>(0);
            }
            var5.push(arg0);
        },

        // 855 obf: bootstrap.ox._pat
        method_1023() {
            let var1: Float32Array | number[];
            if (var4 !== undefined) {
                var1 = var4.method_1023();
            } else {
                var1 = mat4.method_316();
            }
            const var2_2 = mat4.create();
            if (var3 === undefined) {
                (
                    mat4.method_326 as ((
                        arg0: Float32Array<ArrayBufferLike> | number[],
                        arg1: typeof var2,
                        arg2: typeof var2_2
                    ) => number[] | Float32Array<ArrayBufferLike>) &
                        typeof mat4.method_326
                )(var1, var2, var2_2);
            } else {
                (
                    mat4.method_326 as ((
                        arg0: Float32Array<ArrayBufferLike> | number[],
                        arg1: typeof var3,
                        arg2: typeof var2_2
                    ) => number[] | Float32Array<ArrayBufferLike>) &
                        typeof mat4.method_326
                )(var1, var3, var2_2);
            }
            return var2_2;
        },

        // 855 obf: bootstrap.ox._pau
        method_1024() {
            let var1: Float32Array | number[];
            if (var4 !== undefined) {
                var1 = var4.method_1024();
            } else {
                var1 = mat4.method_316();
            }
            const var2_2 = mat4.create();
            (
                mat4.method_326 as ((
                    arg0: Float32Array<ArrayBufferLike> | number[],
                    arg1: typeof var2,
                    arg2: typeof var2_2
                ) => number[] | Float32Array<ArrayBufferLike>) &
                    typeof mat4.method_326
            )(var1, var2, var2_2);
            return var2_2;
        }
    };
    return var6;
};
