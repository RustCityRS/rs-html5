import { BrowserRuntime } from '../../../../../core/platform/BrowserRuntime';

import type { Packet } from '../../../../../bytepacking/Packet';
import type { ComponentPool } from '../../../../../client/interface/ComponentPool';
import { Component } from '../Component';

// 783 obf: bootstrap.bbk
export interface Layer extends Omit<Component, 'method_272' | 'method_273' | 'method_68'> {
    // 783 obf: bootstrap.bbk._jrt
    method_277(
        arg0: {
            // 783 obf: bootstrap._itd
            method_171: () => number;

            // 783 obf: bootstrap._itb
            g1: () => number;
        },
        arg1: number
    ): { field_191: number; alpha: number; clickthrough: boolean | undefined };

    // 783 obf: bootstrap.bbk._hif
    method_272(): number;

    // 783 obf: bootstrap.bbk._kam
    method_278(arg0: number): void;

    // 783 obf: bootstrap.bbk._hig
    method_273(): number;

    // 783 obf: bootstrap.bbk._kan
    method_279(arg0: number): void;

    // 783 obf: bootstrap.bbk._kao
    method_280(): number;

    // 783 obf: bootstrap.bbk._kaq
    method_281(arg0: number): void;

    // 783 obf: bootstrap.bbk._kar
    method_282(): number;

    // 783 obf: bootstrap.bbk._kat
    method_283(arg0: number): void;

    // 783 obf: bootstrap.bbk._kav
    method_284(): unknown;

    // 783 obf: bootstrap.bbk._kaw
    method_285(arg0: unknown): void;

    // 783 obf: bootstrap.bbk._kax
    getStaticChildrenWithOptionalRenderOrder(): unknown;

    // 783 obf: bootstrap.bbk._kaz
    method_286(arg0: unknown): void;

    // 783 obf: bootstrap.bbk._kbb
    method_287(): ({ method_68: () => void } | undefined)[] | null;

    // 783 obf: bootstrap.bbk._kbc
    method_288(arg0: ({ method_68: () => void } | undefined)[]): void;

    // 783 obf: bootstrap.bbk._kbd
    method_289(): unknown[] | null;

    // 783 obf: bootstrap.bbk._kbf
    method_290(arg0: unknown[]): void;

    // 783 obf: bootstrap.bbk._kbh
    method_291(
        arg0: number,
        arg1: {
            // 783 obf: bootstrap._it
            method_68: () => void;
        }
    ): void;

    // 783 obf: bootstrap.bbk._kbi
    method_292(arg0: number, arg1: typeof ComponentPool): undefined;

    // 783 obf: bootstrap.bbk._kbj
    method_293(arg0: typeof ComponentPool): undefined;

    // 783 obf: bootstrap.bbk._it
    method_68(arg0: typeof ComponentPool): void | undefined;
    // 783 obf: bootstrap.bbk._kab
    field_207: number;
    // 783 obf: bootstrap.bbk._kac
    field_208: number;
    // 783 obf: bootstrap.bbk._kae
    field_209: number;
    // 783 obf: bootstrap.bbk._kaf
    field_210: number;
    // 783 obf: bootstrap.bbk._kag
    field_211: unknown;
    // 783 obf: bootstrap.bbk._kai
    field_212: unknown;
    // 783 obf: bootstrap.bbk._kaj
    field_213: ({ method_68: () => void } | undefined)[] | null;
    // 783 obf: bootstrap.bbk._kak
    field_214: unknown[] | null;
}

// 783 obf: bootstrap.bbk

// Candidate method: _it = destroy
// Candidate method: _jrt = decodeSpecific

// 783 obf: bootstrap.bbk.a
const field_4159 = 50;

// 783 obf: bootstrap.bbk.<init>
// 783 obf: bootstrap.bbk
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
    this.field_207 = 0;
    this.field_208 = 0;
    this.field_209 = 0;
    this.field_210 = 0;
    this.field_211 = null;
    this.field_212 = null;
    this.field_213 = null;
    this.field_214 = null;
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
    // 783 obf: bootstrap.bbk.<init>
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

    // 783 obf: bootstrap.bbk.<init>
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
    // 783 obf: bootstrap.bbk.prototype
    prototype: Pick<
        Layer,
        | 'method_277'
        | 'method_272'
        | 'method_278'
        | 'method_273'
        | 'method_279'
        | 'method_280'
        | 'method_281'
        | 'method_282'
        | 'method_283'
        | 'method_284'
        | 'method_285'
        | 'getStaticChildrenWithOptionalRenderOrder'
        | 'method_286'
        | 'method_287'
        | 'method_288'
        | 'method_289'
        | 'method_290'
        | 'method_291'
        | 'method_292'
        | 'method_293'
        | 'method_68'
    >;
};
BrowserRuntime.method_15(Component, Layer);
// 783 obf: bootstrap.bbk
class LayerMethods {
    // 783 obf: bootstrap.bbk._jrt
    method_277(
        this: Layer,
        arg0: {
            // 783 obf: bootstrap._itd
            method_171: () => number;

            // 783 obf: bootstrap._itb
            g1: () => number;
        },
        arg1: number
    ): { field_191: number; alpha: number; clickthrough: boolean | undefined } {
        let var1: boolean | undefined = undefined;

        this.field_209 = arg0.method_171();
        this.field_210 = arg0.method_171();
        if (arg1 === -1) {
            var1 = arg0.g1() === 1;
        }
        return {
            field_191: 0,
            alpha: 255,
            clickthrough: var1
        };
    }

    // 783 obf: bootstrap.bbk._hif
    method_272(this: Layer): number {
        return this.field_207;
    }

    // 783 obf: bootstrap.bbk._kam
    method_278(this: Layer, arg0: number): void {
        this.field_207 = arg0;
    }

    // 783 obf: bootstrap.bbk._hig
    method_273(this: Layer): number {
        return this.field_208;
    }

    // 783 obf: bootstrap.bbk._kan
    method_279(this: Layer, arg0: number): void {
        this.field_208 = arg0;
    }

    // 783 obf: bootstrap.bbk._kao
    method_280(this: Layer): number {
        return this.field_209;
    }

    // 783 obf: bootstrap.bbk._kaq
    method_281(this: Layer, arg0: number): void {
        this.field_209 = arg0;
    }

    // 783 obf: bootstrap.bbk._kar
    method_282(this: Layer): number {
        return this.field_210;
    }

    // 783 obf: bootstrap.bbk._kat
    method_283(this: Layer, arg0: number): void {
        this.field_210 = arg0;
    }

    // 783 obf: bootstrap.bbk._kav
    method_284(this: Layer): unknown {
        return this.field_211;
    }

    // 783 obf: bootstrap.bbk._kaw
    method_285(this: Layer, arg0: unknown): void {
        this.field_211 = arg0;
        this.field_212 = this.field_211;
    }

    // 783 obf: bootstrap.bbk._kax
    getStaticChildrenWithOptionalRenderOrder(this: Layer): unknown {
        return this.field_212;
    }

    // 783 obf: bootstrap.bbk._kaz
    method_286(this: Layer, arg0: unknown): void {
        this.field_212 = arg0;
    }

    // 783 obf: bootstrap.bbk._kbb
    method_287(this: Layer): ({ method_68: () => void } | undefined)[] | null {
        return this.field_213;
    }

    // 783 obf: bootstrap.bbk._kbc
    method_288(this: Layer, arg0: ({ method_68: () => void } | undefined)[]): void {
        this.field_213 = arg0;
    }

    // 783 obf: bootstrap.bbk._kbd
    method_289(this: Layer): unknown[] | null {
        return this.field_214;
    }

    // 783 obf: bootstrap.bbk._kbf
    method_290(this: Layer, arg0: unknown[]): void {
        this.field_214 = arg0;
    }

    // 783 obf: bootstrap.bbk._kbh
    method_291(
        this: Layer,
        arg0: number,
        arg1: {
            // 783 obf: bootstrap._it
            method_68: () => void;
        }
    ): void {
        if (this.field_213 === null) {
            if (arg0 !== 0) {
                throw new Error('1244 ' + arg0);
            }
            this.field_213 = new Array<{ method_68: () => void } | undefined>(field_4159);
            this.field_214 = this.field_213;
        } else if (arg0 > 0 && this.field_213[arg0] === undefined && this.field_213[arg0 - 1] === undefined) {
            throw new Error('1245 ' + arg0);
        } else if (arg0 === this.field_213.length) {
            let var1 = new Array<unknown>(field_4159);
            this.field_213 = (
                this.field_213.concat as ((arg0: typeof var1) => ({ method_68: () => void } | undefined)[]) & typeof this.field_213.concat
            )(var1);
            if (this.field_213 !== this.field_214) {
                var1 = new Array<unknown>(field_4159);
                this.field_214 = this.field_214!.concat(var1);
            }
        }

        this.field_213[arg0] = arg1;
        if (this.field_213 !== this.field_214) {
            this.field_214![arg0] = arg1;
        }
    }

    // 783 obf: bootstrap.bbk._kbi
    method_292(this: Layer, arg0: number, arg1: typeof ComponentPool): undefined {
        if (this.field_213 === null) {
            return;
        }
        if (this.field_213[arg0] === undefined) {
            return;
        }
        if (this.field_213 !== this.field_214) {
            for (let var1 = 0; var1 < this.field_214!.length; var1++) {
                if (this.field_214![var1] === this.field_213[arg0]) {
                    this.field_214![var1] = undefined;
                }
            }
        }
        arg1.method_294(this.field_213[arg0]);
        this.field_213[arg0] = undefined;
    }

    // 783 obf: bootstrap.bbk._kbj
    method_293(this: Layer, arg0: typeof ComponentPool): undefined {
        if (this.field_213 === null) {
            return;
        }
        const var1 = this.field_213 === this.field_214;
        for (let var2 = 0; var2 < this.field_213.length; var2++) {
            if (this.field_213[var2] !== undefined) {
                arg0.method_294(this.field_213[var2]);
            }
            if (!var1) {
                this.field_214![var2] = undefined;
            }
            this.field_213[var2] = undefined;
        }
    }

    // 783 obf: bootstrap.bbk._it
    method_68(this: Layer, arg0: typeof ComponentPool): void | undefined {
        if (this.field_213 === null) {
            return;
        }
        for (let var1 = 0; var1 < this.field_213.length; var1++) {
            if (this.field_213[var1] === undefined) {
                continue;
            }
            arg0.method_294(this.field_213[var1]);
            this.field_213[var1]!.method_68();
            this.field_213[var1] = undefined;
            if (this.field_213[var1] !== this.field_214![var1]) {
                this.field_214![var1] = undefined;
            }
        }
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(Layer.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
