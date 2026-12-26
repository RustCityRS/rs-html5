import { BrowserRuntime } from '../../../../../core/platform/BrowserRuntime';

import type { Packet } from '../../../../../bytepacking/Packet';
import type { ComponentPool } from '../../../../../client/interface/ComponentPool';
import { Component } from '../Component';

// 855 obf: bootstrap.uu
export interface Layer extends Omit<Component, 'method_2173' | 'method_2174' | 'method_93'> {
    // 855 obf: bootstrap.uu._kcp
    method_2177(
        arg0: {
            // 855 obf: bootstrap._jei
            method_142: () => number;

            // 855 obf: bootstrap._jeg
            g1: () => number;
        },
        arg1: number
    ): { field_2390: number; alpha: number; clickthrough: boolean | undefined };

    // 855 obf: bootstrap.uu._hpb
    method_2173(): number;

    // 855 obf: bootstrap.uu._kmj
    method_2825(arg0: number): void;

    // 855 obf: bootstrap.uu._hpd
    method_2174(): number;

    // 855 obf: bootstrap.uu._kmk
    method_2826(arg0: number): void;

    // 855 obf: bootstrap.uu._kmm
    method_2827(): number;

    // 855 obf: bootstrap.uu._kmo
    method_2828(arg0: number): void;

    // 855 obf: bootstrap.uu._kmp
    method_2829(): number;

    // 855 obf: bootstrap.uu._kmq
    method_2830(arg0: number): void;

    // 855 obf: bootstrap.uu._kmr
    method_2831(): unknown;

    // 855 obf: bootstrap.uu._kmt
    method_2832(arg0: unknown): void;

    // 855 obf: bootstrap.uu._kmu
    getStaticChildrenWithOptionalRenderOrder(): unknown;

    // 855 obf: bootstrap.uu._kmv
    method_2833(arg0: unknown): void;

    // 855 obf: bootstrap.uu._kmx
    method_2834(): ({ method_93: () => void } | undefined)[] | null;

    // 855 obf: bootstrap.uu._kmz
    method_2835(arg0: ({ method_93: () => void } | undefined)[]): void;

    // 855 obf: bootstrap.uu._kna
    method_2836(): unknown[] | null;

    // 855 obf: bootstrap.uu._knc
    method_2837(arg0: unknown[]): void;

    // 855 obf: bootstrap.uu._kne
    method_2838(
        arg0: number,
        arg1: {
            // 855 obf: bootstrap._jd
            method_93: () => void;
        }
    ): void;

    // 855 obf: bootstrap.uu._kng
    method_2839(arg0: number, arg1: typeof ComponentPool): undefined;

    // 855 obf: bootstrap.uu._knh
    method_2840(arg0: typeof ComponentPool): undefined;

    // 855 obf: bootstrap.uu._jd
    method_93(arg0: typeof ComponentPool): void | undefined;
    // 855 obf: bootstrap.uu._kly
    field_3079: number;
    // 855 obf: bootstrap.uu._klz
    field_3080: number;
    // 855 obf: bootstrap.uu._kma
    field_3081: number;
    // 855 obf: bootstrap.uu._kmb
    field_3082: number;
    // 855 obf: bootstrap.uu._kmd
    field_3083: unknown;
    // 855 obf: bootstrap.uu._kme
    field_3084: unknown;
    // 855 obf: bootstrap.uu._kmg
    field_3085: ({ method_93: () => void } | undefined)[] | null;
    // 855 obf: bootstrap.uu._kmi
    field_3086: unknown[] | null;
}

// 855 obf: bootstrap.uu

// Candidate method: _jd = destroy
// Candidate method: _kcp = decodeSpecific

// 855 obf: bootstrap.uu.a
const field_5939 = 50;

// 855 obf: bootstrap.uu.<init>
// 855 obf: bootstrap.uu
export const Layer = function LayerInitializer(
    this: Layer,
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
    this.field_3079 = 0;
    this.field_3080 = 0;
    this.field_3081 = 0;
    this.field_3082 = 0;
    this.field_3083 = null;
    this.field_3084 = null;
    this.field_3085 = null;
    this.field_3086 = null;
    (
        BrowserRuntime.method_16 as (
            arg0_2: Layer,
            arg1: typeof Component,
            arg2: typeof arg0,
            arg3: number,
            arg4: number,
            arg5_2: number,
            arg6: number,
            arg7_2: typeof arg5,
            arg8_2: number,
            arg9_2: typeof arg7,
            arg10: typeof arg8,
            arg11: typeof arg9,
            arg12: number
        ) => void
    )(this, Component, arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9, arg10);
} as {
    // 855 obf: bootstrap.uu.<init>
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
    ): Layer;

    // 855 obf: bootstrap.uu.<init>
    (
        this: Layer,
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
    // 855 obf: bootstrap.uu.prototype
    prototype: Pick<
        Layer,
        | 'method_2177'
        | 'method_2173'
        | 'method_2825'
        | 'method_2174'
        | 'method_2826'
        | 'method_2827'
        | 'method_2828'
        | 'method_2829'
        | 'method_2830'
        | 'method_2831'
        | 'method_2832'
        | 'getStaticChildrenWithOptionalRenderOrder'
        | 'method_2833'
        | 'method_2834'
        | 'method_2835'
        | 'method_2836'
        | 'method_2837'
        | 'method_2838'
        | 'method_2839'
        | 'method_2840'
        | 'method_93'
    >;
};
BrowserRuntime.method_15(Component, Layer);
// 855 obf: bootstrap.uu
class LayerMethods {
    // 855 obf: bootstrap.uu._kcp
    method_2177(
        this: Layer,
        arg0: {
            // 855 obf: bootstrap._jei
            method_142: () => number;

            // 855 obf: bootstrap._jeg
            g1: () => number;
        },
        arg1: number
    ): { field_2390: number; alpha: number; clickthrough: boolean | undefined } {
        let var1: boolean | undefined = undefined;

        this.field_3081 = arg0.method_142();
        this.field_3082 = arg0.method_142();
        if (arg1 === -1) {
            var1 = arg0.g1() === 1;
        }
        return {
            field_2390: 0,
            alpha: 255,
            clickthrough: var1
        };
    }

    // 855 obf: bootstrap.uu._hpb
    method_2173(this: Layer): number {
        return this.field_3079;
    }

    // 855 obf: bootstrap.uu._kmj
    method_2825(this: Layer, arg0: number): void {
        this.field_3079 = arg0;
    }

    // 855 obf: bootstrap.uu._hpd
    method_2174(this: Layer): number {
        return this.field_3080;
    }

    // 855 obf: bootstrap.uu._kmk
    method_2826(this: Layer, arg0: number): void {
        this.field_3080 = arg0;
    }

    // 855 obf: bootstrap.uu._kmm
    method_2827(this: Layer): number {
        return this.field_3081;
    }

    // 855 obf: bootstrap.uu._kmo
    method_2828(this: Layer, arg0: number): void {
        this.field_3081 = arg0;
    }

    // 855 obf: bootstrap.uu._kmp
    method_2829(this: Layer): number {
        return this.field_3082;
    }

    // 855 obf: bootstrap.uu._kmq
    method_2830(this: Layer, arg0: number): void {
        this.field_3082 = arg0;
    }

    // 855 obf: bootstrap.uu._kmr
    method_2831(this: Layer): unknown {
        return this.field_3083;
    }

    // 855 obf: bootstrap.uu._kmt
    method_2832(this: Layer, arg0: unknown): void {
        this.field_3083 = arg0;
        this.field_3084 = this.field_3083;
    }

    // 855 obf: bootstrap.uu._kmu
    getStaticChildrenWithOptionalRenderOrder(this: Layer): unknown {
        return this.field_3084;
    }

    // 855 obf: bootstrap.uu._kmv
    method_2833(this: Layer, arg0: unknown): void {
        this.field_3084 = arg0;
    }

    // 855 obf: bootstrap.uu._kmx
    method_2834(this: Layer): ({ method_93: () => void } | undefined)[] | null {
        return this.field_3085;
    }

    // 855 obf: bootstrap.uu._kmz
    method_2835(this: Layer, arg0: ({ method_93: () => void } | undefined)[]): void {
        this.field_3085 = arg0;
    }

    // 855 obf: bootstrap.uu._kna
    method_2836(this: Layer): unknown[] | null {
        return this.field_3086;
    }

    // 855 obf: bootstrap.uu._knc
    method_2837(this: Layer, arg0: unknown[]): void {
        this.field_3086 = arg0;
    }

    // 855 obf: bootstrap.uu._kne
    method_2838(
        this: Layer,
        arg0: number,
        arg1: {
            // 855 obf: bootstrap._jd
            method_93: () => void;
        }
    ): void {
        if (this.field_3085 === null) {
            if (arg0 !== 0) {
                throw new Error('1145 ' + arg0);
            }
            this.field_3085 = new Array<{ method_93: () => void } | undefined>(field_5939);
            this.field_3086 = this.field_3085;
        } else if (arg0 > 0 && this.field_3085[arg0] === undefined && this.field_3085[arg0 - 1] === undefined) {
            throw new Error('1146 ' + arg0);
        } else if (arg0 === this.field_3085.length) {
            let var1 = new Array<unknown>(field_5939);
            this.field_3085 = (
                this.field_3085.concat as ((arg0: typeof var1) => ({ method_93: () => void } | undefined)[]) & typeof this.field_3085.concat
            )(var1);
            if (this.field_3085 !== this.field_3086) {
                var1 = new Array<unknown>(field_5939);
                this.field_3086 = this.field_3086!.concat(var1);
            }
        }

        this.field_3085[arg0] = arg1;
        if (this.field_3085 !== this.field_3086) {
            this.field_3086![arg0] = arg1;
        }
    }

    // 855 obf: bootstrap.uu._kng
    method_2839(this: Layer, arg0: number, arg1: typeof ComponentPool): undefined {
        if (this.field_3085 === null) {
            return;
        }
        if (this.field_3085[arg0] === undefined) {
            return;
        }
        if (this.field_3085 !== this.field_3086) {
            for (let var1 = 0; var1 < this.field_3086!.length; var1++) {
                if (this.field_3086![var1] === this.field_3085[arg0]) {
                    this.field_3086![var1] = undefined;
                }
            }
        }
        arg1.method_2841(this.field_3085[arg0]);
        this.field_3085[arg0] = undefined;
    }

    // 855 obf: bootstrap.uu._knh
    method_2840(this: Layer, arg0: typeof ComponentPool): undefined {
        if (this.field_3085 === null) {
            return;
        }
        const var1 = this.field_3085 === this.field_3086;
        for (let var2 = 0; var2 < this.field_3085.length; var2++) {
            if (this.field_3085[var2] !== undefined) {
                arg0.method_2841(this.field_3085[var2]);
            }
            if (!var1) {
                this.field_3086![var2] = undefined;
            }
            this.field_3085[var2] = undefined;
        }
    }

    // 855 obf: bootstrap.uu._jd
    method_93(this: Layer, arg0: typeof ComponentPool): void | undefined {
        if (this.field_3085 === null) {
            return;
        }
        for (let var1 = 0; var1 < this.field_3085.length; var1++) {
            if (this.field_3085[var1] === undefined) {
                continue;
            }
            arg0.method_2841(this.field_3085[var1]);
            this.field_3085[var1]!.method_93();
            this.field_3085[var1] = undefined;
            if (this.field_3085[var1] !== this.field_3086![var1]) {
                this.field_3086![var1] = undefined;
            }
        }
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(Layer.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
