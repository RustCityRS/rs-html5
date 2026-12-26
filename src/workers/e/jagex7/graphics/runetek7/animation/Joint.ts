import { mat4_ } from '../../../glMatrix/mat4';

// 783 obf: e.dek
export interface Joint {
    // 783 obf: e.dek._bhz
    method_5604: () => number;

    // 783 obf: e.dek._fdd
    method_5712: () => unknown;

    // 783 obf: e.dek._fdf
    method_5731: (arg0: unknown) => void;

    // 783 obf: e.dek._fdh
    getParent: () => Joint;

    // 783 obf: e.dek._fdi
    getChildren: () => unknown[];

    // 783 obf: e.dek._fdl
    addChild: (arg0: unknown) => void;

    // 783 obf: e.dek._fdm
    method_5732: () => Float32Array;

    // 783 obf: e.dek._fdn
    method_5711: () => Float32Array;
}

// 783 obf: e.dek.a
// 783 obf: e.dek
export const Joint = (arg0: {
    // 783 obf: e._bcf
    field_7416: number;
    // 783 obf: e._fdj
    field_7417: unknown;
    // 783 obf: e.parent
    parent: Joint;
}) => {
    let var1: number;

    let var2: unknown;

    let var3: unknown;

    let var4: Joint;

    let var5: unknown[];

    if (arg0.field_7416 !== undefined && arg0.field_7417 !== undefined) {
        var1 = arg0.field_7416;
        var2 = arg0.field_7417;
        var4 = arg0.parent;
    } else {
        throw new Error('1752 ');
    }

    const var6: Joint = {
        // 783 obf: e.dek._bhz
        method_5604(): number {
            return var1;
        },

        // 783 obf: e.dek._fdd
        method_5712() {
            return var2;
        },

        // 783 obf: e.dek._fdf
        method_5731(arg0: unknown): void {
            var3 = arg0;
        },

        // 783 obf: e.dek._fdh
        getParent() {
            return var4;
        },

        // 783 obf: e.dek._fdi
        getChildren() {
            return var5;
        },

        // 783 obf: e.dek._fdl
        addChild(arg0: unknown): void {
            if (var5 === undefined) {
                var5 = new Array<unknown>(0);
            }
            var5.push(arg0);
        },

        // 783 obf: e.dek._fdm
        method_5732() {
            let var1: Float32Array | number[];
            if (var4 !== undefined) {
                var1 = var4.method_5732();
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

        // 783 obf: e.dek._fdn
        method_5711() {
            let var1: Float32Array | number[];
            if (var4 !== undefined) {
                var1 = var4.method_5711();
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
