import { BrowserRuntime } from '../../../../../core/platform/BrowserRuntime';

import type { Packet } from '../../../../../bytepacking/Packet';
import type { ComponentPool } from '../../../../../client/interface/ComponentPool';
import { Component } from '../Component';

// 822 obf: bootstrap.bat
export interface Layer extends Omit<Component, 'method_2859' | 'method_2860' | 'method_150'> {
    // 822 obf: bootstrap.bat._jyu
    method_2861(
        arg0: {
            // 822 obf: bootstrap._jar
            method_116: () => number;

            // 822 obf: bootstrap._jao
            g1: () => number;
        },
        arg1: number
    ): { field_3200: number; alpha: number; clickthrough: boolean | undefined };

    // 822 obf: bootstrap.bat._hok
    method_2859(): number;

    // 822 obf: bootstrap.bat._khw
    method_3045(arg0: number): void;

    // 822 obf: bootstrap.bat._hol
    method_2860(): number;

    // 822 obf: bootstrap.bat._khx
    method_3046(arg0: number): void;

    // 822 obf: bootstrap.bat._khz
    method_3047(): number;

    // 822 obf: bootstrap.bat._kib
    method_3048(arg0: number): void;

    // 822 obf: bootstrap.bat._kid
    method_3049(): number;

    // 822 obf: bootstrap.bat._kif
    method_3050(arg0: number): void;

    // 822 obf: bootstrap.bat._kig
    method_3051(): unknown;

    // 822 obf: bootstrap.bat._kih
    method_3052(arg0: unknown): void;

    // 822 obf: bootstrap.bat._kij
    getStaticChildrenWithOptionalRenderOrder(): unknown;

    // 822 obf: bootstrap.bat._kil
    method_3053(arg0: unknown): void;

    // 822 obf: bootstrap.bat._kim
    method_3054(): ({ method_150: () => void } | undefined)[] | null;

    // 822 obf: bootstrap.bat._kin
    method_3055(arg0: ({ method_150: () => void } | undefined)[]): void;

    // 822 obf: bootstrap.bat._kio
    method_3056(): unknown[] | null;

    // 822 obf: bootstrap.bat._kip
    method_3057(arg0: unknown[]): void;

    // 822 obf: bootstrap.bat._kiq
    method_3058(
        arg0: number,
        arg1: {
            // 822 obf: bootstrap._jk
            method_150: () => void;
        }
    ): void;

    // 822 obf: bootstrap.bat._kir
    method_3059(arg0: number, arg1: typeof ComponentPool): undefined;

    // 822 obf: bootstrap.bat._kis
    method_3060(arg0: typeof ComponentPool): undefined;

    // 822 obf: bootstrap.bat._jk
    method_150(arg0: typeof ComponentPool): void | undefined;
    // 822 obf: bootstrap.bat._khl
    field_3382: number;
    // 822 obf: bootstrap.bat._khm
    field_3383: number;
    // 822 obf: bootstrap.bat._kho
    field_3384: number;
    // 822 obf: bootstrap.bat._khp
    field_3385: number;
    // 822 obf: bootstrap.bat._khr
    field_3386: unknown;
    // 822 obf: bootstrap.bat._khs
    field_3387: unknown;
    // 822 obf: bootstrap.bat._khu
    field_3388: ({ method_150: () => void } | undefined)[] | null;
    // 822 obf: bootstrap.bat._khv
    field_3389: unknown[] | null;
}

// 822 obf: bootstrap.bat

// Candidate method: _jk = destroy
// Candidate method: _jyu = decodeSpecific

// 822 obf: bootstrap.bat.a
const field_6017 = 50;

// 822 obf: bootstrap.bat.<init>
// 822 obf: bootstrap.bat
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
    this.field_3382 = 0;
    this.field_3383 = 0;
    this.field_3384 = 0;
    this.field_3385 = 0;
    this.field_3386 = null;
    this.field_3387 = null;
    this.field_3388 = null;
    this.field_3389 = null;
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
    // 822 obf: bootstrap.bat.<init>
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

    // 822 obf: bootstrap.bat.<init>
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
    // 822 obf: bootstrap.bat.prototype
    prototype: Pick<
        Layer,
        | 'method_2861'
        | 'method_2859'
        | 'method_3045'
        | 'method_2860'
        | 'method_3046'
        | 'method_3047'
        | 'method_3048'
        | 'method_3049'
        | 'method_3050'
        | 'method_3051'
        | 'method_3052'
        | 'getStaticChildrenWithOptionalRenderOrder'
        | 'method_3053'
        | 'method_3054'
        | 'method_3055'
        | 'method_3056'
        | 'method_3057'
        | 'method_3058'
        | 'method_3059'
        | 'method_3060'
        | 'method_150'
    >;
};
BrowserRuntime.method_15(Component, Layer);
// 822 obf: bootstrap.bat
class LayerMethods {
    // 822 obf: bootstrap.bat._jyu
    method_2861(
        this: Layer,
        arg0: {
            // 822 obf: bootstrap._jar
            method_116: () => number;

            // 822 obf: bootstrap._jao
            g1: () => number;
        },
        arg1: number
    ): { field_3200: number; alpha: number; clickthrough: boolean | undefined } {
        let var1: boolean | undefined = undefined;

        this.field_3384 = arg0.method_116();
        this.field_3385 = arg0.method_116();
        if (arg1 === -1) {
            var1 = arg0.g1() === 1;
        }
        return {
            field_3200: 0,
            alpha: 255,
            clickthrough: var1
        };
    }

    // 822 obf: bootstrap.bat._hok
    method_2859(this: Layer): number {
        return this.field_3382;
    }

    // 822 obf: bootstrap.bat._khw
    method_3045(this: Layer, arg0: number): void {
        this.field_3382 = arg0;
    }

    // 822 obf: bootstrap.bat._hol
    method_2860(this: Layer): number {
        return this.field_3383;
    }

    // 822 obf: bootstrap.bat._khx
    method_3046(this: Layer, arg0: number): void {
        this.field_3383 = arg0;
    }

    // 822 obf: bootstrap.bat._khz
    method_3047(this: Layer): number {
        return this.field_3384;
    }

    // 822 obf: bootstrap.bat._kib
    method_3048(this: Layer, arg0: number): void {
        this.field_3384 = arg0;
    }

    // 822 obf: bootstrap.bat._kid
    method_3049(this: Layer): number {
        return this.field_3385;
    }

    // 822 obf: bootstrap.bat._kif
    method_3050(this: Layer, arg0: number): void {
        this.field_3385 = arg0;
    }

    // 822 obf: bootstrap.bat._kig
    method_3051(this: Layer): unknown {
        return this.field_3386;
    }

    // 822 obf: bootstrap.bat._kih
    method_3052(this: Layer, arg0: unknown): void {
        this.field_3386 = arg0;
        this.field_3387 = this.field_3386;
    }

    // 822 obf: bootstrap.bat._kij
    getStaticChildrenWithOptionalRenderOrder(this: Layer): unknown {
        return this.field_3387;
    }

    // 822 obf: bootstrap.bat._kil
    method_3053(this: Layer, arg0: unknown): void {
        this.field_3387 = arg0;
    }

    // 822 obf: bootstrap.bat._kim
    method_3054(this: Layer): ({ method_150: () => void } | undefined)[] | null {
        return this.field_3388;
    }

    // 822 obf: bootstrap.bat._kin
    method_3055(this: Layer, arg0: ({ method_150: () => void } | undefined)[]): void {
        this.field_3388 = arg0;
    }

    // 822 obf: bootstrap.bat._kio
    method_3056(this: Layer): unknown[] | null {
        return this.field_3389;
    }

    // 822 obf: bootstrap.bat._kip
    method_3057(this: Layer, arg0: unknown[]): void {
        this.field_3389 = arg0;
    }

    // 822 obf: bootstrap.bat._kiq
    method_3058(
        this: Layer,
        arg0: number,
        arg1: {
            // 822 obf: bootstrap._jk
            method_150: () => void;
        }
    ): void {
        if (this.field_3388 === null) {
            if (arg0 !== 0) {
                throw new Error('1090 ' + arg0);
            }
            this.field_3388 = new Array<{ method_150: () => void } | undefined>(field_6017);
            this.field_3389 = this.field_3388;
        } else if (arg0 > 0 && this.field_3388[arg0] === undefined && this.field_3388[arg0 - 1] === undefined) {
            throw new Error('1091 ' + arg0);
        } else if (arg0 === this.field_3388.length) {
            let var1 = new Array<unknown>(field_6017);
            this.field_3388 = (
                this.field_3388.concat as ((arg0: typeof var1) => ({ method_150: () => void } | undefined)[]) &
                    typeof this.field_3388.concat
            )(var1);
            if (this.field_3388 !== this.field_3389) {
                var1 = new Array<unknown>(field_6017);
                this.field_3389 = this.field_3389!.concat(var1);
            }
        }

        this.field_3388[arg0] = arg1;
        if (this.field_3388 !== this.field_3389) {
            this.field_3389![arg0] = arg1;
        }
    }

    // 822 obf: bootstrap.bat._kir
    method_3059(this: Layer, arg0: number, arg1: typeof ComponentPool): undefined {
        if (this.field_3388 === null) {
            return;
        }
        if (this.field_3388[arg0] === undefined) {
            return;
        }
        if (this.field_3388 !== this.field_3389) {
            for (let var1 = 0; var1 < this.field_3389!.length; var1++) {
                if (this.field_3389![var1] === this.field_3388[arg0]) {
                    this.field_3389![var1] = undefined;
                }
            }
        }
        arg1.method_3061(this.field_3388[arg0]);
        this.field_3388[arg0] = undefined;
    }

    // 822 obf: bootstrap.bat._kis
    method_3060(this: Layer, arg0: typeof ComponentPool): undefined {
        if (this.field_3388 === null) {
            return;
        }
        const var1 = this.field_3388 === this.field_3389;
        for (let var2 = 0; var2 < this.field_3388.length; var2++) {
            if (this.field_3388[var2] !== undefined) {
                arg0.method_3061(this.field_3388[var2]);
            }
            if (!var1) {
                this.field_3389![var2] = undefined;
            }
            this.field_3388[var2] = undefined;
        }
    }

    // 822 obf: bootstrap.bat._jk
    method_150(this: Layer, arg0: typeof ComponentPool): void | undefined {
        if (this.field_3388 === null) {
            return;
        }
        for (let var1 = 0; var1 < this.field_3388.length; var1++) {
            if (this.field_3388[var1] === undefined) {
                continue;
            }
            arg0.method_3061(this.field_3388[var1]);
            this.field_3388[var1]!.method_150();
            this.field_3388[var1] = undefined;
            if (this.field_3388[var1] !== this.field_3389![var1]) {
                this.field_3389![var1] = undefined;
            }
        }
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(Layer.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
