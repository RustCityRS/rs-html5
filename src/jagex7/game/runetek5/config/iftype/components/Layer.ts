import { BrowserRuntime } from '../../../../../core/platform/BrowserRuntime';

import type { Packet } from '../../../../../bytepacking/Packet';
import type { ComponentPool } from '../../../../../client/interface/ComponentPool';
import { Component } from '../Component';

// 831 obf: bootstrap.bng
export interface Layer extends Omit<Component, 'method_2305' | 'method_2306' | 'method_420'> {
    // 831 obf: bootstrap.bng._kev
    method_2310(
        arg0: {
            // 831 obf: bootstrap._jgp
            method_226: () => number;

            // 831 obf: bootstrap._jgn
            g1: () => number;
        },
        arg1: number
    ): { field_2784: number; alpha: number; clickthrough: boolean | undefined };

    // 831 obf: bootstrap.bng._hqj
    method_2305(): number;

    // 831 obf: bootstrap.bng._koe
    method_2604(arg0: number): void;

    // 831 obf: bootstrap.bng._hqk
    method_2306(): number;

    // 831 obf: bootstrap.bng._kog
    method_2605(arg0: number): void;

    // 831 obf: bootstrap.bng._koh
    method_2606(): number;

    // 831 obf: bootstrap.bng._koi
    method_2607(arg0: number): void;

    // 831 obf: bootstrap.bng._kok
    method_2608(): number;

    // 831 obf: bootstrap.bng._kol
    method_2609(arg0: number): void;

    // 831 obf: bootstrap.bng._kon
    method_2322(): unknown;

    // 831 obf: bootstrap.bng._koo
    method_2610(arg0: unknown): void;

    // 831 obf: bootstrap.bng._koq
    getStaticChildrenWithOptionalRenderOrder(): unknown;

    // 831 obf: bootstrap.bng._kor
    method_2323(arg0: unknown): void;

    // 831 obf: bootstrap.bng._kos
    method_2317(): ({ method_420: () => void } | undefined)[] | null;

    // 831 obf: bootstrap.bng._kou
    method_2335(arg0: ({ method_420: () => void } | undefined)[]): void;

    // 831 obf: bootstrap.bng._kov
    method_2320(): unknown[] | null;

    // 831 obf: bootstrap.bng._kow
    method_2321(arg0: unknown[]): void;

    // 831 obf: bootstrap.bng._kox
    method_2319(
        arg0: number,
        arg1: {
            // 831 obf: bootstrap._je
            method_420: () => void;
        }
    ): void;

    // 831 obf: bootstrap.bng._koz
    method_2318(arg0: number, arg1: typeof ComponentPool): undefined;

    // 831 obf: bootstrap.bng._kpb
    method_2336(arg0: typeof ComponentPool): undefined;

    // 831 obf: bootstrap.bng._je
    method_420(arg0: typeof ComponentPool): void | undefined;
    // 831 obf: bootstrap.bng._knt
    field_3063: number;
    // 831 obf: bootstrap.bng._knu
    field_3064: number;
    // 831 obf: bootstrap.bng._knv
    field_3065: number;
    // 831 obf: bootstrap.bng._knw
    field_3066: number;
    // 831 obf: bootstrap.bng._knx
    field_3067: unknown;
    // 831 obf: bootstrap.bng._kny
    field_3068: unknown;
    // 831 obf: bootstrap.bng._koa
    field_3069: ({ method_420: () => void } | undefined)[] | null;
    // 831 obf: bootstrap.bng._koc
    field_3070: unknown[] | null;
}

// 831 obf: bootstrap.bng

// Candidate method: _je = destroy
// Candidate method: _kev = decodeSpecific

// 831 obf: bootstrap.bng.a
const field_6000 = 50;

// 831 obf: bootstrap.bng.<init>
// 831 obf: bootstrap.bng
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
    this.field_3063 = 0;
    this.field_3064 = 0;
    this.field_3065 = 0;
    this.field_3066 = 0;
    this.field_3067 = null;
    this.field_3068 = null;
    this.field_3069 = null;
    this.field_3070 = null;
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
    // 831 obf: bootstrap.bng.<init>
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

    // 831 obf: bootstrap.bng.<init>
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
    // 831 obf: bootstrap.bng.prototype
    prototype: Pick<
        Layer,
        | 'method_2310'
        | 'method_2305'
        | 'method_2604'
        | 'method_2306'
        | 'method_2605'
        | 'method_2606'
        | 'method_2607'
        | 'method_2608'
        | 'method_2609'
        | 'method_2322'
        | 'method_2610'
        | 'getStaticChildrenWithOptionalRenderOrder'
        | 'method_2323'
        | 'method_2317'
        | 'method_2335'
        | 'method_2320'
        | 'method_2321'
        | 'method_2319'
        | 'method_2318'
        | 'method_2336'
        | 'method_420'
    >;
};
BrowserRuntime.method_35(Component, Layer);
// 831 obf: bootstrap.bng
class LayerMethods {
    // 831 obf: bootstrap.bng._kev
    method_2310(
        this: Layer,
        arg0: {
            // 831 obf: bootstrap._jgp
            method_226: () => number;

            // 831 obf: bootstrap._jgn
            g1: () => number;
        },
        arg1: number
    ): { field_2784: number; alpha: number; clickthrough: boolean | undefined } {
        let var1: boolean | undefined = undefined;

        this.field_3065 = arg0.method_226();
        this.field_3066 = arg0.method_226();
        if (arg1 === -1) {
            var1 = arg0.g1() === 1;
        }
        return {
            field_2784: 0,
            alpha: 255,
            clickthrough: var1
        };
    }

    // 831 obf: bootstrap.bng._hqj
    method_2305(this: Layer): number {
        return this.field_3063;
    }

    // 831 obf: bootstrap.bng._koe
    method_2604(this: Layer, arg0: number): void {
        this.field_3063 = arg0;
    }

    // 831 obf: bootstrap.bng._hqk
    method_2306(this: Layer): number {
        return this.field_3064;
    }

    // 831 obf: bootstrap.bng._kog
    method_2605(this: Layer, arg0: number): void {
        this.field_3064 = arg0;
    }

    // 831 obf: bootstrap.bng._koh
    method_2606(this: Layer): number {
        return this.field_3065;
    }

    // 831 obf: bootstrap.bng._koi
    method_2607(this: Layer, arg0: number): void {
        this.field_3065 = arg0;
    }

    // 831 obf: bootstrap.bng._kok
    method_2608(this: Layer): number {
        return this.field_3066;
    }

    // 831 obf: bootstrap.bng._kol
    method_2609(this: Layer, arg0: number): void {
        this.field_3066 = arg0;
    }

    // 831 obf: bootstrap.bng._kon
    method_2322(this: Layer): unknown {
        return this.field_3067;
    }

    // 831 obf: bootstrap.bng._koo
    method_2610(this: Layer, arg0: unknown): void {
        this.field_3067 = arg0;
        this.field_3068 = this.field_3067;
    }

    // 831 obf: bootstrap.bng._koq
    getStaticChildrenWithOptionalRenderOrder(this: Layer): unknown {
        return this.field_3068;
    }

    // 831 obf: bootstrap.bng._kor
    method_2323(this: Layer, arg0: unknown): void {
        this.field_3068 = arg0;
    }

    // 831 obf: bootstrap.bng._kos
    method_2317(this: Layer): ({ method_420: () => void } | undefined)[] | null {
        return this.field_3069;
    }

    // 831 obf: bootstrap.bng._kou
    method_2335(this: Layer, arg0: ({ method_420: () => void } | undefined)[]): void {
        this.field_3069 = arg0;
    }

    // 831 obf: bootstrap.bng._kov
    method_2320(this: Layer): unknown[] | null {
        return this.field_3070;
    }

    // 831 obf: bootstrap.bng._kow
    method_2321(this: Layer, arg0: unknown[]): void {
        this.field_3070 = arg0;
    }

    // 831 obf: bootstrap.bng._kox
    method_2319(
        this: Layer,
        arg0: number,
        arg1: {
            // 831 obf: bootstrap._je
            method_420: () => void;
        }
    ): void {
        if (this.field_3069 === null) {
            if (arg0 !== 0) {
                throw new Error('353 ' + arg0);
            }
            this.field_3069 = new Array<{ method_420: () => void } | undefined>(field_6000);
            this.field_3070 = this.field_3069;
        } else if (arg0 > 0 && this.field_3069[arg0] === undefined && this.field_3069[arg0 - 1] === undefined) {
            throw new Error('354 ' + arg0);
        } else if (arg0 === this.field_3069.length) {
            let var1 = new Array<unknown>(field_6000);
            this.field_3069 = (
                this.field_3069.concat as ((arg0: typeof var1) => ({ method_420: () => void } | undefined)[]) &
                    typeof this.field_3069.concat
            )(var1);
            if (this.field_3069 !== this.field_3070) {
                var1 = new Array<unknown>(field_6000);
                this.field_3070 = this.field_3070!.concat(var1);
            }
        }

        this.field_3069[arg0] = arg1;
        if (this.field_3069 !== this.field_3070) {
            this.field_3070![arg0] = arg1;
        }
    }

    // 831 obf: bootstrap.bng._koz
    method_2318(this: Layer, arg0: number, arg1: typeof ComponentPool): undefined {
        if (this.field_3069 === null) {
            return;
        }
        if (this.field_3069[arg0] === undefined) {
            return;
        }
        if (this.field_3069 !== this.field_3070) {
            for (let var1 = 0; var1 < this.field_3070!.length; var1++) {
                if (this.field_3070![var1] === this.field_3069[arg0]) {
                    this.field_3070![var1] = undefined;
                }
            }
        }
        arg1.method_2611(this.field_3069[arg0]);
        this.field_3069[arg0] = undefined;
    }

    // 831 obf: bootstrap.bng._kpb
    method_2336(this: Layer, arg0: typeof ComponentPool): undefined {
        if (this.field_3069 === null) {
            return;
        }
        const var1 = this.field_3069 === this.field_3070;
        for (let var2 = 0; var2 < this.field_3069.length; var2++) {
            if (this.field_3069[var2] !== undefined) {
                arg0.method_2611(this.field_3069[var2]);
            }
            if (!var1) {
                this.field_3070![var2] = undefined;
            }
            this.field_3069[var2] = undefined;
        }
    }

    // 831 obf: bootstrap.bng._je
    method_420(this: Layer, arg0: typeof ComponentPool): void | undefined {
        if (this.field_3069 === null) {
            return;
        }
        for (let var1 = 0; var1 < this.field_3069.length; var1++) {
            if (this.field_3069[var1] === undefined) {
                continue;
            }
            arg0.method_2611(this.field_3069[var1]);
            this.field_3069[var1]!.method_420();
            this.field_3069[var1] = undefined;
            if (this.field_3069[var1] !== this.field_3070![var1]) {
                this.field_3070![var1] = undefined;
            }
        }
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(Layer.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
