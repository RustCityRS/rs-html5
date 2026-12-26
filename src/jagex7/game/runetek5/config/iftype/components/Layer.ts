import { BrowserRuntime } from '../../../../../core/platform/BrowserRuntime';

import type { Packet } from '../../../../../bytepacking/Packet';
import type { ComponentPool } from '../../../../../client/interface/ComponentPool';
import { Component } from '../Component';

// 780 obf: bootstrap.bfy
export interface Layer extends Omit<Component, 'method_1759' | 'method_1760' | 'method_607'> {
    // 780 obf: bootstrap.bfy._jri
    method_1764(
        arg0: {
            // 780 obf: bootstrap._ito
            method_69: () => number;

            // 780 obf: bootstrap._itl
            g1: () => number;
        },
        arg1: number
    ): { field_2148: number; alpha: number; clickthrough: boolean | undefined };

    // 780 obf: bootstrap.bfy._hiu
    method_1759(): number;

    // 780 obf: bootstrap.bfy._kae
    method_2405(arg0: number): void;

    // 780 obf: bootstrap.bfy._hiv
    method_1760(): number;

    // 780 obf: bootstrap.bfy._kag
    method_2406(arg0: number): void;

    // 780 obf: bootstrap.bfy._kah
    method_2407(): number;

    // 780 obf: bootstrap.bfy._kai
    method_2408(arg0: number): void;

    // 780 obf: bootstrap.bfy._kak
    method_2409(): number;

    // 780 obf: bootstrap.bfy._kam
    method_2410(arg0: number): void;

    // 780 obf: bootstrap.bfy._kan
    method_2411(): unknown;

    // 780 obf: bootstrap.bfy._kao
    method_2412(arg0: unknown): void;

    // 780 obf: bootstrap.bfy._kap
    getStaticChildrenWithOptionalRenderOrder(): unknown;

    // 780 obf: bootstrap.bfy._kar
    method_2413(arg0: unknown): void;

    // 780 obf: bootstrap.bfy._kas
    method_2414(): ({ method_607: () => void } | undefined)[] | null;

    // 780 obf: bootstrap.bfy._kau
    method_2415(arg0: ({ method_607: () => void } | undefined)[]): void;

    // 780 obf: bootstrap.bfy._kaw
    method_2416(): unknown[] | null;

    // 780 obf: bootstrap.bfy._kax
    method_2417(arg0: unknown[]): void;

    // 780 obf: bootstrap.bfy._kay
    method_2418(
        arg0: number,
        arg1: {
            // 780 obf: bootstrap._iq
            method_607: () => void;
        }
    ): void;

    // 780 obf: bootstrap.bfy._kaz
    method_2419(arg0: number, arg1: typeof ComponentPool): undefined;

    // 780 obf: bootstrap.bfy._kbb
    method_2420(arg0: typeof ComponentPool): undefined;

    // 780 obf: bootstrap.bfy._iq
    method_607(arg0: typeof ComponentPool): void | undefined;
    // 780 obf: bootstrap.bfy._jzs
    field_2935: number;
    // 780 obf: bootstrap.bfy._jzt
    field_2936: number;
    // 780 obf: bootstrap.bfy._jzv
    field_2937: number;
    // 780 obf: bootstrap.bfy._jzx
    field_2938: number;
    // 780 obf: bootstrap.bfy._jzy
    field_2939: unknown;
    // 780 obf: bootstrap.bfy._jzz
    field_2940: unknown;
    // 780 obf: bootstrap.bfy._kaa
    field_2941: ({ method_607: () => void } | undefined)[] | null;
    // 780 obf: bootstrap.bfy._kac
    field_2942: unknown[] | null;
}

// 780 obf: bootstrap.bfy

// Candidate method: _iq = destroy
// Candidate method: _jri = decodeSpecific

// 780 obf: bootstrap.bfy.a
const field_5498 = 50;

// 780 obf: bootstrap.bfy.<init>
// 780 obf: bootstrap.bfy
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
    this.field_2935 = 0;
    this.field_2936 = 0;
    this.field_2937 = 0;
    this.field_2938 = 0;
    this.field_2939 = null;
    this.field_2940 = null;
    this.field_2941 = null;
    this.field_2942 = null;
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
    // 780 obf: bootstrap.bfy.<init>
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

    // 780 obf: bootstrap.bfy.<init>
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
    // 780 obf: bootstrap.bfy.prototype
    prototype: Pick<
        Layer,
        | 'method_1764'
        | 'method_1759'
        | 'method_2405'
        | 'method_1760'
        | 'method_2406'
        | 'method_2407'
        | 'method_2408'
        | 'method_2409'
        | 'method_2410'
        | 'method_2411'
        | 'method_2412'
        | 'getStaticChildrenWithOptionalRenderOrder'
        | 'method_2413'
        | 'method_2414'
        | 'method_2415'
        | 'method_2416'
        | 'method_2417'
        | 'method_2418'
        | 'method_2419'
        | 'method_2420'
        | 'method_607'
    >;
};
BrowserRuntime.method_15(Component, Layer);
// 780 obf: bootstrap.bfy
class LayerMethods {
    // 780 obf: bootstrap.bfy._jri
    method_1764(
        this: Layer,
        arg0: {
            // 780 obf: bootstrap._ito
            method_69: () => number;

            // 780 obf: bootstrap._itl
            g1: () => number;
        },
        arg1: number
    ): { field_2148: number; alpha: number; clickthrough: boolean | undefined } {
        let var1: boolean | undefined = undefined;

        this.field_2937 = arg0.method_69();
        this.field_2938 = arg0.method_69();
        if (arg1 === -1) {
            var1 = arg0.g1() === 1;
        }
        return {
            field_2148: 0,
            alpha: 255,
            clickthrough: var1
        };
    }

    // 780 obf: bootstrap.bfy._hiu
    method_1759(this: Layer): number {
        return this.field_2935;
    }

    // 780 obf: bootstrap.bfy._kae
    method_2405(this: Layer, arg0: number): void {
        this.field_2935 = arg0;
    }

    // 780 obf: bootstrap.bfy._hiv
    method_1760(this: Layer): number {
        return this.field_2936;
    }

    // 780 obf: bootstrap.bfy._kag
    method_2406(this: Layer, arg0: number): void {
        this.field_2936 = arg0;
    }

    // 780 obf: bootstrap.bfy._kah
    method_2407(this: Layer): number {
        return this.field_2937;
    }

    // 780 obf: bootstrap.bfy._kai
    method_2408(this: Layer, arg0: number): void {
        this.field_2937 = arg0;
    }

    // 780 obf: bootstrap.bfy._kak
    method_2409(this: Layer): number {
        return this.field_2938;
    }

    // 780 obf: bootstrap.bfy._kam
    method_2410(this: Layer, arg0: number): void {
        this.field_2938 = arg0;
    }

    // 780 obf: bootstrap.bfy._kan
    method_2411(this: Layer): unknown {
        return this.field_2939;
    }

    // 780 obf: bootstrap.bfy._kao
    method_2412(this: Layer, arg0: unknown): void {
        this.field_2939 = arg0;
        this.field_2940 = this.field_2939;
    }

    // 780 obf: bootstrap.bfy._kap
    getStaticChildrenWithOptionalRenderOrder(this: Layer): unknown {
        return this.field_2940;
    }

    // 780 obf: bootstrap.bfy._kar
    method_2413(this: Layer, arg0: unknown): void {
        this.field_2940 = arg0;
    }

    // 780 obf: bootstrap.bfy._kas
    method_2414(this: Layer): ({ method_607: () => void } | undefined)[] | null {
        return this.field_2941;
    }

    // 780 obf: bootstrap.bfy._kau
    method_2415(this: Layer, arg0: ({ method_607: () => void } | undefined)[]): void {
        this.field_2941 = arg0;
    }

    // 780 obf: bootstrap.bfy._kaw
    method_2416(this: Layer): unknown[] | null {
        return this.field_2942;
    }

    // 780 obf: bootstrap.bfy._kax
    method_2417(this: Layer, arg0: unknown[]): void {
        this.field_2942 = arg0;
    }

    // 780 obf: bootstrap.bfy._kay
    method_2418(
        this: Layer,
        arg0: number,
        arg1: {
            // 780 obf: bootstrap._iq
            method_607: () => void;
        }
    ): void {
        if (this.field_2941 === null) {
            if (arg0 !== 0) {
                throw new Error('967 ' + arg0);
            }
            this.field_2941 = new Array<{ method_607: () => void } | undefined>(field_5498);
            this.field_2942 = this.field_2941;
        } else if (arg0 > 0 && this.field_2941[arg0] === undefined && this.field_2941[arg0 - 1] === undefined) {
            throw new Error('968 ' + arg0);
        } else if (arg0 === this.field_2941.length) {
            let var1 = new Array<unknown>(field_5498);
            this.field_2941 = (
                this.field_2941.concat as ((arg0: typeof var1) => ({ method_607: () => void } | undefined)[]) &
                    typeof this.field_2941.concat
            )(var1);
            if (this.field_2941 !== this.field_2942) {
                var1 = new Array<unknown>(field_5498);
                this.field_2942 = this.field_2942!.concat(var1);
            }
        }

        this.field_2941[arg0] = arg1;
        if (this.field_2941 !== this.field_2942) {
            this.field_2942![arg0] = arg1;
        }
    }

    // 780 obf: bootstrap.bfy._kaz
    method_2419(this: Layer, arg0: number, arg1: typeof ComponentPool): undefined {
        if (this.field_2941 === null) {
            return;
        }
        if (this.field_2941[arg0] === undefined) {
            return;
        }
        if (this.field_2941 !== this.field_2942) {
            for (let var1 = 0; var1 < this.field_2942!.length; var1++) {
                if (this.field_2942![var1] === this.field_2941[arg0]) {
                    this.field_2942![var1] = undefined;
                }
            }
        }
        arg1.method_2421(this.field_2941[arg0]);
        this.field_2941[arg0] = undefined;
    }

    // 780 obf: bootstrap.bfy._kbb
    method_2420(this: Layer, arg0: typeof ComponentPool): undefined {
        if (this.field_2941 === null) {
            return;
        }
        const var1 = this.field_2941 === this.field_2942;
        for (let var2 = 0; var2 < this.field_2941.length; var2++) {
            if (this.field_2941[var2] !== undefined) {
                arg0.method_2421(this.field_2941[var2]);
            }
            if (!var1) {
                this.field_2942![var2] = undefined;
            }
            this.field_2941[var2] = undefined;
        }
    }

    // 780 obf: bootstrap.bfy._iq
    method_607(this: Layer, arg0: typeof ComponentPool): void | undefined {
        if (this.field_2941 === null) {
            return;
        }
        for (let var1 = 0; var1 < this.field_2941.length; var1++) {
            if (this.field_2941[var1] === undefined) {
                continue;
            }
            arg0.method_2421(this.field_2941[var1]);
            this.field_2941[var1]!.method_607();
            this.field_2941[var1] = undefined;
            if (this.field_2941[var1] !== this.field_2942![var1]) {
                this.field_2942![var1] = undefined;
            }
        }
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(Layer.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
