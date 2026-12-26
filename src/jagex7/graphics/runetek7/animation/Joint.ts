import { mat4 } from '../../../glMatrix/mat4';

// 780 obf: bootstrap.bts
export interface Joint {
    // 780 obf: bootstrap.bts._bcj
    method_870: () => number;

    // 780 obf: bootstrap.bts._ofp
    method_1088: () => unknown;

    // 780 obf: bootstrap.bts._ofq
    method_1089: (arg0: unknown) => void;

    // 780 obf: bootstrap.bts._fqi
    method_1090: () => Joint;

    // 780 obf: bootstrap.bts._gri
    method_1091: () => unknown[];

    // 780 obf: bootstrap.bts._grs
    method_1092: (arg0: unknown) => void;

    // 780 obf: bootstrap.bts._ofr
    method_1093: () => Float32Array;

    // 780 obf: bootstrap.bts._ofs
    method_1094: () => Float32Array;
}

// 780 obf: bootstrap.bts.b
// 780 obf: bootstrap.bts
export const Joint = (arg0: {
    // 780 obf: bootstrap._bcq
    field_1046: number;
    // 780 obf: bootstrap._lih
    field_1153: unknown;
    // 780 obf: bootstrap.parent
    parent: Joint;
}) => {
    let var1: number;

    let var2: unknown;

    let var3: unknown;

    let var4: Joint;

    let var5: unknown[];

    if (arg0.field_1046 !== undefined && arg0.field_1153 !== undefined) {
        var1 = arg0.field_1046;
        var2 = arg0.field_1153;
        var4 = arg0.parent;
    } else {
        throw new Error('1279 ');
    }

    const var6: Joint = {
        // 780 obf: bootstrap.bts._bcj
        method_870(): number {
            return var1;
        },

        // 780 obf: bootstrap.bts._ofp
        method_1088() {
            return var2;
        },

        // 780 obf: bootstrap.bts._ofq
        method_1089(arg0: unknown): void {
            var3 = arg0;
        },

        // 780 obf: bootstrap.bts._fqi
        method_1090() {
            return var4;
        },

        // 780 obf: bootstrap.bts._gri
        method_1091() {
            return var5;
        },

        // 780 obf: bootstrap.bts._grs
        method_1092(arg0: unknown): void {
            if (var5 === undefined) {
                var5 = new Array<unknown>(0);
            }
            var5.push(arg0);
        },

        // 780 obf: bootstrap.bts._ofr
        method_1093() {
            let var1: Float32Array | number[];
            if (var4 !== undefined) {
                var1 = var4.method_1093();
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

        // 780 obf: bootstrap.bts._ofs
        method_1094() {
            let var1: Float32Array | number[];
            if (var4 !== undefined) {
                var1 = var4.method_1094();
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
