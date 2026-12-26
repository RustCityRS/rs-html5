import { BrowserRuntime } from '../../../../../core/platform/BrowserRuntime';

import type { Packet } from '../../../../../bytepacking/Packet';
import type { ComponentPool } from '../../../../../client/interface/ComponentPool';
import { Component } from '../Component';

// 789 obf: bootstrap.bem
export interface Layer extends Omit<Component, 'method_2625' | 'method_2134' | 'method_135'> {
    // 789 obf: bootstrap.bem._jun
    method_2629(
        arg0: {
            // 789 obf: bootstrap._ivq
            method_46: () => number;

            // 789 obf: bootstrap._ivn
            g1: () => number;
        },
        arg1: number
    ): { field_3034: number; alpha: number; clickthrough: boolean | undefined };

    // 789 obf: bootstrap.bem._hkt
    method_2625(): number;

    // 789 obf: bootstrap.bem._kdw
    method_2630(arg0: number): void;

    // 789 obf: bootstrap.bem._hku
    method_2134(): number;

    // 789 obf: bootstrap.bem._kdy
    method_2135(arg0: number): void;

    // 789 obf: bootstrap.bem._kea
    method_2631(): number;

    // 789 obf: bootstrap.bem._kec
    method_2632(arg0: number): void;

    // 789 obf: bootstrap.bem._ked
    method_2133(): number;

    // 789 obf: bootstrap.bem._kef
    method_2633(arg0: number): void;

    // 789 obf: bootstrap.bem._keg
    method_2634(): unknown;

    // 789 obf: bootstrap.bem._keh
    method_2635(arg0: unknown): void;

    // 789 obf: bootstrap.bem._kej
    getStaticChildrenWithOptionalRenderOrder(): unknown;

    // 789 obf: bootstrap.bem._kel
    method_2636(arg0: unknown): void;

    // 789 obf: bootstrap.bem._kem
    method_2637(): ({ method_135: () => void } | undefined)[] | null;

    // 789 obf: bootstrap.bem._keo
    method_2638(arg0: ({ method_135: () => void } | undefined)[]): void;

    // 789 obf: bootstrap.bem._keq
    method_2639(): unknown[] | null;

    // 789 obf: bootstrap.bem._ker
    method_2640(arg0: unknown[]): void;

    // 789 obf: bootstrap.bem._ket
    method_2641(
        arg0: number,
        arg1: {
            // 789 obf: bootstrap._jc
            method_135: () => void;
        }
    ): void;

    // 789 obf: bootstrap.bem._kev
    method_2642(arg0: number, arg1: typeof ComponentPool): undefined;

    // 789 obf: bootstrap.bem._kew
    method_2643(arg0: typeof ComponentPool): undefined;

    // 789 obf: bootstrap.bem._jc
    method_135(arg0: typeof ComponentPool): void | undefined;
    // 789 obf: bootstrap.bem._kdi
    field_3050: number;
    // 789 obf: bootstrap.bem._kdk
    field_3051: number;
    // 789 obf: bootstrap.bem._kdl
    field_3052: number;
    // 789 obf: bootstrap.bem._kdn
    field_3053: number;
    // 789 obf: bootstrap.bem._kdp
    field_3054: unknown;
    // 789 obf: bootstrap.bem._kdq
    field_3055: unknown;
    // 789 obf: bootstrap.bem._kds
    field_3056: ({ method_135: () => void } | undefined)[] | null;
    // 789 obf: bootstrap.bem._kdu
    field_3057: unknown[] | null;
}

// 789 obf: bootstrap.bem

// Candidate method: _jc = destroy
// Candidate method: _jun = decodeSpecific

// 789 obf: bootstrap.bem.a
const field_5815 = 50;

// 789 obf: bootstrap.bem.<init>
// 789 obf: bootstrap.bem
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
    this.field_3050 = 0;
    this.field_3051 = 0;
    this.field_3052 = 0;
    this.field_3053 = 0;
    this.field_3054 = null;
    this.field_3055 = null;
    this.field_3056 = null;
    this.field_3057 = null;
    (
        BrowserRuntime.method_36 as (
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
    // 789 obf: bootstrap.bem.<init>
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

    // 789 obf: bootstrap.bem.<init>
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
    // 789 obf: bootstrap.bem.prototype
    prototype: Pick<
        Layer,
        | 'method_2629'
        | 'method_2625'
        | 'method_2630'
        | 'method_2134'
        | 'method_2135'
        | 'method_2631'
        | 'method_2632'
        | 'method_2133'
        | 'method_2633'
        | 'method_2634'
        | 'method_2635'
        | 'getStaticChildrenWithOptionalRenderOrder'
        | 'method_2636'
        | 'method_2637'
        | 'method_2638'
        | 'method_2639'
        | 'method_2640'
        | 'method_2641'
        | 'method_2642'
        | 'method_2643'
        | 'method_135'
    >;
};
BrowserRuntime.method_35(Component, Layer);
// 789 obf: bootstrap.bem
class LayerMethods {
    // 789 obf: bootstrap.bem._jun
    method_2629(
        this: Layer,
        arg0: {
            // 789 obf: bootstrap._ivq
            method_46: () => number;

            // 789 obf: bootstrap._ivn
            g1: () => number;
        },
        arg1: number
    ): { field_3034: number; alpha: number; clickthrough: boolean | undefined } {
        let var1: boolean | undefined = undefined;

        this.field_3052 = arg0.method_46();
        this.field_3053 = arg0.method_46();
        if (arg1 === -1) {
            var1 = arg0.g1() === 1;
        }
        return {
            field_3034: 0,
            alpha: 255,
            clickthrough: var1
        };
    }

    // 789 obf: bootstrap.bem._hkt
    method_2625(this: Layer): number {
        return this.field_3050;
    }

    // 789 obf: bootstrap.bem._kdw
    method_2630(this: Layer, arg0: number): void {
        this.field_3050 = arg0;
    }

    // 789 obf: bootstrap.bem._hku
    method_2134(this: Layer): number {
        return this.field_3051;
    }

    // 789 obf: bootstrap.bem._kdy
    method_2135(this: Layer, arg0: number): void {
        this.field_3051 = arg0;
    }

    // 789 obf: bootstrap.bem._kea
    method_2631(this: Layer): number {
        return this.field_3052;
    }

    // 789 obf: bootstrap.bem._kec
    method_2632(this: Layer, arg0: number): void {
        this.field_3052 = arg0;
    }

    // 789 obf: bootstrap.bem._ked
    method_2133(this: Layer): number {
        return this.field_3053;
    }

    // 789 obf: bootstrap.bem._kef
    method_2633(this: Layer, arg0: number): void {
        this.field_3053 = arg0;
    }

    // 789 obf: bootstrap.bem._keg
    method_2634(this: Layer): unknown {
        return this.field_3054;
    }

    // 789 obf: bootstrap.bem._keh
    method_2635(this: Layer, arg0: unknown): void {
        this.field_3054 = arg0;
        this.field_3055 = this.field_3054;
    }

    // 789 obf: bootstrap.bem._kej
    getStaticChildrenWithOptionalRenderOrder(this: Layer): unknown {
        return this.field_3055;
    }

    // 789 obf: bootstrap.bem._kel
    method_2636(this: Layer, arg0: unknown): void {
        this.field_3055 = arg0;
    }

    // 789 obf: bootstrap.bem._kem
    method_2637(this: Layer): ({ method_135: () => void } | undefined)[] | null {
        return this.field_3056;
    }

    // 789 obf: bootstrap.bem._keo
    method_2638(this: Layer, arg0: ({ method_135: () => void } | undefined)[]): void {
        this.field_3056 = arg0;
    }

    // 789 obf: bootstrap.bem._keq
    method_2639(this: Layer): unknown[] | null {
        return this.field_3057;
    }

    // 789 obf: bootstrap.bem._ker
    method_2640(this: Layer, arg0: unknown[]): void {
        this.field_3057 = arg0;
    }

    // 789 obf: bootstrap.bem._ket
    method_2641(
        this: Layer,
        arg0: number,
        arg1: {
            // 789 obf: bootstrap._jc
            method_135: () => void;
        }
    ): void {
        if (this.field_3056 === null) {
            if (arg0 !== 0) {
                throw new Error('782 ' + arg0);
            }
            this.field_3056 = new Array<{ method_135: () => void } | undefined>(field_5815);
            this.field_3057 = this.field_3056;
        } else if (arg0 > 0 && this.field_3056[arg0] === undefined && this.field_3056[arg0 - 1] === undefined) {
            throw new Error('783 ' + arg0);
        } else if (arg0 === this.field_3056.length) {
            let var1 = new Array<unknown>(field_5815);
            this.field_3056 = (
                this.field_3056.concat as ((arg0: typeof var1) => ({ method_135: () => void } | undefined)[]) &
                    typeof this.field_3056.concat
            )(var1);
            if (this.field_3056 !== this.field_3057) {
                var1 = new Array<unknown>(field_5815);
                this.field_3057 = this.field_3057!.concat(var1);
            }
        }

        this.field_3056[arg0] = arg1;
        if (this.field_3056 !== this.field_3057) {
            this.field_3057![arg0] = arg1;
        }
    }

    // 789 obf: bootstrap.bem._kev
    method_2642(this: Layer, arg0: number, arg1: typeof ComponentPool): undefined {
        if (this.field_3056 === null) {
            return;
        }
        if (this.field_3056[arg0] === undefined) {
            return;
        }
        if (this.field_3056 !== this.field_3057) {
            for (let var1 = 0; var1 < this.field_3057!.length; var1++) {
                if (this.field_3057![var1] === this.field_3056[arg0]) {
                    this.field_3057![var1] = undefined;
                }
            }
        }
        arg1.method_2644(this.field_3056[arg0]);
        this.field_3056[arg0] = undefined;
    }

    // 789 obf: bootstrap.bem._kew
    method_2643(this: Layer, arg0: typeof ComponentPool): undefined {
        if (this.field_3056 === null) {
            return;
        }
        const var1 = this.field_3056 === this.field_3057;
        for (let var2 = 0; var2 < this.field_3056.length; var2++) {
            if (this.field_3056[var2] !== undefined) {
                arg0.method_2644(this.field_3056[var2]);
            }
            if (!var1) {
                this.field_3057![var2] = undefined;
            }
            this.field_3056[var2] = undefined;
        }
    }

    // 789 obf: bootstrap.bem._jc
    method_135(this: Layer, arg0: typeof ComponentPool): void | undefined {
        if (this.field_3056 === null) {
            return;
        }
        for (let var1 = 0; var1 < this.field_3056.length; var1++) {
            if (this.field_3056[var1] === undefined) {
                continue;
            }
            arg0.method_2644(this.field_3056[var1]);
            this.field_3056[var1]!.method_135();
            this.field_3056[var1] = undefined;
            if (this.field_3056[var1] !== this.field_3057![var1]) {
                this.field_3057![var1] = undefined;
            }
        }
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(Layer.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
