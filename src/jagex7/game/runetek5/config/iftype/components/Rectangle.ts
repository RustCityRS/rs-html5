import { BrowserRuntime } from '../../../../../core/platform/BrowserRuntime';

import type { Packet } from '../../../../../bytepacking/Packet';
import { Component } from '../Component';

// 822 obf: bootstrap.xt
export interface Rectangle extends Component {
    // 822 obf: bootstrap.xt._jxk
    method_2862(arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number): void;

    // 822 obf: bootstrap.xt._jys
    method_2864(): void;

    // 822 obf: bootstrap.xt._jyu
    method_2861(
        arg0: {
            // 822 obf: bootstrap._jaw
            g4: () => number;

            // 822 obf: bootstrap._jao
            g1: () => number;
        },
        arg1?: unknown,
        arg2?: unknown,
        arg3?: unknown
    ): { field_3200: number; alpha: number };

    // 822 obf: bootstrap.xt._oki
    method_3143(arg0: boolean): void;

    // 822 obf: bootstrap.xt._okk
    method_3144(): boolean;
    // 822 obf: bootstrap.xt._okh
    field_3417: boolean;
}

// 822 obf: bootstrap.xt

// Candidate method: _jyu = decodeSpecific

// 822 obf: bootstrap.xt.<init>
// 822 obf: bootstrap.xt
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
    this.field_3417 = false;
    BrowserRuntime.method_16(this, Component, arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9 as (arg0: number) => void, arg10);
} as {
    // 822 obf: bootstrap.xt.<init>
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

    // 822 obf: bootstrap.xt.<init>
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
    // 822 obf: bootstrap.xt.prototype
    prototype: Pick<Rectangle, 'method_2862' | 'method_2864' | 'method_2861' | 'method_3143' | 'method_3144'>;
};
BrowserRuntime.method_15(Component, Rectangle);
// 822 obf: bootstrap.xt
class RectangleMethods {
    // 822 obf: bootstrap.xt._jxk
    method_2862(this: Rectangle, arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number): void {
        this.method_2784(arg0, arg1, arg2, arg3, arg4);
    }

    // 822 obf: bootstrap.xt._jys
    method_2864(this: Rectangle): void {
        this.field_3417 = false;
        this.method_2785();
    }

    // 822 obf: bootstrap.xt._jyu
    method_2861(
        this: Rectangle,
        arg0: {
            // 822 obf: bootstrap._jaw
            g4: () => number;

            // 822 obf: bootstrap._jao
            g1: () => number;
        },
        arg1?: unknown,
        arg2?: unknown,
        arg3?: unknown
    ): { field_3200: number; alpha: number } {
        const var1 = arg0.g4();
        this.field_3417 = arg0.g1() === 1;
        const var2 = 255 - arg0.g1();
        return {
            field_3200: var1,
            alpha: var2
        };
    }

    // 822 obf: bootstrap.xt._oki
    method_3143(this: Rectangle, arg0: boolean): void {
        this.field_3417 = arg0;
    }

    // 822 obf: bootstrap.xt._okk
    method_3144(this: Rectangle): boolean {
        return this.field_3417;
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(Rectangle.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
