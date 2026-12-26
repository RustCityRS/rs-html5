import { BSplineCubic } from '../spline/BSplineCubic';

// 854 obf: bootstrap.ek.a
// 854 obf: bootstrap.ek
export class LookatSplineMatchPosition {
    // 854 obf: bootstrap.ek._kc
    readonly method_3388: (
        arg0: {
            // 854 obf: bootstrap._mxd
            method_2278: (arg0: unknown, arg1: unknown) => void;

            // 854 obf: bootstrap._mxg
            method_2280: (arg0: unknown) => unknown;
        },
        arg1: {
            // 854 obf: bootstrap._oqa
            method_2270: () => unknown;
        }
    ) => void;

    // 854 obf: bootstrap.ek._kd
    readonly ready: () => boolean;

    // 854 obf: bootstrap.ek._kf
    readonly method_87: () => void;

    // 854 obf: bootstrap.ek._kg
    readonly method_2285: (arg0: unknown) => void;

    // 854 obf: bootstrap.ek._kh
    readonly method_2286: (arg0: unknown) => void;

    // 854 obf: bootstrap.ek._kj
    readonly method_2287: () => number;

    // 854 obf: bootstrap.ek._kl
    readonly method_2288: (arg0: unknown, arg1?: unknown) => void;

    // 854 obf: bootstrap.ek.<init>
    constructor() {
        let var1: BSplineCubic;
        let var2: {
            // 854 obf: bootstrap._oqa
            method_2270: () => unknown;
        };
        this.method_3388 = (
            arg0: {
                // 854 obf: bootstrap._mxd
                method_2278: (arg0: unknown, arg1: unknown) => void;

                // 854 obf: bootstrap._mxg
                method_2280: (arg0: unknown) => unknown;
            },
            arg1: {
                // 854 obf: bootstrap._oqa
                method_2270: () => unknown;
            }
        ) => {
            (var1 as
                | typeof var1
                | {
                      // 854 obf: bootstrap._mxd
                      method_2278: (arg0: unknown, arg1: unknown) => void;

                      // 854 obf: bootstrap._mxg
                      method_2280: (arg0: unknown) => unknown;
                  }) = arg0;
            var2 = arg1;
        };
        this.ready = () => {
            return var1 !== undefined;
        };
        this.method_87 = () => {};
        this.method_2285 = (arg0: unknown) => {
            (var1.method_2278 as ((arg0_2: unknown, arg1: typeof arg0) => ReturnType<typeof var1.method_2278>) & typeof var1.method_2278)(
                var2.method_2270(),
                arg0
            );
        };
        this.method_2286 = (arg0: unknown) => {
            (var1.method_2278 as ((arg0_2: unknown, arg1: typeof arg0) => ReturnType<typeof var1.method_2278>) & typeof var1.method_2278)(
                var2.method_2270(),
                arg0
            );
        };
        this.method_2287 = () => {
            return (var1.method_2280 as ((arg0: unknown) => number) & typeof var1.method_2280)(var2.method_2270());
        };
        this.method_2288 = (arg0: unknown, arg1?: unknown) => {
            var1 = (BSplineCubic as ((arg0: { field_1519: unknown }) => BSplineCubic) & typeof BSplineCubic)({
                field_1519: arg0
            });
        };
    }
}
