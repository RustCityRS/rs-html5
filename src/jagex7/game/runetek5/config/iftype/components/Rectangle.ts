import { BrowserRuntime } from '../../../../../core/platform/BrowserRuntime';

import type { Packet } from '../../../../../bytepacking/Packet';
import { Component } from '../Component';

// 831 obf: bootstrap.bqc
export interface Rectangle extends Component {
    // 831 obf: bootstrap.bqc._kdg
    method_2504(arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number): void;

    // 831 obf: bootstrap.bqc._keu
    method_2506(): void;

    // 831 obf: bootstrap.bqc._kev
    method_2310(
        arg0: {
            // 831 obf: bootstrap._jgs
            g4: () => number;

            // 831 obf: bootstrap._jgn
            g1: () => number;
        },
        arg1?: unknown,
        arg2?: unknown,
        arg3?: unknown
    ): { field_2784: number; alpha: number };

    // 831 obf: bootstrap.bqc._oqx
    method_3572(arg0: boolean): void;

    // 831 obf: bootstrap.bqc._oqz
    method_3573(): boolean;
    // 831 obf: bootstrap.bqc._oqw
    field_3902: boolean;
}

// 831 obf: bootstrap.bqc

// Candidate method: _kev = decodeSpecific

// 831 obf: bootstrap.bqc.<init>
// 831 obf: bootstrap.bqc
export const Rectangle = function RectangleInitializer(
    this: Rectangle,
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
    this.field_3902 = false;
    BrowserRuntime.method_36(this, Component, arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9 as (arg0: number) => void, arg10);
} as {
    // 831 obf: bootstrap.bqc.<init>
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
    ): Rectangle;

    // 831 obf: bootstrap.bqc.<init>
    (
        this: Rectangle,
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
    // 831 obf: bootstrap.bqc.prototype
    prototype: Pick<Rectangle, 'method_2504' | 'method_2506' | 'method_2310' | 'method_3572' | 'method_3573'>;
};
BrowserRuntime.method_35(Component, Rectangle);
// 831 obf: bootstrap.bqc
class RectangleMethods {
    // 831 obf: bootstrap.bqc._kdg
    method_2504(this: Rectangle, arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number): void {
        this.method_2229(arg0, arg1, arg2, arg3, arg4);
    }

    // 831 obf: bootstrap.bqc._keu
    method_2506(this: Rectangle): void {
        this.field_3902 = false;
        this.method_2230();
    }

    // 831 obf: bootstrap.bqc._kev
    method_2310(
        this: Rectangle,
        arg0: {
            // 831 obf: bootstrap._jgs
            g4: () => number;

            // 831 obf: bootstrap._jgn
            g1: () => number;
        },
        arg1?: unknown,
        arg2?: unknown,
        arg3?: unknown
    ): { field_2784: number; alpha: number } {
        const var1 = arg0.g4();
        this.field_3902 = arg0.g1() === 1;
        const var2 = 255 - arg0.g1();
        return {
            field_2784: var1,
            alpha: var2
        };
    }

    // 831 obf: bootstrap.bqc._oqx
    method_3572(this: Rectangle, arg0: boolean): void {
        this.field_3902 = arg0;
    }

    // 831 obf: bootstrap.bqc._oqz
    method_3573(this: Rectangle): boolean {
        return this.field_3902;
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(Rectangle.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
