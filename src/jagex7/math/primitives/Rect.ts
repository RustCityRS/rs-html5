import { vec2 } from '../../glMatrix/vec2';

// 822 obf: bootstrap.hn
export interface Rect {
    // 822 obf: bootstrap.hn._bdd
    serialize: () => { minPoint: Float32Array; maxPoint: Float32Array };

    // 822 obf: bootstrap.hn.translate
    translate: (arg0: number[]) => void;

    // 822 obf: bootstrap.hn._qeg
    method_619: () => Float32Array;

    // 822 obf: bootstrap.hn._qei
    method_620: () => Float32Array;

    // 822 obf: bootstrap.hn._eku
    getWidth: () => number;

    // 822 obf: bootstrap.hn._ekw
    getHeight: () => number;

    // 822 obf: bootstrap.hn._qek
    method_627: () => unknown[];

    // 822 obf: bootstrap.hn._qem
    method_3250: (arg0: number[]) => boolean;

    // 822 obf: bootstrap.hn._qen
    method_3251: (arg0: Rect) => boolean;

    // 822 obf: bootstrap.hn._qeo
    method_632: (arg0: number[], arg1: number[]) => void;
}

// 822 obf: bootstrap.hn
export const Rect = (arg0: {
    // 822 obf: bootstrap._bzo
    minPoint: Float32Array;
    // 822 obf: bootstrap._bzp
    maxPoint: Float32Array;
    // 822 obf: bootstrap.rectangle
    rectangle: Rect;
    // 822 obf: bootstrap._jvb
    serializedModel: { minPoint: Float32Array; maxPoint: Float32Array };
}) => {
    let var1: Float32Array;
    let var2: Float32Array;
    if (arg0.minPoint !== undefined && arg0.maxPoint !== undefined) {
        var1 = arg0.minPoint;
        var2 = arg0.maxPoint;
    } else if (arg0.rectangle !== undefined) {
        var1 = vec2.create(arg0.rectangle.method_619());
        var2 = vec2.create(arg0.rectangle.method_620());
    } else if (arg0.serializedModel !== undefined) {
        var1 = arg0.serializedModel.minPoint;
        var2 = arg0.serializedModel.maxPoint;
    } else {
        throw new Error('1461 ');
    }

    const var3: Rect = {
        // 822 obf: bootstrap.hn._bdd
        serialize() {
            return {
                minPoint: var1,
                maxPoint: var2
            };
        },

        // 822 obf: bootstrap.hn.translate
        translate(arg0: number[]): void {
            var1[0] += arg0[0];
            var1[1] += arg0[1];
            var2[0] += arg0[0];
            var2[1] += arg0[1];
        },

        // 822 obf: bootstrap.hn._qeg
        method_619() {
            return var1;
        },

        // 822 obf: bootstrap.hn._qei
        method_620() {
            return var2;
        },

        // 822 obf: bootstrap.hn._eku
        getWidth(): number {
            return var2[0] - var1[0];
        },

        // 822 obf: bootstrap.hn._ekw
        getHeight(): number {
            return var2[1] - var1[1];
        },

        // 822 obf: bootstrap.hn._qek
        method_627() {
            return new Array<unknown>([var1[0] + (var2[0] - var1[0]) / 2, var1[1] + (var2[1] - var1[1]) / 2]);
        },

        // 822 obf: bootstrap.hn._qem
        method_3250(arg0: number[]) {
            if (arg0[0] >= var1[0] && arg0[0] <= var2[0] && arg0[1] >= var1[1] && arg0[1] <= var2[1]) {
                return true;
            } else {
                return false;
            }
        },

        // 822 obf: bootstrap.hn._qen
        method_3251(arg0: Rect): boolean {
            return !(
                arg0.method_619()[0] > var2[0] ||
                arg0.method_620()[0] < var1[0] ||
                arg0.method_619()[1] > var2[1] ||
                arg0.method_620()[1] < var1[1]
            );
        },

        // 822 obf: bootstrap.hn._qeo
        method_632(arg0: number[], arg1: number[]): void {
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
