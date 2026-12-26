import type { Packet } from '../../../../bytepacking/Packet';
import { class_105 } from '../../../../unidentified/class_105';
import { DragRenderBehaviour } from './DragRenderBehaviour';
import { HookProperties } from './componentproperties/HookProperties';
import { ServerKeyProperties } from './componentproperties/ServerKeyProperties';

// 855 obf: bootstrap.bjw

// 855 obf: bootstrap.bjw
export interface Component {
    // 855 obf: bootstrap.bjw._hhk
    method_2105(arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number): void;

    // 855 obf: bootstrap.bjw._hhl
    method_2106(): void;

    // 855 obf: bootstrap.bjw._hhn
    method_2107(): unknown;

    // 855 obf: bootstrap.bjw._hhp
    method_2108(): void;

    // 855 obf: bootstrap.bjw._hjz
    getInterfaceID(): number;

    // 855 obf: bootstrap.bjw._hkb
    getParentLayerID(): number;

    // 855 obf: bootstrap.bjw._hkc
    method_1293(): number;

    // 855 obf: bootstrap.bjw._hke
    getStaticID(): number;

    // 855 obf: bootstrap.bjw._hkg
    getLayerID(): number;

    // 855 obf: bootstrap.bjw._hki
    method_2109(): number;

    // 855 obf: bootstrap.bjw._gfi
    method_1245(): number;

    // 855 obf: bootstrap.bjw._xs
    method_1145(): unknown;

    // 855 obf: bootstrap.bjw._hkk
    method_2110(): number;

    // 855 obf: bootstrap.bjw._ni
    method_357(): unknown;

    // 855 obf: bootstrap.bjw._hkm
    method_2111(): number;

    // 855 obf: bootstrap.bjw._hkn
    method_2112(): number;

    // 855 obf: bootstrap.bjw._hkp
    method_2113(arg0: number): void;

    // 855 obf: bootstrap.bjw._hkr
    method_2114(): number;

    // 855 obf: bootstrap.bjw._hks
    method_2115(arg0: number): void;

    // 855 obf: bootstrap.bjw._hkt
    method_2116(): number;

    // 855 obf: bootstrap.bjw._hku
    method_2117(arg0: number): void;

    // 855 obf: bootstrap.bjw._hkv
    method_2118(): number;

    // 855 obf: bootstrap.bjw._hkx
    method_2119(arg0: number): void;

    // 855 obf: bootstrap.bjw._hky
    getDataX(): number;

    // 855 obf: bootstrap.bjw._hla
    method_2120(arg0: number): void;

    // 855 obf: bootstrap.bjw._hlb
    getDataY(): number;

    // 855 obf: bootstrap.bjw._hld
    method_2121(arg0: number): void;

    // 855 obf: bootstrap.bjw._hle
    getDataWidth(): number;

    // 855 obf: bootstrap.bjw._hlf
    method_2122(arg0: number): void;

    // 855 obf: bootstrap.bjw._hlg
    getDataHeight(): number;

    // 855 obf: bootstrap.bjw._hli
    method_2123(arg0: number): void;

    // 855 obf: bootstrap.bjw._hlj
    method_2124(): number;

    // 855 obf: bootstrap.bjw._hll
    method_2125(arg0: number): void;

    // 855 obf: bootstrap.bjw._hln
    method_2126(): number;

    // 855 obf: bootstrap.bjw._hlp
    method_2127(arg0: number): void;

    // 855 obf: bootstrap.bjw._hlq
    getCurrentX(): number;

    // 855 obf: bootstrap.bjw._hlr
    setCurrentX(arg0: number): void;

    // 855 obf: bootstrap.bjw._hls
    getCurrentY(): number;

    // 855 obf: bootstrap.bjw._hlu
    setCurrentY(arg0: number): void;

    // 855 obf: bootstrap.bjw._hlw
    getCurrentWidth(): number;

    // 855 obf: bootstrap.bjw._hlx
    setCurrentWidth(arg0: number): void;

    // 855 obf: bootstrap.bjw._hly
    getCurrentHeight(): number;

    // 855 obf: bootstrap.bjw._hlz
    setCurrentHeight(arg0: number): void;

    // 855 obf: bootstrap.bjw._bzc
    method_1855(): boolean;

    // 855 obf: bootstrap.bjw._hma
    method_2128(arg0: boolean): void;

    // 855 obf: bootstrap.bjw._hmb
    method_2129(): number;

    // 855 obf: bootstrap.bjw._hmd
    method_2130(arg0: number): void;

    // 855 obf: bootstrap.bjw._hme
    method_2131(): number;

    // 855 obf: bootstrap.bjw._hmg
    method_2132(arg0: number): void;

    // 855 obf: bootstrap.bjw._hmi
    method_2133(): number;

    // 855 obf: bootstrap.bjw._hmj
    method_2134(arg0: number): void;

    // 855 obf: bootstrap.bjw._hmk
    method_2135(): boolean;

    // 855 obf: bootstrap.bjw._hml
    method_2136(arg0: boolean): void;

    // 855 obf: bootstrap.bjw._esu
    method_597(): number;

    // 855 obf: bootstrap.bjw._bch
    getRGBA(): number;

    // 855 obf: bootstrap.bjw._hmn
    method_2137(arg0: number): void;

    // 855 obf: bootstrap.bjw._hmo
    method_2138(): number;

    // 855 obf: bootstrap.bjw._hmq
    method_2139(arg0: number): void;

    // 855 obf: bootstrap.bjw._hmr
    method_1292(): class_105 | undefined;

    // 855 obf: bootstrap.bjw._hmt
    opKeyEnabled(): boolean;

    // 855 obf: bootstrap.bjw._hmu
    method_2140(): ServerKeyProperties | undefined;

    // 855 obf: bootstrap.bjw._hmv
    method_2141(arg0: ServerKeyProperties | undefined): void;

    // 855 obf: bootstrap.bjw._hmx
    method_1248(): string;

    // 855 obf: bootstrap.bjw._hmy
    method_2142(arg0: string): void;

    // 855 obf: bootstrap.bjw._hmz
    method_1296(arg0: number): string | null;

    // 855 obf: bootstrap.bjw._hna
    method_2143(arg0: number, arg1: string): void;

    // 855 obf: bootstrap.bjw._hnc
    method_2144(): void;

    // 855 obf: bootstrap.bjw._hne
    method_1295(): string | null;

    // 855 obf: bootstrap.bjw._hnf
    method_2145(arg0: string): void;

    // 855 obf: bootstrap.bjw._hng
    method_2146(arg0: number): number;

    // 855 obf: bootstrap.bjw._hnh
    method_2147(arg0: number, arg1: number): void;

    // 855 obf: bootstrap.bjw._hni
    method_1294(): number;

    // 855 obf: bootstrap.bjw._hnk
    method_2148(arg0: number): void;

    // 855 obf: bootstrap.bjw._hnl
    method_2149(): unknown;

    // 855 obf: bootstrap.bjw._hnn
    method_2150(arg0: unknown): void;

    // 855 obf: bootstrap.bjw._hnp
    method_2151(): number;

    // 855 obf: bootstrap.bjw._hnr
    method_2152(arg0: number): void;

    // 855 obf: bootstrap.bjw._hns
    method_2153(): number;

    // 855 obf: bootstrap.bjw._hnt
    method_2154(arg0: number): void;

    // 855 obf: bootstrap.bjw._hnu
    method_2155(): number;

    // 855 obf: bootstrap.bjw._hnw
    method_2156(arg0: number): void;

    // 855 obf: bootstrap.bjw._hny
    method_2157(): string;

    // 855 obf: bootstrap.bjw._hoa
    method_2158(arg0: string): void;

    // 855 obf: bootstrap.bjw._hoc
    method_2159(): boolean;

    // 855 obf: bootstrap.bjw._hoe
    method_1257(): HookProperties | undefined;

    // 855 obf: bootstrap.bjw._hof
    method_2160(arg0: HookProperties | undefined): void;

    // 855 obf: bootstrap.bjw._hoh
    method_2161(): unknown;

    // 855 obf: bootstrap.bjw._hoi
    method_2162(): unknown;

    // 855 obf: bootstrap.bjw._hoj
    method_2163(arg0: unknown, arg1: unknown): void;

    // 855 obf: bootstrap.bjw._hol
    method_2164(arg0: Packet, arg1: number, arg2: (arg0: number) => void, arg3?: number): void;

    // 855 obf: bootstrap.bjw._hop
    method_2165(
        arg0: {
            // 855 obf: bootstrap._jeg
            g1: () => number;

            // 855 obf: bootstrap._jeo
            g4s: () => number;

            // 855 obf: bootstrap._jfk
            method_661: () => number;
        },
        arg1: (arg0: number) => void,
        arg2: boolean,
        arg3: boolean
    ): { field_2371: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null;

    // 855 obf: bootstrap.bjw._hor
    method_2166(arg0: {
        // 855 obf: bootstrap._jeg
        g1: () => number;

        // 855 obf: bootstrap._jeo
        g4s: () => number;
    }): Int32Array | null;

    // 855 obf: bootstrap.bjw.getParam
    getParam(arg0: number, arg1: string | number): string | number;

    // 855 obf: bootstrap.bjw._hos
    method_2167(arg0: number, arg1: number): void;

    // 855 obf: bootstrap.bjw._hot
    method_2168(arg0: number): void;

    // 855 obf: bootstrap.bjw._hou
    method_2169(): void;

    // 855 obf: bootstrap.bjw._how
    method_2170(arg0?: unknown): void;

    // 855 obf: bootstrap.bjw._hox
    method_2171(): string;

    // 855 obf: bootstrap.bjw._hoy
    method_1259(): number;

    // 855 obf: bootstrap.bjw._hpa
    method_2172(): void;

    // 855 obf: bootstrap.bjw._hpb
    method_2173(): number;

    // 855 obf: bootstrap.bjw._hpd
    method_2174(): number;

    // 855 obf: bootstrap.bjw._hpf
    method_487(
        arg0: {
            // 855 obf: bootstrap._bi
            field_129: { method_487: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown };
        },
        arg1: number,
        arg2: number
    ): unknown;

    // 855 obf: bootstrap.bjw._dxt
    drawComponent(arg0?: unknown, arg1?: unknown, arg2?: unknown, arg3?: unknown): void;

    // 855 obf: bootstrap.bjw._bx
    method_2175(): boolean;

    // 855 obf: bootstrap.bjw._hpg
    method_2176(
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
        arg12?: unknown,
        arg13?: unknown
    ): void;

    // 855 obf: bootstrap.bjw._jd
    method_93(): void;
    // 855 obf: bootstrap.bjw._hg
    myList: unknown;
    // 855 obf: bootstrap.bjw._hhf
    field_2372: number;
    // 855 obf: bootstrap.bjw._hhg
    field_2373: number;
    // 855 obf: bootstrap.bjw.type
    type: unknown;
    // 855 obf: bootstrap.bjw._geh
    field_1116: unknown;
    // 855 obf: bootstrap.bjw._hhh
    layerID: number;
    // 855 obf: bootstrap.bjw._hhj
    field_2374: number;
    // 855 obf: bootstrap.bjw._hhr
    field_2375: number;
    // 855 obf: bootstrap.bjw.params
    params: Record<number, string | number | undefined> | null;
    // 855 obf: bootstrap.bjw._hht
    field_2376: number;
    // 855 obf: bootstrap.bjw._hhv
    field_2377: number;
    // 855 obf: bootstrap.bjw._hhx
    field_2378: number;
    // 855 obf: bootstrap.bjw._hhz
    modeWidth: number;
    // 855 obf: bootstrap.bjw._hia
    modeHeight: number;
    // 855 obf: bootstrap.bjw._hib
    field_2379: number;
    // 855 obf: bootstrap.bjw._hie
    field_2380: number;
    // 855 obf: bootstrap.bjw._hig
    field_2381: number;
    // 855 obf: bootstrap.bjw._hii
    field_2382: number;
    // 855 obf: bootstrap.bjw._hij
    field_2383: number;
    // 855 obf: bootstrap.bjw._hik
    field_2384: number;
    // 855 obf: bootstrap.bjw._hil
    field_2385: number;
    // 855 obf: bootstrap.bjw._hin
    field_2386: number;
    // 855 obf: bootstrap.bjw._hip
    currentWidth: number;
    // 855 obf: bootstrap.bjw._hiq
    currentHeight: number;
    // 855 obf: bootstrap.bjw._dtg
    hidden: boolean;
    // 855 obf: bootstrap.bjw._his
    field_2387: number;
    // 855 obf: bootstrap.bjw._hiu
    field_2388: number;
    // 855 obf: bootstrap.bjw._hiv
    field_2389: number;
    // 855 obf: bootstrap.bjw._hix
    clickthrough: boolean;
    // 855 obf: bootstrap.bjw._hiy
    field_2390: number;
    // 855 obf: bootstrap.bjw.alpha
    alpha: number;
    // 855 obf: bootstrap.bjw._hja
    field_2391: class_105 | undefined;
    // 855 obf: bootstrap.bjw._hjb
    field_2392: ServerKeyProperties | undefined;
    // 855 obf: bootstrap.bjw._hjc
    field_2393: string;
    // 855 obf: bootstrap.bjw._hje
    field_2394: string[] | null;
    // 855 obf: bootstrap.bjw._hjf
    field_2395: string | null;
    // 855 obf: bootstrap.bjw._hjh
    field_2396: Int32Array | null;
    // 855 obf: bootstrap.bjw._hji
    field_2397: number;
    // 855 obf: bootstrap.bjw._hjj
    field_2398: unknown;
    // 855 obf: bootstrap.bjw._hjl
    field_2399: number;
    // 855 obf: bootstrap.bjw._hjn
    field_2400: number;
    // 855 obf: bootstrap.bjw._hjp
    field_2401: number;
    // 855 obf: bootstrap.bjw._hjs
    field_2402: boolean;
    // 855 obf: bootstrap.bjw._hju
    field_2403: string;
    // 855 obf: bootstrap.bjw._hjv
    hooks: HookProperties | undefined;
    // 855 obf: bootstrap.bjw._hjx
    field_2404: unknown;
    // 855 obf: bootstrap.bjw._hjy
    field_2405: unknown;
    // 855 obf: bootstrap.bjw._hon
    field_2406: number;
}

// 855 obf: bootstrap.bjw

// Candidate method: _hop = decodeHook
// Candidate method: _hor = decodeHookTransmitList
// Candidate method: _hpf = isClipped
// Candidate method: _hpg = updateContent

// 855 obf: bootstrap.bjw.b
let field_5702 = false;
// 855 obf: bootstrap.bjw.a
const field_5703 = new class_105({
    // 855 obf: bootstrap.bjw._fba
    field_2369: 0,
    // 855 obf: bootstrap.bjw._fbc
    field_2370: 0
});

// 855 obf: bootstrap.bjw.<init>
// 855 obf: bootstrap.bjw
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
    this.method_2108();
    this.myList = arg0;
    if (arg1 !== undefined && arg2 !== undefined && arg6 !== undefined && arg5 !== undefined && arg7 !== undefined) {
        this.field_2372 = arg1;
        this.field_2373 = arg2;
        this.type = arg5;
        this.field_1116 = arg8;
        this.method_2164(arg7, arg6, arg9, arg10);
    } else if (arg1 !== undefined && arg2 !== undefined && arg3 !== undefined && arg4 !== undefined && arg5 !== undefined) {
        this.field_2372 = arg1;
        this.field_2373 = arg2;
        this.layerID = arg3;
        this.field_2374 = arg4;
        this.type = arg5;
    } else {
        throw new Error('1032 ');
    }
} as {
    // 855 obf: bootstrap.bjw.<init>
    new (
        arg0: unknown,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: unknown,
        arg6: number,
        arg7: {
            // 855 obf: bootstrap._jei
            method_142: () => number;

            // 855 obf: bootstrap._jej
            method_647: () => number;

            // 855 obf: bootstrap._jeh
            method_145: () => unknown;

            // 855 obf: bootstrap._jeg
            g1: () => number;

            // 855 obf: bootstrap.g3
            g3: () => number;

            // 855 obf: bootstrap._jfk
            method_661: (arg0?: boolean) => string | number;

            // 855 obf: bootstrap._jeo
            g4s: () => number;
        },
        arg8: unknown,
        arg9: (arg0: number) => void,
        arg10: number
    ): Component;

    // 855 obf: bootstrap.bjw.<init>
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
            // 855 obf: bootstrap._jei
            method_142: () => number;

            // 855 obf: bootstrap._jej
            method_647: () => number;

            // 855 obf: bootstrap._jeh
            method_145: () => unknown;

            // 855 obf: bootstrap._jeg
            g1: () => number;

            // 855 obf: bootstrap.g3
            g3: () => number;

            // 855 obf: bootstrap._jfk
            method_661: (arg0?: boolean) => string | number;

            // 855 obf: bootstrap._jeo
            g4s: () => number;
        },
        arg8: unknown,
        arg9: (arg0: number) => void,
        arg10: number
    ): void;
    // 855 obf: bootstrap.bjw.prototype
    prototype: Pick<
        Component,
        | 'method_2105'
        | 'method_2106'
        | 'method_2107'
        | 'method_2108'
        | 'getInterfaceID'
        | 'getParentLayerID'
        | 'method_1293'
        | 'getStaticID'
        | 'getLayerID'
        | 'method_2109'
        | 'method_1245'
        | 'method_1145'
        | 'method_2110'
        | 'method_357'
        | 'method_2111'
        | 'method_2112'
        | 'method_2113'
        | 'method_2114'
        | 'method_2115'
        | 'method_2116'
        | 'method_2117'
        | 'method_2118'
        | 'method_2119'
        | 'getDataX'
        | 'method_2120'
        | 'getDataY'
        | 'method_2121'
        | 'getDataWidth'
        | 'method_2122'
        | 'getDataHeight'
        | 'method_2123'
        | 'method_2124'
        | 'method_2125'
        | 'method_2126'
        | 'method_2127'
        | 'getCurrentX'
        | 'setCurrentX'
        | 'getCurrentY'
        | 'setCurrentY'
        | 'getCurrentWidth'
        | 'setCurrentWidth'
        | 'getCurrentHeight'
        | 'setCurrentHeight'
        | 'method_1855'
        | 'method_2128'
        | 'method_2129'
        | 'method_2130'
        | 'method_2131'
        | 'method_2132'
        | 'method_2133'
        | 'method_2134'
        | 'method_2135'
        | 'method_2136'
        | 'method_597'
        | 'getRGBA'
        | 'method_2137'
        | 'method_2138'
        | 'method_2139'
        | 'method_1292'
        | 'opKeyEnabled'
        | 'method_2140'
        | 'method_2141'
        | 'method_1248'
        | 'method_2142'
        | 'method_1296'
        | 'method_2143'
        | 'method_2144'
        | 'method_1295'
        | 'method_2145'
        | 'method_2146'
        | 'method_2147'
        | 'method_1294'
        | 'method_2148'
        | 'method_2149'
        | 'method_2150'
        | 'method_2151'
        | 'method_2152'
        | 'method_2153'
        | 'method_2154'
        | 'method_2155'
        | 'method_2156'
        | 'method_2157'
        | 'method_2158'
        | 'method_2159'
        | 'method_1257'
        | 'method_2160'
        | 'method_2161'
        | 'method_2162'
        | 'method_2163'
        | 'method_2164'
        | 'method_2165'
        | 'method_2166'
        | 'getParam'
        | 'method_2167'
        | 'method_2168'
        | 'method_2169'
        | 'method_2170'
        | 'method_2171'
        | 'method_1259'
        | 'method_2172'
        | 'method_2173'
        | 'method_2174'
        | 'method_487'
        | 'drawComponent'
        | 'method_2175'
        | 'method_2176'
        | 'method_93'
    >;
};
// 855 obf: bootstrap.bjw
class ComponentMethods {
    // 855 obf: bootstrap.bjw._hhk
    method_2105(this: Component, arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number): void {
        this.myList = arg0;
        this.field_2372 = arg1;
        this.field_2373 = arg2;
        this.layerID = arg3;
        this.field_2374 = arg4;
    }

    // 855 obf: bootstrap.bjw._hhl
    method_2106(this: Component): void {
        this.myList = undefined;
        this.field_2372 = -1;
        this.field_2373 = -1;
        this.layerID = -1;
        this.field_2374 = -1;
        this.method_2108();
    }

    // 855 obf: bootstrap.bjw._hhn
    method_2107(this: Component): unknown {
        return this.myList;
    }

    // 855 obf: bootstrap.bjw._hhp
    method_2108(this: Component): void {
        this.myList = undefined;
        this.field_2372 = -1;
        this.field_2373 = -1;
        this.field_2374 = -1;
        this.layerID = -1;
        this.field_2375 = 0;
        this.params = null;
        this.field_1116 = null;
        this.field_2376 = 0;
        this.field_2377 = 0;
        this.field_2378 = 0;
        this.modeWidth = 0;
        this.modeHeight = 0;
        this.field_2379 = 0;
        this.field_2380 = 0;
        this.field_2381 = 0;
        this.field_2382 = 0;
        this.field_2383 = 1;
        this.field_2384 = 1;
        this.field_2385 = 0;
        this.field_2386 = 0;
        this.currentWidth = 0;
        this.currentHeight = 0;
        this.hidden = false;
        this.field_2387 = -1;
        this.field_2388 = -1;
        this.field_2389 = -1;
        this.clickthrough = false;
        this.field_2390 = 0;
        this.alpha = 255;
        this.field_2391 = undefined;
        this.field_2392 = undefined;
        this.field_2393 = '';
        this.field_2394 = null;
        this.field_2395 = null;
        this.field_2396 = null;
        this.field_2397 = -1;
        this.field_2398 = null;
        this.field_2399 = 0;
        this.field_2400 = 0;
        this.field_2401 = DragRenderBehaviour.field_2365;
        this.field_2402 = false;
        this.field_2403 = '';
        this.hooks = undefined;
        this.field_2404 = undefined;
        this.field_2405 = undefined;
    }

    // 855 obf: bootstrap.bjw._hjz
    getInterfaceID(this: Component): number {
        return this.field_2372;
    }

    // 855 obf: bootstrap.bjw._hkb
    getParentLayerID(this: Component): number {
        return this.field_2373;
    }

    // 855 obf: bootstrap.bjw._hkc
    method_1293(this: Component): number {
        return (this.field_2372 << 16) | this.field_2373;
    }

    // 855 obf: bootstrap.bjw._hke
    getStaticID(this: Component): number {
        return this.field_2374;
    }

    // 855 obf: bootstrap.bjw._hkg
    getLayerID(this: Component): number {
        return this.layerID;
    }

    // 855 obf: bootstrap.bjw._hki
    method_2109(this: Component): number {
        return (this.field_2372 << 16) | this.layerID;
    }

    // 855 obf: bootstrap.bjw._gfi
    method_1245(this: Component): number {
        return this.method_1293() + (this.field_2374 + 1) * Math.pow(2, 32);
    }

    // 855 obf: bootstrap.bjw._xs
    method_1145(this: Component): unknown {
        return this.type;
    }

    // 855 obf: bootstrap.bjw._hkk
    method_2110(this: Component): number {
        return this.field_2375;
    }

    // 855 obf: bootstrap.bjw._ni
    method_357(this: Component): unknown {
        return this.field_1116;
    }

    // 855 obf: bootstrap.bjw._hkm
    method_2111(this: Component): number {
        return this.field_2376;
    }

    // 855 obf: bootstrap.bjw._hkn
    method_2112(this: Component): number {
        return this.field_2377;
    }

    // 855 obf: bootstrap.bjw._hkp
    method_2113(this: Component, arg0: number): void {
        this.field_2377 = arg0;
    }

    // 855 obf: bootstrap.bjw._hkr
    method_2114(this: Component): number {
        return this.field_2378;
    }

    // 855 obf: bootstrap.bjw._hks
    method_2115(this: Component, arg0: number): void {
        this.field_2378 = arg0;
    }

    // 855 obf: bootstrap.bjw._hkt
    method_2116(this: Component): number {
        return this.modeWidth;
    }

    // 855 obf: bootstrap.bjw._hku
    method_2117(this: Component, arg0: number): void {
        this.modeWidth = arg0;
    }

    // 855 obf: bootstrap.bjw._hkv
    method_2118(this: Component): number {
        return this.modeHeight;
    }

    // 855 obf: bootstrap.bjw._hkx
    method_2119(this: Component, arg0: number): void {
        this.modeHeight = arg0;
    }

    // 855 obf: bootstrap.bjw._hky
    getDataX(this: Component): number {
        return this.field_2379;
    }

    // 855 obf: bootstrap.bjw._hla
    method_2120(this: Component, arg0: number): void {
        this.field_2379 = arg0;
    }

    // 855 obf: bootstrap.bjw._hlb
    getDataY(this: Component): number {
        return this.field_2380;
    }

    // 855 obf: bootstrap.bjw._hld
    method_2121(this: Component, arg0: number): void {
        this.field_2380 = arg0;
    }

    // 855 obf: bootstrap.bjw._hle
    getDataWidth(this: Component): number {
        return this.field_2381;
    }

    // 855 obf: bootstrap.bjw._hlf
    method_2122(this: Component, arg0: number): void {
        this.field_2381 = arg0;
    }

    // 855 obf: bootstrap.bjw._hlg
    getDataHeight(this: Component): number {
        return this.field_2382;
    }

    // 855 obf: bootstrap.bjw._hli
    method_2123(this: Component, arg0: number): void {
        this.field_2382 = arg0;
    }

    // 855 obf: bootstrap.bjw._hlj
    method_2124(this: Component): number {
        return this.field_2383;
    }

    // 855 obf: bootstrap.bjw._hll
    method_2125(this: Component, arg0: number): void {
        this.field_2383 = arg0;
    }

    // 855 obf: bootstrap.bjw._hln
    method_2126(this: Component): number {
        return this.field_2384;
    }

    // 855 obf: bootstrap.bjw._hlp
    method_2127(this: Component, arg0: number): void {
        this.field_2384 = arg0;
    }

    // 855 obf: bootstrap.bjw._hlq
    getCurrentX(this: Component): number {
        return this.field_2385;
    }

    // 855 obf: bootstrap.bjw._hlr
    setCurrentX(this: Component, arg0: number): void {
        this.field_2385 = Math.floor(arg0);
    }

    // 855 obf: bootstrap.bjw._hls
    getCurrentY(this: Component): number {
        return this.field_2386;
    }

    // 855 obf: bootstrap.bjw._hlu
    setCurrentY(this: Component, arg0: number): void {
        this.field_2386 = Math.floor(arg0);
    }

    // 855 obf: bootstrap.bjw._hlw
    getCurrentWidth(this: Component): number {
        return this.currentWidth;
    }

    // 855 obf: bootstrap.bjw._hlx
    setCurrentWidth(this: Component, arg0: number): void {
        this.currentWidth = Math.floor(arg0);
    }

    // 855 obf: bootstrap.bjw._hly
    getCurrentHeight(this: Component): number {
        return this.currentHeight;
    }

    // 855 obf: bootstrap.bjw._hlz
    setCurrentHeight(this: Component, arg0: number): void {
        this.currentHeight = Math.floor(arg0);
    }

    // 855 obf: bootstrap.bjw._bzc
    method_1855(this: Component): boolean {
        return this.hidden;
    }

    // 855 obf: bootstrap.bjw._hma
    method_2128(this: Component, arg0: boolean): void {
        this.hidden = arg0;
    }

    // 855 obf: bootstrap.bjw._hmb
    method_2129(this: Component): number {
        return this.field_2387;
    }

    // 855 obf: bootstrap.bjw._hmd
    method_2130(this: Component, arg0: number): void {
        this.field_2387 = arg0;
    }

    // 855 obf: bootstrap.bjw._hme
    method_2131(this: Component): number {
        return this.field_2388;
    }

    // 855 obf: bootstrap.bjw._hmg
    method_2132(this: Component, arg0: number): void {
        this.field_2388 = arg0;
    }

    // 855 obf: bootstrap.bjw._hmi
    method_2133(this: Component): number {
        return this.field_2389;
    }

    // 855 obf: bootstrap.bjw._hmj
    method_2134(this: Component, arg0: number): void {
        this.field_2389 = arg0;
    }

    // 855 obf: bootstrap.bjw._hmk
    method_2135(this: Component): boolean {
        return this.clickthrough;
    }

    // 855 obf: bootstrap.bjw._hml
    method_2136(this: Component, arg0: boolean): void {
        this.clickthrough = arg0;
    }

    // 855 obf: bootstrap.bjw._esu
    method_597(this: Component): number {
        return this.field_2390;
    }

    // 855 obf: bootstrap.bjw._bch
    getRGBA(this: Component): number {
        return (this.field_2390 << 8) | this.alpha;
    }

    // 855 obf: bootstrap.bjw._hmn
    method_2137(this: Component, arg0: number): void {
        this.field_2390 = arg0;
    }

    // 855 obf: bootstrap.bjw._hmo
    method_2138(this: Component): number {
        return this.alpha;
    }

    // 855 obf: bootstrap.bjw._hmq
    method_2139(this: Component, arg0: number): void {
        this.alpha = arg0;
    }

    // 855 obf: bootstrap.bjw._hmr
    method_1292(this: Component): class_105 | undefined {
        return this.field_2391 ?? field_5703;
    }

    // 855 obf: bootstrap.bjw._hmt
    opKeyEnabled(this: Component): boolean {
        return this.field_2392 !== undefined;
    }

    // 855 obf: bootstrap.bjw._hmu
    method_2140(this: Component): ServerKeyProperties | undefined {
        return this.field_2392;
    }

    // 855 obf: bootstrap.bjw._hmv
    method_2141(this: Component, arg0: ServerKeyProperties | undefined): void {
        this.field_2392 = arg0;
    }

    // 855 obf: bootstrap.bjw._hmx
    method_1248(this: Component): string {
        return this.field_2393;
    }

    // 855 obf: bootstrap.bjw._hmy
    method_2142(this: Component, arg0: string): void {
        this.field_2393 = arg0;
    }

    // 855 obf: bootstrap.bjw._hmz
    method_1296(this: Component, arg0: number): string | null {
        if (this.field_2394 === null || arg0 > this.field_2394.length || this.field_2394[arg0] === undefined || this.field_2394[arg0].trim().length === 0) {
            return null;
        } else {
            return this.field_2394[arg0];
        }
    }

    // 855 obf: bootstrap.bjw._hna
    method_2143(this: Component, arg0: number, arg1: string): void {
        if (this.field_2394 === null || this.field_2394.length <= arg0) {
            const var1 = new Array<string>(arg0 + 1);
            if (this.field_2394 !== null) {
                for (let var2 = 0; var2 < this.field_2394.length; var2++) {
                    var1[var2] = this.field_2394[var2];
                }
            }
            this.field_2394 = var1;
        }
        this.field_2394[arg0] = arg1;
    }

    // 855 obf: bootstrap.bjw._hnc
    method_2144(this: Component): void {
        this.field_2394 = null;
    }

    // 855 obf: bootstrap.bjw._hne
    method_1295(this: Component): string | null {
        return this.field_2395;
    }

    // 855 obf: bootstrap.bjw._hnf
    method_2145(this: Component, arg0: string): void {
        this.field_2395 = arg0;
    }

    // 855 obf: bootstrap.bjw._hng
    method_2146(this: Component, arg0: number): number {
        if (this.field_2396 === null || arg0 > this.field_2396.length || this.field_2396[arg0] === undefined) {
            return -1;
        } else {
            return this.field_2396[arg0];
        }
    }

    // 855 obf: bootstrap.bjw._hnh
    method_2147(this: Component, arg0: number, arg1: number): void {
        if (this.field_2396 === null || this.field_2396.length <= arg0) {
            const var1 = new Int32Array(arg0 + 1);
            if (this.field_2396 !== null) {
                for (let var2 = 0; var2 < this.field_2396.length; var2++) {
                    var1[var2] = this.field_2396[var2];
                }
                for (let var3 = this.field_2396.length; var3 < arg0; ++var3) {
                    var1[var3] = -1;
                }
            }
            this.field_2396 = var1;
        }
        this.field_2396[arg0] = arg1;
    }

    // 855 obf: bootstrap.bjw._hni
    method_1294(this: Component): number {
        return this.field_2397;
    }

    // 855 obf: bootstrap.bjw._hnk
    method_2148(this: Component, arg0: number): void {
        this.field_2397 = arg0;
    }

    // 855 obf: bootstrap.bjw._hnl
    method_2149(this: Component): unknown {
        return this.field_2398;
    }

    // 855 obf: bootstrap.bjw._hnn
    method_2150(this: Component, arg0: unknown): void {
        this.field_2398 = arg0;
    }

    // 855 obf: bootstrap.bjw._hnp
    method_2151(this: Component): number {
        return this.field_2399;
    }

    // 855 obf: bootstrap.bjw._hnr
    method_2152(this: Component, arg0: number): void {
        this.field_2399 = arg0;
    }

    // 855 obf: bootstrap.bjw._hns
    method_2153(this: Component): number {
        return this.field_2400;
    }

    // 855 obf: bootstrap.bjw._hnt
    method_2154(this: Component, arg0: number): void {
        this.field_2400 = arg0;
    }

    // 855 obf: bootstrap.bjw._hnu
    method_2155(this: Component): number {
        return this.field_2401;
    }

    // 855 obf: bootstrap.bjw._hnw
    method_2156(this: Component, arg0: number): void {
        this.field_2401 = arg0;
    }

    // 855 obf: bootstrap.bjw._hny
    method_2157(this: Component): string {
        return this.field_2403;
    }

    // 855 obf: bootstrap.bjw._hoa
    method_2158(this: Component, arg0: string): void {
        this.field_2403 = arg0;
    }

    // 855 obf: bootstrap.bjw._hoc
    method_2159(this: Component): boolean {
        return this.hooks !== undefined;
    }

    // 855 obf: bootstrap.bjw._hoe
    method_1257(this: Component): HookProperties | undefined {
        return this.hooks;
    }

    // 855 obf: bootstrap.bjw._hof
    method_2160(this: Component, arg0: HookProperties | undefined): void {
        this.hooks = arg0;
    }

    // 855 obf: bootstrap.bjw._hoh
    method_2161(this: Component): unknown {
        return this.field_2404;
    }

    // 855 obf: bootstrap.bjw._hoi
    method_2162(this: Component): unknown {
        return this.field_2405;
    }

    // 855 obf: bootstrap.bjw._hoj
    method_2163(this: Component, arg0: unknown, arg1: unknown): void {
        this.field_2404 = arg0;
        this.field_2405 = arg1;
    }

    // 855 obf: bootstrap.bjw._hol
    method_2164(
        this: Component,
        arg0: {
            // 855 obf: bootstrap._jei
            method_142: () => number;

            // 855 obf: bootstrap._jej
            method_647: () => number;

            // 855 obf: bootstrap._jeh
            method_145: () => number;

            // 855 obf: bootstrap._jeg
            g1: () => number;

            // 855 obf: bootstrap.g3
            g3: () => number;

            // 855 obf: bootstrap._jfk
            method_661: (arg0?: boolean) => string | number;

            // 855 obf: bootstrap._jeo
            g4s: () => number;
        },
        arg1: number,
        arg2: (arg0: number) => void,
        arg3?: number
    ): void {
        let var1: number;
        let var2: ReturnType<typeof arg0.method_661>;

        if (arg3 === undefined) {
            this.field_2375 = arg0.method_142();
        } else {
            this.field_2375 = arg3;
        }
        this.field_2379 = arg0.method_647();
        this.field_2380 = arg0.method_647();
        this.field_2381 = arg0.method_142();
        this.field_2382 = arg0.method_142();
        this.modeWidth = arg0.method_145();
        this.modeHeight = arg0.method_145();
        this.field_2377 = arg0.method_145();
        this.field_2378 = arg0.method_145();
        this.layerID = arg0.method_142();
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
                method_2177: (
                    arg0: {
                        // 855 obf: bootstrap._jei
                        method_142: () => number;

                        // 855 obf: bootstrap._jej
                        method_647: () => number;

                        // 855 obf: bootstrap._jeh
                        method_145: () => unknown;

                        // 855 obf: bootstrap._jeg
                        g1: () => number;

                        // 855 obf: bootstrap.g3
                        g3: () => number;

                        // 855 obf: bootstrap._jfk
                        method_661: (arg0?: boolean) => string | number;

                        // 855 obf: bootstrap._jeo
                        g4s: () => number;
                    },
                    arg1: number,
                    arg2: number,
                    arg3: number
                ) => unknown;
            }
        ).method_2177(arg0, arg1, this.modeWidth, this.modeHeight);
        this.field_2390 = (var4 as { field_2390: number }).field_2390;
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
                const var14 = arg0.method_145();
                if (var14 !== 0) {
                    var7 = true;
                }
                const var15 = arg0.method_145();
                var11[var13] = var6;
                var9[var13] = [var14];
                var10[var13] = [var15];
                var6 = arg0.g1();
            }
            if (var7) {
                var8.setOpKeyEnabled(true);
                this.field_2392 = var8;
            }
        }
        this.field_2393 = arg0.method_661() as string;
        const var16 = arg0.g1();
        const var17 = var16 & 15;
        const var18 = var16 >> 4;
        if (var17 > 0) {
            this.field_2394 = new Array<string>(var17);
            for (let var19 = 0; var19 < var17; var19++) {
                this.field_2394[var19] = arg0.method_661() as string;
            }
        }
        if (var18 > 0) {
            const var20 = arg0.g1();
            this.field_2396 = new Int32Array(var20 + 1);
            for (let var21 = 0; var21 < this.field_2396.length; var21++) {
                this.field_2396[var21] = -1;
            }
            this.field_2396[var20] = arg0.method_142();
        }
        if (var18 > 1) {
            const var22 = arg0.g1();
            this.field_2396![var22] = arg0.method_142();
        }
        (this.field_2395 as string | number | null) = arg0.method_661();
        if (this.field_2395 === '') {
            this.field_2395 = null;
        }
        this.field_2399 = arg0.g1();
        this.field_2400 = arg0.g1();
        this.field_2401 = arg0.g1();
        this.field_2403 = arg0.method_661() as string;
        const var23 = -1;
        if (((var5 >> 11) & 127) !== 0) {
            this.field_2406 = arg0.method_142();
            if (this.field_2406 === 65535) {
                this.field_2406 = -1;
            }
            this.field_2388 = arg0.method_142();
            if (this.field_2388 === 65535) {
                this.field_2388 = -1;
            }
            this.field_2389 = arg0.method_142();
            if (this.field_2389 === 65535) {
                this.field_2389 = -1;
            }
        }
        if (arg1 >= 0) {
            this.field_2387 = arg0.method_142();
            if (this.field_2387 == 65535) {
                this.field_2387 = -1;
            }
        }
        if (var5 !== 0 || var23 !== -1) {
            this.field_2391 = new class_105({
                field_2369: var5,
                field_2370: var23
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
                var2 = arg0.method_661(true);
                this.params![var1] = var2;
            }
        }
        this.hooks = new HookProperties();
        field_5702 = false;
        this.hooks.setOnLoad(
            (
                this.method_2165 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_2371: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_2165
            )(arg0, arg2, false, false)
        );
        this.hooks.setOnMouseOver(
            (
                this.method_2165 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_2371: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_2165
            )(arg0, arg2, true, false)
        );
        this.hooks.setOnMouseLeave(
            (
                this.method_2165 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_2371: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_2165
            )(arg0, arg2, true, false)
        );
        this.hooks.setOnTargetLeave(
            (
                this.method_2165 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_2371: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_2165
            )(arg0, arg2, true, false)
        );
        this.hooks.setOnTargetEnter(
            (
                this.method_2165 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_2371: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_2165
            )(arg0, arg2, true, false)
        );
        (
            this.hooks.setOnVarTransmit as ((
                arg0: { field_2371: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null
            ) => void) &
                typeof this.hooks.setOnVarTransmit
        )(
            (
                this.method_2165 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_2371: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_2165
            )(arg0, arg2, false, true)
        );
        (
            this.hooks.setOnInvTransmit as ((
                arg0: { field_2371: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null
            ) => void) &
                typeof this.hooks.setOnInvTransmit
        )(
            (
                this.method_2165 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_2371: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_2165
            )(arg0, arg2, false, true)
        );
        (
            this.hooks.setOnStatTransmit as ((
                arg0: { field_2371: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null
            ) => void) &
                typeof this.hooks.setOnStatTransmit
        )(
            (
                this.method_2165 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_2371: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_2165
            )(arg0, arg2, false, true)
        );
        this.hooks.setOnTimer(
            (
                this.method_2165 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_2371: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_2165
            )(arg0, arg2, false, false)
        );
        this.hooks.setOnOp(
            (
                this.method_2165 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_2371: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_2165
            )(arg0, arg2, false, false)
        );
        if (arg1 >= 0) {
            this.hooks.setOnOpt(
                (
                    this.method_2165 as ((
                        arg0_2: typeof arg0,
                        arg1: typeof arg2,
                        arg2_2: boolean,
                        arg3: boolean
                    ) => { field_2371: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                        typeof this.method_2165
                )(arg0, arg2, false, false)
            );
        }
        this.hooks.setOnMouseRepeat(
            (
                this.method_2165 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_2371: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_2165
            )(arg0, arg2, true, false)
        );
        this.hooks.setOnClick(
            (
                this.method_2165 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_2371: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_2165
            )(arg0, arg2, true, false)
        );
        this.hooks.setOnClickRepeat(
            (
                this.method_2165 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_2371: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_2165
            )(arg0, arg2, true, false)
        );
        this.hooks.setOnRelease(
            (
                this.method_2165 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_2371: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_2165
            )(arg0, arg2, true, false)
        );
        this.hooks.setOnHold(
            (
                this.method_2165 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_2371: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_2165
            )(arg0, arg2, true, false)
        );
        this.hooks.setOnDrag(
            (
                this.method_2165 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_2371: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_2165
            )(arg0, arg2, true, false)
        );
        this.hooks.setOnDragComplete(
            (
                this.method_2165 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_2371: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_2165
            )(arg0, arg2, true, false)
        );
        this.hooks.setOnScrollWheel(
            (
                this.method_2165 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_2371: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_2165
            )(arg0, arg2, true, false)
        );
        (
            this.hooks.setOnVarcTransmit as ((
                arg0: { field_2371: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null
            ) => void) &
                typeof this.hooks.setOnVarcTransmit
        )(
            (
                this.method_2165 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_2371: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_2165
            )(arg0, arg2, false, true)
        );
        (
            this.hooks.setOnVarcStrTransmit as ((
                arg0: { field_2371: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null
            ) => void) &
                typeof this.hooks.setOnVarcStrTransmit
        )(
            (
                this.method_2165 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_2371: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_2165
            )(arg0, arg2, false, true)
        );
        this.hooks.setOnVarTransmitList(this.method_2166(arg0));
        this.hooks.setOnInvTransmitList(this.method_2166(arg0));
        this.hooks.setOnStatTransmitList(this.method_2166(arg0));
        this.hooks.setOnVarcTransmitList(this.method_2166(arg0));
        this.hooks.setOnVarcStrTransmitList(this.method_2166(arg0));
        if (!field_5702) {
            this.hooks = undefined;
        }
    }

    // 855 obf: bootstrap.bjw._hop
    method_2165(
        this: Component,
        arg0: {
            // 855 obf: bootstrap._jeg
            g1: () => number;

            // 855 obf: bootstrap._jeo
            g4s: () => number;

            // 855 obf: bootstrap._jfk
            method_661: () => number;
        },
        arg1: (arg0: number) => void,
        arg2: boolean,
        arg3: boolean
    ): { field_2371: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null {
        let var1: number | undefined;

        const var2 = arg0.g1();
        if (var2 === 0) {
            return null;
        }

        const var3 = {
            field_2371: new Array<{ isInteger: boolean; isObject: boolean; value: number }>(var2 - 1)
        } as {
            // 855 obf: bootstrap.bjw._hoq
            field_2371: { isInteger: boolean; isObject: boolean; value: number }[];
            // 855 obf: bootstrap.bjw.scriptID
            scriptID: number;
        };

        for (let var4 = 0; var4 < var2; var4++) {
            const var5 = arg0.g1();

            if (var5 === 0) {
                var1 = arg0.g4s();
            } else if (var5 === 1) {
                var1 = arg0.method_661();
            }

            if (var4 === 0) {
                var3.scriptID = var1!;
                if (arg1 !== undefined) {
                    arg1(var3.scriptID);
                }
            } else {
                (var3.field_2371[var4 - 1] as
                    | { isInteger: boolean; isObject: boolean; value: number }
                    | { isInteger: boolean; isObject: boolean; value: number | undefined }) = {
                    isInteger: var5 === 0,
                    isObject: var5 === 1,
                    value: var1
                };
            }
        }
        this.hooks!.method_2057(arg2, arg3);
        field_5702 = true;
        return var3;
    }

    // 855 obf: bootstrap.bjw._hor
    method_2166(arg0: {
        // 855 obf: bootstrap._jeg
        g1: () => number;

        // 855 obf: bootstrap._jeo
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

    // 855 obf: bootstrap.bjw.getParam
    getParam(this: Component, arg0: number, arg1: string | number): string | number {
        return this.params?.[arg0] ?? arg1;
    }

    // 855 obf: bootstrap.bjw._hos
    method_2167(this: Component, arg0: number, arg1: number): void {
        if (this.params === null) {
            this.params = {};
        }
        this.params[arg0] = arg1;
    }

    // 855 obf: bootstrap.bjw._hot
    method_2168(this: Component, arg0: number): void {
        if (this.params !== null) {
            this.params[arg0] = undefined;
        }
    }

    // 855 obf: bootstrap.bjw._hou
    method_2169(this: Component): void {
        this.hooks = undefined;
    }

    // 855 obf: bootstrap.bjw._how
    method_2170(arg0?: unknown): void {}

    // 855 obf: bootstrap.bjw._hox
    method_2171(): string {
        return '';
    }

    // 855 obf: bootstrap.bjw._hoy
    method_1259(): number {
        return -1;
    }

    // 855 obf: bootstrap.bjw._hpa
    method_2172(): void {}

    // 855 obf: bootstrap.bjw._hpb
    method_2173(): number {
        return 0;
    }

    // 855 obf: bootstrap.bjw._hpd
    method_2174(): number {
        return 0;
    }

    // 855 obf: bootstrap.bjw._hpf
    method_487(
        this: Component,
        arg0: {
            // 855 obf: bootstrap._bi
            field_129: { method_487: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown };
        },
        arg1: number,
        arg2: number
    ): unknown {
        return arg0.field_129.method_487(arg1, arg2, arg1 + this.getCurrentWidth(), arg2 + this.getCurrentHeight());
    }

    // 855 obf: bootstrap.bjw._dxt
    drawComponent(arg0?: unknown, arg1?: unknown, arg2?: unknown, arg3?: unknown): void {}

    // 855 obf: bootstrap.bjw._bx
    method_2175(): boolean {
        return false;
    }

    // 855 obf: bootstrap.bjw._hpg
    method_2176(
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
        arg12?: unknown,
        arg13?: unknown
    ): void {}

    // 855 obf: bootstrap.bjw._jd
    method_93(): void {}
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(Component.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
