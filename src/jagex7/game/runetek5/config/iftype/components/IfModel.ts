import { BrowserRuntime } from '../../../../../core/platform/BrowserRuntime';
import type { InventoryManager } from '../../../inventories/InventoryManager';

import type { RT7Core } from '../../../../../graphics/runetek7/RT7Core';
import type { Packet } from '../../../../../bytepacking/Packet';
import type { PlayerEntity } from '../../../../../client/scene/entities/PlayerEntity';
import { Js5FetchPriority } from '../../../../../constants/Js5FetchPriority';
import { Priority } from '../../../../../constants/Priority';
import { Model } from '../../../../../graphics/runetek5/model/Model';
import { ModelRT7 } from '../../../../../graphics/runetek7/model/ModelRT7';
import { ParticleSystem } from '../../../../../graphics/runetek7/particles/ParticleSystem';
import { AnimationBlender } from '../../../animation/AnimationBlender';
import { AnimationWrapper } from '../../../animation/AnimationWrapper';
import { AssetPriority } from '../../../assetbuilder/AssetPriority';
import { Js5Archive } from '../../Js5Archive';
import { Js5ConfigGroup_ } from '../../Js5ConfigGroup';
import { Component } from '../Component';
import { ComponentModelType } from '../ComponentModelType';

// 822 obf: bootstrap.ht
export interface IfModel extends Component {
    // 822 obf: bootstrap.ht._jxk
    method_2862(arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number): void;

    // 822 obf: bootstrap.ht._jxl
    method_2863(): void;

    // 822 obf: bootstrap.ht._jys
    method_2864(): void;

    // 822 obf: bootstrap.ht._jyu
    method_2861(arg0: Packet, arg1: unknown, arg2: number, arg3: number): { field_3200: number; alpha: number };

    // 822 obf: bootstrap.ht._vhv
    method_2865(arg0: number): void;

    // 822 obf: bootstrap.ht._jkp
    method_912(): number;

    // 822 obf: bootstrap.ht._vhw
    method_2866(arg0: number): void;

    // 822 obf: bootstrap.ht._vhy
    method_2867(): number;

    // 822 obf: bootstrap.ht._vhz
    method_2868(arg0: number): void;

    // 822 obf: bootstrap.ht._vid
    method_2869(): number;

    // 822 obf: bootstrap.ht._vie
    method_2870(arg0: Float32Array): void;

    // 822 obf: bootstrap.ht._vif
    method_2871(): Float32Array;

    // 822 obf: bootstrap.ht._vig
    method_2872(): number;

    // 822 obf: bootstrap.ht._vii
    method_2873(arg0: number): void;

    // 822 obf: bootstrap.ht._vik
    method_2874(): Float32Array;

    // 822 obf: bootstrap.ht._vil
    method_2875(arg0: Float32Array): void;

    // 822 obf: bootstrap.ht._vim
    method_2876(): number;

    // 822 obf: bootstrap.ht._vin
    method_2877(arg0: number): void;

    // 822 obf: bootstrap.ht._vip
    method_2878(): number;

    // 822 obf: bootstrap.ht._viq
    method_2879(arg0: number): void;

    // 822 obf: bootstrap.ht._vis
    method_2880(): boolean;

    // 822 obf: bootstrap.ht._vit
    method_2881(arg0: boolean): void;

    // 822 obf: bootstrap.ht._viv
    method_2882(): boolean;

    // 822 obf: bootstrap.ht._vix
    method_2883(arg0: number, arg1: unknown, arg2: unknown): undefined;

    // 822 obf: bootstrap.ht._viz
    method_2884(arg0: number, arg1: unknown, arg2: unknown): undefined;

    // 822 obf: bootstrap.ht._vja
    method_2885(): number;

    // 822 obf: bootstrap.ht._vjb
    method_2886(arg0: number): void;

    // 822 obf: bootstrap.ht._vjc
    method_2887(): number;

    // 822 obf: bootstrap.ht._vje
    method_2888(arg0: number): void;

    // 822 obf: bootstrap.ht._vjf
    method_2889(): number;

    // 822 obf: bootstrap.ht._vjh
    method_2890(arg0: number): void;

    // 822 obf: bootstrap.ht._vji
    method_2891(): number;

    // 822 obf: bootstrap.ht._vjj
    method_2892(arg0: number): void;

    // 822 obf: bootstrap.ht._vjl
    method_2893(): boolean;

    // 822 obf: bootstrap.ht._vjn
    method_2894(): unknown;

    // 822 obf: bootstrap.ht._vjp
    method_2895(arg0: unknown): void;

    // 822 obf: bootstrap.ht._hoh
    method_2857(): number;

    // 822 obf: bootstrap.ht._jzu
    method_2896(arg0: number): void;

    // 822 obf: bootstrap.ht._jzw
    method_2897(): number;

    // 822 obf: bootstrap.ht._jzy
    method_2898(arg0: number): void;

    // 822 obf: bootstrap.ht._kac
    method_2899(): boolean;

    // 822 obf: bootstrap.ht._kae
    method_2900(arg0: boolean): void;

    // 822 obf: bootstrap.ht._vjq
    method_2901(arg0: number): void;

    // 822 obf: bootstrap.ht._vjr
    method_2902(): number;

    // 822 obf: bootstrap.ht._vjs
    method_2903(): Float32Array;

    // 822 obf: bootstrap.ht._vjt
    method_2904(arg0: Float32Array): void;

    // 822 obf: bootstrap.ht._kzw
    method_2905(arg0: number): Model | null;

    // 822 obf: bootstrap.ht._vjv
    method_2906(arg0?: ModelRT7 | null | undefined): void;

    // 822 obf: bootstrap.ht._vjx
    method_2907(arg0?: ModelRT7 | null | undefined): void;

    // 822 obf: bootstrap.ht._vjz
    method_2908(): void;

    // 822 obf: bootstrap.ht._vkb
    method_2909(): void;

    // 822 obf: bootstrap.ht._vkc
    method_2910(arg0: unknown): boolean;

    // 822 obf: bootstrap.ht._vke
    method_2911(): boolean;

    // 822 obf: bootstrap.ht._vkg
    method_2912(arg0: unknown, arg1: unknown): boolean;

    // 822 obf: bootstrap.ht._vki
    method_2913(arg0: unknown, arg1: PlayerEntity): boolean;

    // 822 obf: bootstrap.ht._vkj
    method_2914(arg0: unknown): boolean;

    // 822 obf: bootstrap.ht._vkl
    method_2915(arg0: typeof InventoryManager, arg1: unknown): boolean;

    // 822 obf: bootstrap.ht._laa
    method_2452(
        arg0: typeof RT7Core | undefined,
        arg1: unknown,
        arg2: typeof InventoryManager,
        arg3: PlayerEntity,
        arg4: unknown
    ): ModelRT7 | null | undefined;

    // 822 obf: bootstrap.ht._vkm
    method_2916(arg0: unknown, arg1: number, arg2: unknown): boolean;

    // 822 obf: bootstrap.ht._lzj
    method_1558(arg0: unknown): AnimationBlender | null;

    // 822 obf: bootstrap.ht._lzk
    method_1559(arg0: unknown, arg1: unknown): undefined;

    // 822 obf: bootstrap.ht._vko
    method_2917(arg0: unknown): void;

    // 822 obf: bootstrap.ht._jk
    method_150(): void;
    // 822 obf: bootstrap.ht._jho
    field_1081: number;
    // 822 obf: bootstrap.ht._vgi
    field_3216: number;
    // 822 obf: bootstrap.ht._vgj
    field_3217: number;
    // 822 obf: bootstrap.ht._vgk
    field_3218: Float32Array;
    // 822 obf: bootstrap.ht._vgl
    field_3219: Float32Array;
    // 822 obf: bootstrap.ht._vgn
    field_3220: number;
    // 822 obf: bootstrap.ht._vgp
    field_3221: number;
    // 822 obf: bootstrap.ht._irh
    field_2559: number;
    // 822 obf: bootstrap.ht._vgr
    field_3222: boolean;
    // 822 obf: bootstrap.ht._vgt
    field_3223: boolean;
    // 822 obf: bootstrap.ht._vgv
    field_3224: unknown[] | null;
    // 822 obf: bootstrap.ht._vgw
    field_3225: unknown[] | null;
    // 822 obf: bootstrap.ht._vgy
    field_3226: unknown[] | null;
    // 822 obf: bootstrap.ht._vgz
    field_3227: unknown[] | null;
    // 822 obf: bootstrap.ht._vhb
    field_3228: number;
    // 822 obf: bootstrap.ht._vhc
    field_3229: number;
    // 822 obf: bootstrap.ht._vhe
    field_3230: number;
    // 822 obf: bootstrap.ht._vhg
    field_3231: number;
    // 822 obf: bootstrap.ht._vhh
    field_3232: boolean;
    // 822 obf: bootstrap.ht._vhi
    field_3233: number;
    // 822 obf: bootstrap.ht._jxz
    field_3234: number;
    // 822 obf: bootstrap.ht._jyb
    field_3235: number;
    // 822 obf: bootstrap.ht._jyf
    field_3236: boolean;
    // 822 obf: bootstrap.ht._jpp
    field_1179: ParticleSystem | null;
    // 822 obf: bootstrap.ht._vhj
    field_3237: unknown;
    // 822 obf: bootstrap.ht._vhl
    field_3238: Float32Array;
    // 822 obf: bootstrap.ht._vhn
    field_3239: boolean;
    // 822 obf: bootstrap.ht._nk
    renderModel: ModelRT7 | null | undefined;
    // 822 obf: bootstrap.ht._ns
    sourceModel: Model | null;
    // 822 obf: bootstrap.ht._vho
    field_3240: AnimationWrapper | null;
    // 822 obf: bootstrap.ht._ftw
    field_702: AnimationBlender;
    // 822 obf: bootstrap.ht._vhq
    field_3241: ModelRT7 | null | undefined;
    // 822 obf: bootstrap.ht._vhr
    field_3242: Model | null;
    // 822 obf: bootstrap.ht._vht
    field_3243: AnimationWrapper | null;
    // 822 obf: bootstrap.ht._vhu
    field_3244: number;
}

// 822 obf: bootstrap.ht

// Candidate method: _jyu = decodeSpecific

// 822 obf: bootstrap.ht.c
const field_5915 = [
    {
        // 822 obf: bootstrap.ht._prf
        field_1095: -1
    },
    {
        // 822 obf: bootstrap.ht._prf
        field_1095: -1
    },
    {
        // 822 obf: bootstrap.ht._prf
        field_1095: -1
    }
];
// 822 obf: bootstrap.ht.d
const field_5916 = 5;
// 822 obf: bootstrap.ht.a
const field_5917 = 5;

// 822 obf: bootstrap.ht.<init>
// 822 obf: bootstrap.ht
export const IfModel = function IfModelInitializer(
    this: IfModel,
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
    this.method_2863();
    BrowserRuntime.method_16(this, Component, arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9 as (arg0: number) => void, arg10);
} as {
    // 822 obf: bootstrap.ht.<init>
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
    ): IfModel;

    // 822 obf: bootstrap.ht.<init>
    (
        this: IfModel,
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
    // 822 obf: bootstrap.ht.prototype
    prototype: Pick<
        IfModel,
        | 'method_2862'
        | 'method_2863'
        | 'method_2864'
        | 'method_2861'
        | 'method_2865'
        | 'method_912'
        | 'method_2866'
        | 'method_2867'
        | 'method_2868'
        | 'method_2869'
        | 'method_2870'
        | 'method_2871'
        | 'method_2872'
        | 'method_2873'
        | 'method_2874'
        | 'method_2875'
        | 'method_2876'
        | 'method_2877'
        | 'method_2878'
        | 'method_2879'
        | 'method_2880'
        | 'method_2881'
        | 'method_2882'
        | 'method_2883'
        | 'method_2884'
        | 'method_2885'
        | 'method_2886'
        | 'method_2887'
        | 'method_2888'
        | 'method_2889'
        | 'method_2890'
        | 'method_2891'
        | 'method_2892'
        | 'method_2893'
        | 'method_2894'
        | 'method_2895'
        | 'method_2857'
        | 'method_2896'
        | 'method_2897'
        | 'method_2898'
        | 'method_2899'
        | 'method_2900'
        | 'method_2901'
        | 'method_2902'
        | 'method_2903'
        | 'method_2904'
        | 'method_2905'
        | 'method_2906'
        | 'method_2907'
        | 'method_2908'
        | 'method_2909'
        | 'method_2910'
        | 'method_2911'
        | 'method_2912'
        | 'method_2913'
        | 'method_2914'
        | 'method_2915'
        | 'method_2452'
        | 'method_2916'
        | 'method_1558'
        | 'method_1559'
        | 'method_2917'
        | 'method_150'
    >;
};
BrowserRuntime.method_15(Component, IfModel);
// 822 obf: bootstrap.ht
class IfModelMethods {
    // 822 obf: bootstrap.ht._jxk
    method_2862(this: IfModel, arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number): void {
        this.method_2784(arg0, arg1, arg2, arg3, arg4);
    }

    // 822 obf: bootstrap.ht._jxl
    method_2863(this: IfModel): void {
        this.field_1081 = ComponentModelType.field_2921;
        this.field_3216 = -1;
        this.field_3217 = -1;
        this.field_3218 = new Float32Array(3);
        this.field_3219 = new Float32Array(3);
        this.field_3220 = 100;
        this.field_3221 = 0;
        this.field_2559 = 0;
        this.field_3222 = false;
        this.field_3223 = false;
        this.field_3224 = null;
        this.field_3225 = null;
        this.field_3226 = null;
        this.field_3227 = null;
        this.field_3228 = 0;
        this.field_3229 = 0;
        this.field_3230 = 0;
        this.field_3231 = 0;
        this.field_3232 = false;
        this.field_3233 = -1;
        this.field_3234 = -1;
        this.field_3235 = 0;
        this.field_3236 = false;
        this.field_1179 = null;
        this.field_3237 = undefined;
        this.field_3238 = new Float32Array(2);
        this.field_3239 = true;
        this.renderModel = null;
        this.sourceModel = null;
        this.field_3240 = null;
        this.field_1179 = null;
        this.field_702 = new AnimationBlender();
        this.field_3241 = null;
        this.field_3242 = null;
        this.field_3243 = null;
        this.field_3244 = -1;
    }

    // 822 obf: bootstrap.ht._jys
    method_2864(this: IfModel): void {
        this.method_2863();
        this.method_2785();
    }

    // 822 obf: bootstrap.ht._jyu
    method_2861(this: IfModel, arg0: Packet, arg1: unknown, arg2: number, arg3: number): { field_3200: number; alpha: number } {
        this.field_1081 = ComponentModelType.field_2921;
        this.field_3216 = arg0.gSmart2or4null();
        const var1 = arg0.g1();
        const var2 = (var1 & 1) === 1;
        this.field_3232 = (var1 & 2) === 2;
        this.field_3222 = (var1 & 4) === 4;
        this.field_3223 = (var1 & 8) === 8;
        if (var2) {
            this.field_3219[0] = arg0.method_572();
            this.field_3219[1] = arg0.method_572();
            this.field_3218[0] = arg0.method_116();
            this.field_3218[1] = arg0.method_116();
            this.field_3218[2] = arg0.method_116();
            this.field_3220 = arg0.method_116();
        } else if (this.field_3232) {
            this.field_3219[0] = arg0.method_572();
            this.field_3219[1] = arg0.method_572();
            this.field_3219[2] = arg0.method_572();
            this.field_3218[0] = arg0.method_116();
            this.field_3218[1] = arg0.method_116();
            this.field_3218[2] = arg0.method_116();
            this.field_3220 = arg0.method_572();
        }

        this.field_3233 = arg0.gSmart2or4null();
        if (arg2 !== 0) {
            this.field_3221 = arg0.method_116();
        }
        if (arg3 !== 0) {
            this.field_2559 = arg0.method_116();
        }
        return {
            field_3200: 0,
            alpha: 255
        };
    }

    // 822 obf: bootstrap.ht._vhv
    method_2865(this: IfModel, arg0: number): void {
        if (this.field_1081 !== arg0) {
            this.method_2908();
            this.method_2907(null);
            this.field_1081 = arg0;
        }
    }

    // 822 obf: bootstrap.ht._jkp
    method_912(this: IfModel): number {
        return this.field_1081;
    }

    // 822 obf: bootstrap.ht._vhw
    method_2866(this: IfModel, arg0: number): void {
        if (this.field_3216 !== arg0) {
            this.method_2908();
            this.method_2907(null);
            this.field_3216 = arg0;
        }
    }

    // 822 obf: bootstrap.ht._vhy
    method_2867(this: IfModel): number {
        return this.field_3216;
    }

    // 822 obf: bootstrap.ht._vhz
    method_2868(this: IfModel, arg0: number): void {
        if (this.field_3217 !== arg0) {
            this.method_2908();
            this.method_2907(null);
            this.field_3217 = arg0;
        }
    }

    // 822 obf: bootstrap.ht._vid
    method_2869(this: IfModel): number {
        return this.field_3217;
    }

    // 822 obf: bootstrap.ht._vie
    method_2870(this: IfModel, arg0: Float32Array): void {
        this.field_3218 = arg0;
    }

    // 822 obf: bootstrap.ht._vif
    method_2871(this: IfModel): Float32Array {
        return this.field_3218;
    }

    // 822 obf: bootstrap.ht._vig
    method_2872(this: IfModel): number {
        return this.field_3220;
    }

    // 822 obf: bootstrap.ht._vii
    method_2873(this: IfModel, arg0: number): void {
        this.field_3220 = arg0;
    }

    // 822 obf: bootstrap.ht._vik
    method_2874(this: IfModel): Float32Array {
        return this.field_3219;
    }

    // 822 obf: bootstrap.ht._vil
    method_2875(this: IfModel, arg0: Float32Array): void {
        this.field_3219 = arg0;
    }

    // 822 obf: bootstrap.ht._vim
    method_2876(this: IfModel): number {
        return this.field_3221;
    }

    // 822 obf: bootstrap.ht._vin
    method_2877(this: IfModel, arg0: number): void {
        this.field_3221 = arg0;
    }

    // 822 obf: bootstrap.ht._vip
    method_2878(this: IfModel): number {
        return this.field_2559;
    }

    // 822 obf: bootstrap.ht._viq
    method_2879(this: IfModel, arg0: number): void {
        this.field_2559 = arg0;
    }

    // 822 obf: bootstrap.ht._vis
    method_2880(this: IfModel): boolean {
        return this.field_3222;
    }

    // 822 obf: bootstrap.ht._vit
    method_2881(this: IfModel, arg0: boolean): void {
        this.field_3222 = arg0;
    }

    // 822 obf: bootstrap.ht._viv
    method_2882(this: IfModel): boolean {
        return this.field_3223;
    }

    // 822 obf: bootstrap.ht._vix
    method_2883(this: IfModel, arg0: number, arg1: unknown, arg2: unknown): undefined {
        if (arg0 >= field_5917) {
            return;
        }
        if (this.field_3224 === null) {
            this.field_3224 = new Array<unknown>(field_5917);
            this.field_3225 = new Array<unknown>(field_5917);
        }
        this.field_3224[arg0] = arg1;
        this.field_3225![arg0] = arg2;
        this.method_2908();
    }

    // 822 obf: bootstrap.ht._viz
    method_2884(this: IfModel, arg0: number, arg1: unknown, arg2: unknown): undefined {
        if (arg0 >= field_5916) {
            return;
        }
        if (this.field_3226 === null) {
            this.field_3226 = new Array<unknown>(field_5916);
            this.field_3227 = new Array<unknown>(field_5916);
        }
        this.field_3226[arg0] = arg1;
        this.field_3227![arg0] = arg2;
        this.method_2908();
    }

    // 822 obf: bootstrap.ht._vja
    method_2885(this: IfModel): number {
        return this.field_3228;
    }

    // 822 obf: bootstrap.ht._vjb
    method_2886(this: IfModel, arg0: number): void {
        this.field_3228 = arg0;
    }

    // 822 obf: bootstrap.ht._vjc
    method_2887(this: IfModel): number {
        return this.field_3229;
    }

    // 822 obf: bootstrap.ht._vje
    method_2888(this: IfModel, arg0: number): void {
        this.field_3229 = arg0;
    }

    // 822 obf: bootstrap.ht._vjf
    method_2889(this: IfModel): number {
        return this.field_3230;
    }

    // 822 obf: bootstrap.ht._vjh
    method_2890(this: IfModel, arg0: number): void {
        this.field_3230 = arg0;
    }

    // 822 obf: bootstrap.ht._vji
    method_2891(this: IfModel): number {
        return this.field_3231;
    }

    // 822 obf: bootstrap.ht._vjj
    method_2892(this: IfModel, arg0: number): void {
        this.field_3231 = arg0;
    }

    // 822 obf: bootstrap.ht._vjl
    method_2893(this: IfModel): boolean {
        return this.field_3232;
    }

    // 822 obf: bootstrap.ht._vjn
    method_2894(this: IfModel): unknown {
        return this.field_3237;
    }

    // 822 obf: bootstrap.ht._vjp
    method_2895(this: IfModel, arg0: unknown): void {
        if (this.field_3237 !== arg0) {
            this.method_2908();
            this.field_3237 = arg0;
        }
    }

    // 822 obf: bootstrap.ht._hoh
    method_2857(this: IfModel): number {
        return this.field_3234;
    }

    // 822 obf: bootstrap.ht._jzu
    method_2896(this: IfModel, arg0: number): void {
        if (this.field_3234 !== arg0) {
            this.method_2908();
            this.method_2907(null);
            this.field_3234 = arg0;
        }
    }

    // 822 obf: bootstrap.ht._jzw
    method_2897(this: IfModel): number {
        return this.field_3235;
    }

    // 822 obf: bootstrap.ht._jzy
    method_2898(this: IfModel, arg0: number): void {
        if (this.field_3235 !== arg0) {
            this.method_2908();
            this.field_3235 = arg0;
        }
    }

    // 822 obf: bootstrap.ht._kac
    method_2899(this: IfModel): boolean {
        return this.field_3236;
    }

    // 822 obf: bootstrap.ht._kae
    method_2900(this: IfModel, arg0: boolean): void {
        this.field_3236 = arg0;
    }

    // 822 obf: bootstrap.ht._vjq
    method_2901(this: IfModel, arg0: number): void {
        if (this.field_3233 !== arg0) {
            this.field_3233 = arg0;
            this.method_2908();
        }
    }

    // 822 obf: bootstrap.ht._vjr
    method_2902(this: IfModel): number {
        return this.field_3233;
    }

    // 822 obf: bootstrap.ht._vjs
    method_2903(this: IfModel): Float32Array {
        return this.field_3238;
    }

    // 822 obf: bootstrap.ht._vjt
    method_2904(this: IfModel, arg0: Float32Array): void {
        this.field_3238 = arg0;
    }

    // 822 obf: bootstrap.ht._kzw
    method_2905(this: IfModel, arg0: number): Model | null {
        const var1 = (
            this.method_2786() as {
                method_1107: () => { getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown };
            }
        )
            .method_1107()
            .getFile(Js5Archive.field_568, arg0, 0, Js5FetchPriority.field_191, Priority.HIGH);
        if (var1 === null || var1 === undefined) {
            return null;
        }
        const var2 = new (Model as (new (arg0: typeof var1) => Model) & typeof Model)(var1);
        if (var2.method_1093() < 13) {
            var2.method_1100(2);
        }
        return var2;
    }

    // 822 obf: bootstrap.ht._vjv
    method_2906(this: IfModel, arg0?: ModelRT7 | null | undefined): void {
        if (arg0 !== null && arg0 !== undefined) {
            arg0.method_155();
        }
        if (this.field_3241 !== null && this.field_3241 !== undefined) {
            this.field_3241.method_156();
        }
        this.field_3241 = arg0;
    }

    // 822 obf: bootstrap.ht._vjx
    method_2907(this: IfModel, arg0?: ModelRT7 | null | undefined): void {
        if (arg0 !== null && arg0 !== undefined) {
            arg0.method_155();
        }
        if (this.renderModel !== null && this.renderModel !== undefined) {
            this.renderModel.method_156();
        }
        this.renderModel = arg0;
    }

    // 822 obf: bootstrap.ht._vjz
    method_2908(this: IfModel): void {
        this.field_3239 = true;
        this.method_2906(null);
        this.field_3242 = null;
        this.field_3243 = null;
    }

    // 822 obf: bootstrap.ht._vkb
    method_2909(this: IfModel): void {
        this.method_2906(undefined);
        this.field_3242 = this.field_3243 = null;
    }

    // 822 obf: bootstrap.ht._vkc
    method_2910(this: IfModel, arg0: unknown): boolean {
        if (!this.field_3239) {
            return true;
        }
        const var1 = (this.method_2786() as { method_2416: () => { method_1505: (arg0: number, arg1: number) => unknown } })
            .method_2416()
            .method_1505(Js5ConfigGroup_.field_624.field_614, this.field_3234);
        if (var1 === null) {
            return false;
        }
        this.field_3242 = (var1 as typeof var1 & { method_2918: (arg0: number, arg1: unknown) => Model | null }).method_2918(
            this.field_3235,
            this.field_3236 ? arg0 : undefined
        );
        if (this.field_3242 === null) {
            return false;
        }
        this.field_3244 = (var1 as typeof var1 & { method_2919: (arg0: number) => { getID: () => number } })
            .method_2919(this.field_3235)
            .getID();
        return true;
    }

    // 822 obf: bootstrap.ht._vke
    method_2911(this: IfModel): boolean {
        if (this.field_3216 === -1) {
            this.method_2909();
            return true;
        }
        if (!this.field_3239) {
            return true;
        }
        this.field_3242 = this.method_2905(this.field_3216);
        if (this.field_3242 === null) {
            return false;
        }
        if (this.field_3224 !== null) {
            (this.field_3242.method_1102 as ((arg0: number[], arg1: unknown[] | null) => void) & typeof this.field_3242.method_1102)(
                this.field_3224 as number[],
                this.field_3225
            );
        }
        if (this.field_3226 !== null) {
            (this.field_3242.method_1104 as ((arg0: number[], arg1: unknown[] | null) => void) & typeof this.field_3242.method_1104)(
                this.field_3226 as number[],
                this.field_3227
            );
        }
        this.field_3244 = this.field_3216;
        return true;
    }

    // 822 obf: bootstrap.ht._vkg
    method_2912(this: IfModel, arg0: unknown, arg1: unknown): boolean {
        this.field_3244 = this.field_3216;
        const var1 = (this.method_2786() as { method_2416: () => { method_1505: (arg0: number, arg1: number) => unknown } })
            .method_2416()
            .method_1505(Js5ConfigGroup_.field_623.field_614, this.field_3216);
        if (var1 === null) {
            return false;
        }
        if (this.field_1081 === ComponentModelType.field_2922) {
            this.method_2906(
                (var1 as typeof var1 & { method_1580: (arg0: unknown, arg1: unknown) => ModelRT7 | null | undefined }).method_1580(
                    arg0,
                    this.field_3237
                )
            );
            if (this.field_3241 === null) {
                return false;
            }
            if (this.field_3239) {
                this.field_3242 = (var1 as typeof var1 & { method_1113: (arg0: unknown) => Model | null }).method_1113(this.field_3237);
            }
        } else {
            this.method_2906(
                (
                    var1 as typeof var1 & {
                        method_1579: (arg0: unknown, arg1: unknown, arg2: number, arg3: unknown) => ModelRT7 | null | undefined;
                    }
                ).method_1579(arg0, arg1, AssetPriority.field_1194, this.field_3237)
            );
            if (this.field_3241 === null) {
                return false;
            }
            if (this.field_3239) {
                this.field_3242 = (
                    var1 as typeof var1 & { method_1111: (arg0: unknown, arg1: unknown, arg2: number, arg3: unknown) => Model | null }
                ).method_1111(arg0, arg1, AssetPriority.field_1194, this.field_3237);
            }
        }
        if (!this.field_3239) {
            this.method_2907(this.field_3241);
            this.method_2906(null);
        }
        return true;
    }

    // 822 obf: bootstrap.ht._vki
    method_2913(
        this: IfModel,
        arg0: unknown,
        arg1: {
            // 822 obf: bootstrap._vas
            method_1837: () => {
                method_1111: () => Model | null;
                method_1580: (arg0: unknown) => ModelRT7 | null | undefined;
                method_1113: (arg0?: { field_1095: unknown }[]) => Model | null;
                method_1582: (arg0: AnimationWrapper | null) => void;
                method_1585: () => void;
                method_1579: (arg0: unknown) => ModelRT7 | null | undefined;
            };
        }
    ): boolean {
        const var1 = arg1.method_1837();
        if (var1 === null) {
            return false;
        }
        const var2 = var1.method_1111();
        if (var2 === null) {
            return false;
        }
        const var3 = var2.method_1094();
        if (var3 !== this.field_3244) {
            this.field_3239 = true;
            this.field_3244 = var3;
        }
        if (this.field_1081 === ComponentModelType.field_2923) {
            this.method_2906(var1.method_1580(arg0));
            if (this.field_3241 === null) {
                return false;
            }
            if (this.field_3239) {
                this.field_3242 = var1.method_1113();
                if (this.field_3242 === null) {
                    return false;
                }
            }
        } else if (this.field_1081 === ComponentModelType.field_2924) {
            if (this.field_3240 !== null) {
                var1.method_1582(this.field_3240);
            } else {
                var1.method_1585();
            }
            this.method_2906(var1.method_1579(arg0));
            if (this.field_3241 === null) {
                return false;
            }
            if (this.field_3239) {
                this.field_3242 = var1.method_1111();
                if (this.field_3242 === null) {
                    return false;
                }
            }
        } else {
            this.field_3244 |= this.field_3217 << 16;
            if (!this.field_3239) {
                return true;
            }
            const var4 = this.field_3216 >>> 16;
            const var5 = this.field_3216 & 65535;
            const var6 = this.field_3217;
            field_5915[0].field_1095 = var4;
            field_5915[1].field_1095 = var5;
            field_5915[2].field_1095 = var6;
            this.field_3242 = var1.method_1113(field_5915);
            if (this.field_3242 === null) {
                return false;
            }
        }

        if (!this.field_3239) {
            this.method_2907(this.field_3241);
            this.method_2906(null);
        }
        return true;
    }

    // 822 obf: bootstrap.ht._vkj
    method_2914(this: IfModel, arg0: unknown): boolean {
        if (!this.field_3239) {
            return true;
        }
        const var1 = (this.method_2786() as { method_2416: () => { method_1505: (arg0: number, arg1: number) => unknown } })
            .method_2416()
            .method_1505(Js5ConfigGroup_.field_624.field_614, this.field_3216);
        if (var1 === null) {
            return false;
        }
        this.field_3242 = (var1 as typeof var1 & { method_2918: (arg0: number, arg1: unknown) => Model | null }).method_2918(10, arg0);
        if (this.field_3242 === null) {
            return false;
        }
        this.field_3244 = (var1 as typeof var1 & { method_2919: (arg0: number) => { getID: () => number } }).method_2919(10).getID();
        return true;
    }

    // 822 obf: bootstrap.ht._vkl
    method_2915(
        this: IfModel,
        arg0: {
            // 822 obf: bootstrap._qfp
            getInventory: (arg0: number, arg1: boolean) => { method_1111: (arg0: boolean, arg1: undefined) => unknown };
        },
        arg1: unknown
    ): boolean {
        if (!this.field_3239) {
            return true;
        }
        const var1 = arg0.getInventory(this.field_3216, false);
        if ((this as IfModel & { inventory: unknown }).inventory === null) {
            this.method_2909();
            return true;
        }
        this.field_3242 = (
            var1.method_1111 as ((arg0: boolean, arg1: unknown) => ReturnType<typeof var1.method_1111>) & typeof var1.method_1111
        )(this.field_1081 === ComponentModelType.field_2928, this.field_3236 ? arg1 : undefined) as Model | null;
        if (this.field_3242 === null) {
            return false;
        }
        this.field_3244 = this.field_3216 | ((this.field_1081 === ComponentModelType.field_2928 ? 1 : 0) << 16);
        return true;
    }

    // 822 obf: bootstrap.ht._laa
    method_2452(
        this: IfModel,
        arg0: typeof RT7Core | undefined,
        arg1: unknown,
        arg2: typeof InventoryManager,
        arg3: PlayerEntity,
        arg4: unknown
    ): ModelRT7 | null | undefined {
        const var1 = arg3?.method_1837();
        if (this.field_3234 !== -1) {
            if (!this.method_2910(var1)) {
                return this.renderModel;
            }
        } else {
            const selector = this.field_1081;
            if (selector === ComponentModelType.field_2921) {
                if (!this.method_2911()) {
                    return this.renderModel;
                }
            } else if (selector === ComponentModelType.field_2922 || selector === ComponentModelType.field_2925) {
                if (!this.method_2912(arg0, arg1)) {
                    return this.renderModel;
                }
            } else if (selector === ComponentModelType.field_2923 || selector === ComponentModelType.field_2924 || selector === ComponentModelType.field_2926) {
                if (!this.method_2913(arg0, arg3)) {
                    return this.renderModel;
                }
            } else if (selector === ComponentModelType.field_1596) {
                if (!this.method_2914(var1)) {
                    return this.renderModel;
                }
            } else if (selector === ComponentModelType.field_2927 || selector === ComponentModelType.field_2928) {
                if (!this.method_2915(arg2, var1)) {
                    return this.renderModel;
                }
            } else {
                this.method_2909();
                return undefined;
            }
        }
        if (this.field_3239) {
            let var2 = false;
            if (this.field_3242 !== undefined && this.field_3242 !== null) {
                if (this.field_3233 !== -1 && !this.method_2916(arg1, this.field_3244, arg4)) {
                    return this.renderModel;
                }
                if (this.field_3241 === null) {
                    this.method_2906(new ModelRT7(this.field_3242, undefined, arg0));
                }
                if (this.field_3241!.method_942() !== undefined) {
                    if (this.field_1179 === null) {
                        this.field_1179 = new ParticleSystem({ field_236: arg0 });
                    }
                } else {
                    var2 = true;
                }
            } else {
                var2 = true;
            }
            if (var2 && this.field_1179 !== null) {
                this.field_1179.method_150();
                this.field_1179 = null;
            }
            this.field_3239 = false;
            this.method_2907(this.field_3241);
            this.sourceModel = this.field_3242;
            this.field_3240 = this.field_3243;
            this.method_2906(null);
            this.field_3242 = null;
            this.field_3243 = null;
        }
        return this.renderModel;
    }

    // 822 obf: bootstrap.ht._vkm
    method_2916(this: IfModel, arg0: unknown, arg1: number, arg2: unknown): boolean {
        if (this.field_3243 === null) {
            this.field_3243 = new (
                AnimationWrapper as (new (arg0: { id: number; field_1488: unknown }) => AnimationWrapper) & typeof AnimationWrapper
            )({
                id: this.field_3233,
                field_1488: (this.method_2786() as { method_2416: () => unknown }).method_2416()
            });
        }
        if (this.field_3242 === null || arg1 === -1) {
            return false;
        } else {
            return (
                this.field_3243.method_1529 as ((
                    arg0_2: unknown,
                    arg1: typeof arg0,
                    arg2_2: number,
                    arg3: number,
                    arg4: Model,
                    arg5: typeof arg2
                ) => boolean) &
                    typeof this.field_3243.method_1529
            )(
                (this.method_2786() as { method_2416: () => unknown }).method_2416(),
                arg0,
                AssetPriority.field_135,
                arg1,
                this.field_3242,
                arg2
            );
        }
    }

    // 822 obf: bootstrap.ht._lzj
    method_1558(this: IfModel, arg0: unknown): AnimationBlender | null {
        if (this.field_3240 === null || !this.field_3240.method_570()) {
            return null;
        }
        if (this.field_3240.method_1044()) {
            (this.field_3240.method_1533 as ((arg0_2: typeof arg0) => void) & typeof this.field_3240.method_1533)(arg0);
        }
        (this.field_3240.method_1052 as ((arg0_2: typeof arg0) => void) & typeof this.field_3240.method_1052)(arg0);
        this.field_3240.method_1203(this.field_702, false);
        return this.field_702;
    }

    // 822 obf: bootstrap.ht._lzk
    method_1559(this: IfModel, arg0: Float32Array | number[], arg1: unknown): undefined {
        if (this.field_1179 === null || this.renderModel === null || this.renderModel === undefined) {
            return;
        }
        if (this.field_3240 !== null) {
            this.field_3240.method_1203(this.field_702, false);
            (
                this.renderModel.method_966 as ((arg0_2: ParticleSystem, arg1: typeof arg0, arg2: AnimationBlender) => void) &
                    typeof this.renderModel.method_966
            )(this.field_1179, arg0, this.field_702);
        } else {
            (
                this.renderModel.method_966 as ((arg0_2: ParticleSystem, arg1: typeof arg0, arg2: null) => void) &
                    typeof this.renderModel.method_966
            )(this.field_1179, arg0, null);
        }
        (this.field_1179.mainDraw as ((arg0: typeof arg1) => void) & typeof this.field_1179.mainDraw)(arg1);
    }

    // 822 obf: bootstrap.ht._vko
    method_2917(this: IfModel, arg0: unknown): void {
        if (this.field_3240 !== null) {
            (this.field_3240.method_1533 as ((arg0_2: typeof arg0) => void) & typeof this.field_3240.method_1533)(arg0);
        }
    }

    // 822 obf: bootstrap.ht._jk
    method_150(this: IfModel): void {
        this.method_2907(null);
        this.method_2906(null);
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(IfModel.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
