import { BrowserRuntime } from '../../../../../core/platform/BrowserRuntime';

import type { Packet } from '../../../../../bytepacking/Packet';
import { Component } from '../Component';

// 858 obf: bootstrap.bvw
export interface Text extends Component {
    // 858 obf: bootstrap.bvw._kbf
    method_1554(arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number): void;

    // 858 obf: bootstrap.bvw._kbg
    method_1555(): void;

    // 858 obf: bootstrap.bvw._kcm
    method_1556(): void;

    // 858 obf: bootstrap.bvw._kcn
    decodeSpecific(arg0: Packet, arg1: number, arg2?: unknown, arg3?: unknown): { field_1344: number; alpha: number };

    // 858 obf: bootstrap.bvw._mue
    method_1766(): number;

    // 858 obf: bootstrap.bvw._muf
    method_1767(arg0: number): void;

    // 858 obf: bootstrap.bvw._muh
    method_1768(): boolean;

    // 858 obf: bootstrap.bvw._mui
    method_1769(arg0: boolean): void;

    // 858 obf: bootstrap.bvw._hof
    method_1549(): string;

    // 858 obf: bootstrap.bvw._hod
    method_1548(arg0: string): void;

    // 858 obf: bootstrap.bvw._muj
    method_1770(): number;

    // 858 obf: bootstrap.bvw._muk
    method_1771(arg0: number): void;

    // 858 obf: bootstrap.bvw._mul
    method_1772(): number;

    // 858 obf: bootstrap.bvw._mum
    method_1773(arg0: number): void;

    // 858 obf: bootstrap.bvw._mun
    method_1774(): number;

    // 858 obf: bootstrap.bvw._mup
    method_1775(arg0: number): void;

    // 858 obf: bootstrap.bvw._muq
    method_1776(): boolean;

    // 858 obf: bootstrap.bvw._mus
    method_1777(arg0: boolean): void;

    // 858 obf: bootstrap.bvw._mut
    method_1778(): number;

    // 858 obf: bootstrap.bvw._muu
    method_1779(arg0: number): void;

    // 858 obf: bootstrap.bvw._muw
    method_1780(arg0: unknown): void;

    // 858 obf: bootstrap.bvw._muz
    method_1781(): unknown;

    // 858 obf: bootstrap.bvw._hog
    method_1550(): number;

    // 858 obf: bootstrap.bvw._kdo
    method_1572(arg0: number): void;

    // 858 obf: bootstrap.bvw._kdq
    method_1573(): number;

    // 858 obf: bootstrap.bvw._kds
    method_1574(arg0: number): void;

    // 858 obf: bootstrap.bvw._zm
    method_904(arg0: {
        // 858 obf: bootstrap._zm
        method_904: (arg0: number) => unknown;
    }): unknown;
    // 858 obf: bootstrap.bvw._mtq
    field_1650: number;
    // 858 obf: bootstrap.bvw._mts
    field_1651: boolean;
    // 858 obf: bootstrap.bvw._mtt
    field_1652: string;
    // 858 obf: bootstrap.bvw._mtu
    field_1653: number;
    // 858 obf: bootstrap.bvw._mtv
    field_1654: number;
    // 858 obf: bootstrap.bvw._mtw
    field_1655: number;
    // 858 obf: bootstrap.bvw._mty
    field_1656: boolean;
    // 858 obf: bootstrap.bvw._mua
    field_1657: number;
    // 858 obf: bootstrap.bvw._muc
    field_1658: boolean;
    // 858 obf: bootstrap.bvw._kbt
    field_1566: number;
    // 858 obf: bootstrap.bvw._kbu
    field_1567: number;
    // 858 obf: bootstrap.bvw._kbx
    field_1569: boolean;
    // 858 obf: bootstrap.bvw._muy
    field_1659: unknown;
}

// 858 obf: bootstrap.bvw

// 858 obf: bootstrap.bvw.<init>
// 858 obf: bootstrap.bvw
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
    this.method_1555();
    BrowserRuntime.method_15(
        this,
        Component,
        arg0,
        arg1,
        arg2,
        arg3,
        arg4,
        arg5,
        arg6,
        arg7,
        arg8,
        arg9 as (arg0: number | string) => void,
        arg10
    );
} as {
    // 858 obf: bootstrap.bvw.<init>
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

    // 858 obf: bootstrap.bvw.<init>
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
    // 858 obf: bootstrap.bvw.prototype
    prototype: Pick<
        Text,
        | 'method_1554'
        | 'method_1555'
        | 'method_1556'
        | 'decodeSpecific'
        | 'method_1766'
        | 'method_1767'
        | 'method_1768'
        | 'method_1769'
        | 'method_1549'
        | 'method_1548'
        | 'method_1770'
        | 'method_1771'
        | 'method_1772'
        | 'method_1773'
        | 'method_1774'
        | 'method_1775'
        | 'method_1776'
        | 'method_1777'
        | 'method_1778'
        | 'method_1779'
        | 'method_1780'
        | 'method_1781'
        | 'method_1550'
        | 'method_1572'
        | 'method_1573'
        | 'method_1574'
        | 'method_904'
    >;
};
BrowserRuntime.method_14(Component, Text);
// 858 obf: bootstrap.bvw
class TextMethods {
    // 858 obf: bootstrap.bvw._kbf
    method_1554(this: Text, arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number): void {
        this.method_1495(arg0, arg1, arg2, arg3, arg4);
    }

    // 858 obf: bootstrap.bvw._kbg
    method_1555(this: Text): void {
        this.field_1650 = -1;
        this.field_1651 = true;
        this.field_1652 = '';
        this.field_1653 = 0;
        this.field_1654 = 0;
        this.field_1655 = 0;
        this.field_1656 = false;
        this.field_1657 = 0;
        this.field_1658 = false;
        this.field_1566 = -1;
        this.field_1567 = 0;
        this.field_1569 = false;
    }

    // 858 obf: bootstrap.bvw._kcm
    method_1556(this: Text): void {
        this.method_1555();
        this.method_1496();
    }

    // 858 obf: bootstrap.bvw._kcn
    decodeSpecific(this: Text, arg0: Packet, arg1: number, arg2?: unknown, arg3?: unknown): { field_1344: number; alpha: number } {
        this.field_1650 = arg0.gSmart2or4null();
        if (arg1 >= 2) {
            this.field_1651 = arg0.g1() === 1;
        }
        this.field_1652 = arg0.gjstr();
        this.field_1653 = arg0.g1();
        this.field_1654 = arg0.g1();
        this.field_1655 = arg0.g1();
        this.field_1656 = arg0.g1() === 1;
        const var1 = arg0.g4();
        const var2 = 255 - arg0.g1();
        if (arg1 >= 0) {
            this.field_1657 = arg0.g1();
        }
        return {
            field_1344: var1,
            alpha: var2
        };
    }

    // 858 obf: bootstrap.bvw._mue
    method_1766(this: Text): number {
        return this.field_1650;
    }

    // 858 obf: bootstrap.bvw._muf
    method_1767(this: Text, arg0: number): void {
        this.field_1650 = arg0;
    }

    // 858 obf: bootstrap.bvw._muh
    method_1768(this: Text): boolean {
        return this.field_1651;
    }

    // 858 obf: bootstrap.bvw._mui
    method_1769(this: Text, arg0: boolean): void {
        this.field_1651 = arg0;
    }

    // 858 obf: bootstrap.bvw._hof
    method_1549(this: Text): string {
        return this.field_1652;
    }

    // 858 obf: bootstrap.bvw._hod
    method_1548(this: Text, arg0: string): void {
        this.field_1652 = arg0;
    }

    // 858 obf: bootstrap.bvw._muj
    method_1770(this: Text): number {
        return this.field_1653;
    }

    // 858 obf: bootstrap.bvw._muk
    method_1771(this: Text, arg0: number): void {
        this.field_1653 = arg0;
    }

    // 858 obf: bootstrap.bvw._mul
    method_1772(this: Text): number {
        return this.field_1654;
    }

    // 858 obf: bootstrap.bvw._mum
    method_1773(this: Text, arg0: number): void {
        this.field_1654 = arg0;
    }

    // 858 obf: bootstrap.bvw._mun
    method_1774(this: Text): number {
        return this.field_1655;
    }

    // 858 obf: bootstrap.bvw._mup
    method_1775(this: Text, arg0: number): void {
        this.field_1655 = arg0;
    }

    // 858 obf: bootstrap.bvw._muq
    method_1776(this: Text): boolean {
        return this.field_1656;
    }

    // 858 obf: bootstrap.bvw._mus
    method_1777(this: Text, arg0: boolean): void {
        this.field_1656 = arg0;
    }

    // 858 obf: bootstrap.bvw._mut
    method_1778(this: Text): number {
        return this.field_1657;
    }

    // 858 obf: bootstrap.bvw._muu
    method_1779(this: Text, arg0: number): void {
        this.field_1657 = arg0;
    }

    // 858 obf: bootstrap.bvw._muw
    method_1780(this: Text, arg0: unknown): void {
        this.field_1659 = arg0;
    }

    // 858 obf: bootstrap.bvw._muz
    method_1781(this: Text): unknown {
        return this.field_1659;
    }

    // 858 obf: bootstrap.bvw._hog
    method_1550(this: Text): number {
        return this.field_1566;
    }

    // 858 obf: bootstrap.bvw._kdo
    method_1572(this: Text, arg0: number): void {
        this.field_1566 = arg0;
    }

    // 858 obf: bootstrap.bvw._kdq
    method_1573(this: Text): number {
        return this.field_1567;
    }

    // 858 obf: bootstrap.bvw._kds
    method_1574(this: Text, arg0: number): void {
        this.field_1567 = arg0;
    }

    // 858 obf: bootstrap.bvw._zm
    method_904(
        this: Text,
        arg0: {
            // 858 obf: bootstrap._zm
            method_904: (arg0: number) => unknown;
        }
    ): unknown {
        return arg0.method_904(this.field_1650);
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(Text.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
