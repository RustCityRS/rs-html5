import type { Packet } from '../../../../bytepacking/Packet';
import { class_107 } from '../../../../unidentified/class_107';
import { DragRenderBehaviour } from './DragRenderBehaviour';
import { HookProperties } from './componentproperties/HookProperties';
import { ServerKeyProperties } from './componentproperties/ServerKeyProperties';

// 780 obf: bootstrap.bbg

// 780 obf: bootstrap.bbg
export interface Component {
    // 780 obf: bootstrap.bbg._hau
    method_1683(arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number): void;

    // 780 obf: bootstrap.bbg._haw
    method_1684(): void;

    // 780 obf: bootstrap.bbg._hay
    method_1685(): unknown;

    // 780 obf: bootstrap.bbg._haz
    method_1686(): void;

    // 780 obf: bootstrap.bbg._hdf
    getInterfaceID(): number;

    // 780 obf: bootstrap.bbg._hdg
    getParentLayerID(): number;

    // 780 obf: bootstrap.bbg._hdh
    method_1687(): number;

    // 780 obf: bootstrap.bbg._hdj
    getStaticID(): number;

    // 780 obf: bootstrap.bbg._hdl
    getLayerID(): number;

    // 780 obf: bootstrap.bbg._hdm
    method_1688(): number;

    // 780 obf: bootstrap.bbg._gap
    method_1489(): number;

    // 780 obf: bootstrap.bbg._bfv
    method_1099(): unknown;

    // 780 obf: bootstrap.bbg._hdn
    method_1689(): number;

    // 780 obf: bootstrap.bbg._mp
    method_135(): unknown;

    // 780 obf: bootstrap.bbg._hdp
    method_1690(): number;

    // 780 obf: bootstrap.bbg._hdq
    method_1691(): number;

    // 780 obf: bootstrap.bbg._hdt
    method_1692(arg0: number): void;

    // 780 obf: bootstrap.bbg._hdv
    method_1693(): number;

    // 780 obf: bootstrap.bbg._hdx
    method_1694(arg0: number): void;

    // 780 obf: bootstrap.bbg._hdz
    method_1695(): number;

    // 780 obf: bootstrap.bbg._hea
    method_1696(arg0: number): void;

    // 780 obf: bootstrap.bbg._hec
    method_1697(): number;

    // 780 obf: bootstrap.bbg._hee
    method_1698(arg0: number): void;

    // 780 obf: bootstrap.bbg._heg
    getDataX(): number;

    // 780 obf: bootstrap.bbg._hei
    method_1699(arg0: number): void;

    // 780 obf: bootstrap.bbg._hek
    getDataY(): number;

    // 780 obf: bootstrap.bbg._hem
    method_1700(arg0: number): void;

    // 780 obf: bootstrap.bbg._heo
    getDataWidth(): number;

    // 780 obf: bootstrap.bbg._hep
    method_1701(arg0: number): void;

    // 780 obf: bootstrap.bbg._her
    getDataHeight(): number;

    // 780 obf: bootstrap.bbg._het
    method_1702(arg0: number): void;

    // 780 obf: bootstrap.bbg._hev
    method_1703(): number;

    // 780 obf: bootstrap.bbg._hex
    method_1704(arg0: number): void;

    // 780 obf: bootstrap.bbg._hez
    method_1705(): number;

    // 780 obf: bootstrap.bbg._hfa
    method_1706(arg0: number): void;

    // 780 obf: bootstrap.bbg._hfb
    getCurrentX(): number;

    // 780 obf: bootstrap.bbg._hfc
    setCurrentX(arg0: number): void;

    // 780 obf: bootstrap.bbg._hfd
    getCurrentY(): number;

    // 780 obf: bootstrap.bbg._hff
    setCurrentY(arg0: number): void;

    // 780 obf: bootstrap.bbg._hfg
    getCurrentWidth(): number;

    // 780 obf: bootstrap.bbg._hfi
    setCurrentWidth(arg0: number): void;

    // 780 obf: bootstrap.bbg._hfj
    getCurrentHeight(): number;

    // 780 obf: bootstrap.bbg._hfk
    setCurrentHeight(arg0: number): void;

    // 780 obf: bootstrap.bbg._bzj
    method_1707(): boolean;

    // 780 obf: bootstrap.bbg._hfm
    method_1708(arg0: boolean): void;

    // 780 obf: bootstrap.bbg._hfn
    method_1709(): number;

    // 780 obf: bootstrap.bbg._hfp
    method_1710(arg0: number): void;

    // 780 obf: bootstrap.bbg._hfq
    method_1711(): number;

    // 780 obf: bootstrap.bbg._hfr
    method_1712(arg0: number): void;

    // 780 obf: bootstrap.bbg._hft
    method_1713(): number;

    // 780 obf: bootstrap.bbg._hfu
    method_1714(arg0: number): void;

    // 780 obf: bootstrap.bbg._hfv
    method_1715(): boolean;

    // 780 obf: bootstrap.bbg._hfx
    method_1716(arg0: boolean): void;

    // 780 obf: bootstrap.bbg._eru
    method_647(): number;

    // 780 obf: bootstrap.bbg._bcn
    getRGBA(): number;

    // 780 obf: bootstrap.bbg._hfz
    method_1717(arg0: number): void;

    // 780 obf: bootstrap.bbg._hgb
    method_1718(): number;

    // 780 obf: bootstrap.bbg._hgd
    method_1719(arg0: number): void;

    // 780 obf: bootstrap.bbg._hgf
    method_1720(): class_107 | undefined;

    // 780 obf: bootstrap.bbg._hgh
    opKeyEnabled(): boolean;

    // 780 obf: bootstrap.bbg._hgi
    method_1721(): ServerKeyProperties | undefined;

    // 780 obf: bootstrap.bbg._hgj
    method_1722(arg0: ServerKeyProperties | undefined): void;

    // 780 obf: bootstrap.bbg._hgk
    method_1723(): string;

    // 780 obf: bootstrap.bbg._hgm
    method_1724(arg0: string): void;

    // 780 obf: bootstrap.bbg._hgo
    method_1725(arg0: number): string | null;

    // 780 obf: bootstrap.bbg._hgq
    method_1726(arg0: number, arg1: string): void;

    // 780 obf: bootstrap.bbg._hgs
    method_1727(): void;

    // 780 obf: bootstrap.bbg._hgt
    method_1728(): string | null;

    // 780 obf: bootstrap.bbg._hgv
    method_1729(arg0: string): void;

    // 780 obf: bootstrap.bbg._hgx
    method_1730(arg0: number): number;

    // 780 obf: bootstrap.bbg._hgy
    method_1731(arg0: number, arg1: number): void;

    // 780 obf: bootstrap.bbg._hha
    method_1732(): number;

    // 780 obf: bootstrap.bbg._hhb
    method_1733(arg0: number): void;

    // 780 obf: bootstrap.bbg._hhc
    method_1734(): unknown;

    // 780 obf: bootstrap.bbg._hhe
    method_1735(arg0: unknown): void;

    // 780 obf: bootstrap.bbg._hhg
    method_1736(): number;

    // 780 obf: bootstrap.bbg._hhi
    method_1737(arg0: number): void;

    // 780 obf: bootstrap.bbg._hhj
    method_1738(): number;

    // 780 obf: bootstrap.bbg._hhk
    method_1739(arg0: number): void;

    // 780 obf: bootstrap.bbg._hhm
    method_1740(): number;

    // 780 obf: bootstrap.bbg._hho
    method_1741(arg0: number): void;

    // 780 obf: bootstrap.bbg._hhq
    method_1742(): string;

    // 780 obf: bootstrap.bbg._hhr
    method_1743(arg0: string): void;

    // 780 obf: bootstrap.bbg._hhs
    method_1744(): boolean;

    // 780 obf: bootstrap.bbg._hht
    method_1745(): HookProperties | undefined;

    // 780 obf: bootstrap.bbg._hhu
    method_1746(arg0: HookProperties | undefined): void;

    // 780 obf: bootstrap.bbg._hhw
    method_1747(): unknown;

    // 780 obf: bootstrap.bbg._hhx
    method_1748(arg0: unknown): void;

    // 780 obf: bootstrap.bbg._hhz
    method_1749(arg0: Packet, arg1: number, arg2: (arg0: number) => void, arg3?: number): void;

    // 780 obf: bootstrap.bbg._hie
    method_1750(
        arg0: {
            // 780 obf: bootstrap._itl
            g1: () => number;

            // 780 obf: bootstrap._itv
            g4s: () => number;

            // 780 obf: bootstrap._iur
            method_315: () => number;
        },
        arg1: (arg0: number) => void,
        arg2: boolean,
        arg3: boolean
    ): { field_2126: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null;

    // 780 obf: bootstrap.bbg._hih
    method_1751(arg0: {
        // 780 obf: bootstrap._itl
        g1: () => number;

        // 780 obf: bootstrap._itv
        g4s: () => number;
    }): Int32Array | null;

    // 780 obf: bootstrap.bbg.getParam
    getParam(arg0: number, arg1: string | number): string | number;

    // 780 obf: bootstrap.bbg._hij
    method_1752(arg0: number, arg1: number): void;

    // 780 obf: bootstrap.bbg._hil
    method_1753(arg0: number): void;

    // 780 obf: bootstrap.bbg._him
    method_1754(): void;

    // 780 obf: bootstrap.bbg._hio
    method_1755(arg0?: unknown): void;

    // 780 obf: bootstrap.bbg._hip
    method_1756(): string;

    // 780 obf: bootstrap.bbg._hir
    method_1757(): number;

    // 780 obf: bootstrap.bbg._his
    method_1758(): void;

    // 780 obf: bootstrap.bbg._hiu
    method_1759(): number;

    // 780 obf: bootstrap.bbg._hiv
    method_1760(): number;

    // 780 obf: bootstrap.bbg._hiw
    method_1229(
        arg0: {
            // 780 obf: bootstrap._bk
            field_266: { method_1229: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown };
        },
        arg1: number,
        arg2: number
    ): unknown;

    // 780 obf: bootstrap.bbg._dxf
    method_1761(arg0?: unknown, arg1?: unknown, arg2?: unknown, arg3?: unknown): void;

    // 780 obf: bootstrap.bbg._bz
    method_1762(): boolean;

    // 780 obf: bootstrap.bbg._hiy
    method_1763(
        arg0?: unknown,
        arg1?: unknown,
        arg2?: unknown,
        arg3?: unknown,
        arg4?: unknown,
        arg5?: unknown,
        arg6?: unknown,
        arg7?: unknown,
        arg8?: unknown,
        arg9?: unknown,
        arg10?: unknown,
        arg11?: unknown,
        arg12?: unknown
    ): void;

    // 780 obf: bootstrap.bbg._iq
    method_607(): void;
    // 780 obf: bootstrap.bbg._gx
    field_2127: unknown;
    // 780 obf: bootstrap.bbg._hap
    field_2128: number;
    // 780 obf: bootstrap.bbg._haq
    field_2129: number;
    // 780 obf: bootstrap.bbg.type
    type: unknown;
    // 780 obf: bootstrap.bbg._gad
    field_549: unknown;
    // 780 obf: bootstrap.bbg._has
    layerID: number;
    // 780 obf: bootstrap.bbg._hat
    field_2130: number;
    // 780 obf: bootstrap.bbg._hbb
    field_2131: number;
    // 780 obf: bootstrap.bbg.params
    params: Record<number, string | number | undefined> | null;
    // 780 obf: bootstrap.bbg._hbd
    field_2132: number;
    // 780 obf: bootstrap.bbg._hbf
    field_2133: number;
    // 780 obf: bootstrap.bbg._hbg
    field_2134: number;
    // 780 obf: bootstrap.bbg._hbh
    modeWidth: number;
    // 780 obf: bootstrap.bbg._hbi
    modeHeight: number;
    // 780 obf: bootstrap.bbg._hbk
    field_2135: number;
    // 780 obf: bootstrap.bbg._hbm
    field_2136: number;
    // 780 obf: bootstrap.bbg._hbn
    field_2137: number;
    // 780 obf: bootstrap.bbg._hbp
    field_2138: number;
    // 780 obf: bootstrap.bbg._hbq
    field_2139: number;
    // 780 obf: bootstrap.bbg._hbr
    field_2140: number;
    // 780 obf: bootstrap.bbg._hbt
    field_2141: number;
    // 780 obf: bootstrap.bbg._hbu
    field_2142: number;
    // 780 obf: bootstrap.bbg._hbv
    field_2143: number;
    // 780 obf: bootstrap.bbg._hbx
    field_2144: number;
    // 780 obf: bootstrap.bbg._dua
    hidden: boolean;
    // 780 obf: bootstrap.bbg._hby
    field_2145: number;
    // 780 obf: bootstrap.bbg._hca
    field_2146: number;
    // 780 obf: bootstrap.bbg._hcb
    field_2147: number;
    // 780 obf: bootstrap.bbg._hcd
    clickthrough: boolean;
    // 780 obf: bootstrap.bbg._hce
    field_2148: number;
    // 780 obf: bootstrap.bbg.alpha
    alpha: number;
    // 780 obf: bootstrap.bbg._hcf
    field_2149: class_107 | undefined;
    // 780 obf: bootstrap.bbg._hcg
    field_2150: ServerKeyProperties | undefined;
    // 780 obf: bootstrap.bbg._hci
    field_2151: string;
    // 780 obf: bootstrap.bbg._hck
    field_2152: string[] | null;
    // 780 obf: bootstrap.bbg._hcl
    field_2153: string | null;
    // 780 obf: bootstrap.bbg._hcn
    field_2154: Int32Array | null;
    // 780 obf: bootstrap.bbg._hco
    field_2155: number;
    // 780 obf: bootstrap.bbg._hcp
    field_2156: unknown;
    // 780 obf: bootstrap.bbg._hcq
    field_2157: number;
    // 780 obf: bootstrap.bbg._hcs
    field_2158: number;
    // 780 obf: bootstrap.bbg._hcu
    field_2159: number;
    // 780 obf: bootstrap.bbg._hcy
    field_2160: boolean;
    // 780 obf: bootstrap.bbg._hda
    field_2161: string;
    // 780 obf: bootstrap.bbg._hdc
    hooks: HookProperties | undefined;
    // 780 obf: bootstrap.bbg._hdd
    field_2162: unknown;
    // 780 obf: bootstrap.bbg._hib
    field_2163: number;
}

// 780 obf: bootstrap.bbg

// Candidate method: _hie = decodeHook
// Candidate method: _hih = decodeHookTransmitList
// Candidate method: _hiw = isClipped

// 780 obf: bootstrap.bbg.b
let field_5130 = false;
// 780 obf: bootstrap.bbg.a
const field_5131 = new class_107({
    // 780 obf: bootstrap.bbg._ezb
    field_2119: 0,
    // 780 obf: bootstrap.bbg._ezc
    field_2120: 0
});

// 780 obf: bootstrap.bbg.<init>
// 780 obf: bootstrap.bbg
export const Component = function ComponentInitializer(
    this: Component,
    arg0: unknown,
    arg1: number,
    arg2: number,
    arg3: number,
    arg4: number,
    arg5: unknown,
    arg6: number,
    arg7: Packet,
    arg8: unknown,
    arg9: (arg0: number) => void,
    arg10: number
): void {
    this.method_1686();
    this.field_2127 = arg0;
    if (arg1 !== undefined && arg2 !== undefined && arg6 !== undefined && arg5 !== undefined && arg7 !== undefined) {
        this.field_2128 = arg1;
        this.field_2129 = arg2;
        this.type = arg5;
        this.field_549 = arg8;
        this.method_1749(arg7, arg6, arg9, arg10);
    } else if (arg1 !== undefined && arg2 !== undefined && arg3 !== undefined && arg4 !== undefined && arg5 !== undefined) {
        this.field_2128 = arg1;
        this.field_2129 = arg2;
        this.layerID = arg3;
        this.field_2130 = arg4;
        this.type = arg5;
    } else {
        throw new Error('856 ');
    }
} as {
    // 780 obf: bootstrap.bbg.<init>
    new (
        arg0: unknown,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: unknown,
        arg6: number,
        arg7: {
            // 780 obf: bootstrap._ito
            method_69: () => number;

            // 780 obf: bootstrap._itq
            method_302: () => number;

            // 780 obf: bootstrap._itm
            method_70: () => unknown;

            // 780 obf: bootstrap._itl
            g1: () => number;

            // 780 obf: bootstrap.g3
            g3: () => number;

            // 780 obf: bootstrap._iur
            method_315: (arg0?: boolean) => string | number;

            // 780 obf: bootstrap._itv
            g4s: () => number;
        },
        arg8: unknown,
        arg9: (arg0: number) => void,
        arg10: number
    ): Component;

    // 780 obf: bootstrap.bbg.<init>
    (
        this: Component,
        arg0: unknown,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: unknown,
        arg6: number,
        arg7: {
            // 780 obf: bootstrap._ito
            method_69: () => number;

            // 780 obf: bootstrap._itq
            method_302: () => number;

            // 780 obf: bootstrap._itm
            method_70: () => unknown;

            // 780 obf: bootstrap._itl
            g1: () => number;

            // 780 obf: bootstrap.g3
            g3: () => number;

            // 780 obf: bootstrap._iur
            method_315: (arg0?: boolean) => string | number;

            // 780 obf: bootstrap._itv
            g4s: () => number;
        },
        arg8: unknown,
        arg9: (arg0: number) => void,
        arg10: number
    ): void;
    // 780 obf: bootstrap.bbg.prototype
    prototype: Pick<
        Component,
        | 'method_1683'
        | 'method_1684'
        | 'method_1685'
        | 'method_1686'
        | 'getInterfaceID'
        | 'getParentLayerID'
        | 'method_1687'
        | 'getStaticID'
        | 'getLayerID'
        | 'method_1688'
        | 'method_1489'
        | 'method_1099'
        | 'method_1689'
        | 'method_135'
        | 'method_1690'
        | 'method_1691'
        | 'method_1692'
        | 'method_1693'
        | 'method_1694'
        | 'method_1695'
        | 'method_1696'
        | 'method_1697'
        | 'method_1698'
        | 'getDataX'
        | 'method_1699'
        | 'getDataY'
        | 'method_1700'
        | 'getDataWidth'
        | 'method_1701'
        | 'getDataHeight'
        | 'method_1702'
        | 'method_1703'
        | 'method_1704'
        | 'method_1705'
        | 'method_1706'
        | 'getCurrentX'
        | 'setCurrentX'
        | 'getCurrentY'
        | 'setCurrentY'
        | 'getCurrentWidth'
        | 'setCurrentWidth'
        | 'getCurrentHeight'
        | 'setCurrentHeight'
        | 'method_1707'
        | 'method_1708'
        | 'method_1709'
        | 'method_1710'
        | 'method_1711'
        | 'method_1712'
        | 'method_1713'
        | 'method_1714'
        | 'method_1715'
        | 'method_1716'
        | 'method_647'
        | 'getRGBA'
        | 'method_1717'
        | 'method_1718'
        | 'method_1719'
        | 'method_1720'
        | 'opKeyEnabled'
        | 'method_1721'
        | 'method_1722'
        | 'method_1723'
        | 'method_1724'
        | 'method_1725'
        | 'method_1726'
        | 'method_1727'
        | 'method_1728'
        | 'method_1729'
        | 'method_1730'
        | 'method_1731'
        | 'method_1732'
        | 'method_1733'
        | 'method_1734'
        | 'method_1735'
        | 'method_1736'
        | 'method_1737'
        | 'method_1738'
        | 'method_1739'
        | 'method_1740'
        | 'method_1741'
        | 'method_1742'
        | 'method_1743'
        | 'method_1744'
        | 'method_1745'
        | 'method_1746'
        | 'method_1747'
        | 'method_1748'
        | 'method_1749'
        | 'method_1750'
        | 'method_1751'
        | 'getParam'
        | 'method_1752'
        | 'method_1753'
        | 'method_1754'
        | 'method_1755'
        | 'method_1756'
        | 'method_1757'
        | 'method_1758'
        | 'method_1759'
        | 'method_1760'
        | 'method_1229'
        | 'method_1761'
        | 'method_1762'
        | 'method_1763'
        | 'method_607'
    >;
};
// 780 obf: bootstrap.bbg
class ComponentMethods {
    // 780 obf: bootstrap.bbg._hau
    method_1683(this: Component, arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number): void {
        this.field_2127 = arg0;
        this.field_2128 = arg1;
        this.field_2129 = arg2;
        this.layerID = arg3;
        this.field_2130 = arg4;
    }

    // 780 obf: bootstrap.bbg._haw
    method_1684(this: Component): void {
        this.field_2127 = undefined;
        this.field_2128 = -1;
        this.field_2129 = -1;
        this.layerID = -1;
        this.field_2130 = -1;
        this.method_1686();
    }

    // 780 obf: bootstrap.bbg._hay
    method_1685(this: Component): unknown {
        return this.field_2127;
    }

    // 780 obf: bootstrap.bbg._haz
    method_1686(this: Component): void {
        this.field_2127 = undefined;
        this.field_2128 = -1;
        this.field_2129 = -1;
        this.field_2130 = -1;
        this.layerID = -1;
        this.field_2131 = 0;
        this.params = null;
        this.field_549 = null;
        this.field_2132 = 0;
        this.field_2133 = 0;
        this.field_2134 = 0;
        this.modeWidth = 0;
        this.modeHeight = 0;
        this.field_2135 = 0;
        this.field_2136 = 0;
        this.field_2137 = 0;
        this.field_2138 = 0;
        this.field_2139 = 1;
        this.field_2140 = 1;
        this.field_2141 = 0;
        this.field_2142 = 0;
        this.field_2143 = 0;
        this.field_2144 = 0;
        this.hidden = false;
        this.field_2145 = -1;
        this.field_2146 = -1;
        this.field_2147 = -1;
        this.clickthrough = false;
        this.field_2148 = 0;
        this.alpha = 255;
        this.field_2149 = undefined;
        this.field_2150 = undefined;
        this.field_2151 = '';
        this.field_2152 = null;
        this.field_2153 = null;
        this.field_2154 = null;
        this.field_2155 = -1;
        this.field_2156 = null;
        this.field_2157 = 0;
        this.field_2158 = 0;
        this.field_2159 = DragRenderBehaviour.field_2057;
        this.field_2160 = false;
        this.field_2161 = '';
        this.hooks = undefined;
        this.field_2162 = null;
    }

    // 780 obf: bootstrap.bbg._hdf
    getInterfaceID(this: Component): number {
        return this.field_2128;
    }

    // 780 obf: bootstrap.bbg._hdg
    getParentLayerID(this: Component): number {
        return this.field_2129;
    }

    // 780 obf: bootstrap.bbg._hdh
    method_1687(this: Component): number {
        return (this.field_2128 << 16) | this.field_2129;
    }

    // 780 obf: bootstrap.bbg._hdj
    getStaticID(this: Component): number {
        return this.field_2130;
    }

    // 780 obf: bootstrap.bbg._hdl
    getLayerID(this: Component): number {
        return this.layerID;
    }

    // 780 obf: bootstrap.bbg._hdm
    method_1688(this: Component): number {
        return (this.field_2128 << 16) | this.layerID;
    }

    // 780 obf: bootstrap.bbg._gap
    method_1489(this: Component): number {
        return this.method_1687() + (this.field_2130 + 1) * Math.pow(2, 32);
    }

    // 780 obf: bootstrap.bbg._bfv
    method_1099(this: Component): unknown {
        return this.type;
    }

    // 780 obf: bootstrap.bbg._hdn
    method_1689(this: Component): number {
        return this.field_2131;
    }

    // 780 obf: bootstrap.bbg._mp
    method_135(this: Component): unknown {
        return this.field_549;
    }

    // 780 obf: bootstrap.bbg._hdp
    method_1690(this: Component): number {
        return this.field_2132;
    }

    // 780 obf: bootstrap.bbg._hdq
    method_1691(this: Component): number {
        return this.field_2133;
    }

    // 780 obf: bootstrap.bbg._hdt
    method_1692(this: Component, arg0: number): void {
        this.field_2133 = arg0;
    }

    // 780 obf: bootstrap.bbg._hdv
    method_1693(this: Component): number {
        return this.field_2134;
    }

    // 780 obf: bootstrap.bbg._hdx
    method_1694(this: Component, arg0: number): void {
        this.field_2134 = arg0;
    }

    // 780 obf: bootstrap.bbg._hdz
    method_1695(this: Component): number {
        return this.modeWidth;
    }

    // 780 obf: bootstrap.bbg._hea
    method_1696(this: Component, arg0: number): void {
        this.modeWidth = arg0;
    }

    // 780 obf: bootstrap.bbg._hec
    method_1697(this: Component): number {
        return this.modeHeight;
    }

    // 780 obf: bootstrap.bbg._hee
    method_1698(this: Component, arg0: number): void {
        this.modeHeight = arg0;
    }

    // 780 obf: bootstrap.bbg._heg
    getDataX(this: Component): number {
        return this.field_2135;
    }

    // 780 obf: bootstrap.bbg._hei
    method_1699(this: Component, arg0: number): void {
        this.field_2135 = arg0;
    }

    // 780 obf: bootstrap.bbg._hek
    getDataY(this: Component): number {
        return this.field_2136;
    }

    // 780 obf: bootstrap.bbg._hem
    method_1700(this: Component, arg0: number): void {
        this.field_2136 = arg0;
    }

    // 780 obf: bootstrap.bbg._heo
    getDataWidth(this: Component): number {
        return this.field_2137;
    }

    // 780 obf: bootstrap.bbg._hep
    method_1701(this: Component, arg0: number): void {
        this.field_2137 = arg0;
    }

    // 780 obf: bootstrap.bbg._her
    getDataHeight(this: Component): number {
        return this.field_2138;
    }

    // 780 obf: bootstrap.bbg._het
    method_1702(this: Component, arg0: number): void {
        this.field_2138 = arg0;
    }

    // 780 obf: bootstrap.bbg._hev
    method_1703(this: Component): number {
        return this.field_2139;
    }

    // 780 obf: bootstrap.bbg._hex
    method_1704(this: Component, arg0: number): void {
        this.field_2139 = arg0;
    }

    // 780 obf: bootstrap.bbg._hez
    method_1705(this: Component): number {
        return this.field_2140;
    }

    // 780 obf: bootstrap.bbg._hfa
    method_1706(this: Component, arg0: number): void {
        this.field_2140 = arg0;
    }

    // 780 obf: bootstrap.bbg._hfb
    getCurrentX(this: Component): number {
        return this.field_2141;
    }

    // 780 obf: bootstrap.bbg._hfc
    setCurrentX(this: Component, arg0: number): void {
        this.field_2141 = Math.floor(arg0);
    }

    // 780 obf: bootstrap.bbg._hfd
    getCurrentY(this: Component): number {
        return this.field_2142;
    }

    // 780 obf: bootstrap.bbg._hff
    setCurrentY(this: Component, arg0: number): void {
        this.field_2142 = Math.floor(arg0);
    }

    // 780 obf: bootstrap.bbg._hfg
    getCurrentWidth(this: Component): number {
        return this.field_2143;
    }

    // 780 obf: bootstrap.bbg._hfi
    setCurrentWidth(this: Component, arg0: number): void {
        this.field_2143 = Math.floor(arg0);
    }

    // 780 obf: bootstrap.bbg._hfj
    getCurrentHeight(this: Component): number {
        return this.field_2144;
    }

    // 780 obf: bootstrap.bbg._hfk
    setCurrentHeight(this: Component, arg0: number): void {
        this.field_2144 = Math.floor(arg0);
    }

    // 780 obf: bootstrap.bbg._bzj
    method_1707(this: Component): boolean {
        return this.hidden;
    }

    // 780 obf: bootstrap.bbg._hfm
    method_1708(this: Component, arg0: boolean): void {
        this.hidden = arg0;
    }

    // 780 obf: bootstrap.bbg._hfn
    method_1709(this: Component): number {
        return this.field_2145;
    }

    // 780 obf: bootstrap.bbg._hfp
    method_1710(this: Component, arg0: number): void {
        this.field_2145 = arg0;
    }

    // 780 obf: bootstrap.bbg._hfq
    method_1711(this: Component): number {
        return this.field_2146;
    }

    // 780 obf: bootstrap.bbg._hfr
    method_1712(this: Component, arg0: number): void {
        this.field_2146 = arg0;
    }

    // 780 obf: bootstrap.bbg._hft
    method_1713(this: Component): number {
        return this.field_2147;
    }

    // 780 obf: bootstrap.bbg._hfu
    method_1714(this: Component, arg0: number): void {
        this.field_2147 = arg0;
    }

    // 780 obf: bootstrap.bbg._hfv
    method_1715(this: Component): boolean {
        return this.clickthrough;
    }

    // 780 obf: bootstrap.bbg._hfx
    method_1716(this: Component, arg0: boolean): void {
        this.clickthrough = arg0;
    }

    // 780 obf: bootstrap.bbg._eru
    method_647(this: Component): number {
        return this.field_2148;
    }

    // 780 obf: bootstrap.bbg._bcn
    getRGBA(this: Component): number {
        return (this.field_2148 << 8) | this.alpha;
    }

    // 780 obf: bootstrap.bbg._hfz
    method_1717(this: Component, arg0: number): void {
        this.field_2148 = arg0;
    }

    // 780 obf: bootstrap.bbg._hgb
    method_1718(this: Component): number {
        return this.alpha;
    }

    // 780 obf: bootstrap.bbg._hgd
    method_1719(this: Component, arg0: number): void {
        this.alpha = arg0;
    }

    // 780 obf: bootstrap.bbg._hgf
    method_1720(this: Component): class_107 | undefined {
        return this.field_2149 ?? field_5131;
    }

    // 780 obf: bootstrap.bbg._hgh
    opKeyEnabled(this: Component): boolean {
        return this.field_2150 !== undefined;
    }

    // 780 obf: bootstrap.bbg._hgi
    method_1721(this: Component): ServerKeyProperties | undefined {
        return this.field_2150;
    }

    // 780 obf: bootstrap.bbg._hgj
    method_1722(this: Component, arg0: ServerKeyProperties | undefined): void {
        this.field_2150 = arg0;
    }

    // 780 obf: bootstrap.bbg._hgk
    method_1723(this: Component): string {
        return this.field_2151;
    }

    // 780 obf: bootstrap.bbg._hgm
    method_1724(this: Component, arg0: string): void {
        this.field_2151 = arg0;
    }

    // 780 obf: bootstrap.bbg._hgo
    method_1725(this: Component, arg0: number): string | null {
        if (this.field_2152 === null || arg0 > this.field_2152.length || this.field_2152[arg0] === undefined || this.field_2152[arg0].trim().length === 0) {
            return null;
        } else {
            return this.field_2152[arg0];
        }
    }

    // 780 obf: bootstrap.bbg._hgq
    method_1726(this: Component, arg0: number, arg1: string): void {
        if (this.field_2152 === null || this.field_2152.length <= arg0) {
            const var1 = new Array<string>(arg0 + 1);
            if (this.field_2152 !== null) {
                for (let var2 = 0; var2 < this.field_2152.length; var2++) {
                    var1[var2] = this.field_2152[var2];
                }
            }
            this.field_2152 = var1;
        }
        this.field_2152[arg0] = arg1;
    }

    // 780 obf: bootstrap.bbg._hgs
    method_1727(this: Component): void {
        this.field_2152 = null;
    }

    // 780 obf: bootstrap.bbg._hgt
    method_1728(this: Component): string | null {
        return this.field_2153;
    }

    // 780 obf: bootstrap.bbg._hgv
    method_1729(this: Component, arg0: string): void {
        this.field_2153 = arg0;
    }

    // 780 obf: bootstrap.bbg._hgx
    method_1730(this: Component, arg0: number): number {
        if (this.field_2154 === null || arg0 > this.field_2154.length || this.field_2154[arg0] === undefined) {
            return -1;
        } else {
            return this.field_2154[arg0];
        }
    }

    // 780 obf: bootstrap.bbg._hgy
    method_1731(this: Component, arg0: number, arg1: number): void {
        if (this.field_2154 === null || this.field_2154.length <= arg0) {
            const var1 = new Int32Array(arg0 + 1);
            if (this.field_2154 !== null) {
                for (let var2 = 0; var2 < this.field_2154.length; var2++) {
                    var1[var2] = this.field_2154[var2];
                }
                for (let var3 = this.field_2154.length; var3 < arg0; ++var3) {
                    var1[var3] = -1;
                }
            }
            this.field_2154 = var1;
        }
        this.field_2154[arg0] = arg1;
    }

    // 780 obf: bootstrap.bbg._hha
    method_1732(this: Component): number {
        return this.field_2155;
    }

    // 780 obf: bootstrap.bbg._hhb
    method_1733(this: Component, arg0: number): void {
        this.field_2155 = arg0;
    }

    // 780 obf: bootstrap.bbg._hhc
    method_1734(this: Component): unknown {
        return this.field_2156;
    }

    // 780 obf: bootstrap.bbg._hhe
    method_1735(this: Component, arg0: unknown): void {
        this.field_2156 = arg0;
    }

    // 780 obf: bootstrap.bbg._hhg
    method_1736(this: Component): number {
        return this.field_2157;
    }

    // 780 obf: bootstrap.bbg._hhi
    method_1737(this: Component, arg0: number): void {
        this.field_2157 = arg0;
    }

    // 780 obf: bootstrap.bbg._hhj
    method_1738(this: Component): number {
        return this.field_2158;
    }

    // 780 obf: bootstrap.bbg._hhk
    method_1739(this: Component, arg0: number): void {
        this.field_2158 = arg0;
    }

    // 780 obf: bootstrap.bbg._hhm
    method_1740(this: Component): number {
        return this.field_2159;
    }

    // 780 obf: bootstrap.bbg._hho
    method_1741(this: Component, arg0: number): void {
        this.field_2159 = arg0;
    }

    // 780 obf: bootstrap.bbg._hhq
    method_1742(this: Component): string {
        return this.field_2161;
    }

    // 780 obf: bootstrap.bbg._hhr
    method_1743(this: Component, arg0: string): void {
        this.field_2161 = arg0;
    }

    // 780 obf: bootstrap.bbg._hhs
    method_1744(this: Component): boolean {
        return this.hooks !== undefined;
    }

    // 780 obf: bootstrap.bbg._hht
    method_1745(this: Component): HookProperties | undefined {
        return this.hooks;
    }

    // 780 obf: bootstrap.bbg._hhu
    method_1746(this: Component, arg0: HookProperties | undefined): void {
        this.hooks = arg0;
    }

    // 780 obf: bootstrap.bbg._hhw
    method_1747(this: Component): unknown {
        return this.field_2162;
    }

    // 780 obf: bootstrap.bbg._hhx
    method_1748(this: Component, arg0: unknown): void {
        this.field_2162 = arg0;
    }

    // 780 obf: bootstrap.bbg._hhz
    method_1749(
        this: Component,
        arg0: {
            // 780 obf: bootstrap._ito
            method_69: () => number;

            // 780 obf: bootstrap._itq
            method_302: () => number;

            // 780 obf: bootstrap._itm
            method_70: () => number;

            // 780 obf: bootstrap._itl
            g1: () => number;

            // 780 obf: bootstrap.g3
            g3: () => number;

            // 780 obf: bootstrap._iur
            method_315: (arg0?: boolean) => string | number;

            // 780 obf: bootstrap._itv
            g4s: () => number;
        },
        arg1: number,
        arg2: (arg0: number) => void,
        arg3?: number
    ): void {
        let var1: number;
        let var2: ReturnType<typeof arg0.method_315>;

        if (arg3 === undefined) {
            this.field_2131 = arg0.method_69();
        } else {
            this.field_2131 = arg3;
        }
        this.field_2135 = arg0.method_302();
        this.field_2136 = arg0.method_302();
        this.field_2137 = arg0.method_69();
        this.field_2138 = arg0.method_69();
        this.modeWidth = arg0.method_70();
        this.modeHeight = arg0.method_70();
        this.field_2133 = arg0.method_70();
        this.field_2134 = arg0.method_70();
        this.layerID = arg0.method_69();
        if (this.layerID === 65535) {
            this.layerID = -1;
        }
        const var3 = arg0.g1();
        this.hidden = (var3 & 1) !== 0;
        if (arg1 >= 0) {
            this.clickthrough = (var3 & 2) !== 0;
        }
        const var4 = (
            this as Component & {
                method_1764: (
                    arg0: {
                        // 780 obf: bootstrap._ito
                        method_69: () => number;

                        // 780 obf: bootstrap._itq
                        method_302: () => number;

                        // 780 obf: bootstrap._itm
                        method_70: () => unknown;

                        // 780 obf: bootstrap._itl
                        g1: () => number;

                        // 780 obf: bootstrap.g3
                        g3: () => number;

                        // 780 obf: bootstrap._iur
                        method_315: (arg0?: boolean) => string | number;

                        // 780 obf: bootstrap._itv
                        g4s: () => number;
                    },
                    arg1: number,
                    arg2: number,
                    arg3: number
                ) => unknown;
            }
        ).method_1764(arg0, arg1, this.modeWidth, this.modeHeight);
        this.field_2148 = (var4 as { field_2148: number }).field_2148;
        this.alpha = (var4 as { alpha: number }).alpha;
        if ((var4 as { clickthrough: unknown }).clickthrough !== undefined) {
            this.clickthrough = (var4 as { clickthrough: boolean }).clickthrough;
        }
        const var5 = arg0.g3();
        let var6 = arg0.g1();
        if (var6 !== 0) {
            let var7 = false;
            const var8 = new ServerKeyProperties();
            const var9 = var8.method_1663();
            const var10 = var8.method_1665();
            const var11 = var8.method_1667();
            const var12 = var8.method_1671();
            while (var6 !== 0) {
                const var13 = (var6 >> 4) - 1;
                var6 = (var6 << 8) | arg0.g1();
                var6 &= 4095;
                if (var6 === 4095) {
                    var6 = -1;
                }
                const var14 = arg0.method_70();
                if (var14 !== 0) {
                    var7 = true;
                }
                const var15 = arg0.method_70();
                var11[var13] = var6;
                var9[var13] = [var14];
                var10[var13] = [var15];
                var6 = arg0.g1();
            }
            if (var7) {
                var8.setOpKeyEnabled(true);
                this.field_2150 = var8;
            }
        }
        this.field_2151 = arg0.method_315() as string;
        const var16 = arg0.g1();
        const var17 = var16 & 15;
        const var18 = var16 >> 4;
        if (var17 > 0) {
            this.field_2152 = new Array<string>(var17);
            for (let var19 = 0; var19 < var17; var19++) {
                this.field_2152[var19] = arg0.method_315() as string;
            }
        }
        if (var18 > 0) {
            const var20 = arg0.g1();
            this.field_2154 = new Int32Array(var20 + 1);
            for (let var21 = 0; var21 < this.field_2154.length; var21++) {
                this.field_2154[var21] = -1;
            }
            this.field_2154[var20] = arg0.method_69();
        }
        if (var18 > 1) {
            const var22 = arg0.g1();
            this.field_2154![var22] = arg0.method_69();
        }
        (this.field_2153 as string | number | null) = arg0.method_315();
        if (this.field_2153 === '') {
            this.field_2153 = null;
        }
        this.field_2157 = arg0.g1();
        this.field_2158 = arg0.g1();
        this.field_2159 = arg0.g1();
        this.field_2161 = arg0.method_315() as string;
        const var23 = -1;
        if (((var5 >> 11) & 127) !== 0) {
            this.field_2163 = arg0.method_69();
            if (this.field_2163 === 65535) {
                this.field_2163 = -1;
            }
            this.field_2146 = arg0.method_69();
            if (this.field_2146 === 65535) {
                this.field_2146 = -1;
            }
            this.field_2147 = arg0.method_69();
            if (this.field_2147 === 65535) {
                this.field_2147 = -1;
            }
        }
        if (arg1 >= 0) {
            this.field_2145 = arg0.method_69();
            if (this.field_2145 == 65535) {
                this.field_2145 = -1;
            }
        }
        if (var5 !== 0 || var23 !== -1) {
            this.field_2149 = new class_107({
                field_2119: var5,
                field_2120: var23
            });
        }
        if (arg1 >= 0) {
            const var24 = arg0.g1();
            for (let var25 = 0; var25 < var24; var25++) {
                var1 = arg0.g3();
                var2 = arg0.g4s();
                this.params![var1] = var2;
            }
            const var26 = arg0.g1();
            for (let var27 = 0; var27 < var26; var27++) {
                var1 = arg0.g3();
                var2 = arg0.method_315(true);
                this.params![var1] = var2;
            }
        }
        this.hooks = new HookProperties();
        field_5130 = false;
        this.hooks.method_1567(
            (
                this.method_1750 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_2126: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_1750
            )(arg0, arg2, false, false)
        );
        this.hooks.method_1577(
            (
                this.method_1750 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_2126: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_1750
            )(arg0, arg2, true, false)
        );
        this.hooks.method_1581(
            (
                this.method_1750 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_2126: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_1750
            )(arg0, arg2, true, false)
        );
        this.hooks.method_1589(
            (
                this.method_1750 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_2126: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_1750
            )(arg0, arg2, true, false)
        );
        this.hooks.method_1587(
            (
                this.method_1750 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_2126: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_1750
            )(arg0, arg2, true, false)
        );
        (
            this.hooks.method_1591 as ((
                arg0: { field_2126: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null
            ) => void) &
                typeof this.hooks.method_1591
        )(
            (
                this.method_1750 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_2126: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_1750
            )(arg0, arg2, false, true)
        );
        (
            this.hooks.method_1595 as ((
                arg0: { field_2126: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null
            ) => void) &
                typeof this.hooks.method_1595
        )(
            (
                this.method_1750 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_2126: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_1750
            )(arg0, arg2, false, true)
        );
        (
            this.hooks.method_1599 as ((
                arg0: { field_2126: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null
            ) => void) &
                typeof this.hooks.method_1599
        )(
            (
                this.method_1750 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_2126: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_1750
            )(arg0, arg2, false, true)
        );
        this.hooks.method_1614(
            (
                this.method_1750 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_2126: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_1750
            )(arg0, arg2, false, false)
        );
        this.hooks.method_1616(
            (
                this.method_1750 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_2126: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_1750
            )(arg0, arg2, false, false)
        );
        if (arg1 >= 0) {
            this.hooks.method_1618(
                (
                    this.method_1750 as ((
                        arg0_2: typeof arg0,
                        arg1: typeof arg2,
                        arg2_2: boolean,
                        arg3: boolean
                    ) => { field_2126: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                        typeof this.method_1750
                )(arg0, arg2, false, false)
            );
        }
        this.hooks.method_1579(
            (
                this.method_1750 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_2126: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_1750
            )(arg0, arg2, true, false)
        );
        this.hooks.method_1569(
            (
                this.method_1750 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_2126: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_1750
            )(arg0, arg2, true, false)
        );
        this.hooks.method_1571(
            (
                this.method_1750 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_2126: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_1750
            )(arg0, arg2, true, false)
        );
        this.hooks.method_1573(
            (
                this.method_1750 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_2126: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_1750
            )(arg0, arg2, true, false)
        );
        this.hooks.method_1575(
            (
                this.method_1750 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_2126: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_1750
            )(arg0, arg2, true, false)
        );
        this.hooks.method_1583(
            (
                this.method_1750 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_2126: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_1750
            )(arg0, arg2, true, false)
        );
        this.hooks.method_1585(
            (
                this.method_1750 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_2126: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_1750
            )(arg0, arg2, true, false)
        );
        this.hooks.method_1620(
            (
                this.method_1750 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_2126: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_1750
            )(arg0, arg2, true, false)
        );
        (
            this.hooks.method_1603 as ((
                arg0: { field_2126: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null
            ) => void) &
                typeof this.hooks.method_1603
        )(
            (
                this.method_1750 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_2126: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_1750
            )(arg0, arg2, false, true)
        );
        (
            this.hooks.method_1607 as ((
                arg0: { field_2126: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null
            ) => void) &
                typeof this.hooks.method_1607
        )(
            (
                this.method_1750 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_2126: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_1750
            )(arg0, arg2, false, true)
        );
        this.hooks.method_1593(this.method_1751(arg0));
        this.hooks.method_1597(this.method_1751(arg0));
        this.hooks.method_1601(this.method_1751(arg0));
        this.hooks.method_1605(this.method_1751(arg0));
        this.hooks.method_1609(this.method_1751(arg0));
        if (!field_5130) {
            this.hooks = undefined;
        }
    }

    // 780 obf: bootstrap.bbg._hie
    method_1750(
        this: Component,
        arg0: {
            // 780 obf: bootstrap._itl
            g1: () => number;

            // 780 obf: bootstrap._itv
            g4s: () => number;

            // 780 obf: bootstrap._iur
            method_315: () => number;
        },
        arg1: (arg0: number) => void,
        arg2: boolean,
        arg3: boolean
    ): { field_2126: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null {
        let var1: number | undefined;

        const var2 = arg0.g1();
        if (var2 === 0) {
            return null;
        }

        const var3 = {
            field_2126: new Array<{ isInteger: boolean; isObject: boolean; value: number }>(var2 - 1)
        } as {
            // 780 obf: bootstrap.bbg._hif
            field_2126: { isInteger: boolean; isObject: boolean; value: number }[];
            // 780 obf: bootstrap.bbg.scriptID
            scriptID: number;
        };

        for (let var4 = 0; var4 < var2; var4++) {
            const var5 = arg0.g1();

            if (var5 === 0) {
                var1 = arg0.g4s();
            } else if (var5 === 1) {
                var1 = arg0.method_315();
            }

            if (var4 === 0) {
                var3.scriptID = var1!;
                if (arg1 !== undefined) {
                    arg1(var3.scriptID);
                }
            } else {
                (var3.field_2126[var4 - 1] as
                    | { isInteger: boolean; isObject: boolean; value: number }
                    | { isInteger: boolean; isObject: boolean; value: number | undefined }) = {
                    isInteger: var5 === 0,
                    isObject: var5 === 1,
                    value: var1
                };
            }
        }
        this.hooks!.method_1563(arg2, arg3);
        field_5130 = true;
        return var3;
    }

    // 780 obf: bootstrap.bbg._hih
    method_1751(arg0: {
        // 780 obf: bootstrap._itl
        g1: () => number;

        // 780 obf: bootstrap._itv
        g4s: () => number;
    }): Int32Array | null {
        const var1 = arg0.g1();
        if (var1 === 0) {
            return null;
        }
        const var2 = new Int32Array(var1);
        for (let var3 = 0; var3 < var1; var3++) {
            var2[var3] = arg0.g4s();
        }
        return var2;
    }

    // 780 obf: bootstrap.bbg.getParam
    getParam(this: Component, arg0: number, arg1: string | number): string | number {
        return this.params?.[arg0] ?? arg1;
    }

    // 780 obf: bootstrap.bbg._hij
    method_1752(this: Component, arg0: number, arg1: number): void {
        if (this.params === null) {
            this.params = {};
        }
        this.params[arg0] = arg1;
    }

    // 780 obf: bootstrap.bbg._hil
    method_1753(this: Component, arg0: number): void {
        if (this.params !== null) {
            this.params[arg0] = undefined;
        }
    }

    // 780 obf: bootstrap.bbg._him
    method_1754(this: Component): void {
        this.hooks = undefined;
    }

    // 780 obf: bootstrap.bbg._hio
    method_1755(arg0?: unknown): void {}

    // 780 obf: bootstrap.bbg._hip
    method_1756(): string {
        return '';
    }

    // 780 obf: bootstrap.bbg._hir
    method_1757(): number {
        return -1;
    }

    // 780 obf: bootstrap.bbg._his
    method_1758(): void {}

    // 780 obf: bootstrap.bbg._hiu
    method_1759(): number {
        return 0;
    }

    // 780 obf: bootstrap.bbg._hiv
    method_1760(): number {
        return 0;
    }

    // 780 obf: bootstrap.bbg._hiw
    method_1229(
        this: Component,
        arg0: {
            // 780 obf: bootstrap._bk
            field_266: { method_1229: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown };
        },
        arg1: number,
        arg2: number
    ): unknown {
        return arg0.field_266.method_1229(arg1, arg2, arg1 + this.getCurrentWidth(), arg2 + this.getCurrentHeight());
    }

    // 780 obf: bootstrap.bbg._dxf
    method_1761(arg0?: unknown, arg1?: unknown, arg2?: unknown, arg3?: unknown): void {}

    // 780 obf: bootstrap.bbg._bz
    method_1762(): boolean {
        return false;
    }

    // 780 obf: bootstrap.bbg._hiy
    method_1763(
        arg0?: unknown,
        arg1?: unknown,
        arg2?: unknown,
        arg3?: unknown,
        arg4?: unknown,
        arg5?: unknown,
        arg6?: unknown,
        arg7?: unknown,
        arg8?: unknown,
        arg9?: unknown,
        arg10?: unknown,
        arg11?: unknown,
        arg12?: unknown
    ): void {}

    // 780 obf: bootstrap.bbg._iq
    method_607(): void {}
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(Component.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
