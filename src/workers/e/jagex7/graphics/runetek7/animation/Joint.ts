import { mat4_ } from '../../../glMatrix/mat4';

// 780 obf: e.dek
export interface Joint {
    // 780 obf: e.dek._bhz
    method_5576: () => number;

    // 780 obf: e.dek._internal_fdd
    _internal_fdd: () => unknown;

    // 780 obf: e.dek._fdf
    method_5702: (arg0: unknown) => void;

    // 780 obf: e.dek._fdh
    getParent: () => Joint;

    // 780 obf: e.dek._fdi
    getChildren: () => unknown[];

    // 780 obf: e.dek._fdl
    addChild: (arg0: unknown) => void;

    // 780 obf: e.dek._fdm
    method_5703: () => Float32Array;

    // 780 obf: e.dek._fdn
    method_5683: () => Float32Array;
}

// 780 obf: e.dek.a
// 780 obf: e.dek
export const Joint = (arg0: {
    // 780 obf: e._bcq
    field_7386: number;
    // 780 obf: e._fdj
    field_7387: unknown;
    // 780 obf: e.parent
    parent: Joint;
}) => {
    let var1: number;

    let var2: unknown;

    let var3: unknown;

    let var4: Joint;

    let var5: unknown[];

    if (arg0.field_7386 !== undefined && arg0.field_7387 !== undefined) {
        var1 = arg0.field_7386;
        var2 = arg0.field_7387;
        var4 = arg0.parent;
    } else {
        throw new Error('1752 ');
    }

    const var6: Joint = {
        // 780 obf: e.dek._bhz
        method_5576(): number {
            return var1;
        },

        // 780 obf: e.dek._internal_fdd
        _internal_fdd() {
            return var2;
        },

        // 780 obf: e.dek._fdf
        method_5702(arg0: unknown): void {
            var3 = arg0;
        },

        // 780 obf: e.dek._fdh
        getParent() {
            return var4;
        },

        // 780 obf: e.dek._fdi
        getChildren() {
            return var5;
        },

        // 780 obf: e.dek._fdl
        addChild(arg0: unknown): void {
            if (var5 === undefined) {
                var5 = new Array<unknown>(0);
            }
            var5.push(arg0);
        },

        // 780 obf: e.dek._fdm
        method_5703() {
            let var1: Float32Array | number[];
            if (var4 !== undefined) {
                var1 = var4.method_5703();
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

        // 780 obf: e.dek._fdn
        method_5683() {
            let var1: Float32Array | number[];
            if (var4 !== undefined) {
                var1 = var4.method_5683();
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
