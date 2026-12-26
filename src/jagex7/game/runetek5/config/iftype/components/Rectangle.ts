import { BrowserRuntime } from '../../../../../core/platform/BrowserRuntime';

import type { Packet } from '../../../../../bytepacking/Packet';
import { Component } from '../Component';

// 858 obf: bootstrap.bvm
export interface Rectangle extends Component {
    // 858 obf: bootstrap.bvm._kbf
    method_1554(arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number): void;

    // 858 obf: bootstrap.bvm._kcm
    method_1556(): void;

    // 858 obf: bootstrap.bvm._kcn
    decodeSpecific(arg0: Packet, arg1?: unknown, arg2?: unknown, arg3?: unknown): { field_1344: number; alpha: number };

    // 858 obf: bootstrap.bvm._opx
    method_1705(arg0: boolean): void;

    // 858 obf: bootstrap.bvm._opz
    method_1706(): boolean;
    // 858 obf: bootstrap.bvm._opv
    field_1614: boolean;
}

// 858 obf: bootstrap.bvm

// 858 obf: bootstrap.bvm.<init>
// 858 obf: bootstrap.bvm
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
    this.field_1614 = false;
    BrowserRuntime.method_15(
        this,
        Component,
        arg0,
        arg1,
        arg2,
        arg3,
        arg4,
        arg5,
        arg6,
        arg7,
        arg8,
        arg9 as (arg0: number | string) => void,
        arg10
    );
} as {
    // 858 obf: bootstrap.bvm.<init>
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

    // 858 obf: bootstrap.bvm.<init>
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
    // 858 obf: bootstrap.bvm.prototype
    prototype: Pick<Rectangle, 'method_1554' | 'method_1556' | 'decodeSpecific' | 'method_1705' | 'method_1706'>;
};
BrowserRuntime.method_14(Component, Rectangle);
// 858 obf: bootstrap.bvm
class RectangleMethods {
    // 858 obf: bootstrap.bvm._kbf
    method_1554(this: Rectangle, arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number): void {
        this.method_1495(arg0, arg1, arg2, arg3, arg4);
    }

    // 858 obf: bootstrap.bvm._kcm
    method_1556(this: Rectangle): void {
        this.field_1614 = false;
        this.method_1496();
    }

    // 858 obf: bootstrap.bvm._kcn
    decodeSpecific(this: Rectangle, arg0: Packet, arg1?: unknown, arg2?: unknown, arg3?: unknown): { field_1344: number; alpha: number } {
        const var1 = arg0.g4();
        this.field_1614 = arg0.g1() === 1;
        const var2 = 255 - arg0.g1();
        return {
            field_1344: var1,
            alpha: var2
        };
    }

    // 858 obf: bootstrap.bvm._opx
    method_1705(this: Rectangle, arg0: boolean): void {
        this.field_1614 = arg0;
    }

    // 858 obf: bootstrap.bvm._opz
    method_1706(this: Rectangle): boolean {
        return this.field_1614;
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(Rectangle.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
