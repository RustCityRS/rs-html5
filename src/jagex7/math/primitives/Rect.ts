import { vec2 } from '../../glMatrix/vec2';

// 858 obf: bootstrap.vx
export interface Rect {
    // 858 obf: bootstrap.vx._bdb
    serialize: () => { minPoint: Float32Array; maxPoint: Float32Array };

    // 858 obf: bootstrap.vx.translate
    translate: (arg0: number[]) => void;

    // 858 obf: bootstrap.vx._qmf
    getMinPoint: () => Float32Array;

    // 858 obf: bootstrap.vx._qmg
    getMaxPoint: () => Float32Array;

    // 858 obf: bootstrap.vx._eie
    getWidth: () => number;

    // 858 obf: bootstrap.vx._eig
    getHeight: () => number;

    // 858 obf: bootstrap.vx._qmh
    getCenter: () => unknown[];

    // 858 obf: bootstrap.vx._qmj
    method_1604: (arg0: number[]) => boolean;

    // 858 obf: bootstrap.vx._qmk
    method_1605: (arg0: Rect) => boolean;

    // 858 obf: bootstrap.vx._qmm
    constrainPoint: (arg0: number[], arg1: number[]) => void;
}

// 858 obf: bootstrap.vx
export const Rect = (arg0: {
    // 858 obf: bootstrap._cai
    minPoint: Float32Array;
    // 858 obf: bootstrap._caj
    maxPoint: Float32Array;
    // 858 obf: bootstrap.rectangle
    rectangle: Rect;
    // 858 obf: bootstrap._jyw
    serializedModel: { minPoint: Float32Array; maxPoint: Float32Array };
}) => {
    let var1: Float32Array;
    let var2: Float32Array;
    if (arg0.minPoint !== undefined && arg0.maxPoint !== undefined) {
        var1 = arg0.minPoint;
        var2 = arg0.maxPoint;
    } else if (arg0.rectangle !== undefined) {
        var1 = vec2.create(arg0.rectangle.getMinPoint());
        var2 = vec2.create(arg0.rectangle.getMaxPoint());
    } else if (arg0.serializedModel !== undefined) {
        var1 = arg0.serializedModel.minPoint;
        var2 = arg0.serializedModel.maxPoint;
    } else {
        throw new Error('1592 ');
    }

    const var3: Rect = {
        // 858 obf: bootstrap.vx._bdb
        serialize() {
            return {
                minPoint: var1,
                maxPoint: var2
            };
        },

        // 858 obf: bootstrap.vx.translate
        translate(arg0: number[]): void {
            var1[0] += arg0[0];
            var1[1] += arg0[1];
            var2[0] += arg0[0];
            var2[1] += arg0[1];
        },

        // 858 obf: bootstrap.vx._qmf
        getMinPoint() {
            return var1;
        },

        // 858 obf: bootstrap.vx._qmg
        getMaxPoint() {
            return var2;
        },

        // 858 obf: bootstrap.vx._eie
        getWidth(): number {
            return var2[0] - var1[0];
        },

        // 858 obf: bootstrap.vx._eig
        getHeight(): number {
            return var2[1] - var1[1];
        },

        // 858 obf: bootstrap.vx._qmh
        getCenter() {
            return new Array<unknown>([var1[0] + (var2[0] - var1[0]) / 2, var1[1] + (var2[1] - var1[1]) / 2]);
        },

        // 858 obf: bootstrap.vx._qmj
        method_1604(arg0: number[]) {
            if (arg0[0] >= var1[0] && arg0[0] <= var2[0] && arg0[1] >= var1[1] && arg0[1] <= var2[1]) {
                return true;
            } else {
                return false;
            }
        },

        // 858 obf: bootstrap.vx._qmk
        method_1605(arg0: Rect): boolean {
            return !(
                arg0.getMinPoint()[0] > var2[0] ||
                arg0.getMaxPoint()[0] < var1[0] ||
                arg0.getMinPoint()[1] > var2[1] ||
                arg0.getMaxPoint()[1] < var1[1]
            );
        },

        // 858 obf: bootstrap.vx._qmm
        constrainPoint(arg0: number[], arg1: number[]): void {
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
