import { BrowserRuntime } from '../../../../../core/platform/BrowserRuntime';

import type { Packet } from '../../../../../bytepacking/Packet';
import { Component } from '../Component';

// 854 obf: bootstrap.ge
export interface Line extends Component {
    // 854 obf: bootstrap.ge._kcf
    method_2699(
        arg0: {
            // 854 obf: bootstrap._jef
            g1: () => number;

            // 854 obf: bootstrap._jen
            g4: () => number;
        },
        arg1?: unknown,
        arg2?: unknown,
        arg3?: unknown
    ): { field_1551: number; alpha: number };

    // 854 obf: bootstrap.ge._kau
    method_3012(arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number): void;

    // 854 obf: bootstrap.ge._kcd
    method_3014(): void;

    // 854 obf: bootstrap.ge._qnq
    method_3078(): number;

    // 854 obf: bootstrap.ge._qns
    method_3079(arg0: number): void;

    // 854 obf: bootstrap.ge._qnt
    method_3080(): boolean;

    // 854 obf: bootstrap.ge._qnv
    method_3081(arg0: boolean): void;
    // 854 obf: bootstrap.ge._qnm
    field_3475: number;
    // 854 obf: bootstrap.ge._qno
    field_3476: boolean;
}

// 854 obf: bootstrap.ge

// Candidate method: _kcf = decodeSpecific

// 854 obf: bootstrap.ge.<init>
// 854 obf: bootstrap.ge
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
    this.field_3475 = 1;
    this.field_3476 = false;
    BrowserRuntime.method_16(this, Component, arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9 as (arg0: number) => void, arg10);
} as {
    // 854 obf: bootstrap.ge.<init>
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

    // 854 obf: bootstrap.ge.<init>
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
    // 854 obf: bootstrap.ge.prototype
    prototype: Pick<Line, 'method_2699' | 'method_3012' | 'method_3014' | 'method_3078' | 'method_3079' | 'method_3080' | 'method_3081'>;
};
BrowserRuntime.method_15(Component, Line);
// 854 obf: bootstrap.ge
class LineMethods {
    // 854 obf: bootstrap.ge._kcf
    method_2699(
        this: Line,
        arg0: {
            // 854 obf: bootstrap._jef
            g1: () => number;

            // 854 obf: bootstrap._jen
            g4: () => number;
        },
        arg1?: unknown,
        arg2?: unknown,
        arg3?: unknown
    ): { field_1551: number; alpha: number } {
        this.field_3475 = arg0.g1();
        const var1 = arg0.g4();
        this.field_3476 = arg0.g1() === 1;
        return {
            field_1551: var1,
            alpha: 255
        };
    }

    // 854 obf: bootstrap.ge._kau
    method_3012(this: Line, arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number): void {
        this.method_2620(arg0, arg1, arg2, arg3, arg4);
    }

    // 854 obf: bootstrap.ge._kcd
    method_3014(this: Line): void {
        this.field_3475 = 1;
        this.field_3476 = false;
        this.method_2621();
    }

    // 854 obf: bootstrap.ge._qnq
    method_3078(this: Line): number {
        return this.field_3475;
    }

    // 854 obf: bootstrap.ge._qns
    method_3079(this: Line, arg0: number): void {
        this.field_3475 = arg0;
    }

    // 854 obf: bootstrap.ge._qnt
    method_3080(this: Line): boolean {
        return this.field_3476;
    }

    // 854 obf: bootstrap.ge._qnv
    method_3081(this: Line, arg0: boolean): void {
        this.field_3476 = arg0;
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(Line.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
