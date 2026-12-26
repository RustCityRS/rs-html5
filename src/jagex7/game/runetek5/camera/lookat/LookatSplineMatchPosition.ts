import { BSplineCubic } from '../spline/BSplineCubic';

// 831 obf: bootstrap.blx.a
// 831 obf: bootstrap.blx
export class LookatSplineMatchPosition {
    // 831 obf: bootstrap.blx._jz
    readonly method_3000: (
        arg0: {
            // 831 obf: bootstrap._myp
            method_2769: (arg0: unknown, arg1: unknown) => void;

            // 831 obf: bootstrap._myt
            method_2771: (arg0: unknown) => unknown;
        },
        arg1: {
            // 831 obf: bootstrap._ord
            method_2761: () => unknown;
        }
    ) => void;

    // 831 obf: bootstrap.blx._kb
    readonly ready: () => boolean;

    // 831 obf: bootstrap.blx._kc
    readonly method_1367: () => void;

    // 831 obf: bootstrap.blx._kd
    readonly method_2969: (arg0: unknown) => void;

    // 831 obf: bootstrap.blx._kg
    readonly method_2965: (arg0: unknown) => void;

    // 831 obf: bootstrap.blx._ki
    readonly method_2972: () => number;

    // 831 obf: bootstrap.blx._kj
    readonly method_2391: (arg0: unknown, arg1?: unknown) => void;

    // 831 obf: bootstrap.blx.<init>
    constructor() {
        let var1: BSplineCubic;
        let var2: {
            // 831 obf: bootstrap._ord
            method_2761: () => unknown;
        };
        this.method_3000 = (
            arg0: {
                // 831 obf: bootstrap._myp
                method_2769: (arg0: unknown, arg1: unknown) => void;

                // 831 obf: bootstrap._myt
                method_2771: (arg0: unknown) => unknown;
            },
            arg1: {
                // 831 obf: bootstrap._ord
                method_2761: () => unknown;
            }
        ) => {
            (var1 as
                | typeof var1
                | {
                      // 831 obf: bootstrap._myp
                      method_2769: (arg0: unknown, arg1: unknown) => void;

                      // 831 obf: bootstrap._myt
                      method_2771: (arg0: unknown) => unknown;
                  }) = arg0;
            var2 = arg1;
        };
        this.ready = () => {
            return var1 !== undefined;
        };
        this.method_1367 = () => {};
        this.method_2969 = (arg0: unknown) => {
            (var1.method_2769 as ((arg0_2: unknown, arg1: typeof arg0) => ReturnType<typeof var1.method_2769>) & typeof var1.method_2769)(
                var2.method_2761(),
                arg0
            );
        };
        this.method_2965 = (arg0: unknown) => {
            (var1.method_2769 as ((arg0_2: unknown, arg1: typeof arg0) => ReturnType<typeof var1.method_2769>) & typeof var1.method_2769)(
                var2.method_2761(),
                arg0
            );
        };
        this.method_2972 = () => {
            return (var1.method_2771 as ((arg0: unknown) => number) & typeof var1.method_2771)(var2.method_2761());
        };
        this.method_2391 = (arg0: unknown, arg1?: unknown) => {
            var1 = (BSplineCubic as ((arg0: { field_1991: unknown }) => BSplineCubic) & typeof BSplineCubic)({
                field_1991: arg0
            });
        };
    }
}
