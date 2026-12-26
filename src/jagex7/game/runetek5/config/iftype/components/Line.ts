import { BrowserRuntime } from '../../../../../core/platform/BrowserRuntime';

import type { Packet } from '../../../../../bytepacking/Packet';
import { Component } from '../Component';

// 855 obf: bootstrap.ig
export interface Line extends Component {
    // 855 obf: bootstrap.ig._kcp
    method_2177(
        arg0: {
            // 855 obf: bootstrap._jeg
            g1: () => number;

            // 855 obf: bootstrap._jem
            g4: () => number;
        },
        arg1?: unknown,
        arg2?: unknown,
        arg3?: unknown
    ): { field_2390: number; alpha: number };

    // 855 obf: bootstrap.ig._kbe
    method_2221(arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number): void;

    // 855 obf: bootstrap.ig._kco
    method_2223(): void;

    // 855 obf: bootstrap.ig._qnq
    method_3231(): number;

    // 855 obf: bootstrap.ig._qns
    method_3232(arg0: number): void;

    // 855 obf: bootstrap.ig._qnu
    method_3233(): boolean;

    // 855 obf: bootstrap.ig._qnw
    method_3234(arg0: boolean): void;
    // 855 obf: bootstrap.ig._qnm
    field_3443: number;
    // 855 obf: bootstrap.ig._qno
    field_3444: boolean;
}

// 855 obf: bootstrap.ig

// Candidate method: _kcp = decodeSpecific

// 855 obf: bootstrap.ig.<init>
// 855 obf: bootstrap.ig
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
    this.field_3443 = 1;
    this.field_3444 = false;
    BrowserRuntime.method_16(this, Component, arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9 as (arg0: number) => void, arg10);
} as {
    // 855 obf: bootstrap.ig.<init>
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

    // 855 obf: bootstrap.ig.<init>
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
    // 855 obf: bootstrap.ig.prototype
    prototype: Pick<Line, 'method_2177' | 'method_2221' | 'method_2223' | 'method_3231' | 'method_3232' | 'method_3233' | 'method_3234'>;
};
BrowserRuntime.method_15(Component, Line);
// 855 obf: bootstrap.ig
class LineMethods {
    // 855 obf: bootstrap.ig._kcp
    method_2177(
        this: Line,
        arg0: {
            // 855 obf: bootstrap._jeg
            g1: () => number;

            // 855 obf: bootstrap._jem
            g4: () => number;
        },
        arg1?: unknown,
        arg2?: unknown,
        arg3?: unknown
    ): { field_2390: number; alpha: number } {
        this.field_3443 = arg0.g1();
        const var1 = arg0.g4();
        this.field_3444 = arg0.g1() === 1;
        return {
            field_2390: var1,
            alpha: 255
        };
    }

    // 855 obf: bootstrap.ig._kbe
    method_2221(this: Line, arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number): void {
        this.method_2105(arg0, arg1, arg2, arg3, arg4);
    }

    // 855 obf: bootstrap.ig._kco
    method_2223(this: Line): void {
        this.field_3443 = 1;
        this.field_3444 = false;
        this.method_2106();
    }

    // 855 obf: bootstrap.ig._qnq
    method_3231(this: Line): number {
        return this.field_3443;
    }

    // 855 obf: bootstrap.ig._qns
    method_3232(this: Line, arg0: number): void {
        this.field_3443 = arg0;
    }

    // 855 obf: bootstrap.ig._qnu
    method_3233(this: Line): boolean {
        return this.field_3444;
    }

    // 855 obf: bootstrap.ig._qnw
    method_3234(this: Line, arg0: boolean): void {
        this.field_3444 = arg0;
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(Line.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
