import type { Packet } from '../../../../bytepacking/Packet';
import { class_72 } from '../../../../unidentified/class_72';
import { DragRenderBehaviour } from './DragRenderBehaviour';
import { HookProperties } from './componentproperties/HookProperties';
import { ServerKeyProperties } from './componentproperties/ServerKeyProperties';

// 854 obf: bootstrap.rn

// 854 obf: bootstrap.rn
export interface Component {
    // 854 obf: bootstrap.rn._hhb
    method_2620(arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number): void;

    // 854 obf: bootstrap.rn._hhd
    method_2621(): void;

    // 854 obf: bootstrap.rn._hhf
    method_2622(): unknown;

    // 854 obf: bootstrap.rn._hhh
    method_2623(): void;

    // 854 obf: bootstrap.rn._hjm
    getInterfaceID(): number;

    // 854 obf: bootstrap.rn._hjn
    getParentLayerID(): number;

    // 854 obf: bootstrap.rn._hjo
    method_2624(): number;

    // 854 obf: bootstrap.rn._hjp
    getStaticID(): number;

    // 854 obf: bootstrap.rn._hjr
    getLayerID(): number;

    // 854 obf: bootstrap.rn._hjt
    method_2625(): number;

    // 854 obf: bootstrap.rn._gfq
    method_2016(): number;

    // 854 obf: bootstrap.rn._ye
    method_353(): unknown;

    // 854 obf: bootstrap.rn._hjv
    method_2626(): number;

    // 854 obf: bootstrap.rn._nk
    method_241(): unknown;

    // 854 obf: bootstrap.rn._hjw
    method_2627(): number;

    // 854 obf: bootstrap.rn._hjy
    method_2628(): number;

    // 854 obf: bootstrap.rn._hka
    method_2629(arg0: number): void;

    // 854 obf: bootstrap.rn._hkc
    method_2630(): number;

    // 854 obf: bootstrap.rn._hke
    method_2631(arg0: number): void;

    // 854 obf: bootstrap.rn._hkg
    method_2632(): number;

    // 854 obf: bootstrap.rn._hkh
    method_2633(arg0: number): void;

    // 854 obf: bootstrap.rn._hkj
    method_2634(): number;

    // 854 obf: bootstrap.rn._hkl
    method_2635(arg0: number): void;

    // 854 obf: bootstrap.rn._hkm
    getDataX(): number;

    // 854 obf: bootstrap.rn._hkn
    method_2636(arg0: number): void;

    // 854 obf: bootstrap.rn._hkp
    getDataY(): number;

    // 854 obf: bootstrap.rn._hkr
    method_2637(arg0: number): void;

    // 854 obf: bootstrap.rn._hks
    getDataWidth(): number;

    // 854 obf: bootstrap.rn._hkt
    method_2638(arg0: number): void;

    // 854 obf: bootstrap.rn._hkv
    getDataHeight(): number;

    // 854 obf: bootstrap.rn._hkw
    method_2639(arg0: number): void;

    // 854 obf: bootstrap.rn._hkx
    method_2640(): number;

    // 854 obf: bootstrap.rn._hkz
    method_2641(arg0: number): void;

    // 854 obf: bootstrap.rn._hla
    method_2642(): number;

    // 854 obf: bootstrap.rn._hlb
    method_2643(arg0: number): void;

    // 854 obf: bootstrap.rn._hld
    getCurrentX(): number;

    // 854 obf: bootstrap.rn._hle
    setCurrentX(arg0: number): void;

    // 854 obf: bootstrap.rn._hlg
    getCurrentY(): number;

    // 854 obf: bootstrap.rn._hli
    setCurrentY(arg0: number): void;

    // 854 obf: bootstrap.rn._hlk
    getCurrentWidth(): number;

    // 854 obf: bootstrap.rn._hll
    setCurrentWidth(arg0: number): void;

    // 854 obf: bootstrap.rn._hlm
    getCurrentHeight(): number;

    // 854 obf: bootstrap.rn._hln
    setCurrentHeight(arg0: number): void;

    // 854 obf: bootstrap.rn._bzp
    method_1551(): boolean;

    // 854 obf: bootstrap.rn._hlp
    method_2644(arg0: boolean): void;

    // 854 obf: bootstrap.rn._hlr
    method_2645(): number;

    // 854 obf: bootstrap.rn._hls
    method_2646(arg0: number): void;

    // 854 obf: bootstrap.rn._hlt
    method_2647(): number;

    // 854 obf: bootstrap.rn._hlv
    method_2648(arg0: number): void;

    // 854 obf: bootstrap.rn._hlw
    method_2649(): number;

    // 854 obf: bootstrap.rn._hlx
    method_2650(arg0: number): void;

    // 854 obf: bootstrap.rn._hlz
    method_2651(): boolean;

    // 854 obf: bootstrap.rn._hma
    method_2652(arg0: boolean): void;

    // 854 obf: bootstrap.rn._etz
    method_594(): number;

    // 854 obf: bootstrap.rn._bcl
    getRGBA(): number;

    // 854 obf: bootstrap.rn._hmb
    method_1509(arg0: number): void;

    // 854 obf: bootstrap.rn._hmd
    method_2653(): number;

    // 854 obf: bootstrap.rn._hme
    method_2654(arg0: number): void;

    // 854 obf: bootstrap.rn._hmf
    method_2655(): class_72 | undefined;

    // 854 obf: bootstrap.rn._hmg
    opKeyEnabled(): boolean;

    // 854 obf: bootstrap.rn._hmh
    method_2656(): ServerKeyProperties | undefined;

    // 854 obf: bootstrap.rn._hmj
    method_2657(arg0: ServerKeyProperties | undefined): void;

    // 854 obf: bootstrap.rn._hmk
    method_2658(): string;

    // 854 obf: bootstrap.rn._hmm
    method_2659(arg0: string): void;

    // 854 obf: bootstrap.rn._hmo
    method_2660(arg0: number): string | null;

    // 854 obf: bootstrap.rn._hmp
    method_2661(arg0: number, arg1: string): void;

    // 854 obf: bootstrap.rn._hmq
    method_2662(): void;

    // 854 obf: bootstrap.rn._hms
    method_2663(): string | null;

    // 854 obf: bootstrap.rn._hmu
    method_2664(arg0: string): void;

    // 854 obf: bootstrap.rn._hmw
    method_2665(arg0: number): number;

    // 854 obf: bootstrap.rn._hmy
    method_2666(arg0: number, arg1: number): void;

    // 854 obf: bootstrap.rn._hna
    method_2667(): number;

    // 854 obf: bootstrap.rn._hnb
    method_2668(arg0: number): void;

    // 854 obf: bootstrap.rn._hnc
    method_2669(): unknown;

    // 854 obf: bootstrap.rn._hnd
    method_2670(arg0: unknown): void;

    // 854 obf: bootstrap.rn._hnf
    method_2671(): number;

    // 854 obf: bootstrap.rn._hnh
    method_2672(arg0: number): void;

    // 854 obf: bootstrap.rn._hni
    method_2673(): number;

    // 854 obf: bootstrap.rn._hnk
    method_2674(arg0: number): void;

    // 854 obf: bootstrap.rn._hnm
    method_2675(): number;

    // 854 obf: bootstrap.rn._hno
    method_2676(arg0: number): void;

    // 854 obf: bootstrap.rn._hnp
    method_2677(): string;

    // 854 obf: bootstrap.rn._hnr
    method_2678(arg0: string): void;

    // 854 obf: bootstrap.rn._hnt
    method_2679(): boolean;

    // 854 obf: bootstrap.rn._hnu
    method_2680(): HookProperties | undefined;

    // 854 obf: bootstrap.rn._hnv
    method_2681(arg0: HookProperties | undefined): void;

    // 854 obf: bootstrap.rn._hnw
    method_2682(): unknown;

    // 854 obf: bootstrap.rn._hnx
    method_2683(): unknown;

    // 854 obf: bootstrap.rn._hny
    method_2684(arg0: unknown, arg1: unknown): void;

    // 854 obf: bootstrap.rn._hoa
    method_2685(arg0: Packet, arg1: number, arg2: (arg0: number) => void, arg3?: number): void;

    // 854 obf: bootstrap.rn._hod
    method_2686(
        arg0: {
            // 854 obf: bootstrap._jef
            g1: () => number;

            // 854 obf: bootstrap._jeo
            g4s: () => number;

            // 854 obf: bootstrap._jfj
            method_111: () => number;
        },
        arg1: (arg0: number) => void,
        arg2: boolean,
        arg3: boolean
    ): { field_3240: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null;

    // 854 obf: bootstrap.rn._hof
    method_2687(arg0: {
        // 854 obf: bootstrap._jef
        g1: () => number;

        // 854 obf: bootstrap._jeo
        g4s: () => number;
    }): Int32Array | null;

    // 854 obf: bootstrap.rn.getParam
    getParam(arg0: number, arg1: string | number): string | number;

    // 854 obf: bootstrap.rn._hog
    method_2688(arg0: number, arg1: number): void;

    // 854 obf: bootstrap.rn._hoh
    method_2689(arg0: number): void;

    // 854 obf: bootstrap.rn._hoi
    method_2690(): void;

    // 854 obf: bootstrap.rn._hoj
    method_2691(arg0?: unknown): void;

    // 854 obf: bootstrap.rn._hok
    method_2692(): string;

    // 854 obf: bootstrap.rn._hol
    method_2693(): number;

    // 854 obf: bootstrap.rn._hon
    method_2694(): void;

    // 854 obf: bootstrap.rn._hop
    method_2695(): number;

    // 854 obf: bootstrap.rn._hoq
    method_2696(): number;

    // 854 obf: bootstrap.rn._hos
    method_1267(
        arg0: {
            // 854 obf: bootstrap._bi
            field_261: { method_1267: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown };
        },
        arg1: number,
        arg2: number
    ): unknown;

    // 854 obf: bootstrap.rn._dyi
    drawComponent(arg0?: unknown, arg1?: unknown, arg2?: unknown, arg3?: unknown): void;

    // 854 obf: bootstrap.rn._bv
    method_2697(): boolean;

    // 854 obf: bootstrap.rn._hou
    method_2698(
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

    // 854 obf: bootstrap.rn._jl
    method_302(): void;
    // 854 obf: bootstrap.rn._hj
    myList: unknown;
    // 854 obf: bootstrap.rn._hgv
    field_3241: number;
    // 854 obf: bootstrap.rn._hgw
    field_3242: number;
    // 854 obf: bootstrap.rn.type
    type: unknown;
    // 854 obf: bootstrap.rn._gem
    field_1057: unknown;
    // 854 obf: bootstrap.rn._hgy
    layerID: number;
    // 854 obf: bootstrap.rn._hha
    field_3243: number;
    // 854 obf: bootstrap.rn._hhi
    field_3244: number;
    // 854 obf: bootstrap.rn.params
    params: Record<number, string | number | undefined> | null;
    // 854 obf: bootstrap.rn._hhk
    field_3245: number;
    // 854 obf: bootstrap.rn._hhl
    field_3246: number;
    // 854 obf: bootstrap.rn._hhm
    field_3247: number;
    // 854 obf: bootstrap.rn._hhn
    modeWidth: number;
    // 854 obf: bootstrap.rn._hhp
    modeHeight: number;
    // 854 obf: bootstrap.rn._hhr
    field_3248: number;
    // 854 obf: bootstrap.rn._hhs
    field_3249: number;
    // 854 obf: bootstrap.rn._hht
    field_3250: number;
    // 854 obf: bootstrap.rn._hhv
    field_3251: number;
    // 854 obf: bootstrap.rn._hhx
    field_3252: number;
    // 854 obf: bootstrap.rn._hhz
    field_3253: number;
    // 854 obf: bootstrap.rn._hia
    field_3254: number;
    // 854 obf: bootstrap.rn._hib
    field_3255: number;
    // 854 obf: bootstrap.rn._hic
    currentWidth: number;
    // 854 obf: bootstrap.rn._hie
    currentHeight: number;
    // 854 obf: bootstrap.rn._dua
    hidden: boolean;
    // 854 obf: bootstrap.rn._hig
    field_3256: number;
    // 854 obf: bootstrap.rn._hih
    field_3257: number;
    // 854 obf: bootstrap.rn._hij
    field_3258: number;
    // 854 obf: bootstrap.rn._hil
    clickthrough: boolean;
    // 854 obf: bootstrap.rn._him
    field_1551: number;
    // 854 obf: bootstrap.rn.alpha
    alpha: number;
    // 854 obf: bootstrap.rn._hin
    field_3259: class_72 | undefined;
    // 854 obf: bootstrap.rn._hip
    field_3260: ServerKeyProperties | undefined;
    // 854 obf: bootstrap.rn._hiq
    field_3261: string;
    // 854 obf: bootstrap.rn._hir
    field_2663: string[] | null;
    // 854 obf: bootstrap.rn._his
    field_3262: string | null;
    // 854 obf: bootstrap.rn._hit
    field_3263: Int32Array | null;
    // 854 obf: bootstrap.rn._hiv
    field_3264: number;
    // 854 obf: bootstrap.rn._hiw
    field_3265: unknown;
    // 854 obf: bootstrap.rn._hiy
    field_3266: number;
    // 854 obf: bootstrap.rn._hiz
    field_3267: number;
    // 854 obf: bootstrap.rn._hjb
    field_3268: number;
    // 854 obf: bootstrap.rn._hje
    field_3269: boolean;
    // 854 obf: bootstrap.rn._hjg
    field_3270: string;
    // 854 obf: bootstrap.rn._hji
    hooks: HookProperties | undefined;
    // 854 obf: bootstrap.rn._hjj
    field_3271: unknown;
    // 854 obf: bootstrap.rn._hjl
    field_3272: unknown;
    // 854 obf: bootstrap.rn._hob
    field_3273: number;
}

// 854 obf: bootstrap.rn

// Candidate method: _hod = decodeHook
// Candidate method: _hof = decodeHookTransmitList
// Candidate method: _hos = isClipped
// Candidate method: _hou = updateContent

// 854 obf: bootstrap.rn.b
let field_5984 = false;
// 854 obf: bootstrap.rn.a
const field_5985 = new class_72({
    // 854 obf: bootstrap.rn._fbv
    field_3238: 0,
    // 854 obf: bootstrap.rn._fbw
    field_3239: 0
});

// 854 obf: bootstrap.rn.<init>
// 854 obf: bootstrap.rn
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
    this.method_2623();
    this.myList = arg0;
    if (arg1 !== undefined && arg2 !== undefined && arg6 !== undefined && arg5 !== undefined && arg7 !== undefined) {
        this.field_3241 = arg1;
        this.field_3242 = arg2;
        this.type = arg5;
        this.field_1057 = arg8;
        this.method_2685(arg7, arg6, arg9, arg10);
    } else if (arg1 !== undefined && arg2 !== undefined && arg3 !== undefined && arg4 !== undefined && arg5 !== undefined) {
        this.field_3241 = arg1;
        this.field_3242 = arg2;
        this.layerID = arg3;
        this.field_3243 = arg4;
        this.type = arg5;
    } else {
        throw new Error('1241 ');
    }
} as {
    // 854 obf: bootstrap.rn.<init>
    new (
        arg0: unknown,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: unknown,
        arg6: number,
        arg7: {
            // 854 obf: bootstrap._jeh
            method_112: () => number;

            // 854 obf: bootstrap._jej
            method_163: () => number;

            // 854 obf: bootstrap._jeg
            method_113: () => unknown;

            // 854 obf: bootstrap._jef
            g1: () => number;

            // 854 obf: bootstrap.g3
            g3: () => number;

            // 854 obf: bootstrap._jfj
            method_111: (arg0?: boolean) => string | number;

            // 854 obf: bootstrap._jeo
            g4s: () => number;
        },
        arg8: unknown,
        arg9: (arg0: number) => void,
        arg10: number
    ): Component;

    // 854 obf: bootstrap.rn.<init>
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
            // 854 obf: bootstrap._jeh
            method_112: () => number;

            // 854 obf: bootstrap._jej
            method_163: () => number;

            // 854 obf: bootstrap._jeg
            method_113: () => unknown;

            // 854 obf: bootstrap._jef
            g1: () => number;

            // 854 obf: bootstrap.g3
            g3: () => number;

            // 854 obf: bootstrap._jfj
            method_111: (arg0?: boolean) => string | number;

            // 854 obf: bootstrap._jeo
            g4s: () => number;
        },
        arg8: unknown,
        arg9: (arg0: number) => void,
        arg10: number
    ): void;
    // 854 obf: bootstrap.rn.prototype
    prototype: Pick<
        Component,
        | 'method_2620'
        | 'method_2621'
        | 'method_2622'
        | 'method_2623'
        | 'getInterfaceID'
        | 'getParentLayerID'
        | 'method_2624'
        | 'getStaticID'
        | 'getLayerID'
        | 'method_2625'
        | 'method_2016'
        | 'method_353'
        | 'method_2626'
        | 'method_241'
        | 'method_2627'
        | 'method_2628'
        | 'method_2629'
        | 'method_2630'
        | 'method_2631'
        | 'method_2632'
        | 'method_2633'
        | 'method_2634'
        | 'method_2635'
        | 'getDataX'
        | 'method_2636'
        | 'getDataY'
        | 'method_2637'
        | 'getDataWidth'
        | 'method_2638'
        | 'getDataHeight'
        | 'method_2639'
        | 'method_2640'
        | 'method_2641'
        | 'method_2642'
        | 'method_2643'
        | 'getCurrentX'
        | 'setCurrentX'
        | 'getCurrentY'
        | 'setCurrentY'
        | 'getCurrentWidth'
        | 'setCurrentWidth'
        | 'getCurrentHeight'
        | 'setCurrentHeight'
        | 'method_1551'
        | 'method_2644'
        | 'method_2645'
        | 'method_2646'
        | 'method_2647'
        | 'method_2648'
        | 'method_2649'
        | 'method_2650'
        | 'method_2651'
        | 'method_2652'
        | 'method_594'
        | 'getRGBA'
        | 'method_1509'
        | 'method_2653'
        | 'method_2654'
        | 'method_2655'
        | 'opKeyEnabled'
        | 'method_2656'
        | 'method_2657'
        | 'method_2658'
        | 'method_2659'
        | 'method_2660'
        | 'method_2661'
        | 'method_2662'
        | 'method_2663'
        | 'method_2664'
        | 'method_2665'
        | 'method_2666'
        | 'method_2667'
        | 'method_2668'
        | 'method_2669'
        | 'method_2670'
        | 'method_2671'
        | 'method_2672'
        | 'method_2673'
        | 'method_2674'
        | 'method_2675'
        | 'method_2676'
        | 'method_2677'
        | 'method_2678'
        | 'method_2679'
        | 'method_2680'
        | 'method_2681'
        | 'method_2682'
        | 'method_2683'
        | 'method_2684'
        | 'method_2685'
        | 'method_2686'
        | 'method_2687'
        | 'getParam'
        | 'method_2688'
        | 'method_2689'
        | 'method_2690'
        | 'method_2691'
        | 'method_2692'
        | 'method_2693'
        | 'method_2694'
        | 'method_2695'
        | 'method_2696'
        | 'method_1267'
        | 'drawComponent'
        | 'method_2697'
        | 'method_2698'
        | 'method_302'
    >;
};
// 854 obf: bootstrap.rn
class ComponentMethods {
    // 854 obf: bootstrap.rn._hhb
    method_2620(this: Component, arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number): void {
        this.myList = arg0;
        this.field_3241 = arg1;
        this.field_3242 = arg2;
        this.layerID = arg3;
        this.field_3243 = arg4;
    }

    // 854 obf: bootstrap.rn._hhd
    method_2621(this: Component): void {
        this.myList = undefined;
        this.field_3241 = -1;
        this.field_3242 = -1;
        this.layerID = -1;
        this.field_3243 = -1;
        this.method_2623();
    }

    // 854 obf: bootstrap.rn._hhf
    method_2622(this: Component): unknown {
        return this.myList;
    }

    // 854 obf: bootstrap.rn._hhh
    method_2623(this: Component): void {
        this.myList = undefined;
        this.field_3241 = -1;
        this.field_3242 = -1;
        this.field_3243 = -1;
        this.layerID = -1;
        this.field_3244 = 0;
        this.params = null;
        this.field_1057 = null;
        this.field_3245 = 0;
        this.field_3246 = 0;
        this.field_3247 = 0;
        this.modeWidth = 0;
        this.modeHeight = 0;
        this.field_3248 = 0;
        this.field_3249 = 0;
        this.field_3250 = 0;
        this.field_3251 = 0;
        this.field_3252 = 1;
        this.field_3253 = 1;
        this.field_3254 = 0;
        this.field_3255 = 0;
        this.currentWidth = 0;
        this.currentHeight = 0;
        this.hidden = false;
        this.field_3256 = -1;
        this.field_3257 = -1;
        this.field_3258 = -1;
        this.clickthrough = false;
        this.field_1551 = 0;
        this.alpha = 255;
        this.field_3259 = undefined;
        this.field_3260 = undefined;
        this.field_3261 = '';
        this.field_2663 = null;
        this.field_3262 = null;
        this.field_3263 = null;
        this.field_3264 = -1;
        this.field_3265 = null;
        this.field_3266 = 0;
        this.field_3267 = 0;
        this.field_3268 = DragRenderBehaviour.field_3234;
        this.field_3269 = false;
        this.field_3270 = '';
        this.hooks = undefined;
        this.field_3271 = undefined;
        this.field_3272 = undefined;
    }

    // 854 obf: bootstrap.rn._hjm
    getInterfaceID(this: Component): number {
        return this.field_3241;
    }

    // 854 obf: bootstrap.rn._hjn
    getParentLayerID(this: Component): number {
        return this.field_3242;
    }

    // 854 obf: bootstrap.rn._hjo
    method_2624(this: Component): number {
        return (this.field_3241 << 16) | this.field_3242;
    }

    // 854 obf: bootstrap.rn._hjp
    getStaticID(this: Component): number {
        return this.field_3243;
    }

    // 854 obf: bootstrap.rn._hjr
    getLayerID(this: Component): number {
        return this.layerID;
    }

    // 854 obf: bootstrap.rn._hjt
    method_2625(this: Component): number {
        return (this.field_3241 << 16) | this.layerID;
    }

    // 854 obf: bootstrap.rn._gfq
    method_2016(this: Component): number {
        return this.method_2624() + (this.field_3243 + 1) * Math.pow(2, 32);
    }

    // 854 obf: bootstrap.rn._ye
    method_353(this: Component): unknown {
        return this.type;
    }

    // 854 obf: bootstrap.rn._hjv
    method_2626(this: Component): number {
        return this.field_3244;
    }

    // 854 obf: bootstrap.rn._nk
    method_241(this: Component): unknown {
        return this.field_1057;
    }

    // 854 obf: bootstrap.rn._hjw
    method_2627(this: Component): number {
        return this.field_3245;
    }

    // 854 obf: bootstrap.rn._hjy
    method_2628(this: Component): number {
        return this.field_3246;
    }

    // 854 obf: bootstrap.rn._hka
    method_2629(this: Component, arg0: number): void {
        this.field_3246 = arg0;
    }

    // 854 obf: bootstrap.rn._hkc
    method_2630(this: Component): number {
        return this.field_3247;
    }

    // 854 obf: bootstrap.rn._hke
    method_2631(this: Component, arg0: number): void {
        this.field_3247 = arg0;
    }

    // 854 obf: bootstrap.rn._hkg
    method_2632(this: Component): number {
        return this.modeWidth;
    }

    // 854 obf: bootstrap.rn._hkh
    method_2633(this: Component, arg0: number): void {
        this.modeWidth = arg0;
    }

    // 854 obf: bootstrap.rn._hkj
    method_2634(this: Component): number {
        return this.modeHeight;
    }

    // 854 obf: bootstrap.rn._hkl
    method_2635(this: Component, arg0: number): void {
        this.modeHeight = arg0;
    }

    // 854 obf: bootstrap.rn._hkm
    getDataX(this: Component): number {
        return this.field_3248;
    }

    // 854 obf: bootstrap.rn._hkn
    method_2636(this: Component, arg0: number): void {
        this.field_3248 = arg0;
    }

    // 854 obf: bootstrap.rn._hkp
    getDataY(this: Component): number {
        return this.field_3249;
    }

    // 854 obf: bootstrap.rn._hkr
    method_2637(this: Component, arg0: number): void {
        this.field_3249 = arg0;
    }

    // 854 obf: bootstrap.rn._hks
    getDataWidth(this: Component): number {
        return this.field_3250;
    }

    // 854 obf: bootstrap.rn._hkt
    method_2638(this: Component, arg0: number): void {
        this.field_3250 = arg0;
    }

    // 854 obf: bootstrap.rn._hkv
    getDataHeight(this: Component): number {
        return this.field_3251;
    }

    // 854 obf: bootstrap.rn._hkw
    method_2639(this: Component, arg0: number): void {
        this.field_3251 = arg0;
    }

    // 854 obf: bootstrap.rn._hkx
    method_2640(this: Component): number {
        return this.field_3252;
    }

    // 854 obf: bootstrap.rn._hkz
    method_2641(this: Component, arg0: number): void {
        this.field_3252 = arg0;
    }

    // 854 obf: bootstrap.rn._hla
    method_2642(this: Component): number {
        return this.field_3253;
    }

    // 854 obf: bootstrap.rn._hlb
    method_2643(this: Component, arg0: number): void {
        this.field_3253 = arg0;
    }

    // 854 obf: bootstrap.rn._hld
    getCurrentX(this: Component): number {
        return this.field_3254;
    }

    // 854 obf: bootstrap.rn._hle
    setCurrentX(this: Component, arg0: number): void {
        this.field_3254 = Math.floor(arg0);
    }

    // 854 obf: bootstrap.rn._hlg
    getCurrentY(this: Component): number {
        return this.field_3255;
    }

    // 854 obf: bootstrap.rn._hli
    setCurrentY(this: Component, arg0: number): void {
        this.field_3255 = Math.floor(arg0);
    }

    // 854 obf: bootstrap.rn._hlk
    getCurrentWidth(this: Component): number {
        return this.currentWidth;
    }

    // 854 obf: bootstrap.rn._hll
    setCurrentWidth(this: Component, arg0: number): void {
        this.currentWidth = Math.floor(arg0);
    }

    // 854 obf: bootstrap.rn._hlm
    getCurrentHeight(this: Component): number {
        return this.currentHeight;
    }

    // 854 obf: bootstrap.rn._hln
    setCurrentHeight(this: Component, arg0: number): void {
        this.currentHeight = Math.floor(arg0);
    }

    // 854 obf: bootstrap.rn._bzp
    method_1551(this: Component): boolean {
        return this.hidden;
    }

    // 854 obf: bootstrap.rn._hlp
    method_2644(this: Component, arg0: boolean): void {
        this.hidden = arg0;
    }

    // 854 obf: bootstrap.rn._hlr
    method_2645(this: Component): number {
        return this.field_3256;
    }

    // 854 obf: bootstrap.rn._hls
    method_2646(this: Component, arg0: number): void {
        this.field_3256 = arg0;
    }

    // 854 obf: bootstrap.rn._hlt
    method_2647(this: Component): number {
        return this.field_3257;
    }

    // 854 obf: bootstrap.rn._hlv
    method_2648(this: Component, arg0: number): void {
        this.field_3257 = arg0;
    }

    // 854 obf: bootstrap.rn._hlw
    method_2649(this: Component): number {
        return this.field_3258;
    }

    // 854 obf: bootstrap.rn._hlx
    method_2650(this: Component, arg0: number): void {
        this.field_3258 = arg0;
    }

    // 854 obf: bootstrap.rn._hlz
    method_2651(this: Component): boolean {
        return this.clickthrough;
    }

    // 854 obf: bootstrap.rn._hma
    method_2652(this: Component, arg0: boolean): void {
        this.clickthrough = arg0;
    }

    // 854 obf: bootstrap.rn._etz
    method_594(this: Component): number {
        return this.field_1551;
    }

    // 854 obf: bootstrap.rn._bcl
    getRGBA(this: Component): number {
        return (this.field_1551 << 8) | this.alpha;
    }

    // 854 obf: bootstrap.rn._hmb
    method_1509(this: Component, arg0: number): void {
        this.field_1551 = arg0;
    }

    // 854 obf: bootstrap.rn._hmd
    method_2653(this: Component): number {
        return this.alpha;
    }

    // 854 obf: bootstrap.rn._hme
    method_2654(this: Component, arg0: number): void {
        this.alpha = arg0;
    }

    // 854 obf: bootstrap.rn._hmf
    method_2655(this: Component): class_72 | undefined {
        return this.field_3259 ?? field_5985;
    }

    // 854 obf: bootstrap.rn._hmg
    opKeyEnabled(this: Component): boolean {
        return this.field_3260 !== undefined;
    }

    // 854 obf: bootstrap.rn._hmh
    method_2656(this: Component): ServerKeyProperties | undefined {
        return this.field_3260;
    }

    // 854 obf: bootstrap.rn._hmj
    method_2657(this: Component, arg0: ServerKeyProperties | undefined): void {
        this.field_3260 = arg0;
    }

    // 854 obf: bootstrap.rn._hmk
    method_2658(this: Component): string {
        return this.field_3261;
    }

    // 854 obf: bootstrap.rn._hmm
    method_2659(this: Component, arg0: string): void {
        this.field_3261 = arg0;
    }

    // 854 obf: bootstrap.rn._hmo
    method_2660(this: Component, arg0: number): string | null {
        if (this.field_2663 === null || arg0 > this.field_2663.length || this.field_2663[arg0] === undefined || this.field_2663[arg0].trim().length === 0) {
            return null;
        } else {
            return this.field_2663[arg0];
        }
    }

    // 854 obf: bootstrap.rn._hmp
    method_2661(this: Component, arg0: number, arg1: string): void {
        if (this.field_2663 === null || this.field_2663.length <= arg0) {
            const var1 = new Array<string>(arg0 + 1);
            if (this.field_2663 !== null) {
                for (let var2 = 0; var2 < this.field_2663.length; var2++) {
                    var1[var2] = this.field_2663[var2];
                }
            }
            this.field_2663 = var1;
        }
        this.field_2663[arg0] = arg1;
    }

    // 854 obf: bootstrap.rn._hmq
    method_2662(this: Component): void {
        this.field_2663 = null;
    }

    // 854 obf: bootstrap.rn._hms
    method_2663(this: Component): string | null {
        return this.field_3262;
    }

    // 854 obf: bootstrap.rn._hmu
    method_2664(this: Component, arg0: string): void {
        this.field_3262 = arg0;
    }

    // 854 obf: bootstrap.rn._hmw
    method_2665(this: Component, arg0: number): number {
        if (this.field_3263 === null || arg0 > this.field_3263.length || this.field_3263[arg0] === undefined) {
            return -1;
        } else {
            return this.field_3263[arg0];
        }
    }

    // 854 obf: bootstrap.rn._hmy
    method_2666(this: Component, arg0: number, arg1: number): void {
        if (this.field_3263 === null || this.field_3263.length <= arg0) {
            const var1 = new Int32Array(arg0 + 1);
            if (this.field_3263 !== null) {
                for (let var2 = 0; var2 < this.field_3263.length; var2++) {
                    var1[var2] = this.field_3263[var2];
                }
                for (let var3 = this.field_3263.length; var3 < arg0; ++var3) {
                    var1[var3] = -1;
                }
            }
            this.field_3263 = var1;
        }
        this.field_3263[arg0] = arg1;
    }

    // 854 obf: bootstrap.rn._hna
    method_2667(this: Component): number {
        return this.field_3264;
    }

    // 854 obf: bootstrap.rn._hnb
    method_2668(this: Component, arg0: number): void {
        this.field_3264 = arg0;
    }

    // 854 obf: bootstrap.rn._hnc
    method_2669(this: Component): unknown {
        return this.field_3265;
    }

    // 854 obf: bootstrap.rn._hnd
    method_2670(this: Component, arg0: unknown): void {
        this.field_3265 = arg0;
    }

    // 854 obf: bootstrap.rn._hnf
    method_2671(this: Component): number {
        return this.field_3266;
    }

    // 854 obf: bootstrap.rn._hnh
    method_2672(this: Component, arg0: number): void {
        this.field_3266 = arg0;
    }

    // 854 obf: bootstrap.rn._hni
    method_2673(this: Component): number {
        return this.field_3267;
    }

    // 854 obf: bootstrap.rn._hnk
    method_2674(this: Component, arg0: number): void {
        this.field_3267 = arg0;
    }

    // 854 obf: bootstrap.rn._hnm
    method_2675(this: Component): number {
        return this.field_3268;
    }

    // 854 obf: bootstrap.rn._hno
    method_2676(this: Component, arg0: number): void {
        this.field_3268 = arg0;
    }

    // 854 obf: bootstrap.rn._hnp
    method_2677(this: Component): string {
        return this.field_3270;
    }

    // 854 obf: bootstrap.rn._hnr
    method_2678(this: Component, arg0: string): void {
        this.field_3270 = arg0;
    }

    // 854 obf: bootstrap.rn._hnt
    method_2679(this: Component): boolean {
        return this.hooks !== undefined;
    }

    // 854 obf: bootstrap.rn._hnu
    method_2680(this: Component): HookProperties | undefined {
        return this.hooks;
    }

    // 854 obf: bootstrap.rn._hnv
    method_2681(this: Component, arg0: HookProperties | undefined): void {
        this.hooks = arg0;
    }

    // 854 obf: bootstrap.rn._hnw
    method_2682(this: Component): unknown {
        return this.field_3271;
    }

    // 854 obf: bootstrap.rn._hnx
    method_2683(this: Component): unknown {
        return this.field_3272;
    }

    // 854 obf: bootstrap.rn._hny
    method_2684(this: Component, arg0: unknown, arg1: unknown): void {
        this.field_3271 = arg0;
        this.field_3272 = arg1;
    }

    // 854 obf: bootstrap.rn._hoa
    method_2685(
        this: Component,
        arg0: {
            // 854 obf: bootstrap._jeh
            method_112: () => number;

            // 854 obf: bootstrap._jej
            method_163: () => number;

            // 854 obf: bootstrap._jeg
            method_113: () => number;

            // 854 obf: bootstrap._jef
            g1: () => number;

            // 854 obf: bootstrap.g3
            g3: () => number;

            // 854 obf: bootstrap._jfj
            method_111: (arg0?: boolean) => string | number;

            // 854 obf: bootstrap._jeo
            g4s: () => number;
        },
        arg1: number,
        arg2: (arg0: number) => void,
        arg3?: number
    ): void {
        let var1: number;
        let var2: ReturnType<typeof arg0.method_111>;

        if (arg3 === undefined) {
            this.field_3244 = arg0.method_112();
        } else {
            this.field_3244 = arg3;
        }
        this.field_3248 = arg0.method_163();
        this.field_3249 = arg0.method_163();
        this.field_3250 = arg0.method_112();
        this.field_3251 = arg0.method_112();
        this.modeWidth = arg0.method_113();
        this.modeHeight = arg0.method_113();
        this.field_3246 = arg0.method_113();
        this.field_3247 = arg0.method_113();
        this.layerID = arg0.method_112();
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
                method_2699: (
                    arg0: {
                        // 854 obf: bootstrap._jeh
                        method_112: () => number;

                        // 854 obf: bootstrap._jej
                        method_163: () => number;

                        // 854 obf: bootstrap._jeg
                        method_113: () => unknown;

                        // 854 obf: bootstrap._jef
                        g1: () => number;

                        // 854 obf: bootstrap.g3
                        g3: () => number;

                        // 854 obf: bootstrap._jfj
                        method_111: (arg0?: boolean) => string | number;

                        // 854 obf: bootstrap._jeo
                        g4s: () => number;
                    },
                    arg1: number,
                    arg2: number,
                    arg3: number
                ) => unknown;
            }
        ).method_2699(arg0, arg1, this.modeWidth, this.modeHeight);
        this.field_1551 = (var4 as { field_1551: number }).field_1551;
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
                const var14 = arg0.method_113();
                if (var14 !== 0) {
                    var7 = true;
                }
                const var15 = arg0.method_113();
                var11[var13] = var6;
                var9[var13] = [var14];
                var10[var13] = [var15];
                var6 = arg0.g1();
            }
            if (var7) {
                var8.setOpKeyEnabled(true);
                this.field_3260 = var8;
            }
        }
        this.field_3261 = arg0.method_111() as string;
        const var16 = arg0.g1();
        const var17 = var16 & 15;
        const var18 = var16 >> 4;
        if (var17 > 0) {
            this.field_2663 = new Array<string>(var17);
            for (let var19 = 0; var19 < var17; var19++) {
                this.field_2663[var19] = arg0.method_111() as string;
            }
        }
        if (var18 > 0) {
            const var20 = arg0.g1();
            this.field_3263 = new Int32Array(var20 + 1);
            for (let var21 = 0; var21 < this.field_3263.length; var21++) {
                this.field_3263[var21] = -1;
            }
            this.field_3263[var20] = arg0.method_112();
        }
        if (var18 > 1) {
            const var22 = arg0.g1();
            this.field_3263![var22] = arg0.method_112();
        }
        (this.field_3262 as string | number | null) = arg0.method_111();
        if (this.field_3262 === '') {
            this.field_3262 = null;
        }
        this.field_3266 = arg0.g1();
        this.field_3267 = arg0.g1();
        this.field_3268 = arg0.g1();
        this.field_3270 = arg0.method_111() as string;
        const var23 = -1;
        if (((var5 >> 11) & 127) !== 0) {
            this.field_3273 = arg0.method_112();
            if (this.field_3273 === 65535) {
                this.field_3273 = -1;
            }
            this.field_3257 = arg0.method_112();
            if (this.field_3257 === 65535) {
                this.field_3257 = -1;
            }
            this.field_3258 = arg0.method_112();
            if (this.field_3258 === 65535) {
                this.field_3258 = -1;
            }
        }
        if (arg1 >= 0) {
            this.field_3256 = arg0.method_112();
            if (this.field_3256 == 65535) {
                this.field_3256 = -1;
            }
        }
        if (var5 !== 0 || var23 !== -1) {
            this.field_3259 = new class_72({
                field_3238: var5,
                field_3239: var23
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
                var2 = arg0.method_111(true);
                this.params![var1] = var2;
            }
        }
        this.hooks = new HookProperties();
        field_5984 = false;
        this.hooks.setOnLoad(
            (
                this.method_2686 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_3240: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_2686
            )(arg0, arg2, false, false)
        );
        this.hooks.setOnMouseOver(
            (
                this.method_2686 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_3240: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_2686
            )(arg0, arg2, true, false)
        );
        this.hooks.setOnMouseLeave(
            (
                this.method_2686 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_3240: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_2686
            )(arg0, arg2, true, false)
        );
        this.hooks.setOnTargetLeave(
            (
                this.method_2686 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_3240: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_2686
            )(arg0, arg2, true, false)
        );
        this.hooks.setOnTargetEnter(
            (
                this.method_2686 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_3240: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_2686
            )(arg0, arg2, true, false)
        );
        (
            this.hooks.setOnVarTransmit as ((
                arg0: { field_3240: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null
            ) => void) &
                typeof this.hooks.setOnVarTransmit
        )(
            (
                this.method_2686 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_3240: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_2686
            )(arg0, arg2, false, true)
        );
        (
            this.hooks.setOnInvTransmit as ((
                arg0: { field_3240: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null
            ) => void) &
                typeof this.hooks.setOnInvTransmit
        )(
            (
                this.method_2686 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_3240: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_2686
            )(arg0, arg2, false, true)
        );
        (
            this.hooks.setOnStatTransmit as ((
                arg0: { field_3240: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null
            ) => void) &
                typeof this.hooks.setOnStatTransmit
        )(
            (
                this.method_2686 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_3240: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_2686
            )(arg0, arg2, false, true)
        );
        this.hooks.setOnTimer(
            (
                this.method_2686 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_3240: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_2686
            )(arg0, arg2, false, false)
        );
        this.hooks.setOnOp(
            (
                this.method_2686 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_3240: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_2686
            )(arg0, arg2, false, false)
        );
        if (arg1 >= 0) {
            this.hooks.setOnOpt(
                (
                    this.method_2686 as ((
                        arg0_2: typeof arg0,
                        arg1: typeof arg2,
                        arg2_2: boolean,
                        arg3: boolean
                    ) => { field_3240: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                        typeof this.method_2686
                )(arg0, arg2, false, false)
            );
        }
        this.hooks.setOnMouseRepeat(
            (
                this.method_2686 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_3240: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_2686
            )(arg0, arg2, true, false)
        );
        this.hooks.setOnClick(
            (
                this.method_2686 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_3240: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_2686
            )(arg0, arg2, true, false)
        );
        this.hooks.setOnClickRepeat(
            (
                this.method_2686 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_3240: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_2686
            )(arg0, arg2, true, false)
        );
        this.hooks.setOnRelease(
            (
                this.method_2686 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_3240: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_2686
            )(arg0, arg2, true, false)
        );
        this.hooks.setOnHold(
            (
                this.method_2686 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_3240: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_2686
            )(arg0, arg2, true, false)
        );
        this.hooks.setOnDrag(
            (
                this.method_2686 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_3240: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_2686
            )(arg0, arg2, true, false)
        );
        this.hooks.setOnDragComplete(
            (
                this.method_2686 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_3240: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_2686
            )(arg0, arg2, true, false)
        );
        this.hooks.setOnScrollWheel(
            (
                this.method_2686 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_3240: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_2686
            )(arg0, arg2, true, false)
        );
        (
            this.hooks.setOnVarcTransmit as ((
                arg0: { field_3240: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null
            ) => void) &
                typeof this.hooks.setOnVarcTransmit
        )(
            (
                this.method_2686 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_3240: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_2686
            )(arg0, arg2, false, true)
        );
        (
            this.hooks.setOnVarcStrTransmit as ((
                arg0: { field_3240: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null
            ) => void) &
                typeof this.hooks.setOnVarcStrTransmit
        )(
            (
                this.method_2686 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_3240: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_2686
            )(arg0, arg2, false, true)
        );
        this.hooks.setOnVarTransmitList(this.method_2687(arg0));
        this.hooks.setOnInvTransmitList(this.method_2687(arg0));
        this.hooks.setOnStatTransmitList(this.method_2687(arg0));
        this.hooks.setOnVarcTransmitList(this.method_2687(arg0));
        this.hooks.setOnVarcStrTransmitList(this.method_2687(arg0));
        if (!field_5984) {
            this.hooks = undefined;
        }
    }

    // 854 obf: bootstrap.rn._hod
    method_2686(
        this: Component,
        arg0: {
            // 854 obf: bootstrap._jef
            g1: () => number;

            // 854 obf: bootstrap._jeo
            g4s: () => number;

            // 854 obf: bootstrap._jfj
            method_111: () => number;
        },
        arg1: (arg0: number) => void,
        arg2: boolean,
        arg3: boolean
    ): { field_3240: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null {
        let var1: number | undefined;

        const var2 = arg0.g1();
        if (var2 === 0) {
            return null;
        }

        const var3 = {
            field_3240: new Array<{ isInteger: boolean; isObject: boolean; value: number }>(var2 - 1)
        } as {
            // 854 obf: bootstrap.rn._hoe
            field_3240: { isInteger: boolean; isObject: boolean; value: number }[];
            // 854 obf: bootstrap.rn.scriptID
            scriptID: number;
        };

        for (let var4 = 0; var4 < var2; var4++) {
            const var5 = arg0.g1();

            if (var5 === 0) {
                var1 = arg0.g4s();
            } else if (var5 === 1) {
                var1 = arg0.method_111();
            }

            if (var4 === 0) {
                var3.scriptID = var1!;
                if (arg1 !== undefined) {
                    arg1(var3.scriptID);
                }
            } else {
                (var3.field_3240[var4 - 1] as
                    | { isInteger: boolean; isObject: boolean; value: number }
                    | { isInteger: boolean; isObject: boolean; value: number | undefined }) = {
                    isInteger: var5 === 0,
                    isObject: var5 === 1,
                    value: var1
                };
            }
        }
        this.hooks!.method_2565(arg2, arg3);
        field_5984 = true;
        return var3;
    }

    // 854 obf: bootstrap.rn._hof
    method_2687(arg0: {
        // 854 obf: bootstrap._jef
        g1: () => number;

        // 854 obf: bootstrap._jeo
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

    // 854 obf: bootstrap.rn.getParam
    getParam(this: Component, arg0: number, arg1: string | number): string | number {
        return this.params?.[arg0] ?? arg1;
    }

    // 854 obf: bootstrap.rn._hog
    method_2688(this: Component, arg0: number, arg1: number): void {
        if (this.params === null) {
            this.params = {};
        }
        this.params[arg0] = arg1;
    }

    // 854 obf: bootstrap.rn._hoh
    method_2689(this: Component, arg0: number): void {
        if (this.params !== null) {
            this.params[arg0] = undefined;
        }
    }

    // 854 obf: bootstrap.rn._hoi
    method_2690(this: Component): void {
        this.hooks = undefined;
    }

    // 854 obf: bootstrap.rn._hoj
    method_2691(arg0?: unknown): void {}

    // 854 obf: bootstrap.rn._hok
    method_2692(): string {
        return '';
    }

    // 854 obf: bootstrap.rn._hol
    method_2693(): number {
        return -1;
    }

    // 854 obf: bootstrap.rn._hon
    method_2694(): void {}

    // 854 obf: bootstrap.rn._hop
    method_2695(): number {
        return 0;
    }

    // 854 obf: bootstrap.rn._hoq
    method_2696(): number {
        return 0;
    }

    // 854 obf: bootstrap.rn._hos
    method_1267(
        this: Component,
        arg0: {
            // 854 obf: bootstrap._bi
            field_261: { method_1267: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown };
        },
        arg1: number,
        arg2: number
    ): unknown {
        return arg0.field_261.method_1267(arg1, arg2, arg1 + this.getCurrentWidth(), arg2 + this.getCurrentHeight());
    }

    // 854 obf: bootstrap.rn._dyi
    drawComponent(arg0?: unknown, arg1?: unknown, arg2?: unknown, arg3?: unknown): void {}

    // 854 obf: bootstrap.rn._bv
    method_2697(): boolean {
        return false;
    }

    // 854 obf: bootstrap.rn._hou
    method_2698(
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

    // 854 obf: bootstrap.rn._jl
    method_302(): void {}
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(Component.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
