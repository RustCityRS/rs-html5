import { vec2 } from '../../glMatrix/vec2';

// 789 obf: bootstrap.qs
export interface Rect {
    // 789 obf: bootstrap.qs._bch
    serialize: () => { minPoint: Float32Array; maxPoint: Float32Array };

    // 789 obf: bootstrap.qs.translate
    translate: (arg0: number[]) => void;

    // 789 obf: bootstrap.qs._pvf
    method_521: () => Float32Array;

    // 789 obf: bootstrap.qs._pvg
    method_522: () => Float32Array;

    // 789 obf: bootstrap.qs._eif
    getWidth: () => number;

    // 789 obf: bootstrap.qs._eih
    getHeight: () => number;

    // 789 obf: bootstrap.qs._pvh
    method_529: () => unknown[];

    // 789 obf: bootstrap.qs._pvj
    method_1895: (arg0: number[]) => boolean;

    // 789 obf: bootstrap.qs._pvk
    method_1896: (arg0: Rect) => boolean;

    // 789 obf: bootstrap.qs._pvl
    method_534: (arg0: number[], arg1: number[]) => void;
}

// 789 obf: bootstrap.qs
export const Rect = (arg0: {
    // 789 obf: bootstrap._bzn
    minPoint: Float32Array;
    // 789 obf: bootstrap._bzp
    maxPoint: Float32Array;
    // 789 obf: bootstrap.rectangle
    rectangle: Rect;
    // 789 obf: bootstrap._jqj
    serializedModel: { minPoint: Float32Array; maxPoint: Float32Array };
}) => {
    let var1: Float32Array;
    let var2: Float32Array;
    if (arg0.minPoint !== undefined && arg0.maxPoint !== undefined) {
        var1 = arg0.minPoint;
        var2 = arg0.maxPoint;
    } else if (arg0.rectangle !== undefined) {
        var1 = vec2.create(arg0.rectangle.method_521());
        var2 = vec2.create(arg0.rectangle.method_522());
    } else if (arg0.serializedModel !== undefined) {
        var1 = arg0.serializedModel.minPoint;
        var2 = arg0.serializedModel.maxPoint;
    } else {
        throw new Error('1144 ');
    }

    const var3: Rect = {
        // 789 obf: bootstrap.qs._bch
        serialize() {
            return {
                minPoint: var1,
                maxPoint: var2
            };
        },

        // 789 obf: bootstrap.qs.translate
        translate(arg0: number[]): void {
            var1[0] += arg0[0];
            var1[1] += arg0[1];
            var2[0] += arg0[0];
            var2[1] += arg0[1];
        },

        // 789 obf: bootstrap.qs._pvf
        method_521() {
            return var1;
        },

        // 789 obf: bootstrap.qs._pvg
        method_522() {
            return var2;
        },

        // 789 obf: bootstrap.qs._eif
        getWidth(): number {
            return var2[0] - var1[0];
        },

        // 789 obf: bootstrap.qs._eih
        getHeight(): number {
            return var2[1] - var1[1];
        },

        // 789 obf: bootstrap.qs._pvh
        method_529() {
            return new Array<unknown>([var1[0] + (var2[0] - var1[0]) / 2, var1[1] + (var2[1] - var1[1]) / 2]);
        },

        // 789 obf: bootstrap.qs._pvj
        method_1895(arg0: number[]) {
            if (arg0[0] >= var1[0] && arg0[0] <= var2[0] && arg0[1] >= var1[1] && arg0[1] <= var2[1]) {
                return true;
            } else {
                return false;
            }
        },

        // 789 obf: bootstrap.qs._pvk
        method_1896(arg0: Rect): boolean {
            return !(
                arg0.method_521()[0] > var2[0] ||
                arg0.method_522()[0] < var1[0] ||
                arg0.method_521()[1] > var2[1] ||
                arg0.method_522()[1] < var1[1]
            );
        },

        // 789 obf: bootstrap.qs._pvl
        method_534(arg0: number[], arg1: number[]): void {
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
