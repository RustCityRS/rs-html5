import { mat4_ } from '../../../glMatrix/mat4';

// 789 obf: e.dek
export interface Joint {
    // 789 obf: e.dek._bhz
    method_5688: () => number;

    // 789 obf: e.dek._internal_fdd
    _internal_fdd: () => unknown;

    // 789 obf: e.dek._internal_fdf
    _internal_fdf: (arg0: unknown) => void;

    // 789 obf: e.dek._fdh
    getParent: () => Joint;

    // 789 obf: e.dek._internal_fdi
    getChildren: () => unknown[];

    // 789 obf: e.dek._internal_fdl
    addChild: (arg0: unknown) => void;

    // 789 obf: e.dek._fdm
    method_5813: () => Float32Array;

    // 789 obf: e.dek._internal_fdn
    _internal_fdn: () => Float32Array;
}

// 789 obf: e.dek.a
// 789 obf: e.dek
export const Joint = (arg0: {
    // 789 obf: e._bbz
    field_7524: number;
    // 789 obf: e._fdj
    field_7525: unknown;
    // 789 obf: e.parent
    parent: Joint;
}) => {
    let var1: number;

    let var2: unknown;

    let var3: unknown;

    let var4: Joint;

    let var5: unknown[];

    if (arg0.field_7524 !== undefined && arg0.field_7525 !== undefined) {
        var1 = arg0.field_7524;
        var2 = arg0.field_7525;
        var4 = arg0.parent;
    } else {
        throw new Error('1752 ');
    }

    const var6: Joint = {
        // 789 obf: e.dek._bhz
        method_5688(): number {
            return var1;
        },

        // 789 obf: e.dek._internal_fdd
        _internal_fdd() {
            return var2;
        },

        // 789 obf: e.dek._internal_fdf
        _internal_fdf(arg0: unknown): void {
            var3 = arg0;
        },

        // 789 obf: e.dek._fdh
        getParent() {
            return var4;
        },

        // 789 obf: e.dek._internal_fdi
        getChildren() {
            return var5;
        },

        // 789 obf: e.dek._internal_fdl
        addChild(arg0: unknown): void {
            if (var5 === undefined) {
                var5 = new Array<unknown>(0);
            }
            var5.push(arg0);
        },

        // 789 obf: e.dek._fdm
        method_5813() {
            let var1: Float32Array | number[];
            if (var4 !== undefined) {
                var1 = var4.method_5813();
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

        // 789 obf: e.dek._internal_fdn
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
