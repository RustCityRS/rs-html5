import { BSplineCubic } from '../spline/BSplineCubic';

// 780 obf: bootstrap.bed.a
// 780 obf: bootstrap.bed
export class LookatSplineMatchPosition {
    // 780 obf: bootstrap.bed._jg
    readonly method_2302: (
        arg0: {
            // 780 obf: bootstrap._mix
            method_2298: (arg0: unknown, arg1: unknown) => void;

            // 780 obf: bootstrap._miz
            method_2300: (arg0: unknown) => unknown;
        },
        arg1: {
            // 780 obf: bootstrap._nvy
            method_2290: () => unknown;
        }
    ) => void;

    // 780 obf: bootstrap.bed._ji
    readonly ready: () => boolean;

    // 780 obf: bootstrap.bed._jl
    readonly method_60: () => void;

    // 780 obf: bootstrap.bed._jm
    readonly method_2303: (arg0: unknown) => void;

    // 780 obf: bootstrap.bed._jo
    readonly method_2304: (arg0: unknown) => void;

    // 780 obf: bootstrap.bed._jq
    readonly method_2305: () => number;

    // 780 obf: bootstrap.bed._js
    readonly method_61: (arg0: unknown, arg1?: unknown) => void;

    // 780 obf: bootstrap.bed.<init>
    constructor() {
        let var1: BSplineCubic;
        let var2: {
            // 780 obf: bootstrap._nvy
            method_2290: () => unknown;
        };
        this.method_2302 = (
            arg0: {
                // 780 obf: bootstrap._mix
                method_2298: (arg0: unknown, arg1: unknown) => void;

                // 780 obf: bootstrap._miz
                method_2300: (arg0: unknown) => unknown;
            },
            arg1: {
                // 780 obf: bootstrap._nvy
                method_2290: () => unknown;
            }
        ) => {
            (var1 as
                | typeof var1
                | {
                      // 780 obf: bootstrap._mix
                      method_2298: (arg0: unknown, arg1: unknown) => void;

                      // 780 obf: bootstrap._miz
                      method_2300: (arg0: unknown) => unknown;
                  }) = arg0;
            var2 = arg1;
        };
        this.ready = () => {
            return var1 !== undefined;
        };
        this.method_60 = () => {};
        this.method_2303 = (arg0: unknown) => {
            (var1.method_2298 as ((arg0_2: unknown, arg1: typeof arg0) => ReturnType<typeof var1.method_2298>) & typeof var1.method_2298)(
                var2.method_2290(),
                arg0
            );
        };
        this.method_2304 = (arg0: unknown) => {
            (var1.method_2298 as ((arg0_2: unknown, arg1: typeof arg0) => ReturnType<typeof var1.method_2298>) & typeof var1.method_2298)(
                var2.method_2290(),
                arg0
            );
        };
        this.method_2305 = () => {
            return (var1.method_2300 as ((arg0: unknown) => number) & typeof var1.method_2300)(var2.method_2290());
        };
        this.method_61 = (arg0: unknown, arg1?: unknown) => {
            var1 = (BSplineCubic as ((arg0: { field_49: unknown }) => BSplineCubic) & typeof BSplineCubic)({
                field_49: arg0
            });
        };
    }
}
