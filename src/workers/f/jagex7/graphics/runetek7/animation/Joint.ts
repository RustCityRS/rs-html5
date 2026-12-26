import { mat4_ } from '../../../glMatrix/mat4';

// 854 obf: f.dek
export interface Joint {
    // 854 obf: f.dek._bhz
    method_5829: () => number;

    // 854 obf: f.dek._fdd
    method_5932: () => unknown;

    // 854 obf: f.dek._fdf
    method_5948: (arg0: unknown) => void;

    // 854 obf: f.dek._internal_fdh
    getParent: () => Joint;

    // 854 obf: f.dek._internal_fdi
    getChildren: () => unknown[];

    // 854 obf: f.dek._fdl
    addChild: (arg0: unknown) => void;

    // 854 obf: f.dek._fdm
    method_5949: () => Float32Array;

    // 854 obf: f.dek._internal_fdn
    _internal_fdn: () => Float32Array;
}

// 854 obf: f.dek.a
// 854 obf: f.dek
export const Joint = (arg0: {
    // 854 obf: f._bco
    field_7728: number;
    // 854 obf: f._fdj
    field_7729: unknown;
    // 854 obf: f.parent
    parent: Joint;
}) => {
    let var1: number;

    let var2: unknown;

    let var3: unknown;

    let var4: Joint;

    let var5: unknown[];

    if (arg0.field_7728 !== undefined && arg0.field_7729 !== undefined) {
        var1 = arg0.field_7728;
        var2 = arg0.field_7729;
        var4 = arg0.parent;
    } else {
        throw new Error('1752 ');
    }

    const var6: Joint = {
        // 854 obf: f.dek._bhz
        method_5829(): number {
            return var1;
        },

        // 854 obf: f.dek._fdd
        method_5932() {
            return var2;
        },

        // 854 obf: f.dek._fdf
        method_5948(arg0: unknown): void {
            var3 = arg0;
        },

        // 854 obf: f.dek._internal_fdh
        getParent() {
            return var4;
        },

        // 854 obf: f.dek._internal_fdi
        getChildren() {
            return var5;
        },

        // 854 obf: f.dek._fdl
        addChild(arg0: unknown): void {
            if (var5 === undefined) {
                var5 = new Array<unknown>(0);
            }
            var5.push(arg0);
        },

        // 854 obf: f.dek._fdm
        method_5949() {
            let var1: Float32Array | number[];
            if (var4 !== undefined) {
                var1 = var4.method_5949();
            } else {
                var1 = mat4_.identity();
            }
            const var2_2 = mat4_.create();
            if (var3 === undefined) {
                (
                    mat4_.multiply as ((
                        arg0: Float32Array<ArrayBufferLike> | number[],
                        arg1: typeof var2,
                        arg2: typeof var2_2
                    ) => number[] | Float32Array<ArrayBufferLike>) &
                        typeof mat4_.multiply
                )(var1, var2, var2_2);
            } else {
                (
                    mat4_.multiply as ((
                        arg0: Float32Array<ArrayBufferLike> | number[],
                        arg1: typeof var3,
                        arg2: typeof var2_2
                    ) => number[] | Float32Array<ArrayBufferLike>) &
                        typeof mat4_.multiply
                )(var1, var3, var2_2);
            }
            return var2_2;
        },

        // 854 obf: f.dek._internal_fdn
        _internal_fdn() {
            let var1: Float32Array | number[];
            if (var4 !== undefined) {
                var1 = var4._internal_fdn();
            } else {
                var1 = mat4_.identity();
            }
            const var2_2 = mat4_.create();
            (
                mat4_.multiply as ((
                    arg0: Float32Array<ArrayBufferLike> | number[],
                    arg1: typeof var2,
                    arg2: typeof var2_2
                ) => number[] | Float32Array<ArrayBufferLike>) &
                    typeof mat4_.multiply
            )(var1, var2, var2_2);
            return var2_2;
        }
    };
    return var6;
};
