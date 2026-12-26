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

// 831 obf: bootstrap.vr
export interface IfModel extends Component {
    // 831 obf: bootstrap.vr._kdg
    method_2504(arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number): void;

    // 831 obf: bootstrap.vr._kdi
    method_2505(): void;

    // 831 obf: bootstrap.vr._keu
    method_2506(): void;

    // 831 obf: bootstrap.vr._kev
    method_2310(arg0: Packet, arg1: unknown, arg2: number, arg3: number): { field_2784: number; alpha: number };

    // 831 obf: bootstrap.vr._vse
    method_2882(arg0: number): void;

    // 831 obf: bootstrap.vr._jqk
    method_323(): number;

    // 831 obf: bootstrap.vr._vsf
    method_2883(arg0: number): void;

    // 831 obf: bootstrap.vr._vsh
    method_2884(): number;

    // 831 obf: bootstrap.vr._vsi
    method_2885(arg0: number): void;

    // 831 obf: bootstrap.vr._vsj
    method_2886(): number;

    // 831 obf: bootstrap.vr._vsl
    method_2887(arg0: Float32Array): void;

    // 831 obf: bootstrap.vr._vsn
    method_2888(): Float32Array;

    // 831 obf: bootstrap.vr._vsp
    method_2889(): number;

    // 831 obf: bootstrap.vr._vsq
    method_2890(arg0: number): void;

    // 831 obf: bootstrap.vr._vsr
    method_2891(): Float32Array;

    // 831 obf: bootstrap.vr._vst
    method_2892(arg0: Float32Array): void;

    // 831 obf: bootstrap.vr._vsu
    method_2893(): number;

    // 831 obf: bootstrap.vr._vsw
    method_2894(arg0: number): void;

    // 831 obf: bootstrap.vr._vsx
    method_2895(): number;

    // 831 obf: bootstrap.vr._vsy
    method_2896(arg0: number): void;

    // 831 obf: bootstrap.vr._vta
    method_2897(): boolean;

    // 831 obf: bootstrap.vr._vtb
    method_2898(arg0: boolean): void;

    // 831 obf: bootstrap.vr._vtd
    method_2899(): boolean;

    // 831 obf: bootstrap.vr._vte
    method_2900(arg0: number, arg1: unknown, arg2: unknown): undefined;

    // 831 obf: bootstrap.vr._vtf
    method_2901(arg0: number, arg1: unknown, arg2: unknown): undefined;

    // 831 obf: bootstrap.vr._vth
    method_2902(): number;

    // 831 obf: bootstrap.vr._vti
    method_2903(arg0: number): void;

    // 831 obf: bootstrap.vr._vtk
    method_2904(): number;

    // 831 obf: bootstrap.vr._vtl
    method_2905(arg0: number): void;

    // 831 obf: bootstrap.vr._vtm
    method_2906(): number;

    // 831 obf: bootstrap.vr._vto
    method_2907(arg0: number): void;

    // 831 obf: bootstrap.vr._vtq
    method_2908(): number;

    // 831 obf: bootstrap.vr._vts
    method_2909(arg0: number): void;

    // 831 obf: bootstrap.vr._vtt
    method_2910(): boolean;

    // 831 obf: bootstrap.vr._vtu
    method_2911(): unknown;

    // 831 obf: bootstrap.vr._vtv
    method_2912(arg0: unknown): void;

    // 831 obf: bootstrap.vr._hqg
    method_2303(): number;

    // 831 obf: bootstrap.vr._kfu
    method_2522(arg0: number): void;

    // 831 obf: bootstrap.vr._kfv
    method_2523(): number;

    // 831 obf: bootstrap.vr._kfw
    method_2524(arg0: number): void;

    // 831 obf: bootstrap.vr._kgb
    method_2527(): boolean;

    // 831 obf: bootstrap.vr._kgc
    method_2528(arg0: boolean): void;

    // 831 obf: bootstrap.vr._vtx
    method_2913(arg0: number): void;

    // 831 obf: bootstrap.vr._vtz
    method_2914(): number;

    // 831 obf: bootstrap.vr._vua
    method_2915(): Float32Array;

    // 831 obf: bootstrap.vr._vuc
    method_2916(arg0: Float32Array): void;

    // 831 obf: bootstrap.vr._lfw
    method_2917(arg0: number): Model | null;

    // 831 obf: bootstrap.vr._vud
    method_2918(arg0?: ModelRT7 | null | undefined): void;

    // 831 obf: bootstrap.vr._vuf
    method_2919(arg0?: ModelRT7 | null | undefined): void;

    // 831 obf: bootstrap.vr._vug
    method_2920(): void;

    // 831 obf: bootstrap.vr._vui
    method_2921(): void;

    // 831 obf: bootstrap.vr._vuj
    method_2922(arg0: unknown): boolean;

    // 831 obf: bootstrap.vr._vuk
    method_2923(): boolean;

    // 831 obf: bootstrap.vr._vul
    method_2924(arg0: unknown, arg1: unknown): boolean;

    // 831 obf: bootstrap.vr._vum
    method_2925(arg0: unknown, arg1: PlayerEntity): boolean;

    // 831 obf: bootstrap.vr._vuo
    method_2926(arg0: unknown): boolean;

    // 831 obf: bootstrap.vr._vup
    method_2927(arg0: typeof InventoryManager, arg1: unknown): boolean;

    // 831 obf: bootstrap.vr._lga
    method_2552(
        arg0: typeof RT7Core | undefined,
        arg1: unknown,
        arg2: typeof InventoryManager,
        arg3: PlayerEntity,
        arg4: unknown
    ): ModelRT7 | null | undefined;

    // 831 obf: bootstrap.vr._vur
    method_2928(arg0: unknown, arg1: number, arg2: unknown): boolean;

    // 831 obf: bootstrap.vr._mft
    method_1537(arg0: unknown): AnimationBlender | null;

    // 831 obf: bootstrap.vr._mfv
    method_1538(arg0: unknown, arg1: unknown): undefined;

    // 831 obf: bootstrap.vr._vus
    method_2929(arg0: unknown): void;

    // 831 obf: bootstrap.vr._je
    method_420(): void;
    // 831 obf: bootstrap.vr._jni
    field_2108: number;
    // 831 obf: bootstrap.vr._vqp
    field_3475: number;
    // 831 obf: bootstrap.vr._vqr
    field_3476: number;
    // 831 obf: bootstrap.vr._vqt
    field_3477: Float32Array;
    // 831 obf: bootstrap.vr._vqu
    field_3478: Float32Array;
    // 831 obf: bootstrap.vr._vqw
    field_3479: number;
    // 831 obf: bootstrap.vr._vqx
    field_3480: number;
    // 831 obf: bootstrap.vr._iwx
    field_3481: number;
    // 831 obf: bootstrap.vr._vqy
    field_3482: boolean;
    // 831 obf: bootstrap.vr._vra
    field_3483: boolean;
    // 831 obf: bootstrap.vr._vrb
    field_3484: unknown[] | null;
    // 831 obf: bootstrap.vr._vrd
    field_3485: unknown[] | null;
    // 831 obf: bootstrap.vr._vrf
    field_3486: unknown[] | null;
    // 831 obf: bootstrap.vr._vrh
    field_3487: unknown[] | null;
    // 831 obf: bootstrap.vr._vri
    field_3488: number;
    // 831 obf: bootstrap.vr._vrj
    field_3489: number;
    // 831 obf: bootstrap.vr._vrl
    field_3490: number;
    // 831 obf: bootstrap.vr._vrm
    field_3491: number;
    // 831 obf: bootstrap.vr._vro
    field_3492: boolean;
    // 831 obf: bootstrap.vr._vrp
    field_3493: number;
    // 831 obf: bootstrap.vr._kea
    field_3000: number;
    // 831 obf: bootstrap.vr._keb
    field_3001: number;
    // 831 obf: bootstrap.vr._keg
    field_3003: boolean;
    // 831 obf: bootstrap.vr._jvm
    field_1825: ParticleSystem | null;
    // 831 obf: bootstrap.vr._vrq
    field_3494: unknown;
    // 831 obf: bootstrap.vr._vrs
    field_3495: Float32Array;
    // 831 obf: bootstrap.vr._vru
    field_3496: boolean;
    // 831 obf: bootstrap.vr._oe
    renderModel: ModelRT7 | null | undefined;
    // 831 obf: bootstrap.vr._of
    sourceModel: Model | null;
    // 831 obf: bootstrap.vr._vrv
    field_3497: AnimationWrapper | null;
    // 831 obf: bootstrap.vr._fus
    field_1354: AnimationBlender;
    // 831 obf: bootstrap.vr._vrw
    field_3498: ModelRT7 | null | undefined;
    // 831 obf: bootstrap.vr._vry
    field_3499: Model | null;
    // 831 obf: bootstrap.vr._vsa
    field_3500: AnimationWrapper | null;
    // 831 obf: bootstrap.vr._vsc
    field_3501: number;
}

// 831 obf: bootstrap.vr

// Candidate method: _kev = decodeSpecific

// 831 obf: bootstrap.vr.c
const field_6118 = [
    {
        // 831 obf: bootstrap.vr._pyr
        field_2194: -1
    },
    {
        // 831 obf: bootstrap.vr._pyr
        field_2194: -1
    },
    {
        // 831 obf: bootstrap.vr._pyr
        field_2194: -1
    }
];
// 831 obf: bootstrap.vr.d
const field_6119 = 5;
// 831 obf: bootstrap.vr.a
const field_6120 = 5;

// 831 obf: bootstrap.vr.<init>
// 831 obf: bootstrap.vr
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
    this.method_2505();
    BrowserRuntime.method_36(this, Component, arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9 as (arg0: number) => void, arg10);
} as {
    // 831 obf: bootstrap.vr.<init>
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

    // 831 obf: bootstrap.vr.<init>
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
    // 831 obf: bootstrap.vr.prototype
    prototype: Pick<
        IfModel,
        | 'method_2504'
        | 'method_2505'
        | 'method_2506'
        | 'method_2310'
        | 'method_2882'
        | 'method_323'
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
        | 'method_2303'
        | 'method_2522'
        | 'method_2523'
        | 'method_2524'
        | 'method_2527'
        | 'method_2528'
        | 'method_2913'
        | 'method_2914'
        | 'method_2915'
        | 'method_2916'
        | 'method_2917'
        | 'method_2918'
        | 'method_2919'
        | 'method_2920'
        | 'method_2921'
        | 'method_2922'
        | 'method_2923'
        | 'method_2924'
        | 'method_2925'
        | 'method_2926'
        | 'method_2927'
        | 'method_2552'
        | 'method_2928'
        | 'method_1537'
        | 'method_1538'
        | 'method_2929'
        | 'method_420'
    >;
};
BrowserRuntime.method_35(Component, IfModel);
// 831 obf: bootstrap.vr
class IfModelMethods {
    // 831 obf: bootstrap.vr._kdg
    method_2504(this: IfModel, arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number): void {
        this.method_2229(arg0, arg1, arg2, arg3, arg4);
    }

    // 831 obf: bootstrap.vr._kdi
    method_2505(this: IfModel): void {
        this.field_2108 = ComponentModelType.field_2023;
        this.field_3475 = -1;
        this.field_3476 = -1;
        this.field_3477 = new Float32Array(3);
        this.field_3478 = new Float32Array(3);
        this.field_3479 = 100;
        this.field_3480 = 0;
        this.field_3481 = 0;
        this.field_3482 = false;
        this.field_3483 = false;
        this.field_3484 = null;
        this.field_3485 = null;
        this.field_3486 = null;
        this.field_3487 = null;
        this.field_3488 = 0;
        this.field_3489 = 0;
        this.field_3490 = 0;
        this.field_3491 = 0;
        this.field_3492 = false;
        this.field_3493 = -1;
        this.field_3000 = -1;
        this.field_3001 = 0;
        this.field_3003 = false;
        this.field_1825 = null;
        this.field_3494 = undefined;
        this.field_3495 = new Float32Array(2);
        this.field_3496 = true;
        this.renderModel = null;
        this.sourceModel = null;
        this.field_3497 = null;
        this.field_1825 = null;
        this.field_1354 = new AnimationBlender();
        this.field_3498 = null;
        this.field_3499 = null;
        this.field_3500 = null;
        this.field_3501 = -1;
    }

    // 831 obf: bootstrap.vr._keu
    method_2506(this: IfModel): void {
        this.method_2505();
        this.method_2230();
    }

    // 831 obf: bootstrap.vr._kev
    method_2310(this: IfModel, arg0: Packet, arg1: unknown, arg2: number, arg3: number): { field_2784: number; alpha: number } {
        this.field_2108 = ComponentModelType.field_2023;
        this.field_3475 = arg0.gSmart2or4null();
        const var1 = arg0.g1();
        const var2 = (var1 & 1) === 1;
        this.field_3492 = (var1 & 2) === 2;
        this.field_3482 = (var1 & 4) === 4;
        this.field_3483 = (var1 & 8) === 8;
        if (var2) {
            this.field_3478[0] = arg0.method_227();
            this.field_3478[1] = arg0.method_227();
            this.field_3477[0] = arg0.method_226();
            this.field_3477[1] = arg0.method_226();
            this.field_3477[2] = arg0.method_226();
            this.field_3479 = arg0.method_226();
        } else if (this.field_3492) {
            this.field_3478[0] = arg0.method_227();
            this.field_3478[1] = arg0.method_227();
            this.field_3478[2] = arg0.method_227();
            this.field_3477[0] = arg0.method_226();
            this.field_3477[1] = arg0.method_226();
            this.field_3477[2] = arg0.method_226();
            this.field_3479 = arg0.method_227();
        }

        this.field_3493 = arg0.gSmart2or4null();
        if (arg2 !== 0) {
            this.field_3480 = arg0.method_226();
        }
        if (arg3 !== 0) {
            this.field_3481 = arg0.method_226();
        }
        return {
            field_2784: 0,
            alpha: 255
        };
    }

    // 831 obf: bootstrap.vr._vse
    method_2882(this: IfModel, arg0: number): void {
        if (this.field_2108 !== arg0) {
            this.method_2920();
            this.method_2919(null);
            this.field_2108 = arg0;
        }
    }

    // 831 obf: bootstrap.vr._jqk
    method_323(this: IfModel): number {
        return this.field_2108;
    }

    // 831 obf: bootstrap.vr._vsf
    method_2883(this: IfModel, arg0: number): void {
        if (this.field_3475 !== arg0) {
            this.method_2920();
            this.method_2919(null);
            this.field_3475 = arg0;
        }
    }

    // 831 obf: bootstrap.vr._vsh
    method_2884(this: IfModel): number {
        return this.field_3475;
    }

    // 831 obf: bootstrap.vr._vsi
    method_2885(this: IfModel, arg0: number): void {
        if (this.field_3476 !== arg0) {
            this.method_2920();
            this.method_2919(null);
            this.field_3476 = arg0;
        }
    }

    // 831 obf: bootstrap.vr._vsj
    method_2886(this: IfModel): number {
        return this.field_3476;
    }

    // 831 obf: bootstrap.vr._vsl
    method_2887(this: IfModel, arg0: Float32Array): void {
        this.field_3477 = arg0;
    }

    // 831 obf: bootstrap.vr._vsn
    method_2888(this: IfModel): Float32Array {
        return this.field_3477;
    }

    // 831 obf: bootstrap.vr._vsp
    method_2889(this: IfModel): number {
        return this.field_3479;
    }

    // 831 obf: bootstrap.vr._vsq
    method_2890(this: IfModel, arg0: number): void {
        this.field_3479 = arg0;
    }

    // 831 obf: bootstrap.vr._vsr
    method_2891(this: IfModel): Float32Array {
        return this.field_3478;
    }

    // 831 obf: bootstrap.vr._vst
    method_2892(this: IfModel, arg0: Float32Array): void {
        this.field_3478 = arg0;
    }

    // 831 obf: bootstrap.vr._vsu
    method_2893(this: IfModel): number {
        return this.field_3480;
    }

    // 831 obf: bootstrap.vr._vsw
    method_2894(this: IfModel, arg0: number): void {
        this.field_3480 = arg0;
    }

    // 831 obf: bootstrap.vr._vsx
    method_2895(this: IfModel): number {
        return this.field_3481;
    }

    // 831 obf: bootstrap.vr._vsy
    method_2896(this: IfModel, arg0: number): void {
        this.field_3481 = arg0;
    }

    // 831 obf: bootstrap.vr._vta
    method_2897(this: IfModel): boolean {
        return this.field_3482;
    }

    // 831 obf: bootstrap.vr._vtb
    method_2898(this: IfModel, arg0: boolean): void {
        this.field_3482 = arg0;
    }

    // 831 obf: bootstrap.vr._vtd
    method_2899(this: IfModel): boolean {
        return this.field_3483;
    }

    // 831 obf: bootstrap.vr._vte
    method_2900(this: IfModel, arg0: number, arg1: unknown, arg2: unknown): undefined {
        if (arg0 >= field_6120) {
            return;
        }
        if (this.field_3484 === null) {
            this.field_3484 = new Array<unknown>(field_6120);
            this.field_3485 = new Array<unknown>(field_6120);
        }
        this.field_3484[arg0] = arg1;
        this.field_3485![arg0] = arg2;
        this.method_2920();
    }

    // 831 obf: bootstrap.vr._vtf
    method_2901(this: IfModel, arg0: number, arg1: unknown, arg2: unknown): undefined {
        if (arg0 >= field_6119) {
            return;
        }
        if (this.field_3486 === null) {
            this.field_3486 = new Array<unknown>(field_6119);
            this.field_3487 = new Array<unknown>(field_6119);
        }
        this.field_3486[arg0] = arg1;
        this.field_3487![arg0] = arg2;
        this.method_2920();
    }

    // 831 obf: bootstrap.vr._vth
    method_2902(this: IfModel): number {
        return this.field_3488;
    }

    // 831 obf: bootstrap.vr._vti
    method_2903(this: IfModel, arg0: number): void {
        this.field_3488 = arg0;
    }

    // 831 obf: bootstrap.vr._vtk
    method_2904(this: IfModel): number {
        return this.field_3489;
    }

    // 831 obf: bootstrap.vr._vtl
    method_2905(this: IfModel, arg0: number): void {
        this.field_3489 = arg0;
    }

    // 831 obf: bootstrap.vr._vtm
    method_2906(this: IfModel): number {
        return this.field_3490;
    }

    // 831 obf: bootstrap.vr._vto
    method_2907(this: IfModel, arg0: number): void {
        this.field_3490 = arg0;
    }

    // 831 obf: bootstrap.vr._vtq
    method_2908(this: IfModel): number {
        return this.field_3491;
    }

    // 831 obf: bootstrap.vr._vts
    method_2909(this: IfModel, arg0: number): void {
        this.field_3491 = arg0;
    }

    // 831 obf: bootstrap.vr._vtt
    method_2910(this: IfModel): boolean {
        return this.field_3492;
    }

    // 831 obf: bootstrap.vr._vtu
    method_2911(this: IfModel): unknown {
        return this.field_3494;
    }

    // 831 obf: bootstrap.vr._vtv
    method_2912(this: IfModel, arg0: unknown): void {
        if (this.field_3494 !== arg0) {
            this.method_2920();
            this.field_3494 = arg0;
        }
    }

    // 831 obf: bootstrap.vr._hqg
    method_2303(this: IfModel): number {
        return this.field_3000;
    }

    // 831 obf: bootstrap.vr._kfu
    method_2522(this: IfModel, arg0: number): void {
        if (this.field_3000 !== arg0) {
            this.method_2920();
            this.method_2919(null);
            this.field_3000 = arg0;
        }
    }

    // 831 obf: bootstrap.vr._kfv
    method_2523(this: IfModel): number {
        return this.field_3001;
    }

    // 831 obf: bootstrap.vr._kfw
    method_2524(this: IfModel, arg0: number): void {
        if (this.field_3001 !== arg0) {
            this.method_2920();
            this.field_3001 = arg0;
        }
    }

    // 831 obf: bootstrap.vr._kgb
    method_2527(this: IfModel): boolean {
        return this.field_3003;
    }

    // 831 obf: bootstrap.vr._kgc
    method_2528(this: IfModel, arg0: boolean): void {
        this.field_3003 = arg0;
    }

    // 831 obf: bootstrap.vr._vtx
    method_2913(this: IfModel, arg0: number): void {
        if (this.field_3493 !== arg0) {
            this.field_3493 = arg0;
            this.method_2920();
        }
    }

    // 831 obf: bootstrap.vr._vtz
    method_2914(this: IfModel): number {
        return this.field_3493;
    }

    // 831 obf: bootstrap.vr._vua
    method_2915(this: IfModel): Float32Array {
        return this.field_3495;
    }

    // 831 obf: bootstrap.vr._vuc
    method_2916(this: IfModel, arg0: Float32Array): void {
        this.field_3495 = arg0;
    }

    // 831 obf: bootstrap.vr._lfw
    method_2917(this: IfModel, arg0: number): Model | null {
        const var1 = (
            this.method_2231() as {
                method_1583: () => { getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown };
            }
        )
            .method_1583()
            .getFile(Js5Archive.field_1063, arg0, 0, Js5FetchPriority.field_1050, Priority.HIGH);
        if (var1 === null || var1 === undefined) {
            return null;
        }
        const var2 = new (Model as (new (arg0: typeof var1) => Model) & typeof Model)(var1);
        if (var2.method_1573() < 13) {
            var2.method_1576(2);
        }
        return var2;
    }

    // 831 obf: bootstrap.vr._vud
    method_2918(this: IfModel, arg0?: ModelRT7 | null | undefined): void {
        if (arg0 !== null && arg0 !== undefined) {
            arg0.method_417();
        }
        if (this.field_3498 !== null && this.field_3498 !== undefined) {
            this.field_3498.method_418();
        }
        this.field_3498 = arg0;
    }

    // 831 obf: bootstrap.vr._vuf
    method_2919(this: IfModel, arg0?: ModelRT7 | null | undefined): void {
        if (arg0 !== null && arg0 !== undefined) {
            arg0.method_417();
        }
        if (this.renderModel !== null && this.renderModel !== undefined) {
            this.renderModel.method_418();
        }
        this.renderModel = arg0;
    }

    // 831 obf: bootstrap.vr._vug
    method_2920(this: IfModel): void {
        this.field_3496 = true;
        this.method_2918(null);
        this.field_3499 = null;
        this.field_3500 = null;
    }

    // 831 obf: bootstrap.vr._vui
    method_2921(this: IfModel): void {
        this.method_2918(undefined);
        this.field_3499 = this.field_3500 = null;
    }

    // 831 obf: bootstrap.vr._vuj
    method_2922(this: IfModel, arg0: unknown): boolean {
        if (!this.field_3496) {
            return true;
        }
        const var1 = (this.method_2231() as { method_1998: () => { method_1483: (arg0: number, arg1: number) => unknown } })
            .method_1998()
            .method_1483(Js5ConfigGroup_.field_1277.field_1267, this.field_3000);
        if (var1 === null) {
            return false;
        }
        this.field_3499 = (var1 as typeof var1 & { method_2930: (arg0: number, arg1: unknown) => Model | null }).method_2930(
            this.field_3001,
            this.field_3003 ? arg0 : undefined
        );
        if (this.field_3499 === null) {
            return false;
        }
        this.field_3501 = (var1 as typeof var1 & { method_2551: (arg0: number) => { getID: () => number } })
            .method_2551(this.field_3001)
            .getID();
        return true;
    }

    // 831 obf: bootstrap.vr._vuk
    method_2923(this: IfModel): boolean {
        if (this.field_3475 === -1) {
            this.method_2921();
            return true;
        }
        if (!this.field_3496) {
            return true;
        }
        this.field_3499 = this.method_2917(this.field_3475);
        if (this.field_3499 === null) {
            return false;
        }
        if (this.field_3484 !== null) {
            (this.field_3499.method_1578 as ((arg0: number[], arg1: unknown[] | null) => void) & typeof this.field_3499.method_1578)(
                this.field_3484 as number[],
                this.field_3485
            );
        }
        if (this.field_3486 !== null) {
            (this.field_3499.method_1580 as ((arg0: number[], arg1: unknown[] | null) => void) & typeof this.field_3499.method_1580)(
                this.field_3486 as number[],
                this.field_3487
            );
        }
        this.field_3501 = this.field_3475;
        return true;
    }

    // 831 obf: bootstrap.vr._vul
    method_2924(this: IfModel, arg0: unknown, arg1: unknown): boolean {
        this.field_3501 = this.field_3475;
        const var1 = (this.method_2231() as { method_1998: () => { method_1483: (arg0: number, arg1: number) => unknown } })
            .method_1998()
            .method_1483(Js5ConfigGroup_.field_1276.field_1267, this.field_3475);
        if (var1 === null) {
            return false;
        }
        if (this.field_2108 === ComponentModelType.field_3468) {
            this.method_2918(
                (var1 as typeof var1 & { method_1737: (arg0: unknown, arg1: unknown) => ModelRT7 | null | undefined }).method_1737(
                    arg0,
                    this.field_3494
                )
            );
            if (this.field_3498 === null) {
                return false;
            }
            if (this.field_3496) {
                this.field_3499 = (var1 as typeof var1 & { method_1588: (arg0: unknown) => Model | null }).method_1588(this.field_3494);
            }
        } else {
            this.method_2918(
                (
                    var1 as typeof var1 & {
                        method_1736: (arg0: unknown, arg1: unknown, arg2: number, arg3: unknown) => ModelRT7 | null | undefined;
                    }
                ).method_1736(arg0, arg1, AssetPriority.field_1966, this.field_3494)
            );
            if (this.field_3498 === null) {
                return false;
            }
            if (this.field_3496) {
                this.field_3499 = (
                    var1 as typeof var1 & { method_1586: (arg0: unknown, arg1: unknown, arg2: number, arg3: unknown) => Model | null }
                ).method_1586(arg0, arg1, AssetPriority.field_1966, this.field_3494);
            }
        }
        if (!this.field_3496) {
            this.method_2919(this.field_3498);
            this.method_2918(null);
        }
        return true;
    }

    // 831 obf: bootstrap.vr._vum
    method_2925(
        this: IfModel,
        arg0: unknown,
        arg1: {
            // 831 obf: bootstrap._vky
            method_1852: () => {
                method_1586: () => Model | null;
                method_1737: (arg0: unknown) => ModelRT7 | null | undefined;
                method_1588: (arg0?: { field_2194: unknown }[]) => Model | null;
                method_1738: (arg0: AnimationWrapper | null) => void;
                method_1739: () => void;
                method_1736: (arg0: unknown) => ModelRT7 | null | undefined;
            };
        }
    ): boolean {
        const var1 = arg1.method_1852();
        if (var1 === null) {
            return false;
        }
        const var2 = var1.method_1586();
        if (var2 === null) {
            return false;
        }
        const var3 = var2.method_1515();
        if (var3 !== this.field_3501) {
            this.field_3496 = true;
            this.field_3501 = var3;
        }
        if (this.field_2108 === ComponentModelType.field_3469) {
            this.method_2918(var1.method_1737(arg0));
            if (this.field_3498 === null) {
                return false;
            }
            if (this.field_3496) {
                this.field_3499 = var1.method_1588();
                if (this.field_3499 === null) {
                    return false;
                }
            }
        } else if (this.field_2108 === ComponentModelType.field_3470) {
            if (this.field_3497 !== null) {
                var1.method_1738(this.field_3497);
            } else {
                var1.method_1739();
            }
            this.method_2918(var1.method_1736(arg0));
            if (this.field_3498 === null) {
                return false;
            }
            if (this.field_3496) {
                this.field_3499 = var1.method_1586();
                if (this.field_3499 === null) {
                    return false;
                }
            }
        } else {
            this.field_3501 |= this.field_3476 << 16;
            if (!this.field_3496) {
                return true;
            }
            const var4 = this.field_3475 >>> 16;
            const var5 = this.field_3475 & 65535;
            const var6 = this.field_3476;
            field_6118[0].field_2194 = var4;
            field_6118[1].field_2194 = var5;
            field_6118[2].field_2194 = var6;
            this.field_3499 = var1.method_1588(field_6118);
            if (this.field_3499 === null) {
                return false;
            }
        }

        if (!this.field_3496) {
            this.method_2919(this.field_3498);
            this.method_2918(null);
        }
        return true;
    }

    // 831 obf: bootstrap.vr._vuo
    method_2926(this: IfModel, arg0: unknown): boolean {
        if (!this.field_3496) {
            return true;
        }
        const var1 = (this.method_2231() as { method_1998: () => { method_1483: (arg0: number, arg1: number) => unknown } })
            .method_1998()
            .method_1483(Js5ConfigGroup_.field_1277.field_1267, this.field_3475);
        if (var1 === null) {
            return false;
        }
        this.field_3499 = (var1 as typeof var1 & { method_2930: (arg0: number, arg1: unknown) => Model | null }).method_2930(10, arg0);
        if (this.field_3499 === null) {
            return false;
        }
        this.field_3501 = (var1 as typeof var1 & { method_2551: (arg0: number) => { getID: () => number } }).method_2551(10).getID();
        return true;
    }

    // 831 obf: bootstrap.vr._vup
    method_2927(
        this: IfModel,
        arg0: {
            // 831 obf: bootstrap._qmz
            getInventory: (arg0: number, arg1: boolean) => { method_1586: (arg0: boolean, arg1: undefined) => unknown };
        },
        arg1: unknown
    ): boolean {
        if (!this.field_3496) {
            return true;
        }
        const var1 = arg0.getInventory(this.field_3475, false);
        if ((this as IfModel & { inventory: unknown }).inventory === null) {
            this.method_2921();
            return true;
        }
        this.field_3499 = (
            var1.method_1586 as ((arg0: boolean, arg1: unknown) => ReturnType<typeof var1.method_1586>) & typeof var1.method_1586
        )(this.field_2108 === ComponentModelType.field_3474, this.field_3003 ? arg1 : undefined) as Model | null;
        if (this.field_3499 === null) {
            return false;
        }
        this.field_3501 = this.field_3475 | ((this.field_2108 === ComponentModelType.field_3474 ? 1 : 0) << 16);
        return true;
    }

    // 831 obf: bootstrap.vr._lga
    method_2552(
        this: IfModel,
        arg0: typeof RT7Core | undefined,
        arg1: unknown,
        arg2: typeof InventoryManager,
        arg3: PlayerEntity,
        arg4: unknown
    ): ModelRT7 | null | undefined {
        const var1 = arg3?.method_1852();
        if (this.field_3000 !== -1) {
            if (!this.method_2922(var1)) {
                return this.renderModel;
            }
        } else {
            const selector = this.field_2108;
            if (selector === ComponentModelType.field_2023) {
                if (!this.method_2923()) {
                    return this.renderModel;
                }
            } else if (selector === ComponentModelType.field_3468 || selector === ComponentModelType.field_3471) {
                if (!this.method_2924(arg0, arg1)) {
                    return this.renderModel;
                }
            } else if (selector === ComponentModelType.field_3469 || selector === ComponentModelType.field_3470 || selector === ComponentModelType.field_3472) {
                if (!this.method_2925(arg0, arg3)) {
                    return this.renderModel;
                }
            } else if (selector === ComponentModelType.field_2081) {
                if (!this.method_2926(var1)) {
                    return this.renderModel;
                }
            } else if (selector === ComponentModelType.field_3473 || selector === ComponentModelType.field_3474) {
                if (!this.method_2927(arg2, var1)) {
                    return this.renderModel;
                }
            } else {
                this.method_2921();
                return undefined;
            }
        }
        if (this.field_3496) {
            let var2 = false;
            if (this.field_3499 !== undefined && this.field_3499 !== null) {
                if (this.field_3493 !== -1 && !this.method_2928(arg1, this.field_3501, arg4)) {
                    return this.renderModel;
                }
                if (this.field_3498 === null) {
                    this.method_2918(new ModelRT7(this.field_3499, undefined, arg0));
                }
                if (this.field_3498!.method_1027() !== undefined) {
                    if (this.field_1825 === null) {
                        this.field_1825 = new ParticleSystem({ field_936: arg0 });
                    }
                } else {
                    var2 = true;
                }
            } else {
                var2 = true;
            }
            if (var2 && this.field_1825 !== null) {
                this.field_1825.method_420();
                this.field_1825 = null;
            }
            this.field_3496 = false;
            this.method_2919(this.field_3498);
            this.sourceModel = this.field_3499;
            this.field_3497 = this.field_3500;
            this.method_2918(null);
            this.field_3499 = null;
            this.field_3500 = null;
        }
        return this.renderModel;
    }

    // 831 obf: bootstrap.vr._vur
    method_2928(this: IfModel, arg0: unknown, arg1: number, arg2: unknown): boolean {
        if (this.field_3500 === null) {
            this.field_3500 = new (
                AnimationWrapper as (new (arg0: { id: number; field_1946: unknown }) => AnimationWrapper) & typeof AnimationWrapper
            )({
                id: this.field_3493,
                field_1946: (this.method_2231() as { method_1998: () => unknown }).method_1998()
            });
        }
        if (this.field_3499 === null || arg1 === -1) {
            return false;
        } else {
            return (
                this.field_3500.method_1507 as ((
                    arg0_2: unknown,
                    arg1: typeof arg0,
                    arg2_2: number,
                    arg3: number,
                    arg4: Model,
                    arg5: typeof arg2
                ) => boolean) &
                    typeof this.field_3500.method_1507
            )(
                (this.method_2231() as { method_1998: () => unknown }).method_1998(),
                arg0,
                AssetPriority.field_675,
                arg1,
                this.field_3499,
                arg2
            );
        }
    }

    // 831 obf: bootstrap.vr._mft
    method_1537(this: IfModel, arg0: unknown): AnimationBlender | null {
        if (this.field_3497 === null || !this.field_3497.method_815()) {
            return null;
        }
        if (this.field_3497.method_1083()) {
            (this.field_3497.method_1511 as ((arg0_2: typeof arg0) => void) & typeof this.field_3497.method_1511)(arg0);
        }
        (this.field_3497.method_1367 as ((arg0_2: typeof arg0) => void) & typeof this.field_3497.method_1367)(arg0);
        this.field_3497.method_1088(this.field_1354, false);
        return this.field_1354;
    }

    // 831 obf: bootstrap.vr._mfv
    method_1538(this: IfModel, arg0: Float32Array | number[], arg1: unknown): undefined {
        if (this.field_1825 === null || this.renderModel === null || this.renderModel === undefined) {
            return;
        }
        if (this.field_3497 !== null) {
            this.field_3497.method_1088(this.field_1354, false);
            (
                this.renderModel.method_1051 as ((arg0_2: ParticleSystem, arg1: typeof arg0, arg2: AnimationBlender) => void) &
                    typeof this.renderModel.method_1051
            )(this.field_1825, arg0, this.field_1354);
        } else {
            (
                this.renderModel.method_1051 as ((arg0_2: ParticleSystem, arg1: typeof arg0, arg2: null) => void) &
                    typeof this.renderModel.method_1051
            )(this.field_1825, arg0, null);
        }
        (this.field_1825.mainDraw as ((arg0: typeof arg1) => void) & typeof this.field_1825.mainDraw)(arg1);
    }

    // 831 obf: bootstrap.vr._vus
    method_2929(this: IfModel, arg0: unknown): void {
        if (this.field_3497 !== null) {
            (this.field_3497.method_1511 as ((arg0_2: typeof arg0) => void) & typeof this.field_3497.method_1511)(arg0);
        }
    }

    // 831 obf: bootstrap.vr._je
    method_420(this: IfModel): void {
        this.method_2919(null);
        this.method_2918(null);
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(IfModel.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
