import { BrowserRuntime } from '../../../../../core/platform/BrowserRuntime';

import type { Packet } from '../../../../../bytepacking/Packet';
import { Component } from '../Component';

// 780 obf: bootstrap.bjr
export interface Line extends Component {
    // 780 obf: bootstrap.bjr._jri
    method_1764(
        arg0: {
            // 780 obf: bootstrap._itl
            g1: () => number;

            // 780 obf: bootstrap._itu
            g4: () => number;
        },
        arg1?: unknown,
        arg2?: unknown,
        arg3?: unknown
    ): { field_2148: number; alpha: number };

    // 780 obf: bootstrap.bjr._jqb
    method_1765(arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number): void;

    // 780 obf: bootstrap.bjr._jrh
    method_1766(): void;

    // 780 obf: bootstrap.bjr._pnn
    method_1767(): number;

    // 780 obf: bootstrap.bjr._pno
    method_1768(arg0: number): void;

    // 780 obf: bootstrap.bjr._pnp
    method_1769(): boolean;

    // 780 obf: bootstrap.bjr._pnr
    method_1770(arg0: boolean): void;
    // 780 obf: bootstrap.bjr._pnl
    field_2164: number;
    // 780 obf: bootstrap.bjr._pnm
    field_2165: boolean;
}

// 780 obf: bootstrap.bjr

// Candidate method: _jri = decodeSpecific

// 780 obf: bootstrap.bjr.<init>
// 780 obf: bootstrap.bjr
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
    this.field_2164 = 1;
    this.field_2165 = false;
    BrowserRuntime.method_16(this, Component, arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9 as (arg0: number) => void, arg10);
} as {
    // 780 obf: bootstrap.bjr.<init>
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

    // 780 obf: bootstrap.bjr.<init>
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
    // 780 obf: bootstrap.bjr.prototype
    prototype: Pick<Line, 'method_1764' | 'method_1765' | 'method_1766' | 'method_1767' | 'method_1768' | 'method_1769' | 'method_1770'>;
};
BrowserRuntime.method_15(Component, Line);
// 780 obf: bootstrap.bjr
class LineMethods {
    // 780 obf: bootstrap.bjr._jri
    method_1764(
        this: Line,
        arg0: {
            // 780 obf: bootstrap._itl
            g1: () => number;

            // 780 obf: bootstrap._itu
            g4: () => number;
        },
        arg1?: unknown,
        arg2?: unknown,
        arg3?: unknown
    ): { field_2148: number; alpha: number } {
        this.field_2164 = arg0.g1();
        const var1 = arg0.g4();
        this.field_2165 = arg0.g1() === 1;
        return {
            field_2148: var1,
            alpha: 255
        };
    }

    // 780 obf: bootstrap.bjr._jqb
    method_1765(this: Line, arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number): void {
        this.method_1683(arg0, arg1, arg2, arg3, arg4);
    }

    // 780 obf: bootstrap.bjr._jrh
    method_1766(this: Line): void {
        this.field_2164 = 1;
        this.field_2165 = false;
        this.method_1684();
    }

    // 780 obf: bootstrap.bjr._pnn
    method_1767(this: Line): number {
        return this.field_2164;
    }

    // 780 obf: bootstrap.bjr._pno
    method_1768(this: Line, arg0: number): void {
        this.field_2164 = arg0;
    }

    // 780 obf: bootstrap.bjr._pnp
    method_1769(this: Line): boolean {
        return this.field_2165;
    }

    // 780 obf: bootstrap.bjr._pnr
    method_1770(this: Line, arg0: boolean): void {
        this.field_2165 = arg0;
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(Line.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
