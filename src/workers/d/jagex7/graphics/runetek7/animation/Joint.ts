import { mat4_ } from '../../../glMatrix/mat4';

// 831 obf: d.dek
export interface Joint {
    // 831 obf: d.dek._bhz
    method_5814: () => number;

    // 831 obf: d.dek._fdd
    method_5922: () => unknown;

    // 831 obf: d.dek._fdf
    method_5941: (arg0: unknown) => void;

    // 831 obf: d.dek._fdh
    getParent: () => Joint;

    // 831 obf: d.dek._fdi
    getChildren: () => unknown[];

    // 831 obf: d.dek._fdl
    addChild: (arg0: unknown) => void;

    // 831 obf: d.dek._fdm
    method_5942: () => Float32Array;

    // 831 obf: d.dek._fdn
    method_5921: () => Float32Array;
}

// 831 obf: d.dek.a
// 831 obf: d.dek
export const Joint = (arg0: {
    // 831 obf: d._bdf
    field_7792: number;
    // 831 obf: d._fdj
    field_7793: unknown;
    // 831 obf: d.parent
    parent: Joint;
}) => {
    let var1: number;

    let var2: unknown;

    let var3: unknown;

    let var4: Joint;

    let var5: unknown[];

    if (arg0.field_7792 !== undefined && arg0.field_7793 !== undefined) {
        var1 = arg0.field_7792;
        var2 = arg0.field_7793;
        var4 = arg0.parent;
    } else {
        throw new Error('1752 ');
    }

    const var6: Joint = {
        // 831 obf: d.dek._bhz
        method_5814(): number {
            return var1;
        },

        // 831 obf: d.dek._fdd
        method_5922() {
            return var2;
        },

        // 831 obf: d.dek._fdf
        method_5941(arg0: unknown): void {
            var3 = arg0;
        },

        // 831 obf: d.dek._fdh
        getParent() {
            return var4;
        },

        // 831 obf: d.dek._fdi
        getChildren() {
            return var5;
        },

        // 831 obf: d.dek._fdl
        addChild(arg0: unknown): void {
            if (var5 === undefined) {
                var5 = new Array<unknown>(0);
            }
            var5.push(arg0);
        },

        // 831 obf: d.dek._fdm
        method_5942() {
            let var1: Float32Array | number[];
            if (var4 !== undefined) {
                var1 = var4.method_5942();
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

        // 831 obf: d.dek._fdn
        method_5921() {
            let var1: Float32Array | number[];
            if (var4 !== undefined) {
                var1 = var4.method_5921();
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
