import { BrowserRuntime } from '../../../../../core/platform/BrowserRuntime';

import type { Packet } from '../../../../../bytepacking/Packet';
import { Component } from '../Component';

// 831 obf: bootstrap.cbv
export interface Line extends Component {
    // 831 obf: bootstrap.cbv._kev
    method_2310(
        arg0: {
            // 831 obf: bootstrap._jgn
            g1: () => number;

            // 831 obf: bootstrap._jgs
            g4: () => number;
        },
        arg1?: unknown,
        arg2?: unknown,
        arg3?: unknown
    ): { field_2784: number; alpha: number };

    // 831 obf: bootstrap.cbv._kdg
    method_2504(arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number): void;

    // 831 obf: bootstrap.cbv._keu
    method_2506(): void;

    // 831 obf: bootstrap.cbv._qmd
    method_2572(): number;

    // 831 obf: bootstrap.cbv._qme
    method_2573(arg0: number): void;

    // 831 obf: bootstrap.cbv._qmf
    method_2574(): boolean;

    // 831 obf: bootstrap.cbv._qmh
    method_2575(arg0: boolean): void;
    // 831 obf: bootstrap.cbv._qlz
    field_3041: number;
    // 831 obf: bootstrap.cbv._qmb
    field_3042: boolean;
}

// 831 obf: bootstrap.cbv

// Candidate method: _kev = decodeSpecific

// 831 obf: bootstrap.cbv.<init>
// 831 obf: bootstrap.cbv
export const Line = function LineInitializer(
    this: Line,
    arg0: unknown,
    arg1: number,
    arg2: number,
    arg3: number,
    arg4: number,
    arg5: unknown,
    arg6: number,
    arg7: Packet,
    arg8: unknown,
    arg9: unknown,
    arg10: number
): void {
    this.field_3041 = 1;
    this.field_3042 = false;
    BrowserRuntime.method_36(this, Component, arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9 as (arg0: number) => void, arg10);
} as {
    // 831 obf: bootstrap.cbv.<init>
    new (
        arg0: unknown,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: unknown,
        arg6: number,
        arg7: Packet,
        arg8: unknown,
        arg9: unknown,
        arg10: number
    ): Line;

    // 831 obf: bootstrap.cbv.<init>
    (
        this: Line,
        arg0: unknown,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: unknown,
        arg6: number,
        arg7: Packet,
        arg8: unknown,
        arg9: unknown,
        arg10: number
    ): void;
    // 831 obf: bootstrap.cbv.prototype
    prototype: Pick<Line, 'method_2310' | 'method_2504' | 'method_2506' | 'method_2572' | 'method_2573' | 'method_2574' | 'method_2575'>;
};
BrowserRuntime.method_35(Component, Line);
// 831 obf: bootstrap.cbv
class LineMethods {
    // 831 obf: bootstrap.cbv._kev
    method_2310(
        this: Line,
        arg0: {
            // 831 obf: bootstrap._jgn
            g1: () => number;

            // 831 obf: bootstrap._jgs
            g4: () => number;
        },
        arg1?: unknown,
        arg2?: unknown,
        arg3?: unknown
    ): { field_2784: number; alpha: number } {
        this.field_3041 = arg0.g1();
        const var1 = arg0.g4();
        this.field_3042 = arg0.g1() === 1;
        return {
            field_2784: var1,
            alpha: 255
        };
    }

    // 831 obf: bootstrap.cbv._kdg
    method_2504(this: Line, arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number): void {
        this.method_2229(arg0, arg1, arg2, arg3, arg4);
    }

    // 831 obf: bootstrap.cbv._keu
    method_2506(this: Line): void {
        this.field_3041 = 1;
        this.field_3042 = false;
        this.method_2230();
    }

    // 831 obf: bootstrap.cbv._qmd
    method_2572(this: Line): number {
        return this.field_3041;
    }

    // 831 obf: bootstrap.cbv._qme
    method_2573(this: Line, arg0: number): void {
        this.field_3041 = arg0;
    }

    // 831 obf: bootstrap.cbv._qmf
    method_2574(this: Line): boolean {
        return this.field_3042;
    }

    // 831 obf: bootstrap.cbv._qmh
    method_2575(this: Line, arg0: boolean): void {
        this.field_3042 = arg0;
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(Line.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
