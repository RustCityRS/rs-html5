import { mat4_ } from '../../../glMatrix/mat4';

// 855 obf: f.dek
export interface Joint {
    // 855 obf: f.dek._bhz
    method_5836: () => number;

    // 855 obf: f.dek._fdd
    method_5939: () => unknown;

    // 855 obf: f.dek._internal_fdf
    _internal_fdf: (arg0: unknown) => void;

    // 855 obf: f.dek._fdh
    getParent: () => Joint;

    // 855 obf: f.dek._internal_fdi
    getChildren: () => unknown[];

    // 855 obf: f.dek._internal_fdl
    addChild: (arg0: unknown) => void;

    // 855 obf: f.dek._internal_fdm
    _internal_fdm: () => Float32Array;

    // 855 obf: f.dek._fdn
    method_5938: () => Float32Array;
}

// 855 obf: f.dek.a
// 855 obf: f.dek
export const Joint = (arg0: {
    // 855 obf: f._bck
    field_7721: number;
    // 855 obf: f._internal_fdj
    _internal_fdj: unknown;
    // 855 obf: f.parent
    parent: Joint;
}) => {
    let var1: number;

    let var2: unknown;

    let var3: unknown;

    let var4: Joint;

    let var5: unknown[];

    if (arg0.field_7721 !== undefined && arg0._internal_fdj !== undefined) {
        var1 = arg0.field_7721;
        var2 = arg0._internal_fdj;
        var4 = arg0.parent;
    } else {
        throw new Error('1752 ');
    }

    const var6: Joint = {
        // 855 obf: f.dek._bhz
        method_5836(): number {
            return var1;
        },

        // 855 obf: f.dek._fdd
        method_5939() {
            return var2;
        },

        // 855 obf: f.dek._internal_fdf
        _internal_fdf(arg0: unknown): void {
            var3 = arg0;
        },

        // 855 obf: f.dek._fdh
        getParent() {
            return var4;
        },

        // 855 obf: f.dek._internal_fdi
        getChildren() {
            return var5;
        },

        // 855 obf: f.dek._internal_fdl
        addChild(arg0: unknown): void {
            if (var5 === undefined) {
                var5 = new Array<unknown>(0);
            }
            var5.push(arg0);
        },

        // 855 obf: f.dek._internal_fdm
        _internal_fdm() {
            let var1: Float32Array | number[];
            if (var4 !== undefined) {
                var1 = var4._internal_fdm();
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

        // 855 obf: f.dek._fdn
        method_5938() {
            let var1: Float32Array | number[];
            if (var4 !== undefined) {
                var1 = var4.method_5938();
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
