import { BrowserRuntime } from '../../../../../core/platform/BrowserRuntime';

import type { Packet } from '../../../../../bytepacking/Packet';
import { Component } from '../Component';

// 858 obf: bootstrap.cam
export interface Line extends Component {
    // 858 obf: bootstrap.cam._kcn
    decodeSpecific(arg0: Packet, arg1?: unknown, arg2?: unknown, arg3?: unknown): { field_1344: number; alpha: number };

    // 858 obf: bootstrap.cam._kbf
    method_1554(arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number): void;

    // 858 obf: bootstrap.cam._kcm
    method_1556(): void;

    // 858 obf: bootstrap.cam._qmt
    method_1758(): number;

    // 858 obf: bootstrap.cam._qmu
    method_1759(arg0: number): void;

    // 858 obf: bootstrap.cam._qmv
    method_1760(): boolean;

    // 858 obf: bootstrap.cam._qmx
    method_1761(arg0: boolean): void;
    // 858 obf: bootstrap.cam._qmp
    field_1642: number;
    // 858 obf: bootstrap.cam._qmr
    field_1643: boolean;
}

// 858 obf: bootstrap.cam

// 858 obf: bootstrap.cam.<init>
// 858 obf: bootstrap.cam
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
    this.field_1642 = 1;
    this.field_1643 = false;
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
    // 858 obf: bootstrap.cam.<init>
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

    // 858 obf: bootstrap.cam.<init>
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
    // 858 obf: bootstrap.cam.prototype
    prototype: Pick<Line, 'decodeSpecific' | 'method_1554' | 'method_1556' | 'method_1758' | 'method_1759' | 'method_1760' | 'method_1761'>;
};
BrowserRuntime.method_14(Component, Line);
// 858 obf: bootstrap.cam
class LineMethods {
    // 858 obf: bootstrap.cam._kcn
    decodeSpecific(this: Line, arg0: Packet, arg1?: unknown, arg2?: unknown, arg3?: unknown): { field_1344: number; alpha: number } {
        this.field_1642 = arg0.g1();
        const var1 = arg0.g4();
        this.field_1643 = arg0.g1() === 1;
        return {
            field_1344: var1,
            alpha: 255
        };
    }

    // 858 obf: bootstrap.cam._kbf
    method_1554(this: Line, arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number): void {
        this.method_1495(arg0, arg1, arg2, arg3, arg4);
    }

    // 858 obf: bootstrap.cam._kcm
    method_1556(this: Line): void {
        this.field_1642 = 1;
        this.field_1643 = false;
        this.method_1496();
    }

    // 858 obf: bootstrap.cam._qmt
    method_1758(this: Line): number {
        return this.field_1642;
    }

    // 858 obf: bootstrap.cam._qmu
    method_1759(this: Line, arg0: number): void {
        this.field_1642 = arg0;
    }

    // 858 obf: bootstrap.cam._qmv
    method_1760(this: Line): boolean {
        return this.field_1643;
    }

    // 858 obf: bootstrap.cam._qmx
    method_1761(this: Line, arg0: boolean): void {
        this.field_1643 = arg0;
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(Line.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
