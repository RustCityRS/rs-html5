import { BrowserRuntime } from '../../../../../core/platform/BrowserRuntime';

import type { Packet } from '../../../../../bytepacking/Packet';
import { Component } from '../Component';

// 822 obf: bootstrap.yh
export interface Line extends Component {
    // 822 obf: bootstrap.yh._jyu
    method_2861(
        arg0: {
            // 822 obf: bootstrap._jao
            g1: () => number;

            // 822 obf: bootstrap._jaw
            g4: () => number;
        },
        arg1?: unknown,
        arg2?: unknown,
        arg3?: unknown
    ): { field_3200: number; alpha: number };

    // 822 obf: bootstrap.yh._jxk
    method_2862(arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number): void;

    // 822 obf: bootstrap.yh._jys
    method_2864(): void;

    // 822 obf: bootstrap.yh._qes
    method_2930(): number;

    // 822 obf: bootstrap.yh._qeu
    method_2931(arg0: number): void;

    // 822 obf: bootstrap.yh._qew
    method_2932(): boolean;

    // 822 obf: bootstrap.yh._qey
    method_2933(arg0: boolean): void;
    // 822 obf: bootstrap.yh._qeq
    field_3254: number;
    // 822 obf: bootstrap.yh._qer
    field_3255: boolean;
}

// 822 obf: bootstrap.yh

// Candidate method: _jyu = decodeSpecific

// 822 obf: bootstrap.yh.<init>
// 822 obf: bootstrap.yh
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
    this.field_3254 = 1;
    this.field_3255 = false;
    BrowserRuntime.method_16(this, Component, arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9 as (arg0: number) => void, arg10);
} as {
    // 822 obf: bootstrap.yh.<init>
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

    // 822 obf: bootstrap.yh.<init>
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
    // 822 obf: bootstrap.yh.prototype
    prototype: Pick<Line, 'method_2861' | 'method_2862' | 'method_2864' | 'method_2930' | 'method_2931' | 'method_2932' | 'method_2933'>;
};
BrowserRuntime.method_15(Component, Line);
// 822 obf: bootstrap.yh
class LineMethods {
    // 822 obf: bootstrap.yh._jyu
    method_2861(
        this: Line,
        arg0: {
            // 822 obf: bootstrap._jao
            g1: () => number;

            // 822 obf: bootstrap._jaw
            g4: () => number;
        },
        arg1?: unknown,
        arg2?: unknown,
        arg3?: unknown
    ): { field_3200: number; alpha: number } {
        this.field_3254 = arg0.g1();
        const var1 = arg0.g4();
        this.field_3255 = arg0.g1() === 1;
        return {
            field_3200: var1,
            alpha: 255
        };
    }

    // 822 obf: bootstrap.yh._jxk
    method_2862(this: Line, arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number): void {
        this.method_2784(arg0, arg1, arg2, arg3, arg4);
    }

    // 822 obf: bootstrap.yh._jys
    method_2864(this: Line): void {
        this.field_3254 = 1;
        this.field_3255 = false;
        this.method_2785();
    }

    // 822 obf: bootstrap.yh._qes
    method_2930(this: Line): number {
        return this.field_3254;
    }

    // 822 obf: bootstrap.yh._qeu
    method_2931(this: Line, arg0: number): void {
        this.field_3254 = arg0;
    }

    // 822 obf: bootstrap.yh._qew
    method_2932(this: Line): boolean {
        return this.field_3255;
    }

    // 822 obf: bootstrap.yh._qey
    method_2933(this: Line, arg0: boolean): void {
        this.field_3255 = arg0;
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(Line.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
