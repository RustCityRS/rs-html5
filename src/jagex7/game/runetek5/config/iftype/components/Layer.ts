import { BrowserRuntime } from '../../../../../core/platform/BrowserRuntime';

import type { Packet } from '../../../../../bytepacking/Packet';
import type { ComponentPool } from '../../../../../client/interface/ComponentPool';
import { Component } from '../Component';

// 858 obf: bootstrap.er
export interface Layer extends Omit<Component, 'method_1552' | 'method_1553' | 'destroy'> {
    // 858 obf: bootstrap.er._kcn
    decodeSpecific(
        arg0: {
            // 858 obf: bootstrap._jeg
            g2: () => number;

            // 858 obf: bootstrap._jed
            g1: () => number;
        },
        arg1: number
    ): { field_1344: number; alpha: number; clickthrough: boolean | undefined };

    // 858 obf: bootstrap.er._hok
    method_1552(): number;

    // 858 obf: bootstrap.er._kmc
    method_1762(arg0: number): void;

    // 858 obf: bootstrap.er._hom
    method_1553(): number;

    // 858 obf: bootstrap.er._kme
    method_1763(arg0: number): void;

    // 858 obf: bootstrap.er._kmf
    getScrollWidth(): number;

    // 858 obf: bootstrap.er._kmg
    setScrollWidth(arg0: number): void;

    // 858 obf: bootstrap.er._kmh
    getScrollHeight(): number;

    // 858 obf: bootstrap.er._kmj
    setScrollHeight(arg0: number): void;

    // 858 obf: bootstrap.er._kml
    method_1690(): unknown;

    // 858 obf: bootstrap.er._kmm
    method_1764(arg0: unknown): void;

    // 858 obf: bootstrap.er._kmo
    getStaticChildrenWithOptionalRenderOrder(): unknown;

    // 858 obf: bootstrap.er._kmq
    method_1691(arg0: unknown): void;

    // 858 obf: bootstrap.er._kms
    method_1686(): ({ destroy: () => void } | undefined)[] | null;

    // 858 obf: bootstrap.er._kmt
    method_1702(arg0: ({ destroy: () => void } | undefined)[]): void;

    // 858 obf: bootstrap.er._kmv
    getDynamicChildrenWithOptionalRenderOrder(): unknown[] | null;

    // 858 obf: bootstrap.er._kmx
    method_1689(arg0: unknown[]): void;

    // 858 obf: bootstrap.er._kmz
    method_1688(
        arg0: number,
        arg1: {
            // 858 obf: bootstrap._iv
            destroy: () => void;
        }
    ): void;

    // 858 obf: bootstrap.er._knb
    method_1687(arg0: number, arg1: typeof ComponentPool): undefined;

    // 858 obf: bootstrap.er._knc
    method_1703(arg0: typeof ComponentPool): undefined;

    // 858 obf: bootstrap.er._iv
    destroy(arg0: typeof ComponentPool): void | undefined;
    // 858 obf: bootstrap.er._klq
    field_1644: number;
    // 858 obf: bootstrap.er._kls
    field_1645: number;
    // 858 obf: bootstrap.er._klu
    scrollWidth: number;
    // 858 obf: bootstrap.er._klv
    scrollHeight: number;
    // 858 obf: bootstrap.er._klw
    field_1646: unknown;
    // 858 obf: bootstrap.er._klx
    field_1647: unknown;
    // 858 obf: bootstrap.er._klz
    field_1648: ({ destroy: () => void } | undefined)[] | null;
    // 858 obf: bootstrap.er._kmb
    field_1649: unknown[] | null;
}

// 858 obf: bootstrap.er

// 858 obf: bootstrap.er.a
const field_4086 = 50;

// 858 obf: bootstrap.er.<init>
// 858 obf: bootstrap.er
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
    this.field_1644 = 0;
    this.field_1645 = 0;
    this.scrollWidth = 0;
    this.scrollHeight = 0;
    this.field_1646 = null;
    this.field_1647 = null;
    this.field_1648 = null;
    this.field_1649 = null;
    (
        BrowserRuntime.method_15 as (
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
    // 858 obf: bootstrap.er.<init>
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

    // 858 obf: bootstrap.er.<init>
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
    // 858 obf: bootstrap.er.prototype
    prototype: Pick<
        Layer,
        | 'decodeSpecific'
        | 'method_1552'
        | 'method_1762'
        | 'method_1553'
        | 'method_1763'
        | 'getScrollWidth'
        | 'setScrollWidth'
        | 'getScrollHeight'
        | 'setScrollHeight'
        | 'method_1690'
        | 'method_1764'
        | 'getStaticChildrenWithOptionalRenderOrder'
        | 'method_1691'
        | 'method_1686'
        | 'method_1702'
        | 'getDynamicChildrenWithOptionalRenderOrder'
        | 'method_1689'
        | 'method_1688'
        | 'method_1687'
        | 'method_1703'
        | 'destroy'
    >;
};
BrowserRuntime.method_14(Component, Layer);
// 858 obf: bootstrap.er
class LayerMethods {
    // 858 obf: bootstrap.er._kcn
    decodeSpecific(
        this: Layer,
        arg0: {
            // 858 obf: bootstrap._jeg
            g2: () => number;

            // 858 obf: bootstrap._jed
            g1: () => number;
        },
        arg1: number
    ): { field_1344: number; alpha: number; clickthrough: boolean | undefined } {
        let var1: boolean | undefined = undefined;

        this.scrollWidth = arg0.g2();
        this.scrollHeight = arg0.g2();
        if (arg1 === -1) {
            var1 = arg0.g1() === 1;
        }
        return {
            field_1344: 0,
            alpha: 255,
            clickthrough: var1
        };
    }

    // 858 obf: bootstrap.er._hok
    method_1552(this: Layer): number {
        return this.field_1644;
    }

    // 858 obf: bootstrap.er._kmc
    method_1762(this: Layer, arg0: number): void {
        this.field_1644 = arg0;
    }

    // 858 obf: bootstrap.er._hom
    method_1553(this: Layer): number {
        return this.field_1645;
    }

    // 858 obf: bootstrap.er._kme
    method_1763(this: Layer, arg0: number): void {
        this.field_1645 = arg0;
    }

    // 858 obf: bootstrap.er._kmf
    getScrollWidth(this: Layer): number {
        return this.scrollWidth;
    }

    // 858 obf: bootstrap.er._kmg
    setScrollWidth(this: Layer, arg0: number): void {
        this.scrollWidth = arg0;
    }

    // 858 obf: bootstrap.er._kmh
    getScrollHeight(this: Layer): number {
        return this.scrollHeight;
    }

    // 858 obf: bootstrap.er._kmj
    setScrollHeight(this: Layer, arg0: number): void {
        this.scrollHeight = arg0;
    }

    // 858 obf: bootstrap.er._kml
    method_1690(this: Layer): unknown {
        return this.field_1646;
    }

    // 858 obf: bootstrap.er._kmm
    method_1764(this: Layer, arg0: unknown): void {
        this.field_1646 = arg0;
        this.field_1647 = this.field_1646;
    }

    // 858 obf: bootstrap.er._kmo
    getStaticChildrenWithOptionalRenderOrder(this: Layer): unknown {
        return this.field_1647;
    }

    // 858 obf: bootstrap.er._kmq
    method_1691(this: Layer, arg0: unknown): void {
        this.field_1647 = arg0;
    }

    // 858 obf: bootstrap.er._kms
    method_1686(this: Layer): ({ destroy: () => void } | undefined)[] | null {
        return this.field_1648;
    }

    // 858 obf: bootstrap.er._kmt
    method_1702(this: Layer, arg0: ({ destroy: () => void } | undefined)[]): void {
        this.field_1648 = arg0;
    }

    // 858 obf: bootstrap.er._kmv
    getDynamicChildrenWithOptionalRenderOrder(this: Layer): unknown[] | null {
        return this.field_1649;
    }

    // 858 obf: bootstrap.er._kmx
    method_1689(this: Layer, arg0: unknown[]): void {
        this.field_1649 = arg0;
    }

    // 858 obf: bootstrap.er._kmz
    method_1688(
        this: Layer,
        arg0: number,
        arg1: {
            // 858 obf: bootstrap._iv
            destroy: () => void;
        }
    ): void {
        if (this.field_1648 === null) {
            if (arg0 !== 0) {
                throw new Error('1218 ' + arg0);
            }
            this.field_1648 = new Array<{ destroy: () => void } | undefined>(field_4086);
            this.field_1649 = this.field_1648;
        } else if (arg0 > 0 && this.field_1648[arg0] === undefined && this.field_1648[arg0 - 1] === undefined) {
            throw new Error('1219 ' + arg0);
        } else if (arg0 === this.field_1648.length) {
            let var1 = new Array<unknown>(field_4086);
            this.field_1648 = (
                this.field_1648.concat as ((arg0: typeof var1) => ({ destroy: () => void } | undefined)[]) & typeof this.field_1648.concat
            )(var1);
            if (this.field_1648 !== this.field_1649) {
                var1 = new Array<unknown>(field_4086);
                this.field_1649 = this.field_1649!.concat(var1);
            }
        }

        this.field_1648[arg0] = arg1;
        if (this.field_1648 !== this.field_1649) {
            this.field_1649![arg0] = arg1;
        }
    }

    // 858 obf: bootstrap.er._knb
    method_1687(this: Layer, arg0: number, arg1: typeof ComponentPool): undefined {
        if (this.field_1648 === null) {
            return;
        }
        if (this.field_1648[arg0] === undefined) {
            return;
        }
        if (this.field_1648 !== this.field_1649) {
            for (let var1 = 0; var1 < this.field_1649!.length; var1++) {
                if (this.field_1649![var1] === this.field_1648[arg0]) {
                    this.field_1649![var1] = undefined;
                }
            }
        }
        arg1.method_1765(this.field_1648[arg0]);
        this.field_1648[arg0] = undefined;
    }

    // 858 obf: bootstrap.er._knc
    method_1703(this: Layer, arg0: typeof ComponentPool): undefined {
        if (this.field_1648 === null) {
            return;
        }
        const var1 = this.field_1648 === this.field_1649;
        for (let var2 = 0; var2 < this.field_1648.length; var2++) {
            if (this.field_1648[var2] !== undefined) {
                arg0.method_1765(this.field_1648[var2]);
            }
            if (!var1) {
                this.field_1649![var2] = undefined;
            }
            this.field_1648[var2] = undefined;
        }
    }

    // 858 obf: bootstrap.er._iv
    destroy(this: Layer, arg0: typeof ComponentPool): void | undefined {
        if (this.field_1648 === null) {
            return;
        }
        for (let var1 = 0; var1 < this.field_1648.length; var1++) {
            if (this.field_1648[var1] === undefined) {
                continue;
            }
            arg0.method_1765(this.field_1648[var1]);
            this.field_1648[var1]!.destroy();
            this.field_1648[var1] = undefined;
            if (this.field_1648[var1] !== this.field_1649![var1]) {
                this.field_1649![var1] = undefined;
            }
        }
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(Layer.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
