import { vec2 } from '../../glMatrix/vec2';

// 854 obf: bootstrap.hf
export interface Rect {
    // 854 obf: bootstrap.hf._bcw
    serialize: () => { minPoint: Float32Array; maxPoint: Float32Array };

    // 854 obf: bootstrap.hf.translate
    translate: (arg0: number[]) => void;

    // 854 obf: bootstrap.hf._qnb
    method_59: () => Float32Array;

    // 854 obf: bootstrap.hf._qnc
    method_60: () => Float32Array;

    // 854 obf: bootstrap.hf._eil
    getWidth: () => number;

    // 854 obf: bootstrap.hf._eim
    getHeight: () => number;

    // 854 obf: bootstrap.hf._qnd
    method_70: () => unknown[];

    // 854 obf: bootstrap.hf._qnf
    method_2087: (arg0: number[]) => boolean;

    // 854 obf: bootstrap.hf._qnh
    method_2088: (arg0: Rect) => boolean;

    // 854 obf: bootstrap.hf._qnj
    method_75: (arg0: number[], arg1: number[]) => void;
}

// 854 obf: bootstrap.hf
export const Rect = (arg0: {
    // 854 obf: bootstrap._bzk
    minPoint: Float32Array;
    // 854 obf: bootstrap._bzm
    maxPoint: Float32Array;
    // 854 obf: bootstrap.rectangle
    rectangle: Rect;
    // 854 obf: bootstrap._jyf
    serializedModel: { minPoint: Float32Array; maxPoint: Float32Array };
}) => {
    let var1: Float32Array;
    let var2: Float32Array;
    if (arg0.minPoint !== undefined && arg0.maxPoint !== undefined) {
        var1 = arg0.minPoint;
        var2 = arg0.maxPoint;
    } else if (arg0.rectangle !== undefined) {
        var1 = vec2.create(arg0.rectangle.method_59());
        var2 = vec2.create(arg0.rectangle.method_60());
    } else if (arg0.serializedModel !== undefined) {
        var1 = arg0.serializedModel.minPoint;
        var2 = arg0.serializedModel.maxPoint;
    } else {
        throw new Error('1728 ');
    }

    const var3: Rect = {
        // 854 obf: bootstrap.hf._bcw
        serialize() {
            return {
                minPoint: var1,
                maxPoint: var2
            };
        },

        // 854 obf: bootstrap.hf.translate
        translate(arg0: number[]): void {
            var1[0] += arg0[0];
            var1[1] += arg0[1];
            var2[0] += arg0[0];
            var2[1] += arg0[1];
        },

        // 854 obf: bootstrap.hf._qnb
        method_59() {
            return var1;
        },

        // 854 obf: bootstrap.hf._qnc
        method_60() {
            return var2;
        },

        // 854 obf: bootstrap.hf._eil
        getWidth(): number {
            return var2[0] - var1[0];
        },

        // 854 obf: bootstrap.hf._eim
        getHeight(): number {
            return var2[1] - var1[1];
        },

        // 854 obf: bootstrap.hf._qnd
        method_70() {
            return new Array<unknown>([var1[0] + (var2[0] - var1[0]) / 2, var1[1] + (var2[1] - var1[1]) / 2]);
        },

        // 854 obf: bootstrap.hf._qnf
        method_2087(arg0: number[]) {
            if (arg0[0] >= var1[0] && arg0[0] <= var2[0] && arg0[1] >= var1[1] && arg0[1] <= var2[1]) {
                return true;
            } else {
                return false;
            }
        },

        // 854 obf: bootstrap.hf._qnh
        method_2088(arg0: Rect): boolean {
            return !(
                arg0.method_59()[0] > var2[0] ||
                arg0.method_60()[0] < var1[0] ||
                arg0.method_59()[1] > var2[1] ||
                arg0.method_60()[1] < var1[1]
            );
        },

        // 854 obf: bootstrap.hf._qnj
        method_75(arg0: number[], arg1: number[]): void {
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
