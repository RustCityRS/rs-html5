import { mat4 } from '../../../glMatrix/mat4';

// 831 obf: bootstrap.ga
export interface Joint {
    // 831 obf: bootstrap.ga._bcv
    method_315: () => number;

    // 831 obf: bootstrap.ga._ozy
    method_647: () => unknown;

    // 831 obf: bootstrap.ga._paa
    method_1057: (arg0: unknown) => void;

    // 831 obf: bootstrap.ga._fww
    method_645: () => Joint;

    // 831 obf: bootstrap.ga._gzr
    method_1058: () => unknown[];

    // 831 obf: bootstrap.ga._had
    method_1059: (arg0: unknown) => void;

    // 831 obf: bootstrap.ga._pab
    method_1060: () => Float32Array;

    // 831 obf: bootstrap.ga._paf
    method_646: () => Float32Array;
}

// 831 obf: bootstrap.ga.a
// 831 obf: bootstrap.ga
export const Joint = (arg0: {
    // 831 obf: bootstrap._bdf
    field_1360: number;
    // 831 obf: bootstrap._lxc
    field_1518: unknown;
    // 831 obf: bootstrap.parent
    parent: Joint;
}) => {
    let var1: number;

    let var2: unknown;

    let var3: unknown;

    let var4: Joint;

    let var5: unknown[];

    if (arg0.field_1360 !== undefined && arg0.field_1518 !== undefined) {
        var1 = arg0.field_1360;
        var2 = arg0.field_1518;
        var4 = arg0.parent;
    } else {
        throw new Error('676 ');
    }

    const var6: Joint = {
        // 831 obf: bootstrap.ga._bcv
        method_315(): number {
            return var1;
        },

        // 831 obf: bootstrap.ga._ozy
        method_647() {
            return var2;
        },

        // 831 obf: bootstrap.ga._paa
        method_1057(arg0: unknown): void {
            var3 = arg0;
        },

        // 831 obf: bootstrap.ga._fww
        method_645() {
            return var4;
        },

        // 831 obf: bootstrap.ga._gzr
        method_1058() {
            return var5;
        },

        // 831 obf: bootstrap.ga._had
        method_1059(arg0: unknown): void {
            if (var5 === undefined) {
                var5 = new Array<unknown>(0);
            }
            var5.push(arg0);
        },

        // 831 obf: bootstrap.ga._pab
        method_1060() {
            let var1: Float32Array | number[];
            if (var4 !== undefined) {
                var1 = var4.method_1060();
            } else {
                var1 = mat4.method_168();
            }
            const var2_2 = mat4.create();
            if (var3 === undefined) {
                (
                    mat4.method_185 as ((
                        arg0: Float32Array<ArrayBufferLike> | number[],
                        arg1: typeof var2,
                        arg2: typeof var2_2
                    ) => number[] | Float32Array<ArrayBufferLike>) &
                        typeof mat4.method_185
                )(var1, var2, var2_2);
            } else {
                (
                    mat4.method_185 as ((
                        arg0: Float32Array<ArrayBufferLike> | number[],
                        arg1: typeof var3,
                        arg2: typeof var2_2
                    ) => number[] | Float32Array<ArrayBufferLike>) &
                        typeof mat4.method_185
                )(var1, var3, var2_2);
            }
            return var2_2;
        },

        // 831 obf: bootstrap.ga._paf
        method_646() {
            let var1: Float32Array | number[];
            if (var4 !== undefined) {
                var1 = var4.method_646();
            } else {
                var1 = mat4.method_168();
            }
            const var2_2 = mat4.create();
            (
                mat4.method_185 as ((
                    arg0: Float32Array<ArrayBufferLike> | number[],
                    arg1: typeof var2,
                    arg2: typeof var2_2
                ) => number[] | Float32Array<ArrayBufferLike>) &
                    typeof mat4.method_185
            )(var1, var2, var2_2);
            return var2_2;
        }
    };
    return var6;
};
