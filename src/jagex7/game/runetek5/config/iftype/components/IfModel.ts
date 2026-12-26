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

// 855 obf: bootstrap.ki
export interface IfModel extends Component {
    // 855 obf: bootstrap.ki._kbe
    method_2221(arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number): void;

    // 855 obf: bootstrap.ki._kbf
    method_2222(): void;

    // 855 obf: bootstrap.ki._kco
    method_2223(): void;

    // 855 obf: bootstrap.ki._kcp
    method_2177(arg0: Packet, arg1: unknown, arg2: number, arg3: number): { field_2390: number; alpha: number };

    // 855 obf: bootstrap.ki._vug
    method_2848(arg0: number): void;

    // 855 obf: bootstrap.ki._joe
    method_743(): number;

    // 855 obf: bootstrap.ki._vui
    method_2849(arg0: number): void;

    // 855 obf: bootstrap.ki._vuk
    method_2850(): number;

    // 855 obf: bootstrap.ki._vul
    method_2851(arg0: number): void;

    // 855 obf: bootstrap.ki._vum
    method_2852(): number;

    // 855 obf: bootstrap.ki._vuo
    method_2853(arg0: Float32Array): void;

    // 855 obf: bootstrap.ki._vup
    method_2854(): Float32Array;

    // 855 obf: bootstrap.ki._vuq
    method_2855(): number;

    // 855 obf: bootstrap.ki._vus
    method_2856(arg0: number): void;

    // 855 obf: bootstrap.ki._vut
    method_2857(): Float32Array;

    // 855 obf: bootstrap.ki._vuv
    method_2858(arg0: Float32Array): void;

    // 855 obf: bootstrap.ki._vux
    method_2859(): number;

    // 855 obf: bootstrap.ki._vuz
    method_2860(arg0: number): void;

    // 855 obf: bootstrap.ki._vva
    method_2861(): number;

    // 855 obf: bootstrap.ki._vvb
    method_2862(arg0: number): void;

    // 855 obf: bootstrap.ki._vvd
    method_2863(): boolean;

    // 855 obf: bootstrap.ki._vve
    method_2864(arg0: boolean): void;

    // 855 obf: bootstrap.ki._vvf
    method_2865(): boolean;

    // 855 obf: bootstrap.ki._vvg
    method_2866(arg0: number, arg1: unknown, arg2: unknown): undefined;

    // 855 obf: bootstrap.ki._vvi
    method_2867(arg0: number, arg1: unknown, arg2: unknown): undefined;

    // 855 obf: bootstrap.ki._vvj
    method_2868(): number;

    // 855 obf: bootstrap.ki._vvk
    method_2869(arg0: number): void;

    // 855 obf: bootstrap.ki._vvm
    method_2870(): number;

    // 855 obf: bootstrap.ki._vvo
    method_2871(arg0: number): void;

    // 855 obf: bootstrap.ki._vvp
    method_2872(): number;

    // 855 obf: bootstrap.ki._vvr
    method_2873(arg0: number): void;

    // 855 obf: bootstrap.ki._vvs
    method_2874(): number;

    // 855 obf: bootstrap.ki._vvt
    method_2875(arg0: number): void;

    // 855 obf: bootstrap.ki._vvu
    method_2876(): boolean;

    // 855 obf: bootstrap.ki._vvw
    method_2877(): unknown;

    // 855 obf: bootstrap.ki._vvy
    method_2878(arg0: unknown): void;

    // 855 obf: bootstrap.ki._hoy
    method_1259(): number;

    // 855 obf: bootstrap.ki._kdo
    method_2240(arg0: number): void;

    // 855 obf: bootstrap.ki._kdp
    method_2241(): number;

    // 855 obf: bootstrap.ki._kdr
    method_2242(arg0: number): void;

    // 855 obf: bootstrap.ki._kdx
    method_2245(): boolean;

    // 855 obf: bootstrap.ki._kdy
    method_2246(arg0: boolean): void;

    // 855 obf: bootstrap.ki._vwa
    method_2879(arg0: number): void;

    // 855 obf: bootstrap.ki._vwc
    method_2880(): number;

    // 855 obf: bootstrap.ki._vwd
    method_2881(): Float32Array;

    // 855 obf: bootstrap.ki._vwe
    method_2882(arg0: Float32Array): void;

    // 855 obf: bootstrap.ki._lew
    method_2883(arg0: number): Model | null;

    // 855 obf: bootstrap.ki._vwf
    method_2884(arg0?: ModelRT7 | null | undefined): void;

    // 855 obf: bootstrap.ki._vwh
    method_2885(arg0?: ModelRT7 | null | undefined): void;

    // 855 obf: bootstrap.ki._vwi
    method_2886(): void;

    // 855 obf: bootstrap.ki._vwk
    method_2887(): void;

    // 855 obf: bootstrap.ki._vwm
    method_2888(arg0: unknown): boolean;

    // 855 obf: bootstrap.ki._vwo
    method_2889(): boolean;

    // 855 obf: bootstrap.ki._vwp
    method_2890(arg0: unknown, arg1: unknown): boolean;

    // 855 obf: bootstrap.ki._vwr
    method_2891(arg0: unknown, arg1: PlayerEntity): boolean;

    // 855 obf: bootstrap.ki._vwt
    method_2892(arg0: unknown): boolean;

    // 855 obf: bootstrap.ki._vwv
    method_2893(arg0: typeof InventoryManager, arg1: unknown): boolean;

    // 855 obf: bootstrap.ki._lfc
    method_2270(
        arg0: typeof RT7Core | undefined,
        arg1: unknown,
        arg2: typeof InventoryManager,
        arg3: PlayerEntity,
        arg4: unknown
    ): ModelRT7 | null | undefined;

    // 855 obf: bootstrap.ki._vwx
    method_2894(arg0: unknown, arg1: number, arg2: unknown): boolean;

    // 855 obf: bootstrap.ki._mep
    method_1770(arg0: unknown): AnimationBlender | null;

    // 855 obf: bootstrap.ki._meq
    method_1771(arg0: unknown, arg1: unknown): undefined;

    // 855 obf: bootstrap.ki._vwy
    method_2895(arg0: unknown): void;

    // 855 obf: bootstrap.ki._jd
    method_93(): void;
    // 855 obf: bootstrap.ki._jky
    field_2155: number;
    // 855 obf: bootstrap.ki._vsv
    field_3099: number;
    // 855 obf: bootstrap.ki._vsw
    field_3100: number;
    // 855 obf: bootstrap.ki._vsx
    field_3101: Float32Array;
    // 855 obf: bootstrap.ki._vsy
    field_3102: Float32Array;
    // 855 obf: bootstrap.ki._vta
    field_3103: number;
    // 855 obf: bootstrap.ki._vtb
    field_3104: number;
    // 855 obf: bootstrap.ki._iux
    field_2958: number;
    // 855 obf: bootstrap.ki._vtc
    field_3105: boolean;
    // 855 obf: bootstrap.ki._vtd
    field_3106: boolean;
    // 855 obf: bootstrap.ki._vtf
    field_3107: unknown[] | null;
    // 855 obf: bootstrap.ki._vth
    field_3108: unknown[] | null;
    // 855 obf: bootstrap.ki._vti
    field_3109: unknown[] | null;
    // 855 obf: bootstrap.ki._vtj
    field_3110: unknown[] | null;
    // 855 obf: bootstrap.ki._vtl
    field_3111: number;
    // 855 obf: bootstrap.ki._vtn
    field_3112: number;
    // 855 obf: bootstrap.ki._vto
    field_3113: number;
    // 855 obf: bootstrap.ki._vtq
    field_3114: number;
    // 855 obf: bootstrap.ki._vtr
    field_3115: boolean;
    // 855 obf: bootstrap.ki._vts
    field_3116: number;
    // 855 obf: bootstrap.ki._kbv
    field_2447: number;
    // 855 obf: bootstrap.ki._kbx
    field_2448: number;
    // 855 obf: bootstrap.ki._kcb
    field_2450: boolean;
    // 855 obf: bootstrap.ki._jtg
    field_1990: ParticleSystem | null;
    // 855 obf: bootstrap.ki._vtu
    field_3117: unknown;
    // 855 obf: bootstrap.ki._vtv
    field_3118: Float32Array;
    // 855 obf: bootstrap.ki._vtx
    field_3119: boolean;
    // 855 obf: bootstrap.ki._ob
    renderModel: ModelRT7 | null | undefined;
    // 855 obf: bootstrap.ki._od
    sourceModel: Model | null;
    // 855 obf: bootstrap.ki._vtz
    field_3120: AnimationWrapper | null;
    // 855 obf: bootstrap.ki._fry
    field_893: AnimationBlender;
    // 855 obf: bootstrap.ki._vua
    field_3121: ModelRT7 | null | undefined;
    // 855 obf: bootstrap.ki._vuc
    field_3122: Model | null;
    // 855 obf: bootstrap.ki._vud
    field_3123: AnimationWrapper | null;
    // 855 obf: bootstrap.ki._vue
    field_3124: number;
}

// 855 obf: bootstrap.ki

// Candidate method: _kcp = decodeSpecific

// 855 obf: bootstrap.ki.c
const field_5940 = [
    {
        // 855 obf: bootstrap.ki._qai
        field_3098: -1
    },
    {
        // 855 obf: bootstrap.ki._qai
        field_3098: -1
    },
    {
        // 855 obf: bootstrap.ki._qai
        field_3098: -1
    }
];
// 855 obf: bootstrap.ki.d
const field_5941 = 5;
// 855 obf: bootstrap.ki.a
const field_5942 = 5;

// 855 obf: bootstrap.ki.<init>
// 855 obf: bootstrap.ki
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
    this.method_2222();
    BrowserRuntime.method_16(this, Component, arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9 as (arg0: number) => void, arg10);
} as {
    // 855 obf: bootstrap.ki.<init>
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

    // 855 obf: bootstrap.ki.<init>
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
    // 855 obf: bootstrap.ki.prototype
    prototype: Pick<
        IfModel,
        | 'method_2221'
        | 'method_2222'
        | 'method_2223'
        | 'method_2177'
        | 'method_2848'
        | 'method_743'
        | 'method_2849'
        | 'method_2850'
        | 'method_2851'
        | 'method_2852'
        | 'method_2853'
        | 'method_2854'
        | 'method_2855'
        | 'method_2856'
        | 'method_2857'
        | 'method_2858'
        | 'method_2859'
        | 'method_2860'
        | 'method_2861'
        | 'method_2862'
        | 'method_2863'
        | 'method_2864'
        | 'method_2865'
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
        | 'method_1259'
        | 'method_2240'
        | 'method_2241'
        | 'method_2242'
        | 'method_2245'
        | 'method_2246'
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
        | 'method_2270'
        | 'method_2894'
        | 'method_1770'
        | 'method_1771'
        | 'method_2895'
        | 'method_93'
    >;
};
BrowserRuntime.method_15(Component, IfModel);
// 855 obf: bootstrap.ki
class IfModelMethods {
    // 855 obf: bootstrap.ki._kbe
    method_2221(this: IfModel, arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number): void {
        this.method_2105(arg0, arg1, arg2, arg3, arg4);
    }

    // 855 obf: bootstrap.ki._kbf
    method_2222(this: IfModel): void {
        this.field_2155 = ComponentModelType.field_1621;
        this.field_3099 = -1;
        this.field_3100 = -1;
        this.field_3101 = new Float32Array(3);
        this.field_3102 = new Float32Array(3);
        this.field_3103 = 100;
        this.field_3104 = 0;
        this.field_2958 = 0;
        this.field_3105 = false;
        this.field_3106 = false;
        this.field_3107 = null;
        this.field_3108 = null;
        this.field_3109 = null;
        this.field_3110 = null;
        this.field_3111 = 0;
        this.field_3112 = 0;
        this.field_3113 = 0;
        this.field_3114 = 0;
        this.field_3115 = false;
        this.field_3116 = -1;
        this.field_2447 = -1;
        this.field_2448 = 0;
        this.field_2450 = false;
        this.field_1990 = null;
        this.field_3117 = undefined;
        this.field_3118 = new Float32Array(2);
        this.field_3119 = true;
        this.renderModel = null;
        this.sourceModel = null;
        this.field_3120 = null;
        this.field_1990 = null;
        this.field_893 = new AnimationBlender();
        this.field_3121 = null;
        this.field_3122 = null;
        this.field_3123 = null;
        this.field_3124 = -1;
    }

    // 855 obf: bootstrap.ki._kco
    method_2223(this: IfModel): void {
        this.method_2222();
        this.method_2106();
    }

    // 855 obf: bootstrap.ki._kcp
    method_2177(this: IfModel, arg0: Packet, arg1: unknown, arg2: number, arg3: number): { field_2390: number; alpha: number } {
        this.field_2155 = ComponentModelType.field_1621;
        this.field_3099 = arg0.gSmart2or4null();
        const var1 = arg0.g1();
        const var2 = (var1 & 1) === 1;
        this.field_3115 = (var1 & 2) === 2;
        this.field_3105 = (var1 & 4) === 4;
        this.field_3106 = (var1 & 8) === 8;
        if (var2) {
            this.field_3102[0] = arg0.method_647();
            this.field_3102[1] = arg0.method_647();
            this.field_3101[0] = arg0.method_142();
            this.field_3101[1] = arg0.method_142();
            this.field_3101[2] = arg0.method_142();
            this.field_3103 = arg0.method_142();
        } else if (this.field_3115) {
            this.field_3102[0] = arg0.method_647();
            this.field_3102[1] = arg0.method_647();
            this.field_3102[2] = arg0.method_647();
            this.field_3101[0] = arg0.method_142();
            this.field_3101[1] = arg0.method_142();
            this.field_3101[2] = arg0.method_142();
            this.field_3103 = arg0.method_647();
        }

        this.field_3116 = arg0.gSmart2or4null();
        if (arg2 !== 0) {
            this.field_3104 = arg0.method_142();
        }
        if (arg3 !== 0) {
            this.field_2958 = arg0.method_142();
        }
        return {
            field_2390: 0,
            alpha: 255
        };
    }

    // 855 obf: bootstrap.ki._vug
    method_2848(this: IfModel, arg0: number): void {
        if (this.field_2155 !== arg0) {
            this.method_2886();
            this.method_2885(null);
            this.field_2155 = arg0;
        }
    }

    // 855 obf: bootstrap.ki._joe
    method_743(this: IfModel): number {
        return this.field_2155;
    }

    // 855 obf: bootstrap.ki._vui
    method_2849(this: IfModel, arg0: number): void {
        if (this.field_3099 !== arg0) {
            this.method_2886();
            this.method_2885(null);
            this.field_3099 = arg0;
        }
    }

    // 855 obf: bootstrap.ki._vuk
    method_2850(this: IfModel): number {
        return this.field_3099;
    }

    // 855 obf: bootstrap.ki._vul
    method_2851(this: IfModel, arg0: number): void {
        if (this.field_3100 !== arg0) {
            this.method_2886();
            this.method_2885(null);
            this.field_3100 = arg0;
        }
    }

    // 855 obf: bootstrap.ki._vum
    method_2852(this: IfModel): number {
        return this.field_3100;
    }

    // 855 obf: bootstrap.ki._vuo
    method_2853(this: IfModel, arg0: Float32Array): void {
        this.field_3101 = arg0;
    }

    // 855 obf: bootstrap.ki._vup
    method_2854(this: IfModel): Float32Array {
        return this.field_3101;
    }

    // 855 obf: bootstrap.ki._vuq
    method_2855(this: IfModel): number {
        return this.field_3103;
    }

    // 855 obf: bootstrap.ki._vus
    method_2856(this: IfModel, arg0: number): void {
        this.field_3103 = arg0;
    }

    // 855 obf: bootstrap.ki._vut
    method_2857(this: IfModel): Float32Array {
        return this.field_3102;
    }

    // 855 obf: bootstrap.ki._vuv
    method_2858(this: IfModel, arg0: Float32Array): void {
        this.field_3102 = arg0;
    }

    // 855 obf: bootstrap.ki._vux
    method_2859(this: IfModel): number {
        return this.field_3104;
    }

    // 855 obf: bootstrap.ki._vuz
    method_2860(this: IfModel, arg0: number): void {
        this.field_3104 = arg0;
    }

    // 855 obf: bootstrap.ki._vva
    method_2861(this: IfModel): number {
        return this.field_2958;
    }

    // 855 obf: bootstrap.ki._vvb
    method_2862(this: IfModel, arg0: number): void {
        this.field_2958 = arg0;
    }

    // 855 obf: bootstrap.ki._vvd
    method_2863(this: IfModel): boolean {
        return this.field_3105;
    }

    // 855 obf: bootstrap.ki._vve
    method_2864(this: IfModel, arg0: boolean): void {
        this.field_3105 = arg0;
    }

    // 855 obf: bootstrap.ki._vvf
    method_2865(this: IfModel): boolean {
        return this.field_3106;
    }

    // 855 obf: bootstrap.ki._vvg
    method_2866(this: IfModel, arg0: number, arg1: unknown, arg2: unknown): undefined {
        if (arg0 >= field_5942) {
            return;
        }
        if (this.field_3107 === null) {
            this.field_3107 = new Array<unknown>(field_5942);
            this.field_3108 = new Array<unknown>(field_5942);
        }
        this.field_3107[arg0] = arg1;
        this.field_3108![arg0] = arg2;
        this.method_2886();
    }

    // 855 obf: bootstrap.ki._vvi
    method_2867(this: IfModel, arg0: number, arg1: unknown, arg2: unknown): undefined {
        if (arg0 >= field_5941) {
            return;
        }
        if (this.field_3109 === null) {
            this.field_3109 = new Array<unknown>(field_5941);
            this.field_3110 = new Array<unknown>(field_5941);
        }
        this.field_3109[arg0] = arg1;
        this.field_3110![arg0] = arg2;
        this.method_2886();
    }

    // 855 obf: bootstrap.ki._vvj
    method_2868(this: IfModel): number {
        return this.field_3111;
    }

    // 855 obf: bootstrap.ki._vvk
    method_2869(this: IfModel, arg0: number): void {
        this.field_3111 = arg0;
    }

    // 855 obf: bootstrap.ki._vvm
    method_2870(this: IfModel): number {
        return this.field_3112;
    }

    // 855 obf: bootstrap.ki._vvo
    method_2871(this: IfModel, arg0: number): void {
        this.field_3112 = arg0;
    }

    // 855 obf: bootstrap.ki._vvp
    method_2872(this: IfModel): number {
        return this.field_3113;
    }

    // 855 obf: bootstrap.ki._vvr
    method_2873(this: IfModel, arg0: number): void {
        this.field_3113 = arg0;
    }

    // 855 obf: bootstrap.ki._vvs
    method_2874(this: IfModel): number {
        return this.field_3114;
    }

    // 855 obf: bootstrap.ki._vvt
    method_2875(this: IfModel, arg0: number): void {
        this.field_3114 = arg0;
    }

    // 855 obf: bootstrap.ki._vvu
    method_2876(this: IfModel): boolean {
        return this.field_3115;
    }

    // 855 obf: bootstrap.ki._vvw
    method_2877(this: IfModel): unknown {
        return this.field_3117;
    }

    // 855 obf: bootstrap.ki._vvy
    method_2878(this: IfModel, arg0: unknown): void {
        if (this.field_3117 !== arg0) {
            this.method_2886();
            this.field_3117 = arg0;
        }
    }

    // 855 obf: bootstrap.ki._hoy
    method_1259(this: IfModel): number {
        return this.field_2447;
    }

    // 855 obf: bootstrap.ki._kdo
    method_2240(this: IfModel, arg0: number): void {
        if (this.field_2447 !== arg0) {
            this.method_2886();
            this.method_2885(null);
            this.field_2447 = arg0;
        }
    }

    // 855 obf: bootstrap.ki._kdp
    method_2241(this: IfModel): number {
        return this.field_2448;
    }

    // 855 obf: bootstrap.ki._kdr
    method_2242(this: IfModel, arg0: number): void {
        if (this.field_2448 !== arg0) {
            this.method_2886();
            this.field_2448 = arg0;
        }
    }

    // 855 obf: bootstrap.ki._kdx
    method_2245(this: IfModel): boolean {
        return this.field_2450;
    }

    // 855 obf: bootstrap.ki._kdy
    method_2246(this: IfModel, arg0: boolean): void {
        this.field_2450 = arg0;
    }

    // 855 obf: bootstrap.ki._vwa
    method_2879(this: IfModel, arg0: number): void {
        if (this.field_3116 !== arg0) {
            this.field_3116 = arg0;
            this.method_2886();
        }
    }

    // 855 obf: bootstrap.ki._vwc
    method_2880(this: IfModel): number {
        return this.field_3116;
    }

    // 855 obf: bootstrap.ki._vwd
    method_2881(this: IfModel): Float32Array {
        return this.field_3118;
    }

    // 855 obf: bootstrap.ki._vwe
    method_2882(this: IfModel, arg0: Float32Array): void {
        this.field_3118 = arg0;
    }

    // 855 obf: bootstrap.ki._lew
    method_2883(this: IfModel, arg0: number): Model | null {
        const var1 = (
            this.method_2107() as {
                method_247: () => { getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown };
            }
        )
            .method_247()
            .getFile(Js5Archive.field_394, arg0, 0, Js5FetchPriority.field_324, Priority.HIGH);
        if (var1 === null || var1 === undefined) {
            return null;
        }
        const var2 = new (Model as (new (arg0: typeof var1) => Model) & typeof Model)(var1);
        if (var2.method_1939() < 13) {
            var2.method_1942(2);
        }
        return var2;
    }

    // 855 obf: bootstrap.ki._vwf
    method_2884(this: IfModel, arg0?: ModelRT7 | null | undefined): void {
        if (arg0 !== null && arg0 !== undefined) {
            arg0.method_90();
        }
        if (this.field_3121 !== null && this.field_3121 !== undefined) {
            this.field_3121.method_91();
        }
        this.field_3121 = arg0;
    }

    // 855 obf: bootstrap.ki._vwh
    method_2885(this: IfModel, arg0?: ModelRT7 | null | undefined): void {
        if (arg0 !== null && arg0 !== undefined) {
            arg0.method_90();
        }
        if (this.renderModel !== null && this.renderModel !== undefined) {
            this.renderModel.method_91();
        }
        this.renderModel = arg0;
    }

    // 855 obf: bootstrap.ki._vwi
    method_2886(this: IfModel): void {
        this.field_3119 = true;
        this.method_2884(null);
        this.field_3122 = null;
        this.field_3123 = null;
    }

    // 855 obf: bootstrap.ki._vwk
    method_2887(this: IfModel): void {
        this.method_2884(undefined);
        this.field_3122 = this.field_3123 = null;
    }

    // 855 obf: bootstrap.ki._vwm
    method_2888(this: IfModel, arg0: unknown): boolean {
        if (!this.field_3119) {
            return true;
        }
        const var1 = (this.method_2107() as { method_1977: () => { method_1317: (arg0: number, arg1: number) => unknown } })
            .method_1977()
            .method_1317(Js5ConfigGroup_.field_340.field_330, this.field_2447);
        if (var1 === null) {
            return false;
        }
        this.field_3122 = (var1 as typeof var1 & { method_2896: (arg0: number, arg1: unknown) => Model | null }).method_2896(
            this.field_2448,
            this.field_2450 ? arg0 : undefined
        );
        if (this.field_3122 === null) {
            return false;
        }
        this.field_3124 = (var1 as typeof var1 & { method_2269: (arg0: number) => { getID: () => number } })
            .method_2269(this.field_2448)
            .getID();
        return true;
    }

    // 855 obf: bootstrap.ki._vwo
    method_2889(this: IfModel): boolean {
        if (this.field_3099 === -1) {
            this.method_2887();
            return true;
        }
        if (!this.field_3119) {
            return true;
        }
        this.field_3122 = this.method_2883(this.field_3099);
        if (this.field_3122 === null) {
            return false;
        }
        if (this.field_3107 !== null) {
            (this.field_3122.method_1944 as ((arg0: number[], arg1: unknown[] | null) => void) & typeof this.field_3122.method_1944)(
                this.field_3107 as number[],
                this.field_3108
            );
        }
        if (this.field_3109 !== null) {
            (this.field_3122.method_1946 as ((arg0: number[], arg1: unknown[] | null) => void) & typeof this.field_3122.method_1946)(
                this.field_3109 as number[],
                this.field_3110
            );
        }
        this.field_3124 = this.field_3099;
        return true;
    }

    // 855 obf: bootstrap.ki._vwp
    method_2890(this: IfModel, arg0: unknown, arg1: unknown): boolean {
        this.field_3124 = this.field_3099;
        const var1 = (this.method_2107() as { method_1977: () => { method_1317: (arg0: number, arg1: number) => unknown } })
            .method_1977()
            .method_1317(Js5ConfigGroup_.field_339.field_330, this.field_3099);
        if (var1 === null) {
            return false;
        }
        if (this.field_2155 === ComponentModelType.field_3091) {
            this.method_2884(
                (var1 as typeof var1 & { method_2844: (arg0: unknown, arg1: unknown) => ModelRT7 | null | undefined }).method_2844(
                    arg0,
                    this.field_3117
                )
            );
            if (this.field_3121 === null) {
                return false;
            }
            if (this.field_3119) {
                this.field_3122 = (var1 as typeof var1 & { method_2480: (arg0: unknown) => Model | null }).method_2480(this.field_3117);
            }
        } else {
            this.method_2884(
                (
                    var1 as typeof var1 & {
                        method_2847: (arg0: unknown, arg1: unknown, arg2: number, arg3: unknown) => ModelRT7 | null | undefined;
                    }
                ).method_2847(arg0, arg1, AssetPriority.field_2009, this.field_3117)
            );
            if (this.field_3121 === null) {
                return false;
            }
            if (this.field_3119) {
                this.field_3122 = (
                    var1 as typeof var1 & { method_2478: (arg0: unknown, arg1: unknown, arg2: number, arg3: unknown) => Model | null }
                ).method_2478(arg0, arg1, AssetPriority.field_2009, this.field_3117);
            }
        }
        if (!this.field_3119) {
            this.method_2885(this.field_3121);
            this.method_2884(null);
        }
        return true;
    }

    // 855 obf: bootstrap.ki._vwr
    method_2891(
        this: IfModel,
        arg0: unknown,
        arg1: {
            // 855 obf: bootstrap._vnc
            method_2286: () => {
                method_2478: () => Model | null;
                method_2844: (arg0: unknown) => ModelRT7 | null | undefined;
                method_2480: (arg0?: { field_3098: unknown }[]) => Model | null;
                method_2845: (arg0: AnimationWrapper | null) => void;
                method_2846: () => void;
                method_2847: (arg0: unknown) => ModelRT7 | null | undefined;
            };
        }
    ): boolean {
        const var1 = arg1.method_2286();
        if (var1 === null) {
            return false;
        }
        const var2 = var1.method_2478();
        if (var2 === null) {
            return false;
        }
        const var3 = var2.method_1748();
        if (var3 !== this.field_3124) {
            this.field_3119 = true;
            this.field_3124 = var3;
        }
        if (this.field_2155 === ComponentModelType.field_3092) {
            this.method_2884(var1.method_2844(arg0));
            if (this.field_3121 === null) {
                return false;
            }
            if (this.field_3119) {
                this.field_3122 = var1.method_2480();
                if (this.field_3122 === null) {
                    return false;
                }
            }
        } else if (this.field_2155 === ComponentModelType.field_3093) {
            if (this.field_3120 !== null) {
                var1.method_2845(this.field_3120);
            } else {
                var1.method_2846();
            }
            this.method_2884(var1.method_2847(arg0));
            if (this.field_3121 === null) {
                return false;
            }
            if (this.field_3119) {
                this.field_3122 = var1.method_2478();
                if (this.field_3122 === null) {
                    return false;
                }
            }
        } else {
            this.field_3124 |= this.field_3100 << 16;
            if (!this.field_3119) {
                return true;
            }
            const var4 = this.field_3099 >>> 16;
            const var5 = this.field_3099 & 65535;
            const var6 = this.field_3100;
            field_5940[0].field_3098 = var4;
            field_5940[1].field_3098 = var5;
            field_5940[2].field_3098 = var6;
            this.field_3122 = var1.method_2480(field_5940);
            if (this.field_3122 === null) {
                return false;
            }
        }

        if (!this.field_3119) {
            this.method_2885(this.field_3121);
            this.method_2884(null);
        }
        return true;
    }

    // 855 obf: bootstrap.ki._vwt
    method_2892(this: IfModel, arg0: unknown): boolean {
        if (!this.field_3119) {
            return true;
        }
        const var1 = (this.method_2107() as { method_1977: () => { method_1317: (arg0: number, arg1: number) => unknown } })
            .method_1977()
            .method_1317(Js5ConfigGroup_.field_340.field_330, this.field_3099);
        if (var1 === null) {
            return false;
        }
        this.field_3122 = (var1 as typeof var1 & { method_2896: (arg0: number, arg1: unknown) => Model | null }).method_2896(10, arg0);
        if (this.field_3122 === null) {
            return false;
        }
        this.field_3124 = (var1 as typeof var1 & { method_2269: (arg0: number) => { getID: () => number } }).method_2269(10).getID();
        return true;
    }

    // 855 obf: bootstrap.ki._vwv
    method_2893(
        this: IfModel,
        arg0: {
            // 855 obf: bootstrap._qoj
            getInventory: (arg0: number, arg1: boolean) => { method_2478: (arg0: boolean, arg1: undefined) => unknown };
        },
        arg1: unknown
    ): boolean {
        if (!this.field_3119) {
            return true;
        }
        const var1 = arg0.getInventory(this.field_3099, false);
        if ((this as IfModel & { inventory: unknown }).inventory === null) {
            this.method_2887();
            return true;
        }
        this.field_3122 = (
            var1.method_2478 as ((arg0: boolean, arg1: unknown) => ReturnType<typeof var1.method_2478>) & typeof var1.method_2478
        )(this.field_2155 === ComponentModelType.field_3097, this.field_2450 ? arg1 : undefined) as Model | null;
        if (this.field_3122 === null) {
            return false;
        }
        this.field_3124 = this.field_3099 | ((this.field_2155 === ComponentModelType.field_3097 ? 1 : 0) << 16);
        return true;
    }

    // 855 obf: bootstrap.ki._lfc
    method_2270(
        this: IfModel,
        arg0: typeof RT7Core | undefined,
        arg1: unknown,
        arg2: typeof InventoryManager,
        arg3: PlayerEntity,
        arg4: unknown
    ): ModelRT7 | null | undefined {
        const var1 = arg3?.method_2286();
        if (this.field_2447 !== -1) {
            if (!this.method_2888(var1)) {
                return this.renderModel;
            }
        } else {
            const selector = this.field_2155;
            if (selector === ComponentModelType.field_1621) {
                if (!this.method_2889()) {
                    return this.renderModel;
                }
            } else if (selector === ComponentModelType.field_3091 || selector === ComponentModelType.field_3094) {
                if (!this.method_2890(arg0, arg1)) {
                    return this.renderModel;
                }
            } else if (selector === ComponentModelType.field_3092 || selector === ComponentModelType.field_3093 || selector === ComponentModelType.field_3095) {
                if (!this.method_2891(arg0, arg3)) {
                    return this.renderModel;
                }
            } else if (selector === ComponentModelType.field_1108) {
                if (!this.method_2892(var1)) {
                    return this.renderModel;
                }
            } else if (selector === ComponentModelType.field_3096 || selector === ComponentModelType.field_3097) {
                if (!this.method_2893(arg2, var1)) {
                    return this.renderModel;
                }
            } else {
                this.method_2887();
                return undefined;
            }
        }
        if (this.field_3119) {
            let var2 = false;
            if (this.field_3122 !== undefined && this.field_3122 !== null) {
                if (this.field_3116 !== -1 && !this.method_2894(arg1, this.field_3124, arg4)) {
                    return this.renderModel;
                }
                if (this.field_3121 === null) {
                    this.method_2884(new ModelRT7(this.field_3122, undefined, arg0));
                }
                if (this.field_3121!.method_979() !== undefined) {
                    if (this.field_1990 === null) {
                        this.field_1990 = new ParticleSystem({ field_129: arg0 });
                    }
                } else {
                    var2 = true;
                }
            } else {
                var2 = true;
            }
            if (var2 && this.field_1990 !== null) {
                this.field_1990.method_93();
                this.field_1990 = null;
            }
            this.field_3119 = false;
            this.method_2885(this.field_3121);
            this.sourceModel = this.field_3122;
            this.field_3120 = this.field_3123;
            this.method_2884(null);
            this.field_3122 = null;
            this.field_3123 = null;
        }
        return this.renderModel;
    }

    // 855 obf: bootstrap.ki._vwx
    method_2894(this: IfModel, arg0: unknown, arg1: number, arg2: unknown): boolean {
        if (this.field_3123 === null) {
            this.field_3123 = new (
                AnimationWrapper as (new (arg0: { id: number; field_1634: unknown }) => AnimationWrapper) & typeof AnimationWrapper
            )({
                id: this.field_3116,
                field_1634: (this.method_2107() as { method_1977: () => unknown }).method_1977()
            });
        }
        if (this.field_3122 === null || arg1 === -1) {
            return false;
        } else {
            return (
                this.field_3123.method_1712 as ((
                    arg0_2: unknown,
                    arg1: typeof arg0,
                    arg2_2: number,
                    arg3: number,
                    arg4: Model,
                    arg5: typeof arg2
                ) => boolean) &
                    typeof this.field_3123.method_1712
            )(
                (this.method_2107() as { method_1977: () => unknown }).method_1977(),
                arg0,
                AssetPriority.field_636,
                arg1,
                this.field_3122,
                arg2
            );
        }
    }

    // 855 obf: bootstrap.ki._mep
    method_1770(this: IfModel, arg0: unknown): AnimationBlender | null {
        if (this.field_3120 === null || !this.field_3120.method_233()) {
            return null;
        }
        if (this.field_3120.method_1053()) {
            (this.field_3120.method_1716 as ((arg0_2: typeof arg0) => void) & typeof this.field_3120.method_1716)(arg0);
        }
        (this.field_3120.method_356 as ((arg0_2: typeof arg0) => void) & typeof this.field_3120.method_356)(arg0);
        this.field_3120.method_1058(this.field_893, false);
        return this.field_893;
    }

    // 855 obf: bootstrap.ki._meq
    method_1771(this: IfModel, arg0: Float32Array | number[], arg1: unknown): undefined {
        if (this.field_1990 === null || this.renderModel === null || this.renderModel === undefined) {
            return;
        }
        if (this.field_3120 !== null) {
            this.field_3120.method_1058(this.field_893, false);
            (
                this.renderModel.method_1003 as ((arg0_2: ParticleSystem, arg1: typeof arg0, arg2: AnimationBlender) => void) &
                    typeof this.renderModel.method_1003
            )(this.field_1990, arg0, this.field_893);
        } else {
            (
                this.renderModel.method_1003 as ((arg0_2: ParticleSystem, arg1: typeof arg0, arg2: null) => void) &
                    typeof this.renderModel.method_1003
            )(this.field_1990, arg0, null);
        }
        (this.field_1990.mainDraw as ((arg0: typeof arg1) => void) & typeof this.field_1990.mainDraw)(arg1);
    }

    // 855 obf: bootstrap.ki._vwy
    method_2895(this: IfModel, arg0: unknown): void {
        if (this.field_3120 !== null) {
            (this.field_3120.method_1716 as ((arg0_2: typeof arg0) => void) & typeof this.field_3120.method_1716)(arg0);
        }
    }

    // 855 obf: bootstrap.ki._jd
    method_93(this: IfModel): void {
        this.method_2885(null);
        this.method_2884(null);
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(IfModel.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
