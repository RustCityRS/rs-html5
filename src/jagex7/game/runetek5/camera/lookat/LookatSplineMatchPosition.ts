import { BSplineCubic } from '../spline/BSplineCubic';

// 789 obf: bootstrap.btx.a
// 789 obf: bootstrap.btx
export class LookatSplineMatchPosition {
    // 789 obf: bootstrap.btx._jr
    readonly method_2952: (
        arg0: {
            // 789 obf: bootstrap._mng
            method_2941: (arg0: unknown, arg1: unknown) => void;

            // 789 obf: bootstrap._mnj
            method_2943: (arg0: unknown) => unknown;
        },
        arg1: {
            // 789 obf: bootstrap._odd
            method_2933: () => unknown;
        }
    ) => void;

    // 789 obf: bootstrap.btx._jv
    ready: () => boolean;

    // 789 obf: bootstrap.btx._jw
    readonly method_1512: () => void;

    // 789 obf: bootstrap.btx._jz
    readonly method_2953: (arg0: unknown) => void;

    // 789 obf: bootstrap.btx._kb
    readonly method_2954: (arg0: unknown) => void;

    // 789 obf: bootstrap.btx._kd
    readonly method_2955: () => number;

    // 789 obf: bootstrap.btx._kf
    readonly method_2020: (arg0: unknown, arg1?: unknown) => void;

    // 789 obf: bootstrap.btx.<init>
    constructor() {
        let var1: BSplineCubic;
        let var2: {
            // 789 obf: bootstrap._odd
            method_2933: () => unknown;
        };
        this.method_2952 = (
            arg0: {
                // 789 obf: bootstrap._mng
                method_2941: (arg0: unknown, arg1: unknown) => void;

                // 789 obf: bootstrap._mnj
                method_2943: (arg0: unknown) => unknown;
            },
            arg1: {
                // 789 obf: bootstrap._odd
                method_2933: () => unknown;
            }
        ) => {
            (var1 as
                | typeof var1
                | {
                      // 789 obf: bootstrap._mng
                      method_2941: (arg0: unknown, arg1: unknown) => void;

                      // 789 obf: bootstrap._mnj
                      method_2943: (arg0: unknown) => unknown;
                  }) = arg0;
            var2 = arg1;
        };
        this.ready = () => {
            return var1 !== undefined;
        };
        this.method_1512 = () => {};
        this.method_2953 = (arg0: unknown) => {
            (var1.method_2941 as ((arg0_2: unknown, arg1: typeof arg0) => ReturnType<typeof var1.method_2941>) & typeof var1.method_2941)(
                var2.method_2933(),
                arg0
            );
        };
        this.method_2954 = (arg0: unknown) => {
            (var1.method_2941 as ((arg0_2: unknown, arg1: typeof arg0) => ReturnType<typeof var1.method_2941>) & typeof var1.method_2941)(
                var2.method_2933(),
                arg0
            );
        };
        this.method_2955 = () => {
            return (var1.method_2943 as ((arg0: unknown) => number) & typeof var1.method_2943)(var2.method_2933());
        };
        this.method_2020 = (arg0: unknown, arg1?: unknown) => {
            var1 = (BSplineCubic as ((arg0: { field_120: unknown }) => BSplineCubic) & typeof BSplineCubic)({
                field_120: arg0
            });
        };
    }
}
