import { BrowserRuntime } from '../../../../../core/platform/BrowserRuntime';

import type { Packet } from '../../../../../bytepacking/Packet';
import type { ComponentPool } from '../../../../../client/interface/ComponentPool';
import { Component } from '../Component';

// 854 obf: bootstrap.fi
export interface Layer extends Omit<Component, 'method_2695' | 'method_2696' | 'method_302'> {
    // 854 obf: bootstrap.fi._kcf
    method_2699(
        arg0: {
            // 854 obf: bootstrap._jeh
            method_112: () => number;

            // 854 obf: bootstrap._jef
            g1: () => number;
        },
        arg1: number
    ): { field_1551: number; alpha: number; clickthrough: boolean | undefined };

    // 854 obf: bootstrap.fi._hop
    method_2695(): number;

    // 854 obf: bootstrap.fi._klr
    method_2700(arg0: number): void;

    // 854 obf: bootstrap.fi._hoq
    method_2696(): number;

    // 854 obf: bootstrap.fi._klt
    method_2701(arg0: number): void;

    // 854 obf: bootstrap.fi._klv
    method_2702(): number;

    // 854 obf: bootstrap.fi._klw
    method_2703(arg0: number): void;

    // 854 obf: bootstrap.fi._klx
    method_2704(): number;

    // 854 obf: bootstrap.fi._klz
    method_2705(arg0: number): void;

    // 854 obf: bootstrap.fi._kma
    method_2706(): unknown;

    // 854 obf: bootstrap.fi._kmb
    method_2707(arg0: unknown): void;

    // 854 obf: bootstrap.fi._kmc
    getStaticChildrenWithOptionalRenderOrder(): unknown;

    // 854 obf: bootstrap.fi._kme
    method_2708(arg0: unknown): void;

    // 854 obf: bootstrap.fi._kmg
    method_2709(): ({ method_302: () => void } | undefined)[] | null;

    // 854 obf: bootstrap.fi._kmh
    method_2710(arg0: ({ method_302: () => void } | undefined)[]): void;

    // 854 obf: bootstrap.fi._kmj
    method_2711(): unknown[] | null;

    // 854 obf: bootstrap.fi._kmk
    method_2712(arg0: unknown[]): void;

    // 854 obf: bootstrap.fi._kmm
    method_2713(
        arg0: number,
        arg1: {
            // 854 obf: bootstrap._jl
            method_302: () => void;
        }
    ): void;

    // 854 obf: bootstrap.fi._kmo
    method_2714(arg0: number, arg1: typeof ComponentPool): undefined;

    // 854 obf: bootstrap.fi._kmq
    method_2715(arg0: typeof ComponentPool): undefined;

    // 854 obf: bootstrap.fi._jl
    method_302(arg0: typeof ComponentPool): void | undefined;
    // 854 obf: bootstrap.fi._klf
    field_3274: number;
    // 854 obf: bootstrap.fi._klh
    field_3275: number;
    // 854 obf: bootstrap.fi._kli
    field_3276: number;
    // 854 obf: bootstrap.fi._klk
    field_3277: number;
    // 854 obf: bootstrap.fi._klm
    field_3278: unknown;
    // 854 obf: bootstrap.fi._kln
    field_3279: unknown;
    // 854 obf: bootstrap.fi._klp
    field_3280: ({ method_302: () => void } | undefined)[] | null;
    // 854 obf: bootstrap.fi._klq
    field_3281: unknown[] | null;
}

// 854 obf: bootstrap.fi

// Candidate method: _jl = destroy
// Candidate method: _kcf = decodeSpecific

// 854 obf: bootstrap.fi.a
const field_5986 = 50;

// 854 obf: bootstrap.fi.<init>
// 854 obf: bootstrap.fi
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
    this.field_3274 = 0;
    this.field_3275 = 0;
    this.field_3276 = 0;
    this.field_3277 = 0;
    this.field_3278 = null;
    this.field_3279 = null;
    this.field_3280 = null;
    this.field_3281 = null;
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
    // 854 obf: bootstrap.fi.<init>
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

    // 854 obf: bootstrap.fi.<init>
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
    // 854 obf: bootstrap.fi.prototype
    prototype: Pick<
        Layer,
        | 'method_2699'
        | 'method_2695'
        | 'method_2700'
        | 'method_2696'
        | 'method_2701'
        | 'method_2702'
        | 'method_2703'
        | 'method_2704'
        | 'method_2705'
        | 'method_2706'
        | 'method_2707'
        | 'getStaticChildrenWithOptionalRenderOrder'
        | 'method_2708'
        | 'method_2709'
        | 'method_2710'
        | 'method_2711'
        | 'method_2712'
        | 'method_2713'
        | 'method_2714'
        | 'method_2715'
        | 'method_302'
    >;
};
BrowserRuntime.method_15(Component, Layer);
// 854 obf: bootstrap.fi
class LayerMethods {
    // 854 obf: bootstrap.fi._kcf
    method_2699(
        this: Layer,
        arg0: {
            // 854 obf: bootstrap._jeh
            method_112: () => number;

            // 854 obf: bootstrap._jef
            g1: () => number;
        },
        arg1: number
    ): { field_1551: number; alpha: number; clickthrough: boolean | undefined } {
        let var1: boolean | undefined = undefined;

        this.field_3276 = arg0.method_112();
        this.field_3277 = arg0.method_112();
        if (arg1 === -1) {
            var1 = arg0.g1() === 1;
        }
        return {
            field_1551: 0,
            alpha: 255,
            clickthrough: var1
        };
    }

    // 854 obf: bootstrap.fi._hop
    method_2695(this: Layer): number {
        return this.field_3274;
    }

    // 854 obf: bootstrap.fi._klr
    method_2700(this: Layer, arg0: number): void {
        this.field_3274 = arg0;
    }

    // 854 obf: bootstrap.fi._hoq
    method_2696(this: Layer): number {
        return this.field_3275;
    }

    // 854 obf: bootstrap.fi._klt
    method_2701(this: Layer, arg0: number): void {
        this.field_3275 = arg0;
    }

    // 854 obf: bootstrap.fi._klv
    method_2702(this: Layer): number {
        return this.field_3276;
    }

    // 854 obf: bootstrap.fi._klw
    method_2703(this: Layer, arg0: number): void {
        this.field_3276 = arg0;
    }

    // 854 obf: bootstrap.fi._klx
    method_2704(this: Layer): number {
        return this.field_3277;
    }

    // 854 obf: bootstrap.fi._klz
    method_2705(this: Layer, arg0: number): void {
        this.field_3277 = arg0;
    }

    // 854 obf: bootstrap.fi._kma
    method_2706(this: Layer): unknown {
        return this.field_3278;
    }

    // 854 obf: bootstrap.fi._kmb
    method_2707(this: Layer, arg0: unknown): void {
        this.field_3278 = arg0;
        this.field_3279 = this.field_3278;
    }

    // 854 obf: bootstrap.fi._kmc
    getStaticChildrenWithOptionalRenderOrder(this: Layer): unknown {
        return this.field_3279;
    }

    // 854 obf: bootstrap.fi._kme
    method_2708(this: Layer, arg0: unknown): void {
        this.field_3279 = arg0;
    }

    // 854 obf: bootstrap.fi._kmg
    method_2709(this: Layer): ({ method_302: () => void } | undefined)[] | null {
        return this.field_3280;
    }

    // 854 obf: bootstrap.fi._kmh
    method_2710(this: Layer, arg0: ({ method_302: () => void } | undefined)[]): void {
        this.field_3280 = arg0;
    }

    // 854 obf: bootstrap.fi._kmj
    method_2711(this: Layer): unknown[] | null {
        return this.field_3281;
    }

    // 854 obf: bootstrap.fi._kmk
    method_2712(this: Layer, arg0: unknown[]): void {
        this.field_3281 = arg0;
    }

    // 854 obf: bootstrap.fi._kmm
    method_2713(
        this: Layer,
        arg0: number,
        arg1: {
            // 854 obf: bootstrap._jl
            method_302: () => void;
        }
    ): void {
        if (this.field_3280 === null) {
            if (arg0 !== 0) {
                throw new Error('1354 ' + arg0);
            }
            this.field_3280 = new Array<{ method_302: () => void } | undefined>(field_5986);
            this.field_3281 = this.field_3280;
        } else if (arg0 > 0 && this.field_3280[arg0] === undefined && this.field_3280[arg0 - 1] === undefined) {
            throw new Error('1355 ' + arg0);
        } else if (arg0 === this.field_3280.length) {
            let var1 = new Array<unknown>(field_5986);
            this.field_3280 = (
                this.field_3280.concat as ((arg0: typeof var1) => ({ method_302: () => void } | undefined)[]) &
                    typeof this.field_3280.concat
            )(var1);
            if (this.field_3280 !== this.field_3281) {
                var1 = new Array<unknown>(field_5986);
                this.field_3281 = this.field_3281!.concat(var1);
            }
        }

        this.field_3280[arg0] = arg1;
        if (this.field_3280 !== this.field_3281) {
            this.field_3281![arg0] = arg1;
        }
    }

    // 854 obf: bootstrap.fi._kmo
    method_2714(this: Layer, arg0: number, arg1: typeof ComponentPool): undefined {
        if (this.field_3280 === null) {
            return;
        }
        if (this.field_3280[arg0] === undefined) {
            return;
        }
        if (this.field_3280 !== this.field_3281) {
            for (let var1 = 0; var1 < this.field_3281!.length; var1++) {
                if (this.field_3281![var1] === this.field_3280[arg0]) {
                    this.field_3281![var1] = undefined;
                }
            }
        }
        arg1.method_2716(this.field_3280[arg0]);
        this.field_3280[arg0] = undefined;
    }

    // 854 obf: bootstrap.fi._kmq
    method_2715(this: Layer, arg0: typeof ComponentPool): undefined {
        if (this.field_3280 === null) {
            return;
        }
        const var1 = this.field_3280 === this.field_3281;
        for (let var2 = 0; var2 < this.field_3280.length; var2++) {
            if (this.field_3280[var2] !== undefined) {
                arg0.method_2716(this.field_3280[var2]);
            }
            if (!var1) {
                this.field_3281![var2] = undefined;
            }
            this.field_3280[var2] = undefined;
        }
    }

    // 854 obf: bootstrap.fi._jl
    method_302(this: Layer, arg0: typeof ComponentPool): void | undefined {
        if (this.field_3280 === null) {
            return;
        }
        for (let var1 = 0; var1 < this.field_3280.length; var1++) {
            if (this.field_3280[var1] === undefined) {
                continue;
            }
            arg0.method_2716(this.field_3280[var1]);
            this.field_3280[var1]!.method_302();
            this.field_3280[var1] = undefined;
            if (this.field_3280[var1] !== this.field_3281![var1]) {
                this.field_3281![var1] = undefined;
            }
        }
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(Layer.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
