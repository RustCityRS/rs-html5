import { BrowserRuntime } from '../../../../../core/platform/BrowserRuntime';

import type { Packet } from '../../../../../bytepacking/Packet';
import { Component } from '../Component';

// 854 obf: bootstrap.bsy
export interface Rectangle extends Component {
    // 854 obf: bootstrap.bsy._kau
    method_3012(arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number): void;

    // 854 obf: bootstrap.bsy._kcd
    method_3014(): void;

    // 854 obf: bootstrap.bsy._kcf
    method_2699(
        arg0: {
            // 854 obf: bootstrap._jen
            g4: () => number;

            // 854 obf: bootstrap._jef
            g1: () => number;
        },
        arg1?: unknown,
        arg2?: unknown,
        arg3?: unknown
    ): { field_1551: number; alpha: number };

    // 854 obf: bootstrap.bsy._opv
    method_3073(arg0: boolean): void;

    // 854 obf: bootstrap.bsy._opw
    method_3074(): boolean;
    // 854 obf: bootstrap.bsy._opu
    field_3469: boolean;
}

// 854 obf: bootstrap.bsy

// Candidate method: _kcf = decodeSpecific

// 854 obf: bootstrap.bsy.<init>
// 854 obf: bootstrap.bsy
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
    this.field_3469 = false;
    BrowserRuntime.method_16(this, Component, arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9 as (arg0: number) => void, arg10);
} as {
    // 854 obf: bootstrap.bsy.<init>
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

    // 854 obf: bootstrap.bsy.<init>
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
    // 854 obf: bootstrap.bsy.prototype
    prototype: Pick<Rectangle, 'method_3012' | 'method_3014' | 'method_2699' | 'method_3073' | 'method_3074'>;
};
BrowserRuntime.method_15(Component, Rectangle);
// 854 obf: bootstrap.bsy
class RectangleMethods {
    // 854 obf: bootstrap.bsy._kau
    method_3012(this: Rectangle, arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number): void {
        this.method_2620(arg0, arg1, arg2, arg3, arg4);
    }

    // 854 obf: bootstrap.bsy._kcd
    method_3014(this: Rectangle): void {
        this.field_3469 = false;
        this.method_2621();
    }

    // 854 obf: bootstrap.bsy._kcf
    method_2699(
        this: Rectangle,
        arg0: {
            // 854 obf: bootstrap._jen
            g4: () => number;

            // 854 obf: bootstrap._jef
            g1: () => number;
        },
        arg1?: unknown,
        arg2?: unknown,
        arg3?: unknown
    ): { field_1551: number; alpha: number } {
        const var1 = arg0.g4();
        this.field_3469 = arg0.g1() === 1;
        const var2 = 255 - arg0.g1();
        return {
            field_1551: var1,
            alpha: var2
        };
    }

    // 854 obf: bootstrap.bsy._opv
    method_3073(this: Rectangle, arg0: boolean): void {
        this.field_3469 = arg0;
    }

    // 854 obf: bootstrap.bsy._opw
    method_3074(this: Rectangle): boolean {
        return this.field_3469;
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(Rectangle.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
