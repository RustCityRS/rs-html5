import { BrowserRuntime } from '../../../../../core/platform/BrowserRuntime';

import type { Packet } from '../../../../../bytepacking/Packet';
import { Component } from '../Component';

// 789 obf: bootstrap.baz
export interface Line extends Component {
    // 789 obf: bootstrap.baz._jun
    method_2629(
        arg0: {
            // 789 obf: bootstrap._ivn
            g1: () => number;

            // 789 obf: bootstrap._ivt
            g4: () => number;
        },
        arg1?: unknown,
        arg2?: unknown,
        arg3?: unknown
    ): { field_3034: number; alpha: number };

    // 789 obf: bootstrap.baz._jta
    method_3058(arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number): void;

    // 789 obf: bootstrap.baz._jul
    method_3060(): void;

    // 789 obf: bootstrap.baz._pvs
    method_3453(): number;

    // 789 obf: bootstrap.baz._pvu
    method_3454(arg0: number): void;

    // 789 obf: bootstrap.baz._pvw
    method_3455(): boolean;

    // 789 obf: bootstrap.baz._pvy
    method_3456(arg0: boolean): void;
    // 789 obf: bootstrap.baz._pvp
    field_3789: number;
    // 789 obf: bootstrap.baz._pvr
    field_3790: boolean;
}

// 789 obf: bootstrap.baz

// Candidate method: _jun = decodeSpecific

// 789 obf: bootstrap.baz.<init>
// 789 obf: bootstrap.baz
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
    this.field_3789 = 1;
    this.field_3790 = false;
    BrowserRuntime.method_36(this, Component, arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9 as (arg0: number) => void, arg10);
} as {
    // 789 obf: bootstrap.baz.<init>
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

    // 789 obf: bootstrap.baz.<init>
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
    // 789 obf: bootstrap.baz.prototype
    prototype: Pick<Line, 'method_2629' | 'method_3058' | 'method_3060' | 'method_3453' | 'method_3454' | 'method_3455' | 'method_3456'>;
};
BrowserRuntime.method_35(Component, Line);
// 789 obf: bootstrap.baz
class LineMethods {
    // 789 obf: bootstrap.baz._jun
    method_2629(
        this: Line,
        arg0: {
            // 789 obf: bootstrap._ivn
            g1: () => number;

            // 789 obf: bootstrap._ivt
            g4: () => number;
        },
        arg1?: unknown,
        arg2?: unknown,
        arg3?: unknown
    ): { field_3034: number; alpha: number } {
        this.field_3789 = arg0.g1();
        const var1 = arg0.g4();
        this.field_3790 = arg0.g1() === 1;
        return {
            field_3034: var1,
            alpha: 255
        };
    }

    // 789 obf: bootstrap.baz._jta
    method_3058(this: Line, arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number): void {
        this.method_2560(arg0, arg1, arg2, arg3, arg4);
    }

    // 789 obf: bootstrap.baz._jul
    method_3060(this: Line): void {
        this.field_3789 = 1;
        this.field_3790 = false;
        this.method_2561();
    }

    // 789 obf: bootstrap.baz._pvs
    method_3453(this: Line): number {
        return this.field_3789;
    }

    // 789 obf: bootstrap.baz._pvu
    method_3454(this: Line, arg0: number): void {
        this.field_3789 = arg0;
    }

    // 789 obf: bootstrap.baz._pvw
    method_3455(this: Line): boolean {
        return this.field_3790;
    }

    // 789 obf: bootstrap.baz._pvy
    method_3456(this: Line, arg0: boolean): void {
        this.field_3790 = arg0;
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(Line.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
