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

// 854 obf: bootstrap.cbi
export interface IfModel extends Component {
    // 854 obf: bootstrap.cbi._kau
    method_3012(arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number): void;

    // 854 obf: bootstrap.cbi._kaw
    method_3016(): void;

    // 854 obf: bootstrap.cbi._kcd
    method_3014(): void;

    // 854 obf: bootstrap.cbi._kcf
    method_2699(arg0: Packet, arg1: unknown, arg2: number, arg3: number): { field_1551: number; alpha: number };

    // 854 obf: bootstrap.cbi._vuw
    method_3101(arg0: number): void;

    // 854 obf: bootstrap.cbi._jnz
    method_870(): number;

    // 854 obf: bootstrap.cbi._vuy
    method_3102(arg0: number): void;

    // 854 obf: bootstrap.cbi._vva
    method_3103(): number;

    // 854 obf: bootstrap.cbi._vvb
    method_3104(arg0: number): void;

    // 854 obf: bootstrap.cbi._vvc
    method_3105(): number;

    // 854 obf: bootstrap.cbi._vve
    method_3106(arg0: Float32Array): void;

    // 854 obf: bootstrap.cbi._vvf
    method_3107(): Float32Array;

    // 854 obf: bootstrap.cbi._vvh
    method_3108(): number;

    // 854 obf: bootstrap.cbi._vvj
    method_3109(arg0: number): void;

    // 854 obf: bootstrap.cbi._vvk
    method_3110(): Float32Array;

    // 854 obf: bootstrap.cbi._vvm
    method_3111(arg0: Float32Array): void;

    // 854 obf: bootstrap.cbi._vvo
    method_3112(): number;

    // 854 obf: bootstrap.cbi._vvq
    method_3113(arg0: number): void;

    // 854 obf: bootstrap.cbi._vvs
    method_3114(): number;

    // 854 obf: bootstrap.cbi._vvu
    method_3115(arg0: number): void;

    // 854 obf: bootstrap.cbi._vvw
    method_3116(): boolean;

    // 854 obf: bootstrap.cbi._vvx
    method_3117(arg0: boolean): void;

    // 854 obf: bootstrap.cbi._vvz
    method_3118(): boolean;

    // 854 obf: bootstrap.cbi._vwb
    method_3119(arg0: number, arg1: unknown, arg2: unknown): undefined;

    // 854 obf: bootstrap.cbi._vwd
    method_3120(arg0: number, arg1: unknown, arg2: unknown): undefined;

    // 854 obf: bootstrap.cbi._vwf
    method_3121(): number;

    // 854 obf: bootstrap.cbi._vwh
    method_3122(arg0: number): void;

    // 854 obf: bootstrap.cbi._vwj
    method_3123(): number;

    // 854 obf: bootstrap.cbi._vwk
    method_3124(arg0: number): void;

    // 854 obf: bootstrap.cbi._vwm
    method_3125(): number;

    // 854 obf: bootstrap.cbi._vwn
    method_3126(arg0: number): void;

    // 854 obf: bootstrap.cbi._vwo
    method_3127(): number;

    // 854 obf: bootstrap.cbi._vwq
    method_3128(arg0: number): void;

    // 854 obf: bootstrap.cbi._vwr
    method_3129(): boolean;

    // 854 obf: bootstrap.cbi._vwt
    method_3130(): unknown;

    // 854 obf: bootstrap.cbi._vwv
    method_3131(arg0: unknown): void;

    // 854 obf: bootstrap.cbi._hol
    method_2693(): number;

    // 854 obf: bootstrap.cbi._kdg
    method_3032(arg0: number): void;

    // 854 obf: bootstrap.cbi._kdi
    method_3033(): number;

    // 854 obf: bootstrap.cbi._kdk
    method_3034(arg0: number): void;

    // 854 obf: bootstrap.cbi._kdp
    method_3037(): boolean;

    // 854 obf: bootstrap.cbi._kdr
    method_3038(arg0: boolean): void;

    // 854 obf: bootstrap.cbi._vww
    method_3132(arg0: number): void;

    // 854 obf: bootstrap.cbi._vwy
    method_3133(): number;

    // 854 obf: bootstrap.cbi._vwz
    method_3134(): Float32Array;

    // 854 obf: bootstrap.cbi._vxb
    method_3135(arg0: Float32Array): void;

    // 854 obf: bootstrap.cbi._lej
    method_3136(arg0: number): Model | null;

    // 854 obf: bootstrap.cbi._vxc
    method_3137(arg0?: ModelRT7 | null | undefined): void;

    // 854 obf: bootstrap.cbi._vxe
    method_3138(arg0?: ModelRT7 | null | undefined): void;

    // 854 obf: bootstrap.cbi._vxf
    method_3139(): void;

    // 854 obf: bootstrap.cbi._vxh
    method_3140(): void;

    // 854 obf: bootstrap.cbi._vxj
    method_3141(arg0: unknown): boolean;

    // 854 obf: bootstrap.cbi._vxk
    method_3142(): boolean;

    // 854 obf: bootstrap.cbi._vxm
    method_3143(arg0: unknown, arg1: unknown): boolean;

    // 854 obf: bootstrap.cbi._vxn
    method_3144(arg0: unknown, arg1: PlayerEntity): boolean;

    // 854 obf: bootstrap.cbi._vxp
    method_3145(arg0: unknown): boolean;

    // 854 obf: bootstrap.cbi._vxr
    method_3146(arg0: typeof InventoryManager, arg1: unknown): boolean;

    // 854 obf: bootstrap.cbi._lem
    method_2067(
        arg0: typeof RT7Core | undefined,
        arg1: unknown,
        arg2: typeof InventoryManager,
        arg3: PlayerEntity,
        arg4: unknown
    ): ModelRT7 | null | undefined;

    // 854 obf: bootstrap.cbi._vxs
    method_3147(arg0: unknown, arg1: number, arg2: unknown): boolean;

    // 854 obf: bootstrap.cbi._mel
    method_1658(arg0: unknown): AnimationBlender | null;

    // 854 obf: bootstrap.cbi._men
    method_1659(arg0: unknown, arg1: unknown): undefined;

    // 854 obf: bootstrap.cbi._vxu
    method_3148(arg0: unknown): void;

    // 854 obf: bootstrap.cbi._jl
    method_302(): void;
    // 854 obf: bootstrap.cbi._jku
    field_1730: number;
    // 854 obf: bootstrap.cbi._vtl
    field_3488: number;
    // 854 obf: bootstrap.cbi._vtm
    field_3489: number;
    // 854 obf: bootstrap.cbi._vto
    field_3490: Float32Array;
    // 854 obf: bootstrap.cbi._vtp
    field_3491: Float32Array;
    // 854 obf: bootstrap.cbi._vtq
    field_3492: number;
    // 854 obf: bootstrap.cbi._vtr
    field_3493: number;
    // 854 obf: bootstrap.cbi._ius
    field_1835: number;
    // 854 obf: bootstrap.cbi._vtt
    field_3494: boolean;
    // 854 obf: bootstrap.cbi._vtv
    field_3495: boolean;
    // 854 obf: bootstrap.cbi._vtw
    field_3496: unknown[] | null;
    // 854 obf: bootstrap.cbi._vtx
    field_3497: unknown[] | null;
    // 854 obf: bootstrap.cbi._vty
    field_3498: unknown[] | null;
    // 854 obf: bootstrap.cbi._vtz
    field_3499: unknown[] | null;
    // 854 obf: bootstrap.cbi._vua
    field_3500: number;
    // 854 obf: bootstrap.cbi._vuc
    field_3501: number;
    // 854 obf: bootstrap.cbi._vud
    field_3502: number;
    // 854 obf: bootstrap.cbi._vue
    field_3503: number;
    // 854 obf: bootstrap.cbi._vuf
    field_3504: boolean;
    // 854 obf: bootstrap.cbi._vug
    field_3505: number;
    // 854 obf: bootstrap.cbi._kbl
    field_3453: number;
    // 854 obf: bootstrap.cbi._kbm
    field_3454: number;
    // 854 obf: bootstrap.cbi._kbq
    field_3456: boolean;
    // 854 obf: bootstrap.cbi._jsw
    field_1673: ParticleSystem | null;
    // 854 obf: bootstrap.cbi._vui
    field_3506: unknown;
    // 854 obf: bootstrap.cbi._vuk
    field_3507: Float32Array;
    // 854 obf: bootstrap.cbi._vum
    field_3508: boolean;
    // 854 obf: bootstrap.cbi._nv
    renderModel: ModelRT7 | null | undefined;
    // 854 obf: bootstrap.cbi._oa
    sourceModel: Model | null;
    // 854 obf: bootstrap.cbi._vun
    field_3509: AnimationWrapper | null;
    // 854 obf: bootstrap.cbi._fsh
    field_773: AnimationBlender;
    // 854 obf: bootstrap.cbi._vup
    field_3510: ModelRT7 | null | undefined;
    // 854 obf: bootstrap.cbi._vur
    field_3511: Model | null;
    // 854 obf: bootstrap.cbi._vut
    field_3512: AnimationWrapper | null;
    // 854 obf: bootstrap.cbi._vuv
    field_3513: number;
}

// 854 obf: bootstrap.cbi

// Candidate method: _kcf = decodeSpecific

// 854 obf: bootstrap.cbi.c
const field_6206 = [
    {
        // 854 obf: bootstrap.cbi._pzr
        field_3487: -1
    },
    {
        // 854 obf: bootstrap.cbi._pzr
        field_3487: -1
    },
    {
        // 854 obf: bootstrap.cbi._pzr
        field_3487: -1
    }
];
// 854 obf: bootstrap.cbi.d
const field_6207 = 5;
// 854 obf: bootstrap.cbi.a
const field_6208 = 5;

// 854 obf: bootstrap.cbi.<init>
// 854 obf: bootstrap.cbi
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
    this.method_3016();
    BrowserRuntime.method_16(this, Component, arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9 as (arg0: number) => void, arg10);
} as {
    // 854 obf: bootstrap.cbi.<init>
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

    // 854 obf: bootstrap.cbi.<init>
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
    // 854 obf: bootstrap.cbi.prototype
    prototype: Pick<
        IfModel,
        | 'method_3012'
        | 'method_3016'
        | 'method_3014'
        | 'method_2699'
        | 'method_3101'
        | 'method_870'
        | 'method_3102'
        | 'method_3103'
        | 'method_3104'
        | 'method_3105'
        | 'method_3106'
        | 'method_3107'
        | 'method_3108'
        | 'method_3109'
        | 'method_3110'
        | 'method_3111'
        | 'method_3112'
        | 'method_3113'
        | 'method_3114'
        | 'method_3115'
        | 'method_3116'
        | 'method_3117'
        | 'method_3118'
        | 'method_3119'
        | 'method_3120'
        | 'method_3121'
        | 'method_3122'
        | 'method_3123'
        | 'method_3124'
        | 'method_3125'
        | 'method_3126'
        | 'method_3127'
        | 'method_3128'
        | 'method_3129'
        | 'method_3130'
        | 'method_3131'
        | 'method_2693'
        | 'method_3032'
        | 'method_3033'
        | 'method_3034'
        | 'method_3037'
        | 'method_3038'
        | 'method_3132'
        | 'method_3133'
        | 'method_3134'
        | 'method_3135'
        | 'method_3136'
        | 'method_3137'
        | 'method_3138'
        | 'method_3139'
        | 'method_3140'
        | 'method_3141'
        | 'method_3142'
        | 'method_3143'
        | 'method_3144'
        | 'method_3145'
        | 'method_3146'
        | 'method_2067'
        | 'method_3147'
        | 'method_1658'
        | 'method_1659'
        | 'method_3148'
        | 'method_302'
    >;
};
BrowserRuntime.method_15(Component, IfModel);
// 854 obf: bootstrap.cbi
class IfModelMethods {
    // 854 obf: bootstrap.cbi._kau
    method_3012(this: IfModel, arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number): void {
        this.method_2620(arg0, arg1, arg2, arg3, arg4);
    }

    // 854 obf: bootstrap.cbi._kaw
    method_3016(this: IfModel): void {
        this.field_1730 = ComponentModelType.field_1895;
        this.field_3488 = -1;
        this.field_3489 = -1;
        this.field_3490 = new Float32Array(3);
        this.field_3491 = new Float32Array(3);
        this.field_3492 = 100;
        this.field_3493 = 0;
        this.field_1835 = 0;
        this.field_3494 = false;
        this.field_3495 = false;
        this.field_3496 = null;
        this.field_3497 = null;
        this.field_3498 = null;
        this.field_3499 = null;
        this.field_3500 = 0;
        this.field_3501 = 0;
        this.field_3502 = 0;
        this.field_3503 = 0;
        this.field_3504 = false;
        this.field_3505 = -1;
        this.field_3453 = -1;
        this.field_3454 = 0;
        this.field_3456 = false;
        this.field_1673 = null;
        this.field_3506 = undefined;
        this.field_3507 = new Float32Array(2);
        this.field_3508 = true;
        this.renderModel = null;
        this.sourceModel = null;
        this.field_3509 = null;
        this.field_1673 = null;
        this.field_773 = new AnimationBlender();
        this.field_3510 = null;
        this.field_3511 = null;
        this.field_3512 = null;
        this.field_3513 = -1;
    }

    // 854 obf: bootstrap.cbi._kcd
    method_3014(this: IfModel): void {
        this.method_3016();
        this.method_2621();
    }

    // 854 obf: bootstrap.cbi._kcf
    method_2699(this: IfModel, arg0: Packet, arg1: unknown, arg2: number, arg3: number): { field_1551: number; alpha: number } {
        this.field_1730 = ComponentModelType.field_1895;
        this.field_3488 = arg0.gSmart2or4null();
        const var1 = arg0.g1();
        const var2 = (var1 & 1) === 1;
        this.field_3504 = (var1 & 2) === 2;
        this.field_3494 = (var1 & 4) === 4;
        this.field_3495 = (var1 & 8) === 8;
        if (var2) {
            this.field_3491[0] = arg0.method_163();
            this.field_3491[1] = arg0.method_163();
            this.field_3490[0] = arg0.method_112();
            this.field_3490[1] = arg0.method_112();
            this.field_3490[2] = arg0.method_112();
            this.field_3492 = arg0.method_112();
        } else if (this.field_3504) {
            this.field_3491[0] = arg0.method_163();
            this.field_3491[1] = arg0.method_163();
            this.field_3491[2] = arg0.method_163();
            this.field_3490[0] = arg0.method_112();
            this.field_3490[1] = arg0.method_112();
            this.field_3490[2] = arg0.method_112();
            this.field_3492 = arg0.method_163();
        }

        this.field_3505 = arg0.gSmart2or4null();
        if (arg2 !== 0) {
            this.field_3493 = arg0.method_112();
        }
        if (arg3 !== 0) {
            this.field_1835 = arg0.method_112();
        }
        return {
            field_1551: 0,
            alpha: 255
        };
    }

    // 854 obf: bootstrap.cbi._vuw
    method_3101(this: IfModel, arg0: number): void {
        if (this.field_1730 !== arg0) {
            this.method_3139();
            this.method_3138(null);
            this.field_1730 = arg0;
        }
    }

    // 854 obf: bootstrap.cbi._jnz
    method_870(this: IfModel): number {
        return this.field_1730;
    }

    // 854 obf: bootstrap.cbi._vuy
    method_3102(this: IfModel, arg0: number): void {
        if (this.field_3488 !== arg0) {
            this.method_3139();
            this.method_3138(null);
            this.field_3488 = arg0;
        }
    }

    // 854 obf: bootstrap.cbi._vva
    method_3103(this: IfModel): number {
        return this.field_3488;
    }

    // 854 obf: bootstrap.cbi._vvb
    method_3104(this: IfModel, arg0: number): void {
        if (this.field_3489 !== arg0) {
            this.method_3139();
            this.method_3138(null);
            this.field_3489 = arg0;
        }
    }

    // 854 obf: bootstrap.cbi._vvc
    method_3105(this: IfModel): number {
        return this.field_3489;
    }

    // 854 obf: bootstrap.cbi._vve
    method_3106(this: IfModel, arg0: Float32Array): void {
        this.field_3490 = arg0;
    }

    // 854 obf: bootstrap.cbi._vvf
    method_3107(this: IfModel): Float32Array {
        return this.field_3490;
    }

    // 854 obf: bootstrap.cbi._vvh
    method_3108(this: IfModel): number {
        return this.field_3492;
    }

    // 854 obf: bootstrap.cbi._vvj
    method_3109(this: IfModel, arg0: number): void {
        this.field_3492 = arg0;
    }

    // 854 obf: bootstrap.cbi._vvk
    method_3110(this: IfModel): Float32Array {
        return this.field_3491;
    }

    // 854 obf: bootstrap.cbi._vvm
    method_3111(this: IfModel, arg0: Float32Array): void {
        this.field_3491 = arg0;
    }

    // 854 obf: bootstrap.cbi._vvo
    method_3112(this: IfModel): number {
        return this.field_3493;
    }

    // 854 obf: bootstrap.cbi._vvq
    method_3113(this: IfModel, arg0: number): void {
        this.field_3493 = arg0;
    }

    // 854 obf: bootstrap.cbi._vvs
    method_3114(this: IfModel): number {
        return this.field_1835;
    }

    // 854 obf: bootstrap.cbi._vvu
    method_3115(this: IfModel, arg0: number): void {
        this.field_1835 = arg0;
    }

    // 854 obf: bootstrap.cbi._vvw
    method_3116(this: IfModel): boolean {
        return this.field_3494;
    }

    // 854 obf: bootstrap.cbi._vvx
    method_3117(this: IfModel, arg0: boolean): void {
        this.field_3494 = arg0;
    }

    // 854 obf: bootstrap.cbi._vvz
    method_3118(this: IfModel): boolean {
        return this.field_3495;
    }

    // 854 obf: bootstrap.cbi._vwb
    method_3119(this: IfModel, arg0: number, arg1: unknown, arg2: unknown): undefined {
        if (arg0 >= field_6208) {
            return;
        }
        if (this.field_3496 === null) {
            this.field_3496 = new Array<unknown>(field_6208);
            this.field_3497 = new Array<unknown>(field_6208);
        }
        this.field_3496[arg0] = arg1;
        this.field_3497![arg0] = arg2;
        this.method_3139();
    }

    // 854 obf: bootstrap.cbi._vwd
    method_3120(this: IfModel, arg0: number, arg1: unknown, arg2: unknown): undefined {
        if (arg0 >= field_6207) {
            return;
        }
        if (this.field_3498 === null) {
            this.field_3498 = new Array<unknown>(field_6207);
            this.field_3499 = new Array<unknown>(field_6207);
        }
        this.field_3498[arg0] = arg1;
        this.field_3499![arg0] = arg2;
        this.method_3139();
    }

    // 854 obf: bootstrap.cbi._vwf
    method_3121(this: IfModel): number {
        return this.field_3500;
    }

    // 854 obf: bootstrap.cbi._vwh
    method_3122(this: IfModel, arg0: number): void {
        this.field_3500 = arg0;
    }

    // 854 obf: bootstrap.cbi._vwj
    method_3123(this: IfModel): number {
        return this.field_3501;
    }

    // 854 obf: bootstrap.cbi._vwk
    method_3124(this: IfModel, arg0: number): void {
        this.field_3501 = arg0;
    }

    // 854 obf: bootstrap.cbi._vwm
    method_3125(this: IfModel): number {
        return this.field_3502;
    }

    // 854 obf: bootstrap.cbi._vwn
    method_3126(this: IfModel, arg0: number): void {
        this.field_3502 = arg0;
    }

    // 854 obf: bootstrap.cbi._vwo
    method_3127(this: IfModel): number {
        return this.field_3503;
    }

    // 854 obf: bootstrap.cbi._vwq
    method_3128(this: IfModel, arg0: number): void {
        this.field_3503 = arg0;
    }

    // 854 obf: bootstrap.cbi._vwr
    method_3129(this: IfModel): boolean {
        return this.field_3504;
    }

    // 854 obf: bootstrap.cbi._vwt
    method_3130(this: IfModel): unknown {
        return this.field_3506;
    }

    // 854 obf: bootstrap.cbi._vwv
    method_3131(this: IfModel, arg0: unknown): void {
        if (this.field_3506 !== arg0) {
            this.method_3139();
            this.field_3506 = arg0;
        }
    }

    // 854 obf: bootstrap.cbi._hol
    method_2693(this: IfModel): number {
        return this.field_3453;
    }

    // 854 obf: bootstrap.cbi._kdg
    method_3032(this: IfModel, arg0: number): void {
        if (this.field_3453 !== arg0) {
            this.method_3139();
            this.method_3138(null);
            this.field_3453 = arg0;
        }
    }

    // 854 obf: bootstrap.cbi._kdi
    method_3033(this: IfModel): number {
        return this.field_3454;
    }

    // 854 obf: bootstrap.cbi._kdk
    method_3034(this: IfModel, arg0: number): void {
        if (this.field_3454 !== arg0) {
            this.method_3139();
            this.field_3454 = arg0;
        }
    }

    // 854 obf: bootstrap.cbi._kdp
    method_3037(this: IfModel): boolean {
        return this.field_3456;
    }

    // 854 obf: bootstrap.cbi._kdr
    method_3038(this: IfModel, arg0: boolean): void {
        this.field_3456 = arg0;
    }

    // 854 obf: bootstrap.cbi._vww
    method_3132(this: IfModel, arg0: number): void {
        if (this.field_3505 !== arg0) {
            this.field_3505 = arg0;
            this.method_3139();
        }
    }

    // 854 obf: bootstrap.cbi._vwy
    method_3133(this: IfModel): number {
        return this.field_3505;
    }

    // 854 obf: bootstrap.cbi._vwz
    method_3134(this: IfModel): Float32Array {
        return this.field_3507;
    }

    // 854 obf: bootstrap.cbi._vxb
    method_3135(this: IfModel, arg0: Float32Array): void {
        this.field_3507 = arg0;
    }

    // 854 obf: bootstrap.cbi._lej
    method_3136(this: IfModel, arg0: number): Model | null {
        const var1 = (
            this.method_2622() as {
                method_2026: () => { getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown };
            }
        )
            .method_2026()
            .getFile(Js5Archive.field_655, arg0, 0, Js5FetchPriority.field_463, Priority.HIGH);
        if (var1 === null || var1 === undefined) {
            return null;
        }
        const var2 = new (Model as (new (arg0: typeof var1) => Model) & typeof Model)(var1);
        if (var2.method_1742() < 13) {
            var2.method_1745(2);
        }
        return var2;
    }

    // 854 obf: bootstrap.cbi._vxc
    method_3137(this: IfModel, arg0?: ModelRT7 | null | undefined): void {
        if (arg0 !== null && arg0 !== undefined) {
            arg0.method_129();
        }
        if (this.field_3510 !== null && this.field_3510 !== undefined) {
            this.field_3510.method_128();
        }
        this.field_3510 = arg0;
    }

    // 854 obf: bootstrap.cbi._vxe
    method_3138(this: IfModel, arg0?: ModelRT7 | null | undefined): void {
        if (arg0 !== null && arg0 !== undefined) {
            arg0.method_129();
        }
        if (this.renderModel !== null && this.renderModel !== undefined) {
            this.renderModel.method_128();
        }
        this.renderModel = arg0;
    }

    // 854 obf: bootstrap.cbi._vxf
    method_3139(this: IfModel): void {
        this.field_3508 = true;
        this.method_3137(null);
        this.field_3511 = null;
        this.field_3512 = null;
    }

    // 854 obf: bootstrap.cbi._vxh
    method_3140(this: IfModel): void {
        this.method_3137(undefined);
        this.field_3511 = this.field_3512 = null;
    }

    // 854 obf: bootstrap.cbi._vxj
    method_3141(this: IfModel, arg0: unknown): boolean {
        if (!this.field_3508) {
            return true;
        }
        const var1 = (this.method_2622() as { method_2020: () => { method_1522: (arg0: number, arg1: number) => unknown } })
            .method_2020()
            .method_1522(Js5ConfigGroup_.field_597.field_587, this.field_3453);
        if (var1 === null) {
            return false;
        }
        this.field_3511 = (var1 as typeof var1 & { method_3149: (arg0: number, arg1: unknown) => Model | null }).method_3149(
            this.field_3454,
            this.field_3456 ? arg0 : undefined
        );
        if (this.field_3511 === null) {
            return false;
        }
        this.field_3513 = (var1 as typeof var1 & { method_3060: (arg0: number) => { getID: () => number } })
            .method_3060(this.field_3454)
            .getID();
        return true;
    }

    // 854 obf: bootstrap.cbi._vxk
    method_3142(this: IfModel): boolean {
        if (this.field_3488 === -1) {
            this.method_3140();
            return true;
        }
        if (!this.field_3508) {
            return true;
        }
        this.field_3511 = this.method_3136(this.field_3488);
        if (this.field_3511 === null) {
            return false;
        }
        if (this.field_3496 !== null) {
            (this.field_3511.method_1747 as ((arg0: number[], arg1: unknown[] | null) => void) & typeof this.field_3511.method_1747)(
                this.field_3496 as number[],
                this.field_3497
            );
        }
        if (this.field_3498 !== null) {
            (this.field_3511.method_1749 as ((arg0: number[], arg1: unknown[] | null) => void) & typeof this.field_3511.method_1749)(
                this.field_3498 as number[],
                this.field_3499
            );
        }
        this.field_3513 = this.field_3488;
        return true;
    }

    // 854 obf: bootstrap.cbi._vxm
    method_3143(this: IfModel, arg0: unknown, arg1: unknown): boolean {
        this.field_3513 = this.field_3488;
        const var1 = (this.method_2622() as { method_2020: () => { method_1522: (arg0: number, arg1: number) => unknown } })
            .method_2020()
            .method_1522(Js5ConfigGroup_.field_596.field_587, this.field_3488);
        if (var1 === null) {
            return false;
        }
        if (this.field_1730 === ComponentModelType.field_1896) {
            this.method_3137(
                (var1 as typeof var1 & { method_2066: (arg0: unknown, arg1: unknown) => ModelRT7 | null | undefined }).method_2066(
                    arg0,
                    this.field_3506
                )
            );
            if (this.field_3510 === null) {
                return false;
            }
            if (this.field_3508) {
                this.field_3511 = (var1 as typeof var1 & { method_2065: (arg0: unknown) => Model | null }).method_2065(this.field_3506);
            }
        } else {
            this.method_3137(
                (
                    var1 as typeof var1 & {
                        method_2064: (arg0: unknown, arg1: unknown, arg2: number, arg3: unknown) => ModelRT7 | null | undefined;
                    }
                ).method_2064(arg0, arg1, AssetPriority.field_1492, this.field_3506)
            );
            if (this.field_3510 === null) {
                return false;
            }
            if (this.field_3508) {
                this.field_3511 = (
                    var1 as typeof var1 & { method_2063: (arg0: unknown, arg1: unknown, arg2: number, arg3: unknown) => Model | null }
                ).method_2063(arg0, arg1, AssetPriority.field_1492, this.field_3506);
            }
        }
        if (!this.field_3508) {
            this.method_3138(this.field_3510);
            this.method_3137(null);
        }
        return true;
    }

    // 854 obf: bootstrap.cbi._vxn
    method_3144(
        this: IfModel,
        arg0: unknown,
        arg1: {
            // 854 obf: bootstrap._vnp
            method_3098: () => {
                method_2063: () => Model | null;
                method_2066: (arg0: unknown) => ModelRT7 | null | undefined;
                method_2065: (arg0?: { field_3487: unknown }[]) => Model | null;
                method_3099: (arg0: AnimationWrapper | null) => void;
                method_3100: () => void;
                method_2064: (arg0: unknown) => ModelRT7 | null | undefined;
            };
        }
    ): boolean {
        const var1 = arg1.method_3098();
        if (var1 === null) {
            return false;
        }
        const var2 = var1.method_2063();
        if (var2 === null) {
            return false;
        }
        const var3 = var2.method_1636();
        if (var3 !== this.field_3513) {
            this.field_3508 = true;
            this.field_3513 = var3;
        }
        if (this.field_1730 === ComponentModelType.field_1897) {
            this.method_3137(var1.method_2066(arg0));
            if (this.field_3510 === null) {
                return false;
            }
            if (this.field_3508) {
                this.field_3511 = var1.method_2065();
                if (this.field_3511 === null) {
                    return false;
                }
            }
        } else if (this.field_1730 === ComponentModelType.field_1898) {
            if (this.field_3509 !== null) {
                var1.method_3099(this.field_3509);
            } else {
                var1.method_3100();
            }
            this.method_3137(var1.method_2064(arg0));
            if (this.field_3510 === null) {
                return false;
            }
            if (this.field_3508) {
                this.field_3511 = var1.method_2063();
                if (this.field_3511 === null) {
                    return false;
                }
            }
        } else {
            this.field_3513 |= this.field_3489 << 16;
            if (!this.field_3508) {
                return true;
            }
            const var4 = this.field_3488 >>> 16;
            const var5 = this.field_3488 & 65535;
            const var6 = this.field_3489;
            field_6206[0].field_3487 = var4;
            field_6206[1].field_3487 = var5;
            field_6206[2].field_3487 = var6;
            this.field_3511 = var1.method_2065(field_6206);
            if (this.field_3511 === null) {
                return false;
            }
        }

        if (!this.field_3508) {
            this.method_3138(this.field_3510);
            this.method_3137(null);
        }
        return true;
    }

    // 854 obf: bootstrap.cbi._vxp
    method_3145(this: IfModel, arg0: unknown): boolean {
        if (!this.field_3508) {
            return true;
        }
        const var1 = (this.method_2622() as { method_2020: () => { method_1522: (arg0: number, arg1: number) => unknown } })
            .method_2020()
            .method_1522(Js5ConfigGroup_.field_597.field_587, this.field_3488);
        if (var1 === null) {
            return false;
        }
        this.field_3511 = (var1 as typeof var1 & { method_3149: (arg0: number, arg1: unknown) => Model | null }).method_3149(10, arg0);
        if (this.field_3511 === null) {
            return false;
        }
        this.field_3513 = (var1 as typeof var1 & { method_3060: (arg0: number) => { getID: () => number } }).method_3060(10).getID();
        return true;
    }

    // 854 obf: bootstrap.cbi._vxr
    method_3146(
        this: IfModel,
        arg0: {
            // 854 obf: bootstrap._qom
            getInventory: (arg0: number, arg1: boolean) => { method_2063: (arg0: boolean, arg1: undefined) => unknown };
        },
        arg1: unknown
    ): boolean {
        if (!this.field_3508) {
            return true;
        }
        const var1 = arg0.getInventory(this.field_3488, false);
        if ((this as IfModel & { inventory: unknown }).inventory === null) {
            this.method_3140();
            return true;
        }
        this.field_3511 = (
            var1.method_2063 as ((arg0: boolean, arg1: unknown) => ReturnType<typeof var1.method_2063>) & typeof var1.method_2063
        )(this.field_1730 === ComponentModelType.field_1902, this.field_3456 ? arg1 : undefined) as Model | null;
        if (this.field_3511 === null) {
            return false;
        }
        this.field_3513 = this.field_3488 | ((this.field_1730 === ComponentModelType.field_1902 ? 1 : 0) << 16);
        return true;
    }

    // 854 obf: bootstrap.cbi._lem
    method_2067(
        this: IfModel,
        arg0: typeof RT7Core | undefined,
        arg1: unknown,
        arg2: typeof InventoryManager,
        arg3: PlayerEntity,
        arg4: unknown
    ): ModelRT7 | null | undefined {
        const var1 = arg3?.method_3098();
        if (this.field_3453 !== -1) {
            if (!this.method_3141(var1)) {
                return this.renderModel;
            }
        } else {
            const selector = this.field_1730;
            if (selector === ComponentModelType.field_1895) {
                if (!this.method_3142()) {
                    return this.renderModel;
                }
            } else if (selector === ComponentModelType.field_1896 || selector === ComponentModelType.field_1899) {
                if (!this.method_3143(arg0, arg1)) {
                    return this.renderModel;
                }
            } else if (selector === ComponentModelType.field_1897 || selector === ComponentModelType.field_1898 || selector === ComponentModelType.field_1900) {
                if (!this.method_3144(arg0, arg3)) {
                    return this.renderModel;
                }
            } else if (selector === ComponentModelType.field_1044) {
                if (!this.method_3145(var1)) {
                    return this.renderModel;
                }
            } else if (selector === ComponentModelType.field_1901 || selector === ComponentModelType.field_1902) {
                if (!this.method_3146(arg2, var1)) {
                    return this.renderModel;
                }
            } else {
                this.method_3140();
                return undefined;
            }
        }
        if (this.field_3508) {
            let var2 = false;
            if (this.field_3511 !== undefined && this.field_3511 !== null) {
                if (this.field_3505 !== -1 && !this.method_3147(arg1, this.field_3513, arg4)) {
                    return this.renderModel;
                }
                if (this.field_3510 === null) {
                    this.method_3137(new ModelRT7(this.field_3511, undefined, arg0));
                }
                if (this.field_3510!.method_910() !== undefined) {
                    if (this.field_1673 === null) {
                        this.field_1673 = new ParticleSystem({ field_261: arg0 });
                    }
                } else {
                    var2 = true;
                }
            } else {
                var2 = true;
            }
            if (var2 && this.field_1673 !== null) {
                this.field_1673.method_302();
                this.field_1673 = null;
            }
            this.field_3508 = false;
            this.method_3138(this.field_3510);
            this.sourceModel = this.field_3511;
            this.field_3509 = this.field_3512;
            this.method_3137(null);
            this.field_3511 = null;
            this.field_3512 = null;
        }
        return this.renderModel;
    }

    // 854 obf: bootstrap.cbi._vxs
    method_3147(this: IfModel, arg0: unknown, arg1: number, arg2: unknown): boolean {
        if (this.field_3512 === null) {
            this.field_3512 = new (
                AnimationWrapper as (new (arg0: { id: number; field_1662: unknown }) => AnimationWrapper) & typeof AnimationWrapper
            )({
                id: this.field_3505,
                field_1662: (this.method_2622() as { method_2020: () => unknown }).method_2020()
            });
        }
        if (this.field_3511 === null || arg1 === -1) {
            return false;
        } else {
            return (
                this.field_3512.method_1616 as ((
                    arg0_2: unknown,
                    arg1: typeof arg0,
                    arg2_2: number,
                    arg3: number,
                    arg4: Model,
                    arg5: typeof arg2
                ) => boolean) &
                    typeof this.field_3512.method_1616
            )(
                (this.method_2622() as { method_2020: () => unknown }).method_2020(),
                arg0,
                AssetPriority.field_317,
                arg1,
                this.field_3511,
                arg2
            );
        }
    }

    // 854 obf: bootstrap.cbi._mel
    method_1658(this: IfModel, arg0: unknown): AnimationBlender | null {
        if (this.field_3509 === null || !this.field_3509.method_587()) {
            return null;
        }
        if (this.field_3509.method_789()) {
            (this.field_3509.method_1620 as ((arg0_2: typeof arg0) => void) & typeof this.field_3509.method_1620)(arg0);
        }
        (this.field_3509.method_87 as ((arg0_2: typeof arg0) => void) & typeof this.field_3509.method_87)(arg0);
        this.field_3509.method_794(this.field_773, false);
        return this.field_773;
    }

    // 854 obf: bootstrap.cbi._men
    method_1659(this: IfModel, arg0: Float32Array | number[], arg1: unknown): undefined {
        if (this.field_1673 === null || this.renderModel === null || this.renderModel === undefined) {
            return;
        }
        if (this.field_3509 !== null) {
            this.field_3509.method_794(this.field_773, false);
            (
                this.renderModel.method_934 as ((arg0_2: ParticleSystem, arg1: typeof arg0, arg2: AnimationBlender) => void) &
                    typeof this.renderModel.method_934
            )(this.field_1673, arg0, this.field_773);
        } else {
            (
                this.renderModel.method_934 as ((arg0_2: ParticleSystem, arg1: typeof arg0, arg2: null) => void) &
                    typeof this.renderModel.method_934
            )(this.field_1673, arg0, null);
        }
        (this.field_1673.mainDraw as ((arg0: typeof arg1) => void) & typeof this.field_1673.mainDraw)(arg1);
    }

    // 854 obf: bootstrap.cbi._vxu
    method_3148(this: IfModel, arg0: unknown): void {
        if (this.field_3509 !== null) {
            (this.field_3509.method_1620 as ((arg0_2: typeof arg0) => void) & typeof this.field_3509.method_1620)(arg0);
        }
    }

    // 854 obf: bootstrap.cbi._jl
    method_302(this: IfModel): void {
        this.method_3138(null);
        this.method_3137(null);
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(IfModel.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
