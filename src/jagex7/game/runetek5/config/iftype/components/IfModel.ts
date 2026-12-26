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

// 780 obf: bootstrap.pr
export interface IfModel extends Component {
    // 780 obf: bootstrap.pr._jqb
    method_1765(arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number): void;

    // 780 obf: bootstrap.pr._jqd
    method_2427(): void;

    // 780 obf: bootstrap.pr._jrh
    method_1766(): void;

    // 780 obf: bootstrap.pr._jri
    method_1764(arg0: Packet, arg1: unknown, arg2: number, arg3: number): { field_2148: number; alpha: number };

    // 780 obf: bootstrap.pr._ufm
    method_2428(arg0: number): void;

    // 780 obf: bootstrap.pr._jdx
    method_878(): number;

    // 780 obf: bootstrap.pr._ufn
    method_2429(arg0: number): void;

    // 780 obf: bootstrap.pr._ufo
    method_2430(): number;

    // 780 obf: bootstrap.pr._ufq
    method_2431(arg0: number): void;

    // 780 obf: bootstrap.pr._ufs
    method_2432(): number;

    // 780 obf: bootstrap.pr._ufu
    method_2433(arg0: Float32Array): void;

    // 780 obf: bootstrap.pr._ufv
    method_2434(): Float32Array;

    // 780 obf: bootstrap.pr._ufx
    method_2435(): number;

    // 780 obf: bootstrap.pr._ufz
    method_2436(arg0: number): void;

    // 780 obf: bootstrap.pr._uga
    method_2437(): Float32Array;

    // 780 obf: bootstrap.pr._ugc
    method_2438(arg0: Float32Array): void;

    // 780 obf: bootstrap.pr._ugd
    method_2439(): number;

    // 780 obf: bootstrap.pr._ugf
    method_2440(arg0: number): void;

    // 780 obf: bootstrap.pr._ugh
    method_2441(): number;

    // 780 obf: bootstrap.pr._ugi
    method_2442(arg0: number): void;

    // 780 obf: bootstrap.pr._ugk
    method_2443(): boolean;

    // 780 obf: bootstrap.pr._ugm
    method_2444(arg0: boolean): void;

    // 780 obf: bootstrap.pr._ugn
    method_2445(): boolean;

    // 780 obf: bootstrap.pr._ugp
    method_2446(arg0: number, arg1: unknown, arg2: unknown): undefined;

    // 780 obf: bootstrap.pr._ugr
    method_2447(arg0: number, arg1: unknown, arg2: unknown): undefined;

    // 780 obf: bootstrap.pr._ugt
    method_2448(): number;

    // 780 obf: bootstrap.pr._ugv
    method_2449(arg0: number): void;

    // 780 obf: bootstrap.pr._ugw
    method_2450(): number;

    // 780 obf: bootstrap.pr._ugy
    method_2451(arg0: number): void;

    // 780 obf: bootstrap.pr._ugz
    method_2452(): number;

    // 780 obf: bootstrap.pr._uha
    method_2453(arg0: number): void;

    // 780 obf: bootstrap.pr._uhc
    method_2454(): number;

    // 780 obf: bootstrap.pr._uhe
    method_2455(arg0: number): void;

    // 780 obf: bootstrap.pr._uhg
    method_2456(): boolean;

    // 780 obf: bootstrap.pr._uhi
    method_2457(): unknown;

    // 780 obf: bootstrap.pr._uhk
    method_2458(arg0: unknown): void;

    // 780 obf: bootstrap.pr._hir
    method_1757(): number;

    // 780 obf: bootstrap.pr._jsk
    method_2459(arg0: number): void;

    // 780 obf: bootstrap.pr._jsl
    method_2460(): number;

    // 780 obf: bootstrap.pr._jsn
    method_2461(arg0: number): void;

    // 780 obf: bootstrap.pr._jss
    method_2462(): boolean;

    // 780 obf: bootstrap.pr._jst
    method_2463(arg0: boolean): void;

    // 780 obf: bootstrap.pr._uhl
    method_2464(arg0: number): void;

    // 780 obf: bootstrap.pr._uhn
    method_2465(): number;

    // 780 obf: bootstrap.pr._uho
    method_2466(): Float32Array;

    // 780 obf: bootstrap.pr._uhq
    method_2467(arg0: Float32Array): void;

    // 780 obf: bootstrap.pr._kri
    method_2036(arg0: number): Model | null;

    // 780 obf: bootstrap.pr._uhs
    method_2468(arg0?: ModelRT7 | null | undefined): void;

    // 780 obf: bootstrap.pr._uht
    method_2469(arg0?: ModelRT7 | null | undefined): void;

    // 780 obf: bootstrap.pr._uhu
    method_2470(): void;

    // 780 obf: bootstrap.pr._uhw
    method_2471(): void;

    // 780 obf: bootstrap.pr._uhx
    method_2472(arg0: unknown): boolean;

    // 780 obf: bootstrap.pr._uhy
    method_2473(): boolean;

    // 780 obf: bootstrap.pr._uia
    method_2474(arg0: unknown, arg1: unknown): boolean;

    // 780 obf: bootstrap.pr._uic
    method_2475(arg0: unknown, arg1: PlayerEntity): boolean;

    // 780 obf: bootstrap.pr._uie
    method_2476(arg0: unknown): boolean;

    // 780 obf: bootstrap.pr._uif
    method_2477(arg0: typeof InventoryManager, arg1: unknown): boolean;

    // 780 obf: bootstrap.pr._krl
    method_1483(
        arg0: typeof RT7Core | undefined,
        arg1: unknown,
        arg2: typeof InventoryManager,
        arg3: PlayerEntity,
        arg4: unknown
    ): ModelRT7 | null | undefined;

    // 780 obf: bootstrap.pr._uih
    method_2478(arg0: unknown, arg1: number, arg2: unknown): boolean;

    // 780 obf: bootstrap.pr._lpt
    method_2479(arg0: unknown): AnimationBlender | null;

    // 780 obf: bootstrap.pr._lpv
    method_2480(arg0: unknown, arg1: unknown): undefined;

    // 780 obf: bootstrap.pr._uij
    method_2481(arg0: unknown): void;

    // 780 obf: bootstrap.pr._iq
    method_607(): void;
    // 780 obf: bootstrap.pr._jaq
    field_2579: number;
    // 780 obf: bootstrap.pr._udw
    field_2950: number;
    // 780 obf: bootstrap.pr._udx
    field_2951: number;
    // 780 obf: bootstrap.pr._udy
    field_2952: Float32Array;
    // 780 obf: bootstrap.pr._uea
    field_2953: Float32Array;
    // 780 obf: bootstrap.pr._uec
    field_2954: number;
    // 780 obf: bootstrap.pr._uee
    field_2955: number;
    // 780 obf: bootstrap.pr._iko
    field_2956: number;
    // 780 obf: bootstrap.pr._uef
    field_2957: boolean;
    // 780 obf: bootstrap.pr._ueh
    field_2958: boolean;
    // 780 obf: bootstrap.pr._uej
    field_2959: unknown[] | null;
    // 780 obf: bootstrap.pr._uel
    field_2960: unknown[] | null;
    // 780 obf: bootstrap.pr._uem
    field_2961: unknown[] | null;
    // 780 obf: bootstrap.pr._uen
    field_2962: unknown[] | null;
    // 780 obf: bootstrap.pr._uep
    field_2963: number;
    // 780 obf: bootstrap.pr._ueq
    field_2964: number;
    // 780 obf: bootstrap.pr._ues
    field_2965: number;
    // 780 obf: bootstrap.pr._uet
    field_2966: number;
    // 780 obf: bootstrap.pr._ueu
    field_2967: boolean;
    // 780 obf: bootstrap.pr._uew
    field_2968: number;
    // 780 obf: bootstrap.pr._jqq
    field_2969: number;
    // 780 obf: bootstrap.pr._jqr
    field_2970: number;
    // 780 obf: bootstrap.pr._jqw
    field_2971: boolean;
    // 780 obf: bootstrap.pr._jiy
    field_1353: ParticleSystem | null;
    // 780 obf: bootstrap.pr._uey
    field_2972: unknown;
    // 780 obf: bootstrap.pr._uez
    field_2973: Float32Array;
    // 780 obf: bootstrap.pr._ufb
    field_2974: boolean;
    // 780 obf: bootstrap.pr._mz
    renderModel: ModelRT7 | null | undefined;
    // 780 obf: bootstrap.pr._nc
    sourceModel: Model | null;
    // 780 obf: bootstrap.pr._ufc
    field_2975: AnimationWrapper | null;
    // 780 obf: bootstrap.pr._foc
    field_1113: AnimationBlender;
    // 780 obf: bootstrap.pr._ufe
    field_2976: ModelRT7 | null | undefined;
    // 780 obf: bootstrap.pr._ufg
    field_2977: Model | null;
    // 780 obf: bootstrap.pr._ufi
    field_2978: AnimationWrapper | null;
    // 780 obf: bootstrap.pr._ufk
    field_2979: number;
}

// 780 obf: bootstrap.pr

// Candidate method: _jri = decodeSpecific

// 780 obf: bootstrap.pr.c
const field_5499 = [
    {
        // 780 obf: bootstrap.pr._pcl
        field_2721: -1
    },
    {
        // 780 obf: bootstrap.pr._pcl
        field_2721: -1
    },
    {
        // 780 obf: bootstrap.pr._pcl
        field_2721: -1
    }
];
// 780 obf: bootstrap.pr.d
const field_5500 = 5;
// 780 obf: bootstrap.pr.a
const field_5501 = 5;

// 780 obf: bootstrap.pr.<init>
// 780 obf: bootstrap.pr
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
    this.method_2427();
    BrowserRuntime.method_16(this, Component, arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9 as (arg0: number) => void, arg10);
} as {
    // 780 obf: bootstrap.pr.<init>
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

    // 780 obf: bootstrap.pr.<init>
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
    // 780 obf: bootstrap.pr.prototype
    prototype: Pick<
        IfModel,
        | 'method_1765'
        | 'method_2427'
        | 'method_1766'
        | 'method_1764'
        | 'method_2428'
        | 'method_878'
        | 'method_2429'
        | 'method_2430'
        | 'method_2431'
        | 'method_2432'
        | 'method_2433'
        | 'method_2434'
        | 'method_2435'
        | 'method_2436'
        | 'method_2437'
        | 'method_2438'
        | 'method_2439'
        | 'method_2440'
        | 'method_2441'
        | 'method_2442'
        | 'method_2443'
        | 'method_2444'
        | 'method_2445'
        | 'method_2446'
        | 'method_2447'
        | 'method_2448'
        | 'method_2449'
        | 'method_2450'
        | 'method_2451'
        | 'method_2452'
        | 'method_2453'
        | 'method_2454'
        | 'method_2455'
        | 'method_2456'
        | 'method_2457'
        | 'method_2458'
        | 'method_1757'
        | 'method_2459'
        | 'method_2460'
        | 'method_2461'
        | 'method_2462'
        | 'method_2463'
        | 'method_2464'
        | 'method_2465'
        | 'method_2466'
        | 'method_2467'
        | 'method_2036'
        | 'method_2468'
        | 'method_2469'
        | 'method_2470'
        | 'method_2471'
        | 'method_2472'
        | 'method_2473'
        | 'method_2474'
        | 'method_2475'
        | 'method_2476'
        | 'method_2477'
        | 'method_1483'
        | 'method_2478'
        | 'method_2479'
        | 'method_2480'
        | 'method_2481'
        | 'method_607'
    >;
};
BrowserRuntime.method_15(Component, IfModel);
// 780 obf: bootstrap.pr
class IfModelMethods {
    // 780 obf: bootstrap.pr._jqb
    method_1765(this: IfModel, arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number): void {
        this.method_1683(arg0, arg1, arg2, arg3, arg4);
    }

    // 780 obf: bootstrap.pr._jqd
    method_2427(this: IfModel): void {
        this.field_2579 = ComponentModelType.field_2125;
        this.field_2950 = -1;
        this.field_2951 = -1;
        this.field_2952 = new Float32Array(3);
        this.field_2953 = new Float32Array(3);
        this.field_2954 = 100;
        this.field_2955 = 0;
        this.field_2956 = 0;
        this.field_2957 = false;
        this.field_2958 = false;
        this.field_2959 = null;
        this.field_2960 = null;
        this.field_2961 = null;
        this.field_2962 = null;
        this.field_2963 = 0;
        this.field_2964 = 0;
        this.field_2965 = 0;
        this.field_2966 = 0;
        this.field_2967 = false;
        this.field_2968 = -1;
        this.field_2969 = -1;
        this.field_2970 = 0;
        this.field_2971 = false;
        this.field_1353 = null;
        this.field_2972 = undefined;
        this.field_2973 = new Float32Array(2);
        this.field_2974 = true;
        this.renderModel = null;
        this.sourceModel = null;
        this.field_2975 = null;
        this.field_1353 = null;
        this.field_1113 = new AnimationBlender();
        this.field_2976 = null;
        this.field_2977 = null;
        this.field_2978 = null;
        this.field_2979 = -1;
    }

    // 780 obf: bootstrap.pr._jrh
    method_1766(this: IfModel): void {
        this.method_2427();
        this.method_1684();
    }

    // 780 obf: bootstrap.pr._jri
    method_1764(this: IfModel, arg0: Packet, arg1: unknown, arg2: number, arg3: number): { field_2148: number; alpha: number } {
        this.field_2579 = ComponentModelType.field_2125;
        this.field_2950 = arg0.gSmart2or4null();
        const var1 = arg0.g1();
        const var2 = (var1 & 1) === 1;
        this.field_2967 = (var1 & 2) === 2;
        this.field_2957 = (var1 & 4) === 4;
        this.field_2958 = (var1 & 8) === 8;
        if (var2) {
            this.field_2953[0] = arg0.method_302();
            this.field_2953[1] = arg0.method_302();
            this.field_2952[0] = arg0.method_69();
            this.field_2952[1] = arg0.method_69();
            this.field_2952[2] = arg0.method_69();
            this.field_2954 = arg0.method_69();
        } else if (this.field_2967) {
            this.field_2953[0] = arg0.method_302();
            this.field_2953[1] = arg0.method_302();
            this.field_2953[2] = arg0.method_302();
            this.field_2952[0] = arg0.method_69();
            this.field_2952[1] = arg0.method_69();
            this.field_2952[2] = arg0.method_69();
            this.field_2954 = arg0.method_302();
        }

        this.field_2968 = arg0.gSmart2or4null();
        if (arg2 !== 0) {
            this.field_2955 = arg0.method_69();
        }
        if (arg3 !== 0) {
            this.field_2956 = arg0.method_69();
        }
        return {
            field_2148: 0,
            alpha: 255
        };
    }

    // 780 obf: bootstrap.pr._ufm
    method_2428(this: IfModel, arg0: number): void {
        if (this.field_2579 !== arg0) {
            this.method_2470();
            this.method_2469(null);
            this.field_2579 = arg0;
        }
    }

    // 780 obf: bootstrap.pr._jdx
    method_878(this: IfModel): number {
        return this.field_2579;
    }

    // 780 obf: bootstrap.pr._ufn
    method_2429(this: IfModel, arg0: number): void {
        if (this.field_2950 !== arg0) {
            this.method_2470();
            this.method_2469(null);
            this.field_2950 = arg0;
        }
    }

    // 780 obf: bootstrap.pr._ufo
    method_2430(this: IfModel): number {
        return this.field_2950;
    }

    // 780 obf: bootstrap.pr._ufq
    method_2431(this: IfModel, arg0: number): void {
        if (this.field_2951 !== arg0) {
            this.method_2470();
            this.method_2469(null);
            this.field_2951 = arg0;
        }
    }

    // 780 obf: bootstrap.pr._ufs
    method_2432(this: IfModel): number {
        return this.field_2951;
    }

    // 780 obf: bootstrap.pr._ufu
    method_2433(this: IfModel, arg0: Float32Array): void {
        this.field_2952 = arg0;
    }

    // 780 obf: bootstrap.pr._ufv
    method_2434(this: IfModel): Float32Array {
        return this.field_2952;
    }

    // 780 obf: bootstrap.pr._ufx
    method_2435(this: IfModel): number {
        return this.field_2954;
    }

    // 780 obf: bootstrap.pr._ufz
    method_2436(this: IfModel, arg0: number): void {
        this.field_2954 = arg0;
    }

    // 780 obf: bootstrap.pr._uga
    method_2437(this: IfModel): Float32Array {
        return this.field_2953;
    }

    // 780 obf: bootstrap.pr._ugc
    method_2438(this: IfModel, arg0: Float32Array): void {
        this.field_2953 = arg0;
    }

    // 780 obf: bootstrap.pr._ugd
    method_2439(this: IfModel): number {
        return this.field_2955;
    }

    // 780 obf: bootstrap.pr._ugf
    method_2440(this: IfModel, arg0: number): void {
        this.field_2955 = arg0;
    }

    // 780 obf: bootstrap.pr._ugh
    method_2441(this: IfModel): number {
        return this.field_2956;
    }

    // 780 obf: bootstrap.pr._ugi
    method_2442(this: IfModel, arg0: number): void {
        this.field_2956 = arg0;
    }

    // 780 obf: bootstrap.pr._ugk
    method_2443(this: IfModel): boolean {
        return this.field_2957;
    }

    // 780 obf: bootstrap.pr._ugm
    method_2444(this: IfModel, arg0: boolean): void {
        this.field_2957 = arg0;
    }

    // 780 obf: bootstrap.pr._ugn
    method_2445(this: IfModel): boolean {
        return this.field_2958;
    }

    // 780 obf: bootstrap.pr._ugp
    method_2446(this: IfModel, arg0: number, arg1: unknown, arg2: unknown): undefined {
        if (arg0 >= field_5501) {
            return;
        }
        if (this.field_2959 === null) {
            this.field_2959 = new Array<unknown>(field_5501);
            this.field_2960 = new Array<unknown>(field_5501);
        }
        this.field_2959[arg0] = arg1;
        this.field_2960![arg0] = arg2;
        this.method_2470();
    }

    // 780 obf: bootstrap.pr._ugr
    method_2447(this: IfModel, arg0: number, arg1: unknown, arg2: unknown): undefined {
        if (arg0 >= field_5500) {
            return;
        }
        if (this.field_2961 === null) {
            this.field_2961 = new Array<unknown>(field_5500);
            this.field_2962 = new Array<unknown>(field_5500);
        }
        this.field_2961[arg0] = arg1;
        this.field_2962![arg0] = arg2;
        this.method_2470();
    }

    // 780 obf: bootstrap.pr._ugt
    method_2448(this: IfModel): number {
        return this.field_2963;
    }

    // 780 obf: bootstrap.pr._ugv
    method_2449(this: IfModel, arg0: number): void {
        this.field_2963 = arg0;
    }

    // 780 obf: bootstrap.pr._ugw
    method_2450(this: IfModel): number {
        return this.field_2964;
    }

    // 780 obf: bootstrap.pr._ugy
    method_2451(this: IfModel, arg0: number): void {
        this.field_2964 = arg0;
    }

    // 780 obf: bootstrap.pr._ugz
    method_2452(this: IfModel): number {
        return this.field_2965;
    }

    // 780 obf: bootstrap.pr._uha
    method_2453(this: IfModel, arg0: number): void {
        this.field_2965 = arg0;
    }

    // 780 obf: bootstrap.pr._uhc
    method_2454(this: IfModel): number {
        return this.field_2966;
    }

    // 780 obf: bootstrap.pr._uhe
    method_2455(this: IfModel, arg0: number): void {
        this.field_2966 = arg0;
    }

    // 780 obf: bootstrap.pr._uhg
    method_2456(this: IfModel): boolean {
        return this.field_2967;
    }

    // 780 obf: bootstrap.pr._uhi
    method_2457(this: IfModel): unknown {
        return this.field_2972;
    }

    // 780 obf: bootstrap.pr._uhk
    method_2458(this: IfModel, arg0: unknown): void {
        if (this.field_2972 !== arg0) {
            this.method_2470();
            this.field_2972 = arg0;
        }
    }

    // 780 obf: bootstrap.pr._hir
    method_1757(this: IfModel): number {
        return this.field_2969;
    }

    // 780 obf: bootstrap.pr._jsk
    method_2459(this: IfModel, arg0: number): void {
        if (this.field_2969 !== arg0) {
            this.method_2470();
            this.method_2469(null);
            this.field_2969 = arg0;
        }
    }

    // 780 obf: bootstrap.pr._jsl
    method_2460(this: IfModel): number {
        return this.field_2970;
    }

    // 780 obf: bootstrap.pr._jsn
    method_2461(this: IfModel, arg0: number): void {
        if (this.field_2970 !== arg0) {
            this.method_2470();
            this.field_2970 = arg0;
        }
    }

    // 780 obf: bootstrap.pr._jss
    method_2462(this: IfModel): boolean {
        return this.field_2971;
    }

    // 780 obf: bootstrap.pr._jst
    method_2463(this: IfModel, arg0: boolean): void {
        this.field_2971 = arg0;
    }

    // 780 obf: bootstrap.pr._uhl
    method_2464(this: IfModel, arg0: number): void {
        if (this.field_2968 !== arg0) {
            this.field_2968 = arg0;
            this.method_2470();
        }
    }

    // 780 obf: bootstrap.pr._uhn
    method_2465(this: IfModel): number {
        return this.field_2968;
    }

    // 780 obf: bootstrap.pr._uho
    method_2466(this: IfModel): Float32Array {
        return this.field_2973;
    }

    // 780 obf: bootstrap.pr._uhq
    method_2467(this: IfModel, arg0: Float32Array): void {
        this.field_2973 = arg0;
    }

    // 780 obf: bootstrap.pr._kri
    method_2036(this: IfModel, arg0: number): Model | null {
        const var1 = (
            this.method_1685() as {
                method_1983: () => { getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown };
            }
        )
            .method_1983()
            .getFile(Js5Archive.field_876, arg0, 0, Js5FetchPriority.field_574, Priority.HIGH);
        if (var1 === null || var1 === undefined) {
            return null;
        }
        const var2 = new (Model as (new (arg0: typeof var1) => Model) & typeof Model)(var1);
        if (var2.method_1900() < 13) {
            var2.method_1904(2);
        }
        return var2;
    }

    // 780 obf: bootstrap.pr._uhs
    method_2468(this: IfModel, arg0?: ModelRT7 | null | undefined): void {
        if (arg0 !== null && arg0 !== undefined) {
            arg0.method_574();
        }
        if (this.field_2976 !== null && this.field_2976 !== undefined) {
            this.field_2976.method_582();
        }
        this.field_2976 = arg0;
    }

    // 780 obf: bootstrap.pr._uht
    method_2469(this: IfModel, arg0?: ModelRT7 | null | undefined): void {
        if (arg0 !== null && arg0 !== undefined) {
            arg0.method_574();
        }
        if (this.renderModel !== null && this.renderModel !== undefined) {
            this.renderModel.method_582();
        }
        this.renderModel = arg0;
    }

    // 780 obf: bootstrap.pr._uhu
    method_2470(this: IfModel): void {
        this.field_2974 = true;
        this.method_2468(null);
        this.field_2977 = null;
        this.field_2978 = null;
    }

    // 780 obf: bootstrap.pr._uhw
    method_2471(this: IfModel): void {
        this.method_2468(undefined);
        this.field_2977 = this.field_2978 = null;
    }

    // 780 obf: bootstrap.pr._uhx
    method_2472(this: IfModel, arg0: unknown): boolean {
        if (!this.field_2974) {
            return true;
        }
        const var1 = (this.method_1685() as { method_1920: () => { method_1446: (arg0: number, arg1: number) => unknown } })
            .method_1920()
            .method_1446(Js5ConfigGroup_.field_337.field_327, this.field_2969);
        if (var1 === null) {
            return false;
        }
        this.field_2977 = (var1 as typeof var1 & { method_2049: (arg0: number, arg1: unknown) => Model | null }).method_2049(
            this.field_2970,
            this.field_2971 ? arg0 : undefined
        );
        if (this.field_2977 === null) {
            return false;
        }
        this.field_2979 = (var1 as typeof var1 & { method_2034: (arg0: number) => { getID: () => number } })
            .method_2034(this.field_2970)
            .getID();
        return true;
    }

    // 780 obf: bootstrap.pr._uhy
    method_2473(this: IfModel): boolean {
        if (this.field_2950 === -1) {
            this.method_2471();
            return true;
        }
        if (!this.field_2974) {
            return true;
        }
        this.field_2977 = this.method_2036(this.field_2950);
        if (this.field_2977 === null) {
            return false;
        }
        if (this.field_2959 !== null) {
            (this.field_2977.method_1906 as ((arg0: number[], arg1: unknown[] | null) => void) & typeof this.field_2977.method_1906)(
                this.field_2959 as number[],
                this.field_2960
            );
        }
        if (this.field_2961 !== null) {
            (this.field_2977.method_1908 as ((arg0: number[], arg1: unknown[] | null) => void) & typeof this.field_2977.method_1908)(
                this.field_2961 as number[],
                this.field_2962
            );
        }
        this.field_2979 = this.field_2950;
        return true;
    }

    // 780 obf: bootstrap.pr._uia
    method_2474(this: IfModel, arg0: unknown, arg1: unknown): boolean {
        this.field_2979 = this.field_2950;
        const var1 = (this.method_1685() as { method_1920: () => { method_1446: (arg0: number, arg1: number) => unknown } })
            .method_1920()
            .method_1446(Js5ConfigGroup_.field_336.field_327, this.field_2950);
        if (var1 === null) {
            return false;
        }
        if (this.field_2579 === ComponentModelType.field_2943) {
            this.method_2468(
                (var1 as typeof var1 & { method_2065: (arg0: unknown, arg1: unknown) => ModelRT7 | null | undefined }).method_2065(
                    arg0,
                    this.field_2972
                )
            );
            if (this.field_2976 === null) {
                return false;
            }
            if (this.field_2974) {
                this.field_2977 = (var1 as typeof var1 & { method_2040: (arg0: unknown) => Model | null }).method_2040(this.field_2972);
            }
        } else {
            this.method_2468(
                (
                    var1 as typeof var1 & {
                        method_2064: (arg0: unknown, arg1: unknown, arg2: number, arg3: unknown) => ModelRT7 | null | undefined;
                    }
                ).method_2064(arg0, arg1, AssetPriority.field_523, this.field_2972)
            );
            if (this.field_2976 === null) {
                return false;
            }
            if (this.field_2974) {
                this.field_2977 = (
                    var1 as typeof var1 & { method_2038: (arg0: unknown, arg1: unknown, arg2: number, arg3: unknown) => Model | null }
                ).method_2038(arg0, arg1, AssetPriority.field_523, this.field_2972);
            }
        }
        if (!this.field_2974) {
            this.method_2469(this.field_2976);
            this.method_2468(null);
        }
        return true;
    }

    // 780 obf: bootstrap.pr._uic
    method_2475(
        this: IfModel,
        arg0: unknown,
        arg1: {
            // 780 obf: bootstrap._tys
            method_2426: () => {
                method_2038: () => Model | null;
                method_2065: (arg0: unknown) => ModelRT7 | null | undefined;
                method_2040: (arg0?: { field_2721: unknown }[]) => Model | null;
                method_2066: (arg0: AnimationWrapper | null) => void;
                method_2067: () => void;
                method_2064: (arg0: unknown) => ModelRT7 | null | undefined;
            };
        }
    ): boolean {
        const var1 = arg1.method_2426();
        if (var1 === null) {
            return false;
        }
        const var2 = var1.method_2038();
        if (var2 === null) {
            return false;
        }
        const var3 = var2.method_1901();
        if (var3 !== this.field_2979) {
            this.field_2974 = true;
            this.field_2979 = var3;
        }
        if (this.field_2579 === ComponentModelType.field_2944) {
            this.method_2468(var1.method_2065(arg0));
            if (this.field_2976 === null) {
                return false;
            }
            if (this.field_2974) {
                this.field_2977 = var1.method_2040();
                if (this.field_2977 === null) {
                    return false;
                }
            }
        } else if (this.field_2579 === ComponentModelType.field_2945) {
            if (this.field_2975 !== null) {
                var1.method_2066(this.field_2975);
            } else {
                var1.method_2067();
            }
            this.method_2468(var1.method_2064(arg0));
            if (this.field_2976 === null) {
                return false;
            }
            if (this.field_2974) {
                this.field_2977 = var1.method_2038();
                if (this.field_2977 === null) {
                    return false;
                }
            }
        } else {
            this.field_2979 |= this.field_2951 << 16;
            if (!this.field_2974) {
                return true;
            }
            const var4 = this.field_2950 >>> 16;
            const var5 = this.field_2950 & 65535;
            const var6 = this.field_2951;
            field_5499[0].field_2721 = var4;
            field_5499[1].field_2721 = var5;
            field_5499[2].field_2721 = var6;
            this.field_2977 = var1.method_2040(field_5499);
            if (this.field_2977 === null) {
                return false;
            }
        }

        if (!this.field_2974) {
            this.method_2469(this.field_2976);
            this.method_2468(null);
        }
        return true;
    }

    // 780 obf: bootstrap.pr._uie
    method_2476(this: IfModel, arg0: unknown): boolean {
        if (!this.field_2974) {
            return true;
        }
        const var1 = (this.method_1685() as { method_1920: () => { method_1446: (arg0: number, arg1: number) => unknown } })
            .method_1920()
            .method_1446(Js5ConfigGroup_.field_337.field_327, this.field_2950);
        if (var1 === null) {
            return false;
        }
        this.field_2977 = (var1 as typeof var1 & { method_2049: (arg0: number, arg1: unknown) => Model | null }).method_2049(10, arg0);
        if (this.field_2977 === null) {
            return false;
        }
        this.field_2979 = (var1 as typeof var1 & { method_2034: (arg0: number) => { getID: () => number } }).method_2034(10).getID();
        return true;
    }

    // 780 obf: bootstrap.pr._uif
    method_2477(
        this: IfModel,
        arg0: {
            // 780 obf: bootstrap._pok
            getInventory: (arg0: number, arg1: boolean) => { method_2038: (arg0: boolean, arg1: undefined) => unknown };
        },
        arg1: unknown
    ): boolean {
        if (!this.field_2974) {
            return true;
        }
        const var1 = arg0.getInventory(this.field_2950, false);
        if ((this as IfModel & { inventory: unknown }).inventory === null) {
            this.method_2471();
            return true;
        }
        this.field_2977 = (
            var1.method_2038 as ((arg0: boolean, arg1: unknown) => ReturnType<typeof var1.method_2038>) & typeof var1.method_2038
        )(this.field_2579 === ComponentModelType.field_2949, this.field_2971 ? arg1 : undefined) as Model | null;
        if (this.field_2977 === null) {
            return false;
        }
        this.field_2979 = this.field_2950 | ((this.field_2579 === ComponentModelType.field_2949 ? 1 : 0) << 16);
        return true;
    }

    // 780 obf: bootstrap.pr._krl
    method_1483(
        this: IfModel,
        arg0: typeof RT7Core | undefined,
        arg1: unknown,
        arg2: typeof InventoryManager,
        arg3: PlayerEntity,
        arg4: unknown
    ): ModelRT7 | null | undefined {
        const var1 = arg3?.method_2426();
        if (this.field_2969 !== -1) {
            if (!this.method_2472(var1)) {
                return this.renderModel;
            }
        } else {
            const selector = this.field_2579;
            if (selector === ComponentModelType.field_2125) {
                if (!this.method_2473()) {
                    return this.renderModel;
                }
            } else if (selector === ComponentModelType.field_2943 || selector === ComponentModelType.field_2946) {
                if (!this.method_2474(arg0, arg1)) {
                    return this.renderModel;
                }
            } else if (selector === ComponentModelType.field_2944 || selector === ComponentModelType.field_2945 || selector === ComponentModelType.field_2947) {
                if (!this.method_2475(arg0, arg3)) {
                    return this.renderModel;
                }
            } else if (selector === ComponentModelType.field_1441) {
                if (!this.method_2476(var1)) {
                    return this.renderModel;
                }
            } else if (selector === ComponentModelType.field_2948 || selector === ComponentModelType.field_2949) {
                if (!this.method_2477(arg2, var1)) {
                    return this.renderModel;
                }
            } else {
                this.method_2471();
                return undefined;
            }
        }
        if (this.field_2974) {
            let var2 = false;
            if (this.field_2977 !== undefined && this.field_2977 !== null) {
                if (this.field_2968 !== -1 && !this.method_2478(arg1, this.field_2979, arg4)) {
                    return this.renderModel;
                }
                if (this.field_2976 === null) {
                    this.method_2468(new ModelRT7(this.field_2977, undefined, arg0));
                }
                if (this.field_2976!.method_1061() !== undefined) {
                    if (this.field_1353 === null) {
                        this.field_1353 = new ParticleSystem({ field_266: arg0 });
                    }
                } else {
                    var2 = true;
                }
            } else {
                var2 = true;
            }
            if (var2 && this.field_1353 !== null) {
                this.field_1353.method_607();
                this.field_1353 = null;
            }
            this.field_2974 = false;
            this.method_2469(this.field_2976);
            this.sourceModel = this.field_2977;
            this.field_2975 = this.field_2978;
            this.method_2468(null);
            this.field_2977 = null;
            this.field_2978 = null;
        }
        return this.renderModel;
    }

    // 780 obf: bootstrap.pr._uih
    method_2478(this: IfModel, arg0: unknown, arg1: number, arg2: unknown): boolean {
        if (this.field_2978 === null) {
            this.field_2978 = new (
                AnimationWrapper as (new (arg0: { id: number; field_1427: unknown }) => AnimationWrapper) & typeof AnimationWrapper
            )({
                id: this.field_2968,
                field_1427: (this.method_1685() as { method_1920: () => unknown }).method_1920()
            });
        }
        if (this.field_2977 === null || arg1 === -1) {
            return false;
        } else {
            return (
                this.field_2978.method_1470 as ((
                    arg0_2: unknown,
                    arg1: typeof arg0,
                    arg2_2: number,
                    arg3: number,
                    arg4: Model,
                    arg5: typeof arg2
                ) => boolean) &
                    typeof this.field_2978.method_1470
            )(
                (this.method_1685() as { method_1920: () => unknown }).method_1920(),
                arg0,
                AssetPriority.field_299,
                arg1,
                this.field_2977,
                arg2
            );
        }
    }

    // 780 obf: bootstrap.pr._lpt
    method_2479(this: IfModel, arg0: unknown): AnimationBlender | null {
        if (this.field_2975 === null || !this.field_2975.method_932()) {
            return null;
        }
        if (this.field_2975.method_1139()) {
            (this.field_2975.method_1474 as ((arg0_2: typeof arg0) => void) & typeof this.field_2975.method_1474)(arg0);
        }
        (this.field_2975.method_60 as ((arg0_2: typeof arg0) => void) & typeof this.field_2975.method_60)(arg0);
        this.field_2975.method_1252(this.field_1113, false);
        return this.field_1113;
    }

    // 780 obf: bootstrap.pr._lpv
    method_2480(this: IfModel, arg0: Float32Array | number[], arg1: unknown): undefined {
        if (this.field_1353 === null || this.renderModel === null || this.renderModel === undefined) {
            return;
        }
        if (this.field_2975 !== null) {
            this.field_2975.method_1252(this.field_1113, false);
            (
                this.renderModel.method_1084 as ((arg0_2: ParticleSystem, arg1: typeof arg0, arg2: AnimationBlender) => void) &
                    typeof this.renderModel.method_1084
            )(this.field_1353, arg0, this.field_1113);
        } else {
            (
                this.renderModel.method_1084 as ((arg0_2: ParticleSystem, arg1: typeof arg0, arg2: null) => void) &
                    typeof this.renderModel.method_1084
            )(this.field_1353, arg0, null);
        }
        (this.field_1353.mainDraw as ((arg0: typeof arg1) => void) & typeof this.field_1353.mainDraw)(arg1);
    }

    // 780 obf: bootstrap.pr._uij
    method_2481(this: IfModel, arg0: unknown): void {
        if (this.field_2975 !== null) {
            (this.field_2975.method_1474 as ((arg0_2: typeof arg0) => void) & typeof this.field_2975.method_1474)(arg0);
        }
    }

    // 780 obf: bootstrap.pr._iq
    method_607(this: IfModel): void {
        this.method_2469(null);
        this.method_2468(null);
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(IfModel.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
