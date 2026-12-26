import { BrowserRuntime } from '../../../../../core/platform/BrowserRuntime';

import type { Packet } from '../../../../../bytepacking/Packet';
import { Component } from '../Component';

// 789 obf: bootstrap.bdi
export interface Rectangle extends Component {
    // 789 obf: bootstrap.bdi._jta
    method_3058(arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number): void;

    // 789 obf: bootstrap.bdi._jul
    method_3060(): void;

    // 789 obf: bootstrap.bdi._jun
    method_2629(
        arg0: {
            // 789 obf: bootstrap._ivt
            g4: () => number;

            // 789 obf: bootstrap._ivn
            g1: () => number;
        },
        arg1?: unknown,
        arg2?: unknown,
        arg3?: unknown
    ): { field_3034: number; alpha: number };

    // 789 obf: bootstrap.bdi._ocw
    method_3413(arg0: boolean): void;

    // 789 obf: bootstrap.bdi._ocy
    method_3414(): boolean;
    // 789 obf: bootstrap.bdi._ocu
    field_3759: boolean;
}

// 789 obf: bootstrap.bdi

// Candidate method: _jun = decodeSpecific

// 789 obf: bootstrap.bdi.<init>
// 789 obf: bootstrap.bdi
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
    this.field_3759 = false;
    BrowserRuntime.method_36(this, Component, arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9 as (arg0: number) => void, arg10);
} as {
    // 789 obf: bootstrap.bdi.<init>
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

    // 789 obf: bootstrap.bdi.<init>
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
    // 789 obf: bootstrap.bdi.prototype
    prototype: Pick<Rectangle, 'method_3058' | 'method_3060' | 'method_2629' | 'method_3413' | 'method_3414'>;
};
BrowserRuntime.method_35(Component, Rectangle);
// 789 obf: bootstrap.bdi
class RectangleMethods {
    // 789 obf: bootstrap.bdi._jta
    method_3058(this: Rectangle, arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number): void {
        this.method_2560(arg0, arg1, arg2, arg3, arg4);
    }

    // 789 obf: bootstrap.bdi._jul
    method_3060(this: Rectangle): void {
        this.field_3759 = false;
        this.method_2561();
    }

    // 789 obf: bootstrap.bdi._jun
    method_2629(
        this: Rectangle,
        arg0: {
            // 789 obf: bootstrap._ivt
            g4: () => number;

            // 789 obf: bootstrap._ivn
            g1: () => number;
        },
        arg1?: unknown,
        arg2?: unknown,
        arg3?: unknown
    ): { field_3034: number; alpha: number } {
        const var1 = arg0.g4();
        this.field_3759 = arg0.g1() === 1;
        const var2 = 255 - arg0.g1();
        return {
            field_3034: var1,
            alpha: var2
        };
    }

    // 789 obf: bootstrap.bdi._ocw
    method_3413(this: Rectangle, arg0: boolean): void {
        this.field_3759 = arg0;
    }

    // 789 obf: bootstrap.bdi._ocy
    method_3414(this: Rectangle): boolean {
        return this.field_3759;
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(Rectangle.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
