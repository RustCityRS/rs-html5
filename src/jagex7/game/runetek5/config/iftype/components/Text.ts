import { BrowserRuntime } from '../../../../../core/platform/BrowserRuntime';

import type { Packet } from '../../../../../bytepacking/Packet';
import { Component } from '../Component';

// 822 obf: bootstrap.bvz
export interface Text extends Component {
    // 822 obf: bootstrap.bvz._jxk
    method_2862(arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number): void;

    // 822 obf: bootstrap.bvz._jxl
    method_2863(): void;

    // 822 obf: bootstrap.bvz._jys
    method_2864(): void;

    // 822 obf: bootstrap.bvz._jyu
    method_2861(arg0: Packet, arg1: number, arg2?: unknown, arg3?: unknown): { field_3200: number; alpha: number };

    // 822 obf: bootstrap.bvz._mpd
    method_3199(): number;

    // 822 obf: bootstrap.bvz._mpe
    method_3200(arg0: number): void;

    // 822 obf: bootstrap.bvz._mpf
    method_3201(): boolean;

    // 822 obf: bootstrap.bvz._mph
    method_3202(arg0: boolean): void;

    // 822 obf: bootstrap.bvz._hof
    method_2856(): string;

    // 822 obf: bootstrap.bvz._hod
    method_2855(arg0: string): void;

    // 822 obf: bootstrap.bvz._mpj
    method_3203(): number;

    // 822 obf: bootstrap.bvz._mpl
    method_3204(arg0: number): void;

    // 822 obf: bootstrap.bvz._mpm
    method_3205(): number;

    // 822 obf: bootstrap.bvz._mpn
    method_3206(arg0: number): void;

    // 822 obf: bootstrap.bvz._mpp
    method_3207(): number;

    // 822 obf: bootstrap.bvz._mpq
    method_3208(arg0: number): void;

    // 822 obf: bootstrap.bvz._mpr
    method_3209(): boolean;

    // 822 obf: bootstrap.bvz._mps
    method_3210(arg0: boolean): void;

    // 822 obf: bootstrap.bvz._mpt
    method_3211(): number;

    // 822 obf: bootstrap.bvz._mpu
    method_3212(arg0: number): void;

    // 822 obf: bootstrap.bvz._mpw
    method_3213(arg0: unknown): void;

    // 822 obf: bootstrap.bvz._mpz
    method_3214(): unknown;

    // 822 obf: bootstrap.bvz._hoh
    method_2857(): number;

    // 822 obf: bootstrap.bvz._jzu
    method_2896(arg0: number): void;

    // 822 obf: bootstrap.bvz._jzw
    method_2897(): number;

    // 822 obf: bootstrap.bvz._jzy
    method_2898(arg0: number): void;

    // 822 obf: bootstrap.bvz._zi
    method_783(arg0: {
        // 822 obf: bootstrap._zi
        method_783: (arg0: number) => unknown;
    }): unknown;
    // 822 obf: bootstrap.bvz._mop
    field_3445: number;
    // 822 obf: bootstrap.bvz._mor
    field_3446: boolean;
    // 822 obf: bootstrap.bvz._mos
    field_3447: string;
    // 822 obf: bootstrap.bvz._mot
    field_3448: number;
    // 822 obf: bootstrap.bvz._mov
    field_3449: number;
    // 822 obf: bootstrap.bvz._mox
    field_3450: number;
    // 822 obf: bootstrap.bvz._moy
    field_3451: boolean;
    // 822 obf: bootstrap.bvz._mpa
    field_3452: number;
    // 822 obf: bootstrap.bvz._mpb
    field_3453: boolean;
    // 822 obf: bootstrap.bvz._jxz
    field_3234: number;
    // 822 obf: bootstrap.bvz._jyb
    field_3235: number;
    // 822 obf: bootstrap.bvz._jyf
    field_3236: boolean;
    // 822 obf: bootstrap.bvz._mpx
    field_3454: unknown;
}

// 822 obf: bootstrap.bvz

// Candidate method: _jyu = decodeSpecific

// 822 obf: bootstrap.bvz.<init>
// 822 obf: bootstrap.bvz
export const Text = function TextInitializer(
    this: Text,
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
    this.method_2863();
    BrowserRuntime.method_16(this, Component, arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9 as (arg0: number) => void, arg10);
} as {
    // 822 obf: bootstrap.bvz.<init>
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
    ): Text;

    // 822 obf: bootstrap.bvz.<init>
    (
        this: Text,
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
    // 822 obf: bootstrap.bvz.prototype
    prototype: Pick<
        Text,
        | 'method_2862'
        | 'method_2863'
        | 'method_2864'
        | 'method_2861'
        | 'method_3199'
        | 'method_3200'
        | 'method_3201'
        | 'method_3202'
        | 'method_2856'
        | 'method_2855'
        | 'method_3203'
        | 'method_3204'
        | 'method_3205'
        | 'method_3206'
        | 'method_3207'
        | 'method_3208'
        | 'method_3209'
        | 'method_3210'
        | 'method_3211'
        | 'method_3212'
        | 'method_3213'
        | 'method_3214'
        | 'method_2857'
        | 'method_2896'
        | 'method_2897'
        | 'method_2898'
        | 'method_783'
    >;
};
BrowserRuntime.method_15(Component, Text);
// 822 obf: bootstrap.bvz
class TextMethods {
    // 822 obf: bootstrap.bvz._jxk
    method_2862(this: Text, arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number): void {
        this.method_2784(arg0, arg1, arg2, arg3, arg4);
    }

    // 822 obf: bootstrap.bvz._jxl
    method_2863(this: Text): void {
        this.field_3445 = -1;
        this.field_3446 = true;
        this.field_3447 = '';
        this.field_3448 = 0;
        this.field_3449 = 0;
        this.field_3450 = 0;
        this.field_3451 = false;
        this.field_3452 = 0;
        this.field_3453 = false;
        this.field_3234 = -1;
        this.field_3235 = 0;
        this.field_3236 = false;
    }

    // 822 obf: bootstrap.bvz._jys
    method_2864(this: Text): void {
        this.method_2863();
        this.method_2785();
    }

    // 822 obf: bootstrap.bvz._jyu
    method_2861(this: Text, arg0: Packet, arg1: number, arg2?: unknown, arg3?: unknown): { field_3200: number; alpha: number } {
        this.field_3445 = arg0.gSmart2or4null();
        if (arg1 >= 2) {
            this.field_3446 = arg0.g1() === 1;
        }
        this.field_3447 = arg0.method_841();
        this.field_3448 = arg0.g1();
        this.field_3449 = arg0.g1();
        this.field_3450 = arg0.g1();
        this.field_3451 = arg0.g1() === 1;
        const var1 = arg0.g4();
        const var2 = 255 - arg0.g1();
        if (arg1 >= 0) {
            this.field_3452 = arg0.g1();
        }
        return {
            field_3200: var1,
            alpha: var2
        };
    }

    // 822 obf: bootstrap.bvz._mpd
    method_3199(this: Text): number {
        return this.field_3445;
    }

    // 822 obf: bootstrap.bvz._mpe
    method_3200(this: Text, arg0: number): void {
        this.field_3445 = arg0;
    }

    // 822 obf: bootstrap.bvz._mpf
    method_3201(this: Text): boolean {
        return this.field_3446;
    }

    // 822 obf: bootstrap.bvz._mph
    method_3202(this: Text, arg0: boolean): void {
        this.field_3446 = arg0;
    }

    // 822 obf: bootstrap.bvz._hof
    method_2856(this: Text): string {
        return this.field_3447;
    }

    // 822 obf: bootstrap.bvz._hod
    method_2855(this: Text, arg0: string): void {
        this.field_3447 = arg0;
    }

    // 822 obf: bootstrap.bvz._mpj
    method_3203(this: Text): number {
        return this.field_3448;
    }

    // 822 obf: bootstrap.bvz._mpl
    method_3204(this: Text, arg0: number): void {
        this.field_3448 = arg0;
    }

    // 822 obf: bootstrap.bvz._mpm
    method_3205(this: Text): number {
        return this.field_3449;
    }

    // 822 obf: bootstrap.bvz._mpn
    method_3206(this: Text, arg0: number): void {
        this.field_3449 = arg0;
    }

    // 822 obf: bootstrap.bvz._mpp
    method_3207(this: Text): number {
        return this.field_3450;
    }

    // 822 obf: bootstrap.bvz._mpq
    method_3208(this: Text, arg0: number): void {
        this.field_3450 = arg0;
    }

    // 822 obf: bootstrap.bvz._mpr
    method_3209(this: Text): boolean {
        return this.field_3451;
    }

    // 822 obf: bootstrap.bvz._mps
    method_3210(this: Text, arg0: boolean): void {
        this.field_3451 = arg0;
    }

    // 822 obf: bootstrap.bvz._mpt
    method_3211(this: Text): number {
        return this.field_3452;
    }

    // 822 obf: bootstrap.bvz._mpu
    method_3212(this: Text, arg0: number): void {
        this.field_3452 = arg0;
    }

    // 822 obf: bootstrap.bvz._mpw
    method_3213(this: Text, arg0: unknown): void {
        this.field_3454 = arg0;
    }

    // 822 obf: bootstrap.bvz._mpz
    method_3214(this: Text): unknown {
        return this.field_3454;
    }

    // 822 obf: bootstrap.bvz._hoh
    method_2857(this: Text): number {
        return this.field_3234;
    }

    // 822 obf: bootstrap.bvz._jzu
    method_2896(this: Text, arg0: number): void {
        this.field_3234 = arg0;
    }

    // 822 obf: bootstrap.bvz._jzw
    method_2897(this: Text): number {
        return this.field_3235;
    }

    // 822 obf: bootstrap.bvz._jzy
    method_2898(this: Text, arg0: number): void {
        this.field_3235 = arg0;
    }

    // 822 obf: bootstrap.bvz._zi
    method_783(
        this: Text,
        arg0: {
            // 822 obf: bootstrap._zi
            method_783: (arg0: number) => unknown;
        }
    ): unknown {
        return arg0.method_783(this.field_3445);
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(Text.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
