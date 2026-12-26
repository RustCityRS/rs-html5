import { BSplineCubic } from '../spline/BSplineCubic';

// 822 obf: bootstrap.ban.a
// 822 obf: bootstrap.ban
export class LookatSplineMatchPosition {
    // 822 obf: bootstrap.ban._jz
    readonly method_2577: (
        arg0: {
            // 822 obf: bootstrap._msa
            method_2558: (arg0: unknown, arg1: unknown) => void;

            // 822 obf: bootstrap._mse
            method_2560: (arg0: unknown) => unknown;
        },
        arg1: {
            // 822 obf: bootstrap._okp
            method_2550: () => unknown;
        }
    ) => void;

    // 822 obf: bootstrap.ban._kb
    readonly ready: () => boolean;

    // 822 obf: bootstrap.ban._kd
    readonly method_1052: () => void;

    // 822 obf: bootstrap.ban._kf
    readonly method_2535: (arg0: unknown) => void;

    // 822 obf: bootstrap.ban._kh
    readonly method_2531: (arg0: unknown) => void;

    // 822 obf: bootstrap.ban._ki
    readonly method_2538: () => number;

    // 822 obf: bootstrap.ban._kj
    readonly method_1936: (arg0: unknown, arg1?: unknown) => void;

    // 822 obf: bootstrap.ban.<init>
    constructor() {
        let var1: BSplineCubic;
        let var2: {
            // 822 obf: bootstrap._okp
            method_2550: () => unknown;
        };
        this.method_2577 = (
            arg0: {
                // 822 obf: bootstrap._msa
                method_2558: (arg0: unknown, arg1: unknown) => void;

                // 822 obf: bootstrap._mse
                method_2560: (arg0: unknown) => unknown;
            },
            arg1: {
                // 822 obf: bootstrap._okp
                method_2550: () => unknown;
            }
        ) => {
            (var1 as
                | typeof var1
                | {
                      // 822 obf: bootstrap._msa
                      method_2558: (arg0: unknown, arg1: unknown) => void;

                      // 822 obf: bootstrap._mse
                      method_2560: (arg0: unknown) => unknown;
                  }) = arg0;
            var2 = arg1;
        };
        this.ready = () => {
            return var1 !== undefined;
        };
        this.method_1052 = () => {};
        this.method_2535 = (arg0: unknown) => {
            (var1.method_2558 as ((arg0_2: unknown, arg1: typeof arg0) => ReturnType<typeof var1.method_2558>) & typeof var1.method_2558)(
                var2.method_2550(),
                arg0
            );
        };
        this.method_2531 = (arg0: unknown) => {
            (var1.method_2558 as ((arg0_2: unknown, arg1: typeof arg0) => ReturnType<typeof var1.method_2558>) & typeof var1.method_2558)(
                var2.method_2550(),
                arg0
            );
        };
        this.method_2538 = () => {
            return (var1.method_2560 as ((arg0: unknown) => number) & typeof var1.method_2560)(var2.method_2550());
        };
        this.method_1936 = (arg0: unknown, arg1?: unknown) => {
            var1 = (BSplineCubic as ((arg0: { field_1521: unknown }) => BSplineCubic) & typeof BSplineCubic)({
                field_1521: arg0
            });
        };
    }
}
