import { BSplineCubic } from '../spline/BSplineCubic';

// 783 obf: bootstrap.km.a
// 783 obf: bootstrap.km
export class LookatSplineMatchPosition {
    // 783 obf: bootstrap.km._jm
    readonly method_3419: (
        arg0: {
            // 783 obf: bootstrap._mif
            method_3414: (arg0: unknown, arg1: unknown) => void;

            // 783 obf: bootstrap._mii
            method_3416: (arg0: unknown) => unknown;
        },
        arg1: {
            // 783 obf: bootstrap._nvq
            method_3406: () => unknown;
        }
    ) => void;

    // 783 obf: bootstrap.km._jo
    readonly ready: () => boolean;

    // 783 obf: bootstrap.km._jq
    readonly method_1497: () => void;

    // 783 obf: bootstrap.km._js
    readonly method_1900: (arg0: unknown) => void;

    // 783 obf: bootstrap.km._ju
    readonly method_1896: (arg0: unknown) => void;

    // 783 obf: bootstrap.km._jv
    readonly method_1902: () => number;

    // 783 obf: bootstrap.km._jw
    readonly method_1498: (arg0: unknown, arg1?: unknown) => void;

    // 783 obf: bootstrap.km.<init>
    constructor() {
        let var1: BSplineCubic;
        let var2: {
            // 783 obf: bootstrap._nvq
            method_3406: () => unknown;
        };
        this.method_3419 = (
            arg0: {
                // 783 obf: bootstrap._mif
                method_3414: (arg0: unknown, arg1: unknown) => void;

                // 783 obf: bootstrap._mii
                method_3416: (arg0: unknown) => unknown;
            },
            arg1: {
                // 783 obf: bootstrap._nvq
                method_3406: () => unknown;
            }
        ) => {
            (var1 as
                | typeof var1
                | {
                      // 783 obf: bootstrap._mif
                      method_3414: (arg0: unknown, arg1: unknown) => void;

                      // 783 obf: bootstrap._mii
                      method_3416: (arg0: unknown) => unknown;
                  }) = arg0;
            var2 = arg1;
        };
        this.ready = () => {
            return var1 !== undefined;
        };
        this.method_1497 = () => {};
        this.method_1900 = (arg0: unknown) => {
            (var1.method_3414 as ((arg0_2: unknown, arg1: typeof arg0) => ReturnType<typeof var1.method_3414>) & typeof var1.method_3414)(
                var2.method_3406(),
                arg0
            );
        };
        this.method_1896 = (arg0: unknown) => {
            (var1.method_3414 as ((arg0_2: unknown, arg1: typeof arg0) => ReturnType<typeof var1.method_3414>) & typeof var1.method_3414)(
                var2.method_3406(),
                arg0
            );
        };
        this.method_1902 = () => {
            return (var1.method_3416 as ((arg0: unknown) => number) & typeof var1.method_3416)(var2.method_3406());
        };
        this.method_1498 = (arg0: unknown, arg1?: unknown) => {
            var1 = (BSplineCubic as ((arg0: { field_1518: unknown }) => BSplineCubic) & typeof BSplineCubic)({
                field_1518: arg0
            });
        };
    }
}
