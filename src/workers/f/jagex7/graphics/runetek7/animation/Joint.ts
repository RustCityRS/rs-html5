import { mat4_ } from '../../../glMatrix/mat4';

// 858 obf: f.dek
export interface Joint {
    // 858 obf: f.dek._bhz
    method_4638: () => number;

    // 858 obf: f.dek._fdd
    method_4746: () => unknown;

    // 858 obf: f.dek._fdf
    method_4765: (arg0: unknown) => void;

    // 858 obf: f.dek._fdh
    getParent: () => Joint;

    // 858 obf: f.dek._fdi
    getChildren: () => unknown[];

    // 858 obf: f.dek._fdl
    addChild: (arg0: unknown) => void;

    // 858 obf: f.dek._fdm
    method_4766: () => Float32Array;

    // 858 obf: f.dek._fdn
    method_4745: () => Float32Array;
}

// 858 obf: f.dek.a
// 858 obf: f.dek
export const Joint = (arg0: {
    // 858 obf: f._bif
    field_6004: number;
    // 858 obf: f._fdj
    field_6005: unknown;
    // 858 obf: f.parent
    parent: Joint;
}) => {
    let var1: number;

    let var2: unknown;

    let var3: unknown;

    let var4: Joint;

    let var5: unknown[];

    if (arg0.field_6004 !== undefined && arg0.field_6005 !== undefined) {
        var1 = arg0.field_6004;
        var2 = arg0.field_6005;
        var4 = arg0.parent;
    } else {
        throw new Error('1752 ');
    }

    const var6: Joint = {
        // 858 obf: f.dek._bhz
        method_4638(): number {
            return var1;
        },

        // 858 obf: f.dek._fdd
        method_4746() {
            return var2;
        },

        // 858 obf: f.dek._fdf
        method_4765(arg0: unknown): void {
            var3 = arg0;
        },

        // 858 obf: f.dek._fdh
        getParent() {
            return var4;
        },

        // 858 obf: f.dek._fdi
        getChildren() {
            return var5;
        },

        // 858 obf: f.dek._fdl
        addChild(arg0: unknown): void {
            if (var5 === undefined) {
                var5 = new Array<unknown>(0);
            }
            var5.push(arg0);
        },

        // 858 obf: f.dek._fdm
        method_4766() {
            let var1: Float32Array | number[];
            if (var4 !== undefined) {
                var1 = var4.method_4766();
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

        // 858 obf: f.dek._fdn
        method_4745() {
            let var1: Float32Array | number[];
            if (var4 !== undefined) {
                var1 = var4.method_4745();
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
