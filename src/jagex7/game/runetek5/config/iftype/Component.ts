import type { Packet } from '../../../../bytepacking/Packet';
import { class_69 } from '../../../../unidentified/class_69';
import { DragRenderBehaviour } from './DragRenderBehaviour';
import { HookProperties } from './componentproperties/HookProperties';
import { ServerKeyProperties } from './componentproperties/ServerKeyProperties';

// 831 obf: bootstrap.ww

// 831 obf: bootstrap.ww
export interface Component {
    // 831 obf: bootstrap.ww._hiz
    method_2229(arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number): void;

    // 831 obf: bootstrap.ww._hja
    method_2230(): void;

    // 831 obf: bootstrap.ww._hjc
    method_2231(): unknown;

    // 831 obf: bootstrap.ww._hjd
    method_2232(): void;

    // 831 obf: bootstrap.ww._hlj
    getInterfaceID(): number;

    // 831 obf: bootstrap.ww._hlk
    getParentLayerID(): number;

    // 831 obf: bootstrap.ww._hlm
    method_1735(): number;

    // 831 obf: bootstrap.ww._hlo
    getStaticID(): number;

    // 831 obf: bootstrap.ww._hlq
    getLayerID(): number;

    // 831 obf: bootstrap.ww._hls
    method_1908(): number;

    // 831 obf: bootstrap.ww._ghq
    method_2233(): number;

    // 831 obf: bootstrap.ww._yn
    method_1163(): unknown;

    // 831 obf: bootstrap.ww._hlt
    method_2234(): number;

    // 831 obf: bootstrap.ww._nj
    method_347(): unknown;

    // 831 obf: bootstrap.ww._hlu
    method_2235(): number;

    // 831 obf: bootstrap.ww._hlv
    method_2236(): number;

    // 831 obf: bootstrap.ww._hlx
    method_2237(arg0: number): void;

    // 831 obf: bootstrap.ww._hly
    method_2238(): number;

    // 831 obf: bootstrap.ww._hma
    method_2239(arg0: number): void;

    // 831 obf: bootstrap.ww._hmb
    method_2240(): number;

    // 831 obf: bootstrap.ww._hmd
    method_2241(arg0: number): void;

    // 831 obf: bootstrap.ww._hme
    method_2242(): number;

    // 831 obf: bootstrap.ww._hmf
    method_2243(arg0: number): void;

    // 831 obf: bootstrap.ww._hmh
    getDataX(): number;

    // 831 obf: bootstrap.ww._hmi
    method_2244(arg0: number): void;

    // 831 obf: bootstrap.ww._hmj
    getDataY(): number;

    // 831 obf: bootstrap.ww._hmk
    method_2245(arg0: number): void;

    // 831 obf: bootstrap.ww._hmm
    getDataWidth(): number;

    // 831 obf: bootstrap.ww._hmo
    method_2246(arg0: number): void;

    // 831 obf: bootstrap.ww._hmq
    getDataHeight(): number;

    // 831 obf: bootstrap.ww._hms
    method_2247(arg0: number): void;

    // 831 obf: bootstrap.ww._hmt
    method_2248(): number;

    // 831 obf: bootstrap.ww._hmv
    method_2249(arg0: number): void;

    // 831 obf: bootstrap.ww._hmw
    method_2250(): number;

    // 831 obf: bootstrap.ww._hmx
    method_2251(arg0: number): void;

    // 831 obf: bootstrap.ww._hmy
    getCurrentX(): number;

    // 831 obf: bootstrap.ww._hmz
    setCurrentX(arg0: number): void;

    // 831 obf: bootstrap.ww._hnb
    getCurrentY(): number;

    // 831 obf: bootstrap.ww._hnc
    setCurrentY(arg0: number): void;

    // 831 obf: bootstrap.ww._hnd
    getCurrentWidth(): number;

    // 831 obf: bootstrap.ww._hnf
    setCurrentWidth(arg0: number): void;

    // 831 obf: bootstrap.ww._hng
    getCurrentHeight(): number;

    // 831 obf: bootstrap.ww._hnh
    setCurrentHeight(arg0: number): void;

    // 831 obf: bootstrap.ww._cak
    method_2252(): boolean;

    // 831 obf: bootstrap.ww._hni
    method_2253(arg0: boolean): void;

    // 831 obf: bootstrap.ww._hnk
    method_2254(): number;

    // 831 obf: bootstrap.ww._hnm
    method_2255(arg0: number): void;

    // 831 obf: bootstrap.ww._hnn
    method_2256(): number;

    // 831 obf: bootstrap.ww._hnp
    method_2257(arg0: number): void;

    // 831 obf: bootstrap.ww._hnr
    method_2258(): number;

    // 831 obf: bootstrap.ww._hns
    method_2259(arg0: number): void;

    // 831 obf: bootstrap.ww._hnu
    method_2260(): boolean;

    // 831 obf: bootstrap.ww._hnw
    method_2261(arg0: boolean): void;

    // 831 obf: bootstrap.ww._exa
    method_502(): number;

    // 831 obf: bootstrap.ww._bdb
    getRGBA(): number;

    // 831 obf: bootstrap.ww._hny
    method_2262(arg0: number): void;

    // 831 obf: bootstrap.ww._hoa
    method_2263(): number;

    // 831 obf: bootstrap.ww._hoc
    method_2264(arg0: number): void;

    // 831 obf: bootstrap.ww._hod
    method_2265(): class_69 | undefined;

    // 831 obf: bootstrap.ww._hoe
    opKeyEnabled(): boolean;

    // 831 obf: bootstrap.ww._hog
    method_2266(): ServerKeyProperties | undefined;

    // 831 obf: bootstrap.ww._hoi
    method_2267(arg0: ServerKeyProperties | undefined): void;

    // 831 obf: bootstrap.ww._hoj
    method_2268(): string;

    // 831 obf: bootstrap.ww._hol
    method_2269(arg0: string): void;

    // 831 obf: bootstrap.ww._hon
    method_2270(arg0: number): string | null;

    // 831 obf: bootstrap.ww._hoo
    method_2271(arg0: number, arg1: string): void;

    // 831 obf: bootstrap.ww._hoq
    method_2272(): void;

    // 831 obf: bootstrap.ww._hor
    method_2273(): string | null;

    // 831 obf: bootstrap.ww._hos
    method_2274(arg0: string): void;

    // 831 obf: bootstrap.ww._hou
    method_2275(arg0: number): number;

    // 831 obf: bootstrap.ww._hov
    method_2276(arg0: number, arg1: number): void;

    // 831 obf: bootstrap.ww._how
    method_2277(): number;

    // 831 obf: bootstrap.ww._hoy
    method_2278(arg0: number): void;

    // 831 obf: bootstrap.ww._hoz
    method_2279(): unknown;

    // 831 obf: bootstrap.ww._hpa
    method_2280(arg0: unknown): void;

    // 831 obf: bootstrap.ww._hpb
    method_2281(): number;

    // 831 obf: bootstrap.ww._hpd
    method_2282(arg0: number): void;

    // 831 obf: bootstrap.ww._hpf
    method_2283(): number;

    // 831 obf: bootstrap.ww._hpg
    method_2284(arg0: number): void;

    // 831 obf: bootstrap.ww._hpi
    method_2285(): number;

    // 831 obf: bootstrap.ww._hpj
    method_2286(arg0: number): void;

    // 831 obf: bootstrap.ww._hpk
    method_2287(): string;

    // 831 obf: bootstrap.ww._hpm
    method_2288(arg0: string): void;

    // 831 obf: bootstrap.ww._hpn
    method_2289(): boolean;

    // 831 obf: bootstrap.ww._hpo
    method_2290(): HookProperties | undefined;

    // 831 obf: bootstrap.ww._hpp
    method_2291(arg0: HookProperties | undefined): void;

    // 831 obf: bootstrap.ww._hpq
    method_2292(): unknown;

    // 831 obf: bootstrap.ww._hpr
    method_2293(): unknown;

    // 831 obf: bootstrap.ww._hps
    method_2294(arg0: unknown, arg1: unknown): void;

    // 831 obf: bootstrap.ww._hpt
    method_2295(arg0: Packet, arg1: number, arg2: (arg0: number) => void, arg3?: number): void;

    // 831 obf: bootstrap.ww._hpw
    method_2296(
        arg0: {
            // 831 obf: bootstrap._jgn
            g1: () => number;

            // 831 obf: bootstrap._jgt
            g4s: () => number;

            // 831 obf: bootstrap._jhn
            method_241: () => number;
        },
        arg1: (arg0: number) => void,
        arg2: boolean,
        arg3: boolean
    ): { field_2766: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null;

    // 831 obf: bootstrap.ww._hpz
    method_2297(arg0: {
        // 831 obf: bootstrap._jgn
        g1: () => number;

        // 831 obf: bootstrap._jgt
        g4s: () => number;
    }): Int32Array | null;

    // 831 obf: bootstrap.ww.getParam
    getParam(arg0: number, arg1: string | number): string | number;

    // 831 obf: bootstrap.ww._hqa
    method_2298(arg0: number, arg1: number): void;

    // 831 obf: bootstrap.ww._hqb
    method_2299(arg0: number): void;

    // 831 obf: bootstrap.ww._hqc
    method_2300(): void;

    // 831 obf: bootstrap.ww._hqe
    method_2301(arg0?: unknown): void;

    // 831 obf: bootstrap.ww._hqf
    method_2302(): string;

    // 831 obf: bootstrap.ww._hqg
    method_2303(): number;

    // 831 obf: bootstrap.ww._hqh
    method_2304(): void;

    // 831 obf: bootstrap.ww._hqj
    method_2305(): number;

    // 831 obf: bootstrap.ww._hqk
    method_2306(): number;

    // 831 obf: bootstrap.ww._hql
    method_1080(
        arg0: {
            // 831 obf: bootstrap._bh
            field_936: { method_1080: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown };
        },
        arg1: number,
        arg2: number
    ): unknown;

    // 831 obf: bootstrap.ww._ebc
    method_2307(arg0?: unknown, arg1?: unknown, arg2?: unknown, arg3?: unknown): void;

    // 831 obf: bootstrap.ww._bx
    method_2308(): boolean;

    // 831 obf: bootstrap.ww._hqm
    method_2309(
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

    // 831 obf: bootstrap.ww._je
    method_420(): void;
    // 831 obf: bootstrap.ww._hf
    myList: unknown;
    // 831 obf: bootstrap.ww._hit
    field_2352: number;
    // 831 obf: bootstrap.ww._hiv
    field_2767: number;
    // 831 obf: bootstrap.ww.type
    type: unknown;
    // 831 obf: bootstrap.ww._ggu
    field_362: unknown;
    // 831 obf: bootstrap.ww._hix
    layerID: number;
    // 831 obf: bootstrap.ww._hiy
    field_2768: number;
    // 831 obf: bootstrap.ww._hje
    field_2769: number;
    // 831 obf: bootstrap.ww.params
    params: Record<number, string | number | undefined> | null;
    // 831 obf: bootstrap.ww._hjg
    field_2770: number;
    // 831 obf: bootstrap.ww._hjh
    field_2771: number;
    // 831 obf: bootstrap.ww._hjj
    field_2772: number;
    // 831 obf: bootstrap.ww._hjl
    modeWidth: number;
    // 831 obf: bootstrap.ww._hjm
    modeHeight: number;
    // 831 obf: bootstrap.ww._hjo
    field_2773: number;
    // 831 obf: bootstrap.ww._hjq
    field_2774: number;
    // 831 obf: bootstrap.ww._hjr
    field_2775: number;
    // 831 obf: bootstrap.ww._hjt
    field_2776: number;
    // 831 obf: bootstrap.ww._hjv
    field_2777: number;
    // 831 obf: bootstrap.ww._hjx
    field_2778: number;
    // 831 obf: bootstrap.ww._hjy
    field_2779: number;
    // 831 obf: bootstrap.ww._hjz
    field_2780: number;
    // 831 obf: bootstrap.ww._hka
    currentWidth: number;
    // 831 obf: bootstrap.ww._hkb
    currentHeight: number;
    // 831 obf: bootstrap.ww._dwo
    hidden: boolean;
    // 831 obf: bootstrap.ww._hkd
    field_2781: number;
    // 831 obf: bootstrap.ww._hkf
    field_2782: number;
    // 831 obf: bootstrap.ww._hkg
    field_2783: number;
    // 831 obf: bootstrap.ww._hkh
    clickthrough: boolean;
    // 831 obf: bootstrap.ww._hki
    field_2784: number;
    // 831 obf: bootstrap.ww.alpha
    alpha: number;
    // 831 obf: bootstrap.ww._hkk
    field_2785: class_69 | undefined;
    // 831 obf: bootstrap.ww._hkl
    field_2786: ServerKeyProperties | undefined;
    // 831 obf: bootstrap.ww._hkn
    field_2787: string;
    // 831 obf: bootstrap.ww._hko
    field_2788: string[] | null;
    // 831 obf: bootstrap.ww._hkp
    field_2789: string | null;
    // 831 obf: bootstrap.ww._hkr
    field_2790: Int32Array | null;
    // 831 obf: bootstrap.ww._hkt
    field_2791: number;
    // 831 obf: bootstrap.ww._hku
    field_2792: unknown;
    // 831 obf: bootstrap.ww._hkw
    field_2793: number;
    // 831 obf: bootstrap.ww._hkx
    field_2794: number;
    // 831 obf: bootstrap.ww._hky
    field_2795: number;
    // 831 obf: bootstrap.ww._hlc
    field_2796: boolean;
    // 831 obf: bootstrap.ww._hld
    field_2797: string;
    // 831 obf: bootstrap.ww._hlf
    hooks: HookProperties | undefined;
    // 831 obf: bootstrap.ww._hlg
    field_2798: unknown;
    // 831 obf: bootstrap.ww._hli
    field_2799: unknown;
    // 831 obf: bootstrap.ww._hpv
    field_2800: number;
}

// 831 obf: bootstrap.ww

// Candidate method: _hpw = decodeHook
// Candidate method: _hpz = decodeHookTransmitList
// Candidate method: _hql = isClipped

// 831 obf: bootstrap.ww.b
let field_5860 = false;
// 831 obf: bootstrap.ww.a
const field_5861 = new class_69({
    // 831 obf: bootstrap.ww._few
    field_2748: 0,
    // 831 obf: bootstrap.ww._fey
    field_2749: 0
});

// 831 obf: bootstrap.ww.<init>
// 831 obf: bootstrap.ww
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
    this.method_2232();
    this.myList = arg0;
    if (arg1 !== undefined && arg2 !== undefined && arg6 !== undefined && arg5 !== undefined && arg7 !== undefined) {
        this.field_2352 = arg1;
        this.field_2767 = arg2;
        this.type = arg5;
        this.field_362 = arg8;
        this.method_2295(arg7, arg6, arg9, arg10);
    } else if (arg1 !== undefined && arg2 !== undefined && arg3 !== undefined && arg4 !== undefined && arg5 !== undefined) {
        this.field_2352 = arg1;
        this.field_2767 = arg2;
        this.layerID = arg3;
        this.field_2768 = arg4;
        this.type = arg5;
    } else {
        throw new Error('241 ');
    }
} as {
    // 831 obf: bootstrap.ww.<init>
    new (
        arg0: unknown,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: unknown,
        arg6: number,
        arg7: {
            // 831 obf: bootstrap._jgp
            method_226: () => number;

            // 831 obf: bootstrap._jgq
            method_227: () => number;

            // 831 obf: bootstrap._jgo
            method_225: () => unknown;

            // 831 obf: bootstrap._jgn
            g1: () => number;

            // 831 obf: bootstrap.g3
            g3: () => number;

            // 831 obf: bootstrap._jhn
            method_241: (arg0?: boolean) => string | number;

            // 831 obf: bootstrap._jgt
            g4s: () => number;
        },
        arg8: unknown,
        arg9: (arg0: number) => void,
        arg10: number
    ): Component;

    // 831 obf: bootstrap.ww.<init>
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
            // 831 obf: bootstrap._jgp
            method_226: () => number;

            // 831 obf: bootstrap._jgq
            method_227: () => number;

            // 831 obf: bootstrap._jgo
            method_225: () => unknown;

            // 831 obf: bootstrap._jgn
            g1: () => number;

            // 831 obf: bootstrap.g3
            g3: () => number;

            // 831 obf: bootstrap._jhn
            method_241: (arg0?: boolean) => string | number;

            // 831 obf: bootstrap._jgt
            g4s: () => number;
        },
        arg8: unknown,
        arg9: (arg0: number) => void,
        arg10: number
    ): void;
    // 831 obf: bootstrap.ww.prototype
    prototype: Pick<
        Component,
        | 'method_2229'
        | 'method_2230'
        | 'method_2231'
        | 'method_2232'
        | 'getInterfaceID'
        | 'getParentLayerID'
        | 'method_1735'
        | 'getStaticID'
        | 'getLayerID'
        | 'method_1908'
        | 'method_2233'
        | 'method_1163'
        | 'method_2234'
        | 'method_347'
        | 'method_2235'
        | 'method_2236'
        | 'method_2237'
        | 'method_2238'
        | 'method_2239'
        | 'method_2240'
        | 'method_2241'
        | 'method_2242'
        | 'method_2243'
        | 'getDataX'
        | 'method_2244'
        | 'getDataY'
        | 'method_2245'
        | 'getDataWidth'
        | 'method_2246'
        | 'getDataHeight'
        | 'method_2247'
        | 'method_2248'
        | 'method_2249'
        | 'method_2250'
        | 'method_2251'
        | 'getCurrentX'
        | 'setCurrentX'
        | 'getCurrentY'
        | 'setCurrentY'
        | 'getCurrentWidth'
        | 'setCurrentWidth'
        | 'getCurrentHeight'
        | 'setCurrentHeight'
        | 'method_2252'
        | 'method_2253'
        | 'method_2254'
        | 'method_2255'
        | 'method_2256'
        | 'method_2257'
        | 'method_2258'
        | 'method_2259'
        | 'method_2260'
        | 'method_2261'
        | 'method_502'
        | 'getRGBA'
        | 'method_2262'
        | 'method_2263'
        | 'method_2264'
        | 'method_2265'
        | 'opKeyEnabled'
        | 'method_2266'
        | 'method_2267'
        | 'method_2268'
        | 'method_2269'
        | 'method_2270'
        | 'method_2271'
        | 'method_2272'
        | 'method_2273'
        | 'method_2274'
        | 'method_2275'
        | 'method_2276'
        | 'method_2277'
        | 'method_2278'
        | 'method_2279'
        | 'method_2280'
        | 'method_2281'
        | 'method_2282'
        | 'method_2283'
        | 'method_2284'
        | 'method_2285'
        | 'method_2286'
        | 'method_2287'
        | 'method_2288'
        | 'method_2289'
        | 'method_2290'
        | 'method_2291'
        | 'method_2292'
        | 'method_2293'
        | 'method_2294'
        | 'method_2295'
        | 'method_2296'
        | 'method_2297'
        | 'getParam'
        | 'method_2298'
        | 'method_2299'
        | 'method_2300'
        | 'method_2301'
        | 'method_2302'
        | 'method_2303'
        | 'method_2304'
        | 'method_2305'
        | 'method_2306'
        | 'method_1080'
        | 'method_2307'
        | 'method_2308'
        | 'method_2309'
        | 'method_420'
    >;
};
// 831 obf: bootstrap.ww
class ComponentMethods {
    // 831 obf: bootstrap.ww._hiz
    method_2229(this: Component, arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number): void {
        this.myList = arg0;
        this.field_2352 = arg1;
        this.field_2767 = arg2;
        this.layerID = arg3;
        this.field_2768 = arg4;
    }

    // 831 obf: bootstrap.ww._hja
    method_2230(this: Component): void {
        this.myList = undefined;
        this.field_2352 = -1;
        this.field_2767 = -1;
        this.layerID = -1;
        this.field_2768 = -1;
        this.method_2232();
    }

    // 831 obf: bootstrap.ww._hjc
    method_2231(this: Component): unknown {
        return this.myList;
    }

    // 831 obf: bootstrap.ww._hjd
    method_2232(this: Component): void {
        this.myList = undefined;
        this.field_2352 = -1;
        this.field_2767 = -1;
        this.field_2768 = -1;
        this.layerID = -1;
        this.field_2769 = 0;
        this.params = null;
        this.field_362 = null;
        this.field_2770 = 0;
        this.field_2771 = 0;
        this.field_2772 = 0;
        this.modeWidth = 0;
        this.modeHeight = 0;
        this.field_2773 = 0;
        this.field_2774 = 0;
        this.field_2775 = 0;
        this.field_2776 = 0;
        this.field_2777 = 1;
        this.field_2778 = 1;
        this.field_2779 = 0;
        this.field_2780 = 0;
        this.currentWidth = 0;
        this.currentHeight = 0;
        this.hidden = false;
        this.field_2781 = -1;
        this.field_2782 = -1;
        this.field_2783 = -1;
        this.clickthrough = false;
        this.field_2784 = 0;
        this.alpha = 255;
        this.field_2785 = undefined;
        this.field_2786 = undefined;
        this.field_2787 = '';
        this.field_2788 = null;
        this.field_2789 = null;
        this.field_2790 = null;
        this.field_2791 = -1;
        this.field_2792 = null;
        this.field_2793 = 0;
        this.field_2794 = 0;
        this.field_2795 = DragRenderBehaviour.field_2750;
        this.field_2796 = false;
        this.field_2797 = '';
        this.hooks = undefined;
        this.field_2798 = undefined;
        this.field_2799 = undefined;
    }

    // 831 obf: bootstrap.ww._hlj
    getInterfaceID(this: Component): number {
        return this.field_2352;
    }

    // 831 obf: bootstrap.ww._hlk
    getParentLayerID(this: Component): number {
        return this.field_2767;
    }

    // 831 obf: bootstrap.ww._hlm
    method_1735(this: Component): number {
        return (this.field_2352 << 16) | this.field_2767;
    }

    // 831 obf: bootstrap.ww._hlo
    getStaticID(this: Component): number {
        return this.field_2768;
    }

    // 831 obf: bootstrap.ww._hlq
    getLayerID(this: Component): number {
        return this.layerID;
    }

    // 831 obf: bootstrap.ww._hls
    method_1908(this: Component): number {
        return (this.field_2352 << 16) | this.layerID;
    }

    // 831 obf: bootstrap.ww._ghq
    method_2233(this: Component): number {
        return this.method_1735() + (this.field_2768 + 1) * Math.pow(2, 32);
    }

    // 831 obf: bootstrap.ww._yn
    method_1163(this: Component): unknown {
        return this.type;
    }

    // 831 obf: bootstrap.ww._hlt
    method_2234(this: Component): number {
        return this.field_2769;
    }

    // 831 obf: bootstrap.ww._nj
    method_347(this: Component): unknown {
        return this.field_362;
    }

    // 831 obf: bootstrap.ww._hlu
    method_2235(this: Component): number {
        return this.field_2770;
    }

    // 831 obf: bootstrap.ww._hlv
    method_2236(this: Component): number {
        return this.field_2771;
    }

    // 831 obf: bootstrap.ww._hlx
    method_2237(this: Component, arg0: number): void {
        this.field_2771 = arg0;
    }

    // 831 obf: bootstrap.ww._hly
    method_2238(this: Component): number {
        return this.field_2772;
    }

    // 831 obf: bootstrap.ww._hma
    method_2239(this: Component, arg0: number): void {
        this.field_2772 = arg0;
    }

    // 831 obf: bootstrap.ww._hmb
    method_2240(this: Component): number {
        return this.modeWidth;
    }

    // 831 obf: bootstrap.ww._hmd
    method_2241(this: Component, arg0: number): void {
        this.modeWidth = arg0;
    }

    // 831 obf: bootstrap.ww._hme
    method_2242(this: Component): number {
        return this.modeHeight;
    }

    // 831 obf: bootstrap.ww._hmf
    method_2243(this: Component, arg0: number): void {
        this.modeHeight = arg0;
    }

    // 831 obf: bootstrap.ww._hmh
    getDataX(this: Component): number {
        return this.field_2773;
    }

    // 831 obf: bootstrap.ww._hmi
    method_2244(this: Component, arg0: number): void {
        this.field_2773 = arg0;
    }

    // 831 obf: bootstrap.ww._hmj
    getDataY(this: Component): number {
        return this.field_2774;
    }

    // 831 obf: bootstrap.ww._hmk
    method_2245(this: Component, arg0: number): void {
        this.field_2774 = arg0;
    }

    // 831 obf: bootstrap.ww._hmm
    getDataWidth(this: Component): number {
        return this.field_2775;
    }

    // 831 obf: bootstrap.ww._hmo
    method_2246(this: Component, arg0: number): void {
        this.field_2775 = arg0;
    }

    // 831 obf: bootstrap.ww._hmq
    getDataHeight(this: Component): number {
        return this.field_2776;
    }

    // 831 obf: bootstrap.ww._hms
    method_2247(this: Component, arg0: number): void {
        this.field_2776 = arg0;
    }

    // 831 obf: bootstrap.ww._hmt
    method_2248(this: Component): number {
        return this.field_2777;
    }

    // 831 obf: bootstrap.ww._hmv
    method_2249(this: Component, arg0: number): void {
        this.field_2777 = arg0;
    }

    // 831 obf: bootstrap.ww._hmw
    method_2250(this: Component): number {
        return this.field_2778;
    }

    // 831 obf: bootstrap.ww._hmx
    method_2251(this: Component, arg0: number): void {
        this.field_2778 = arg0;
    }

    // 831 obf: bootstrap.ww._hmy
    getCurrentX(this: Component): number {
        return this.field_2779;
    }

    // 831 obf: bootstrap.ww._hmz
    setCurrentX(this: Component, arg0: number): void {
        this.field_2779 = Math.floor(arg0);
    }

    // 831 obf: bootstrap.ww._hnb
    getCurrentY(this: Component): number {
        return this.field_2780;
    }

    // 831 obf: bootstrap.ww._hnc
    setCurrentY(this: Component, arg0: number): void {
        this.field_2780 = Math.floor(arg0);
    }

    // 831 obf: bootstrap.ww._hnd
    getCurrentWidth(this: Component): number {
        return this.currentWidth;
    }

    // 831 obf: bootstrap.ww._hnf
    setCurrentWidth(this: Component, arg0: number): void {
        this.currentWidth = Math.floor(arg0);
    }

    // 831 obf: bootstrap.ww._hng
    getCurrentHeight(this: Component): number {
        return this.currentHeight;
    }

    // 831 obf: bootstrap.ww._hnh
    setCurrentHeight(this: Component, arg0: number): void {
        this.currentHeight = Math.floor(arg0);
    }

    // 831 obf: bootstrap.ww._cak
    method_2252(this: Component): boolean {
        return this.hidden;
    }

    // 831 obf: bootstrap.ww._hni
    method_2253(this: Component, arg0: boolean): void {
        this.hidden = arg0;
    }

    // 831 obf: bootstrap.ww._hnk
    method_2254(this: Component): number {
        return this.field_2781;
    }

    // 831 obf: bootstrap.ww._hnm
    method_2255(this: Component, arg0: number): void {
        this.field_2781 = arg0;
    }

    // 831 obf: bootstrap.ww._hnn
    method_2256(this: Component): number {
        return this.field_2782;
    }

    // 831 obf: bootstrap.ww._hnp
    method_2257(this: Component, arg0: number): void {
        this.field_2782 = arg0;
    }

    // 831 obf: bootstrap.ww._hnr
    method_2258(this: Component): number {
        return this.field_2783;
    }

    // 831 obf: bootstrap.ww._hns
    method_2259(this: Component, arg0: number): void {
        this.field_2783 = arg0;
    }

    // 831 obf: bootstrap.ww._hnu
    method_2260(this: Component): boolean {
        return this.clickthrough;
    }

    // 831 obf: bootstrap.ww._hnw
    method_2261(this: Component, arg0: boolean): void {
        this.clickthrough = arg0;
    }

    // 831 obf: bootstrap.ww._exa
    method_502(this: Component): number {
        return this.field_2784;
    }

    // 831 obf: bootstrap.ww._bdb
    getRGBA(this: Component): number {
        return (this.field_2784 << 8) | this.alpha;
    }

    // 831 obf: bootstrap.ww._hny
    method_2262(this: Component, arg0: number): void {
        this.field_2784 = arg0;
    }

    // 831 obf: bootstrap.ww._hoa
    method_2263(this: Component): number {
        return this.alpha;
    }

    // 831 obf: bootstrap.ww._hoc
    method_2264(this: Component, arg0: number): void {
        this.alpha = arg0;
    }

    // 831 obf: bootstrap.ww._hod
    method_2265(this: Component): class_69 | undefined {
        return this.field_2785 ?? field_5861;
    }

    // 831 obf: bootstrap.ww._hoe
    opKeyEnabled(this: Component): boolean {
        return this.field_2786 !== undefined;
    }

    // 831 obf: bootstrap.ww._hog
    method_2266(this: Component): ServerKeyProperties | undefined {
        return this.field_2786;
    }

    // 831 obf: bootstrap.ww._hoi
    method_2267(this: Component, arg0: ServerKeyProperties | undefined): void {
        this.field_2786 = arg0;
    }

    // 831 obf: bootstrap.ww._hoj
    method_2268(this: Component): string {
        return this.field_2787;
    }

    // 831 obf: bootstrap.ww._hol
    method_2269(this: Component, arg0: string): void {
        this.field_2787 = arg0;
    }

    // 831 obf: bootstrap.ww._hon
    method_2270(this: Component, arg0: number): string | null {
        if (this.field_2788 === null || arg0 > this.field_2788.length || this.field_2788[arg0] === undefined || this.field_2788[arg0].trim().length === 0) {
            return null;
        } else {
            return this.field_2788[arg0];
        }
    }

    // 831 obf: bootstrap.ww._hoo
    method_2271(this: Component, arg0: number, arg1: string): void {
        if (this.field_2788 === null || this.field_2788.length <= arg0) {
            const var1 = new Array<string>(arg0 + 1);
            if (this.field_2788 !== null) {
                for (let var2 = 0; var2 < this.field_2788.length; var2++) {
                    var1[var2] = this.field_2788[var2];
                }
            }
            this.field_2788 = var1;
        }
        this.field_2788[arg0] = arg1;
    }

    // 831 obf: bootstrap.ww._hoq
    method_2272(this: Component): void {
        this.field_2788 = null;
    }

    // 831 obf: bootstrap.ww._hor
    method_2273(this: Component): string | null {
        return this.field_2789;
    }

    // 831 obf: bootstrap.ww._hos
    method_2274(this: Component, arg0: string): void {
        this.field_2789 = arg0;
    }

    // 831 obf: bootstrap.ww._hou
    method_2275(this: Component, arg0: number): number {
        if (this.field_2790 === null || arg0 > this.field_2790.length || this.field_2790[arg0] === undefined) {
            return -1;
        } else {
            return this.field_2790[arg0];
        }
    }

    // 831 obf: bootstrap.ww._hov
    method_2276(this: Component, arg0: number, arg1: number): void {
        if (this.field_2790 === null || this.field_2790.length <= arg0) {
            const var1 = new Int32Array(arg0 + 1);
            if (this.field_2790 !== null) {
                for (let var2 = 0; var2 < this.field_2790.length; var2++) {
                    var1[var2] = this.field_2790[var2];
                }
                for (let var3 = this.field_2790.length; var3 < arg0; ++var3) {
                    var1[var3] = -1;
                }
            }
            this.field_2790 = var1;
        }
        this.field_2790[arg0] = arg1;
    }

    // 831 obf: bootstrap.ww._how
    method_2277(this: Component): number {
        return this.field_2791;
    }

    // 831 obf: bootstrap.ww._hoy
    method_2278(this: Component, arg0: number): void {
        this.field_2791 = arg0;
    }

    // 831 obf: bootstrap.ww._hoz
    method_2279(this: Component): unknown {
        return this.field_2792;
    }

    // 831 obf: bootstrap.ww._hpa
    method_2280(this: Component, arg0: unknown): void {
        this.field_2792 = arg0;
    }

    // 831 obf: bootstrap.ww._hpb
    method_2281(this: Component): number {
        return this.field_2793;
    }

    // 831 obf: bootstrap.ww._hpd
    method_2282(this: Component, arg0: number): void {
        this.field_2793 = arg0;
    }

    // 831 obf: bootstrap.ww._hpf
    method_2283(this: Component): number {
        return this.field_2794;
    }

    // 831 obf: bootstrap.ww._hpg
    method_2284(this: Component, arg0: number): void {
        this.field_2794 = arg0;
    }

    // 831 obf: bootstrap.ww._hpi
    method_2285(this: Component): number {
        return this.field_2795;
    }

    // 831 obf: bootstrap.ww._hpj
    method_2286(this: Component, arg0: number): void {
        this.field_2795 = arg0;
    }

    // 831 obf: bootstrap.ww._hpk
    method_2287(this: Component): string {
        return this.field_2797;
    }

    // 831 obf: bootstrap.ww._hpm
    method_2288(this: Component, arg0: string): void {
        this.field_2797 = arg0;
    }

    // 831 obf: bootstrap.ww._hpn
    method_2289(this: Component): boolean {
        return this.hooks !== undefined;
    }

    // 831 obf: bootstrap.ww._hpo
    method_2290(this: Component): HookProperties | undefined {
        return this.hooks;
    }

    // 831 obf: bootstrap.ww._hpp
    method_2291(this: Component, arg0: HookProperties | undefined): void {
        this.hooks = arg0;
    }

    // 831 obf: bootstrap.ww._hpq
    method_2292(this: Component): unknown {
        return this.field_2798;
    }

    // 831 obf: bootstrap.ww._hpr
    method_2293(this: Component): unknown {
        return this.field_2799;
    }

    // 831 obf: bootstrap.ww._hps
    method_2294(this: Component, arg0: unknown, arg1: unknown): void {
        this.field_2798 = arg0;
        this.field_2799 = arg1;
    }

    // 831 obf: bootstrap.ww._hpt
    method_2295(
        this: Component,
        arg0: {
            // 831 obf: bootstrap._jgp
            method_226: () => number;

            // 831 obf: bootstrap._jgq
            method_227: () => number;

            // 831 obf: bootstrap._jgo
            method_225: () => number;

            // 831 obf: bootstrap._jgn
            g1: () => number;

            // 831 obf: bootstrap.g3
            g3: () => number;

            // 831 obf: bootstrap._jhn
            method_241: (arg0?: boolean) => string | number;

            // 831 obf: bootstrap._jgt
            g4s: () => number;
        },
        arg1: number,
        arg2: (arg0: number) => void,
        arg3?: number
    ): void {
        let var1: number;
        let var2: ReturnType<typeof arg0.method_241>;

        if (arg3 === undefined) {
            this.field_2769 = arg0.method_226();
        } else {
            this.field_2769 = arg3;
        }
        this.field_2773 = arg0.method_227();
        this.field_2774 = arg0.method_227();
        this.field_2775 = arg0.method_226();
        this.field_2776 = arg0.method_226();
        this.modeWidth = arg0.method_225();
        this.modeHeight = arg0.method_225();
        this.field_2771 = arg0.method_225();
        this.field_2772 = arg0.method_225();
        this.layerID = arg0.method_226();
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
                method_2310: (
                    arg0: {
                        // 831 obf: bootstrap._jgp
                        method_226: () => number;

                        // 831 obf: bootstrap._jgq
                        method_227: () => number;

                        // 831 obf: bootstrap._jgo
                        method_225: () => unknown;

                        // 831 obf: bootstrap._jgn
                        g1: () => number;

                        // 831 obf: bootstrap.g3
                        g3: () => number;

                        // 831 obf: bootstrap._jhn
                        method_241: (arg0?: boolean) => string | number;

                        // 831 obf: bootstrap._jgt
                        g4s: () => number;
                    },
                    arg1: number,
                    arg2: number,
                    arg3: number
                ) => unknown;
            }
        ).method_2310(arg0, arg1, this.modeWidth, this.modeHeight);
        this.field_2784 = (var4 as { field_2784: number }).field_2784;
        this.alpha = (var4 as { alpha: number }).alpha;
        if ((var4 as { clickthrough: unknown }).clickthrough !== undefined) {
            this.clickthrough = (var4 as { clickthrough: boolean }).clickthrough;
        }
        const var5 = arg0.g3();
        let var6 = arg0.g1();
        if (var6 !== 0) {
            let var7 = false;
            const var8 = new ServerKeyProperties();
            const var9 = var8.getOpKey();
            const var10 = var8.getOpKeyModifiers();
            const var11 = var8.getOpKeyRate();
            const var12 = var8.getOpKeyChar();
            while (var6 !== 0) {
                const var13 = (var6 >> 4) - 1;
                var6 = (var6 << 8) | arg0.g1();
                var6 &= 4095;
                if (var6 === 4095) {
                    var6 = -1;
                }
                const var14 = arg0.method_225();
                if (var14 !== 0) {
                    var7 = true;
                }
                const var15 = arg0.method_225();
                var11[var13] = var6;
                var9[var13] = [var14];
                var10[var13] = [var15];
                var6 = arg0.g1();
            }
            if (var7) {
                var8.setOpKeyEnabled(true);
                this.field_2786 = var8;
            }
        }
        this.field_2787 = arg0.method_241() as string;
        const var16 = arg0.g1();
        const var17 = var16 & 15;
        const var18 = var16 >> 4;
        if (var17 > 0) {
            this.field_2788 = new Array<string>(var17);
            for (let var19 = 0; var19 < var17; var19++) {
                this.field_2788[var19] = arg0.method_241() as string;
            }
        }
        if (var18 > 0) {
            const var20 = arg0.g1();
            this.field_2790 = new Int32Array(var20 + 1);
            for (let var21 = 0; var21 < this.field_2790.length; var21++) {
                this.field_2790[var21] = -1;
            }
            this.field_2790[var20] = arg0.method_226();
        }
        if (var18 > 1) {
            const var22 = arg0.g1();
            this.field_2790![var22] = arg0.method_226();
        }
        (this.field_2789 as string | number | null) = arg0.method_241();
        if (this.field_2789 === '') {
            this.field_2789 = null;
        }
        this.field_2793 = arg0.g1();
        this.field_2794 = arg0.g1();
        this.field_2795 = arg0.g1();
        this.field_2797 = arg0.method_241() as string;
        const var23 = -1;
        if (((var5 >> 11) & 127) !== 0) {
            this.field_2800 = arg0.method_226();
            if (this.field_2800 === 65535) {
                this.field_2800 = -1;
            }
            this.field_2782 = arg0.method_226();
            if (this.field_2782 === 65535) {
                this.field_2782 = -1;
            }
            this.field_2783 = arg0.method_226();
            if (this.field_2783 === 65535) {
                this.field_2783 = -1;
            }
        }
        if (arg1 >= 0) {
            this.field_2781 = arg0.method_226();
            if (this.field_2781 == 65535) {
                this.field_2781 = -1;
            }
        }
        if (var5 !== 0 || var23 !== -1) {
            this.field_2785 = new class_69({
                field_2748: var5,
                field_2749: var23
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
                var2 = arg0.method_241(true);
                this.params![var1] = var2;
            }
        }
        this.hooks = new HookProperties();
        field_5860 = false;
        this.hooks.setOnLoad(
            (
                this.method_2296 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_2766: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_2296
            )(arg0, arg2, false, false)
        );
        this.hooks.setOnMouseOver(
            (
                this.method_2296 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_2766: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_2296
            )(arg0, arg2, true, false)
        );
        this.hooks.setOnMouseLeave(
            (
                this.method_2296 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_2766: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_2296
            )(arg0, arg2, true, false)
        );
        this.hooks.setOnTargetLeave(
            (
                this.method_2296 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_2766: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_2296
            )(arg0, arg2, true, false)
        );
        this.hooks.setOnTargetEnter(
            (
                this.method_2296 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_2766: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_2296
            )(arg0, arg2, true, false)
        );
        (
            this.hooks.setOnVarTransmit as ((
                arg0: { field_2766: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null
            ) => void) &
                typeof this.hooks.setOnVarTransmit
        )(
            (
                this.method_2296 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_2766: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_2296
            )(arg0, arg2, false, true)
        );
        (
            this.hooks.setOnInvTransmit as ((
                arg0: { field_2766: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null
            ) => void) &
                typeof this.hooks.setOnInvTransmit
        )(
            (
                this.method_2296 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_2766: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_2296
            )(arg0, arg2, false, true)
        );
        (
            this.hooks.setOnStatTransmit as ((
                arg0: { field_2766: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null
            ) => void) &
                typeof this.hooks.setOnStatTransmit
        )(
            (
                this.method_2296 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_2766: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_2296
            )(arg0, arg2, false, true)
        );
        this.hooks.setOnTimer(
            (
                this.method_2296 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_2766: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_2296
            )(arg0, arg2, false, false)
        );
        this.hooks.setOnOp(
            (
                this.method_2296 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_2766: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_2296
            )(arg0, arg2, false, false)
        );
        if (arg1 >= 0) {
            this.hooks.setOnOpt(
                (
                    this.method_2296 as ((
                        arg0_2: typeof arg0,
                        arg1: typeof arg2,
                        arg2_2: boolean,
                        arg3: boolean
                    ) => { field_2766: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                        typeof this.method_2296
                )(arg0, arg2, false, false)
            );
        }
        this.hooks.setOnMouseRepeat(
            (
                this.method_2296 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_2766: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_2296
            )(arg0, arg2, true, false)
        );
        this.hooks.setOnClick(
            (
                this.method_2296 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_2766: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_2296
            )(arg0, arg2, true, false)
        );
        this.hooks.setOnClickRepeat(
            (
                this.method_2296 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_2766: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_2296
            )(arg0, arg2, true, false)
        );
        this.hooks.setOnRelease(
            (
                this.method_2296 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_2766: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_2296
            )(arg0, arg2, true, false)
        );
        this.hooks.setOnHold(
            (
                this.method_2296 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_2766: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_2296
            )(arg0, arg2, true, false)
        );
        this.hooks.setOnDrag(
            (
                this.method_2296 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_2766: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_2296
            )(arg0, arg2, true, false)
        );
        this.hooks.setOnDragComplete(
            (
                this.method_2296 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_2766: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_2296
            )(arg0, arg2, true, false)
        );
        this.hooks.setOnScrollWheel(
            (
                this.method_2296 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_2766: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_2296
            )(arg0, arg2, true, false)
        );
        (
            this.hooks.setOnVarcTransmit as ((
                arg0: { field_2766: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null
            ) => void) &
                typeof this.hooks.setOnVarcTransmit
        )(
            (
                this.method_2296 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_2766: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_2296
            )(arg0, arg2, false, true)
        );
        (
            this.hooks.setOnVarcStrTransmit as ((
                arg0: { field_2766: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null
            ) => void) &
                typeof this.hooks.setOnVarcStrTransmit
        )(
            (
                this.method_2296 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_2766: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_2296
            )(arg0, arg2, false, true)
        );
        this.hooks.setOnVarTransmitList(this.method_2297(arg0));
        this.hooks.setOnInvTransmitList(this.method_2297(arg0));
        this.hooks.setOnStatTransmitList(this.method_2297(arg0));
        this.hooks.setOnVarcTransmitList(this.method_2297(arg0));
        this.hooks.setOnVarcStrTransmitList(this.method_2297(arg0));
        if (!field_5860) {
            this.hooks = undefined;
        }
    }

    // 831 obf: bootstrap.ww._hpw
    method_2296(
        this: Component,
        arg0: {
            // 831 obf: bootstrap._jgn
            g1: () => number;

            // 831 obf: bootstrap._jgt
            g4s: () => number;

            // 831 obf: bootstrap._jhn
            method_241: () => number;
        },
        arg1: (arg0: number) => void,
        arg2: boolean,
        arg3: boolean
    ): { field_2766: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null {
        let var1: number | undefined;

        const var2 = arg0.g1();
        if (var2 === 0) {
            return null;
        }

        const var3 = {
            field_2766: new Array<{ isInteger: boolean; isObject: boolean; value: number }>(var2 - 1)
        } as {
            // 831 obf: bootstrap.ww._hpx
            field_2766: { isInteger: boolean; isObject: boolean; value: number }[];
            // 831 obf: bootstrap.ww.scriptID
            scriptID: number;
        };

        for (let var4 = 0; var4 < var2; var4++) {
            const var5 = arg0.g1();

            if (var5 === 0) {
                var1 = arg0.g4s();
            } else if (var5 === 1) {
                var1 = arg0.method_241();
            }

            if (var4 === 0) {
                var3.scriptID = var1!;
                if (arg1 !== undefined) {
                    arg1(var3.scriptID);
                }
            } else {
                (var3.field_2766[var4 - 1] as
                    | { isInteger: boolean; isObject: boolean; value: number }
                    | { isInteger: boolean; isObject: boolean; value: number | undefined }) = {
                    isInteger: var5 === 0,
                    isObject: var5 === 1,
                    value: var1
                };
            }
        }
        this.hooks!.method_2187(arg2, arg3);
        field_5860 = true;
        return var3;
    }

    // 831 obf: bootstrap.ww._hpz
    method_2297(arg0: {
        // 831 obf: bootstrap._jgn
        g1: () => number;

        // 831 obf: bootstrap._jgt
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

    // 831 obf: bootstrap.ww.getParam
    getParam(this: Component, arg0: number, arg1: string | number): string | number {
        return this.params?.[arg0] ?? arg1;
    }

    // 831 obf: bootstrap.ww._hqa
    method_2298(this: Component, arg0: number, arg1: number): void {
        if (this.params === null) {
            this.params = {};
        }
        this.params[arg0] = arg1;
    }

    // 831 obf: bootstrap.ww._hqb
    method_2299(this: Component, arg0: number): void {
        if (this.params !== null) {
            this.params[arg0] = undefined;
        }
    }

    // 831 obf: bootstrap.ww._hqc
    method_2300(this: Component): void {
        this.hooks = undefined;
    }

    // 831 obf: bootstrap.ww._hqe
    method_2301(arg0?: unknown): void {}

    // 831 obf: bootstrap.ww._hqf
    method_2302(): string {
        return '';
    }

    // 831 obf: bootstrap.ww._hqg
    method_2303(): number {
        return -1;
    }

    // 831 obf: bootstrap.ww._hqh
    method_2304(): void {}

    // 831 obf: bootstrap.ww._hqj
    method_2305(): number {
        return 0;
    }

    // 831 obf: bootstrap.ww._hqk
    method_2306(): number {
        return 0;
    }

    // 831 obf: bootstrap.ww._hql
    method_1080(
        this: Component,
        arg0: {
            // 831 obf: bootstrap._bh
            field_936: { method_1080: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown };
        },
        arg1: number,
        arg2: number
    ): unknown {
        return arg0.field_936.method_1080(arg1, arg2, arg1 + this.getCurrentWidth(), arg2 + this.getCurrentHeight());
    }

    // 831 obf: bootstrap.ww._ebc
    method_2307(arg0?: unknown, arg1?: unknown, arg2?: unknown, arg3?: unknown): void {}

    // 831 obf: bootstrap.ww._bx
    method_2308(): boolean {
        return false;
    }

    // 831 obf: bootstrap.ww._hqm
    method_2309(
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

    // 831 obf: bootstrap.ww._je
    method_420(): void {}
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(Component.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
