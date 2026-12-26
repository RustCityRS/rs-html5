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

// 783 obf: bootstrap.bgt
export interface IfModel extends Component {
    // 783 obf: bootstrap.bgt._jqf
    method_2975(arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number): void;

    // 783 obf: bootstrap.bgt._jqg
    method_2976(): void;

    // 783 obf: bootstrap.bgt._jrr
    method_2977(): void;

    // 783 obf: bootstrap.bgt._jrt
    method_277(arg0: Packet, arg1: unknown, arg2: number, arg3: number): { field_191: number; alpha: number };

    // 783 obf: bootstrap.bgt._ugq
    method_2824(arg0: number): void;

    // 783 obf: bootstrap.bgt._jdh
    method_1135(): number;

    // 783 obf: bootstrap.bgt._ugs
    method_2823(arg0: number): void;

    // 783 obf: bootstrap.bgt._ugt
    method_3202(): number;

    // 783 obf: bootstrap.bgt._ugv
    method_2825(arg0: number): void;

    // 783 obf: bootstrap.bgt._ugx
    method_3203(): number;

    // 783 obf: bootstrap.bgt._ugy
    method_3204(arg0: Float32Array): void;

    // 783 obf: bootstrap.bgt._ugz
    method_2828(): Float32Array;

    // 783 obf: bootstrap.bgt._uha
    method_2831(): number;

    // 783 obf: bootstrap.bgt._uhc
    method_2829(arg0: number): void;

    // 783 obf: bootstrap.bgt._uhe
    method_3205(): Float32Array;

    // 783 obf: bootstrap.bgt._uhf
    method_3206(arg0: Float32Array): void;

    // 783 obf: bootstrap.bgt._uhh
    method_2830(): number;

    // 783 obf: bootstrap.bgt._uhi
    method_3207(arg0: number): void;

    // 783 obf: bootstrap.bgt._uhk
    method_3208(): number;

    // 783 obf: bootstrap.bgt._uhm
    method_3209(arg0: number): void;

    // 783 obf: bootstrap.bgt._uho
    method_3210(): boolean;

    // 783 obf: bootstrap.bgt._uhp
    method_3211(arg0: boolean): void;

    // 783 obf: bootstrap.bgt._uhq
    method_3212(): boolean;

    // 783 obf: bootstrap.bgt._uhr
    method_2838(arg0: number, arg1: unknown, arg2: unknown): undefined;

    // 783 obf: bootstrap.bgt._uhs
    method_2837(arg0: number, arg1: unknown, arg2: unknown): undefined;

    // 783 obf: bootstrap.bgt._uht
    method_3213(): number;

    // 783 obf: bootstrap.bgt._uhu
    method_3214(arg0: number): void;

    // 783 obf: bootstrap.bgt._uhw
    method_3215(): number;

    // 783 obf: bootstrap.bgt._uhx
    method_3216(arg0: number): void;

    // 783 obf: bootstrap.bgt._uhy
    method_3217(): number;

    // 783 obf: bootstrap.bgt._uia
    method_3218(arg0: number): void;

    // 783 obf: bootstrap.bgt._uib
    method_3219(): number;

    // 783 obf: bootstrap.bgt._uie
    method_3220(arg0: number): void;

    // 783 obf: bootstrap.bgt._uig
    method_3221(): boolean;

    // 783 obf: bootstrap.bgt._uih
    method_3222(): unknown;

    // 783 obf: bootstrap.bgt._uij
    method_2826(arg0: unknown): void;

    // 783 obf: bootstrap.bgt._hia
    method_270(): number;

    // 783 obf: bootstrap.bgt._jst
    method_2833(arg0: number): void;

    // 783 obf: bootstrap.bgt._jsu
    method_2552(): number;

    // 783 obf: bootstrap.bgt._jsv
    method_2834(arg0: number): void;

    // 783 obf: bootstrap.bgt._jta
    method_2994(): boolean;

    // 783 obf: bootstrap.bgt._jtc
    method_2995(arg0: boolean): void;

    // 783 obf: bootstrap.bgt._uil
    method_2827(arg0: number): void;

    // 783 obf: bootstrap.bgt._uin
    method_3223(): number;

    // 783 obf: bootstrap.bgt._uio
    method_2832(): Float32Array;

    // 783 obf: bootstrap.bgt._uiq
    method_3224(arg0: Float32Array): void;

    // 783 obf: bootstrap.bgt._krh
    method_3225(arg0: number): Model | null;

    // 783 obf: bootstrap.bgt._uir
    method_3226(arg0?: ModelRT7 | null | undefined): void;

    // 783 obf: bootstrap.bgt._uit
    method_3227(arg0?: ModelRT7 | null | undefined): void;

    // 783 obf: bootstrap.bgt._uiu
    method_3228(): void;

    // 783 obf: bootstrap.bgt._uiw
    method_3229(): void;

    // 783 obf: bootstrap.bgt._uix
    method_3230(arg0: unknown): boolean;

    // 783 obf: bootstrap.bgt._uiy
    method_3231(): boolean;

    // 783 obf: bootstrap.bgt._uiz
    method_3232(arg0: unknown, arg1: unknown): boolean;

    // 783 obf: bootstrap.bgt._ujb
    method_3233(arg0: unknown, arg1: PlayerEntity): boolean;

    // 783 obf: bootstrap.bgt._ujd
    method_3234(arg0: unknown): boolean;

    // 783 obf: bootstrap.bgt._uje
    method_3235(arg0: typeof InventoryManager, arg1: unknown): boolean;

    // 783 obf: bootstrap.bgt._krm
    method_1891(
        arg0: typeof RT7Core | undefined,
        arg1: unknown,
        arg2: typeof InventoryManager,
        arg3: PlayerEntity,
        arg4: unknown
    ): ModelRT7 | null | undefined;

    // 783 obf: bootstrap.bgt._ujf
    method_3236(arg0: unknown, arg1: number, arg2: unknown): boolean;

    // 783 obf: bootstrap.bgt._lpc
    method_2073(arg0: unknown): AnimationBlender | null;

    // 783 obf: bootstrap.bgt._lpd
    method_2074(arg0: unknown, arg1: unknown): undefined;

    // 783 obf: bootstrap.bgt._ujg
    method_3237(arg0: unknown): void;

    // 783 obf: bootstrap.bgt._it
    method_68(): void;
    // 783 obf: bootstrap.bgt._jae
    field_1780: number;
    // 783 obf: bootstrap.bgt._ufa
    field_3479: number;
    // 783 obf: bootstrap.bgt._ufb
    field_3480: number;
    // 783 obf: bootstrap.bgt._ufd
    field_3481: Float32Array;
    // 783 obf: bootstrap.bgt._ufe
    field_3482: Float32Array;
    // 783 obf: bootstrap.bgt._uff
    field_3483: number;
    // 783 obf: bootstrap.bgt._ufg
    field_3484: number;
    // 783 obf: bootstrap.bgt._ike
    field_2674: number;
    // 783 obf: bootstrap.bgt._ufi
    field_3485: boolean;
    // 783 obf: bootstrap.bgt._ufk
    field_3486: boolean;
    // 783 obf: bootstrap.bgt._ufl
    field_3487: unknown[] | null;
    // 783 obf: bootstrap.bgt._ufn
    field_3488: unknown[] | null;
    // 783 obf: bootstrap.bgt._ufo
    field_3489: unknown[] | null;
    // 783 obf: bootstrap.bgt._ufq
    field_3490: unknown[] | null;
    // 783 obf: bootstrap.bgt._ufs
    field_3491: number;
    // 783 obf: bootstrap.bgt._ufu
    field_3492: number;
    // 783 obf: bootstrap.bgt._ufw
    field_3493: number;
    // 783 obf: bootstrap.bgt._ufx
    field_3494: number;
    // 783 obf: bootstrap.bgt._ufy
    field_3495: boolean;
    // 783 obf: bootstrap.bgt._ufz
    field_3496: number;
    // 783 obf: bootstrap.bgt._jqw
    field_3292: number;
    // 783 obf: bootstrap.bgt._jqy
    field_3293: number;
    // 783 obf: bootstrap.bgt._jrd
    field_3295: boolean;
    // 783 obf: bootstrap.bgt._jin
    field_2333: ParticleSystem | null;
    // 783 obf: bootstrap.bgt._ugb
    field_3497: unknown;
    // 783 obf: bootstrap.bgt._ugd
    field_3498: Float32Array;
    // 783 obf: bootstrap.bgt._uge
    field_3499: boolean;
    // 783 obf: bootstrap.bgt._nj
    renderModel: ModelRT7 | null | undefined;
    // 783 obf: bootstrap.bgt._no
    sourceModel: Model | null;
    // 783 obf: bootstrap.bgt._ugg
    field_3500: AnimationWrapper | null;
    // 783 obf: bootstrap.bgt._foa
    field_1252: AnimationBlender;
    // 783 obf: bootstrap.bgt._ugi
    field_3501: ModelRT7 | null | undefined;
    // 783 obf: bootstrap.bgt._ugk
    field_3502: Model | null;
    // 783 obf: bootstrap.bgt._ugm
    field_3503: AnimationWrapper | null;
    // 783 obf: bootstrap.bgt._ugo
    field_3504: number;
}

// 783 obf: bootstrap.bgt

// Candidate method: _jrt = decodeSpecific

// 783 obf: bootstrap.bgt.c
const field_5952 = [
    {
        // 783 obf: bootstrap.bgt._pbs
        field_2884: -1
    },
    {
        // 783 obf: bootstrap.bgt._pbs
        field_2884: -1
    },
    {
        // 783 obf: bootstrap.bgt._pbs
        field_2884: -1
    }
];
// 783 obf: bootstrap.bgt.d
const field_5953 = 5;
// 783 obf: bootstrap.bgt.a
const field_5954 = 5;

// 783 obf: bootstrap.bgt.<init>
// 783 obf: bootstrap.bgt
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
    this.method_2976();
    BrowserRuntime.method_16(this, Component, arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9 as (arg0: number) => void, arg10);
} as {
    // 783 obf: bootstrap.bgt.<init>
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

    // 783 obf: bootstrap.bgt.<init>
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
    // 783 obf: bootstrap.bgt.prototype
    prototype: Pick<
        IfModel,
        | 'method_2975'
        | 'method_2976'
        | 'method_2977'
        | 'method_277'
        | 'method_2824'
        | 'method_1135'
        | 'method_2823'
        | 'method_3202'
        | 'method_2825'
        | 'method_3203'
        | 'method_3204'
        | 'method_2828'
        | 'method_2831'
        | 'method_2829'
        | 'method_3205'
        | 'method_3206'
        | 'method_2830'
        | 'method_3207'
        | 'method_3208'
        | 'method_3209'
        | 'method_3210'
        | 'method_3211'
        | 'method_3212'
        | 'method_2838'
        | 'method_2837'
        | 'method_3213'
        | 'method_3214'
        | 'method_3215'
        | 'method_3216'
        | 'method_3217'
        | 'method_3218'
        | 'method_3219'
        | 'method_3220'
        | 'method_3221'
        | 'method_3222'
        | 'method_2826'
        | 'method_270'
        | 'method_2833'
        | 'method_2552'
        | 'method_2834'
        | 'method_2994'
        | 'method_2995'
        | 'method_2827'
        | 'method_3223'
        | 'method_2832'
        | 'method_3224'
        | 'method_3225'
        | 'method_3226'
        | 'method_3227'
        | 'method_3228'
        | 'method_3229'
        | 'method_3230'
        | 'method_3231'
        | 'method_3232'
        | 'method_3233'
        | 'method_3234'
        | 'method_3235'
        | 'method_1891'
        | 'method_3236'
        | 'method_2073'
        | 'method_2074'
        | 'method_3237'
        | 'method_68'
    >;
};
BrowserRuntime.method_15(Component, IfModel);
// 783 obf: bootstrap.bgt
class IfModelMethods {
    // 783 obf: bootstrap.bgt._jqf
    method_2975(this: IfModel, arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number): void {
        this.method_192(arg0, arg1, arg2, arg3, arg4);
    }

    // 783 obf: bootstrap.bgt._jqg
    method_2976(this: IfModel): void {
        this.field_1780 = ComponentModelType.field_76;
        this.field_3479 = -1;
        this.field_3480 = -1;
        this.field_3481 = new Float32Array(3);
        this.field_3482 = new Float32Array(3);
        this.field_3483 = 100;
        this.field_3484 = 0;
        this.field_2674 = 0;
        this.field_3485 = false;
        this.field_3486 = false;
        this.field_3487 = null;
        this.field_3488 = null;
        this.field_3489 = null;
        this.field_3490 = null;
        this.field_3491 = 0;
        this.field_3492 = 0;
        this.field_3493 = 0;
        this.field_3494 = 0;
        this.field_3495 = false;
        this.field_3496 = -1;
        this.field_3292 = -1;
        this.field_3293 = 0;
        this.field_3295 = false;
        this.field_2333 = null;
        this.field_3497 = undefined;
        this.field_3498 = new Float32Array(2);
        this.field_3499 = true;
        this.renderModel = null;
        this.sourceModel = null;
        this.field_3500 = null;
        this.field_2333 = null;
        this.field_1252 = new AnimationBlender();
        this.field_3501 = null;
        this.field_3502 = null;
        this.field_3503 = null;
        this.field_3504 = -1;
    }

    // 783 obf: bootstrap.bgt._jrr
    method_2977(this: IfModel): void {
        this.method_2976();
        this.method_193();
    }

    // 783 obf: bootstrap.bgt._jrt
    method_277(this: IfModel, arg0: Packet, arg1: unknown, arg2: number, arg3: number): { field_191: number; alpha: number } {
        this.field_1780 = ComponentModelType.field_76;
        this.field_3479 = arg0.gSmart2or4null();
        const var1 = arg0.g1();
        const var2 = (var1 & 1) === 1;
        this.field_3495 = (var1 & 2) === 2;
        this.field_3485 = (var1 & 4) === 4;
        this.field_3486 = (var1 & 8) === 8;
        if (var2) {
            this.field_3482[0] = arg0.method_188();
            this.field_3482[1] = arg0.method_188();
            this.field_3481[0] = arg0.method_171();
            this.field_3481[1] = arg0.method_171();
            this.field_3481[2] = arg0.method_171();
            this.field_3483 = arg0.method_171();
        } else if (this.field_3495) {
            this.field_3482[0] = arg0.method_188();
            this.field_3482[1] = arg0.method_188();
            this.field_3482[2] = arg0.method_188();
            this.field_3481[0] = arg0.method_171();
            this.field_3481[1] = arg0.method_171();
            this.field_3481[2] = arg0.method_171();
            this.field_3483 = arg0.method_188();
        }

        this.field_3496 = arg0.gSmart2or4null();
        if (arg2 !== 0) {
            this.field_3484 = arg0.method_171();
        }
        if (arg3 !== 0) {
            this.field_2674 = arg0.method_171();
        }
        return {
            field_191: 0,
            alpha: 255
        };
    }

    // 783 obf: bootstrap.bgt._ugq
    method_2824(this: IfModel, arg0: number): void {
        if (this.field_1780 !== arg0) {
            this.method_3228();
            this.method_3227(null);
            this.field_1780 = arg0;
        }
    }

    // 783 obf: bootstrap.bgt._jdh
    method_1135(this: IfModel): number {
        return this.field_1780;
    }

    // 783 obf: bootstrap.bgt._ugs
    method_2823(this: IfModel, arg0: number): void {
        if (this.field_3479 !== arg0) {
            this.method_3228();
            this.method_3227(null);
            this.field_3479 = arg0;
        }
    }

    // 783 obf: bootstrap.bgt._ugt
    method_3202(this: IfModel): number {
        return this.field_3479;
    }

    // 783 obf: bootstrap.bgt._ugv
    method_2825(this: IfModel, arg0: number): void {
        if (this.field_3480 !== arg0) {
            this.method_3228();
            this.method_3227(null);
            this.field_3480 = arg0;
        }
    }

    // 783 obf: bootstrap.bgt._ugx
    method_3203(this: IfModel): number {
        return this.field_3480;
    }

    // 783 obf: bootstrap.bgt._ugy
    method_3204(this: IfModel, arg0: Float32Array): void {
        this.field_3481 = arg0;
    }

    // 783 obf: bootstrap.bgt._ugz
    method_2828(this: IfModel): Float32Array {
        return this.field_3481;
    }

    // 783 obf: bootstrap.bgt._uha
    method_2831(this: IfModel): number {
        return this.field_3483;
    }

    // 783 obf: bootstrap.bgt._uhc
    method_2829(this: IfModel, arg0: number): void {
        this.field_3483 = arg0;
    }

    // 783 obf: bootstrap.bgt._uhe
    method_3205(this: IfModel): Float32Array {
        return this.field_3482;
    }

    // 783 obf: bootstrap.bgt._uhf
    method_3206(this: IfModel, arg0: Float32Array): void {
        this.field_3482 = arg0;
    }

    // 783 obf: bootstrap.bgt._uhh
    method_2830(this: IfModel): number {
        return this.field_3484;
    }

    // 783 obf: bootstrap.bgt._uhi
    method_3207(this: IfModel, arg0: number): void {
        this.field_3484 = arg0;
    }

    // 783 obf: bootstrap.bgt._uhk
    method_3208(this: IfModel): number {
        return this.field_2674;
    }

    // 783 obf: bootstrap.bgt._uhm
    method_3209(this: IfModel, arg0: number): void {
        this.field_2674 = arg0;
    }

    // 783 obf: bootstrap.bgt._uho
    method_3210(this: IfModel): boolean {
        return this.field_3485;
    }

    // 783 obf: bootstrap.bgt._uhp
    method_3211(this: IfModel, arg0: boolean): void {
        this.field_3485 = arg0;
    }

    // 783 obf: bootstrap.bgt._uhq
    method_3212(this: IfModel): boolean {
        return this.field_3486;
    }

    // 783 obf: bootstrap.bgt._uhr
    method_2838(this: IfModel, arg0: number, arg1: unknown, arg2: unknown): undefined {
        if (arg0 >= field_5954) {
            return;
        }
        if (this.field_3487 === null) {
            this.field_3487 = new Array<unknown>(field_5954);
            this.field_3488 = new Array<unknown>(field_5954);
        }
        this.field_3487[arg0] = arg1;
        this.field_3488![arg0] = arg2;
        this.method_3228();
    }

    // 783 obf: bootstrap.bgt._uhs
    method_2837(this: IfModel, arg0: number, arg1: unknown, arg2: unknown): undefined {
        if (arg0 >= field_5953) {
            return;
        }
        if (this.field_3489 === null) {
            this.field_3489 = new Array<unknown>(field_5953);
            this.field_3490 = new Array<unknown>(field_5953);
        }
        this.field_3489[arg0] = arg1;
        this.field_3490![arg0] = arg2;
        this.method_3228();
    }

    // 783 obf: bootstrap.bgt._uht
    method_3213(this: IfModel): number {
        return this.field_3491;
    }

    // 783 obf: bootstrap.bgt._uhu
    method_3214(this: IfModel, arg0: number): void {
        this.field_3491 = arg0;
    }

    // 783 obf: bootstrap.bgt._uhw
    method_3215(this: IfModel): number {
        return this.field_3492;
    }

    // 783 obf: bootstrap.bgt._uhx
    method_3216(this: IfModel, arg0: number): void {
        this.field_3492 = arg0;
    }

    // 783 obf: bootstrap.bgt._uhy
    method_3217(this: IfModel): number {
        return this.field_3493;
    }

    // 783 obf: bootstrap.bgt._uia
    method_3218(this: IfModel, arg0: number): void {
        this.field_3493 = arg0;
    }

    // 783 obf: bootstrap.bgt._uib
    method_3219(this: IfModel): number {
        return this.field_3494;
    }

    // 783 obf: bootstrap.bgt._uie
    method_3220(this: IfModel, arg0: number): void {
        this.field_3494 = arg0;
    }

    // 783 obf: bootstrap.bgt._uig
    method_3221(this: IfModel): boolean {
        return this.field_3495;
    }

    // 783 obf: bootstrap.bgt._uih
    method_3222(this: IfModel): unknown {
        return this.field_3497;
    }

    // 783 obf: bootstrap.bgt._uij
    method_2826(this: IfModel, arg0: unknown): void {
        if (this.field_3497 !== arg0) {
            this.method_3228();
            this.field_3497 = arg0;
        }
    }

    // 783 obf: bootstrap.bgt._hia
    method_270(this: IfModel): number {
        return this.field_3292;
    }

    // 783 obf: bootstrap.bgt._jst
    method_2833(this: IfModel, arg0: number): void {
        if (this.field_3292 !== arg0) {
            this.method_3228();
            this.method_3227(null);
            this.field_3292 = arg0;
        }
    }

    // 783 obf: bootstrap.bgt._jsu
    method_2552(this: IfModel): number {
        return this.field_3293;
    }

    // 783 obf: bootstrap.bgt._jsv
    method_2834(this: IfModel, arg0: number): void {
        if (this.field_3293 !== arg0) {
            this.method_3228();
            this.field_3293 = arg0;
        }
    }

    // 783 obf: bootstrap.bgt._jta
    method_2994(this: IfModel): boolean {
        return this.field_3295;
    }

    // 783 obf: bootstrap.bgt._jtc
    method_2995(this: IfModel, arg0: boolean): void {
        this.field_3295 = arg0;
    }

    // 783 obf: bootstrap.bgt._uil
    method_2827(this: IfModel, arg0: number): void {
        if (this.field_3496 !== arg0) {
            this.field_3496 = arg0;
            this.method_3228();
        }
    }

    // 783 obf: bootstrap.bgt._uin
    method_3223(this: IfModel): number {
        return this.field_3496;
    }

    // 783 obf: bootstrap.bgt._uio
    method_2832(this: IfModel): Float32Array {
        return this.field_3498;
    }

    // 783 obf: bootstrap.bgt._uiq
    method_3224(this: IfModel, arg0: Float32Array): void {
        this.field_3498 = arg0;
    }

    // 783 obf: bootstrap.bgt._krh
    method_3225(this: IfModel, arg0: number): Model | null {
        const var1 = (
            this.method_194() as {
                method_1844: () => { getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown };
            }
        )
            .method_1844()
            .getFile(Js5Archive.field_996, arg0, 0, Js5FetchPriority.field_393, Priority.HIGH);
        if (var1 === null || var1 === undefined) {
            return null;
        }
        const var2 = new (Model as (new (arg0: typeof var1) => Model) & typeof Model)(var1);
        if (var2.method_1819() < 13) {
            var2.method_1823(2);
        }
        return var2;
    }

    // 783 obf: bootstrap.bgt._uir
    method_3226(this: IfModel, arg0?: ModelRT7 | null | undefined): void {
        if (arg0 !== null && arg0 !== undefined) {
            arg0.method_65();
        }
        if (this.field_3501 !== null && this.field_3501 !== undefined) {
            this.field_3501.method_66();
        }
        this.field_3501 = arg0;
    }

    // 783 obf: bootstrap.bgt._uit
    method_3227(this: IfModel, arg0?: ModelRT7 | null | undefined): void {
        if (arg0 !== null && arg0 !== undefined) {
            arg0.method_65();
        }
        if (this.renderModel !== null && this.renderModel !== undefined) {
            this.renderModel.method_66();
        }
        this.renderModel = arg0;
    }

    // 783 obf: bootstrap.bgt._uiu
    method_3228(this: IfModel): void {
        this.field_3499 = true;
        this.method_3226(null);
        this.field_3502 = null;
        this.field_3503 = null;
    }

    // 783 obf: bootstrap.bgt._uiw
    method_3229(this: IfModel): void {
        this.method_3226(undefined);
        this.field_3502 = this.field_3503 = null;
    }

    // 783 obf: bootstrap.bgt._uix
    method_3230(this: IfModel, arg0: unknown): boolean {
        if (!this.field_3499) {
            return true;
        }
        const var1 = (this.method_194() as { method_1838: () => { method_2019: (arg0: number, arg1: number) => unknown } })
            .method_1838()
            .method_2019(Js5ConfigGroup_.field_1126.field_634, this.field_3292);
        if (var1 === null) {
            return false;
        }
        this.field_3502 = (var1 as typeof var1 & { method_3238: (arg0: number, arg1: unknown) => Model | null }).method_3238(
            this.field_3293,
            this.field_3295 ? arg0 : undefined
        );
        if (this.field_3502 === null) {
            return false;
        }
        this.field_3504 = (var1 as typeof var1 & { method_3015: (arg0: number) => { getID: () => number } })
            .method_3015(this.field_3293)
            .getID();
        return true;
    }

    // 783 obf: bootstrap.bgt._uiy
    method_3231(this: IfModel): boolean {
        if (this.field_3479 === -1) {
            this.method_3229();
            return true;
        }
        if (!this.field_3499) {
            return true;
        }
        this.field_3502 = this.method_3225(this.field_3479);
        if (this.field_3502 === null) {
            return false;
        }
        if (this.field_3487 !== null) {
            (this.field_3502.method_1825 as ((arg0: number[], arg1: unknown[] | null) => void) & typeof this.field_3502.method_1825)(
                this.field_3487 as number[],
                this.field_3488
            );
        }
        if (this.field_3489 !== null) {
            (this.field_3502.method_1827 as ((arg0: number[], arg1: unknown[] | null) => void) & typeof this.field_3502.method_1827)(
                this.field_3489 as number[],
                this.field_3490
            );
        }
        this.field_3504 = this.field_3479;
        return true;
    }

    // 783 obf: bootstrap.bgt._uiz
    method_3232(this: IfModel, arg0: unknown, arg1: unknown): boolean {
        this.field_3504 = this.field_3479;
        const var1 = (this.method_194() as { method_1838: () => { method_2019: (arg0: number, arg1: number) => unknown } })
            .method_1838()
            .method_2019(Js5ConfigGroup_.field_1125.field_634, this.field_3479);
        if (var1 === null) {
            return false;
        }
        if (this.field_1780 === ComponentModelType.field_3472) {
            this.method_3226(
                (var1 as typeof var1 & { method_1890: (arg0: unknown, arg1: unknown) => ModelRT7 | null | undefined }).method_1890(
                    arg0,
                    this.field_3497
                )
            );
            if (this.field_3501 === null) {
                return false;
            }
            if (this.field_3499) {
                this.field_3502 = (var1 as typeof var1 & { method_1889: (arg0: unknown) => Model | null }).method_1889(this.field_3497);
            }
        } else {
            this.method_3226(
                (
                    var1 as typeof var1 & {
                        method_1888: (arg0: unknown, arg1: unknown, arg2: number, arg3: unknown) => ModelRT7 | null | undefined;
                    }
                ).method_1888(arg0, arg1, AssetPriority.field_2246, this.field_3497)
            );
            if (this.field_3501 === null) {
                return false;
            }
            if (this.field_3499) {
                this.field_3502 = (
                    var1 as typeof var1 & { method_1887: (arg0: unknown, arg1: unknown, arg2: number, arg3: unknown) => Model | null }
                ).method_1887(arg0, arg1, AssetPriority.field_2246, this.field_3497);
            }
        }
        if (!this.field_3499) {
            this.method_3227(this.field_3501);
            this.method_3226(null);
        }
        return true;
    }

    // 783 obf: bootstrap.bgt._ujb
    method_3233(
        this: IfModel,
        arg0: unknown,
        arg1: {
            // 783 obf: bootstrap._uab
            method_2478: () => {
                method_1887: () => Model | null;
                method_1890: (arg0: unknown) => ModelRT7 | null | undefined;
                method_1889: (arg0?: { field_2884: unknown }[]) => Model | null;
                method_2374: (arg0: AnimationWrapper | null) => void;
                method_2375: () => void;
                method_1888: (arg0: unknown) => ModelRT7 | null | undefined;
            };
        }
    ): boolean {
        const var1 = arg1.method_2478();
        if (var1 === null) {
            return false;
        }
        const var2 = var1.method_1887();
        if (var2 === null) {
            return false;
        }
        const var3 = var2.method_1820();
        if (var3 !== this.field_3504) {
            this.field_3499 = true;
            this.field_3504 = var3;
        }
        if (this.field_1780 === ComponentModelType.field_3473) {
            this.method_3226(var1.method_1890(arg0));
            if (this.field_3501 === null) {
                return false;
            }
            if (this.field_3499) {
                this.field_3502 = var1.method_1889();
                if (this.field_3502 === null) {
                    return false;
                }
            }
        } else if (this.field_1780 === ComponentModelType.field_3474) {
            if (this.field_3500 !== null) {
                var1.method_2374(this.field_3500);
            } else {
                var1.method_2375();
            }
            this.method_3226(var1.method_1888(arg0));
            if (this.field_3501 === null) {
                return false;
            }
            if (this.field_3499) {
                this.field_3502 = var1.method_1887();
                if (this.field_3502 === null) {
                    return false;
                }
            }
        } else {
            this.field_3504 |= this.field_3480 << 16;
            if (!this.field_3499) {
                return true;
            }
            const var4 = this.field_3479 >>> 16;
            const var5 = this.field_3479 & 65535;
            const var6 = this.field_3480;
            field_5952[0].field_2884 = var4;
            field_5952[1].field_2884 = var5;
            field_5952[2].field_2884 = var6;
            this.field_3502 = var1.method_1889(field_5952);
            if (this.field_3502 === null) {
                return false;
            }
        }

        if (!this.field_3499) {
            this.method_3227(this.field_3501);
            this.method_3226(null);
        }
        return true;
    }

    // 783 obf: bootstrap.bgt._ujd
    method_3234(this: IfModel, arg0: unknown): boolean {
        if (!this.field_3499) {
            return true;
        }
        const var1 = (this.method_194() as { method_1838: () => { method_2019: (arg0: number, arg1: number) => unknown } })
            .method_1838()
            .method_2019(Js5ConfigGroup_.field_1126.field_634, this.field_3479);
        if (var1 === null) {
            return false;
        }
        this.field_3502 = (var1 as typeof var1 & { method_3238: (arg0: number, arg1: unknown) => Model | null }).method_3238(10, arg0);
        if (this.field_3502 === null) {
            return false;
        }
        this.field_3504 = (var1 as typeof var1 & { method_3015: (arg0: number) => { getID: () => number } }).method_3015(10).getID();
        return true;
    }

    // 783 obf: bootstrap.bgt._uje
    method_3235(
        this: IfModel,
        arg0: {
            // 783 obf: bootstrap._pok
            getInventory: (arg0: number, arg1: boolean) => { method_1887: (arg0: boolean, arg1: undefined) => unknown };
        },
        arg1: unknown
    ): boolean {
        if (!this.field_3499) {
            return true;
        }
        const var1 = arg0.getInventory(this.field_3479, false);
        if ((this as IfModel & { inventory: unknown }).inventory === null) {
            this.method_3229();
            return true;
        }
        this.field_3502 = (
            var1.method_1887 as ((arg0: boolean, arg1: unknown) => ReturnType<typeof var1.method_1887>) & typeof var1.method_1887
        )(this.field_1780 === ComponentModelType.field_3478, this.field_3295 ? arg1 : undefined) as Model | null;
        if (this.field_3502 === null) {
            return false;
        }
        this.field_3504 = this.field_3479 | ((this.field_1780 === ComponentModelType.field_3478 ? 1 : 0) << 16);
        return true;
    }

    // 783 obf: bootstrap.bgt._krm
    method_1891(
        this: IfModel,
        arg0: typeof RT7Core | undefined,
        arg1: unknown,
        arg2: typeof InventoryManager,
        arg3: PlayerEntity,
        arg4: unknown
    ): ModelRT7 | null | undefined {
        const var1 = arg3?.method_2478();
        if (this.field_3292 !== -1) {
            if (!this.method_3230(var1)) {
                return this.renderModel;
            }
        } else {
            const selector = this.field_1780;
            if (selector === ComponentModelType.field_76) {
                if (!this.method_3231()) {
                    return this.renderModel;
                }
            } else if (selector === ComponentModelType.field_3472 || selector === ComponentModelType.field_3475) {
                if (!this.method_3232(arg0, arg1)) {
                    return this.renderModel;
                }
            } else if (selector === ComponentModelType.field_3473 || selector === ComponentModelType.field_3474 || selector === ComponentModelType.field_3476) {
                if (!this.method_3233(arg0, arg3)) {
                    return this.renderModel;
                }
            } else if (selector === ComponentModelType.field_2294) {
                if (!this.method_3234(var1)) {
                    return this.renderModel;
                }
            } else if (selector === ComponentModelType.field_3477 || selector === ComponentModelType.field_3478) {
                if (!this.method_3235(arg2, var1)) {
                    return this.renderModel;
                }
            } else {
                this.method_3229();
                return undefined;
            }
        }
        if (this.field_3499) {
            let var2 = false;
            if (this.field_3502 !== undefined && this.field_3502 !== null) {
                if (this.field_3496 !== -1 && !this.method_3236(arg1, this.field_3504, arg4)) {
                    return this.renderModel;
                }
                if (this.field_3501 === null) {
                    this.method_3226(new ModelRT7(this.field_3502, undefined, arg0));
                }
                if (this.field_3501!.method_1290() !== undefined) {
                    if (this.field_2333 === null) {
                        this.field_2333 = new ParticleSystem({ field_159: arg0 });
                    }
                } else {
                    var2 = true;
                }
            } else {
                var2 = true;
            }
            if (var2 && this.field_2333 !== null) {
                this.field_2333.method_68();
                this.field_2333 = null;
            }
            this.field_3499 = false;
            this.method_3227(this.field_3501);
            this.sourceModel = this.field_3502;
            this.field_3500 = this.field_3503;
            this.method_3226(null);
            this.field_3502 = null;
            this.field_3503 = null;
        }
        return this.renderModel;
    }

    // 783 obf: bootstrap.bgt._ujf
    method_3236(this: IfModel, arg0: unknown, arg1: number, arg2: unknown): boolean {
        if (this.field_3503 === null) {
            this.field_3503 = new (
                AnimationWrapper as (new (arg0: { id: number; field_2052: unknown }) => AnimationWrapper) & typeof AnimationWrapper
            )({
                id: this.field_3496,
                field_2052: (this.method_194() as { method_1838: () => unknown }).method_1838()
            });
        }
        if (this.field_3502 === null || arg1 === -1) {
            return false;
        } else {
            return (
                this.field_3503.method_2043 as ((
                    arg0_2: unknown,
                    arg1: typeof arg0,
                    arg2_2: number,
                    arg3: number,
                    arg4: Model,
                    arg5: typeof arg2
                ) => boolean) &
                    typeof this.field_3503.method_2043
            )(
                (this.method_194() as { method_1838: () => unknown }).method_1838(),
                arg0,
                AssetPriority.field_408,
                arg1,
                this.field_3502,
                arg2
            );
        }
    }

    // 783 obf: bootstrap.bgt._lpc
    method_2073(this: IfModel, arg0: unknown): AnimationBlender | null {
        if (this.field_3500 === null || !this.field_3500.method_921()) {
            return null;
        }
        if (this.field_3500.method_1350()) {
            (this.field_3500.method_2047 as ((arg0_2: typeof arg0) => void) & typeof this.field_3500.method_2047)(arg0);
        }
        (this.field_3500.method_1497 as ((arg0_2: typeof arg0) => void) & typeof this.field_3500.method_1497)(arg0);
        this.field_3500.method_1527(this.field_1252, false);
        return this.field_1252;
    }

    // 783 obf: bootstrap.bgt._lpd
    method_2074(this: IfModel, arg0: Float32Array | number[], arg1: unknown): undefined {
        if (this.field_2333 === null || this.renderModel === null || this.renderModel === undefined) {
            return;
        }
        if (this.field_3500 !== null) {
            this.field_3500.method_1527(this.field_1252, false);
            (
                this.renderModel.method_1314 as ((arg0_2: ParticleSystem, arg1: typeof arg0, arg2: AnimationBlender) => void) &
                    typeof this.renderModel.method_1314
            )(this.field_2333, arg0, this.field_1252);
        } else {
            (
                this.renderModel.method_1314 as ((arg0_2: ParticleSystem, arg1: typeof arg0, arg2: null) => void) &
                    typeof this.renderModel.method_1314
            )(this.field_2333, arg0, null);
        }
        (this.field_2333.mainDraw as ((arg0: typeof arg1) => void) & typeof this.field_2333.mainDraw)(arg1);
    }

    // 783 obf: bootstrap.bgt._ujg
    method_3237(this: IfModel, arg0: unknown): void {
        if (this.field_3500 !== null) {
            (this.field_3500.method_2047 as ((arg0_2: typeof arg0) => void) & typeof this.field_3500.method_2047)(arg0);
        }
    }

    // 783 obf: bootstrap.bgt._it
    method_68(this: IfModel): void {
        this.method_3227(null);
        this.method_3226(null);
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(IfModel.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
