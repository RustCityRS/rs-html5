import { vec2 } from '../../glMatrix/vec2';

// 831 obf: bootstrap.ei
export interface Rect {
    // 831 obf: bootstrap.ei._bdo
    serialize: () => { minPoint: Float32Array; maxPoint: Float32Array };

    // 831 obf: bootstrap.ei.translate
    translate: (arg0: number[]) => void;

    // 831 obf: bootstrap.ei._qlp
    method_989: () => Float32Array;

    // 831 obf: bootstrap.ei._qlq
    method_990: () => Float32Array;

    // 831 obf: bootstrap.ei._eld
    getWidth: () => number;

    // 831 obf: bootstrap.ei._ele
    getHeight: () => number;

    // 831 obf: bootstrap.ei._qls
    method_996: () => unknown[];

    // 831 obf: bootstrap.ei._qlt
    method_1915: (arg0: number[]) => boolean;

    // 831 obf: bootstrap.ei._qlv
    method_1916: (arg0: Rect) => boolean;

    // 831 obf: bootstrap.ei._qlx
    method_1000: (arg0: number[], arg1: number[]) => void;
}

// 831 obf: bootstrap.ei
export const Rect = (arg0: {
    // 831 obf: bootstrap._caf
    minPoint: Float32Array;
    // 831 obf: bootstrap._cag
    maxPoint: Float32Array;
    // 831 obf: bootstrap.rectangle
    rectangle: Rect;
    // 831 obf: bootstrap._kat
    serializedModel: { minPoint: Float32Array; maxPoint: Float32Array };
}) => {
    let var1: Float32Array;
    let var2: Float32Array;
    if (arg0.minPoint !== undefined && arg0.maxPoint !== undefined) {
        var1 = arg0.minPoint;
        var2 = arg0.maxPoint;
    } else if (arg0.rectangle !== undefined) {
        var1 = vec2.create(arg0.rectangle.method_989());
        var2 = vec2.create(arg0.rectangle.method_990());
    } else if (arg0.serializedModel !== undefined) {
        var1 = arg0.serializedModel.minPoint;
        var2 = arg0.serializedModel.maxPoint;
    } else {
        throw new Error('723 ');
    }

    const var3: Rect = {
        // 831 obf: bootstrap.ei._bdo
        serialize() {
            return {
                minPoint: var1,
                maxPoint: var2
            };
        },

        // 831 obf: bootstrap.ei.translate
        translate(arg0: number[]): void {
            var1[0] += arg0[0];
            var1[1] += arg0[1];
            var2[0] += arg0[0];
            var2[1] += arg0[1];
        },

        // 831 obf: bootstrap.ei._qlp
        method_989() {
            return var1;
        },

        // 831 obf: bootstrap.ei._qlq
        method_990() {
            return var2;
        },

        // 831 obf: bootstrap.ei._eld
        getWidth(): number {
            return var2[0] - var1[0];
        },

        // 831 obf: bootstrap.ei._ele
        getHeight(): number {
            return var2[1] - var1[1];
        },

        // 831 obf: bootstrap.ei._qls
        method_996() {
            return new Array<unknown>([var1[0] + (var2[0] - var1[0]) / 2, var1[1] + (var2[1] - var1[1]) / 2]);
        },

        // 831 obf: bootstrap.ei._qlt
        method_1915(arg0: number[]) {
            if (arg0[0] >= var1[0] && arg0[0] <= var2[0] && arg0[1] >= var1[1] && arg0[1] <= var2[1]) {
                return true;
            } else {
                return false;
            }
        },

        // 831 obf: bootstrap.ei._qlv
        method_1916(arg0: Rect): boolean {
            return !(
                arg0.method_989()[0] > var2[0] ||
                arg0.method_990()[0] < var1[0] ||
                arg0.method_989()[1] > var2[1] ||
                arg0.method_990()[1] < var1[1]
            );
        },

        // 831 obf: bootstrap.ei._qlx
        method_1000(arg0: number[], arg1: number[]): void {
            let var1_2 = arg0[0];
            if (var1_2 < var1[0]) {
                var1_2 = var1[0];
            } else if (var1_2 > var2[0]) {
                var1_2 = var2[0];
            }

            arg1[0] = var1_2;
            let var2_2 = arg0[1];
            if (var2_2 < var1[1]) {
                var2_2 = var1[1];
            } else if (var2_2 > var2[1]) {
                var2_2 = var2[1];
            }

            arg1[1] = var2_2;
        }
    };
    return var3;
};
