import { BrowserRuntime } from '../../../../../core/platform/BrowserRuntime';

import type { Packet } from '../../../../../bytepacking/Packet';
import { Component } from '../Component';

// 783 obf: bootstrap.vi
export interface Text extends Component {
    // 783 obf: bootstrap.vi._jqf
    method_2975(arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number): void;

    // 783 obf: bootstrap.vi._jqg
    method_2976(): void;

    // 783 obf: bootstrap.vi._jrr
    method_2977(): void;

    // 783 obf: bootstrap.vi._jrt
    method_277(arg0: Packet, arg1: number, arg2?: unknown, arg3?: unknown): { field_191: number; alpha: number };

    // 783 obf: bootstrap.vi._mff
    method_3366(): number;

    // 783 obf: bootstrap.vi._mfg
    method_2835(arg0: number): void;

    // 783 obf: bootstrap.vi._mfi
    method_3367(): boolean;

    // 783 obf: bootstrap.vi._mfj
    method_2839(arg0: boolean): void;

    // 783 obf: bootstrap.vi._hhy
    method_269(): string;

    // 783 obf: bootstrap.vi._hhx
    method_268(arg0: string): void;

    // 783 obf: bootstrap.vi._mfl
    method_3368(): number;

    // 783 obf: bootstrap.vi._mfn
    method_3369(arg0: number): void;

    // 783 obf: bootstrap.vi._mfp
    method_3370(): number;

    // 783 obf: bootstrap.vi._mfr
    method_3371(arg0: number): void;

    // 783 obf: bootstrap.vi._mfs
    method_3372(): number;

    // 783 obf: bootstrap.vi._mft
    method_3373(arg0: number): void;

    // 783 obf: bootstrap.vi._mfv
    method_3374(): boolean;

    // 783 obf: bootstrap.vi._mfw
    method_3375(arg0: boolean): void;

    // 783 obf: bootstrap.vi._mfy
    method_3376(): number;

    // 783 obf: bootstrap.vi._mga
    method_3377(arg0: number): void;

    // 783 obf: bootstrap.vi._mgc
    method_2840(arg0: unknown): void;

    // 783 obf: bootstrap.vi._mgf
    method_3378(): unknown;

    // 783 obf: bootstrap.vi._hia
    method_270(): number;

    // 783 obf: bootstrap.vi._jst
    method_2833(arg0: number): void;

    // 783 obf: bootstrap.vi._jsu
    method_2552(): number;

    // 783 obf: bootstrap.vi._jsv
    method_2834(arg0: number): void;

    // 783 obf: bootstrap.vi._jub
    method_3008(): number;

    // 783 obf: bootstrap.vi._juc
    method_2836(arg0: number): void;

    // 783 obf: bootstrap.vi._zb
    method_1144(arg0: {
        // 783 obf: bootstrap._zb
        method_1144: (arg0: number) => unknown;
    }): unknown;
    // 783 obf: bootstrap.vi._mep
    field_3642: number;
    // 783 obf: bootstrap.vi._meq
    field_3643: boolean;
    // 783 obf: bootstrap.vi._meu
    field_3644: string;
    // 783 obf: bootstrap.vi._mev
    field_3645: number;
    // 783 obf: bootstrap.vi._mex
    field_3646: number;
    // 783 obf: bootstrap.vi._mez
    field_3647: number;
    // 783 obf: bootstrap.vi._mfb
    field_3648: boolean;
    // 783 obf: bootstrap.vi._mfc
    field_3649: number;
    // 783 obf: bootstrap.vi._mfe
    field_3650: boolean;
    // 783 obf: bootstrap.vi._jqw
    field_3292: number;
    // 783 obf: bootstrap.vi._jqy
    field_3293: number;
    // 783 obf: bootstrap.vi._jrd
    field_3295: boolean;
    // 783 obf: bootstrap.vi._jrp
    field_3302: number;
    // 783 obf: bootstrap.vi._mge
    field_3651: unknown;
}

// 783 obf: bootstrap.vi

// Candidate method: _jrt = decodeSpecific

// 783 obf: bootstrap.vi.<init>
// 783 obf: bootstrap.vi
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
    this.method_2976();
    BrowserRuntime.method_16(this, Component, arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9 as (arg0: number) => void, arg10);
} as {
    // 783 obf: bootstrap.vi.<init>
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

    // 783 obf: bootstrap.vi.<init>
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
    // 783 obf: bootstrap.vi.prototype
    prototype: Pick<
        Text,
        | 'method_2975'
        | 'method_2976'
        | 'method_2977'
        | 'method_277'
        | 'method_3366'
        | 'method_2835'
        | 'method_3367'
        | 'method_2839'
        | 'method_269'
        | 'method_268'
        | 'method_3368'
        | 'method_3369'
        | 'method_3370'
        | 'method_3371'
        | 'method_3372'
        | 'method_3373'
        | 'method_3374'
        | 'method_3375'
        | 'method_3376'
        | 'method_3377'
        | 'method_2840'
        | 'method_3378'
        | 'method_270'
        | 'method_2833'
        | 'method_2552'
        | 'method_2834'
        | 'method_3008'
        | 'method_2836'
        | 'method_1144'
    >;
};
BrowserRuntime.method_15(Component, Text);
// 783 obf: bootstrap.vi
class TextMethods {
    // 783 obf: bootstrap.vi._jqf
    method_2975(this: Text, arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number): void {
        this.method_192(arg0, arg1, arg2, arg3, arg4);
    }

    // 783 obf: bootstrap.vi._jqg
    method_2976(this: Text): void {
        this.field_3642 = -1;
        this.field_3643 = true;
        this.field_3644 = '';
        this.field_3645 = 0;
        this.field_3646 = 0;
        this.field_3647 = 0;
        this.field_3648 = false;
        this.field_3649 = 0;
        this.field_3650 = false;
        this.field_3292 = -1;
        this.field_3293 = 0;
        this.field_3295 = false;
        this.field_3302 = -1;
    }

    // 783 obf: bootstrap.vi._jrr
    method_2977(this: Text): void {
        this.method_2976();
        this.method_193();
    }

    // 783 obf: bootstrap.vi._jrt
    method_277(this: Text, arg0: Packet, arg1: number, arg2?: unknown, arg3?: unknown): { field_191: number; alpha: number } {
        this.field_3642 = arg0.gSmart2or4null();
        if (arg1 >= 2) {
            this.field_3643 = arg0.g1() === 1;
        }
        this.field_3644 = arg0.method_190();
        this.field_3645 = arg0.g1();
        this.field_3646 = arg0.g1();
        this.field_3647 = arg0.g1();
        this.field_3648 = arg0.g1() === 1;
        const var1 = arg0.g4();
        const var2 = 255 - arg0.g1();
        if (arg1 >= 0) {
            this.field_3649 = arg0.g1();
        }
        return {
            field_191: var1,
            alpha: var2
        };
    }

    // 783 obf: bootstrap.vi._mff
    method_3366(this: Text): number {
        return this.field_3642;
    }

    // 783 obf: bootstrap.vi._mfg
    method_2835(this: Text, arg0: number): void {
        this.field_3642 = arg0;
    }

    // 783 obf: bootstrap.vi._mfi
    method_3367(this: Text): boolean {
        return this.field_3643;
    }

    // 783 obf: bootstrap.vi._mfj
    method_2839(this: Text, arg0: boolean): void {
        this.field_3643 = arg0;
    }

    // 783 obf: bootstrap.vi._hhy
    method_269(this: Text): string {
        return this.field_3644;
    }

    // 783 obf: bootstrap.vi._hhx
    method_268(this: Text, arg0: string): void {
        this.field_3644 = arg0;
    }

    // 783 obf: bootstrap.vi._mfl
    method_3368(this: Text): number {
        return this.field_3645;
    }

    // 783 obf: bootstrap.vi._mfn
    method_3369(this: Text, arg0: number): void {
        this.field_3645 = arg0;
    }

    // 783 obf: bootstrap.vi._mfp
    method_3370(this: Text): number {
        return this.field_3646;
    }

    // 783 obf: bootstrap.vi._mfr
    method_3371(this: Text, arg0: number): void {
        this.field_3646 = arg0;
    }

    // 783 obf: bootstrap.vi._mfs
    method_3372(this: Text): number {
        return this.field_3647;
    }

    // 783 obf: bootstrap.vi._mft
    method_3373(this: Text, arg0: number): void {
        this.field_3647 = arg0;
    }

    // 783 obf: bootstrap.vi._mfv
    method_3374(this: Text): boolean {
        return this.field_3648;
    }

    // 783 obf: bootstrap.vi._mfw
    method_3375(this: Text, arg0: boolean): void {
        this.field_3648 = arg0;
    }

    // 783 obf: bootstrap.vi._mfy
    method_3376(this: Text): number {
        return this.field_3649;
    }

    // 783 obf: bootstrap.vi._mga
    method_3377(this: Text, arg0: number): void {
        this.field_3649 = arg0;
    }

    // 783 obf: bootstrap.vi._mgc
    method_2840(this: Text, arg0: unknown): void {
        this.field_3651 = arg0;
    }

    // 783 obf: bootstrap.vi._mgf
    method_3378(this: Text): unknown {
        return this.field_3651;
    }

    // 783 obf: bootstrap.vi._hia
    method_270(this: Text): number {
        return this.field_3292;
    }

    // 783 obf: bootstrap.vi._jst
    method_2833(this: Text, arg0: number): void {
        this.field_3292 = arg0;
    }

    // 783 obf: bootstrap.vi._jsu
    method_2552(this: Text): number {
        return this.field_3293;
    }

    // 783 obf: bootstrap.vi._jsv
    method_2834(this: Text, arg0: number): void {
        this.field_3293 = arg0;
    }

    // 783 obf: bootstrap.vi._jub
    method_3008(this: Text): number {
        return this.field_3302;
    }

    // 783 obf: bootstrap.vi._juc
    method_2836(this: Text, arg0: number): void {
        this.field_3302 = arg0;
    }

    // 783 obf: bootstrap.vi._zb
    method_1144(
        this: Text,
        arg0: {
            // 783 obf: bootstrap._zb
            method_1144: (arg0: number) => unknown;
        }
    ): unknown {
        return arg0.method_1144(this.field_3642);
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(Text.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
