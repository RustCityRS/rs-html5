import { BrowserRuntime } from '../../../../../core/platform/BrowserRuntime';

import type { Packet } from '../../../../../bytepacking/Packet';
import { Component } from '../Component';

// 783 obf: bootstrap.bai
export interface Rectangle extends Component {
    // 783 obf: bootstrap.bai._jqf
    method_2975(arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number): void;

    // 783 obf: bootstrap.bai._jrr
    method_2977(): void;

    // 783 obf: bootstrap.bai._jrt
    method_277(
        arg0: {
            // 783 obf: bootstrap._ith
            g4: () => number;

            // 783 obf: bootstrap._itb
            g1: () => number;
        },
        arg1?: unknown,
        arg2?: unknown,
        arg3?: unknown
    ): { field_191: number; alpha: number };

    // 783 obf: bootstrap.bai._nvk
    method_3420(arg0: boolean): void;

    // 783 obf: bootstrap.bai._nvm
    method_3421(): boolean;
    // 783 obf: bootstrap.bai._nvj
    field_3672: boolean;
}

// 783 obf: bootstrap.bai

// Candidate method: _jrt = decodeSpecific

// 783 obf: bootstrap.bai.<init>
// 783 obf: bootstrap.bai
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
    this.field_3672 = false;
    BrowserRuntime.method_16(this, Component, arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9 as (arg0: number) => void, arg10);
} as {
    // 783 obf: bootstrap.bai.<init>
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

    // 783 obf: bootstrap.bai.<init>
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
    // 783 obf: bootstrap.bai.prototype
    prototype: Pick<Rectangle, 'method_2975' | 'method_2977' | 'method_277' | 'method_3420' | 'method_3421'>;
};
BrowserRuntime.method_15(Component, Rectangle);
// 783 obf: bootstrap.bai
class RectangleMethods {
    // 783 obf: bootstrap.bai._jqf
    method_2975(this: Rectangle, arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number): void {
        this.method_192(arg0, arg1, arg2, arg3, arg4);
    }

    // 783 obf: bootstrap.bai._jrr
    method_2977(this: Rectangle): void {
        this.field_3672 = false;
        this.method_193();
    }

    // 783 obf: bootstrap.bai._jrt
    method_277(
        this: Rectangle,
        arg0: {
            // 783 obf: bootstrap._ith
            g4: () => number;

            // 783 obf: bootstrap._itb
            g1: () => number;
        },
        arg1?: unknown,
        arg2?: unknown,
        arg3?: unknown
    ): { field_191: number; alpha: number } {
        const var1 = arg0.g4();
        this.field_3672 = arg0.g1() === 1;
        const var2 = 255 - arg0.g1();
        return {
            field_191: var1,
            alpha: var2
        };
    }

    // 783 obf: bootstrap.bai._nvk
    method_3420(this: Rectangle, arg0: boolean): void {
        this.field_3672 = arg0;
    }

    // 783 obf: bootstrap.bai._nvm
    method_3421(this: Rectangle): boolean {
        return this.field_3672;
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(Rectangle.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
