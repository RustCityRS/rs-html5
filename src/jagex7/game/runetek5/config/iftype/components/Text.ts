import { BrowserRuntime } from '../../../../../core/platform/BrowserRuntime';

import type { Packet } from '../../../../../bytepacking/Packet';
import { Component } from '../Component';

// 780 obf: bootstrap.bjd
export interface Text extends Component {
    // 780 obf: bootstrap.bjd._jqb
    method_1765(arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number): void;

    // 780 obf: bootstrap.bjd._jqd
    method_2427(): void;

    // 780 obf: bootstrap.bjd._jrh
    method_1766(): void;

    // 780 obf: bootstrap.bjd._jri
    method_1764(arg0: Packet, arg1: number, arg2?: unknown, arg3?: unknown): { field_2148: number; alpha: number };

    // 780 obf: bootstrap.bjd._mfz
    method_2570(): number;

    // 780 obf: bootstrap.bjd._mga
    method_2571(arg0: number): void;

    // 780 obf: bootstrap.bjd._mgb
    method_2572(): boolean;

    // 780 obf: bootstrap.bjd._mgd
    method_2573(arg0: boolean): void;

    // 780 obf: bootstrap.bjd._hip
    method_1756(): string;

    // 780 obf: bootstrap.bjd._hio
    method_1755(arg0: string): void;

    // 780 obf: bootstrap.bjd._mge
    method_2574(): number;

    // 780 obf: bootstrap.bjd._mgg
    method_2575(arg0: number): void;

    // 780 obf: bootstrap.bjd._mgh
    method_2576(): number;

    // 780 obf: bootstrap.bjd._mgj
    method_2577(arg0: number): void;

    // 780 obf: bootstrap.bjd._mgl
    method_2578(): number;

    // 780 obf: bootstrap.bjd._mgm
    method_2579(arg0: number): void;

    // 780 obf: bootstrap.bjd._mgn
    method_2580(): boolean;

    // 780 obf: bootstrap.bjd._mgp
    method_2581(arg0: boolean): void;

    // 780 obf: bootstrap.bjd._mgq
    method_2582(): number;

    // 780 obf: bootstrap.bjd._mgr
    method_2583(arg0: number): void;

    // 780 obf: bootstrap.bjd._mgt
    method_2584(arg0: unknown): void;

    // 780 obf: bootstrap.bjd._mgv
    method_2585(): unknown;

    // 780 obf: bootstrap.bjd._hir
    method_1757(): number;

    // 780 obf: bootstrap.bjd._jsk
    method_2459(arg0: number): void;

    // 780 obf: bootstrap.bjd._jsl
    method_2460(): number;

    // 780 obf: bootstrap.bjd._jsn
    method_2461(arg0: number): void;

    // 780 obf: bootstrap.bjd._jtp
    method_2559(): number;

    // 780 obf: bootstrap.bjd._jtq
    method_2560(arg0: number): void;

    // 780 obf: bootstrap.bjd._zi
    method_765(arg0: {
        // 780 obf: bootstrap._zi
        method_765: (arg0: number) => unknown;
    }): unknown;
    // 780 obf: bootstrap.bjd._mfk
    field_3022: number;
    // 780 obf: bootstrap.bjd._mfm
    field_3023: boolean;
    // 780 obf: bootstrap.bjd._mfn
    field_3024: string;
    // 780 obf: bootstrap.bjd._mfp
    field_3025: number;
    // 780 obf: bootstrap.bjd._mfr
    field_3026: number;
    // 780 obf: bootstrap.bjd._mft
    field_3027: number;
    // 780 obf: bootstrap.bjd._mfu
    field_3028: boolean;
    // 780 obf: bootstrap.bjd._mfv
    field_3029: number;
    // 780 obf: bootstrap.bjd._mfx
    field_3030: boolean;
    // 780 obf: bootstrap.bjd._jqq
    field_2969: number;
    // 780 obf: bootstrap.bjd._jqr
    field_2970: number;
    // 780 obf: bootstrap.bjd._jqw
    field_2971: boolean;
    // 780 obf: bootstrap.bjd._jrf
    field_3017: number;
    // 780 obf: bootstrap.bjd._mgu
    field_3031: unknown;
}

// 780 obf: bootstrap.bjd

// Candidate method: _jri = decodeSpecific

// 780 obf: bootstrap.bjd.<init>
// 780 obf: bootstrap.bjd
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
    this.method_2427();
    BrowserRuntime.method_16(this, Component, arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9 as (arg0: number) => void, arg10);
} as {
    // 780 obf: bootstrap.bjd.<init>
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

    // 780 obf: bootstrap.bjd.<init>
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
    // 780 obf: bootstrap.bjd.prototype
    prototype: Pick<
        Text,
        | 'method_1765'
        | 'method_2427'
        | 'method_1766'
        | 'method_1764'
        | 'method_2570'
        | 'method_2571'
        | 'method_2572'
        | 'method_2573'
        | 'method_1756'
        | 'method_1755'
        | 'method_2574'
        | 'method_2575'
        | 'method_2576'
        | 'method_2577'
        | 'method_2578'
        | 'method_2579'
        | 'method_2580'
        | 'method_2581'
        | 'method_2582'
        | 'method_2583'
        | 'method_2584'
        | 'method_2585'
        | 'method_1757'
        | 'method_2459'
        | 'method_2460'
        | 'method_2461'
        | 'method_2559'
        | 'method_2560'
        | 'method_765'
    >;
};
BrowserRuntime.method_15(Component, Text);
// 780 obf: bootstrap.bjd
class TextMethods {
    // 780 obf: bootstrap.bjd._jqb
    method_1765(this: Text, arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number): void {
        this.method_1683(arg0, arg1, arg2, arg3, arg4);
    }

    // 780 obf: bootstrap.bjd._jqd
    method_2427(this: Text): void {
        this.field_3022 = -1;
        this.field_3023 = true;
        this.field_3024 = '';
        this.field_3025 = 0;
        this.field_3026 = 0;
        this.field_3027 = 0;
        this.field_3028 = false;
        this.field_3029 = 0;
        this.field_3030 = false;
        this.field_2969 = -1;
        this.field_2970 = 0;
        this.field_2971 = false;
        this.field_3017 = -1;
    }

    // 780 obf: bootstrap.bjd._jrh
    method_1766(this: Text): void {
        this.method_2427();
        this.method_1684();
    }

    // 780 obf: bootstrap.bjd._jri
    method_1764(this: Text, arg0: Packet, arg1: number, arg2?: unknown, arg3?: unknown): { field_2148: number; alpha: number } {
        this.field_3022 = arg0.gSmart2or4null();
        if (arg1 >= 2) {
            this.field_3023 = arg0.g1() === 1;
        }
        this.field_3024 = arg0.method_315();
        this.field_3025 = arg0.g1();
        this.field_3026 = arg0.g1();
        this.field_3027 = arg0.g1();
        this.field_3028 = arg0.g1() === 1;
        const var1 = arg0.g4();
        const var2 = 255 - arg0.g1();
        if (arg1 >= 0) {
            this.field_3029 = arg0.g1();
        }
        return {
            field_2148: var1,
            alpha: var2
        };
    }

    // 780 obf: bootstrap.bjd._mfz
    method_2570(this: Text): number {
        return this.field_3022;
    }

    // 780 obf: bootstrap.bjd._mga
    method_2571(this: Text, arg0: number): void {
        this.field_3022 = arg0;
    }

    // 780 obf: bootstrap.bjd._mgb
    method_2572(this: Text): boolean {
        return this.field_3023;
    }

    // 780 obf: bootstrap.bjd._mgd
    method_2573(this: Text, arg0: boolean): void {
        this.field_3023 = arg0;
    }

    // 780 obf: bootstrap.bjd._hip
    method_1756(this: Text): string {
        return this.field_3024;
    }

    // 780 obf: bootstrap.bjd._hio
    method_1755(this: Text, arg0: string): void {
        this.field_3024 = arg0;
    }

    // 780 obf: bootstrap.bjd._mge
    method_2574(this: Text): number {
        return this.field_3025;
    }

    // 780 obf: bootstrap.bjd._mgg
    method_2575(this: Text, arg0: number): void {
        this.field_3025 = arg0;
    }

    // 780 obf: bootstrap.bjd._mgh
    method_2576(this: Text): number {
        return this.field_3026;
    }

    // 780 obf: bootstrap.bjd._mgj
    method_2577(this: Text, arg0: number): void {
        this.field_3026 = arg0;
    }

    // 780 obf: bootstrap.bjd._mgl
    method_2578(this: Text): number {
        return this.field_3027;
    }

    // 780 obf: bootstrap.bjd._mgm
    method_2579(this: Text, arg0: number): void {
        this.field_3027 = arg0;
    }

    // 780 obf: bootstrap.bjd._mgn
    method_2580(this: Text): boolean {
        return this.field_3028;
    }

    // 780 obf: bootstrap.bjd._mgp
    method_2581(this: Text, arg0: boolean): void {
        this.field_3028 = arg0;
    }

    // 780 obf: bootstrap.bjd._mgq
    method_2582(this: Text): number {
        return this.field_3029;
    }

    // 780 obf: bootstrap.bjd._mgr
    method_2583(this: Text, arg0: number): void {
        this.field_3029 = arg0;
    }

    // 780 obf: bootstrap.bjd._mgt
    method_2584(this: Text, arg0: unknown): void {
        this.field_3031 = arg0;
    }

    // 780 obf: bootstrap.bjd._mgv
    method_2585(this: Text): unknown {
        return this.field_3031;
    }

    // 780 obf: bootstrap.bjd._hir
    method_1757(this: Text): number {
        return this.field_2969;
    }

    // 780 obf: bootstrap.bjd._jsk
    method_2459(this: Text, arg0: number): void {
        this.field_2969 = arg0;
    }

    // 780 obf: bootstrap.bjd._jsl
    method_2460(this: Text): number {
        return this.field_2970;
    }

    // 780 obf: bootstrap.bjd._jsn
    method_2461(this: Text, arg0: number): void {
        this.field_2970 = arg0;
    }

    // 780 obf: bootstrap.bjd._jtp
    method_2559(this: Text): number {
        return this.field_3017;
    }

    // 780 obf: bootstrap.bjd._jtq
    method_2560(this: Text, arg0: number): void {
        this.field_3017 = arg0;
    }

    // 780 obf: bootstrap.bjd._zi
    method_765(
        this: Text,
        arg0: {
            // 780 obf: bootstrap._zi
            method_765: (arg0: number) => unknown;
        }
    ): unknown {
        return arg0.method_765(this.field_3022);
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(Text.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
