import { BrowserRuntime } from '../../../../../core/platform/BrowserRuntime';

import type { Packet } from '../../../../../bytepacking/Packet';
import { Component } from '../Component';

// 855 obf: bootstrap.bwc
export interface Text extends Component {
    // 855 obf: bootstrap.bwc._kbe
    method_2221(arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number): void;

    // 855 obf: bootstrap.bwc._kbf
    method_2222(): void;

    // 855 obf: bootstrap.bwc._kco
    method_2223(): void;

    // 855 obf: bootstrap.bwc._kcp
    method_2177(arg0: Packet, arg1: number, arg2?: unknown, arg3?: unknown): { field_2390: number; alpha: number };

    // 855 obf: bootstrap.bwc._muc
    method_3214(): number;

    // 855 obf: bootstrap.bwc._mud
    method_3215(arg0: number): void;

    // 855 obf: bootstrap.bwc._mue
    method_3216(): boolean;

    // 855 obf: bootstrap.bwc._mug
    method_3217(arg0: boolean): void;

    // 855 obf: bootstrap.bwc._hox
    method_2171(): string;

    // 855 obf: bootstrap.bwc._how
    method_2170(arg0: string): void;

    // 855 obf: bootstrap.bwc._muh
    method_3218(): number;

    // 855 obf: bootstrap.bwc._muj
    method_3219(arg0: number): void;

    // 855 obf: bootstrap.bwc._muk
    method_3220(): number;

    // 855 obf: bootstrap.bwc._mum
    method_3221(arg0: number): void;

    // 855 obf: bootstrap.bwc._mun
    method_3222(): number;

    // 855 obf: bootstrap.bwc._mup
    method_3223(arg0: number): void;

    // 855 obf: bootstrap.bwc._muq
    method_3224(): boolean;

    // 855 obf: bootstrap.bwc._mur
    method_3225(arg0: boolean): void;

    // 855 obf: bootstrap.bwc._mut
    method_3226(): number;

    // 855 obf: bootstrap.bwc._muv
    method_3227(arg0: number): void;

    // 855 obf: bootstrap.bwc._muw
    method_3228(arg0: unknown): void;

    // 855 obf: bootstrap.bwc._muz
    method_3229(): unknown;

    // 855 obf: bootstrap.bwc._hoy
    method_1259(): number;

    // 855 obf: bootstrap.bwc._kdo
    method_2240(arg0: number): void;

    // 855 obf: bootstrap.bwc._kdp
    method_2241(): number;

    // 855 obf: bootstrap.bwc._kdr
    method_2242(arg0: number): void;

    // 855 obf: bootstrap.bwc._zk
    method_1200(arg0: {
        // 855 obf: bootstrap._zk
        method_1200: (arg0: number) => unknown;
    }): unknown;
    // 855 obf: bootstrap.bwc._mto
    field_3433: number;
    // 855 obf: bootstrap.bwc._mtq
    field_3434: boolean;
    // 855 obf: bootstrap.bwc._mts
    field_3435: string;
    // 855 obf: bootstrap.bwc._mtu
    field_3436: number;
    // 855 obf: bootstrap.bwc._mtw
    field_3437: number;
    // 855 obf: bootstrap.bwc._mtx
    field_3438: number;
    // 855 obf: bootstrap.bwc._mty
    field_3439: boolean;
    // 855 obf: bootstrap.bwc._mtz
    field_3440: number;
    // 855 obf: bootstrap.bwc._mub
    field_3441: boolean;
    // 855 obf: bootstrap.bwc._kbv
    field_2447: number;
    // 855 obf: bootstrap.bwc._kbx
    field_2448: number;
    // 855 obf: bootstrap.bwc._kcb
    field_2450: boolean;
    // 855 obf: bootstrap.bwc._muy
    field_3442: unknown;
}

// 855 obf: bootstrap.bwc

// Candidate method: _kcp = decodeSpecific

// 855 obf: bootstrap.bwc.<init>
// 855 obf: bootstrap.bwc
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
    this.method_2222();
    BrowserRuntime.method_16(this, Component, arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9 as (arg0: number) => void, arg10);
} as {
    // 855 obf: bootstrap.bwc.<init>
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

    // 855 obf: bootstrap.bwc.<init>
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
    // 855 obf: bootstrap.bwc.prototype
    prototype: Pick<
        Text,
        | 'method_2221'
        | 'method_2222'
        | 'method_2223'
        | 'method_2177'
        | 'method_3214'
        | 'method_3215'
        | 'method_3216'
        | 'method_3217'
        | 'method_2171'
        | 'method_2170'
        | 'method_3218'
        | 'method_3219'
        | 'method_3220'
        | 'method_3221'
        | 'method_3222'
        | 'method_3223'
        | 'method_3224'
        | 'method_3225'
        | 'method_3226'
        | 'method_3227'
        | 'method_3228'
        | 'method_3229'
        | 'method_1259'
        | 'method_2240'
        | 'method_2241'
        | 'method_2242'
        | 'method_1200'
    >;
};
BrowserRuntime.method_15(Component, Text);
// 855 obf: bootstrap.bwc
class TextMethods {
    // 855 obf: bootstrap.bwc._kbe
    method_2221(this: Text, arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number): void {
        this.method_2105(arg0, arg1, arg2, arg3, arg4);
    }

    // 855 obf: bootstrap.bwc._kbf
    method_2222(this: Text): void {
        this.field_3433 = -1;
        this.field_3434 = true;
        this.field_3435 = '';
        this.field_3436 = 0;
        this.field_3437 = 0;
        this.field_3438 = 0;
        this.field_3439 = false;
        this.field_3440 = 0;
        this.field_3441 = false;
        this.field_2447 = -1;
        this.field_2448 = 0;
        this.field_2450 = false;
    }

    // 855 obf: bootstrap.bwc._kco
    method_2223(this: Text): void {
        this.method_2222();
        this.method_2106();
    }

    // 855 obf: bootstrap.bwc._kcp
    method_2177(this: Text, arg0: Packet, arg1: number, arg2?: unknown, arg3?: unknown): { field_2390: number; alpha: number } {
        this.field_3433 = arg0.gSmart2or4null();
        if (arg1 >= 2) {
            this.field_3434 = arg0.g1() === 1;
        }
        this.field_3435 = arg0.method_661();
        this.field_3436 = arg0.g1();
        this.field_3437 = arg0.g1();
        this.field_3438 = arg0.g1();
        this.field_3439 = arg0.g1() === 1;
        const var1 = arg0.g4();
        const var2 = 255 - arg0.g1();
        if (arg1 >= 0) {
            this.field_3440 = arg0.g1();
        }
        return {
            field_2390: var1,
            alpha: var2
        };
    }

    // 855 obf: bootstrap.bwc._muc
    method_3214(this: Text): number {
        return this.field_3433;
    }

    // 855 obf: bootstrap.bwc._mud
    method_3215(this: Text, arg0: number): void {
        this.field_3433 = arg0;
    }

    // 855 obf: bootstrap.bwc._mue
    method_3216(this: Text): boolean {
        return this.field_3434;
    }

    // 855 obf: bootstrap.bwc._mug
    method_3217(this: Text, arg0: boolean): void {
        this.field_3434 = arg0;
    }

    // 855 obf: bootstrap.bwc._hox
    method_2171(this: Text): string {
        return this.field_3435;
    }

    // 855 obf: bootstrap.bwc._how
    method_2170(this: Text, arg0: string): void {
        this.field_3435 = arg0;
    }

    // 855 obf: bootstrap.bwc._muh
    method_3218(this: Text): number {
        return this.field_3436;
    }

    // 855 obf: bootstrap.bwc._muj
    method_3219(this: Text, arg0: number): void {
        this.field_3436 = arg0;
    }

    // 855 obf: bootstrap.bwc._muk
    method_3220(this: Text): number {
        return this.field_3437;
    }

    // 855 obf: bootstrap.bwc._mum
    method_3221(this: Text, arg0: number): void {
        this.field_3437 = arg0;
    }

    // 855 obf: bootstrap.bwc._mun
    method_3222(this: Text): number {
        return this.field_3438;
    }

    // 855 obf: bootstrap.bwc._mup
    method_3223(this: Text, arg0: number): void {
        this.field_3438 = arg0;
    }

    // 855 obf: bootstrap.bwc._muq
    method_3224(this: Text): boolean {
        return this.field_3439;
    }

    // 855 obf: bootstrap.bwc._mur
    method_3225(this: Text, arg0: boolean): void {
        this.field_3439 = arg0;
    }

    // 855 obf: bootstrap.bwc._mut
    method_3226(this: Text): number {
        return this.field_3440;
    }

    // 855 obf: bootstrap.bwc._muv
    method_3227(this: Text, arg0: number): void {
        this.field_3440 = arg0;
    }

    // 855 obf: bootstrap.bwc._muw
    method_3228(this: Text, arg0: unknown): void {
        this.field_3442 = arg0;
    }

    // 855 obf: bootstrap.bwc._muz
    method_3229(this: Text): unknown {
        return this.field_3442;
    }

    // 855 obf: bootstrap.bwc._hoy
    method_1259(this: Text): number {
        return this.field_2447;
    }

    // 855 obf: bootstrap.bwc._kdo
    method_2240(this: Text, arg0: number): void {
        this.field_2447 = arg0;
    }

    // 855 obf: bootstrap.bwc._kdp
    method_2241(this: Text): number {
        return this.field_2448;
    }

    // 855 obf: bootstrap.bwc._kdr
    method_2242(this: Text, arg0: number): void {
        this.field_2448 = arg0;
    }

    // 855 obf: bootstrap.bwc._zk
    method_1200(
        this: Text,
        arg0: {
            // 855 obf: bootstrap._zk
            method_1200: (arg0: number) => unknown;
        }
    ): unknown {
        return arg0.method_1200(this.field_3433);
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(Text.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
