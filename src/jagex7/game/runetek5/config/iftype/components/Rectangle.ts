import { BrowserRuntime } from '../../../../../core/platform/BrowserRuntime';

import type { Packet } from '../../../../../bytepacking/Packet';
import { Component } from '../Component';

// 855 obf: bootstrap.gw
export interface Rectangle extends Component {
    // 855 obf: bootstrap.gw._kbe
    method_2221(arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number): void;

    // 855 obf: bootstrap.gw._kco
    method_2223(): void;

    // 855 obf: bootstrap.gw._kcp
    method_2177(
        arg0: {
            // 855 obf: bootstrap._jem
            g4: () => number;

            // 855 obf: bootstrap._jeg
            g1: () => number;
        },
        arg1?: unknown,
        arg2?: unknown,
        arg3?: unknown
    ): { field_2390: number; alpha: number };

    // 855 obf: bootstrap.gw._ore
    method_3246(arg0: boolean): void;

    // 855 obf: bootstrap.gw._org
    method_3247(): boolean;
    // 855 obf: bootstrap.gw._orc
    field_3453: boolean;
}

// 855 obf: bootstrap.gw

// Candidate method: _kcp = decodeSpecific

// 855 obf: bootstrap.gw.<init>
// 855 obf: bootstrap.gw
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
    this.field_3453 = false;
    BrowserRuntime.method_16(this, Component, arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9 as (arg0: number) => void, arg10);
} as {
    // 855 obf: bootstrap.gw.<init>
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

    // 855 obf: bootstrap.gw.<init>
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
    // 855 obf: bootstrap.gw.prototype
    prototype: Pick<Rectangle, 'method_2221' | 'method_2223' | 'method_2177' | 'method_3246' | 'method_3247'>;
};
BrowserRuntime.method_15(Component, Rectangle);
// 855 obf: bootstrap.gw
class RectangleMethods {
    // 855 obf: bootstrap.gw._kbe
    method_2221(this: Rectangle, arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number): void {
        this.method_2105(arg0, arg1, arg2, arg3, arg4);
    }

    // 855 obf: bootstrap.gw._kco
    method_2223(this: Rectangle): void {
        this.field_3453 = false;
        this.method_2106();
    }

    // 855 obf: bootstrap.gw._kcp
    method_2177(
        this: Rectangle,
        arg0: {
            // 855 obf: bootstrap._jem
            g4: () => number;

            // 855 obf: bootstrap._jeg
            g1: () => number;
        },
        arg1?: unknown,
        arg2?: unknown,
        arg3?: unknown
    ): { field_2390: number; alpha: number } {
        const var1 = arg0.g4();
        this.field_3453 = arg0.g1() === 1;
        const var2 = 255 - arg0.g1();
        return {
            field_2390: var1,
            alpha: var2
        };
    }

    // 855 obf: bootstrap.gw._ore
    method_3246(this: Rectangle, arg0: boolean): void {
        this.field_3453 = arg0;
    }

    // 855 obf: bootstrap.gw._org
    method_3247(this: Rectangle): boolean {
        return this.field_3453;
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(Rectangle.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
