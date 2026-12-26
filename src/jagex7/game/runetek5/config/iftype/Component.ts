import type { Packet } from '../../../../bytepacking/Packet';
import { class_131 } from '../../../../unidentified/class_131';
import { DragRenderBehaviour } from './DragRenderBehaviour';
import { HookProperties } from './componentproperties/HookProperties';
import { ServerKeyProperties } from './componentproperties/ServerKeyProperties';

// 822 obf: bootstrap.nq

// 822 obf: bootstrap.nq
export interface Component {
    // 822 obf: bootstrap.nq._hgs
    method_2784(arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number): void;

    // 822 obf: bootstrap.nq._hgu
    method_2785(): void;

    // 822 obf: bootstrap.nq._hgw
    method_2786(): unknown;

    // 822 obf: bootstrap.nq._hgx
    method_2787(): void;

    // 822 obf: bootstrap.nq._hjg
    getInterfaceID(): number;

    // 822 obf: bootstrap.nq._hji
    getParentLayerID(): number;

    // 822 obf: bootstrap.nq._hjj
    method_1738(): number;

    // 822 obf: bootstrap.nq._hjl
    getStaticID(): number;

    // 822 obf: bootstrap.nq._hjn
    getLayerID(): number;

    // 822 obf: bootstrap.nq._hjo
    method_2788(): number;

    // 822 obf: bootstrap.nq._ggo
    method_2412(): number;

    // 822 obf: bootstrap.nq._xr
    method_24(): unknown;

    // 822 obf: bootstrap.nq._hjp
    method_2789(): number;

    // 822 obf: bootstrap.nq._nc
    method_214(): unknown;

    // 822 obf: bootstrap.nq._hjq
    method_2790(): number;

    // 822 obf: bootstrap.nq._hjs
    method_2791(): number;

    // 822 obf: bootstrap.nq._hju
    method_2792(arg0: number): void;

    // 822 obf: bootstrap.nq._hjv
    method_2793(): number;

    // 822 obf: bootstrap.nq._hjw
    method_2794(arg0: number): void;

    // 822 obf: bootstrap.nq._hjy
    method_2795(): number;

    // 822 obf: bootstrap.nq._hka
    method_2796(arg0: number): void;

    // 822 obf: bootstrap.nq._hkb
    method_2797(): number;

    // 822 obf: bootstrap.nq._hkc
    method_2798(arg0: number): void;

    // 822 obf: bootstrap.nq._hkd
    getDataX(): number;

    // 822 obf: bootstrap.nq._hke
    method_2799(arg0: number): void;

    // 822 obf: bootstrap.nq._hkf
    getDataY(): number;

    // 822 obf: bootstrap.nq._hkg
    method_2800(arg0: number): void;

    // 822 obf: bootstrap.nq._hki
    getDataWidth(): number;

    // 822 obf: bootstrap.nq._hkj
    method_2801(arg0: number): void;

    // 822 obf: bootstrap.nq._hkk
    getDataHeight(): number;

    // 822 obf: bootstrap.nq._hkl
    method_2802(arg0: number): void;

    // 822 obf: bootstrap.nq._hkm
    method_2803(): number;

    // 822 obf: bootstrap.nq._hkn
    method_2804(arg0: number): void;

    // 822 obf: bootstrap.nq._hkp
    method_2805(): number;

    // 822 obf: bootstrap.nq._hkq
    method_2806(arg0: number): void;

    // 822 obf: bootstrap.nq._hks
    getCurrentX(): number;

    // 822 obf: bootstrap.nq._hku
    setCurrentX(arg0: number): void;

    // 822 obf: bootstrap.nq._hkv
    getCurrentY(): number;

    // 822 obf: bootstrap.nq._hkx
    setCurrentY(arg0: number): void;

    // 822 obf: bootstrap.nq._hkz
    getCurrentWidth(): number;

    // 822 obf: bootstrap.nq._hla
    setCurrentWidth(arg0: number): void;

    // 822 obf: bootstrap.nq._hlc
    getCurrentHeight(): number;

    // 822 obf: bootstrap.nq._hld
    setCurrentHeight(arg0: number): void;

    // 822 obf: bootstrap.nq._bzs
    method_1966(): boolean;

    // 822 obf: bootstrap.nq._hle
    method_2807(arg0: boolean): void;

    // 822 obf: bootstrap.nq._hlg
    method_2808(): number;

    // 822 obf: bootstrap.nq._hli
    method_2809(arg0: number): void;

    // 822 obf: bootstrap.nq._hlj
    method_2810(): number;

    // 822 obf: bootstrap.nq._hll
    method_2811(arg0: number): void;

    // 822 obf: bootstrap.nq._hln
    method_2812(): number;

    // 822 obf: bootstrap.nq._hlo
    method_2813(arg0: number): void;

    // 822 obf: bootstrap.nq._hlq
    method_2814(): boolean;

    // 822 obf: bootstrap.nq._hls
    method_2815(arg0: boolean): void;

    // 822 obf: bootstrap.nq._ewj
    method_519(): number;

    // 822 obf: bootstrap.nq._bcs
    getRGBA(): number;

    // 822 obf: bootstrap.nq._hlu
    method_2816(arg0: number): void;

    // 822 obf: bootstrap.nq._hlv
    method_2817(): number;

    // 822 obf: bootstrap.nq._hlx
    method_2818(arg0: number): void;

    // 822 obf: bootstrap.nq._hly
    method_2819(): class_131 | undefined;

    // 822 obf: bootstrap.nq._hma
    opKeyEnabled(): boolean;

    // 822 obf: bootstrap.nq._hmc
    method_2820(): ServerKeyProperties | undefined;

    // 822 obf: bootstrap.nq._hme
    method_2821(arg0: ServerKeyProperties | undefined): void;

    // 822 obf: bootstrap.nq._hmf
    method_2822(): string;

    // 822 obf: bootstrap.nq._hmg
    method_2823(arg0: string): void;

    // 822 obf: bootstrap.nq._hmi
    method_2824(arg0: number): string | null;

    // 822 obf: bootstrap.nq._hmj
    method_2825(arg0: number, arg1: string): void;

    // 822 obf: bootstrap.nq._hmk
    method_2826(): void;

    // 822 obf: bootstrap.nq._hml
    method_2827(): string | null;

    // 822 obf: bootstrap.nq._hmn
    method_2828(arg0: string): void;

    // 822 obf: bootstrap.nq._hmp
    method_2829(arg0: number): number;

    // 822 obf: bootstrap.nq._hmq
    method_2830(arg0: number, arg1: number): void;

    // 822 obf: bootstrap.nq._hms
    method_2831(): number;

    // 822 obf: bootstrap.nq._hmt
    method_2832(arg0: number): void;

    // 822 obf: bootstrap.nq._hmv
    method_2833(): unknown;

    // 822 obf: bootstrap.nq._hmw
    method_2834(arg0: unknown): void;

    // 822 obf: bootstrap.nq._hmx
    method_2835(): number;

    // 822 obf: bootstrap.nq._hmy
    method_2836(arg0: number): void;

    // 822 obf: bootstrap.nq._hmz
    method_2837(): number;

    // 822 obf: bootstrap.nq._hna
    method_2838(arg0: number): void;

    // 822 obf: bootstrap.nq._hnc
    method_2839(): number;

    // 822 obf: bootstrap.nq._hne
    method_2840(arg0: number): void;

    // 822 obf: bootstrap.nq._hng
    method_2841(): string;

    // 822 obf: bootstrap.nq._hni
    method_2842(arg0: string): void;

    // 822 obf: bootstrap.nq._hnj
    method_2843(): boolean;

    // 822 obf: bootstrap.nq._hnk
    method_2844(): HookProperties | undefined;

    // 822 obf: bootstrap.nq._hnm
    method_2845(arg0: HookProperties | undefined): void;

    // 822 obf: bootstrap.nq._hno
    method_2846(): unknown;

    // 822 obf: bootstrap.nq._hnp
    method_2847(): unknown;

    // 822 obf: bootstrap.nq._hnq
    method_2848(arg0: unknown, arg1: unknown): void;

    // 822 obf: bootstrap.nq._hnr
    method_2849(arg0: Packet, arg1: number, arg2: (arg0: number) => void, arg3?: number): void;

    // 822 obf: bootstrap.nq._hnt
    method_2850(
        arg0: {
            // 822 obf: bootstrap._jao
            g1: () => number;

            // 822 obf: bootstrap._jax
            g4s: () => number;

            // 822 obf: bootstrap._jbw
            method_841: () => number;
        },
        arg1: (arg0: number) => void,
        arg2: boolean,
        arg3: boolean
    ): { field_3181: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null;

    // 822 obf: bootstrap.nq._hnw
    method_2851(arg0: {
        // 822 obf: bootstrap._jao
        g1: () => number;

        // 822 obf: bootstrap._jax
        g4s: () => number;
    }): Int32Array | null;

    // 822 obf: bootstrap.nq.getParam
    getParam(arg0: number, arg1: string | number): string | number;

    // 822 obf: bootstrap.nq._hny
    method_2852(arg0: number, arg1: number): void;

    // 822 obf: bootstrap.nq._hnz
    method_2853(arg0: number): void;

    // 822 obf: bootstrap.nq._hob
    method_2854(): void;

    // 822 obf: bootstrap.nq._hod
    method_2855(arg0?: unknown): void;

    // 822 obf: bootstrap.nq._hof
    method_2856(): string;

    // 822 obf: bootstrap.nq._hoh
    method_2857(): number;

    // 822 obf: bootstrap.nq._hoj
    method_2858(): void;

    // 822 obf: bootstrap.nq._hok
    method_2859(): number;

    // 822 obf: bootstrap.nq._hol
    method_2860(): number;

    // 822 obf: bootstrap.nq._hon
    method_1218(
        arg0: {
            // 822 obf: bootstrap._bi
            field_236: { method_1218: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown };
        },
        arg1: number,
        arg2: number
    ): unknown;

    // 822 obf: bootstrap.nq._eaz
    method_20(arg0?: unknown, arg1?: unknown, arg2?: unknown, arg3?: unknown): void;

    // 822 obf: bootstrap.nq._bv
    method_21(): boolean;

    // 822 obf: bootstrap.nq._hop
    method_22(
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

    // 822 obf: bootstrap.nq._jk
    method_150(): void;
    // 822 obf: bootstrap.nq._hg
    myList: unknown;
    // 822 obf: bootstrap.nq._hgn
    field_3182: number;
    // 822 obf: bootstrap.nq._hgo
    field_3183: number;
    // 822 obf: bootstrap.nq.type
    type: unknown;
    // 822 obf: bootstrap.nq._gfq
    field_1292: unknown;
    // 822 obf: bootstrap.nq._hgp
    layerID: number;
    // 822 obf: bootstrap.nq._hgr
    field_3184: number;
    // 822 obf: bootstrap.nq._hgz
    field_3185: number;
    // 822 obf: bootstrap.nq.params
    params: Record<number, string | number | undefined> | null;
    // 822 obf: bootstrap.nq._hhb
    field_3186: number;
    // 822 obf: bootstrap.nq._hhd
    field_3187: number;
    // 822 obf: bootstrap.nq._hhe
    field_3188: number;
    // 822 obf: bootstrap.nq._hhg
    modeWidth: number;
    // 822 obf: bootstrap.nq._hhh
    modeHeight: number;
    // 822 obf: bootstrap.nq._hhi
    field_3189: number;
    // 822 obf: bootstrap.nq._hhj
    field_3190: number;
    // 822 obf: bootstrap.nq._hhl
    field_3191: number;
    // 822 obf: bootstrap.nq._hhm
    field_3192: number;
    // 822 obf: bootstrap.nq._hho
    field_3193: number;
    // 822 obf: bootstrap.nq._hhp
    field_3194: number;
    // 822 obf: bootstrap.nq._hhr
    field_3195: number;
    // 822 obf: bootstrap.nq._hhs
    field_3196: number;
    // 822 obf: bootstrap.nq._hhu
    currentWidth: number;
    // 822 obf: bootstrap.nq._hhv
    currentHeight: number;
    // 822 obf: bootstrap.nq._dwl
    hidden: boolean;
    // 822 obf: bootstrap.nq._hhw
    field_3197: number;
    // 822 obf: bootstrap.nq._hhy
    field_3198: number;
    // 822 obf: bootstrap.nq._hia
    field_3199: number;
    // 822 obf: bootstrap.nq._hic
    clickthrough: boolean;
    // 822 obf: bootstrap.nq._hie
    field_3200: number;
    // 822 obf: bootstrap.nq.alpha
    alpha: number;
    // 822 obf: bootstrap.nq._hig
    field_3201: class_131 | undefined;
    // 822 obf: bootstrap.nq._hii
    field_3202: ServerKeyProperties | undefined;
    // 822 obf: bootstrap.nq._hik
    field_3203: string;
    // 822 obf: bootstrap.nq._him
    field_2792: string[] | null;
    // 822 obf: bootstrap.nq._hin
    field_3204: string | null;
    // 822 obf: bootstrap.nq._hio
    field_3205: Int32Array | null;
    // 822 obf: bootstrap.nq._hip
    field_3206: number;
    // 822 obf: bootstrap.nq._hir
    field_3207: unknown;
    // 822 obf: bootstrap.nq._his
    field_3208: number;
    // 822 obf: bootstrap.nq._hit
    field_3209: number;
    // 822 obf: bootstrap.nq._hiu
    field_3210: number;
    // 822 obf: bootstrap.nq._hiw
    field_3211: boolean;
    // 822 obf: bootstrap.nq._hiy
    field_3212: string;
    // 822 obf: bootstrap.nq._hja
    hooks: HookProperties | undefined;
    // 822 obf: bootstrap.nq._hjc
    field_3213: unknown;
    // 822 obf: bootstrap.nq._hje
    field_3214: unknown;
    // 822 obf: bootstrap.nq._hns
    field_3215: number;
}

// 822 obf: bootstrap.nq

// Candidate method: _hnt = decodeHook
// Candidate method: _hnw = decodeHookTransmitList
// Candidate method: _hon = isClipped

// 822 obf: bootstrap.nq.b
let field_5913 = false;
// 822 obf: bootstrap.nq.a
const field_5914 = new class_131({
    // 822 obf: bootstrap.nq._fep
    field_3116: 0,
    // 822 obf: bootstrap.nq._fer
    field_3117: 0
});

// 822 obf: bootstrap.nq.<init>
// 822 obf: bootstrap.nq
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
    this.method_2787();
    this.myList = arg0;
    if (arg1 !== undefined && arg2 !== undefined && arg6 !== undefined && arg5 !== undefined && arg7 !== undefined) {
        this.field_3182 = arg1;
        this.field_3183 = arg2;
        this.type = arg5;
        this.field_1292 = arg8;
        this.method_2849(arg7, arg6, arg9, arg10);
    } else if (arg1 !== undefined && arg2 !== undefined && arg3 !== undefined && arg4 !== undefined && arg5 !== undefined) {
        this.field_3182 = arg1;
        this.field_3183 = arg2;
        this.layerID = arg3;
        this.field_3184 = arg4;
        this.type = arg5;
    } else {
        throw new Error('978 ');
    }
} as {
    // 822 obf: bootstrap.nq.<init>
    new (
        arg0: unknown,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: unknown,
        arg6: number,
        arg7: {
            // 822 obf: bootstrap._jar
            method_116: () => number;

            // 822 obf: bootstrap._jas
            method_572: () => number;

            // 822 obf: bootstrap._jap
            method_131: () => unknown;

            // 822 obf: bootstrap._jao
            g1: () => number;

            // 822 obf: bootstrap.g3
            g3: () => number;

            // 822 obf: bootstrap._jbw
            method_841: (arg0?: boolean) => string | number;

            // 822 obf: bootstrap._jax
            g4s: () => number;
        },
        arg8: unknown,
        arg9: (arg0: number) => void,
        arg10: number
    ): Component;

    // 822 obf: bootstrap.nq.<init>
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
            // 822 obf: bootstrap._jar
            method_116: () => number;

            // 822 obf: bootstrap._jas
            method_572: () => number;

            // 822 obf: bootstrap._jap
            method_131: () => unknown;

            // 822 obf: bootstrap._jao
            g1: () => number;

            // 822 obf: bootstrap.g3
            g3: () => number;

            // 822 obf: bootstrap._jbw
            method_841: (arg0?: boolean) => string | number;

            // 822 obf: bootstrap._jax
            g4s: () => number;
        },
        arg8: unknown,
        arg9: (arg0: number) => void,
        arg10: number
    ): void;
    // 822 obf: bootstrap.nq.prototype
    prototype: Pick<
        Component,
        | 'method_2784'
        | 'method_2785'
        | 'method_2786'
        | 'method_2787'
        | 'getInterfaceID'
        | 'getParentLayerID'
        | 'method_1738'
        | 'getStaticID'
        | 'getLayerID'
        | 'method_2788'
        | 'method_2412'
        | 'method_24'
        | 'method_2789'
        | 'method_214'
        | 'method_2790'
        | 'method_2791'
        | 'method_2792'
        | 'method_2793'
        | 'method_2794'
        | 'method_2795'
        | 'method_2796'
        | 'method_2797'
        | 'method_2798'
        | 'getDataX'
        | 'method_2799'
        | 'getDataY'
        | 'method_2800'
        | 'getDataWidth'
        | 'method_2801'
        | 'getDataHeight'
        | 'method_2802'
        | 'method_2803'
        | 'method_2804'
        | 'method_2805'
        | 'method_2806'
        | 'getCurrentX'
        | 'setCurrentX'
        | 'getCurrentY'
        | 'setCurrentY'
        | 'getCurrentWidth'
        | 'setCurrentWidth'
        | 'getCurrentHeight'
        | 'setCurrentHeight'
        | 'method_1966'
        | 'method_2807'
        | 'method_2808'
        | 'method_2809'
        | 'method_2810'
        | 'method_2811'
        | 'method_2812'
        | 'method_2813'
        | 'method_2814'
        | 'method_2815'
        | 'method_519'
        | 'getRGBA'
        | 'method_2816'
        | 'method_2817'
        | 'method_2818'
        | 'method_2819'
        | 'opKeyEnabled'
        | 'method_2820'
        | 'method_2821'
        | 'method_2822'
        | 'method_2823'
        | 'method_2824'
        | 'method_2825'
        | 'method_2826'
        | 'method_2827'
        | 'method_2828'
        | 'method_2829'
        | 'method_2830'
        | 'method_2831'
        | 'method_2832'
        | 'method_2833'
        | 'method_2834'
        | 'method_2835'
        | 'method_2836'
        | 'method_2837'
        | 'method_2838'
        | 'method_2839'
        | 'method_2840'
        | 'method_2841'
        | 'method_2842'
        | 'method_2843'
        | 'method_2844'
        | 'method_2845'
        | 'method_2846'
        | 'method_2847'
        | 'method_2848'
        | 'method_2849'
        | 'method_2850'
        | 'method_2851'
        | 'getParam'
        | 'method_2852'
        | 'method_2853'
        | 'method_2854'
        | 'method_2855'
        | 'method_2856'
        | 'method_2857'
        | 'method_2858'
        | 'method_2859'
        | 'method_2860'
        | 'method_1218'
        | 'method_20'
        | 'method_21'
        | 'method_22'
        | 'method_150'
    >;
};
// 822 obf: bootstrap.nq
class ComponentMethods {
    // 822 obf: bootstrap.nq._hgs
    method_2784(this: Component, arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number): void {
        this.myList = arg0;
        this.field_3182 = arg1;
        this.field_3183 = arg2;
        this.layerID = arg3;
        this.field_3184 = arg4;
    }

    // 822 obf: bootstrap.nq._hgu
    method_2785(this: Component): void {
        this.myList = undefined;
        this.field_3182 = -1;
        this.field_3183 = -1;
        this.layerID = -1;
        this.field_3184 = -1;
        this.method_2787();
    }

    // 822 obf: bootstrap.nq._hgw
    method_2786(this: Component): unknown {
        return this.myList;
    }

    // 822 obf: bootstrap.nq._hgx
    method_2787(this: Component): void {
        this.myList = undefined;
        this.field_3182 = -1;
        this.field_3183 = -1;
        this.field_3184 = -1;
        this.layerID = -1;
        this.field_3185 = 0;
        this.params = null;
        this.field_1292 = null;
        this.field_3186 = 0;
        this.field_3187 = 0;
        this.field_3188 = 0;
        this.modeWidth = 0;
        this.modeHeight = 0;
        this.field_3189 = 0;
        this.field_3190 = 0;
        this.field_3191 = 0;
        this.field_3192 = 0;
        this.field_3193 = 1;
        this.field_3194 = 1;
        this.field_3195 = 0;
        this.field_3196 = 0;
        this.currentWidth = 0;
        this.currentHeight = 0;
        this.hidden = false;
        this.field_3197 = -1;
        this.field_3198 = -1;
        this.field_3199 = -1;
        this.clickthrough = false;
        this.field_3200 = 0;
        this.alpha = 255;
        this.field_3201 = undefined;
        this.field_3202 = undefined;
        this.field_3203 = '';
        this.field_2792 = null;
        this.field_3204 = null;
        this.field_3205 = null;
        this.field_3206 = -1;
        this.field_3207 = null;
        this.field_3208 = 0;
        this.field_3209 = 0;
        this.field_3210 = DragRenderBehaviour.field_3118;
        this.field_3211 = false;
        this.field_3212 = '';
        this.hooks = undefined;
        this.field_3213 = undefined;
        this.field_3214 = undefined;
    }

    // 822 obf: bootstrap.nq._hjg
    getInterfaceID(this: Component): number {
        return this.field_3182;
    }

    // 822 obf: bootstrap.nq._hji
    getParentLayerID(this: Component): number {
        return this.field_3183;
    }

    // 822 obf: bootstrap.nq._hjj
    method_1738(this: Component): number {
        return (this.field_3182 << 16) | this.field_3183;
    }

    // 822 obf: bootstrap.nq._hjl
    getStaticID(this: Component): number {
        return this.field_3184;
    }

    // 822 obf: bootstrap.nq._hjn
    getLayerID(this: Component): number {
        return this.layerID;
    }

    // 822 obf: bootstrap.nq._hjo
    method_2788(this: Component): number {
        return (this.field_3182 << 16) | this.layerID;
    }

    // 822 obf: bootstrap.nq._ggo
    method_2412(this: Component): number {
        return this.method_1738() + (this.field_3184 + 1) * Math.pow(2, 32);
    }

    // 822 obf: bootstrap.nq._xr
    method_24(this: Component): unknown {
        return this.type;
    }

    // 822 obf: bootstrap.nq._hjp
    method_2789(this: Component): number {
        return this.field_3185;
    }

    // 822 obf: bootstrap.nq._nc
    method_214(this: Component): unknown {
        return this.field_1292;
    }

    // 822 obf: bootstrap.nq._hjq
    method_2790(this: Component): number {
        return this.field_3186;
    }

    // 822 obf: bootstrap.nq._hjs
    method_2791(this: Component): number {
        return this.field_3187;
    }

    // 822 obf: bootstrap.nq._hju
    method_2792(this: Component, arg0: number): void {
        this.field_3187 = arg0;
    }

    // 822 obf: bootstrap.nq._hjv
    method_2793(this: Component): number {
        return this.field_3188;
    }

    // 822 obf: bootstrap.nq._hjw
    method_2794(this: Component, arg0: number): void {
        this.field_3188 = arg0;
    }

    // 822 obf: bootstrap.nq._hjy
    method_2795(this: Component): number {
        return this.modeWidth;
    }

    // 822 obf: bootstrap.nq._hka
    method_2796(this: Component, arg0: number): void {
        this.modeWidth = arg0;
    }

    // 822 obf: bootstrap.nq._hkb
    method_2797(this: Component): number {
        return this.modeHeight;
    }

    // 822 obf: bootstrap.nq._hkc
    method_2798(this: Component, arg0: number): void {
        this.modeHeight = arg0;
    }

    // 822 obf: bootstrap.nq._hkd
    getDataX(this: Component): number {
        return this.field_3189;
    }

    // 822 obf: bootstrap.nq._hke
    method_2799(this: Component, arg0: number): void {
        this.field_3189 = arg0;
    }

    // 822 obf: bootstrap.nq._hkf
    getDataY(this: Component): number {
        return this.field_3190;
    }

    // 822 obf: bootstrap.nq._hkg
    method_2800(this: Component, arg0: number): void {
        this.field_3190 = arg0;
    }

    // 822 obf: bootstrap.nq._hki
    getDataWidth(this: Component): number {
        return this.field_3191;
    }

    // 822 obf: bootstrap.nq._hkj
    method_2801(this: Component, arg0: number): void {
        this.field_3191 = arg0;
    }

    // 822 obf: bootstrap.nq._hkk
    getDataHeight(this: Component): number {
        return this.field_3192;
    }

    // 822 obf: bootstrap.nq._hkl
    method_2802(this: Component, arg0: number): void {
        this.field_3192 = arg0;
    }

    // 822 obf: bootstrap.nq._hkm
    method_2803(this: Component): number {
        return this.field_3193;
    }

    // 822 obf: bootstrap.nq._hkn
    method_2804(this: Component, arg0: number): void {
        this.field_3193 = arg0;
    }

    // 822 obf: bootstrap.nq._hkp
    method_2805(this: Component): number {
        return this.field_3194;
    }

    // 822 obf: bootstrap.nq._hkq
    method_2806(this: Component, arg0: number): void {
        this.field_3194 = arg0;
    }

    // 822 obf: bootstrap.nq._hks
    getCurrentX(this: Component): number {
        return this.field_3195;
    }

    // 822 obf: bootstrap.nq._hku
    setCurrentX(this: Component, arg0: number): void {
        this.field_3195 = Math.floor(arg0);
    }

    // 822 obf: bootstrap.nq._hkv
    getCurrentY(this: Component): number {
        return this.field_3196;
    }

    // 822 obf: bootstrap.nq._hkx
    setCurrentY(this: Component, arg0: number): void {
        this.field_3196 = Math.floor(arg0);
    }

    // 822 obf: bootstrap.nq._hkz
    getCurrentWidth(this: Component): number {
        return this.currentWidth;
    }

    // 822 obf: bootstrap.nq._hla
    setCurrentWidth(this: Component, arg0: number): void {
        this.currentWidth = Math.floor(arg0);
    }

    // 822 obf: bootstrap.nq._hlc
    getCurrentHeight(this: Component): number {
        return this.currentHeight;
    }

    // 822 obf: bootstrap.nq._hld
    setCurrentHeight(this: Component, arg0: number): void {
        this.currentHeight = Math.floor(arg0);
    }

    // 822 obf: bootstrap.nq._bzs
    method_1966(this: Component): boolean {
        return this.hidden;
    }

    // 822 obf: bootstrap.nq._hle
    method_2807(this: Component, arg0: boolean): void {
        this.hidden = arg0;
    }

    // 822 obf: bootstrap.nq._hlg
    method_2808(this: Component): number {
        return this.field_3197;
    }

    // 822 obf: bootstrap.nq._hli
    method_2809(this: Component, arg0: number): void {
        this.field_3197 = arg0;
    }

    // 822 obf: bootstrap.nq._hlj
    method_2810(this: Component): number {
        return this.field_3198;
    }

    // 822 obf: bootstrap.nq._hll
    method_2811(this: Component, arg0: number): void {
        this.field_3198 = arg0;
    }

    // 822 obf: bootstrap.nq._hln
    method_2812(this: Component): number {
        return this.field_3199;
    }

    // 822 obf: bootstrap.nq._hlo
    method_2813(this: Component, arg0: number): void {
        this.field_3199 = arg0;
    }

    // 822 obf: bootstrap.nq._hlq
    method_2814(this: Component): boolean {
        return this.clickthrough;
    }

    // 822 obf: bootstrap.nq._hls
    method_2815(this: Component, arg0: boolean): void {
        this.clickthrough = arg0;
    }

    // 822 obf: bootstrap.nq._ewj
    method_519(this: Component): number {
        return this.field_3200;
    }

    // 822 obf: bootstrap.nq._bcs
    getRGBA(this: Component): number {
        return (this.field_3200 << 8) | this.alpha;
    }

    // 822 obf: bootstrap.nq._hlu
    method_2816(this: Component, arg0: number): void {
        this.field_3200 = arg0;
    }

    // 822 obf: bootstrap.nq._hlv
    method_2817(this: Component): number {
        return this.alpha;
    }

    // 822 obf: bootstrap.nq._hlx
    method_2818(this: Component, arg0: number): void {
        this.alpha = arg0;
    }

    // 822 obf: bootstrap.nq._hly
    method_2819(this: Component): class_131 | undefined {
        return this.field_3201 ?? field_5914;
    }

    // 822 obf: bootstrap.nq._hma
    opKeyEnabled(this: Component): boolean {
        return this.field_3202 !== undefined;
    }

    // 822 obf: bootstrap.nq._hmc
    method_2820(this: Component): ServerKeyProperties | undefined {
        return this.field_3202;
    }

    // 822 obf: bootstrap.nq._hme
    method_2821(this: Component, arg0: ServerKeyProperties | undefined): void {
        this.field_3202 = arg0;
    }

    // 822 obf: bootstrap.nq._hmf
    method_2822(this: Component): string {
        return this.field_3203;
    }

    // 822 obf: bootstrap.nq._hmg
    method_2823(this: Component, arg0: string): void {
        this.field_3203 = arg0;
    }

    // 822 obf: bootstrap.nq._hmi
    method_2824(this: Component, arg0: number): string | null {
        if (this.field_2792 === null || arg0 > this.field_2792.length || this.field_2792[arg0] === undefined || this.field_2792[arg0].trim().length === 0) {
            return null;
        } else {
            return this.field_2792[arg0];
        }
    }

    // 822 obf: bootstrap.nq._hmj
    method_2825(this: Component, arg0: number, arg1: string): void {
        if (this.field_2792 === null || this.field_2792.length <= arg0) {
            const var1 = new Array<string>(arg0 + 1);
            if (this.field_2792 !== null) {
                for (let var2 = 0; var2 < this.field_2792.length; var2++) {
                    var1[var2] = this.field_2792[var2];
                }
            }
            this.field_2792 = var1;
        }
        this.field_2792[arg0] = arg1;
    }

    // 822 obf: bootstrap.nq._hmk
    method_2826(this: Component): void {
        this.field_2792 = null;
    }

    // 822 obf: bootstrap.nq._hml
    method_2827(this: Component): string | null {
        return this.field_3204;
    }

    // 822 obf: bootstrap.nq._hmn
    method_2828(this: Component, arg0: string): void {
        this.field_3204 = arg0;
    }

    // 822 obf: bootstrap.nq._hmp
    method_2829(this: Component, arg0: number): number {
        if (this.field_3205 === null || arg0 > this.field_3205.length || this.field_3205[arg0] === undefined) {
            return -1;
        } else {
            return this.field_3205[arg0];
        }
    }

    // 822 obf: bootstrap.nq._hmq
    method_2830(this: Component, arg0: number, arg1: number): void {
        if (this.field_3205 === null || this.field_3205.length <= arg0) {
            const var1 = new Int32Array(arg0 + 1);
            if (this.field_3205 !== null) {
                for (let var2 = 0; var2 < this.field_3205.length; var2++) {
                    var1[var2] = this.field_3205[var2];
                }
                for (let var3 = this.field_3205.length; var3 < arg0; ++var3) {
                    var1[var3] = -1;
                }
            }
            this.field_3205 = var1;
        }
        this.field_3205[arg0] = arg1;
    }

    // 822 obf: bootstrap.nq._hms
    method_2831(this: Component): number {
        return this.field_3206;
    }

    // 822 obf: bootstrap.nq._hmt
    method_2832(this: Component, arg0: number): void {
        this.field_3206 = arg0;
    }

    // 822 obf: bootstrap.nq._hmv
    method_2833(this: Component): unknown {
        return this.field_3207;
    }

    // 822 obf: bootstrap.nq._hmw
    method_2834(this: Component, arg0: unknown): void {
        this.field_3207 = arg0;
    }

    // 822 obf: bootstrap.nq._hmx
    method_2835(this: Component): number {
        return this.field_3208;
    }

    // 822 obf: bootstrap.nq._hmy
    method_2836(this: Component, arg0: number): void {
        this.field_3208 = arg0;
    }

    // 822 obf: bootstrap.nq._hmz
    method_2837(this: Component): number {
        return this.field_3209;
    }

    // 822 obf: bootstrap.nq._hna
    method_2838(this: Component, arg0: number): void {
        this.field_3209 = arg0;
    }

    // 822 obf: bootstrap.nq._hnc
    method_2839(this: Component): number {
        return this.field_3210;
    }

    // 822 obf: bootstrap.nq._hne
    method_2840(this: Component, arg0: number): void {
        this.field_3210 = arg0;
    }

    // 822 obf: bootstrap.nq._hng
    method_2841(this: Component): string {
        return this.field_3212;
    }

    // 822 obf: bootstrap.nq._hni
    method_2842(this: Component, arg0: string): void {
        this.field_3212 = arg0;
    }

    // 822 obf: bootstrap.nq._hnj
    method_2843(this: Component): boolean {
        return this.hooks !== undefined;
    }

    // 822 obf: bootstrap.nq._hnk
    method_2844(this: Component): HookProperties | undefined {
        return this.hooks;
    }

    // 822 obf: bootstrap.nq._hnm
    method_2845(this: Component, arg0: HookProperties | undefined): void {
        this.hooks = arg0;
    }

    // 822 obf: bootstrap.nq._hno
    method_2846(this: Component): unknown {
        return this.field_3213;
    }

    // 822 obf: bootstrap.nq._hnp
    method_2847(this: Component): unknown {
        return this.field_3214;
    }

    // 822 obf: bootstrap.nq._hnq
    method_2848(this: Component, arg0: unknown, arg1: unknown): void {
        this.field_3213 = arg0;
        this.field_3214 = arg1;
    }

    // 822 obf: bootstrap.nq._hnr
    method_2849(
        this: Component,
        arg0: {
            // 822 obf: bootstrap._jar
            method_116: () => number;

            // 822 obf: bootstrap._jas
            method_572: () => number;

            // 822 obf: bootstrap._jap
            method_131: () => number;

            // 822 obf: bootstrap._jao
            g1: () => number;

            // 822 obf: bootstrap.g3
            g3: () => number;

            // 822 obf: bootstrap._jbw
            method_841: (arg0?: boolean) => string | number;

            // 822 obf: bootstrap._jax
            g4s: () => number;
        },
        arg1: number,
        arg2: (arg0: number) => void,
        arg3?: number
    ): void {
        let var1: number;
        let var2: ReturnType<typeof arg0.method_841>;

        if (arg3 === undefined) {
            this.field_3185 = arg0.method_116();
        } else {
            this.field_3185 = arg3;
        }
        this.field_3189 = arg0.method_572();
        this.field_3190 = arg0.method_572();
        this.field_3191 = arg0.method_116();
        this.field_3192 = arg0.method_116();
        this.modeWidth = arg0.method_131();
        this.modeHeight = arg0.method_131();
        this.field_3187 = arg0.method_131();
        this.field_3188 = arg0.method_131();
        this.layerID = arg0.method_116();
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
                method_2861: (
                    arg0: {
                        // 822 obf: bootstrap._jar
                        method_116: () => number;

                        // 822 obf: bootstrap._jas
                        method_572: () => number;

                        // 822 obf: bootstrap._jap
                        method_131: () => unknown;

                        // 822 obf: bootstrap._jao
                        g1: () => number;

                        // 822 obf: bootstrap.g3
                        g3: () => number;

                        // 822 obf: bootstrap._jbw
                        method_841: (arg0?: boolean) => string | number;

                        // 822 obf: bootstrap._jax
                        g4s: () => number;
                    },
                    arg1: number,
                    arg2: number,
                    arg3: number
                ) => unknown;
            }
        ).method_2861(arg0, arg1, this.modeWidth, this.modeHeight);
        this.field_3200 = (var4 as { field_3200: number }).field_3200;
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
                const var14 = arg0.method_131();
                if (var14 !== 0) {
                    var7 = true;
                }
                const var15 = arg0.method_131();
                var11[var13] = var6;
                var9[var13] = [var14];
                var10[var13] = [var15];
                var6 = arg0.g1();
            }
            if (var7) {
                var8.setOpKeyEnabled(true);
                this.field_3202 = var8;
            }
        }
        this.field_3203 = arg0.method_841() as string;
        const var16 = arg0.g1();
        const var17 = var16 & 15;
        const var18 = var16 >> 4;
        if (var17 > 0) {
            this.field_2792 = new Array<string>(var17);
            for (let var19 = 0; var19 < var17; var19++) {
                this.field_2792[var19] = arg0.method_841() as string;
            }
        }
        if (var18 > 0) {
            const var20 = arg0.g1();
            this.field_3205 = new Int32Array(var20 + 1);
            for (let var21 = 0; var21 < this.field_3205.length; var21++) {
                this.field_3205[var21] = -1;
            }
            this.field_3205[var20] = arg0.method_116();
        }
        if (var18 > 1) {
            const var22 = arg0.g1();
            this.field_3205![var22] = arg0.method_116();
        }
        (this.field_3204 as string | number | null) = arg0.method_841();
        if (this.field_3204 === '') {
            this.field_3204 = null;
        }
        this.field_3208 = arg0.g1();
        this.field_3209 = arg0.g1();
        this.field_3210 = arg0.g1();
        this.field_3212 = arg0.method_841() as string;
        const var23 = -1;
        if (((var5 >> 11) & 127) !== 0) {
            this.field_3215 = arg0.method_116();
            if (this.field_3215 === 65535) {
                this.field_3215 = -1;
            }
            this.field_3198 = arg0.method_116();
            if (this.field_3198 === 65535) {
                this.field_3198 = -1;
            }
            this.field_3199 = arg0.method_116();
            if (this.field_3199 === 65535) {
                this.field_3199 = -1;
            }
        }
        if (arg1 >= 0) {
            this.field_3197 = arg0.method_116();
            if (this.field_3197 == 65535) {
                this.field_3197 = -1;
            }
        }
        if (var5 !== 0 || var23 !== -1) {
            this.field_3201 = new class_131({
                field_3116: var5,
                field_3117: var23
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
                var2 = arg0.method_841(true);
                this.params![var1] = var2;
            }
        }
        this.hooks = new HookProperties();
        field_5913 = false;
        this.hooks.method_2681(
            (
                this.method_2850 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_3181: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_2850
            )(arg0, arg2, false, false)
        );
        this.hooks.method_2691(
            (
                this.method_2850 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_3181: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_2850
            )(arg0, arg2, true, false)
        );
        this.hooks.method_2695(
            (
                this.method_2850 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_3181: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_2850
            )(arg0, arg2, true, false)
        );
        this.hooks.method_2703(
            (
                this.method_2850 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_3181: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_2850
            )(arg0, arg2, true, false)
        );
        this.hooks.method_2701(
            (
                this.method_2850 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_3181: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_2850
            )(arg0, arg2, true, false)
        );
        (
            this.hooks.method_2705 as ((
                arg0: { field_3181: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null
            ) => void) &
                typeof this.hooks.method_2705
        )(
            (
                this.method_2850 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_3181: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_2850
            )(arg0, arg2, false, true)
        );
        (
            this.hooks.method_2709 as ((
                arg0: { field_3181: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null
            ) => void) &
                typeof this.hooks.method_2709
        )(
            (
                this.method_2850 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_3181: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_2850
            )(arg0, arg2, false, true)
        );
        (
            this.hooks.method_2713 as ((
                arg0: { field_3181: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null
            ) => void) &
                typeof this.hooks.method_2713
        )(
            (
                this.method_2850 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_3181: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_2850
            )(arg0, arg2, false, true)
        );
        this.hooks.method_2728(
            (
                this.method_2850 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_3181: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_2850
            )(arg0, arg2, false, false)
        );
        this.hooks.method_2730(
            (
                this.method_2850 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_3181: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_2850
            )(arg0, arg2, false, false)
        );
        if (arg1 >= 0) {
            this.hooks.method_2732(
                (
                    this.method_2850 as ((
                        arg0_2: typeof arg0,
                        arg1: typeof arg2,
                        arg2_2: boolean,
                        arg3: boolean
                    ) => { field_3181: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                        typeof this.method_2850
                )(arg0, arg2, false, false)
            );
        }
        this.hooks.method_2693(
            (
                this.method_2850 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_3181: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_2850
            )(arg0, arg2, true, false)
        );
        this.hooks.method_2683(
            (
                this.method_2850 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_3181: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_2850
            )(arg0, arg2, true, false)
        );
        this.hooks.method_2685(
            (
                this.method_2850 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_3181: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_2850
            )(arg0, arg2, true, false)
        );
        this.hooks.method_2687(
            (
                this.method_2850 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_3181: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_2850
            )(arg0, arg2, true, false)
        );
        this.hooks.method_2689(
            (
                this.method_2850 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_3181: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_2850
            )(arg0, arg2, true, false)
        );
        this.hooks.method_2697(
            (
                this.method_2850 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_3181: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_2850
            )(arg0, arg2, true, false)
        );
        this.hooks.method_2699(
            (
                this.method_2850 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_3181: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_2850
            )(arg0, arg2, true, false)
        );
        this.hooks.method_2734(
            (
                this.method_2850 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_3181: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_2850
            )(arg0, arg2, true, false)
        );
        (
            this.hooks.method_2717 as ((
                arg0: { field_3181: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null
            ) => void) &
                typeof this.hooks.method_2717
        )(
            (
                this.method_2850 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_3181: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_2850
            )(arg0, arg2, false, true)
        );
        (
            this.hooks.method_2721 as ((
                arg0: { field_3181: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null
            ) => void) &
                typeof this.hooks.method_2721
        )(
            (
                this.method_2850 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_3181: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_2850
            )(arg0, arg2, false, true)
        );
        this.hooks.method_2707(this.method_2851(arg0));
        this.hooks.method_2711(this.method_2851(arg0));
        this.hooks.method_2715(this.method_2851(arg0));
        this.hooks.method_2719(this.method_2851(arg0));
        this.hooks.method_2723(this.method_2851(arg0));
        if (!field_5913) {
            this.hooks = undefined;
        }
    }

    // 822 obf: bootstrap.nq._hnt
    method_2850(
        this: Component,
        arg0: {
            // 822 obf: bootstrap._jao
            g1: () => number;

            // 822 obf: bootstrap._jax
            g4s: () => number;

            // 822 obf: bootstrap._jbw
            method_841: () => number;
        },
        arg1: (arg0: number) => void,
        arg2: boolean,
        arg3: boolean
    ): { field_3181: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null {
        let var1: number | undefined;

        const var2 = arg0.g1();
        if (var2 === 0) {
            return null;
        }

        const var3 = {
            field_3181: new Array<{ isInteger: boolean; isObject: boolean; value: number }>(var2 - 1)
        } as {
            // 822 obf: bootstrap.nq._hnu
            field_3181: { isInteger: boolean; isObject: boolean; value: number }[];
            // 822 obf: bootstrap.nq.scriptID
            scriptID: number;
        };

        for (let var4 = 0; var4 < var2; var4++) {
            const var5 = arg0.g1();

            if (var5 === 0) {
                var1 = arg0.g4s();
            } else if (var5 === 1) {
                var1 = arg0.method_841();
            }

            if (var4 === 0) {
                var3.scriptID = var1!;
                if (arg1 !== undefined) {
                    arg1(var3.scriptID);
                }
            } else {
                (var3.field_3181[var4 - 1] as
                    | { isInteger: boolean; isObject: boolean; value: number }
                    | { isInteger: boolean; isObject: boolean; value: number | undefined }) = {
                    isInteger: var5 === 0,
                    isObject: var5 === 1,
                    value: var1
                };
            }
        }
        this.hooks!.method_2677(arg2, arg3);
        field_5913 = true;
        return var3;
    }

    // 822 obf: bootstrap.nq._hnw
    method_2851(arg0: {
        // 822 obf: bootstrap._jao
        g1: () => number;

        // 822 obf: bootstrap._jax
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

    // 822 obf: bootstrap.nq.getParam
    getParam(this: Component, arg0: number, arg1: string | number): string | number {
        return this.params?.[arg0] ?? arg1;
    }

    // 822 obf: bootstrap.nq._hny
    method_2852(this: Component, arg0: number, arg1: number): void {
        if (this.params === null) {
            this.params = {};
        }
        this.params[arg0] = arg1;
    }

    // 822 obf: bootstrap.nq._hnz
    method_2853(this: Component, arg0: number): void {
        if (this.params !== null) {
            this.params[arg0] = undefined;
        }
    }

    // 822 obf: bootstrap.nq._hob
    method_2854(this: Component): void {
        this.hooks = undefined;
    }

    // 822 obf: bootstrap.nq._hod
    method_2855(arg0?: unknown): void {}

    // 822 obf: bootstrap.nq._hof
    method_2856(): string {
        return '';
    }

    // 822 obf: bootstrap.nq._hoh
    method_2857(): number {
        return -1;
    }

    // 822 obf: bootstrap.nq._hoj
    method_2858(): void {}

    // 822 obf: bootstrap.nq._hok
    method_2859(): number {
        return 0;
    }

    // 822 obf: bootstrap.nq._hol
    method_2860(): number {
        return 0;
    }

    // 822 obf: bootstrap.nq._hon
    method_1218(
        this: Component,
        arg0: {
            // 822 obf: bootstrap._bi
            field_236: { method_1218: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown };
        },
        arg1: number,
        arg2: number
    ): unknown {
        return arg0.field_236.method_1218(arg1, arg2, arg1 + this.getCurrentWidth(), arg2 + this.getCurrentHeight());
    }

    // 822 obf: bootstrap.nq._eaz
    method_20(arg0?: unknown, arg1?: unknown, arg2?: unknown, arg3?: unknown): void {}

    // 822 obf: bootstrap.nq._bv
    method_21(): boolean {
        return false;
    }

    // 822 obf: bootstrap.nq._hop
    method_22(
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

    // 822 obf: bootstrap.nq._jk
    method_150(): void {}
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(Component.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
