import type { Packet } from '../../../../bytepacking/Packet';
import { class_117 } from '../../../../unidentified/class_117';
import { DragRenderBehaviour } from './DragRenderBehaviour';
import { HookProperties } from './componentproperties/HookProperties';
import { ServerKeyProperties } from './componentproperties/ServerKeyProperties';

// 789 obf: bootstrap.bwd

// 789 obf: bootstrap.bwd
export interface Component {
    // 789 obf: bootstrap.bwd._hcy
    method_2560(arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number): void;

    // 789 obf: bootstrap.bwd._hda
    method_2561(): void;

    // 789 obf: bootstrap.bwd._hdc
    method_2562(): unknown;

    // 789 obf: bootstrap.bwd._hde
    method_2563(): void;

    // 789 obf: bootstrap.bwd._hfh
    getInterfaceID(): number;

    // 789 obf: bootstrap.bwd._hfj
    getParentLayerID(): number;

    // 789 obf: bootstrap.bwd._hfk
    method_1713(): number;

    // 789 obf: bootstrap.bwd._hfl
    getStaticID(): number;

    // 789 obf: bootstrap.bwd._hfn
    getLayerID(): number;

    // 789 obf: bootstrap.bwd._hfo
    method_2068(): number;

    // 789 obf: bootstrap.bwd._gdz
    method_2285(): number;

    // 789 obf: bootstrap.bwd._bfh
    method_1072(): unknown;

    // 789 obf: bootstrap.bwd._hfp
    method_2564(): number;

    // 789 obf: bootstrap.bwd._mz
    method_461(): unknown;

    // 789 obf: bootstrap.bwd._hfr
    method_2565(): number;

    // 789 obf: bootstrap.bwd._hft
    method_2566(): number;

    // 789 obf: bootstrap.bwd._hfv
    method_2127(arg0: number): void;

    // 789 obf: bootstrap.bwd._hfx
    method_2567(): number;

    // 789 obf: bootstrap.bwd._hfz
    method_2129(arg0: number): void;

    // 789 obf: bootstrap.bwd._hgb
    method_2568(): number;

    // 789 obf: bootstrap.bwd._hgc
    method_2569(arg0: number): void;

    // 789 obf: bootstrap.bwd._hge
    method_2570(): number;

    // 789 obf: bootstrap.bwd._hgf
    method_2571(arg0: number): void;

    // 789 obf: bootstrap.bwd._hgh
    getDataX(): number;

    // 789 obf: bootstrap.bwd._hgi
    method_2128(arg0: number): void;

    // 789 obf: bootstrap.bwd._hgk
    getDataY(): number;

    // 789 obf: bootstrap.bwd._hgl
    method_2130(arg0: number): void;

    // 789 obf: bootstrap.bwd._hgn
    getDataWidth(): number;

    // 789 obf: bootstrap.bwd._hgo
    method_2572(arg0: number): void;

    // 789 obf: bootstrap.bwd._hgp
    getDataHeight(): number;

    // 789 obf: bootstrap.bwd._hgr
    method_2573(arg0: number): void;

    // 789 obf: bootstrap.bwd._hgt
    method_2574(): number;

    // 789 obf: bootstrap.bwd._hgv
    method_2575(arg0: number): void;

    // 789 obf: bootstrap.bwd._hgw
    method_2576(): number;

    // 789 obf: bootstrap.bwd._hgy
    method_2577(arg0: number): void;

    // 789 obf: bootstrap.bwd._hgz
    getCurrentX(): number;

    // 789 obf: bootstrap.bwd._hhb
    setCurrentX(arg0: number): void;

    // 789 obf: bootstrap.bwd._hhc
    getCurrentY(): number;

    // 789 obf: bootstrap.bwd._hhe
    setCurrentY(arg0: number): void;

    // 789 obf: bootstrap.bwd._hhf
    getCurrentWidth(): number;

    // 789 obf: bootstrap.bwd._hhh
    setCurrentWidth(arg0: number): void;

    // 789 obf: bootstrap.bwd._hhi
    getCurrentHeight(): number;

    // 789 obf: bootstrap.bwd._hhj
    setCurrentHeight(arg0: number): void;

    // 789 obf: bootstrap.bwd._bzs
    method_2578(): boolean;

    // 789 obf: bootstrap.bwd._hhl
    method_2114(arg0: boolean): void;

    // 789 obf: bootstrap.bwd._hhn
    method_2579(): number;

    // 789 obf: bootstrap.bwd._hhp
    method_2580(arg0: number): void;

    // 789 obf: bootstrap.bwd._hhq
    method_2581(): number;

    // 789 obf: bootstrap.bwd._hhs
    method_2582(arg0: number): void;

    // 789 obf: bootstrap.bwd._hht
    method_2583(): number;

    // 789 obf: bootstrap.bwd._hhv
    method_2584(arg0: number): void;

    // 789 obf: bootstrap.bwd._hhw
    method_2585(): boolean;

    // 789 obf: bootstrap.bwd._hhy
    method_2586(arg0: boolean): void;

    // 789 obf: bootstrap.bwd._etq
    method_628(): number;

    // 789 obf: bootstrap.bwd._bbx
    getRGBA(): number;

    // 789 obf: bootstrap.bwd._hia
    method_2113(arg0: number): void;

    // 789 obf: bootstrap.bwd._hic
    method_2587(): number;

    // 789 obf: bootstrap.bwd._hie
    method_2588(arg0: number): void;

    // 789 obf: bootstrap.bwd._hif
    method_2589(): class_117 | undefined;

    // 789 obf: bootstrap.bwd._hih
    opKeyEnabled(): boolean;

    // 789 obf: bootstrap.bwd._hij
    method_2590(): ServerKeyProperties | undefined;

    // 789 obf: bootstrap.bwd._hil
    method_2591(arg0: ServerKeyProperties | undefined): void;

    // 789 obf: bootstrap.bwd._hin
    method_2592(): string;

    // 789 obf: bootstrap.bwd._hip
    method_2593(arg0: string): void;

    // 789 obf: bootstrap.bwd._hir
    method_2594(arg0: number): string | null;

    // 789 obf: bootstrap.bwd._his
    method_2595(arg0: number, arg1: string): void;

    // 789 obf: bootstrap.bwd._hiu
    method_2596(): void;

    // 789 obf: bootstrap.bwd._hiw
    method_2597(): string | null;

    // 789 obf: bootstrap.bwd._hiy
    method_2598(arg0: string): void;

    // 789 obf: bootstrap.bwd._hja
    method_2599(arg0: number): number;

    // 789 obf: bootstrap.bwd._hjb
    method_2600(arg0: number, arg1: number): void;

    // 789 obf: bootstrap.bwd._hjc
    method_2601(): number;

    // 789 obf: bootstrap.bwd._hjd
    method_2602(arg0: number): void;

    // 789 obf: bootstrap.bwd._hje
    method_2603(): unknown;

    // 789 obf: bootstrap.bwd._hjg
    method_2604(arg0: unknown): void;

    // 789 obf: bootstrap.bwd._hjh
    method_2605(): number;

    // 789 obf: bootstrap.bwd._hjj
    method_2606(arg0: number): void;

    // 789 obf: bootstrap.bwd._hjl
    method_2607(): number;

    // 789 obf: bootstrap.bwd._hjn
    method_2608(arg0: number): void;

    // 789 obf: bootstrap.bwd._hjp
    method_2609(): number;

    // 789 obf: bootstrap.bwd._hjq
    method_2610(arg0: number): void;

    // 789 obf: bootstrap.bwd._hjr
    method_2611(): string;

    // 789 obf: bootstrap.bwd._hjt
    method_2612(arg0: string): void;

    // 789 obf: bootstrap.bwd._hjv
    method_2613(): boolean;

    // 789 obf: bootstrap.bwd._hjx
    method_2614(): HookProperties | undefined;

    // 789 obf: bootstrap.bwd._hjz
    method_2615(arg0: HookProperties | undefined): void;

    // 789 obf: bootstrap.bwd._hkb
    method_2616(): unknown;

    // 789 obf: bootstrap.bwd._hkc
    method_2617(arg0: unknown): void;

    // 789 obf: bootstrap.bwd._hke
    method_2618(arg0: Packet, arg1: number, arg2: (arg0: number) => void, arg3?: number): void;

    // 789 obf: bootstrap.bwd._hkg
    method_2619(
        arg0: {
            // 789 obf: bootstrap._ivn
            g1: () => number;

            // 789 obf: bootstrap._ivv
            g4s: () => number;

            // 789 obf: bootstrap._iwq
            method_305: () => number;
        },
        arg1: (arg0: number) => void,
        arg2: boolean,
        arg3: boolean
    ): { field_3014: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null;

    // 789 obf: bootstrap.bwd._hkj
    method_2620(arg0: {
        // 789 obf: bootstrap._ivn
        g1: () => number;

        // 789 obf: bootstrap._ivv
        g4s: () => number;
    }): Int32Array | null;

    // 789 obf: bootstrap.bwd.getParam
    getParam(arg0: number, arg1: string | number): string | number;

    // 789 obf: bootstrap.bwd._hkk
    method_2621(arg0: number, arg1: number): void;

    // 789 obf: bootstrap.bwd._hkl
    method_2622(arg0: number): void;

    // 789 obf: bootstrap.bwd._hkm
    method_2623(): void;

    // 789 obf: bootstrap.bwd._hkn
    method_2112(arg0?: unknown): void;

    // 789 obf: bootstrap.bwd._hko
    method_2624(): string;

    // 789 obf: bootstrap.bwd._hkq
    method_2123(): number;

    // 789 obf: bootstrap.bwd._hkr
    method_2115(): void;

    // 789 obf: bootstrap.bwd._hkt
    method_2625(): number;

    // 789 obf: bootstrap.bwd._hku
    method_2134(): number;

    // 789 obf: bootstrap.bwd._hkv
    method_1203(
        arg0: {
            // 789 obf: bootstrap._bj
            field_259: { method_1203: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown };
        },
        arg1: number,
        arg2: number
    ): unknown;

    // 789 obf: bootstrap.bwd._dyp
    method_2626(arg0?: unknown, arg1?: unknown, arg2?: unknown, arg3?: unknown): void;

    // 789 obf: bootstrap.bwd._bw
    method_2627(): boolean;

    // 789 obf: bootstrap.bwd._hkx
    method_2628(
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

    // 789 obf: bootstrap.bwd._jc
    method_135(): void;
    // 789 obf: bootstrap.bwd._he
    field_1624: unknown;
    // 789 obf: bootstrap.bwd._hcs
    field_2226: number;
    // 789 obf: bootstrap.bwd._hct
    field_3015: number;
    // 789 obf: bootstrap.bwd.type
    type: unknown;
    // 789 obf: bootstrap.bwd._gcz
    field_1168: unknown;
    // 789 obf: bootstrap.bwd._hcu
    layerID: number;
    // 789 obf: bootstrap.bwd._hcw
    field_3016: number;
    // 789 obf: bootstrap.bwd._hdg
    field_3017: number;
    // 789 obf: bootstrap.bwd.params
    params: Record<number, string | number | undefined> | null;
    // 789 obf: bootstrap.bwd._hdi
    field_3018: number;
    // 789 obf: bootstrap.bwd._hdj
    field_3019: number;
    // 789 obf: bootstrap.bwd._hdl
    field_3020: number;
    // 789 obf: bootstrap.bwd._hdm
    modeWidth: number;
    // 789 obf: bootstrap.bwd._hdo
    modeHeight: number;
    // 789 obf: bootstrap.bwd._hdq
    field_3021: number;
    // 789 obf: bootstrap.bwd._hdt
    field_3022: number;
    // 789 obf: bootstrap.bwd._hdu
    field_3023: number;
    // 789 obf: bootstrap.bwd._hdv
    field_3024: number;
    // 789 obf: bootstrap.bwd._hdw
    field_3025: number;
    // 789 obf: bootstrap.bwd._hdx
    field_3026: number;
    // 789 obf: bootstrap.bwd._hdy
    field_3027: number;
    // 789 obf: bootstrap.bwd._hdz
    field_3028: number;
    // 789 obf: bootstrap.bwd._hea
    field_3029: number;
    // 789 obf: bootstrap.bwd._hec
    field_3030: number;
    // 789 obf: bootstrap.bwd._dus
    hidden: boolean;
    // 789 obf: bootstrap.bwd._hee
    field_3031: number;
    // 789 obf: bootstrap.bwd._heg
    field_3032: number;
    // 789 obf: bootstrap.bwd._heh
    field_3033: number;
    // 789 obf: bootstrap.bwd._hei
    clickthrough: boolean;
    // 789 obf: bootstrap.bwd._hej
    field_3034: number;
    // 789 obf: bootstrap.bwd.alpha
    alpha: number;
    // 789 obf: bootstrap.bwd._hel
    field_3035: class_117 | undefined;
    // 789 obf: bootstrap.bwd._hen
    field_3036: ServerKeyProperties | undefined;
    // 789 obf: bootstrap.bwd._heo
    field_3037: string;
    // 789 obf: bootstrap.bwd._hep
    field_3038: string[] | null;
    // 789 obf: bootstrap.bwd._heq
    field_3039: string | null;
    // 789 obf: bootstrap.bwd._hes
    field_3040: Int32Array | null;
    // 789 obf: bootstrap.bwd._het
    field_3041: number;
    // 789 obf: bootstrap.bwd._hev
    field_3042: unknown;
    // 789 obf: bootstrap.bwd._hew
    field_3043: number;
    // 789 obf: bootstrap.bwd._hex
    field_3044: number;
    // 789 obf: bootstrap.bwd._hey
    field_3045: number;
    // 789 obf: bootstrap.bwd._hfc
    field_3046: boolean;
    // 789 obf: bootstrap.bwd._hfe
    field_3047: string;
    // 789 obf: bootstrap.bwd._hff
    hooks: HookProperties | undefined;
    // 789 obf: bootstrap.bwd._hfg
    field_3048: unknown;
    // 789 obf: bootstrap.bwd._hkf
    field_3049: number;
}

// 789 obf: bootstrap.bwd

// Candidate method: _hkg = decodeHook
// Candidate method: _hkj = decodeHookTransmitList
// Candidate method: _hkv = isClipped

// 789 obf: bootstrap.bwd.b
let field_5813 = false;
// 789 obf: bootstrap.bwd.a
const field_5814 = new class_117({
    // 789 obf: bootstrap.bwd._fav
    field_3012: 0,
    // 789 obf: bootstrap.bwd._fax
    field_3013: 0
});

// 789 obf: bootstrap.bwd.<init>
// 789 obf: bootstrap.bwd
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
    this.method_2563();
    this.field_1624 = arg0;
    if (arg1 !== undefined && arg2 !== undefined && arg6 !== undefined && arg5 !== undefined && arg7 !== undefined) {
        this.field_2226 = arg1;
        this.field_3015 = arg2;
        this.type = arg5;
        this.field_1168 = arg8;
        this.method_2618(arg7, arg6, arg9, arg10);
    } else if (arg1 !== undefined && arg2 !== undefined && arg3 !== undefined && arg4 !== undefined && arg5 !== undefined) {
        this.field_2226 = arg1;
        this.field_3015 = arg2;
        this.layerID = arg3;
        this.field_3016 = arg4;
        this.type = arg5;
    } else {
        throw new Error('670 ');
    }
} as {
    // 789 obf: bootstrap.bwd.<init>
    new (
        arg0: unknown,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: unknown,
        arg6: number,
        arg7: {
            // 789 obf: bootstrap._ivq
            method_46: () => number;

            // 789 obf: bootstrap._ivr
            method_292: () => number;

            // 789 obf: bootstrap._ivp
            method_48: () => unknown;

            // 789 obf: bootstrap._ivn
            g1: () => number;

            // 789 obf: bootstrap.g3
            g3: () => number;

            // 789 obf: bootstrap._iwq
            method_305: (arg0?: boolean) => string | number;

            // 789 obf: bootstrap._ivv
            g4s: () => number;
        },
        arg8: unknown,
        arg9: (arg0: number) => void,
        arg10: number
    ): Component;

    // 789 obf: bootstrap.bwd.<init>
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
            // 789 obf: bootstrap._ivq
            method_46: () => number;

            // 789 obf: bootstrap._ivr
            method_292: () => number;

            // 789 obf: bootstrap._ivp
            method_48: () => unknown;

            // 789 obf: bootstrap._ivn
            g1: () => number;

            // 789 obf: bootstrap.g3
            g3: () => number;

            // 789 obf: bootstrap._iwq
            method_305: (arg0?: boolean) => string | number;

            // 789 obf: bootstrap._ivv
            g4s: () => number;
        },
        arg8: unknown,
        arg9: (arg0: number) => void,
        arg10: number
    ): void;
    // 789 obf: bootstrap.bwd.prototype
    prototype: Pick<
        Component,
        | 'method_2560'
        | 'method_2561'
        | 'method_2562'
        | 'method_2563'
        | 'getInterfaceID'
        | 'getParentLayerID'
        | 'method_1713'
        | 'getStaticID'
        | 'getLayerID'
        | 'method_2068'
        | 'method_2285'
        | 'method_1072'
        | 'method_2564'
        | 'method_461'
        | 'method_2565'
        | 'method_2566'
        | 'method_2127'
        | 'method_2567'
        | 'method_2129'
        | 'method_2568'
        | 'method_2569'
        | 'method_2570'
        | 'method_2571'
        | 'getDataX'
        | 'method_2128'
        | 'getDataY'
        | 'method_2130'
        | 'getDataWidth'
        | 'method_2572'
        | 'getDataHeight'
        | 'method_2573'
        | 'method_2574'
        | 'method_2575'
        | 'method_2576'
        | 'method_2577'
        | 'getCurrentX'
        | 'setCurrentX'
        | 'getCurrentY'
        | 'setCurrentY'
        | 'getCurrentWidth'
        | 'setCurrentWidth'
        | 'getCurrentHeight'
        | 'setCurrentHeight'
        | 'method_2578'
        | 'method_2114'
        | 'method_2579'
        | 'method_2580'
        | 'method_2581'
        | 'method_2582'
        | 'method_2583'
        | 'method_2584'
        | 'method_2585'
        | 'method_2586'
        | 'method_628'
        | 'getRGBA'
        | 'method_2113'
        | 'method_2587'
        | 'method_2588'
        | 'method_2589'
        | 'opKeyEnabled'
        | 'method_2590'
        | 'method_2591'
        | 'method_2592'
        | 'method_2593'
        | 'method_2594'
        | 'method_2595'
        | 'method_2596'
        | 'method_2597'
        | 'method_2598'
        | 'method_2599'
        | 'method_2600'
        | 'method_2601'
        | 'method_2602'
        | 'method_2603'
        | 'method_2604'
        | 'method_2605'
        | 'method_2606'
        | 'method_2607'
        | 'method_2608'
        | 'method_2609'
        | 'method_2610'
        | 'method_2611'
        | 'method_2612'
        | 'method_2613'
        | 'method_2614'
        | 'method_2615'
        | 'method_2616'
        | 'method_2617'
        | 'method_2618'
        | 'method_2619'
        | 'method_2620'
        | 'getParam'
        | 'method_2621'
        | 'method_2622'
        | 'method_2623'
        | 'method_2112'
        | 'method_2624'
        | 'method_2123'
        | 'method_2115'
        | 'method_2625'
        | 'method_2134'
        | 'method_1203'
        | 'method_2626'
        | 'method_2627'
        | 'method_2628'
        | 'method_135'
    >;
};
// 789 obf: bootstrap.bwd
class ComponentMethods {
    // 789 obf: bootstrap.bwd._hcy
    method_2560(this: Component, arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number): void {
        this.field_1624 = arg0;
        this.field_2226 = arg1;
        this.field_3015 = arg2;
        this.layerID = arg3;
        this.field_3016 = arg4;
    }

    // 789 obf: bootstrap.bwd._hda
    method_2561(this: Component): void {
        this.field_1624 = undefined;
        this.field_2226 = -1;
        this.field_3015 = -1;
        this.layerID = -1;
        this.field_3016 = -1;
        this.method_2563();
    }

    // 789 obf: bootstrap.bwd._hdc
    method_2562(this: Component): unknown {
        return this.field_1624;
    }

    // 789 obf: bootstrap.bwd._hde
    method_2563(this: Component): void {
        this.field_1624 = undefined;
        this.field_2226 = -1;
        this.field_3015 = -1;
        this.field_3016 = -1;
        this.layerID = -1;
        this.field_3017 = 0;
        this.params = null;
        this.field_1168 = null;
        this.field_3018 = 0;
        this.field_3019 = 0;
        this.field_3020 = 0;
        this.modeWidth = 0;
        this.modeHeight = 0;
        this.field_3021 = 0;
        this.field_3022 = 0;
        this.field_3023 = 0;
        this.field_3024 = 0;
        this.field_3025 = 1;
        this.field_3026 = 1;
        this.field_3027 = 0;
        this.field_3028 = 0;
        this.field_3029 = 0;
        this.field_3030 = 0;
        this.hidden = false;
        this.field_3031 = -1;
        this.field_3032 = -1;
        this.field_3033 = -1;
        this.clickthrough = false;
        this.field_3034 = 0;
        this.alpha = 255;
        this.field_3035 = undefined;
        this.field_3036 = undefined;
        this.field_3037 = '';
        this.field_3038 = null;
        this.field_3039 = null;
        this.field_3040 = null;
        this.field_3041 = -1;
        this.field_3042 = null;
        this.field_3043 = 0;
        this.field_3044 = 0;
        this.field_3045 = DragRenderBehaviour.field_3008;
        this.field_3046 = false;
        this.field_3047 = '';
        this.hooks = undefined;
        this.field_3048 = null;
    }

    // 789 obf: bootstrap.bwd._hfh
    getInterfaceID(this: Component): number {
        return this.field_2226;
    }

    // 789 obf: bootstrap.bwd._hfj
    getParentLayerID(this: Component): number {
        return this.field_3015;
    }

    // 789 obf: bootstrap.bwd._hfk
    method_1713(this: Component): number {
        return (this.field_2226 << 16) | this.field_3015;
    }

    // 789 obf: bootstrap.bwd._hfl
    getStaticID(this: Component): number {
        return this.field_3016;
    }

    // 789 obf: bootstrap.bwd._hfn
    getLayerID(this: Component): number {
        return this.layerID;
    }

    // 789 obf: bootstrap.bwd._hfo
    method_2068(this: Component): number {
        return (this.field_2226 << 16) | this.layerID;
    }

    // 789 obf: bootstrap.bwd._gdz
    method_2285(this: Component): number {
        return this.method_1713() + (this.field_3016 + 1) * Math.pow(2, 32);
    }

    // 789 obf: bootstrap.bwd._bfh
    method_1072(this: Component): unknown {
        return this.type;
    }

    // 789 obf: bootstrap.bwd._hfp
    method_2564(this: Component): number {
        return this.field_3017;
    }

    // 789 obf: bootstrap.bwd._mz
    method_461(this: Component): unknown {
        return this.field_1168;
    }

    // 789 obf: bootstrap.bwd._hfr
    method_2565(this: Component): number {
        return this.field_3018;
    }

    // 789 obf: bootstrap.bwd._hft
    method_2566(this: Component): number {
        return this.field_3019;
    }

    // 789 obf: bootstrap.bwd._hfv
    method_2127(this: Component, arg0: number): void {
        this.field_3019 = arg0;
    }

    // 789 obf: bootstrap.bwd._hfx
    method_2567(this: Component): number {
        return this.field_3020;
    }

    // 789 obf: bootstrap.bwd._hfz
    method_2129(this: Component, arg0: number): void {
        this.field_3020 = arg0;
    }

    // 789 obf: bootstrap.bwd._hgb
    method_2568(this: Component): number {
        return this.modeWidth;
    }

    // 789 obf: bootstrap.bwd._hgc
    method_2569(this: Component, arg0: number): void {
        this.modeWidth = arg0;
    }

    // 789 obf: bootstrap.bwd._hge
    method_2570(this: Component): number {
        return this.modeHeight;
    }

    // 789 obf: bootstrap.bwd._hgf
    method_2571(this: Component, arg0: number): void {
        this.modeHeight = arg0;
    }

    // 789 obf: bootstrap.bwd._hgh
    getDataX(this: Component): number {
        return this.field_3021;
    }

    // 789 obf: bootstrap.bwd._hgi
    method_2128(this: Component, arg0: number): void {
        this.field_3021 = arg0;
    }

    // 789 obf: bootstrap.bwd._hgk
    getDataY(this: Component): number {
        return this.field_3022;
    }

    // 789 obf: bootstrap.bwd._hgl
    method_2130(this: Component, arg0: number): void {
        this.field_3022 = arg0;
    }

    // 789 obf: bootstrap.bwd._hgn
    getDataWidth(this: Component): number {
        return this.field_3023;
    }

    // 789 obf: bootstrap.bwd._hgo
    method_2572(this: Component, arg0: number): void {
        this.field_3023 = arg0;
    }

    // 789 obf: bootstrap.bwd._hgp
    getDataHeight(this: Component): number {
        return this.field_3024;
    }

    // 789 obf: bootstrap.bwd._hgr
    method_2573(this: Component, arg0: number): void {
        this.field_3024 = arg0;
    }

    // 789 obf: bootstrap.bwd._hgt
    method_2574(this: Component): number {
        return this.field_3025;
    }

    // 789 obf: bootstrap.bwd._hgv
    method_2575(this: Component, arg0: number): void {
        this.field_3025 = arg0;
    }

    // 789 obf: bootstrap.bwd._hgw
    method_2576(this: Component): number {
        return this.field_3026;
    }

    // 789 obf: bootstrap.bwd._hgy
    method_2577(this: Component, arg0: number): void {
        this.field_3026 = arg0;
    }

    // 789 obf: bootstrap.bwd._hgz
    getCurrentX(this: Component): number {
        return this.field_3027;
    }

    // 789 obf: bootstrap.bwd._hhb
    setCurrentX(this: Component, arg0: number): void {
        this.field_3027 = Math.floor(arg0);
    }

    // 789 obf: bootstrap.bwd._hhc
    getCurrentY(this: Component): number {
        return this.field_3028;
    }

    // 789 obf: bootstrap.bwd._hhe
    setCurrentY(this: Component, arg0: number): void {
        this.field_3028 = Math.floor(arg0);
    }

    // 789 obf: bootstrap.bwd._hhf
    getCurrentWidth(this: Component): number {
        return this.field_3029;
    }

    // 789 obf: bootstrap.bwd._hhh
    setCurrentWidth(this: Component, arg0: number): void {
        this.field_3029 = Math.floor(arg0);
    }

    // 789 obf: bootstrap.bwd._hhi
    getCurrentHeight(this: Component): number {
        return this.field_3030;
    }

    // 789 obf: bootstrap.bwd._hhj
    setCurrentHeight(this: Component, arg0: number): void {
        this.field_3030 = Math.floor(arg0);
    }

    // 789 obf: bootstrap.bwd._bzs
    method_2578(this: Component): boolean {
        return this.hidden;
    }

    // 789 obf: bootstrap.bwd._hhl
    method_2114(this: Component, arg0: boolean): void {
        this.hidden = arg0;
    }

    // 789 obf: bootstrap.bwd._hhn
    method_2579(this: Component): number {
        return this.field_3031;
    }

    // 789 obf: bootstrap.bwd._hhp
    method_2580(this: Component, arg0: number): void {
        this.field_3031 = arg0;
    }

    // 789 obf: bootstrap.bwd._hhq
    method_2581(this: Component): number {
        return this.field_3032;
    }

    // 789 obf: bootstrap.bwd._hhs
    method_2582(this: Component, arg0: number): void {
        this.field_3032 = arg0;
    }

    // 789 obf: bootstrap.bwd._hht
    method_2583(this: Component): number {
        return this.field_3033;
    }

    // 789 obf: bootstrap.bwd._hhv
    method_2584(this: Component, arg0: number): void {
        this.field_3033 = arg0;
    }

    // 789 obf: bootstrap.bwd._hhw
    method_2585(this: Component): boolean {
        return this.clickthrough;
    }

    // 789 obf: bootstrap.bwd._hhy
    method_2586(this: Component, arg0: boolean): void {
        this.clickthrough = arg0;
    }

    // 789 obf: bootstrap.bwd._etq
    method_628(this: Component): number {
        return this.field_3034;
    }

    // 789 obf: bootstrap.bwd._bbx
    getRGBA(this: Component): number {
        return (this.field_3034 << 8) | this.alpha;
    }

    // 789 obf: bootstrap.bwd._hia
    method_2113(this: Component, arg0: number): void {
        this.field_3034 = arg0;
    }

    // 789 obf: bootstrap.bwd._hic
    method_2587(this: Component): number {
        return this.alpha;
    }

    // 789 obf: bootstrap.bwd._hie
    method_2588(this: Component, arg0: number): void {
        this.alpha = arg0;
    }

    // 789 obf: bootstrap.bwd._hif
    method_2589(this: Component): class_117 | undefined {
        return this.field_3035 ?? field_5814;
    }

    // 789 obf: bootstrap.bwd._hih
    opKeyEnabled(this: Component): boolean {
        return this.field_3036 !== undefined;
    }

    // 789 obf: bootstrap.bwd._hij
    method_2590(this: Component): ServerKeyProperties | undefined {
        return this.field_3036;
    }

    // 789 obf: bootstrap.bwd._hil
    method_2591(this: Component, arg0: ServerKeyProperties | undefined): void {
        this.field_3036 = arg0;
    }

    // 789 obf: bootstrap.bwd._hin
    method_2592(this: Component): string {
        return this.field_3037;
    }

    // 789 obf: bootstrap.bwd._hip
    method_2593(this: Component, arg0: string): void {
        this.field_3037 = arg0;
    }

    // 789 obf: bootstrap.bwd._hir
    method_2594(this: Component, arg0: number): string | null {
        if (this.field_3038 === null || arg0 > this.field_3038.length || this.field_3038[arg0] === undefined || this.field_3038[arg0].trim().length === 0) {
            return null;
        } else {
            return this.field_3038[arg0];
        }
    }

    // 789 obf: bootstrap.bwd._his
    method_2595(this: Component, arg0: number, arg1: string): void {
        if (this.field_3038 === null || this.field_3038.length <= arg0) {
            const var1 = new Array<string>(arg0 + 1);
            if (this.field_3038 !== null) {
                for (let var2 = 0; var2 < this.field_3038.length; var2++) {
                    var1[var2] = this.field_3038[var2];
                }
            }
            this.field_3038 = var1;
        }
        this.field_3038[arg0] = arg1;
    }

    // 789 obf: bootstrap.bwd._hiu
    method_2596(this: Component): void {
        this.field_3038 = null;
    }

    // 789 obf: bootstrap.bwd._hiw
    method_2597(this: Component): string | null {
        return this.field_3039;
    }

    // 789 obf: bootstrap.bwd._hiy
    method_2598(this: Component, arg0: string): void {
        this.field_3039 = arg0;
    }

    // 789 obf: bootstrap.bwd._hja
    method_2599(this: Component, arg0: number): number {
        if (this.field_3040 === null || arg0 > this.field_3040.length || this.field_3040[arg0] === undefined) {
            return -1;
        } else {
            return this.field_3040[arg0];
        }
    }

    // 789 obf: bootstrap.bwd._hjb
    method_2600(this: Component, arg0: number, arg1: number): void {
        if (this.field_3040 === null || this.field_3040.length <= arg0) {
            const var1 = new Int32Array(arg0 + 1);
            if (this.field_3040 !== null) {
                for (let var2 = 0; var2 < this.field_3040.length; var2++) {
                    var1[var2] = this.field_3040[var2];
                }
                for (let var3 = this.field_3040.length; var3 < arg0; ++var3) {
                    var1[var3] = -1;
                }
            }
            this.field_3040 = var1;
        }
        this.field_3040[arg0] = arg1;
    }

    // 789 obf: bootstrap.bwd._hjc
    method_2601(this: Component): number {
        return this.field_3041;
    }

    // 789 obf: bootstrap.bwd._hjd
    method_2602(this: Component, arg0: number): void {
        this.field_3041 = arg0;
    }

    // 789 obf: bootstrap.bwd._hje
    method_2603(this: Component): unknown {
        return this.field_3042;
    }

    // 789 obf: bootstrap.bwd._hjg
    method_2604(this: Component, arg0: unknown): void {
        this.field_3042 = arg0;
    }

    // 789 obf: bootstrap.bwd._hjh
    method_2605(this: Component): number {
        return this.field_3043;
    }

    // 789 obf: bootstrap.bwd._hjj
    method_2606(this: Component, arg0: number): void {
        this.field_3043 = arg0;
    }

    // 789 obf: bootstrap.bwd._hjl
    method_2607(this: Component): number {
        return this.field_3044;
    }

    // 789 obf: bootstrap.bwd._hjn
    method_2608(this: Component, arg0: number): void {
        this.field_3044 = arg0;
    }

    // 789 obf: bootstrap.bwd._hjp
    method_2609(this: Component): number {
        return this.field_3045;
    }

    // 789 obf: bootstrap.bwd._hjq
    method_2610(this: Component, arg0: number): void {
        this.field_3045 = arg0;
    }

    // 789 obf: bootstrap.bwd._hjr
    method_2611(this: Component): string {
        return this.field_3047;
    }

    // 789 obf: bootstrap.bwd._hjt
    method_2612(this: Component, arg0: string): void {
        this.field_3047 = arg0;
    }

    // 789 obf: bootstrap.bwd._hjv
    method_2613(this: Component): boolean {
        return this.hooks !== undefined;
    }

    // 789 obf: bootstrap.bwd._hjx
    method_2614(this: Component): HookProperties | undefined {
        return this.hooks;
    }

    // 789 obf: bootstrap.bwd._hjz
    method_2615(this: Component, arg0: HookProperties | undefined): void {
        this.hooks = arg0;
    }

    // 789 obf: bootstrap.bwd._hkb
    method_2616(this: Component): unknown {
        return this.field_3048;
    }

    // 789 obf: bootstrap.bwd._hkc
    method_2617(this: Component, arg0: unknown): void {
        this.field_3048 = arg0;
    }

    // 789 obf: bootstrap.bwd._hke
    method_2618(
        this: Component,
        arg0: {
            // 789 obf: bootstrap._ivq
            method_46: () => number;

            // 789 obf: bootstrap._ivr
            method_292: () => number;

            // 789 obf: bootstrap._ivp
            method_48: () => number;

            // 789 obf: bootstrap._ivn
            g1: () => number;

            // 789 obf: bootstrap.g3
            g3: () => number;

            // 789 obf: bootstrap._iwq
            method_305: (arg0?: boolean) => string | number;

            // 789 obf: bootstrap._ivv
            g4s: () => number;
        },
        arg1: number,
        arg2: (arg0: number) => void,
        arg3?: number
    ): void {
        let var1: number;
        let var2: ReturnType<typeof arg0.method_305>;

        if (arg3 === undefined) {
            this.field_3017 = arg0.method_46();
        } else {
            this.field_3017 = arg3;
        }
        this.field_3021 = arg0.method_292();
        this.field_3022 = arg0.method_292();
        this.field_3023 = arg0.method_46();
        this.field_3024 = arg0.method_46();
        this.modeWidth = arg0.method_48();
        this.modeHeight = arg0.method_48();
        this.field_3019 = arg0.method_48();
        this.field_3020 = arg0.method_48();
        this.layerID = arg0.method_46();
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
                method_2629: (
                    arg0: {
                        // 789 obf: bootstrap._ivq
                        method_46: () => number;

                        // 789 obf: bootstrap._ivr
                        method_292: () => number;

                        // 789 obf: bootstrap._ivp
                        method_48: () => unknown;

                        // 789 obf: bootstrap._ivn
                        g1: () => number;

                        // 789 obf: bootstrap.g3
                        g3: () => number;

                        // 789 obf: bootstrap._iwq
                        method_305: (arg0?: boolean) => string | number;

                        // 789 obf: bootstrap._ivv
                        g4s: () => number;
                    },
                    arg1: number,
                    arg2: number,
                    arg3: number
                ) => unknown;
            }
        ).method_2629(arg0, arg1, this.modeWidth, this.modeHeight);
        this.field_3034 = (var4 as { field_3034: number }).field_3034;
        this.alpha = (var4 as { alpha: number }).alpha;
        if ((var4 as { clickthrough: unknown }).clickthrough !== undefined) {
            this.clickthrough = (var4 as { clickthrough: boolean }).clickthrough;
        }
        const var5 = arg0.g3();
        let var6 = arg0.g1();
        if (var6 !== 0) {
            let var7 = false;
            const var8 = new ServerKeyProperties();
            const var9 = var8.method_2440();
            const var10 = var8.method_2442();
            const var11 = var8.method_2444();
            const var12 = var8.method_2448();
            while (var6 !== 0) {
                const var13 = (var6 >> 4) - 1;
                var6 = (var6 << 8) | arg0.g1();
                var6 &= 4095;
                if (var6 === 4095) {
                    var6 = -1;
                }
                const var14 = arg0.method_48();
                if (var14 !== 0) {
                    var7 = true;
                }
                const var15 = arg0.method_48();
                var11[var13] = var6;
                var9[var13] = [var14];
                var10[var13] = [var15];
                var6 = arg0.g1();
            }
            if (var7) {
                var8.setOpKeyEnabled(true);
                this.field_3036 = var8;
            }
        }
        this.field_3037 = arg0.method_305() as string;
        const var16 = arg0.g1();
        const var17 = var16 & 15;
        const var18 = var16 >> 4;
        if (var17 > 0) {
            this.field_3038 = new Array<string>(var17);
            for (let var19 = 0; var19 < var17; var19++) {
                this.field_3038[var19] = arg0.method_305() as string;
            }
        }
        if (var18 > 0) {
            const var20 = arg0.g1();
            this.field_3040 = new Int32Array(var20 + 1);
            for (let var21 = 0; var21 < this.field_3040.length; var21++) {
                this.field_3040[var21] = -1;
            }
            this.field_3040[var20] = arg0.method_46();
        }
        if (var18 > 1) {
            const var22 = arg0.g1();
            this.field_3040![var22] = arg0.method_46();
        }
        (this.field_3039 as string | number | null) = arg0.method_305();
        if (this.field_3039 === '') {
            this.field_3039 = null;
        }
        this.field_3043 = arg0.g1();
        this.field_3044 = arg0.g1();
        this.field_3045 = arg0.g1();
        this.field_3047 = arg0.method_305() as string;
        const var23 = -1;
        if (((var5 >> 11) & 127) !== 0) {
            this.field_3049 = arg0.method_46();
            if (this.field_3049 === 65535) {
                this.field_3049 = -1;
            }
            this.field_3032 = arg0.method_46();
            if (this.field_3032 === 65535) {
                this.field_3032 = -1;
            }
            this.field_3033 = arg0.method_46();
            if (this.field_3033 === 65535) {
                this.field_3033 = -1;
            }
        }
        if (arg1 >= 0) {
            this.field_3031 = arg0.method_46();
            if (this.field_3031 == 65535) {
                this.field_3031 = -1;
            }
        }
        if (var5 !== 0 || var23 !== -1) {
            this.field_3035 = new class_117({
                field_3012: var5,
                field_3013: var23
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
                var2 = arg0.method_305(true);
                this.params![var1] = var2;
            }
        }
        this.hooks = new HookProperties();
        field_5813 = false;
        this.hooks.method_2454(
            (
                this.method_2619 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_3014: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_2619
            )(arg0, arg2, false, false)
        );
        this.hooks.method_2464(
            (
                this.method_2619 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_3014: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_2619
            )(arg0, arg2, true, false)
        );
        this.hooks.method_2468(
            (
                this.method_2619 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_3014: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_2619
            )(arg0, arg2, true, false)
        );
        this.hooks.method_2476(
            (
                this.method_2619 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_3014: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_2619
            )(arg0, arg2, true, false)
        );
        this.hooks.method_2474(
            (
                this.method_2619 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_3014: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_2619
            )(arg0, arg2, true, false)
        );
        (
            this.hooks.method_2478 as ((
                arg0: { field_3014: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null
            ) => void) &
                typeof this.hooks.method_2478
        )(
            (
                this.method_2619 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_3014: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_2619
            )(arg0, arg2, false, true)
        );
        (
            this.hooks.method_2482 as ((
                arg0: { field_3014: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null
            ) => void) &
                typeof this.hooks.method_2482
        )(
            (
                this.method_2619 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_3014: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_2619
            )(arg0, arg2, false, true)
        );
        (
            this.hooks.method_2486 as ((
                arg0: { field_3014: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null
            ) => void) &
                typeof this.hooks.method_2486
        )(
            (
                this.method_2619 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_3014: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_2619
            )(arg0, arg2, false, true)
        );
        this.hooks.method_2501(
            (
                this.method_2619 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_3014: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_2619
            )(arg0, arg2, false, false)
        );
        this.hooks.method_2503(
            (
                this.method_2619 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_3014: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_2619
            )(arg0, arg2, false, false)
        );
        if (arg1 >= 0) {
            this.hooks.method_2505(
                (
                    this.method_2619 as ((
                        arg0_2: typeof arg0,
                        arg1: typeof arg2,
                        arg2_2: boolean,
                        arg3: boolean
                    ) => { field_3014: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                        typeof this.method_2619
                )(arg0, arg2, false, false)
            );
        }
        this.hooks.method_2466(
            (
                this.method_2619 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_3014: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_2619
            )(arg0, arg2, true, false)
        );
        this.hooks.method_2456(
            (
                this.method_2619 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_3014: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_2619
            )(arg0, arg2, true, false)
        );
        this.hooks.method_2458(
            (
                this.method_2619 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_3014: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_2619
            )(arg0, arg2, true, false)
        );
        this.hooks.method_2460(
            (
                this.method_2619 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_3014: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_2619
            )(arg0, arg2, true, false)
        );
        this.hooks.method_2462(
            (
                this.method_2619 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_3014: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_2619
            )(arg0, arg2, true, false)
        );
        this.hooks.method_2470(
            (
                this.method_2619 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_3014: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_2619
            )(arg0, arg2, true, false)
        );
        this.hooks.method_2472(
            (
                this.method_2619 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_3014: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_2619
            )(arg0, arg2, true, false)
        );
        this.hooks.method_2507(
            (
                this.method_2619 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_3014: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_2619
            )(arg0, arg2, true, false)
        );
        (
            this.hooks.method_2490 as ((
                arg0: { field_3014: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null
            ) => void) &
                typeof this.hooks.method_2490
        )(
            (
                this.method_2619 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_3014: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_2619
            )(arg0, arg2, false, true)
        );
        (
            this.hooks.method_2494 as ((
                arg0: { field_3014: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null
            ) => void) &
                typeof this.hooks.method_2494
        )(
            (
                this.method_2619 as ((
                    arg0_2: typeof arg0,
                    arg1: typeof arg2,
                    arg2_2: boolean,
                    arg3: boolean
                ) => { field_3014: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null) &
                    typeof this.method_2619
            )(arg0, arg2, false, true)
        );
        this.hooks.method_2480(this.method_2620(arg0));
        this.hooks.method_2484(this.method_2620(arg0));
        this.hooks.method_2488(this.method_2620(arg0));
        this.hooks.method_2492(this.method_2620(arg0));
        this.hooks.method_2496(this.method_2620(arg0));
        if (!field_5813) {
            this.hooks = undefined;
        }
    }

    // 789 obf: bootstrap.bwd._hkg
    method_2619(
        this: Component,
        arg0: {
            // 789 obf: bootstrap._ivn
            g1: () => number;

            // 789 obf: bootstrap._ivv
            g4s: () => number;

            // 789 obf: bootstrap._iwq
            method_305: () => number;
        },
        arg1: (arg0: number) => void,
        arg2: boolean,
        arg3: boolean
    ): { field_3014: { isInteger: boolean; isObject: boolean; value: number }[]; scriptID: number } | null {
        let var1: number | undefined;

        const var2 = arg0.g1();
        if (var2 === 0) {
            return null;
        }

        const var3 = {
            field_3014: new Array<{ isInteger: boolean; isObject: boolean; value: number }>(var2 - 1)
        } as {
            // 789 obf: bootstrap.bwd._hki
            field_3014: { isInteger: boolean; isObject: boolean; value: number }[];
            // 789 obf: bootstrap.bwd.scriptID
            scriptID: number;
        };

        for (let var4 = 0; var4 < var2; var4++) {
            const var5 = arg0.g1();

            if (var5 === 0) {
                var1 = arg0.g4s();
            } else if (var5 === 1) {
                var1 = arg0.method_305();
            }

            if (var4 === 0) {
                var3.scriptID = var1!;
                if (arg1 !== undefined) {
                    arg1(var3.scriptID);
                }
            } else {
                (var3.field_3014[var4 - 1] as
                    | { isInteger: boolean; isObject: boolean; value: number }
                    | { isInteger: boolean; isObject: boolean; value: number | undefined }) = {
                    isInteger: var5 === 0,
                    isObject: var5 === 1,
                    value: var1
                };
            }
        }
        this.hooks!.method_2450(arg2, arg3);
        field_5813 = true;
        return var3;
    }

    // 789 obf: bootstrap.bwd._hkj
    method_2620(arg0: {
        // 789 obf: bootstrap._ivn
        g1: () => number;

        // 789 obf: bootstrap._ivv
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

    // 789 obf: bootstrap.bwd.getParam
    getParam(this: Component, arg0: number, arg1: string | number): string | number {
        return this.params?.[arg0] ?? arg1;
    }

    // 789 obf: bootstrap.bwd._hkk
    method_2621(this: Component, arg0: number, arg1: number): void {
        if (this.params === null) {
            this.params = {};
        }
        this.params[arg0] = arg1;
    }

    // 789 obf: bootstrap.bwd._hkl
    method_2622(this: Component, arg0: number): void {
        if (this.params !== null) {
            this.params[arg0] = undefined;
        }
    }

    // 789 obf: bootstrap.bwd._hkm
    method_2623(this: Component): void {
        this.hooks = undefined;
    }

    // 789 obf: bootstrap.bwd._hkn
    method_2112(arg0?: unknown): void {}

    // 789 obf: bootstrap.bwd._hko
    method_2624(): string {
        return '';
    }

    // 789 obf: bootstrap.bwd._hkq
    method_2123(): number {
        return -1;
    }

    // 789 obf: bootstrap.bwd._hkr
    method_2115(): void {}

    // 789 obf: bootstrap.bwd._hkt
    method_2625(): number {
        return 0;
    }

    // 789 obf: bootstrap.bwd._hku
    method_2134(): number {
        return 0;
    }

    // 789 obf: bootstrap.bwd._hkv
    method_1203(
        this: Component,
        arg0: {
            // 789 obf: bootstrap._bj
            field_259: { method_1203: (arg0: number, arg1: number, arg2: number, arg3: number) => unknown };
        },
        arg1: number,
        arg2: number
    ): unknown {
        return arg0.field_259.method_1203(arg1, arg2, arg1 + this.getCurrentWidth(), arg2 + this.getCurrentHeight());
    }

    // 789 obf: bootstrap.bwd._dyp
    method_2626(arg0?: unknown, arg1?: unknown, arg2?: unknown, arg3?: unknown): void {}

    // 789 obf: bootstrap.bwd._bw
    method_2627(): boolean {
        return false;
    }

    // 789 obf: bootstrap.bwd._hkx
    method_2628(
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

    // 789 obf: bootstrap.bwd._jc
    method_135(): void {}
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(Component.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
