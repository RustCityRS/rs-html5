import { vec2 } from '../../glMatrix/vec2';

// 783 obf: bootstrap.bcs
export interface Rect {
    // 783 obf: bootstrap.bcs._bcp
    serialize: () => { minPoint: Float32Array; maxPoint: Float32Array };

    // 783 obf: bootstrap.bcs.translate
    translate: (arg0: number[]) => void;

    // 783 obf: bootstrap.bcs._pnb
    method_1242: () => Float32Array;

    // 783 obf: bootstrap.bcs._pnc
    method_1243: () => Float32Array;

    // 783 obf: bootstrap.bcs._efr
    getWidth: () => number;

    // 783 obf: bootstrap.bcs._eft
    getHeight: () => number;

    // 783 obf: bootstrap.bcs._pne
    method_1249: () => unknown[];

    // 783 obf: bootstrap.bcs._pnh
    method_2269: (arg0: number[]) => boolean;

    // 783 obf: bootstrap.bcs._pni
    method_2270: (arg0: Rect) => boolean;

    // 783 obf: bootstrap.bcs._pnj
    method_1254: (arg0: number[], arg1: number[]) => void;
}

// 783 obf: bootstrap.bcs
export const Rect = (arg0: {
    // 783 obf: bootstrap._byz
    minPoint: Float32Array;
    // 783 obf: bootstrap._bzb
    maxPoint: Float32Array;
    // 783 obf: bootstrap.rectangle
    rectangle: Rect;
    // 783 obf: bootstrap._jnw
    serializedModel: { minPoint: Float32Array; maxPoint: Float32Array };
}) => {
    let var1: Float32Array;
    let var2: Float32Array;
    if (arg0.minPoint !== undefined && arg0.maxPoint !== undefined) {
        var1 = arg0.minPoint;
        var2 = arg0.maxPoint;
    } else if (arg0.rectangle !== undefined) {
        var1 = vec2.create(arg0.rectangle.method_1242());
        var2 = vec2.create(arg0.rectangle.method_1243());
    } else if (arg0.serializedModel !== undefined) {
        var1 = arg0.serializedModel.minPoint;
        var2 = arg0.serializedModel.maxPoint;
    } else {
        throw new Error('1603 ');
    }

    const var3: Rect = {
        // 783 obf: bootstrap.bcs._bcp
        serialize() {
            return {
                minPoint: var1,
                maxPoint: var2
            };
        },

        // 783 obf: bootstrap.bcs.translate
        translate(arg0: number[]): void {
            var1[0] += arg0[0];
            var1[1] += arg0[1];
            var2[0] += arg0[0];
            var2[1] += arg0[1];
        },

        // 783 obf: bootstrap.bcs._pnb
        method_1242() {
            return var1;
        },

        // 783 obf: bootstrap.bcs._pnc
        method_1243() {
            return var2;
        },

        // 783 obf: bootstrap.bcs._efr
        getWidth(): number {
            return var2[0] - var1[0];
        },

        // 783 obf: bootstrap.bcs._eft
        getHeight(): number {
            return var2[1] - var1[1];
        },

        // 783 obf: bootstrap.bcs._pne
        method_1249() {
            return new Array<unknown>([var1[0] + (var2[0] - var1[0]) / 2, var1[1] + (var2[1] - var1[1]) / 2]);
        },

        // 783 obf: bootstrap.bcs._pnh
        method_2269(arg0: number[]) {
            if (arg0[0] >= var1[0] && arg0[0] <= var2[0] && arg0[1] >= var1[1] && arg0[1] <= var2[1]) {
                return true;
            } else {
                return false;
            }
        },

        // 783 obf: bootstrap.bcs._pni
        method_2270(arg0: Rect): boolean {
            return !(
                arg0.method_1242()[0] > var2[0] ||
                arg0.method_1243()[0] < var1[0] ||
                arg0.method_1242()[1] > var2[1] ||
                arg0.method_1243()[1] < var1[1]
            );
        },

        // 783 obf: bootstrap.bcs._pnj
        method_1254(arg0: number[], arg1: number[]): void {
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
