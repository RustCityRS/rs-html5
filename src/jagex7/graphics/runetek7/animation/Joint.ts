import { mat4 } from '../../../glMatrix/mat4';

// 783 obf: bootstrap.cg
export interface Joint {
    // 783 obf: bootstrap.cg._bbv
    method_1092: () => number;

    // 783 obf: bootstrap.cg._oet
    method_1456: () => unknown;

    // 783 obf: bootstrap.cg._oeu
    method_1457: (arg0: unknown) => void;

    // 783 obf: bootstrap.cg._fqf
    method_1458: () => Joint;

    // 783 obf: bootstrap.cg._gqx
    method_1435: () => unknown[];

    // 783 obf: bootstrap.cg._gri
    method_1444: (arg0: unknown) => void;

    // 783 obf: bootstrap.cg._oev
    method_1459: () => Float32Array;

    // 783 obf: bootstrap.cg._oew
    method_1460: () => Float32Array;
}

// 783 obf: bootstrap.cg.b
// 783 obf: bootstrap.cg
export const Joint = (arg0: {
    // 783 obf: bootstrap._bcf
    field_1268: number;
    // 783 obf: bootstrap._lhz
    field_1464: unknown;
    // 783 obf: bootstrap.parent
    parent: Joint;
}) => {
    let var1: number;

    let var2: unknown;

    let var3: unknown;

    let var4: Joint;

    let var5: unknown[];

    if (arg0.field_1268 !== undefined && arg0.field_1464 !== undefined) {
        var1 = arg0.field_1268;
        var2 = arg0.field_1464;
        var4 = arg0.parent;
    } else {
        throw new Error('1563 ');
    }

    const var6: Joint = {
        // 783 obf: bootstrap.cg._bbv
        method_1092(): number {
            return var1;
        },

        // 783 obf: bootstrap.cg._oet
        method_1456() {
            return var2;
        },

        // 783 obf: bootstrap.cg._oeu
        method_1457(arg0: unknown): void {
            var3 = arg0;
        },

        // 783 obf: bootstrap.cg._fqf
        method_1458() {
            return var4;
        },

        // 783 obf: bootstrap.cg._gqx
        method_1435() {
            return var5;
        },

        // 783 obf: bootstrap.cg._gri
        method_1444(arg0: unknown): void {
            if (var5 === undefined) {
                var5 = new Array<unknown>(0);
            }
            var5.push(arg0);
        },

        // 783 obf: bootstrap.cg._oev
        method_1459() {
            let var1: Float32Array | number[];
            if (var4 !== undefined) {
                var1 = var4.method_1459();
            } else {
                var1 = mat4.method_590();
            }
            const var2_2 = mat4.create();
            if (var3 === undefined) {
                (
                    mat4.method_598 as ((
                        arg0: Float32Array<ArrayBufferLike> | number[],
                        arg1: typeof var2,
                        arg2: typeof var2_2
                    ) => number[] | Float32Array<ArrayBufferLike>) &
                        typeof mat4.method_598
                )(var1, var2, var2_2);
            } else {
                (
                    mat4.method_598 as ((
                        arg0: Float32Array<ArrayBufferLike> | number[],
                        arg1: typeof var3,
                        arg2: typeof var2_2
                    ) => number[] | Float32Array<ArrayBufferLike>) &
                        typeof mat4.method_598
                )(var1, var3, var2_2);
            }
            return var2_2;
        },

        // 783 obf: bootstrap.cg._oew
        method_1460() {
            let var1: Float32Array | number[];
            if (var4 !== undefined) {
                var1 = var4.method_1460();
            } else {
                var1 = mat4.method_590();
            }
            const var2_2 = mat4.create();
            (
                mat4.method_598 as ((
                    arg0: Float32Array<ArrayBufferLike> | number[],
                    arg1: typeof var2,
                    arg2: typeof var2_2
                ) => number[] | Float32Array<ArrayBufferLike>) &
                    typeof mat4.method_598
            )(var1, var2, var2_2);
            return var2_2;
        }
    };
    return var6;
};
