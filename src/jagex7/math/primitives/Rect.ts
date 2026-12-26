import { vec2 } from '../../glMatrix/vec2';

// 780 obf: bootstrap.bre
export interface Rect {
    // 780 obf: bootstrap.bre._bcy
    serialize: () => { minPoint: Float32Array; maxPoint: Float32Array };

    // 780 obf: bootstrap.bre.translate
    translate: (arg0: number[]) => void;

    // 780 obf: bootstrap.bre._pna
    method_1019: () => Float32Array;

    // 780 obf: bootstrap.bre._pnb
    method_1020: () => Float32Array;

    // 780 obf: bootstrap.bre._ege
    getWidth: () => number;

    // 780 obf: bootstrap.bre._egg
    getHeight: () => number;

    // 780 obf: bootstrap.bre._pnd
    method_1026: () => unknown[];

    // 780 obf: bootstrap.bre._pnf
    method_2501: (arg0: number[]) => boolean;

    // 780 obf: bootstrap.bre._pnh
    method_2502: (arg0: Rect) => boolean;

    // 780 obf: bootstrap.bre._pni
    method_1031: (arg0: number[], arg1: number[]) => void;
}

// 780 obf: bootstrap.bre
export const Rect = (arg0: {
    // 780 obf: bootstrap._bze
    minPoint: Float32Array;
    // 780 obf: bootstrap._bzg
    maxPoint: Float32Array;
    // 780 obf: bootstrap.rectangle
    rectangle: Rect;
    // 780 obf: bootstrap._jnt
    serializedModel: { minPoint: Float32Array; maxPoint: Float32Array };
}) => {
    let var1: Float32Array;
    let var2: Float32Array;
    if (arg0.minPoint !== undefined && arg0.maxPoint !== undefined) {
        var1 = arg0.minPoint;
        var2 = arg0.maxPoint;
    } else if (arg0.rectangle !== undefined) {
        var1 = vec2.create(arg0.rectangle.method_1019());
        var2 = vec2.create(arg0.rectangle.method_1020());
    } else if (arg0.serializedModel !== undefined) {
        var1 = arg0.serializedModel.minPoint;
        var2 = arg0.serializedModel.maxPoint;
    } else {
        throw new Error('1319 ');
    }

    const var3: Rect = {
        // 780 obf: bootstrap.bre._bcy
        serialize() {
            return {
                minPoint: var1,
                maxPoint: var2
            };
        },

        // 780 obf: bootstrap.bre.translate
        translate(arg0: number[]): void {
            var1[0] += arg0[0];
            var1[1] += arg0[1];
            var2[0] += arg0[0];
            var2[1] += arg0[1];
        },

        // 780 obf: bootstrap.bre._pna
        method_1019() {
            return var1;
        },

        // 780 obf: bootstrap.bre._pnb
        method_1020() {
            return var2;
        },

        // 780 obf: bootstrap.bre._ege
        getWidth(): number {
            return var2[0] - var1[0];
        },

        // 780 obf: bootstrap.bre._egg
        getHeight(): number {
            return var2[1] - var1[1];
        },

        // 780 obf: bootstrap.bre._pnd
        method_1026() {
            return new Array<unknown>([var1[0] + (var2[0] - var1[0]) / 2, var1[1] + (var2[1] - var1[1]) / 2]);
        },

        // 780 obf: bootstrap.bre._pnf
        method_2501(arg0: number[]) {
            if (arg0[0] >= var1[0] && arg0[0] <= var2[0] && arg0[1] >= var1[1] && arg0[1] <= var2[1]) {
                return true;
            } else {
                return false;
            }
        },

        // 780 obf: bootstrap.bre._pnh
        method_2502(arg0: Rect): boolean {
            return !(
                arg0.method_1019()[0] > var2[0] ||
                arg0.method_1020()[0] < var1[0] ||
                arg0.method_1019()[1] > var2[1] ||
                arg0.method_1020()[1] < var1[1]
            );
        },

        // 780 obf: bootstrap.bre._pni
        method_1031(arg0: number[], arg1: number[]): void {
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
