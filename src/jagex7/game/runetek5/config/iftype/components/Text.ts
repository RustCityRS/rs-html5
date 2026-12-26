import { BrowserRuntime } from '../../../../../core/platform/BrowserRuntime';

import type { Packet } from '../../../../../bytepacking/Packet';
import { Component } from '../Component';

// 789 obf: bootstrap.ck
export interface Text extends Component {
    // 789 obf: bootstrap.ck._jta
    method_3058(arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number): void;

    // 789 obf: bootstrap.ck._jtb
    method_3059(): void;

    // 789 obf: bootstrap.ck._jul
    method_3060(): void;

    // 789 obf: bootstrap.ck._jun
    method_2629(arg0: Packet, arg1: number, arg2?: unknown, arg3?: unknown): { field_3034: number; alpha: number };

    // 789 obf: bootstrap.ck._mke
    method_3457(): number;

    // 789 obf: bootstrap.ck._mkg
    method_2136(arg0: number): void;

    // 789 obf: bootstrap.ck._mki
    method_3458(): boolean;

    // 789 obf: bootstrap.ck._mkj
    method_2140(arg0: boolean): void;

    // 789 obf: bootstrap.ck._hko
    method_2624(): string;

    // 789 obf: bootstrap.ck._hkn
    method_2112(arg0: string): void;

    // 789 obf: bootstrap.ck._mkl
    method_3459(): number;

    // 789 obf: bootstrap.ck._mkn
    method_3460(arg0: number): void;

    // 789 obf: bootstrap.ck._mko
    method_3461(): number;

    // 789 obf: bootstrap.ck._mkp
    method_3462(arg0: number): void;

    // 789 obf: bootstrap.ck._mkq
    method_3463(): number;

    // 789 obf: bootstrap.ck._mks
    method_3464(arg0: number): void;

    // 789 obf: bootstrap.ck._mku
    method_3465(): boolean;

    // 789 obf: bootstrap.ck._mkw
    method_3466(arg0: boolean): void;

    // 789 obf: bootstrap.ck._mky
    method_3467(): number;

    // 789 obf: bootstrap.ck._mkz
    method_3468(arg0: number): void;

    // 789 obf: bootstrap.ck._mla
    method_2141(arg0: unknown): void;

    // 789 obf: bootstrap.ck._mle
    method_3469(): unknown;

    // 789 obf: bootstrap.ck._hkq
    method_2123(): number;

    // 789 obf: bootstrap.ck._jvk
    method_2131(arg0: number): void;

    // 789 obf: bootstrap.ck._jvl
    method_3075(): number;

    // 789 obf: bootstrap.ck._jvn
    method_2132(arg0: number): void;

    // 789 obf: bootstrap.ck._jwn
    method_3092(): number;

    // 789 obf: bootstrap.ck._jwo
    method_2137(arg0: number): void;

    // 789 obf: bootstrap.ck._yw
    method_924(arg0: {
        // 789 obf: bootstrap._yw
        method_924: (arg0: number) => unknown;
    }): unknown;
    // 789 obf: bootstrap.ck._mjp
    field_3791: number;
    // 789 obf: bootstrap.ck._mjr
    field_3792: boolean;
    // 789 obf: bootstrap.ck._mjt
    field_3793: string;
    // 789 obf: bootstrap.ck._mju
    field_3794: number;
    // 789 obf: bootstrap.ck._mjv
    field_3795: number;
    // 789 obf: bootstrap.ck._mjw
    field_3796: number;
    // 789 obf: bootstrap.ck._mjy
    field_3797: boolean;
    // 789 obf: bootstrap.ck._mka
    field_3798: number;
    // 789 obf: bootstrap.ck._mkc
    field_3799: boolean;
    // 789 obf: bootstrap.ck._jts
    field_3367: number;
    // 789 obf: bootstrap.ck._jtu
    field_3368: number;
    // 789 obf: bootstrap.ck._jty
    field_3370: boolean;
    // 789 obf: bootstrap.ck._juk
    field_3377: number;
    // 789 obf: bootstrap.ck._mlc
    field_3800: unknown;
}

// 789 obf: bootstrap.ck

// Candidate method: _jun = decodeSpecific

// 789 obf: bootstrap.ck.<init>
// 789 obf: bootstrap.ck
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
    this.method_3059();
    BrowserRuntime.method_36(this, Component, arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9 as (arg0: number) => void, arg10);
} as {
    // 789 obf: bootstrap.ck.<init>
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

    // 789 obf: bootstrap.ck.<init>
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
    // 789 obf: bootstrap.ck.prototype
    prototype: Pick<
        Text,
        | 'method_3058'
        | 'method_3059'
        | 'method_3060'
        | 'method_2629'
        | 'method_3457'
        | 'method_2136'
        | 'method_3458'
        | 'method_2140'
        | 'method_2624'
        | 'method_2112'
        | 'method_3459'
        | 'method_3460'
        | 'method_3461'
        | 'method_3462'
        | 'method_3463'
        | 'method_3464'
        | 'method_3465'
        | 'method_3466'
        | 'method_3467'
        | 'method_3468'
        | 'method_2141'
        | 'method_3469'
        | 'method_2123'
        | 'method_2131'
        | 'method_3075'
        | 'method_2132'
        | 'method_3092'
        | 'method_2137'
        | 'method_924'
    >;
};
BrowserRuntime.method_35(Component, Text);
// 789 obf: bootstrap.ck
class TextMethods {
    // 789 obf: bootstrap.ck._jta
    method_3058(this: Text, arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number): void {
        this.method_2560(arg0, arg1, arg2, arg3, arg4);
    }

    // 789 obf: bootstrap.ck._jtb
    method_3059(this: Text): void {
        this.field_3791 = -1;
        this.field_3792 = true;
        this.field_3793 = '';
        this.field_3794 = 0;
        this.field_3795 = 0;
        this.field_3796 = 0;
        this.field_3797 = false;
        this.field_3798 = 0;
        this.field_3799 = false;
        this.field_3367 = -1;
        this.field_3368 = 0;
        this.field_3370 = false;
        this.field_3377 = -1;
    }

    // 789 obf: bootstrap.ck._jul
    method_3060(this: Text): void {
        this.method_3059();
        this.method_2561();
    }

    // 789 obf: bootstrap.ck._jun
    method_2629(this: Text, arg0: Packet, arg1: number, arg2?: unknown, arg3?: unknown): { field_3034: number; alpha: number } {
        this.field_3791 = arg0.gSmart2or4null();
        if (arg1 >= 2) {
            this.field_3792 = arg0.g1() === 1;
        }
        this.field_3793 = arg0.method_305();
        this.field_3794 = arg0.g1();
        this.field_3795 = arg0.g1();
        this.field_3796 = arg0.g1();
        this.field_3797 = arg0.g1() === 1;
        const var1 = arg0.g4();
        const var2 = 255 - arg0.g1();
        if (arg1 >= 0) {
            this.field_3798 = arg0.g1();
        }
        return {
            field_3034: var1,
            alpha: var2
        };
    }

    // 789 obf: bootstrap.ck._mke
    method_3457(this: Text): number {
        return this.field_3791;
    }

    // 789 obf: bootstrap.ck._mkg
    method_2136(this: Text, arg0: number): void {
        this.field_3791 = arg0;
    }

    // 789 obf: bootstrap.ck._mki
    method_3458(this: Text): boolean {
        return this.field_3792;
    }

    // 789 obf: bootstrap.ck._mkj
    method_2140(this: Text, arg0: boolean): void {
        this.field_3792 = arg0;
    }

    // 789 obf: bootstrap.ck._hko
    method_2624(this: Text): string {
        return this.field_3793;
    }

    // 789 obf: bootstrap.ck._hkn
    method_2112(this: Text, arg0: string): void {
        this.field_3793 = arg0;
    }

    // 789 obf: bootstrap.ck._mkl
    method_3459(this: Text): number {
        return this.field_3794;
    }

    // 789 obf: bootstrap.ck._mkn
    method_3460(this: Text, arg0: number): void {
        this.field_3794 = arg0;
    }

    // 789 obf: bootstrap.ck._mko
    method_3461(this: Text): number {
        return this.field_3795;
    }

    // 789 obf: bootstrap.ck._mkp
    method_3462(this: Text, arg0: number): void {
        this.field_3795 = arg0;
    }

    // 789 obf: bootstrap.ck._mkq
    method_3463(this: Text): number {
        return this.field_3796;
    }

    // 789 obf: bootstrap.ck._mks
    method_3464(this: Text, arg0: number): void {
        this.field_3796 = arg0;
    }

    // 789 obf: bootstrap.ck._mku
    method_3465(this: Text): boolean {
        return this.field_3797;
    }

    // 789 obf: bootstrap.ck._mkw
    method_3466(this: Text, arg0: boolean): void {
        this.field_3797 = arg0;
    }

    // 789 obf: bootstrap.ck._mky
    method_3467(this: Text): number {
        return this.field_3798;
    }

    // 789 obf: bootstrap.ck._mkz
    method_3468(this: Text, arg0: number): void {
        this.field_3798 = arg0;
    }

    // 789 obf: bootstrap.ck._mla
    method_2141(this: Text, arg0: unknown): void {
        this.field_3800 = arg0;
    }

    // 789 obf: bootstrap.ck._mle
    method_3469(this: Text): unknown {
        return this.field_3800;
    }

    // 789 obf: bootstrap.ck._hkq
    method_2123(this: Text): number {
        return this.field_3367;
    }

    // 789 obf: bootstrap.ck._jvk
    method_2131(this: Text, arg0: number): void {
        this.field_3367 = arg0;
    }

    // 789 obf: bootstrap.ck._jvl
    method_3075(this: Text): number {
        return this.field_3368;
    }

    // 789 obf: bootstrap.ck._jvn
    method_2132(this: Text, arg0: number): void {
        this.field_3368 = arg0;
    }

    // 789 obf: bootstrap.ck._jwn
    method_3092(this: Text): number {
        return this.field_3377;
    }

    // 789 obf: bootstrap.ck._jwo
    method_2137(this: Text, arg0: number): void {
        this.field_3377 = arg0;
    }

    // 789 obf: bootstrap.ck._yw
    method_924(
        this: Text,
        arg0: {
            // 789 obf: bootstrap._yw
            method_924: (arg0: number) => unknown;
        }
    ): unknown {
        return arg0.method_924(this.field_3791);
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(Text.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
