import { BrowserRuntime } from '../../../../../core/platform/BrowserRuntime';

import type { Packet } from '../../../../../bytepacking/Packet';
import { Component } from '../Component';

// 831 obf: bootstrap.bav
export interface Text extends Component {
    // 831 obf: bootstrap.bav._kdg
    method_2504(arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number): void;

    // 831 obf: bootstrap.bav._kdi
    method_2505(): void;

    // 831 obf: bootstrap.bav._keu
    method_2506(): void;

    // 831 obf: bootstrap.bav._kev
    method_2310(arg0: Packet, arg1: number, arg2?: unknown, arg3?: unknown): { field_2784: number; alpha: number };

    // 831 obf: bootstrap.bav._mvr
    method_3232(): number;

    // 831 obf: bootstrap.bav._mvs
    method_3233(arg0: number): void;

    // 831 obf: bootstrap.bav._mvu
    method_3234(): boolean;

    // 831 obf: bootstrap.bav._mvv
    method_3235(arg0: boolean): void;

    // 831 obf: bootstrap.bav._hqf
    method_2302(): string;

    // 831 obf: bootstrap.bav._hqe
    method_2301(arg0: string): void;

    // 831 obf: bootstrap.bav._mvx
    method_3236(): number;

    // 831 obf: bootstrap.bav._mvy
    method_3237(arg0: number): void;

    // 831 obf: bootstrap.bav._mwa
    method_3238(): number;

    // 831 obf: bootstrap.bav._mwc
    method_3239(arg0: number): void;

    // 831 obf: bootstrap.bav._mwd
    method_3240(): number;

    // 831 obf: bootstrap.bav._mwe
    method_3241(arg0: number): void;

    // 831 obf: bootstrap.bav._mwg
    method_3242(): boolean;

    // 831 obf: bootstrap.bav._mwi
    method_3243(arg0: boolean): void;

    // 831 obf: bootstrap.bav._mwk
    method_3244(): number;

    // 831 obf: bootstrap.bav._mwl
    method_3245(arg0: number): void;

    // 831 obf: bootstrap.bav._mwn
    method_3246(arg0: unknown): void;

    // 831 obf: bootstrap.bav._mwq
    method_3247(): unknown;

    // 831 obf: bootstrap.bav._hqg
    method_2303(): number;

    // 831 obf: bootstrap.bav._kfu
    method_2522(arg0: number): void;

    // 831 obf: bootstrap.bav._kfv
    method_2523(): number;

    // 831 obf: bootstrap.bav._kfw
    method_2524(arg0: number): void;

    // 831 obf: bootstrap.bav._baa
    method_1406(arg0: {
        // 831 obf: bootstrap._baa
        method_1406: (arg0: number) => unknown;
    }): unknown;
    // 831 obf: bootstrap.bav._mvd
    field_3654: number;
    // 831 obf: bootstrap.bav._mve
    field_3655: boolean;
    // 831 obf: bootstrap.bav._mvg
    field_3656: string;
    // 831 obf: bootstrap.bav._mvh
    field_3657: number;
    // 831 obf: bootstrap.bav._mvi
    field_3658: number;
    // 831 obf: bootstrap.bav._mvk
    field_3659: number;
    // 831 obf: bootstrap.bav._mvl
    field_3660: boolean;
    // 831 obf: bootstrap.bav._mvn
    field_3661: number;
    // 831 obf: bootstrap.bav._mvp
    field_3662: boolean;
    // 831 obf: bootstrap.bav._kea
    field_3000: number;
    // 831 obf: bootstrap.bav._keb
    field_3001: number;
    // 831 obf: bootstrap.bav._keg
    field_3003: boolean;
    // 831 obf: bootstrap.bav._mwo
    field_3663: unknown;
}

// 831 obf: bootstrap.bav

// Candidate method: _kev = decodeSpecific

// 831 obf: bootstrap.bav.<init>
// 831 obf: bootstrap.bav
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
    this.method_2505();
    BrowserRuntime.method_36(this, Component, arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9 as (arg0: number) => void, arg10);
} as {
    // 831 obf: bootstrap.bav.<init>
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

    // 831 obf: bootstrap.bav.<init>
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
    // 831 obf: bootstrap.bav.prototype
    prototype: Pick<
        Text,
        | 'method_2504'
        | 'method_2505'
        | 'method_2506'
        | 'method_2310'
        | 'method_3232'
        | 'method_3233'
        | 'method_3234'
        | 'method_3235'
        | 'method_2302'
        | 'method_2301'
        | 'method_3236'
        | 'method_3237'
        | 'method_3238'
        | 'method_3239'
        | 'method_3240'
        | 'method_3241'
        | 'method_3242'
        | 'method_3243'
        | 'method_3244'
        | 'method_3245'
        | 'method_3246'
        | 'method_3247'
        | 'method_2303'
        | 'method_2522'
        | 'method_2523'
        | 'method_2524'
        | 'method_1406'
    >;
};
BrowserRuntime.method_35(Component, Text);
// 831 obf: bootstrap.bav
class TextMethods {
    // 831 obf: bootstrap.bav._kdg
    method_2504(this: Text, arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number): void {
        this.method_2229(arg0, arg1, arg2, arg3, arg4);
    }

    // 831 obf: bootstrap.bav._kdi
    method_2505(this: Text): void {
        this.field_3654 = -1;
        this.field_3655 = true;
        this.field_3656 = '';
        this.field_3657 = 0;
        this.field_3658 = 0;
        this.field_3659 = 0;
        this.field_3660 = false;
        this.field_3661 = 0;
        this.field_3662 = false;
        this.field_3000 = -1;
        this.field_3001 = 0;
        this.field_3003 = false;
    }

    // 831 obf: bootstrap.bav._keu
    method_2506(this: Text): void {
        this.method_2505();
        this.method_2230();
    }

    // 831 obf: bootstrap.bav._kev
    method_2310(this: Text, arg0: Packet, arg1: number, arg2?: unknown, arg3?: unknown): { field_2784: number; alpha: number } {
        this.field_3654 = arg0.gSmart2or4null();
        if (arg1 >= 2) {
            this.field_3655 = arg0.g1() === 1;
        }
        this.field_3656 = arg0.method_241();
        this.field_3657 = arg0.g1();
        this.field_3658 = arg0.g1();
        this.field_3659 = arg0.g1();
        this.field_3660 = arg0.g1() === 1;
        const var1 = arg0.g4();
        const var2 = 255 - arg0.g1();
        if (arg1 >= 0) {
            this.field_3661 = arg0.g1();
        }
        return {
            field_2784: var1,
            alpha: var2
        };
    }

    // 831 obf: bootstrap.bav._mvr
    method_3232(this: Text): number {
        return this.field_3654;
    }

    // 831 obf: bootstrap.bav._mvs
    method_3233(this: Text, arg0: number): void {
        this.field_3654 = arg0;
    }

    // 831 obf: bootstrap.bav._mvu
    method_3234(this: Text): boolean {
        return this.field_3655;
    }

    // 831 obf: bootstrap.bav._mvv
    method_3235(this: Text, arg0: boolean): void {
        this.field_3655 = arg0;
    }

    // 831 obf: bootstrap.bav._hqf
    method_2302(this: Text): string {
        return this.field_3656;
    }

    // 831 obf: bootstrap.bav._hqe
    method_2301(this: Text, arg0: string): void {
        this.field_3656 = arg0;
    }

    // 831 obf: bootstrap.bav._mvx
    method_3236(this: Text): number {
        return this.field_3657;
    }

    // 831 obf: bootstrap.bav._mvy
    method_3237(this: Text, arg0: number): void {
        this.field_3657 = arg0;
    }

    // 831 obf: bootstrap.bav._mwa
    method_3238(this: Text): number {
        return this.field_3658;
    }

    // 831 obf: bootstrap.bav._mwc
    method_3239(this: Text, arg0: number): void {
        this.field_3658 = arg0;
    }

    // 831 obf: bootstrap.bav._mwd
    method_3240(this: Text): number {
        return this.field_3659;
    }

    // 831 obf: bootstrap.bav._mwe
    method_3241(this: Text, arg0: number): void {
        this.field_3659 = arg0;
    }

    // 831 obf: bootstrap.bav._mwg
    method_3242(this: Text): boolean {
        return this.field_3660;
    }

    // 831 obf: bootstrap.bav._mwi
    method_3243(this: Text, arg0: boolean): void {
        this.field_3660 = arg0;
    }

    // 831 obf: bootstrap.bav._mwk
    method_3244(this: Text): number {
        return this.field_3661;
    }

    // 831 obf: bootstrap.bav._mwl
    method_3245(this: Text, arg0: number): void {
        this.field_3661 = arg0;
    }

    // 831 obf: bootstrap.bav._mwn
    method_3246(this: Text, arg0: unknown): void {
        this.field_3663 = arg0;
    }

    // 831 obf: bootstrap.bav._mwq
    method_3247(this: Text): unknown {
        return this.field_3663;
    }

    // 831 obf: bootstrap.bav._hqg
    method_2303(this: Text): number {
        return this.field_3000;
    }

    // 831 obf: bootstrap.bav._kfu
    method_2522(this: Text, arg0: number): void {
        this.field_3000 = arg0;
    }

    // 831 obf: bootstrap.bav._kfv
    method_2523(this: Text): number {
        return this.field_3001;
    }

    // 831 obf: bootstrap.bav._kfw
    method_2524(this: Text, arg0: number): void {
        this.field_3001 = arg0;
    }

    // 831 obf: bootstrap.bav._baa
    method_1406(
        this: Text,
        arg0: {
            // 831 obf: bootstrap._baa
            method_1406: (arg0: number) => unknown;
        }
    ): unknown {
        return arg0.method_1406(this.field_3654);
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(Text.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
