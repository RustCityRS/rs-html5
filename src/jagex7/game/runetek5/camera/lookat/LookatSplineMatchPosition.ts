import { BSplineCubic } from '../spline/BSplineCubic';

// 858 obf: bootstrap.cbc.a
// 858 obf: bootstrap.cbc
export class LookatSplineMatchPosition {
    // 858 obf: bootstrap.cbc._jm
    readonly method_2241: (
        arg0: {
            // 858 obf: bootstrap._mwy
            method_2232: (arg0: unknown, arg1: unknown) => void;

            // 858 obf: bootstrap._mxb
            method_2234: (arg0: unknown) => unknown;
        },
        arg1: {
            // 858 obf: bootstrap._oqe
            getParameterFromWorldDistance: () => unknown;
        }
    ) => void;

    // 858 obf: bootstrap.cbc._jn
    readonly ready: () => boolean;

    // 858 obf: bootstrap.cbc._jp
    readonly update: () => void;

    // 858 obf: bootstrap.cbc._jr
    readonly method_1453: (arg0: unknown) => void;

    // 858 obf: bootstrap.cbc._jv
    readonly method_1446: (arg0: unknown) => void;

    // 858 obf: bootstrap.cbc._jw
    readonly method_1456: () => number;

    // 858 obf: bootstrap.cbc._jz
    readonly method_1457: (arg0: unknown, arg1?: unknown) => void;

    // 858 obf: bootstrap.cbc.<init>
    constructor() {
        let var1: BSplineCubic;
        let var2: {
            // 858 obf: bootstrap._oqe
            getParameterFromWorldDistance: () => unknown;
        };
        this.method_2241 = (
            arg0: {
                // 858 obf: bootstrap._mwy
                method_2232: (arg0: unknown, arg1: unknown) => void;

                // 858 obf: bootstrap._mxb
                method_2234: (arg0: unknown) => unknown;
            },
            arg1: {
                // 858 obf: bootstrap._oqe
                getParameterFromWorldDistance: () => unknown;
            }
        ) => {
            (var1 as
                | typeof var1
                | {
                      // 858 obf: bootstrap._mwy
                      method_2232: (arg0: unknown, arg1: unknown) => void;

                      // 858 obf: bootstrap._mxb
                      method_2234: (arg0: unknown) => unknown;
                  }) = arg0;
            var2 = arg1;
        };
        this.ready = () => {
            return var1 !== undefined;
        };
        this.update = () => {};
        this.method_1453 = (arg0: unknown) => {
            (var1.method_2232 as ((arg0_2: unknown, arg1: typeof arg0) => ReturnType<typeof var1.method_2232>) & typeof var1.method_2232)(
                var2.getParameterFromWorldDistance(),
                arg0
            );
        };
        this.method_1446 = (arg0: unknown) => {
            (var1.method_2232 as ((arg0_2: unknown, arg1: typeof arg0) => ReturnType<typeof var1.method_2232>) & typeof var1.method_2232)(
                var2.getParameterFromWorldDistance(),
                arg0
            );
        };
        this.method_1456 = () => {
            return (var1.method_2234 as ((arg0: unknown) => number) & typeof var1.method_2234)(var2.getParameterFromWorldDistance());
        };
        this.method_1457 = (arg0: unknown, arg1?: unknown) => {
            var1 = (BSplineCubic as ((arg0: { field_853: unknown }) => BSplineCubic) & typeof BSplineCubic)({
                field_853: arg0
            });
        };
    }
}
