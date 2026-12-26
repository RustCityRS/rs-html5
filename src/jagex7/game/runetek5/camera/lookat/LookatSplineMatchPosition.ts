import { BSplineCubic } from '../spline/BSplineCubic';

// 855 obf: bootstrap.bdv.a
// 855 obf: bootstrap.bdv
export class LookatSplineMatchPosition {
    // 855 obf: bootstrap.bdv._ju
    readonly method_2044: (
        arg0: {
            // 855 obf: bootstrap._mxe
            method_2040: (arg0: unknown, arg1: unknown) => void;

            // 855 obf: bootstrap._mxh
            method_2042: (arg0: unknown) => unknown;
        },
        arg1: {
            // 855 obf: bootstrap._ork
            method_2025: () => unknown;
        }
    ) => void;

    // 855 obf: bootstrap.bdv._jw
    readonly ready: () => boolean;

    // 855 obf: bootstrap.bdv._jz
    readonly method_356: () => void;

    // 855 obf: bootstrap.bdv._kb
    readonly method_2016: (arg0: unknown) => void;

    // 855 obf: bootstrap.bdv._kd
    readonly method_2012: (arg0: unknown) => void;

    // 855 obf: bootstrap.bdv._kg
    readonly method_2019: () => number;

    // 855 obf: bootstrap.bdv._kh
    readonly method_2009: (arg0: unknown, arg1?: unknown) => void;

    // 855 obf: bootstrap.bdv.<init>
    constructor() {
        let var1: BSplineCubic;
        let var2: {
            // 855 obf: bootstrap._ork
            method_2025: () => unknown;
        };
        this.method_2044 = (
            arg0: {
                // 855 obf: bootstrap._mxe
                method_2040: (arg0: unknown, arg1: unknown) => void;

                // 855 obf: bootstrap._mxh
                method_2042: (arg0: unknown) => unknown;
            },
            arg1: {
                // 855 obf: bootstrap._ork
                method_2025: () => unknown;
            }
        ) => {
            (var1 as
                | typeof var1
                | {
                      // 855 obf: bootstrap._mxe
                      method_2040: (arg0: unknown, arg1: unknown) => void;

                      // 855 obf: bootstrap._mxh
                      method_2042: (arg0: unknown) => unknown;
                  }) = arg0;
            var2 = arg1;
        };
        this.ready = () => {
            return var1 !== undefined;
        };
        this.method_356 = () => {};
        this.method_2016 = (arg0: unknown) => {
            (var1.method_2040 as ((arg0_2: unknown, arg1: typeof arg0) => ReturnType<typeof var1.method_2040>) & typeof var1.method_2040)(
                var2.method_2025(),
                arg0
            );
        };
        this.method_2012 = (arg0: unknown) => {
            (var1.method_2040 as ((arg0_2: unknown, arg1: typeof arg0) => ReturnType<typeof var1.method_2040>) & typeof var1.method_2040)(
                var2.method_2025(),
                arg0
            );
        };
        this.method_2019 = () => {
            return (var1.method_2042 as ((arg0: unknown) => number) & typeof var1.method_2042)(var2.method_2025());
        };
        this.method_2009 = (arg0: unknown, arg1?: unknown) => {
            var1 = (BSplineCubic as ((arg0: { field_2063: unknown }) => BSplineCubic) & typeof BSplineCubic)({
                field_2063: arg0
            });
        };
    }
}
