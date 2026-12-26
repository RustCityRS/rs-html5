import { BrowserRuntime } from '../../../../../core/platform/BrowserRuntime';

import type { Packet } from '../../../../../bytepacking/Packet';
import { Component } from '../Component';

// 854 obf: bootstrap.cbm
export interface Text extends Component {
    // 854 obf: bootstrap.cbm._kau
    method_3012(arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number): void;

    // 854 obf: bootstrap.cbm._kaw
    method_3016(): void;

    // 854 obf: bootstrap.cbm._kcd
    method_3014(): void;

    // 854 obf: bootstrap.cbm._kcf
    method_2699(arg0: Packet, arg1: number, arg2?: unknown, arg3?: unknown): { field_1551: number; alpha: number };

    // 854 obf: bootstrap.cbm._mud
    method_3082(): number;

    // 854 obf: bootstrap.cbm._mue
    method_3083(arg0: number): void;

    // 854 obf: bootstrap.cbm._muf
    method_3084(): boolean;

    // 854 obf: bootstrap.cbm._mug
    method_3085(arg0: boolean): void;

    // 854 obf: bootstrap.cbm._hok
    method_2692(): string;

    // 854 obf: bootstrap.cbm._hoj
    method_2691(arg0: string): void;

    // 854 obf: bootstrap.cbm._muh
    method_3086(): number;

    // 854 obf: bootstrap.cbm._mui
    method_3087(arg0: number): void;

    // 854 obf: bootstrap.cbm._muj
    method_3088(): number;

    // 854 obf: bootstrap.cbm._mul
    method_3089(arg0: number): void;

    // 854 obf: bootstrap.cbm._mum
    method_3090(): number;

    // 854 obf: bootstrap.cbm._muo
    method_3091(arg0: number): void;

    // 854 obf: bootstrap.cbm._mup
    method_3092(): boolean;

    // 854 obf: bootstrap.cbm._muq
    method_3093(arg0: boolean): void;

    // 854 obf: bootstrap.cbm._mur
    method_3094(): number;

    // 854 obf: bootstrap.cbm._mus
    method_3095(arg0: number): void;

    // 854 obf: bootstrap.cbm._muu
    method_3096(arg0: unknown): void;

    // 854 obf: bootstrap.cbm._muy
    method_3097(): unknown;

    // 854 obf: bootstrap.cbm._hol
    method_2693(): number;

    // 854 obf: bootstrap.cbm._kdg
    method_3032(arg0: number): void;

    // 854 obf: bootstrap.cbm._kdi
    method_3033(): number;

    // 854 obf: bootstrap.cbm._kdk
    method_3034(arg0: number): void;

    // 854 obf: bootstrap.cbm._zs
    method_1336(arg0: {
        // 854 obf: bootstrap._zs
        method_1336: (arg0: number) => unknown;
    }): unknown;
    // 854 obf: bootstrap.cbm._mtn
    field_3477: number;
    // 854 obf: bootstrap.cbm._mtp
    field_3478: boolean;
    // 854 obf: bootstrap.cbm._mtr
    field_3479: string;
    // 854 obf: bootstrap.cbm._mtt
    field_3480: number;
    // 854 obf: bootstrap.cbm._mtv
    field_3481: number;
    // 854 obf: bootstrap.cbm._mtx
    field_3482: number;
    // 854 obf: bootstrap.cbm._mtz
    field_3483: boolean;
    // 854 obf: bootstrap.cbm._mua
    field_3484: number;
    // 854 obf: bootstrap.cbm._mub
    field_3485: boolean;
    // 854 obf: bootstrap.cbm._kbl
    field_3453: number;
    // 854 obf: bootstrap.cbm._kbm
    field_3454: number;
    // 854 obf: bootstrap.cbm._kbq
    field_3456: boolean;
    // 854 obf: bootstrap.cbm._muw
    field_3486: unknown;
}

// 854 obf: bootstrap.cbm

// Candidate method: _kcf = decodeSpecific

// 854 obf: bootstrap.cbm.<init>
// 854 obf: bootstrap.cbm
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
    this.method_3016();
    BrowserRuntime.method_16(this, Component, arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9 as (arg0: number) => void, arg10);
} as {
    // 854 obf: bootstrap.cbm.<init>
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

    // 854 obf: bootstrap.cbm.<init>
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
    // 854 obf: bootstrap.cbm.prototype
    prototype: Pick<
        Text,
        | 'method_3012'
        | 'method_3016'
        | 'method_3014'
        | 'method_2699'
        | 'method_3082'
        | 'method_3083'
        | 'method_3084'
        | 'method_3085'
        | 'method_2692'
        | 'method_2691'
        | 'method_3086'
        | 'method_3087'
        | 'method_3088'
        | 'method_3089'
        | 'method_3090'
        | 'method_3091'
        | 'method_3092'
        | 'method_3093'
        | 'method_3094'
        | 'method_3095'
        | 'method_3096'
        | 'method_3097'
        | 'method_2693'
        | 'method_3032'
        | 'method_3033'
        | 'method_3034'
        | 'method_1336'
    >;
};
BrowserRuntime.method_15(Component, Text);
// 854 obf: bootstrap.cbm
class TextMethods {
    // 854 obf: bootstrap.cbm._kau
    method_3012(this: Text, arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number): void {
        this.method_2620(arg0, arg1, arg2, arg3, arg4);
    }

    // 854 obf: bootstrap.cbm._kaw
    method_3016(this: Text): void {
        this.field_3477 = -1;
        this.field_3478 = true;
        this.field_3479 = '';
        this.field_3480 = 0;
        this.field_3481 = 0;
        this.field_3482 = 0;
        this.field_3483 = false;
        this.field_3484 = 0;
        this.field_3485 = false;
        this.field_3453 = -1;
        this.field_3454 = 0;
        this.field_3456 = false;
    }

    // 854 obf: bootstrap.cbm._kcd
    method_3014(this: Text): void {
        this.method_3016();
        this.method_2621();
    }

    // 854 obf: bootstrap.cbm._kcf
    method_2699(this: Text, arg0: Packet, arg1: number, arg2?: unknown, arg3?: unknown): { field_1551: number; alpha: number } {
        this.field_3477 = arg0.gSmart2or4null();
        if (arg1 >= 2) {
            this.field_3478 = arg0.g1() === 1;
        }
        this.field_3479 = arg0.method_111();
        this.field_3480 = arg0.g1();
        this.field_3481 = arg0.g1();
        this.field_3482 = arg0.g1();
        this.field_3483 = arg0.g1() === 1;
        const var1 = arg0.g4();
        const var2 = 255 - arg0.g1();
        if (arg1 >= 0) {
            this.field_3484 = arg0.g1();
        }
        return {
            field_1551: var1,
            alpha: var2
        };
    }

    // 854 obf: bootstrap.cbm._mud
    method_3082(this: Text): number {
        return this.field_3477;
    }

    // 854 obf: bootstrap.cbm._mue
    method_3083(this: Text, arg0: number): void {
        this.field_3477 = arg0;
    }

    // 854 obf: bootstrap.cbm._muf
    method_3084(this: Text): boolean {
        return this.field_3478;
    }

    // 854 obf: bootstrap.cbm._mug
    method_3085(this: Text, arg0: boolean): void {
        this.field_3478 = arg0;
    }

    // 854 obf: bootstrap.cbm._hok
    method_2692(this: Text): string {
        return this.field_3479;
    }

    // 854 obf: bootstrap.cbm._hoj
    method_2691(this: Text, arg0: string): void {
        this.field_3479 = arg0;
    }

    // 854 obf: bootstrap.cbm._muh
    method_3086(this: Text): number {
        return this.field_3480;
    }

    // 854 obf: bootstrap.cbm._mui
    method_3087(this: Text, arg0: number): void {
        this.field_3480 = arg0;
    }

    // 854 obf: bootstrap.cbm._muj
    method_3088(this: Text): number {
        return this.field_3481;
    }

    // 854 obf: bootstrap.cbm._mul
    method_3089(this: Text, arg0: number): void {
        this.field_3481 = arg0;
    }

    // 854 obf: bootstrap.cbm._mum
    method_3090(this: Text): number {
        return this.field_3482;
    }

    // 854 obf: bootstrap.cbm._muo
    method_3091(this: Text, arg0: number): void {
        this.field_3482 = arg0;
    }

    // 854 obf: bootstrap.cbm._mup
    method_3092(this: Text): boolean {
        return this.field_3483;
    }

    // 854 obf: bootstrap.cbm._muq
    method_3093(this: Text, arg0: boolean): void {
        this.field_3483 = arg0;
    }

    // 854 obf: bootstrap.cbm._mur
    method_3094(this: Text): number {
        return this.field_3484;
    }

    // 854 obf: bootstrap.cbm._mus
    method_3095(this: Text, arg0: number): void {
        this.field_3484 = arg0;
    }

    // 854 obf: bootstrap.cbm._muu
    method_3096(this: Text, arg0: unknown): void {
        this.field_3486 = arg0;
    }

    // 854 obf: bootstrap.cbm._muy
    method_3097(this: Text): unknown {
        return this.field_3486;
    }

    // 854 obf: bootstrap.cbm._hol
    method_2693(this: Text): number {
        return this.field_3453;
    }

    // 854 obf: bootstrap.cbm._kdg
    method_3032(this: Text, arg0: number): void {
        this.field_3453 = arg0;
    }

    // 854 obf: bootstrap.cbm._kdi
    method_3033(this: Text): number {
        return this.field_3454;
    }

    // 854 obf: bootstrap.cbm._kdk
    method_3034(this: Text, arg0: number): void {
        this.field_3454 = arg0;
    }

    // 854 obf: bootstrap.cbm._zs
    method_1336(
        this: Text,
        arg0: {
            // 854 obf: bootstrap._zs
            method_1336: (arg0: number) => unknown;
        }
    ): unknown {
        return arg0.method_1336(this.field_3477);
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(Text.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
