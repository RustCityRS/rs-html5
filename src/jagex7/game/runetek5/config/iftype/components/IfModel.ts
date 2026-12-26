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

// 789 obf: bootstrap.bvg
export interface IfModel extends Component {
    // 789 obf: bootstrap.bvg._jta
    method_3058(arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number): void;

    // 789 obf: bootstrap.bvg._jtb
    method_3059(): void;

    // 789 obf: bootstrap.bvg._jul
    method_3060(): void;

    // 789 obf: bootstrap.bvg._jun
    method_2629(arg0: Packet, arg1: unknown, arg2: number, arg3: number): { field_3034: number; alpha: number };

    // 789 obf: bootstrap.bvg._usk
    method_2117(arg0: number): void;

    // 789 obf: bootstrap.bvg._jfj
    method_402(): number;

    // 789 obf: bootstrap.bvg._usm
    method_2116(arg0: number): void;

    // 789 obf: bootstrap.bvg._usn
    method_3418(): number;

    // 789 obf: bootstrap.bvg._usp
    method_2118(arg0: number): void;

    // 789 obf: bootstrap.bvg._usr
    method_3419(): number;

    // 789 obf: bootstrap.bvg._uss
    method_3420(arg0: Float32Array): void;

    // 789 obf: bootstrap.bvg._ust
    method_2121(): Float32Array;

    // 789 obf: bootstrap.bvg._usv
    method_2125(): number;

    // 789 obf: bootstrap.bvg._usw
    method_2122(arg0: number): void;

    // 789 obf: bootstrap.bvg._usy
    method_3421(): Float32Array;

    // 789 obf: bootstrap.bvg._uta
    method_3422(arg0: Float32Array): void;

    // 789 obf: bootstrap.bvg._utc
    method_2124(): number;

    // 789 obf: bootstrap.bvg._utd
    method_3423(arg0: number): void;

    // 789 obf: bootstrap.bvg._utf
    method_3424(): number;

    // 789 obf: bootstrap.bvg._uth
    method_3425(arg0: number): void;

    // 789 obf: bootstrap.bvg._utj
    method_3426(): boolean;

    // 789 obf: bootstrap.bvg._utk
    method_3427(arg0: boolean): void;

    // 789 obf: bootstrap.bvg._utl
    method_3428(): boolean;

    // 789 obf: bootstrap.bvg._utn
    method_2139(arg0: number, arg1: unknown, arg2: unknown): undefined;

    // 789 obf: bootstrap.bvg._uto
    method_2138(arg0: number, arg1: unknown, arg2: unknown): undefined;

    // 789 obf: bootstrap.bvg._utq
    method_3429(): number;

    // 789 obf: bootstrap.bvg._uts
    method_3430(arg0: number): void;

    // 789 obf: bootstrap.bvg._utu
    method_3431(): number;

    // 789 obf: bootstrap.bvg._utw
    method_3432(arg0: number): void;

    // 789 obf: bootstrap.bvg._uty
    method_3433(): number;

    // 789 obf: bootstrap.bvg._uua
    method_3434(arg0: number): void;

    // 789 obf: bootstrap.bvg._uub
    method_3435(): number;

    // 789 obf: bootstrap.bvg._uuc
    method_3436(arg0: number): void;

    // 789 obf: bootstrap.bvg._uue
    method_3437(): boolean;

    // 789 obf: bootstrap.bvg._uuf
    method_3438(): unknown;

    // 789 obf: bootstrap.bvg._uuh
    method_2119(arg0: unknown): void;

    // 789 obf: bootstrap.bvg._hkq
    method_2123(): number;

    // 789 obf: bootstrap.bvg._jvk
    method_2131(arg0: number): void;

    // 789 obf: bootstrap.bvg._jvl
    method_3075(): number;

    // 789 obf: bootstrap.bvg._jvn
    method_2132(arg0: number): void;

    // 789 obf: bootstrap.bvg._jvr
    method_3078(): boolean;

    // 789 obf: bootstrap.bvg._jvs
    method_3079(arg0: boolean): void;

    // 789 obf: bootstrap.bvg._uui
    method_2120(arg0: number): void;

    // 789 obf: bootstrap.bvg._uuk
    method_3439(): number;

    // 789 obf: bootstrap.bvg._uum
    method_2126(): Float32Array;

    // 789 obf: bootstrap.bvg._uun
    method_3440(arg0: Float32Array): void;

    // 789 obf: bootstrap.bvg._kvl
    method_3384(arg0: number): Model | null;

    // 789 obf: bootstrap.bvg._uuo
    method_3441(arg0?: ModelRT7 | null | undefined): void;

    // 789 obf: bootstrap.bvg._uup
    method_3442(arg0?: ModelRT7 | null | undefined): void;

    // 789 obf: bootstrap.bvg._uuq
    method_3443(): void;

    // 789 obf: bootstrap.bvg._uus
    method_3444(): void;

    // 789 obf: bootstrap.bvg._uuu
    method_3445(arg0: unknown): boolean;

    // 789 obf: bootstrap.bvg._uuw
    method_3446(): boolean;

    // 789 obf: bootstrap.bvg._uux
    method_3447(arg0: unknown, arg1: unknown): boolean;

    // 789 obf: bootstrap.bvg._uuz
    method_3448(arg0: unknown, arg1: PlayerEntity): boolean;

    // 789 obf: bootstrap.bvg._uva
    method_3449(arg0: unknown): boolean;

    // 789 obf: bootstrap.bvg._uvb
    method_3450(arg0: typeof InventoryManager, arg1: unknown): boolean;

    // 789 obf: bootstrap.bvg._kvp
    method_2847(
        arg0: typeof RT7Core | undefined,
        arg1: unknown,
        arg2: typeof InventoryManager,
        arg3: PlayerEntity,
        arg4: unknown
    ): ModelRT7 | null | undefined;

    // 789 obf: bootstrap.bvg._uvc
    method_3451(arg0: unknown, arg1: number, arg2: unknown): boolean;

    // 789 obf: bootstrap.bvg._lub
    method_1671(arg0: unknown): AnimationBlender | null;

    // 789 obf: bootstrap.bvg._luc
    method_1672(arg0: unknown, arg1: unknown): undefined;

    // 789 obf: bootstrap.bvg._uvd
    method_3452(arg0: unknown): void;

    // 789 obf: bootstrap.bvg._jc
    method_135(): void;
    // 789 obf: bootstrap.bvg._jch
    field_1494: number;
    // 789 obf: bootstrap.bvg._uqv
    field_3763: number;
    // 789 obf: bootstrap.bvg._uqx
    field_3764: number;
    // 789 obf: bootstrap.bvg._uqz
    field_3765: Float32Array;
    // 789 obf: bootstrap.bvg._ura
    field_3766: Float32Array;
    // 789 obf: bootstrap.bvg._urb
    field_3767: number;
    // 789 obf: bootstrap.bvg._urd
    field_3768: number;
    // 789 obf: bootstrap.bvg._imb
    field_3697: number;
    // 789 obf: bootstrap.bvg._ure
    field_3769: boolean;
    // 789 obf: bootstrap.bvg._urg
    field_3770: boolean;
    // 789 obf: bootstrap.bvg._uri
    field_3771: unknown[] | null;
    // 789 obf: bootstrap.bvg._urk
    field_3772: unknown[] | null;
    // 789 obf: bootstrap.bvg._urm
    field_3773: unknown[] | null;
    // 789 obf: bootstrap.bvg._uro
    field_3774: unknown[] | null;
    // 789 obf: bootstrap.bvg._urp
    field_3775: number;
    // 789 obf: bootstrap.bvg._urr
    field_3776: number;
    // 789 obf: bootstrap.bvg._urt
    field_3777: number;
    // 789 obf: bootstrap.bvg._uru
    field_3778: number;
    // 789 obf: bootstrap.bvg._urw
    field_3779: boolean;
    // 789 obf: bootstrap.bvg._urx
    field_3780: number;
    // 789 obf: bootstrap.bvg._jts
    field_3367: number;
    // 789 obf: bootstrap.bvg._jtu
    field_3368: number;
    // 789 obf: bootstrap.bvg._jty
    field_3370: boolean;
    // 789 obf: bootstrap.bvg._jkv
    field_1651: ParticleSystem | null;
    // 789 obf: bootstrap.bvg._ury
    field_3781: unknown;
    // 789 obf: bootstrap.bvg._urz
    field_3782: Float32Array;
    // 789 obf: bootstrap.bvg._usa
    field_3783: boolean;
    // 789 obf: bootstrap.bvg._nj
    renderModel: ModelRT7 | null | undefined;
    // 789 obf: bootstrap.bvg._no
    sourceModel: Model | null;
    // 789 obf: bootstrap.bvg._usc
    field_3784: AnimationWrapper | null;
    // 789 obf: bootstrap.bvg._fqn
    field_890: AnimationBlender;
    // 789 obf: bootstrap.bvg._usd
    field_3785: ModelRT7 | null | undefined;
    // 789 obf: bootstrap.bvg._usg
    field_3786: Model | null;
    // 789 obf: bootstrap.bvg._usi
    field_3787: AnimationWrapper | null;
    // 789 obf: bootstrap.bvg._usj
    field_3788: number;
}

// 789 obf: bootstrap.bvg

// Candidate method: _jun = decodeSpecific

// 789 obf: bootstrap.bvg.c
const field_6137 = [
    {
        // 789 obf: bootstrap.bvg._pjh
        field_1562: -1
    },
    {
        // 789 obf: bootstrap.bvg._pjh
        field_1562: -1
    },
    {
        // 789 obf: bootstrap.bvg._pjh
        field_1562: -1
    }
];
// 789 obf: bootstrap.bvg.d
const field_6138 = 5;
// 789 obf: bootstrap.bvg.a
const field_6139 = 5;

// 789 obf: bootstrap.bvg.<init>
// 789 obf: bootstrap.bvg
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
    this.method_3059();
    BrowserRuntime.method_36(this, Component, arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9 as (arg0: number) => void, arg10);
} as {
    // 789 obf: bootstrap.bvg.<init>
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

    // 789 obf: bootstrap.bvg.<init>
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
    // 789 obf: bootstrap.bvg.prototype
    prototype: Pick<
        IfModel,
        | 'method_3058'
        | 'method_3059'
        | 'method_3060'
        | 'method_2629'
        | 'method_2117'
        | 'method_402'
        | 'method_2116'
        | 'method_3418'
        | 'method_2118'
        | 'method_3419'
        | 'method_3420'
        | 'method_2121'
        | 'method_2125'
        | 'method_2122'
        | 'method_3421'
        | 'method_3422'
        | 'method_2124'
        | 'method_3423'
        | 'method_3424'
        | 'method_3425'
        | 'method_3426'
        | 'method_3427'
        | 'method_3428'
        | 'method_2139'
        | 'method_2138'
        | 'method_3429'
        | 'method_3430'
        | 'method_3431'
        | 'method_3432'
        | 'method_3433'
        | 'method_3434'
        | 'method_3435'
        | 'method_3436'
        | 'method_3437'
        | 'method_3438'
        | 'method_2119'
        | 'method_2123'
        | 'method_2131'
        | 'method_3075'
        | 'method_2132'
        | 'method_3078'
        | 'method_3079'
        | 'method_2120'
        | 'method_3439'
        | 'method_2126'
        | 'method_3440'
        | 'method_3384'
        | 'method_3441'
        | 'method_3442'
        | 'method_3443'
        | 'method_3444'
        | 'method_3445'
        | 'method_3446'
        | 'method_3447'
        | 'method_3448'
        | 'method_3449'
        | 'method_3450'
        | 'method_2847'
        | 'method_3451'
        | 'method_1671'
        | 'method_1672'
        | 'method_3452'
        | 'method_135'
    >;
};
BrowserRuntime.method_35(Component, IfModel);
// 789 obf: bootstrap.bvg
class IfModelMethods {
    // 789 obf: bootstrap.bvg._jta
    method_3058(this: IfModel, arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number): void {
        this.method_2560(arg0, arg1, arg2, arg3, arg4);
    }

    // 789 obf: bootstrap.bvg._jtb
    method_3059(this: IfModel): void {
        this.field_1494 = ComponentModelType.field_2249;
        this.field_3763 = -1;
        this.field_3764 = -1;
        this.field_3765 = new Float32Array(3);
        this.field_3766 = new Float32Array(3);
        this.field_3767 = 100;
        this.field_3768 = 0;
        this.field_3697 = 0;
        this.field_3769 = false;
        this.field_3770 = false;
        this.field_3771 = null;
        this.field_3772 = null;
        this.field_3773 = null;
        this.field_3774 = null;
        this.field_3775 = 0;
        this.field_3776 = 0;
        this.field_3777 = 0;
        this.field_3778 = 0;
        this.field_3779 = false;
        this.field_3780 = -1;
        this.field_3367 = -1;
        this.field_3368 = 0;
        this.field_3370 = false;
        this.field_1651 = null;
        this.field_3781 = undefined;
        this.field_3782 = new Float32Array(2);
        this.field_3783 = true;
        this.renderModel = null;
        this.sourceModel = null;
        this.field_3784 = null;
        this.field_1651 = null;
        this.field_890 = new AnimationBlender();
        this.field_3785 = null;
        this.field_3786 = null;
        this.field_3787 = null;
        this.field_3788 = -1;
    }

    // 789 obf: bootstrap.bvg._jul
    method_3060(this: IfModel): void {
        this.method_3059();
        this.method_2561();
    }

    // 789 obf: bootstrap.bvg._jun
    method_2629(this: IfModel, arg0: Packet, arg1: unknown, arg2: number, arg3: number): { field_3034: number; alpha: number } {
        this.field_1494 = ComponentModelType.field_2249;
        this.field_3763 = arg0.gSmart2or4null();
        const var1 = arg0.g1();
        const var2 = (var1 & 1) === 1;
        this.field_3779 = (var1 & 2) === 2;
        this.field_3769 = (var1 & 4) === 4;
        this.field_3770 = (var1 & 8) === 8;
        if (var2) {
            this.field_3766[0] = arg0.method_292();
            this.field_3766[1] = arg0.method_292();
            this.field_3765[0] = arg0.method_46();
            this.field_3765[1] = arg0.method_46();
            this.field_3765[2] = arg0.method_46();
            this.field_3767 = arg0.method_46();
        } else if (this.field_3779) {
            this.field_3766[0] = arg0.method_292();
            this.field_3766[1] = arg0.method_292();
            this.field_3766[2] = arg0.method_292();
            this.field_3765[0] = arg0.method_46();
            this.field_3765[1] = arg0.method_46();
            this.field_3765[2] = arg0.method_46();
            this.field_3767 = arg0.method_292();
        }

        this.field_3780 = arg0.gSmart2or4null();
        if (arg2 !== 0) {
            this.field_3768 = arg0.method_46();
        }
        if (arg3 !== 0) {
            this.field_3697 = arg0.method_46();
        }
        return {
            field_3034: 0,
            alpha: 255
        };
    }

    // 789 obf: bootstrap.bvg._usk
    method_2117(this: IfModel, arg0: number): void {
        if (this.field_1494 !== arg0) {
            this.method_3443();
            this.method_3442(null);
            this.field_1494 = arg0;
        }
    }

    // 789 obf: bootstrap.bvg._jfj
    method_402(this: IfModel): number {
        return this.field_1494;
    }

    // 789 obf: bootstrap.bvg._usm
    method_2116(this: IfModel, arg0: number): void {
        if (this.field_3763 !== arg0) {
            this.method_3443();
            this.method_3442(null);
            this.field_3763 = arg0;
        }
    }

    // 789 obf: bootstrap.bvg._usn
    method_3418(this: IfModel): number {
        return this.field_3763;
    }

    // 789 obf: bootstrap.bvg._usp
    method_2118(this: IfModel, arg0: number): void {
        if (this.field_3764 !== arg0) {
            this.method_3443();
            this.method_3442(null);
            this.field_3764 = arg0;
        }
    }

    // 789 obf: bootstrap.bvg._usr
    method_3419(this: IfModel): number {
        return this.field_3764;
    }

    // 789 obf: bootstrap.bvg._uss
    method_3420(this: IfModel, arg0: Float32Array): void {
        this.field_3765 = arg0;
    }

    // 789 obf: bootstrap.bvg._ust
    method_2121(this: IfModel): Float32Array {
        return this.field_3765;
    }

    // 789 obf: bootstrap.bvg._usv
    method_2125(this: IfModel): number {
        return this.field_3767;
    }

    // 789 obf: bootstrap.bvg._usw
    method_2122(this: IfModel, arg0: number): void {
        this.field_3767 = arg0;
    }

    // 789 obf: bootstrap.bvg._usy
    method_3421(this: IfModel): Float32Array {
        return this.field_3766;
    }

    // 789 obf: bootstrap.bvg._uta
    method_3422(this: IfModel, arg0: Float32Array): void {
        this.field_3766 = arg0;
    }

    // 789 obf: bootstrap.bvg._utc
    method_2124(this: IfModel): number {
        return this.field_3768;
    }

    // 789 obf: bootstrap.bvg._utd
    method_3423(this: IfModel, arg0: number): void {
        this.field_3768 = arg0;
    }

    // 789 obf: bootstrap.bvg._utf
    method_3424(this: IfModel): number {
        return this.field_3697;
    }

    // 789 obf: bootstrap.bvg._uth
    method_3425(this: IfModel, arg0: number): void {
        this.field_3697 = arg0;
    }

    // 789 obf: bootstrap.bvg._utj
    method_3426(this: IfModel): boolean {
        return this.field_3769;
    }

    // 789 obf: bootstrap.bvg._utk
    method_3427(this: IfModel, arg0: boolean): void {
        this.field_3769 = arg0;
    }

    // 789 obf: bootstrap.bvg._utl
    method_3428(this: IfModel): boolean {
        return this.field_3770;
    }

    // 789 obf: bootstrap.bvg._utn
    method_2139(this: IfModel, arg0: number, arg1: unknown, arg2: unknown): undefined {
        if (arg0 >= field_6139) {
            return;
        }
        if (this.field_3771 === null) {
            this.field_3771 = new Array<unknown>(field_6139);
            this.field_3772 = new Array<unknown>(field_6139);
        }
        this.field_3771[arg0] = arg1;
        this.field_3772![arg0] = arg2;
        this.method_3443();
    }

    // 789 obf: bootstrap.bvg._uto
    method_2138(this: IfModel, arg0: number, arg1: unknown, arg2: unknown): undefined {
        if (arg0 >= field_6138) {
            return;
        }
        if (this.field_3773 === null) {
            this.field_3773 = new Array<unknown>(field_6138);
            this.field_3774 = new Array<unknown>(field_6138);
        }
        this.field_3773[arg0] = arg1;
        this.field_3774![arg0] = arg2;
        this.method_3443();
    }

    // 789 obf: bootstrap.bvg._utq
    method_3429(this: IfModel): number {
        return this.field_3775;
    }

    // 789 obf: bootstrap.bvg._uts
    method_3430(this: IfModel, arg0: number): void {
        this.field_3775 = arg0;
    }

    // 789 obf: bootstrap.bvg._utu
    method_3431(this: IfModel): number {
        return this.field_3776;
    }

    // 789 obf: bootstrap.bvg._utw
    method_3432(this: IfModel, arg0: number): void {
        this.field_3776 = arg0;
    }

    // 789 obf: bootstrap.bvg._uty
    method_3433(this: IfModel): number {
        return this.field_3777;
    }

    // 789 obf: bootstrap.bvg._uua
    method_3434(this: IfModel, arg0: number): void {
        this.field_3777 = arg0;
    }

    // 789 obf: bootstrap.bvg._uub
    method_3435(this: IfModel): number {
        return this.field_3778;
    }

    // 789 obf: bootstrap.bvg._uuc
    method_3436(this: IfModel, arg0: number): void {
        this.field_3778 = arg0;
    }

    // 789 obf: bootstrap.bvg._uue
    method_3437(this: IfModel): boolean {
        return this.field_3779;
    }

    // 789 obf: bootstrap.bvg._uuf
    method_3438(this: IfModel): unknown {
        return this.field_3781;
    }

    // 789 obf: bootstrap.bvg._uuh
    method_2119(this: IfModel, arg0: unknown): void {
        if (this.field_3781 !== arg0) {
            this.method_3443();
            this.field_3781 = arg0;
        }
    }

    // 789 obf: bootstrap.bvg._hkq
    method_2123(this: IfModel): number {
        return this.field_3367;
    }

    // 789 obf: bootstrap.bvg._jvk
    method_2131(this: IfModel, arg0: number): void {
        if (this.field_3367 !== arg0) {
            this.method_3443();
            this.method_3442(null);
            this.field_3367 = arg0;
        }
    }

    // 789 obf: bootstrap.bvg._jvl
    method_3075(this: IfModel): number {
        return this.field_3368;
    }

    // 789 obf: bootstrap.bvg._jvn
    method_2132(this: IfModel, arg0: number): void {
        if (this.field_3368 !== arg0) {
            this.method_3443();
            this.field_3368 = arg0;
        }
    }

    // 789 obf: bootstrap.bvg._jvr
    method_3078(this: IfModel): boolean {
        return this.field_3370;
    }

    // 789 obf: bootstrap.bvg._jvs
    method_3079(this: IfModel, arg0: boolean): void {
        this.field_3370 = arg0;
    }

    // 789 obf: bootstrap.bvg._uui
    method_2120(this: IfModel, arg0: number): void {
        if (this.field_3780 !== arg0) {
            this.field_3780 = arg0;
            this.method_3443();
        }
    }

    // 789 obf: bootstrap.bvg._uuk
    method_3439(this: IfModel): number {
        return this.field_3780;
    }

    // 789 obf: bootstrap.bvg._uum
    method_2126(this: IfModel): Float32Array {
        return this.field_3782;
    }

    // 789 obf: bootstrap.bvg._uun
    method_3440(this: IfModel, arg0: Float32Array): void {
        this.field_3782 = arg0;
    }

    // 789 obf: bootstrap.bvg._kvl
    method_3384(this: IfModel, arg0: number): Model | null {
        const var1 = (
            this.method_2562() as {
                method_1591: () => { getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown };
            }
        )
            .method_1591()
            .getFile(Js5Archive.field_277, arg0, 0, Js5FetchPriority.field_210, Priority.HIGH);
        if (var1 === null || var1 === undefined) {
            return null;
        }
        const var2 = new (Model as (new (arg0: typeof var1) => Model) & typeof Model)(var1);
        if (var2.method_1470() < 13) {
            var2.method_1474(2);
        }
        return var2;
    }

    // 789 obf: bootstrap.bvg._uuo
    method_3441(this: IfModel, arg0?: ModelRT7 | null | undefined): void {
        if (arg0 !== null && arg0 !== undefined) {
            arg0.method_166();
        }
        if (this.field_3785 !== null && this.field_3785 !== undefined) {
            this.field_3785.method_167();
        }
        this.field_3785 = arg0;
    }

    // 789 obf: bootstrap.bvg._uup
    method_3442(this: IfModel, arg0?: ModelRT7 | null | undefined): void {
        if (arg0 !== null && arg0 !== undefined) {
            arg0.method_166();
        }
        if (this.renderModel !== null && this.renderModel !== undefined) {
            this.renderModel.method_167();
        }
        this.renderModel = arg0;
    }

    // 789 obf: bootstrap.bvg._uuq
    method_3443(this: IfModel): void {
        this.field_3783 = true;
        this.method_3441(null);
        this.field_3786 = null;
        this.field_3787 = null;
    }

    // 789 obf: bootstrap.bvg._uus
    method_3444(this: IfModel): void {
        this.method_3441(undefined);
        this.field_3786 = this.field_3787 = null;
    }

    // 789 obf: bootstrap.bvg._uuu
    method_3445(this: IfModel, arg0: unknown): boolean {
        if (!this.field_3783) {
            return true;
        }
        const var1 = (this.method_2562() as { method_1869: () => { method_1493: (arg0: number, arg1: number) => unknown } })
            .method_1869()
            .method_1493(Js5ConfigGroup_.field_490.field_480, this.field_3367);
        if (var1 === null) {
            return false;
        }
        this.field_3786 = (var1 as typeof var1 & { method_3388: (arg0: number, arg1: unknown) => Model | null }).method_3388(
            this.field_3368,
            this.field_3370 ? arg0 : undefined
        );
        if (this.field_3786 === null) {
            return false;
        }
        this.field_3788 = (var1 as typeof var1 & { method_3099: (arg0: number) => { getID: () => number } })
            .method_3099(this.field_3368)
            .getID();
        return true;
    }

    // 789 obf: bootstrap.bvg._uuw
    method_3446(this: IfModel): boolean {
        if (this.field_3763 === -1) {
            this.method_3444();
            return true;
        }
        if (!this.field_3783) {
            return true;
        }
        this.field_3786 = this.method_3384(this.field_3763);
        if (this.field_3786 === null) {
            return false;
        }
        if (this.field_3771 !== null) {
            (this.field_3786.method_1476 as ((arg0: number[], arg1: unknown[] | null) => void) & typeof this.field_3786.method_1476)(
                this.field_3771 as number[],
                this.field_3772
            );
        }
        if (this.field_3773 !== null) {
            (this.field_3786.method_1478 as ((arg0: number[], arg1: unknown[] | null) => void) & typeof this.field_3786.method_1478)(
                this.field_3773 as number[],
                this.field_3774
            );
        }
        this.field_3788 = this.field_3763;
        return true;
    }

    // 789 obf: bootstrap.bvg._uux
    method_3447(this: IfModel, arg0: unknown, arg1: unknown): boolean {
        this.field_3788 = this.field_3763;
        const var1 = (this.method_2562() as { method_1869: () => { method_1493: (arg0: number, arg1: number) => unknown } })
            .method_1869()
            .method_1493(Js5ConfigGroup_.field_489.field_480, this.field_3763);
        if (var1 === null) {
            return false;
        }
        if (this.field_1494 === ComponentModelType.field_3553) {
            this.method_3441(
                (var1 as typeof var1 & { method_1561: (arg0: unknown, arg1: unknown) => ModelRT7 | null | undefined }).method_1561(
                    arg0,
                    this.field_3781
                )
            );
            if (this.field_3785 === null) {
                return false;
            }
            if (this.field_3783) {
                this.field_3786 = (var1 as typeof var1 & { method_1560: (arg0: unknown) => Model | null }).method_1560(this.field_3781);
            }
        } else {
            this.method_3441(
                (
                    var1 as typeof var1 & {
                        method_1559: (arg0: unknown, arg1: unknown, arg2: number, arg3: unknown) => ModelRT7 | null | undefined;
                    }
                ).method_1559(arg0, arg1, AssetPriority.field_1574, this.field_3781)
            );
            if (this.field_3785 === null) {
                return false;
            }
            if (this.field_3783) {
                this.field_3786 = (
                    var1 as typeof var1 & { method_1558: (arg0: unknown, arg1: unknown, arg2: number, arg3: unknown) => Model | null }
                ).method_1558(arg0, arg1, AssetPriority.field_1574, this.field_3781);
            }
        }
        if (!this.field_3783) {
            this.method_3442(this.field_3785);
            this.method_3441(null);
        }
        return true;
    }

    // 789 obf: bootstrap.bvg._uuz
    method_3448(
        this: IfModel,
        arg0: unknown,
        arg1: {
            // 789 obf: bootstrap._ulb
            method_1808: () => {
                method_1558: () => Model | null;
                method_1561: (arg0: unknown) => ModelRT7 | null | undefined;
                method_1560: (arg0?: { field_1562: unknown }[]) => Model | null;
                method_1563: (arg0: AnimationWrapper | null) => void;
                method_1566: () => void;
                method_1559: (arg0: unknown) => ModelRT7 | null | undefined;
            };
        }
    ): boolean {
        const var1 = arg1.method_1808();
        if (var1 === null) {
            return false;
        }
        const var2 = var1.method_1558();
        if (var2 === null) {
            return false;
        }
        const var3 = var2.method_1471();
        if (var3 !== this.field_3788) {
            this.field_3783 = true;
            this.field_3788 = var3;
        }
        if (this.field_1494 === ComponentModelType.field_3554) {
            this.method_3441(var1.method_1561(arg0));
            if (this.field_3785 === null) {
                return false;
            }
            if (this.field_3783) {
                this.field_3786 = var1.method_1560();
                if (this.field_3786 === null) {
                    return false;
                }
            }
        } else if (this.field_1494 === ComponentModelType.field_3555) {
            if (this.field_3784 !== null) {
                var1.method_1563(this.field_3784);
            } else {
                var1.method_1566();
            }
            this.method_3441(var1.method_1559(arg0));
            if (this.field_3785 === null) {
                return false;
            }
            if (this.field_3783) {
                this.field_3786 = var1.method_1558();
                if (this.field_3786 === null) {
                    return false;
                }
            }
        } else {
            this.field_3788 |= this.field_3764 << 16;
            if (!this.field_3783) {
                return true;
            }
            const var4 = this.field_3763 >>> 16;
            const var5 = this.field_3763 & 65535;
            const var6 = this.field_3764;
            field_6137[0].field_1562 = var4;
            field_6137[1].field_1562 = var5;
            field_6137[2].field_1562 = var6;
            this.field_3786 = var1.method_1560(field_6137);
            if (this.field_3786 === null) {
                return false;
            }
        }

        if (!this.field_3783) {
            this.method_3442(this.field_3785);
            this.method_3441(null);
        }
        return true;
    }

    // 789 obf: bootstrap.bvg._uva
    method_3449(this: IfModel, arg0: unknown): boolean {
        if (!this.field_3783) {
            return true;
        }
        const var1 = (this.method_2562() as { method_1869: () => { method_1493: (arg0: number, arg1: number) => unknown } })
            .method_1869()
            .method_1493(Js5ConfigGroup_.field_490.field_480, this.field_3763);
        if (var1 === null) {
            return false;
        }
        this.field_3786 = (var1 as typeof var1 & { method_3388: (arg0: number, arg1: unknown) => Model | null }).method_3388(10, arg0);
        if (this.field_3786 === null) {
            return false;
        }
        this.field_3788 = (var1 as typeof var1 & { method_3099: (arg0: number) => { getID: () => number } }).method_3099(10).getID();
        return true;
    }

    // 789 obf: bootstrap.bvg._uvb
    method_3450(
        this: IfModel,
        arg0: {
            // 789 obf: bootstrap._pwr
            getInventory: (arg0: number, arg1: boolean) => { method_1558: (arg0: boolean, arg1: undefined) => unknown };
        },
        arg1: unknown
    ): boolean {
        if (!this.field_3783) {
            return true;
        }
        const var1 = arg0.getInventory(this.field_3763, false);
        if ((this as IfModel & { inventory: unknown }).inventory === null) {
            this.method_3444();
            return true;
        }
        this.field_3786 = (
            var1.method_1558 as ((arg0: boolean, arg1: unknown) => ReturnType<typeof var1.method_1558>) & typeof var1.method_1558
        )(this.field_1494 === ComponentModelType.field_3559, this.field_3370 ? arg1 : undefined) as Model | null;
        if (this.field_3786 === null) {
            return false;
        }
        this.field_3788 = this.field_3763 | ((this.field_1494 === ComponentModelType.field_3559 ? 1 : 0) << 16);
        return true;
    }

    // 789 obf: bootstrap.bvg._kvp
    method_2847(
        this: IfModel,
        arg0: typeof RT7Core | undefined,
        arg1: unknown,
        arg2: typeof InventoryManager,
        arg3: PlayerEntity,
        arg4: unknown
    ): ModelRT7 | null | undefined {
        const var1 = arg3?.method_1808();
        if (this.field_3367 !== -1) {
            if (!this.method_3445(var1)) {
                return this.renderModel;
            }
        } else {
            const selector = this.field_1494;
            if (selector === ComponentModelType.field_2249) {
                if (!this.method_3446()) {
                    return this.renderModel;
                }
            } else if (selector === ComponentModelType.field_3553 || selector === ComponentModelType.field_3556) {
                if (!this.method_3447(arg0, arg1)) {
                    return this.renderModel;
                }
            } else if (selector === ComponentModelType.field_3554 || selector === ComponentModelType.field_3555 || selector === ComponentModelType.field_3557) {
                if (!this.method_3448(arg0, arg3)) {
                    return this.renderModel;
                }
            } else if (selector === ComponentModelType.field_1666) {
                if (!this.method_3449(var1)) {
                    return this.renderModel;
                }
            } else if (selector === ComponentModelType.field_3558 || selector === ComponentModelType.field_3559) {
                if (!this.method_3450(arg2, var1)) {
                    return this.renderModel;
                }
            } else {
                this.method_3444();
                return undefined;
            }
        }
        if (this.field_3783) {
            let var2 = false;
            if (this.field_3786 !== undefined && this.field_3786 !== null) {
                if (this.field_3780 !== -1 && !this.method_3451(arg1, this.field_3788, arg4)) {
                    return this.renderModel;
                }
                if (this.field_3785 === null) {
                    this.method_3441(new ModelRT7(this.field_3786, undefined, arg0));
                }
                if (this.field_3785!.method_1008() !== undefined) {
                    if (this.field_1651 === null) {
                        this.field_1651 = new ParticleSystem({ field_259: arg0 });
                    }
                } else {
                    var2 = true;
                }
            } else {
                var2 = true;
            }
            if (var2 && this.field_1651 !== null) {
                this.field_1651.method_135();
                this.field_1651 = null;
            }
            this.field_3783 = false;
            this.method_3442(this.field_3785);
            this.sourceModel = this.field_3786;
            this.field_3784 = this.field_3787;
            this.method_3441(null);
            this.field_3786 = null;
            this.field_3787 = null;
        }
        return this.renderModel;
    }

    // 789 obf: bootstrap.bvg._uvc
    method_3451(this: IfModel, arg0: unknown, arg1: number, arg2: unknown): boolean {
        if (this.field_3787 === null) {
            this.field_3787 = new (
                AnimationWrapper as (new (arg0: { id: number; field_1523: unknown }) => AnimationWrapper) & typeof AnimationWrapper
            )({
                id: this.field_3780,
                field_1523: (this.method_2562() as { method_1869: () => unknown }).method_1869()
            });
        }
        if (this.field_3786 === null || arg1 === -1) {
            return false;
        } else {
            return (
                this.field_3787.method_1537 as ((
                    arg0_2: unknown,
                    arg1: typeof arg0,
                    arg2_2: number,
                    arg3: number,
                    arg4: Model,
                    arg5: typeof arg2
                ) => boolean) &
                    typeof this.field_3787.method_1537
            )(
                (this.method_2562() as { method_1869: () => unknown }).method_1869(),
                arg0,
                AssetPriority.field_605,
                arg1,
                this.field_3786,
                arg2
            );
        }
    }

    // 789 obf: bootstrap.bvg._lub
    method_1671(this: IfModel, arg0: unknown): AnimationBlender | null {
        if (this.field_3784 === null || !this.field_3784.method_856()) {
            return null;
        }
        if (this.field_3784.method_1237()) {
            (this.field_3784.method_1541 as ((arg0_2: typeof arg0) => void) & typeof this.field_3784.method_1541)(arg0);
        }
        (this.field_3784.method_1512 as ((arg0_2: typeof arg0) => void) & typeof this.field_3784.method_1512)(arg0);
        this.field_3784.method_1254(this.field_890, false);
        return this.field_890;
    }

    // 789 obf: bootstrap.bvg._luc
    method_1672(this: IfModel, arg0: Float32Array | number[], arg1: unknown): undefined {
        if (this.field_1651 === null || this.renderModel === null || this.renderModel === undefined) {
            return;
        }
        if (this.field_3784 !== null) {
            this.field_3784.method_1254(this.field_890, false);
            (
                this.renderModel.method_1032 as ((arg0_2: ParticleSystem, arg1: typeof arg0, arg2: AnimationBlender) => void) &
                    typeof this.renderModel.method_1032
            )(this.field_1651, arg0, this.field_890);
        } else {
            (
                this.renderModel.method_1032 as ((arg0_2: ParticleSystem, arg1: typeof arg0, arg2: null) => void) &
                    typeof this.renderModel.method_1032
            )(this.field_1651, arg0, null);
        }
        (this.field_1651.mainDraw as ((arg0: typeof arg1) => void) & typeof this.field_1651.mainDraw)(arg1);
    }

    // 789 obf: bootstrap.bvg._uvd
    method_3452(this: IfModel, arg0: unknown): void {
        if (this.field_3784 !== null) {
            (this.field_3784.method_1541 as ((arg0_2: typeof arg0) => void) & typeof this.field_3784.method_1541)(arg0);
        }
    }

    // 789 obf: bootstrap.bvg._jc
    method_135(this: IfModel): void {
        this.method_3442(null);
        this.method_3441(null);
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(IfModel.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
