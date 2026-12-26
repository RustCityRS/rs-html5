import { BrowserRuntime } from '../../../../../core/platform/BrowserRuntime';

import type { Packet } from '../../../../../bytepacking/Packet';
import { Component } from '../Component';

// 783 obf: bootstrap.is
export interface Line extends Component {
    // 783 obf: bootstrap.is._jrt
    method_277(
        arg0: {
            // 783 obf: bootstrap._itb
            g1: () => number;

            // 783 obf: bootstrap._ith
            g4: () => number;
        },
        arg1?: unknown,
        arg2?: unknown,
        arg3?: unknown
    ): { field_191: number; alpha: number };

    // 783 obf: bootstrap.is._jqf
    method_2975(arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number): void;

    // 783 obf: bootstrap.is._jrr
    method_2977(): void;

    // 783 obf: bootstrap.is._pnp
    method_3422(): number;

    // 783 obf: bootstrap.is._pnq
    method_3423(arg0: number): void;

    // 783 obf: bootstrap.is._pns
    method_3424(): boolean;

    // 783 obf: bootstrap.is._pnu
    method_3425(arg0: boolean): void;
    // 783 obf: bootstrap.is._pnn
    field_3673: number;
    // 783 obf: bootstrap.is._pno
    field_3674: boolean;
}

// 783 obf: bootstrap.is

// Candidate method: _jrt = decodeSpecific

// 783 obf: bootstrap.is.<init>
// 783 obf: bootstrap.is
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
    this.field_3673 = 1;
    this.field_3674 = false;
    BrowserRuntime.method_16(this, Component, arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9 as (arg0: number) => void, arg10);
} as {
    // 783 obf: bootstrap.is.<init>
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

    // 783 obf: bootstrap.is.<init>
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
    // 783 obf: bootstrap.is.prototype
    prototype: Pick<Line, 'method_277' | 'method_2975' | 'method_2977' | 'method_3422' | 'method_3423' | 'method_3424' | 'method_3425'>;
};
BrowserRuntime.method_15(Component, Line);
// 783 obf: bootstrap.is
class LineMethods {
    // 783 obf: bootstrap.is._jrt
    method_277(
        this: Line,
        arg0: {
            // 783 obf: bootstrap._itb
            g1: () => number;

            // 783 obf: bootstrap._ith
            g4: () => number;
        },
        arg1?: unknown,
        arg2?: unknown,
        arg3?: unknown
    ): { field_191: number; alpha: number } {
        this.field_3673 = arg0.g1();
        const var1 = arg0.g4();
        this.field_3674 = arg0.g1() === 1;
        return {
            field_191: var1,
            alpha: 255
        };
    }

    // 783 obf: bootstrap.is._jqf
    method_2975(this: Line, arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number): void {
        this.method_192(arg0, arg1, arg2, arg3, arg4);
    }

    // 783 obf: bootstrap.is._jrr
    method_2977(this: Line): void {
        this.field_3673 = 1;
        this.field_3674 = false;
        this.method_193();
    }

    // 783 obf: bootstrap.is._pnp
    method_3422(this: Line): number {
        return this.field_3673;
    }

    // 783 obf: bootstrap.is._pnq
    method_3423(this: Line, arg0: number): void {
        this.field_3673 = arg0;
    }

    // 783 obf: bootstrap.is._pns
    method_3424(this: Line): boolean {
        return this.field_3674;
    }

    // 783 obf: bootstrap.is._pnu
    method_3425(this: Line, arg0: boolean): void {
        this.field_3674 = arg0;
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(Line.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
