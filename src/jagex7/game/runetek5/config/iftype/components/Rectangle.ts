import { BrowserRuntime } from '../../../../../core/platform/BrowserRuntime';

import type { Packet } from '../../../../../bytepacking/Packet';
import { Component } from '../Component';

// 780 obf: bootstrap.bfp
export interface Rectangle extends Component {
    // 780 obf: bootstrap.bfp._jqb
    method_1765(arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number): void;

    // 780 obf: bootstrap.bfp._jrh
    method_1766(): void;

    // 780 obf: bootstrap.bfp._jri
    method_1764(
        arg0: {
            // 780 obf: bootstrap._itu
            g4: () => number;

            // 780 obf: bootstrap._itl
            g1: () => number;
        },
        arg1?: unknown,
        arg2?: unknown,
        arg3?: unknown
    ): { field_2148: number; alpha: number };

    // 780 obf: bootstrap.bfp._nvr
    method_2598(arg0: boolean): void;

    // 780 obf: bootstrap.bfp._nvt
    method_2599(): boolean;
    // 780 obf: bootstrap.bfp._nvq
    field_3056: boolean;
}

// 780 obf: bootstrap.bfp

// Candidate method: _jri = decodeSpecific

// 780 obf: bootstrap.bfp.<init>
// 780 obf: bootstrap.bfp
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
    this.field_3056 = false;
    BrowserRuntime.method_16(this, Component, arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9 as (arg0: number) => void, arg10);
} as {
    // 780 obf: bootstrap.bfp.<init>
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

    // 780 obf: bootstrap.bfp.<init>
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
    // 780 obf: bootstrap.bfp.prototype
    prototype: Pick<Rectangle, 'method_1765' | 'method_1766' | 'method_1764' | 'method_2598' | 'method_2599'>;
};
BrowserRuntime.method_15(Component, Rectangle);
// 780 obf: bootstrap.bfp
class RectangleMethods {
    // 780 obf: bootstrap.bfp._jqb
    method_1765(this: Rectangle, arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number): void {
        this.method_1683(arg0, arg1, arg2, arg3, arg4);
    }

    // 780 obf: bootstrap.bfp._jrh
    method_1766(this: Rectangle): void {
        this.field_3056 = false;
        this.method_1684();
    }

    // 780 obf: bootstrap.bfp._jri
    method_1764(
        this: Rectangle,
        arg0: {
            // 780 obf: bootstrap._itu
            g4: () => number;

            // 780 obf: bootstrap._itl
            g1: () => number;
        },
        arg1?: unknown,
        arg2?: unknown,
        arg3?: unknown
    ): { field_2148: number; alpha: number } {
        const var1 = arg0.g4();
        this.field_3056 = arg0.g1() === 1;
        const var2 = 255 - arg0.g1();
        return {
            field_2148: var1,
            alpha: var2
        };
    }

    // 780 obf: bootstrap.bfp._nvr
    method_2598(this: Rectangle, arg0: boolean): void {
        this.field_3056 = arg0;
    }

    // 780 obf: bootstrap.bfp._nvt
    method_2599(this: Rectangle): boolean {
        return this.field_3056;
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(Rectangle.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
