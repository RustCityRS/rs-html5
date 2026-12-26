import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';
import type { EntityChatLine } from '../../../game/runetek5/scene/entities/EntityChatLine';
import type { DrawableQueueManager } from '../../../graphics/runetek7/renderer/DrawableQueueManager';
import type { ObjType } from '../../../game/runetek5/config/objtype/ObjType';

import { Packet } from '../../../bytepacking/Packet';
import { MapConstants } from '../../../constants/MapConstants';
import { ArrayQueue } from '../../../datastructure/ArrayQueue';
import { AnimatedModel } from '../../../game/runetek5/animation/AnimatedModel';
import { SequenceConstants } from '../../../game/runetek5/animation/SequenceConstants';
import { SoundShape } from '../../../game/runetek5/audio/SoundShape';
import { SoundSystem } from '../../../game/runetek5/audio/SoundSystem';
import { SoundType } from '../../../game/runetek5/audio/SoundType';
import { SubBussType } from '../../../game/runetek5/audio/SubBussType';
import { Js5ConfigGroup_ } from '../../../game/runetek5/config/Js5ConfigGroup';
import { EffectAnimConstants } from '../../../game/runetek5/config/effectanimtype/EffectAnimConstants';
import { PlayerGroupMembershipStatus } from '../../../game/runetek5/group/PlayerGroupMembershipStatus';
import { MoveSpeed } from '../../../game/runetek5/movement/MoveSpeed';
import { Entity } from '../../../game/runetek5/scene/Entity';
import { LinkMapConstants } from '../../../game/runetek5/scene/LinkMapConstants';
import { HitmarksAndHeadbars } from '../../../game/runetek5/scene/entities/HitmarksAndHeadbars';
import { FacingController } from '../../../game/runetek5/scene/entities/components/FacingController';
import { CoordFine } from '../../../game/shared/movement/CoordFine';
import { CoordGrid } from '../../../game/shared/movement/CoordGrid';
import { mat3_ } from '../../../glMatrix/mat3';
import { mat4 } from '../../../glMatrix/mat4';
import { quat4 } from '../../../glMatrix/quat4';
import { vec3 } from '../../../glMatrix/vec3';
import { AnimationConstants } from '../../../graphics/runetek7/animation/AnimationConstants';
import { AlphaMode } from '../../../graphics/runetek7/constants/AlphaMode';
import { RenderPassType } from '../../../graphics/runetek7/constants/RenderPassType';
import { EffectId } from '../../../graphics/runetek7/effects/EffectId';
import { EffectManager } from '../../../graphics/runetek7/effects/EffectManager';
import { PointLightConstants } from '../../../graphics/runetek7/lighting/PointLightConstants';
import { PointLightList } from '../../../graphics/runetek7/lighting/PointLightList';
import { DrawableSortFlags } from '../../../graphics/runetek7/renderer/DrawableSortFlags';
import { AngleUtils_ } from '../../../math/AngleUtils';
import { Capsule } from '../../../math/primitives/Capsule';
import { class_107 } from '../../../unidentified/class_107';

// 855 obf: bootstrap.bum
export interface PathingEntity extends Entity {
    // 855 obf: bootstrap.bum._wmg
    field_2492: number;

    // 855 obf: bootstrap.bum._wmi
    method_2985(): unknown;

    // 855 obf: bootstrap.bum._ipt
    method_1153(): number;

    // 855 obf: bootstrap.bum._hkc
    method_1293(): undefined;

    // 855 obf: bootstrap.bum._oke
    method_2847(): null;

    // 855 obf: bootstrap.bum._kjm
    method_2478(): null;

    // 855 obf: bootstrap.bum._oki
    method_2844(): null;

    // 855 obf: bootstrap.bum._kjp
    method_2480(): null;

    // 855 obf: bootstrap.bum._qau
    method_2845(arg0?: unknown): void;

    // 855 obf: bootstrap.bum._qav
    method_2846(): void;

    // 855 obf: bootstrap.bum._okl
    method_2986(arg0?: unknown, arg1?: unknown): undefined;

    // 855 obf: bootstrap.bum._ffa
    getDisplayName(): unknown;

    // 855 obf: bootstrap.bum._ffb
    method_2987(arg0: unknown): void;

    // 855 obf: bootstrap.bum._wmj
    method_1166(): unknown;

    // 855 obf: bootstrap.bum._wml
    method_2988(arg0: unknown): void;

    // 855 obf: bootstrap.bum._wmn
    method_2989(arg0: string): void;

    // 855 obf: bootstrap.bum._wmp
    method_2990(arg0: unknown): void;

    // 855 obf: bootstrap.bum._wmr
    method_1339(arg0: unknown): string | undefined;

    // 855 obf: bootstrap.bum._wmt
    method_2991(): unknown;

    // 855 obf: bootstrap.bum._wmu
    method_2992(): number;

    // 855 obf: bootstrap.bum._wmw
    method_2993(arg0: number): void;

    // 855 obf: bootstrap.bum._uot
    method_1318(): number;

    // 855 obf: bootstrap.bum._wmx
    method_2994(arg0?: unknown): void;

    // 855 obf: bootstrap.bum._wmy
    method_2995(arg0: number): void;

    // 855 obf: bootstrap.bum._vnh
    method_2996(): number;

    // 855 obf: bootstrap.bum._vng
    method_1345(): boolean;

    // 855 obf: bootstrap.bum._wmz
    method_2997(arg0: boolean): void;

    // 855 obf: bootstrap.bum._wnb
    method_2384(): boolean;

    // 855 obf: bootstrap.bum._wnd
    method_2998(arg0: Packet, arg1: number): undefined;

    // 855 obf: bootstrap.bum._wne
    method_2999(arg0: number): { field_2062: CoordFine; field_3257: number };

    // 855 obf: bootstrap.bum._wnf
    method_3000(arg0: CoordFine, arg1?: number): void;

    // 855 obf: bootstrap.bum._wnh
    method_3001(): void;

    // 855 obf: bootstrap.bum._caq
    method_2949(arg0: number): void;

    // 855 obf: bootstrap.bum._wnj
    method_3002(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number): void;

    // 855 obf: bootstrap.bum._is
    method_1688(
        arg0: unknown,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: unknown,
        arg6: unknown,
        arg7: unknown,
        arg8: number
    ): undefined;

    // 855 obf: bootstrap.bum._wnn
    method_3003(): HitmarksAndHeadbars;

    // 855 obf: bootstrap.bum._wno
    method_3004(): AnimatedModel;

    // 855 obf: bootstrap.bum._wnp
    method_3005(): unknown;

    // 855 obf: bootstrap.bum._wnr
    method_3006(arg0: EntityChatLine | undefined): void;

    // 855 obf: bootstrap.bum._wnt
    method_1334(): number;

    // 855 obf: bootstrap.bum._wnv
    method_2385(arg0: number): void;

    // 855 obf: bootstrap.bum._oky
    method_3007(): number;

    // 855 obf: bootstrap.bum._wnw
    method_3008(): boolean;

    // 855 obf: bootstrap.bum._wnx
    method_2386(arg0: boolean): void;

    // 855 obf: bootstrap.bum._oiy
    method_3009(): null;

    // 855 obf: bootstrap.bum._wny
    method_3010(arg0: number): void;

    // 855 obf: bootstrap.bum._ojo
    method_3011(): number;

    // 855 obf: bootstrap.bum._wnz
    method_3012(): unknown;

    // 855 obf: bootstrap.bum._cau
    method_2951(arg0: unknown): void;

    // 855 obf: bootstrap.bum._cav
    method_2952(arg0: unknown): void;

    // 855 obf: bootstrap.bum._caw
    method_2953(arg0: unknown, arg1: unknown): void;

    // 855 obf: bootstrap.bum._cba
    method_2955(arg0: unknown): void;

    // 855 obf: bootstrap.bum._cay
    method_2954(arg0: number | undefined): void;

    // 855 obf: bootstrap.bum._cbu
    method_2517(): unknown;

    // 855 obf: bootstrap.bum._woa
    method_3013(arg0: number):
        | {
              method_1712: (arg0: unknown, arg1: number) => void;
              method_1053: () => unknown;
              method_93: () => void;
              method_1718: (arg0: number) => unknown;
              method_1719: () => boolean;
          }
        | undefined;

    // 855 obf: bootstrap.bum._woc
    method_3014(
        arg0: {
            // 855 obf: bootstrap._ie
            method_1712: (arg0: unknown, arg1: number) => void;

            // 855 obf: bootstrap._ic
            method_1053: () => unknown;

            // 855 obf: bootstrap._jd
            method_93: () => void;

            // 855 obf: bootstrap._jk
            method_1718: (arg0: number) => unknown;

            // 855 obf: bootstrap._jh
            method_1719: () => boolean;
        },
        arg1: number
    ): void;

    // 855 obf: bootstrap.bum._woe
    method_3015(): void;

    // 855 obf: bootstrap.bum._wof
    method_3016(arg0: unknown): void;

    // 855 obf: bootstrap.bum._woh
    method_3017(): void;

    // 855 obf: bootstrap.bum._ie
    method_1712(): boolean;

    // 855 obf: bootstrap.bum._jd
    method_93(): void;

    // 855 obf: bootstrap.bum._woj
    method_3018(): void;

    // 855 obf: bootstrap.bum._wok
    method_3019(arg0: number): boolean;

    // 855 obf: bootstrap.bum._wom
    method_3020(arg0: unknown, arg1: Float32Array, arg2: unknown, arg3: unknown, arg4: number): undefined;

    // 855 obf: bootstrap.bum._jc
    method_1830(): void | undefined;

    // 855 obf: bootstrap.bum._it
    method_561(arg0: DrawableQueueManager, arg1: unknown, arg2: Float32Array, arg3: unknown, arg4?: number): void;

    // 855 obf: bootstrap.bum._iu
    mainDraw(arg0: unknown, arg1: Float32Array, arg2: unknown, arg3?: number): void;

    // 855 obf: bootstrap.bum._woo
    method_3021(arg0: number): void;

    // 855 obf: bootstrap.bum._woq
    method_2413(arg0: CoordGrid, arg1: boolean): void;

    // 855 obf: bootstrap.bum._wor
    method_3022(arg0: CoordGrid): void;

    // 855 obf: bootstrap.bum._fai
    method_2215(arg0: CoordFine): void;

    // 855 obf: bootstrap.bum._wot
    method_3023(arg0: CoordFine): void;

    // 855 obf: bootstrap.bum._wov
    method_3024(): number;

    // 855 obf: bootstrap.bum._wox
    method_3025(arg0: number[]): void;

    // 855 obf: bootstrap.bum._woz
    method_1734(): boolean;

    // 855 obf: bootstrap.bum._wpa
    method_3026(): undefined;

    // 855 obf: bootstrap.bum._wpc
    method_3027(arg0: number, arg1: number, arg2: number, arg3: number): void;

    // 855 obf: bootstrap.bum._wpd
    method_3028(arg0: number): void;

    // 855 obf: bootstrap.bum._wpe
    method_3029(arg0: number): void;

    // 855 obf: bootstrap.bum._wpg
    method_3030(arg0: number, arg1: number | undefined): undefined;

    // 855 obf: bootstrap.bum._wph
    method_3031(arg0: number): undefined;

    // 855 obf: bootstrap.bum._wpj
    method_3032(): undefined;

    // 855 obf: bootstrap.bum._wpk
    method_3033(arg0: CoordFine, arg1: boolean): undefined;

    // 855 obf: bootstrap.bum._wpm
    method_3034(arg0: number): void;

    // 855 obf: bootstrap.bum._wpo
    method_3035(): void;

    // 855 obf: bootstrap.bum._fwv
    method_1845(): number;

    // 855 obf: bootstrap.bum._wpq
    method_3036(): number;

    // 855 obf: bootstrap.bum._voh
    method_3037(): boolean;

    // 855 obf: bootstrap.bum._wps
    method_3038(arg0: number[], arg1: unknown, arg2: unknown): void;

    // 855 obf: bootstrap.bum._wpu
    method_3039(arg0: number[], arg1: unknown, arg2: unknown): void;

    // 855 obf: bootstrap.bum._wpv
    method_3040(arg0: number[], arg1: unknown, arg2: boolean, arg3: unknown): undefined;

    // 855 obf: bootstrap.bum._mex
    method_1775(): void;

    // 855 obf: bootstrap.bum._wpw
    method_3041(arg0: number | undefined): void;

    // 855 obf: bootstrap.bum._wqa
    method_3042(): void;

    // 855 obf: bootstrap.bum._wqd
    method_3043(): boolean;

    // 855 obf: bootstrap.bum._wqf
    method_3044(): unknown;

    // 855 obf: bootstrap.bum._wqg
    method_3045(): number | undefined;
    // 855 obf: bootstrap.bum._hn
    field_3189: {
        interfaceManager: { method_1246: () => unknown; method_2776: unknown };
        field_1634: {
            method_1317(arg0: typeof Js5ConfigGroup_.field_340.field_330, arg1: number): ObjType | null;
            method_1317(arg0: number, arg1: number): unknown;
        };
        field_2016: unknown;
        field_1322: { method_2287: () => number; getGraphicsDefaults: () => { method_3046: () => unknown } };
        method_1149: () => { method_1150: () => unknown };
        field_129: unknown;
        sceneManager: { method_1323: () => { method_2376: () => { method_1022: unknown } } };
        field_2774: { method_2397: (arg0: unknown) => void };
        field_1584: { method_3047: (arg0: number | undefined) => void };
    };
    // 855 obf: bootstrap.bum._wkj
    field_3258: { method_1305: (arg0: number | undefined, arg1: boolean, arg2: unknown) => unknown };
    // 855 obf: bootstrap.bum.slotID
    slotID: number;
    // 855 obf: bootstrap.bum._bds
    field_2734: unknown;
    // 855 obf: bootstrap.bum._wkl
    field_3259: unknown;
    // 855 obf: bootstrap.bum._wkm
    field_3260: string | undefined;
    // 855 obf: bootstrap.bum._wkn
    field_3261: unknown;
    // 855 obf: bootstrap.bum._wko
    field_3262: unknown;
    // 855 obf: bootstrap.bum._kth
    field_1974: number;
    // 855 obf: bootstrap.bum._bne
    tileUnit: number;
    // 855 obf: bootstrap.bum._wkp
    field_3263: number;
    // 855 obf: bootstrap.bum._wkr
    field_3264: number;
    // 855 obf: bootstrap.bum._wkt
    field_3265: Float32Array;
    // 855 obf: bootstrap.bum._wkv
    field_3266: ArrayQueue;
    // 855 obf: bootstrap.bum._wkx
    field_3267: number;
    // 855 obf: bootstrap.bum._fev
    field_3268: number;
    // 855 obf: bootstrap.bum._wky
    field_3269: { field_2062: CoordFine; field_3257: number }[];
    // 855 obf: bootstrap.bum._ump
    field_3270: number;
    // 855 obf: bootstrap.bum._wkz
    field_3271: number[];
    // 855 obf: bootstrap.bum._wla
    field_3272: number;
    // 855 obf: bootstrap.bum._wlc
    field_3273: number[];
    // 855 obf: bootstrap.bum._wld
    field_3274: number;
    // 855 obf: bootstrap.bum._wlf
    field_3275: number;
    // 855 obf: bootstrap.bum._bqs
    field_1026: Float32Array;
    // 855 obf: bootstrap.bum._frl
    field_2130: Float32Array | number[] | undefined;
    // 855 obf: bootstrap.bum._frn
    field_2131: Float32Array;
    // 855 obf: bootstrap.bum._wlh
    field_3276: boolean;
    // 855 obf: bootstrap.bum._wli
    field_3277: Float32Array;
    // 855 obf: bootstrap.bum._wlk
    field_3278: HitmarksAndHeadbars;
    // 855 obf: bootstrap.bum._wll
    field_3279: { method_2958: () => unknown } | undefined;
    // 855 obf: bootstrap.bum._wlm
    getSharedVertex0: number;
    // 855 obf: bootstrap.bum._wln
    field_3280: boolean;
    // 855 obf: bootstrap.bum._wlp
    field_3281: boolean;
    // 855 obf: bootstrap.bum._wlr
    getSharedVertex3: boolean;
    // 855 obf: bootstrap.bum._fse
    lightSources: PointLightList;
    // 855 obf: bootstrap.bum._wls
    field_3282: number;
    // 855 obf: bootstrap.bum._wlu
    getSharedVertex5: {
        method_2960: () => number;
        method_2961: () => number;
        method_2962: () => number;
        method_2963: () => number;
        method_2964: () => number;
        method_2965: () => number;
        method_2966: () => number;
        method_2967: unknown;
        method_2968: unknown;
        method_2969: unknown;
        method_2970: unknown;
        method_2971: () => number;
        method_2972: unknown;
        method_2973: unknown;
        method_2974: unknown;
        method_2975: () => number;
        method_2976: unknown;
        method_2977: unknown;
        method_2978: unknown;
        method_2979: unknown;
        method_2980: unknown;
        method_2981: unknown;
        method_2982: unknown;
        method_2983: unknown;
        method_2984: unknown;
        method_1845: () => number;
    } | null;
    // 855 obf: bootstrap.bum._wlv
    getSharedVertex6: Int32Array | null;
    // 855 obf: bootstrap.bum._wlx
    getSharedVertex7: unknown;
    // 855 obf: bootstrap.bum._wlz
    getSharedVertex8: number;
    // 855 obf: bootstrap.bum._wmb
    getSharedVertex9: number;
    // 855 obf: bootstrap.bum._frw
    field_2138: AnimatedModel;
    // 855 obf: bootstrap.bum._fry
    field_893: unknown;
    // 855 obf: bootstrap.bum._qsf
    field_3283: FacingController;
    // 855 obf: bootstrap.bum._wmc
    field_3284: (
        | {
              method_1712: (arg0: unknown, arg1: number) => void;
              method_1053: () => unknown;
              method_93: () => void;
              method_1718: (arg0: number) => unknown;
              method_1719: () => boolean;
          }
        | undefined
    )[];
    // 855 obf: bootstrap.bum._wmd
    field_3285: boolean;
    // 855 obf: bootstrap.bum._wme
    field_3286: unknown;
    // 855 obf: bootstrap.bum._wqc
    field_3287: number | undefined;
    // 855 obf: bootstrap.bum._wpy
    field_3288: number | undefined;
    // 855 obf: bootstrap.bum._frt
    field_2136: boolean;
}

// 855 obf: bootstrap.bum

// Candidate method: _ie = build
// Candidate method: _it = gatherDrawCommands
// Candidate method: _jd = destroy

// 855 obf: bootstrap.bum.j
const field_5959 = -1;
// 855 obf: bootstrap.bum.k
const field_5960 = 5;
// 855 obf: bootstrap.bum.a
const field_5961 = new Float32Array([0, 1, 0]);
// 855 obf: bootstrap.bum.b
const field_5962 = new CoordGrid();
// 855 obf: bootstrap.bum.h
const field_5963 = CoordFine();
// 855 obf: bootstrap.bum.e
const field_5964 = vec3.create();
// 855 obf: bootstrap.bum.g
const field_5965 = vec3.create();
// 855 obf: bootstrap.bum.d
const field_5966 = quat4.create();

// 855 obf: bootstrap.bum.<init>
// 855 obf: bootstrap.bum
export const PathingEntity = function PathingEntityInitializer(
    this: PathingEntity,
    arg0: {
        // 855 obf: bootstrap.node
        node: unknown;
        // 855 obf: bootstrap.parent
        parent: unknown;
        // 855 obf: bootstrap._ckf
        world: unknown;
        // 855 obf: bootstrap._ftj
        field_127: number;
        // 855 obf: bootstrap.level
        level: number;
        // 855 obf: bootstrap._hn
        field_3189: unknown;
        // 855 obf: bootstrap.slotID
        slotID: number;
    }
): void {
    this.field_3189;
    this.field_3258;
    this.slotID = -1;
    if (arg0.node !== undefined && arg0.parent !== undefined && arg0.world !== undefined && arg0.field_127 !== undefined && arg0.level !== undefined && arg0.field_3189 !== undefined && arg0.slotID !== undefined) {
        BrowserRuntime.method_16(this, Entity, arg0.node, arg0.parent, arg0.world, arg0.field_127, arg0.level);
        this.field_3189 = arg0.field_3189 as {
            interfaceManager: { method_1246: () => unknown; method_2776: unknown };
            field_1634: {
                method_1317(arg0: typeof Js5ConfigGroup_.field_340.field_330, arg1: number): ObjType | null;
                method_1317(arg0: number, arg1: number): unknown;
            };
            field_2016: unknown;
            field_1322: { method_2287: () => number; getGraphicsDefaults: () => { method_3046: () => unknown } };
            method_1149: () => { method_1150: () => unknown };
            field_129: unknown;
            sceneManager: { method_1323: () => { method_2376: () => { method_1022: unknown } } };
            field_2774: { method_2397: (arg0: unknown) => void };
            field_1584: { method_3047: (arg0: number | undefined) => void };
        };
        this.field_3258 = this.field_3189.interfaceManager.method_1246() as {
            method_1305: (arg0: number | undefined, arg1: boolean, arg2: unknown) => unknown;
        };
        this.slotID = arg0.slotID;
    } else {
        throw new Error('1680 ');
    }
    this.field_2734 = undefined;
    this.field_3259 = undefined;
    this.field_3260 = undefined;
    this.field_3261 = undefined;
    this.field_3262 = (class_107 as ((arg0: { entity: PathingEntity }) => class_107) & typeof class_107)({
        entity: this
    });
    this.field_1974 = 0;
    this.tileUnit = 1;
    this.field_3263 = 0;
    this.field_3264 = 0;
    this.field_3265 = new Float32Array(4);
    this.field_3266 = new ArrayQueue(false);
    this.field_3267 = 10;
    this.field_3268 = 0;
    this.field_3269 = new Array<{ field_2062: CoordFine; field_3257: number }>();
    this.field_3270;
    this.field_3271 = [0, 0, 0];
    this.field_3272 = -1;
    this.field_3273 = [0, 0, 0];
    this.field_3274 = -1;
    this.field_3275 = 0;
    this.field_1026 = mat3_.create();
    this.field_2130 = undefined;
    this.field_2131 = mat4.create();
    this.field_3276 = false;
    this.field_3277 = mat4.create();
    this.field_3278 = new (HitmarksAndHeadbars as (new (arg0: unknown) => HitmarksAndHeadbars) & typeof HitmarksAndHeadbars)(
        this.field_3189
    );
    this.field_3279 = undefined;
    this.getSharedVertex0 = field_5959;
    this.field_3280 = false;
    this.field_3281 = false;
    this.getSharedVertex3 = true;
    this.lightSources = new PointLightList(undefined, PointLightConstants.field_658);
    this.field_3282 = -1;
    this.getSharedVertex5 = null;
    this.getSharedVertex6 = null;
    this.getSharedVertex7 = undefined;
    this.getSharedVertex8 = 0;
    this.getSharedVertex9 = 0;
    this.field_2138 = new (
        AnimatedModel as (new (
            arg0: { method_1317: (arg0: number, arg1: number) => unknown },
            arg1: unknown,
            arg2: undefined,
            arg3: undefined,
            arg4: (
                arg0: unknown,
                arg1: number,
                arg2: number,
                arg3: number,
                arg4: number,
                arg5: unknown,
                arg6: unknown,
                arg7: unknown,
                arg8: number
            ) => undefined,
            arg5: PathingEntity,
            arg6: undefined
        ) => AnimatedModel) &
            typeof AnimatedModel
    )(this.field_3189.field_1634, this.field_3189.field_2016, undefined, undefined, this.method_1688, this, undefined);
    this.field_893 = null;
    this.field_3283 = (FacingController as ((arg0: unknown) => FacingController) & typeof FacingController)(this.field_3189);
    this.field_3284 = new Array<
        | {
              method_1712: (arg0: unknown, arg1: number) => void;
              method_1053: () => unknown;
              method_93: () => void;
              method_1718: (arg0: number) => unknown;
              method_1719: () => boolean;
          }
        | undefined
    >(EffectAnimConstants.field_3256);
    this.method_2949(SequenceConstants.field_1863 * SequenceConstants.field_1864);
    this.method_1825(new Capsule({ empty: true }));
    this.method_3000(CoordFine(0, 0, 0, 0));
    this.field_3285 = true;
    this.field_3286 = null;
    this.field_3287;
    this.field_3288;
    this.field_2136 = false;
} as {
    // 855 obf: bootstrap.bum.<init>
    new (arg0: {
        // 855 obf: bootstrap.node
        node: unknown;
        // 855 obf: bootstrap.parent
        parent: unknown;
        // 855 obf: bootstrap._ckf
        world: unknown;
        // 855 obf: bootstrap._ftj
        field_127: number;
        // 855 obf: bootstrap.level
        level: number;
        // 855 obf: bootstrap._hn
        field_3189: unknown;
        // 855 obf: bootstrap.slotID
        slotID: number;
    }): PathingEntity;

    // 855 obf: bootstrap.bum.<init>
    (
        this: PathingEntity,
        arg0: {
            // 855 obf: bootstrap.node
            node: unknown;
            // 855 obf: bootstrap.parent
            parent: unknown;
            // 855 obf: bootstrap._ckf
            world: unknown;
            // 855 obf: bootstrap._ftj
            field_127: number;
            // 855 obf: bootstrap.level
            level: number;
            // 855 obf: bootstrap._hn
            field_3189: unknown;
            // 855 obf: bootstrap.slotID
            slotID: number;
        }
    ): void;
    // 855 obf: bootstrap.bum.prototype
    prototype: Pick<
        PathingEntity,
        | 'field_2492'
        | 'method_2985'
        | 'method_1153'
        | 'method_1293'
        | 'method_2847'
        | 'method_2478'
        | 'method_2844'
        | 'method_2480'
        | 'method_2845'
        | 'method_2846'
        | 'method_2986'
        | 'getDisplayName'
        | 'method_2987'
        | 'method_1166'
        | 'method_2988'
        | 'method_2989'
        | 'method_2990'
        | 'method_1339'
        | 'method_2991'
        | 'method_2992'
        | 'method_2993'
        | 'method_1318'
        | 'method_2994'
        | 'method_2995'
        | 'method_2996'
        | 'method_1345'
        | 'method_2997'
        | 'method_2384'
        | 'method_2998'
        | 'method_2999'
        | 'method_3000'
        | 'method_3001'
        | 'method_2949'
        | 'method_3002'
        | 'method_1688'
        | 'method_3003'
        | 'method_3004'
        | 'method_3005'
        | 'method_3006'
        | 'method_1334'
        | 'method_2385'
        | 'method_3007'
        | 'method_3008'
        | 'method_2386'
        | 'method_3009'
        | 'method_3010'
        | 'method_3011'
        | 'method_3012'
        | 'method_2951'
        | 'method_2952'
        | 'method_2953'
        | 'method_2955'
        | 'method_2954'
        | 'method_2517'
        | 'method_3013'
        | 'method_3014'
        | 'method_3015'
        | 'method_3016'
        | 'method_3017'
        | 'method_1712'
        | 'method_93'
        | 'method_3018'
        | 'method_3019'
        | 'method_3020'
        | 'method_1830'
        | 'method_561'
        | 'mainDraw'
        | 'method_3021'
        | 'method_2413'
        | 'method_3022'
        | 'method_2215'
        | 'method_3023'
        | 'method_3024'
        | 'method_3025'
        | 'method_1734'
        | 'method_3026'
        | 'method_3027'
        | 'method_3028'
        | 'method_3029'
        | 'method_3030'
        | 'method_3031'
        | 'method_3032'
        | 'method_3033'
        | 'method_3034'
        | 'method_3035'
        | 'method_1845'
        | 'method_3036'
        | 'method_3037'
        | 'method_3038'
        | 'method_3039'
        | 'method_3040'
        | 'method_1775'
        | 'method_3041'
        | 'method_3042'
        | 'method_3043'
        | 'method_3044'
        | 'method_3045'
    >;
};
BrowserRuntime.method_15(Entity, PathingEntity);

// 855 obf: bootstrap.bum._wmg
if (!Reflect.set(PathingEntity.prototype, 'field_2492', field_5959)) {
    throw new TypeError('Cannot write property field_2492');
}
// 855 obf: bootstrap.bum
class PathingEntityMethods {
    // 855 obf: bootstrap.bum._wmi
    method_2985(this: PathingEntity): unknown {
        return this.field_3189;
    }

    // 855 obf: bootstrap.bum._ipt
    method_1153(this: PathingEntity): number {
        return this.slotID;
    }

    // 855 obf: bootstrap.bum._hkc
    method_1293(): undefined {
        return undefined;
    }

    // 855 obf: bootstrap.bum._oke
    method_2847(): null {
        return null;
    }

    // 855 obf: bootstrap.bum._kjm
    method_2478(): null {
        return null;
    }

    // 855 obf: bootstrap.bum._oki
    method_2844(): null {
        return null;
    }

    // 855 obf: bootstrap.bum._kjp
    method_2480(): null {
        return null;
    }

    // 855 obf: bootstrap.bum._qau
    method_2845(arg0?: unknown): void {}

    // 855 obf: bootstrap.bum._qav
    method_2846(): void {}

    // 855 obf: bootstrap.bum._okl
    method_2986(arg0?: unknown, arg1?: unknown): undefined {
        return undefined;
    }

    // 855 obf: bootstrap.bum._ffa
    getDisplayName(this: PathingEntity): unknown {
        return this.field_2734;
    }

    // 855 obf: bootstrap.bum._ffb
    method_2987(this: PathingEntity, arg0: string): void {
        this.field_2734 = arg0;
    }

    // 855 obf: bootstrap.bum._wmj
    method_1166(this: PathingEntity): unknown {
        return this.field_3259;
    }

    // 855 obf: bootstrap.bum._wml
    method_2988(this: PathingEntity, arg0: unknown): void {
        this.field_3259 = arg0;
    }

    // 855 obf: bootstrap.bum._wmn
    method_2989(this: PathingEntity, arg0: string): void {
        this.field_3260 = arg0;
    }

    // 855 obf: bootstrap.bum._wmp
    method_2990(this: PathingEntity, arg0: unknown): void {
        this.field_3261 = arg0;
    }

    // 855 obf: bootstrap.bum._wmr
    method_1339(this: PathingEntity, arg0: boolean): string | undefined {
        let var1 = '';
        if (this.field_3260 !== undefined) {
            var1 = this.field_3260;
        }
        if (arg0) {
            var1 += this.field_2734;
        } else {
            var1 += this.field_3259;
        }
        if (this.field_3261 !== undefined) {
            var1 += this.field_3261;
        }
        return var1;
    }

    // 855 obf: bootstrap.bum._wmt
    method_2991(this: PathingEntity): unknown {
        return this.field_3262;
    }

    // 855 obf: bootstrap.bum._wmu
    method_2992(this: PathingEntity): number {
        return this.field_1974;
    }

    // 855 obf: bootstrap.bum._wmw
    method_2993(this: PathingEntity, arg0: number): void {
        this.field_1974 = arg0;
    }

    // 855 obf: bootstrap.bum._uot
    method_1318(this: PathingEntity): number {
        return this.tileUnit;
    }

    // 855 obf: bootstrap.bum._wmx
    method_2994(this: PathingEntity, arg0?: unknown): void {
        this.field_3265[3] = 1;
    }

    // 855 obf: bootstrap.bum._wmy
    method_2995(this: PathingEntity, arg0: number): void {
        this.field_3265[3] = -1;
        this.field_3263 = Date.now();
        this.field_3264 = arg0;
    }

    // 855 obf: bootstrap.bum._vnh
    method_2996(): number {
        return PlayerGroupMembershipStatus.field_3159;
    }

    // 855 obf: bootstrap.bum._vng
    method_1345(): boolean {
        return false;
    }

    // 855 obf: bootstrap.bum._wmz
    method_2997(this: PathingEntity, arg0: boolean): void {
        this.field_3281 = arg0;
    }

    // 855 obf: bootstrap.bum._wnb
    method_2384(this: PathingEntity): boolean {
        return this.field_3281;
    }

    // 855 obf: bootstrap.bum._wnd
    method_2998(this: PathingEntity, arg0: Packet, arg1: number): undefined {
        if (arg1 === 0) {
            return;
        }
        const var1 = arg0.getPos();
        let var2 = undefined;
        let var3 = 0;
        if (this.field_3266.method_449() === 0) {
            var2 = this.method_2986(arg0, undefined);
            var3 = arg0.getPos() - var1;
        }
        if (var2 !== undefined || this.field_3266.method_449() !== 0) {
            const var4 = Packet(undefined, arg0.getData().slice(var1, var1 + arg1)) as Packet & {
                state: undefined;
            };
            var4.state = var2;
            var4.setPos(var3);
            this.field_3266.method_1502(var4);
            arg0.setPos(var1 + arg1);
        }
    }

    // 855 obf: bootstrap.bum._wne
    method_2999(this: PathingEntity, arg0: number): { field_2062: CoordFine; field_3257: number } {
        return this.field_3269[arg0];
    }

    // 855 obf: bootstrap.bum._wnf
    method_3000(this: PathingEntity, arg0: CoordFine, arg1?: number): void {
        if (this.field_3268 < this.field_3267) {
            this.field_3268++;
        } else {
            for (let var1 = 0; var1 < this.field_3268 - 1; var1++) {
                this.field_3269[var1] = this.field_3269[var1 + 1];
            }
        }
        (this.field_3269[this.field_3268 - 1] as
            { field_2062: CoordFine; field_3257: number } | { field_2062: CoordFine; field_3257: number | undefined }) = {
            field_2062: CoordFine(arg0),
            field_3257: arg1
        };
        this.method_1775();
    }

    // 855 obf: bootstrap.bum._wnh
    method_3001(this: PathingEntity): void {
        this.field_3269.splice(0, 1);
        this.field_3268--;
        if (this.getSharedVertex8 > 0) {
            this.getSharedVertex8--;
        }
    }

    // 855 obf: bootstrap.bum._caq
    method_2949(this: PathingEntity, arg0: number): void {
        this.field_3270 = arg0;
        this.field_3283.method_2949(arg0);
    }

    // 855 obf: bootstrap.bum._wnj
    method_3002(
        this: PathingEntity,
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: number
    ): void {
        const var1 = this.field_3189.field_1322.method_2287();
        this.field_3271[0] = arg0 * MapConstants.field_1418;
        this.field_3271[2] = arg1 * MapConstants.field_1418;
        this.field_3273[0] = arg2 * MapConstants.field_1418;
        this.field_3273[2] = arg3 * MapConstants.field_1418;
        this.field_3272 = arg4 + var1;
        this.field_3274 = arg5 + var1;
        this.field_3275 = arg6;
        let var2: Float32Array;
        if (this.field_3268 === 0) {
            this.method_229(field_5964);
            var2 = field_5964;
        } else {
            var2 = this.field_3269[this.field_3269.length - 1].field_2062.field_1638;
            this.field_3269.splice(0, this.field_3269.length - 1);
            this.field_3268 = 1;
        }
        this.field_3271[0] += var2[0];
        this.field_3271[2] += var2[2];
        this.field_3273[0] += var2[0];
        this.field_3273[2] += var2[2];
        this.getSharedVertex8 = 0;
    }

    // 855 obf: bootstrap.bum._is
    method_1688(
        this: PathingEntity,
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: unknown,
        arg6: unknown,
        arg7: unknown,
        arg8: number
    ): undefined {
        if (arg4 <= 0) {
            if (this.field_3189 === undefined) {
                return;
            }
            const var1 = this.field_3189.method_1149();
            if (var1.method_1150() !== this) {
                return;
            }
        }
        const var2 = (
            SoundSystem.method_1684 as ((
                arg0: number,
                arg1: number,
                arg2: number,
                arg3: number,
                arg4: number,
                arg5: PathingEntity,
                arg6: number,
                arg7: { field_1941: number; maxDistance: number },
                arg8: number[],
                arg9: number,
                arg10: number
            ) => { method_1471: () => number } | undefined) &
                typeof SoundSystem.method_1684
        )(
            SoundType.field_1681,
            arg0,
            arg1,
            arg3 != -1 ? (arg2 * arg3) / 100 : arg2,
            SubBussType.field_1715,
            this,
            arg4 > 0 ? SoundShape.field_1696 : SoundShape.field_1700,
            {
                field_1941: 0,
                maxDistance: arg4
            },
            (this.method_1336() as { method_1335: () => number[] }).method_1335(),
            this.method_1151(),
            arg8
        );
        if (var2 !== undefined) {
            (var2 as typeof var2 & { start: () => void }).start();
            (this.method_1850 as ((arg0: unknown) => void) & typeof this.method_1850)(var2);
        }
    }

    // 855 obf: bootstrap.bum._wnn
    method_3003(this: PathingEntity): HitmarksAndHeadbars {
        return this.field_3278;
    }

    // 855 obf: bootstrap.bum._wno
    method_3004(this: PathingEntity): AnimatedModel {
        return this.field_2138;
    }

    // 855 obf: bootstrap.bum._wnp
    method_3005(this: PathingEntity): unknown {
        if ((this as PathingEntity & { method_3048: unknown }).method_3048 === undefined || !(this as PathingEntity & { method_3048: () => unknown }).method_3048()) {
            return this.field_3279;
        }
    }

    // 855 obf: bootstrap.bum._wnr
    method_3006(this: PathingEntity, arg0: { method_2958: () => unknown } | undefined): void {
        this.field_3279 = arg0;
    }

    // 855 obf: bootstrap.bum._wnt
    method_1334(this: PathingEntity): number {
        return this.getSharedVertex0;
    }

    // 855 obf: bootstrap.bum._wnv
    method_2385(this: PathingEntity, arg0: number): void {
        this.getSharedVertex0 = arg0;
    }

    // 855 obf: bootstrap.bum._oky
    method_3007(): number {
        return field_5959;
    }

    // 855 obf: bootstrap.bum._wnw
    method_3008(this: PathingEntity): boolean {
        return this.field_3280;
    }

    // 855 obf: bootstrap.bum._wnx
    method_2386(this: PathingEntity, arg0: boolean): void {
        this.field_3280 = arg0;
    }

    // 855 obf: bootstrap.bum._oiy
    method_3009(): null {
        return null;
    }

    // 855 obf: bootstrap.bum._wny
    method_3010(this: PathingEntity, arg0: number): void {
        this.field_3282 = arg0;
        this.getSharedVertex5 = null;
    }

    // 855 obf: bootstrap.bum._ojo
    method_3011(this: PathingEntity): number {
        return this.field_3282;
    }

    // 855 obf: bootstrap.bum._wnz
    method_3012(this: PathingEntity): unknown {
        return this.getSharedVertex5;
    }

    // 855 obf: bootstrap.bum._cau
    method_2951(this: PathingEntity, arg0: number | undefined): void {
        this.field_3283.method_2951(arg0);
    }

    // 855 obf: bootstrap.bum._cav
    method_2952(this: PathingEntity, arg0: unknown): void {
        this.field_3283.method_2952(arg0);
    }

    // 855 obf: bootstrap.bum._caw
    method_2953(this: PathingEntity, arg0: number, arg1: number): void {
        this.field_3283.method_2953(arg0, arg1);
    }

    // 855 obf: bootstrap.bum._cba
    method_2955(this: PathingEntity, arg0: number): void {
        this.field_3283.method_2955(arg0);
    }

    // 855 obf: bootstrap.bum._cay
    method_2954(this: PathingEntity, arg0: number | undefined): void {
        this.field_3283.method_2954(arg0);
    }

    // 855 obf: bootstrap.bum._cbu
    method_2517(this: PathingEntity): number {
        return this.field_3283.method_2517();
    }

    // 855 obf: bootstrap.bum._woa
    method_3013(
        this: PathingEntity,
        arg0: number
    ):
        | {
              method_1712: (arg0: unknown, arg1: number) => void;
              method_1053: () => unknown;
              method_93: () => void;
              method_1718: (arg0: number) => unknown;
              method_1719: () => boolean;
          }
        | undefined {
        return this.field_3284[arg0];
    }

    // 855 obf: bootstrap.bum._woc
    method_3014(
        this: PathingEntity,
        arg0: {
            // 855 obf: bootstrap._ie
            method_1712: (arg0: unknown, arg1: number) => void;

            // 855 obf: bootstrap._ic
            method_1053: () => unknown;

            // 855 obf: bootstrap._jd
            method_93: () => void;

            // 855 obf: bootstrap._jk
            method_1718: (arg0: number) => unknown;

            // 855 obf: bootstrap._jh
            method_1719: () => boolean;
        },
        arg1: number
    ): void {
        if (arg1 < 0 || arg1 >= EffectAnimConstants.field_3256) {
            throw new Error('1681 ' + arg1);
        }
        this.field_3284[arg1] = arg0;
    }

    // 855 obf: bootstrap.bum._woe
    method_3015(this: PathingEntity): void {
        this.getSharedVertex5 = null;
        this.getSharedVertex7 = undefined;
        this.field_2138.method_1764();
    }

    // 855 obf: bootstrap.bum._wof
    method_3016(this: PathingEntity, arg0: number): void {
        for (let var1 = 0; var1 < this.field_3284.length; var1++) {
            if (this.field_3284[var1] !== undefined) {
                this.field_3284[var1]!.method_1712(arg0, this.getSharedVertex8);
                if (this.field_3284[var1]!.method_1053()) {
                    this.field_3284[var1]!.method_93();
                    this.field_3284[var1] = undefined;
                }
            }
        }
    }

    // 855 obf: bootstrap.bum._woh
    method_3017(this: PathingEntity): void {
        let var1 = this.field_3266.method_1504();
        while (var1 !== undefined) {
            (var1 as typeof var1 & { state: unknown }).state = this.method_2986(var1, (var1 as typeof var1 & { state: unknown }).state);
            if ((var1 as typeof var1 & { state: unknown }).state === undefined) {
                this.field_3266.method_1503();
                var1 = this.field_3266.method_1504();
            } else {
                break;
            }
        }
    }

    // 855 obf: bootstrap.bum._ie
    method_1712(this: PathingEntity): boolean {
        const var1 = this.field_3189.field_1322.method_2287();
        this.getSharedVertex0 = field_5959;
        if (this.method_1832()) {
            this.getSharedVertex0 = this.method_3007();
        }
        const var2 = this.method_2847();
        const var3 = this.method_2478();
        if (var2 === undefined) {
            return true;
        }
        if (var2 === null) {
            return false;
        }
        const var4 = this.field_2138.method_1753();
        const var5 = var4 !== null && var4.method_233();
        if (var5) {
            this.method_2845(var4);
        }
        const var6 = this.field_2138.method_1754();
        if (this.getSharedVertex5 === null && this.method_3011() !== -1) {
            this.getSharedVertex5 = this.field_3189.field_1634.method_1317(Js5ConfigGroup_.field_352.field_330, this.method_3011()) as {
                method_2960: () => number;
                method_2961: () => number;
                method_2962: () => number;
                method_2963: () => number;
                method_2964: () => number;
                method_2965: () => number;
                method_2966: () => number;
                method_2967: unknown;
                method_2968: unknown;
                method_2969: unknown;
                method_2970: unknown;
                method_2971: () => number;
                method_2972: unknown;
                method_2973: unknown;
                method_2974: unknown;
                method_2975: () => number;
                method_2976: unknown;
                method_2977: unknown;
                method_2978: unknown;
                method_2979: unknown;
                method_2980: unknown;
                method_2981: unknown;
                method_2982: unknown;
                method_2983: unknown;
                method_2984: unknown;
                method_1845: () => number;
            } | null;
            if (this.getSharedVertex5 === null) {
                return false;
            }
            this.method_3018();
        }
        const var7 = (
            this.field_2138.method_1712 as ((arg0: number, arg1: unknown, arg2: unknown, arg3: typeof var3) => boolean) &
                typeof this.field_2138.method_1712
        )(var1, this.field_3189.field_129, var2, var3);
        const var8 = this.field_2138.method_1753() !== null || this.field_2138.method_1755();
        if (!var8) {
            this.method_2846();
        } else {
            this.method_2845(var6);
        }
        this.method_3016(var1);
        if (this.field_3279 !== undefined && Date.now() > (this.field_3279.method_2958() as number)) {
            this.field_3279 = undefined;
        }
        if (!var7) {
            return false;
        }
        return true;
    }

    // 855 obf: bootstrap.bum._jd
    method_93(this: PathingEntity): void {
        this.method_1847();
        (this as PathingEntity & { method_1764: () => void }).method_1764();
        this.field_2138.method_93();
        this.field_893 = null;
        for (let var1 = 0; var1 < this.field_3284.length; var1++) {
            if (this.field_3284[var1] !== undefined) {
                this.field_3284[var1]!.method_93();
                this.field_3284[var1] = undefined;
            }
        }
        (this.method_1336() as { method_2192: () => void }).method_2192();
    }

    // 855 obf: bootstrap.bum._woj
    method_3018(this: PathingEntity): void {
        const var1 = this.field_2138.method_1749();
        if (this.getSharedVertex5 !== null && this.getSharedVertex5.method_2960() !== -1 && (var1 === null || var1.method_1706() !== this.getSharedVertex5.method_2960())) {
            this.field_2138.method_1763(this.getSharedVertex5.method_2960(), true);
        }
        if (this.getSharedVertex5 !== null && this.getSharedVertex5.method_2960() === -1) {
            this.field_2138.field_2018 = null;
        }
    }

    // 855 obf: bootstrap.bum._wok
    method_3019(this: PathingEntity, arg0: number): boolean {
        return this.field_3272 > arg0 || this.field_3274 > arg0;
    }

    // 855 obf: bootstrap.bum._wom
    method_3020(this: PathingEntity, arg0: unknown, arg1: Float32Array, arg2: unknown, arg3: unknown, arg4: number): undefined {
        if (arg0 !== null && (arg0 === undefined || this.method_1831(arg0))) {
            const var1 = this.field_2138.method_1761();
            if (var1 === null || var1 === undefined || ((this as PathingEntity & { method_3049: unknown }).method_3049 !== undefined && (this as PathingEntity & { method_3049: () => boolean }).method_3049() === true)) {
                this.method_1833(false);
                return;
            }
            if ((this.method_1814() as { method_1324: () => unknown }).method_1324()) {
                this.method_1833(false);
                return;
            }
            if (var1.method_986() === 0) {
                this.method_1833(false);
                return;
            }
            if (this.field_2130 !== undefined) {
                mat4.method_326(arg1, this.field_2130, this.field_2131);
                this.field_3276 = true;
            } else {
                this.field_3276 = false;
            }
            const var2 = this.field_3276 ? this.field_2131 : arg1;
            mat4.method_338(var2, this.field_1026);
            this.field_893 = this.method_3037() ? this.field_2138.method_1769(arg4, this.getSharedVertex8) : null;
            if (this.field_2138.method_1753() === null && !this.field_2138.method_1755() && !this.method_3019(arg4)) {
                this.getSharedVertex6 = null;
                this.getSharedVertex7 = undefined;
            }
            this.field_2138.method_1772(var2);
            const var3 = this.method_1824();
            if (var3 !== undefined) {
                const var4 = (this.method_1814() as { method_1905: () => unknown }).method_1905();
                const var5 = (
                    this.method_1336() as {
                        method_1338: () => {
                            method_941: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: {} | null) => unknown;
                        };
                    }
                )
                    .method_1338()
                    .method_941(arg3, arg2, (var4 as { width: unknown }).width, (var4 as { height: unknown }).height, var3);
                (this.method_1827 as ((arg0: typeof var5) => void) & typeof this.method_1827)(var5);
                if (var5) {
                    (this.method_1814() as { method_1906: (arg0: PathingEntity) => void }).method_1906(this);
                }
            }
            if (this.field_3265[3] < 0) {
                this.field_3265[3] = Math.min(0, -(1 - (Date.now() - this.field_3263) / this.field_3264));
            }
            this.method_1830();
            this.method_1833(true);
        } else if (!this.method_1832()) {
            return;
        }

        if (this.getSharedVertex3) {
            this.method_3031(arg4);
        }
        if (this.field_3285) {
            this.method_3032();
        }
        if (arg0 !== undefined) {
            if (this.getSharedVertex0 === field_5959 || this.field_3280) {
                this.method_1835(false);
                return;
            }
            const var6 = EffectManager.method_753();
            const var7 = var6!.method_379(EffectId.field_742);
            if (var7) {
                const var8 = var6!.method_557(EffectId.field_742);
                let var9 = var8.field_827;
                if (this.field_3189 !== undefined) {
                    const var10 = this.field_3189.method_1149();
                    if (var10.method_1150() === this) {
                        var9 = var8.field_825;
                    }
                }
                if (var8.method_526() < var9) {
                    this.method_1835(false);
                    return;
                }
            }
            this.method_1835(true);
        }
    }

    // 855 obf: bootstrap.bum._jc
    method_1830(this: PathingEntity): void | undefined {
        let var1 = 0;
        if (this.field_2138 !== null) {
            if (this.field_2138.method_948()) {
                this.method_1829(DrawableSortFlags.field_1999);
                return;
            }
            if (this.field_2138.method_1757() !== null) {
                var1 |= DrawableSortFlags.field_1998;
            }
        }
        if (this.field_3265[3] < 0) {
            this.method_1829(DrawableSortFlags.field_1999);
            return;
        }
        const var2 = this.field_2138.method_1761();
        if (var2 !== null && var2 !== undefined) {
            if (var2.method_991()) {
                var1 |= DrawableSortFlags.field_1998;
            }
            if (var2.method_992()) {
                var1 |= DrawableSortFlags.field_1996;
            }
            this.method_1829(var1);
        }
    }

    // 855 obf: bootstrap.bum._it
    method_561(this: PathingEntity, arg0: DrawableQueueManager, arg1: unknown, arg2: Float32Array, arg3: unknown, arg4?: number): void {
        const var1 = EffectManager.method_753();
        const var2 = var1!.method_557(EffectId.field_741);
        const var3 = var1!.method_379(EffectId.field_742);
        const var4 = this.lightSources.method_595() > 0 && !var3 && var2.isEnabled();
        if (var4) {
            (var2 as { method_600: (arg0: PointLightList) => void }).method_600(this.lightSources);
        }
        let var5: Float32Array | undefined = undefined;
        if (this.field_3265[3] < 0) {
            var5 = this.field_3265;
        }
        (
            this.field_2138.method_1761() as ReturnType<typeof this.field_2138.method_1761> & {
                method_561: (
                    arg0: DrawableQueueManager,
                    arg1: unknown,
                    arg2: unknown,
                    arg3: Float32Array<ArrayBufferLike>,
                    arg4: Float32Array<ArrayBufferLike>,
                    arg5: unknown,
                    arg6: boolean,
                    arg7: number | undefined,
                    arg8: Float32Array<ArrayBufferLike> | undefined
                ) => void;
            }
        ).method_561(arg0, arg3, arg1, this.field_3276 ? this.field_2131 : arg2, this.field_1026, this.field_893, false, arg4, var5);
        arg0.setDrawGathering(RenderPassType.field_628, false);
        if (!var3 && (arg4 === undefined || arg4 === AlphaMode.field_47)) {
            (this.field_2138.method_1773 as ((arg0_2: typeof arg0, arg1_2: typeof arg1) => void) & typeof this.field_2138.method_1773)(
                arg0,
                arg1
            );
        }
        arg0.decreaseDrawCount(RenderPassType.field_628);
        if (var4) {
            var2.method_601();
        }
    }

    // 855 obf: bootstrap.bum._iu
    mainDraw(this: PathingEntity, arg0: unknown, arg1: Float32Array, arg2: unknown, arg3?: number): void {
        const var1 = EffectManager.method_753();
        const var2 = var1!.method_557(EffectId.field_741);
        const var3 = var1!.method_379(EffectId.field_742);
        const var4 = this.lightSources.method_595() > 0 && !var3 && var2.isEnabled();
        if (var4) {
            (var2 as { method_600: (arg0: PointLightList) => void }).method_600(this.lightSources);
        }
        const var5 = this.field_2138.method_1761();
        let var6: Float32Array | undefined = undefined;
        if ((this as PathingEntity & { fadeIn: number }).fadeIn < 0) {
            var6 = this.field_3265;
        }
        (
            var5 as typeof var5 & {
                method_485: (
                    arg0: unknown,
                    arg1: unknown,
                    arg2: Float32Array<ArrayBufferLike>,
                    arg3: Float32Array<ArrayBufferLike>,
                    arg4: unknown,
                    arg5: boolean,
                    arg6: number | undefined,
                    arg7: Float32Array<ArrayBufferLike> | undefined
                ) => void;
            }
        ).method_485(arg2, arg0, this.field_3276 ? this.field_2131 : arg1, this.field_1026, this.field_893, false, arg3, var6);
        if (!var3 && !var1!.method_379(EffectId.field_628) && (arg3 === undefined || arg3 === AlphaMode.field_47)) {
            this.field_2138.method_1774(arg0);
        }
        if (var4) {
            var2.method_601();
        }
    }

    // 855 obf: bootstrap.bum._woo
    method_3021(this: PathingEntity, arg0: number): void {
        const var1 = arg0 - this.tileUnit;
        if (var1 !== 0) {
            const var2 = this.method_1336();
            (var2 as { method_343: (arg0: Float32Array<ArrayBufferLike>) => void }).method_343(field_5964);
            field_5964[0] += (var1 * MapConstants.field_1418) / 2;
            field_5964[2] += (var1 * MapConstants.field_1418) / 2;
            (var2 as { method_2194: (arg0: Float32Array<ArrayBufferLike>) => void }).method_2194(field_5964);
            this.tileUnit = arg0;
            this.field_3285 = true;
        }
    }

    // 855 obf: bootstrap.bum._woq
    method_2413(this: PathingEntity, arg0: CoordGrid, arg1: boolean): void {
        (this.method_1336() as { method_343: (arg0: Float32Array<ArrayBufferLike>) => void }).method_343(field_5964);
        let var1 = 0;
        if (!arg1) {
            var1 = this.tileUnit / 2;
        }
        arg0.level = this.method_1151();
        arg0.x = Math.floor(field_5964[0] / MapConstants.field_1418 - var1);
        arg0.field_1636 = Math.floor(field_5964[2] / MapConstants.field_1418 - var1);
    }

    // 855 obf: bootstrap.bum._wor
    method_3022(this: PathingEntity, arg0: CoordGrid): void {
        if (this.field_3268 < 1) {
            this.method_2413(arg0, false);
        } else {
            const var1 = this.tileUnit / 2;
            const var2 = this.method_2999(this.field_3268 - 1);
            arg0.level = var2.field_2062.level;
            arg0.x = Math.floor(var2.field_2062.field_1638[0] / MapConstants.field_1418 - var1);
            arg0.field_1636 = Math.floor(var2.field_2062.field_1638[2] / MapConstants.field_1418 - var1);
        }
    }

    // 855 obf: bootstrap.bum._fai
    method_2215(this: PathingEntity, arg0: CoordFine): void {
        arg0.level = this.method_1151();
        (this.method_1336() as { method_343: (arg0: unknown) => void }).method_343(arg0.field_1638);
    }

    // 855 obf: bootstrap.bum._wot
    method_3023(this: PathingEntity, arg0: CoordFine): void {
        if (this.field_3268 < 1) {
            this.method_2215(arg0);
        } else {
            const var1 = this.method_2999(this.field_3268 - 1);
            arg0.set(var1.field_2062);
        }
    }

    // 855 obf: bootstrap.bum._wov
    method_3024(this: PathingEntity): number {
        if (this.field_3268 < 1) {
            return MoveSpeed.field_2496;
        } else {
            const var1 = this.method_2999(this.field_3268 - 1);
            return var1.field_3257;
        }
    }

    // 855 obf: bootstrap.bum._wox
    method_3025(this: PathingEntity, arg0: number[]): void {
        (this.method_1336() as { method_343: (arg0: number[]) => void }).method_343(arg0);
        arg0[1] += 1024;
    }

    // 855 obf: bootstrap.bum._woz
    method_1734(this: PathingEntity): boolean {
        let var1: number | undefined = undefined;

        const var2 = this.field_3189.sceneManager.method_1323();
        if (var2 === null) {
            return false;
        }
        const var3 = this.method_1336();
        if (!(var3 as { method_1901: () => unknown }).method_1901()) {
            const var4 = var2.method_2376();
            (var4.method_1022 as (arg0: unknown) => void)(var3);
            this.method_1810(var4);
            this.method_1815(var2);
            if (this.slotID === (this.field_3189.method_1149() as { method_1150: () => unknown } & { method_1153: () => number }).method_1153() && (this.field_3189.method_1149() as { method_1150: () => unknown } & { method_3050: () => unknown }).method_3050()) {
                this.field_3189.field_2774.method_2397(this.field_3189.field_1322.getGraphicsDefaults().method_3046());
                (this.field_3189.method_1149() as { method_1150: () => unknown } & { method_3051: (arg0: boolean) => void }).method_3051(
                    false
                );
            }
        }
        const var5 = this.field_3189.field_1322.method_2287();
        if (this.method_3019(var5)) {
            if (this.getSharedVertex6 !== null && !this.field_2138.method_1755()) {
                this.field_2138.method_1762(this.getSharedVertex6[0], 0, this.getSharedVertex7);
            }
            if (this.field_2138.method_1755()) {
                this.field_3272++;
                this.field_3274++;
                this.getSharedVertex9++;
                return false;
            }
        }
        if (this.field_3272 > var5) {
            this.method_3028(var5);
            return true;
        }
        if (this.field_3274 > var5) {
            this.method_3029(var5);
            return true;
        }
        let var6 = MoveSpeed.field_2496;
        const var7 = field_5964;
        if (this.field_3268 > 0) {
            const var8 = this.field_2138.method_1753();
            if (var8 !== null && !(var8 as typeof var8 & { method_1718: (arg0: number) => unknown }).method_1718(this.getSharedVertex8)) {
                this.getSharedVertex9++;
                return false;
            }
            for (let var9 = 0; var9 < this.field_3284.length; var9++) {
                if (this.field_3284[var9] !== undefined && !this.field_3284[var9]!.method_1718(this.getSharedVertex8)) {
                    this.getSharedVertex9++;
                    return false;
                }
            }
            const var10 = field_5965;
            (var3 as { method_343: (arg0: Float32Array<ArrayBufferLike>) => void }).method_343(var7);
            const var11 = this.method_2999(0);
            const var12 = var11.field_2062.field_1638;
            (vec3.method_325 as ((arg0: typeof var12, arg1: typeof var7, arg2: typeof var10) => number[]) & typeof vec3.method_325)(
                var12,
                var7,
                var10
            );
            var6 = var11.field_3257;
            if (var11.field_2062.level !== this.method_1151() || Math.abs(var10[0]) > MapConstants.field_1418 * 2 || Math.abs(var10[2]) > MapConstants.field_1418 * 2) {
                const var13 = this.method_2999(this.field_3268 - 1);
                this.method_3033(var13.field_2062, true);
                this.method_3001();
                return true;
            }
            var1 = AngleUtils_.method_309(var10[0], var10[2]);
            if (var10[0] !== 0 || var10[2] !== 0) {
                this.method_2954(var1);
            }
            let var14 = MapConstants.field_1418 / 32;
            const var15 = false;
            let var16 = true;
            if ((this as PathingEntity & { field_3289: unknown }).field_3289 !== undefined && (this as PathingEntity & { field_3289: unknown }).field_3289 !== null) {
                var16 = (this as PathingEntity & { field_3289: { walksmoothing: boolean } }).field_3289.walksmoothing;
            }
            if (var16) {
                if (!var15) {
                    if (this.field_3268 > 3) {
                        var14 = MapConstants.field_1418 / 16;
                    } else if (this.field_3268 > 2) {
                        var14 = MapConstants.field_1418 / 32 + MapConstants.field_1418 / 64;
                    }
                }
            } else if (!var15) {
                if (this.field_3268 > 2) {
                    var14 = MapConstants.field_1418 / 16;
                } else if (this.field_3268 > 1) {
                    var14 = MapConstants.field_1418 / 32 + MapConstants.field_1418 / 64;
                }
            }

            if (var6 === MoveSpeed.field_2497) {
                var14 /= 2;
            } else if (var6 === MoveSpeed.field_2498) {
                var14 *= 2;
            }

            if (this.getSharedVertex9 > 0) {
                var14 = MapConstants.field_1418 / 16;
                this.getSharedVertex9--;
            }
            if (var10[0] > 0) {
                var7[0] += var14;
                if (var7[0] > var12[0]) {
                    var7[0] = var12[0];
                }
            } else if (var10[0] < 0) {
                var7[0] -= var14;
                if (var7[0] < var12[0]) {
                    var7[0] = var12[0];
                }
            }

            if (var10[2] > 0) {
                var7[2] += var14;
                if (var7[2] > var12[2]) {
                    var7[2] = var12[2];
                }
            } else if (var10[2] < 0) {
                var7[2] -= var14;
                if (var7[2] < var12[2]) {
                    var7[2] = var12[2];
                }
            }

            (var3 as { method_2194: (arg0: Float32Array<ArrayBufferLike>) => void }).method_2194(var7);
            if (var7[0] === var12[0] && var7[2] === var12[2]) {
                this.method_3001();
            }
            this.getSharedVertex3 = true;
            this.field_3285 = true;
        } else {
            this.getSharedVertex9 = 0;
        }
        if (this.getSharedVertex5 !== null) {
            this.method_3030(var6, var1);
        }
        if (this.getSharedVertex6 !== null && !this.field_2138.method_1755()) {
            if (this.field_2138.method_1762(this.getSharedVertex6[MoveSpeed.method_2416(var6)], 0, this.getSharedVertex7) !== null) {
                this.getSharedVertex8 = this.field_3268;
            }
        }
        (var3 as { method_2195: (arg0: number) => void }).method_2195(this.method_1841(0, 0, true) + field_5960);
        if (this.field_2109 === false) {
            return true;
        }
        this.method_3035();
        return true;
    }

    // 855 obf: bootstrap.bum._wpa
    method_3026(this: PathingEntity): undefined {
        if (this.getSharedVertex5 !== null) {
            if (this.getSharedVertex5.method_2961() !== 0 || this.getSharedVertex5.method_2962() !== 0) {
                this.method_3027(
                    this.getSharedVertex5.method_2961(),
                    this.getSharedVertex5.method_2962(),
                    this.getSharedVertex5.method_2963(),
                    this.getSharedVertex5.method_2964()
                );
                return;
            }
        }
        this.field_2130 = undefined;
        this.field_2136 = false;
    }

    // 855 obf: bootstrap.bum._wpc
    method_3027(this: PathingEntity, arg0: number, arg1: number, arg2: number, arg3: number): void {
        const var1 = Math.PI * 2;

        this.field_2130 = undefined;
        const var6 = arg0 / 2;
        const var7 = arg1 / 2;
        field_5964[0] = field_5964[1] = 0;
        field_5964[2] = 1;
        quat4.method_322(
            (
                this.method_1336() as { method_858: (arg0: Float32Array<ArrayBuffer>) => number[] | Float32Array<ArrayBufferLike> }
            ).method_858(field_5966),
            field_5964
        );
        const var8 = Math.atan2(field_5964[0], field_5964[2]);
        const var9 = Math.sin(var8);
        const var10 = Math.cos(var8);
        let var2 = -var6;
        let var3 = -var7;
        let var4 = var3 * var9 + var2 * var10;
        let var5 = var3 * var10 - var2 * var9;
        const var11 = this.method_1840(var4, var5, true);
        var2 = var6;
        var3 = -var7;
        var4 = var3 * var9 + var2 * var10;
        var5 = var3 * var10 - var2 * var9;
        const var12 = this.method_1840(var4, var5, true);
        var2 = -var6;
        var3 = var7;
        var4 = var3 * var9 + var2 * var10;
        var5 = var3 * var10 - var2 * var9;
        const var13 = this.method_1840(var4, var5, true);
        var2 = var6;
        var3 = var7;
        var4 = var3 * var9 + var2 * var10;
        var5 = var3 * var10 - var2 * var9;
        const var14 = this.method_1840(var4, var5, true);
        const var15 = var11 > var12 ? var11 : var12;
        const var16 = var13 > var14 ? var13 : var14;
        const var17 = var12 > var14 ? var12 : var14;
        const var18 = var11 > var13 ? var11 : var13;
        if (arg1 !== 0) {
            let var19 = Math.atan2(var15 - var16, arg1) % var1;
            if (var19 !== 0) {
                if (arg2 !== 0) {
                    if (var19 > Math.PI) {
                        const var20 = var1 - arg2;
                        if (var19 < var20) {
                            var19 = var20;
                        }
                    } else if (var19 > arg2) {
                        var19 = arg2;
                    }
                }
                this.field_2130 = mat4.method_316(this.field_3277);
                mat4.method_344(this.field_2130, var19);
            }
        }
        if (arg0 !== 0) {
            let var21 = -Math.atan2(var18 - var17, arg0) % var1;
            if (var21 !== 0) {
                if (arg3 !== 0) {
                    if (var21 > Math.PI) {
                        const var22 = var1 - arg3;
                        if (var21 < var22) {
                            var21 = var22;
                        }
                    } else if (var21 > arg3) {
                        var21 = arg3;
                    }
                }
                if (this.field_2130 === undefined) {
                    this.field_2130 = mat4.method_316(this.field_3277);
                }
                mat4.method_346(this.field_2130, var21);
            }
        }
        let var23 = var11 + var14;
        if (var12 + var13 > var23) {
            var23 = var12 + var13;
        }
        if (var23 !== 0) {
            field_5964[0] = field_5964[2] = 0;
            field_5964[1] = var23 / 2;
            if (this.field_2130 === undefined) {
                this.field_2130 = mat4.method_316(this.field_3277);
            }
            mat4.translate(this.field_2130, field_5964);
        }
    }

    // 855 obf: bootstrap.bum._wpd
    method_3028(this: PathingEntity, arg0: number): void {
        const var1 = this.field_3272 - arg0;
        this.method_229(field_5964);
        field_5964[0] += (this.field_3271[0] - field_5964[0]) / var1;
        field_5964[2] += (this.field_3271[2] - field_5964[2]) / var1;
        const var2 = this.method_1336();
        (var2 as { method_2194: (arg0: Float32Array<ArrayBufferLike>) => void }).method_2194(field_5964);
        (var2 as { method_2195: (arg0: number) => void }).method_2195(this.method_1841(0, 0, true) + field_5960);
        this.getSharedVertex9 = 0;
        this.method_2954(this.field_3275);
        this.method_3035();
    }

    // 855 obf: bootstrap.bum._wpe
    method_3029(this: PathingEntity, arg0: number): void {
        const var1 = this.field_3274 - this.field_3272;
        const var2 = arg0 - this.field_3272;
        field_5964[0] = (this.field_3271[0] * (var1 - var2) + this.field_3273[0] * var2) / var1;
        field_5964[2] = (this.field_3271[2] * (var1 - var2) + this.field_3273[2] * var2) / var1;
        const var3 = this.method_1336();
        (var3 as { method_2194: (arg0: Float32Array<ArrayBufferLike>) => void }).method_2194(field_5964);
        (var3 as { method_2195: (arg0: number) => void }).method_2195(this.method_1841(0, 0, true) + field_5960);
        this.getSharedVertex9 = 0;
        this.method_2954(this.field_3275);
        this.method_3035();
    }

    // 855 obf: bootstrap.bum._wpg
    method_3030(this: PathingEntity, arg0: number, arg1: number | undefined): undefined {
        if (arg0 === MoveSpeed.field_2496) {
            if (!this.field_3283.method_1053()) {
                if (this.field_3283.method_2930()) {
                    const var1 = this.getSharedVertex5!.method_2965();
                    if (var1 !== -1) {
                        this.field_2138.method_1763(var1);
                        return;
                    }
                } else {
                    const var2 = this.getSharedVertex5!.method_2966();
                    if (var2 !== -1) {
                        this.field_2138.method_1763(var2);
                        return;
                    }
                }
            }
            const var3 = this.field_2138.method_1749();
            if (var3 === null || !var3.method_1709()) {
                this.method_3018();
                return;
            }
        } else {
            field_5964[0] = 0;
            field_5964[1] = 0;
            field_5964[2] = -1;
            (this.method_1336() as { method_858: (arg0: Float32Array<ArrayBuffer>) => void }).method_858(field_5966);
            quat4.method_322(field_5966, field_5964);
            const var4 = AngleUtils_.method_309(field_5964[0], field_5964[2]);
            field_5964[0] = 0;
            field_5964[1] = 0;
            field_5964[2] = -1;
            this.field_3283.method_2928(field_5966);
            quat4.method_322(field_5966, field_5964);
            const var5 = AngleUtils_.method_309(field_5964[0], field_5964[2]);
            const var6 = AngleUtils_.method_310(var5 - var4);
            if (this.field_3283.method_2950() && var6 <= Math.PI / 4 && var6 >= -Math.PI / 4) {
                const var7 = AngleUtils_.method_310(arg1! - var4);
                let var8 = this.getSharedVertex5!.method_2967 as {
                    // 855 obf: bootstrap.call
                    call: (
                        arg0: {
                            method_2960: () => number;
                            method_2961: () => number;
                            method_2962: () => number;
                            method_2963: () => number;
                            method_2964: () => number;
                            method_2965: () => number;
                            method_2966: () => number;
                            method_2967: unknown;
                            method_2968: unknown;
                            method_2969: unknown;
                            method_2970: unknown;
                            method_2971: () => number;
                            method_2972: unknown;
                            method_2973: unknown;
                            method_2974: unknown;
                            method_2975: () => number;
                            method_2976: unknown;
                            method_2977: unknown;
                            method_2978: unknown;
                            method_2979: unknown;
                            method_2980: unknown;
                            method_2981: unknown;
                            method_2982: unknown;
                            method_2983: unknown;
                            method_2984: unknown;
                            method_1845: () => number;
                        } | null
                    ) => number;
                };
                let var9 = this.getSharedVertex5!.method_2968;
                let var10 = this.getSharedVertex5!.method_2969 as {
                    // 855 obf: bootstrap.call
                    call: (
                        arg0: {
                            method_2960: () => number;
                            method_2961: () => number;
                            method_2962: () => number;
                            method_2963: () => number;
                            method_2964: () => number;
                            method_2965: () => number;
                            method_2966: () => number;
                            method_2967: unknown;
                            method_2968: unknown;
                            method_2969: unknown;
                            method_2970: unknown;
                            method_2971: () => number;
                            method_2972: unknown;
                            method_2973: unknown;
                            method_2974: unknown;
                            method_2975: () => number;
                            method_2976: unknown;
                            method_2977: unknown;
                            method_2978: unknown;
                            method_2979: unknown;
                            method_2980: unknown;
                            method_2981: unknown;
                            method_2982: unknown;
                            method_2983: unknown;
                            method_2984: unknown;
                            method_1845: () => number;
                        } | null
                    ) => number;
                };
                let var11 = this.getSharedVertex5!.method_2970 as {
                    // 855 obf: bootstrap.call
                    call: (
                        arg0: {
                            method_2960: () => number;
                            method_2961: () => number;
                            method_2962: () => number;
                            method_2963: () => number;
                            method_2964: () => number;
                            method_2965: () => number;
                            method_2966: () => number;
                            method_2967: unknown;
                            method_2968: unknown;
                            method_2969: unknown;
                            method_2970: unknown;
                            method_2971: () => number;
                            method_2972: unknown;
                            method_2973: unknown;
                            method_2974: unknown;
                            method_2975: () => number;
                            method_2976: unknown;
                            method_2977: unknown;
                            method_2978: unknown;
                            method_2979: unknown;
                            method_2980: unknown;
                            method_2981: unknown;
                            method_2982: unknown;
                            method_2983: unknown;
                            method_2984: unknown;
                            method_1845: () => number;
                        } | null
                    ) => number;
                };
                if (arg0 === MoveSpeed.field_2498 && this.getSharedVertex5!.method_2971() !== -1) {
                    var8 = this.getSharedVertex5!.method_2971;
                    var9 = this.getSharedVertex5!.method_2972;
                    var10 = this.getSharedVertex5!.method_2973 as {
                        // 855 obf: bootstrap.call
                        call: (
                            arg0: {
                                method_2960: () => number;
                                method_2961: () => number;
                                method_2962: () => number;
                                method_2963: () => number;
                                method_2964: () => number;
                                method_2965: () => number;
                                method_2966: () => number;
                                method_2967: unknown;
                                method_2968: unknown;
                                method_2969: unknown;
                                method_2970: unknown;
                                method_2971: () => number;
                                method_2972: unknown;
                                method_2973: unknown;
                                method_2974: unknown;
                                method_2975: () => number;
                                method_2976: unknown;
                                method_2977: unknown;
                                method_2978: unknown;
                                method_2979: unknown;
                                method_2980: unknown;
                                method_2981: unknown;
                                method_2982: unknown;
                                method_2983: unknown;
                                method_2984: unknown;
                                method_1845: () => number;
                            } | null
                        ) => number;
                    };
                    var11 = this.getSharedVertex5!.method_2974 as {
                        // 855 obf: bootstrap.call
                        call: (
                            arg0: {
                                method_2960: () => number;
                                method_2961: () => number;
                                method_2962: () => number;
                                method_2963: () => number;
                                method_2964: () => number;
                                method_2965: () => number;
                                method_2966: () => number;
                                method_2967: unknown;
                                method_2968: unknown;
                                method_2969: unknown;
                                method_2970: unknown;
                                method_2971: () => number;
                                method_2972: unknown;
                                method_2973: unknown;
                                method_2974: unknown;
                                method_2975: () => number;
                                method_2976: unknown;
                                method_2977: unknown;
                                method_2978: unknown;
                                method_2979: unknown;
                                method_2980: unknown;
                                method_2981: unknown;
                                method_2982: unknown;
                                method_2983: unknown;
                                method_2984: unknown;
                                method_1845: () => number;
                            } | null
                        ) => number;
                    };
                } else if (arg0 === MoveSpeed.field_2497 && this.getSharedVertex5!.method_2975() !== -1) {
                    var8 = this.getSharedVertex5!.method_2975;
                    var9 = this.getSharedVertex5!.method_2976;
                    var10 = this.getSharedVertex5!.method_2977 as {
                        // 855 obf: bootstrap.call
                        call: (
                            arg0: {
                                method_2960: () => number;
                                method_2961: () => number;
                                method_2962: () => number;
                                method_2963: () => number;
                                method_2964: () => number;
                                method_2965: () => number;
                                method_2966: () => number;
                                method_2967: unknown;
                                method_2968: unknown;
                                method_2969: unknown;
                                method_2970: unknown;
                                method_2971: () => number;
                                method_2972: unknown;
                                method_2973: unknown;
                                method_2974: unknown;
                                method_2975: () => number;
                                method_2976: unknown;
                                method_2977: unknown;
                                method_2978: unknown;
                                method_2979: unknown;
                                method_2980: unknown;
                                method_2981: unknown;
                                method_2982: unknown;
                                method_2983: unknown;
                                method_2984: unknown;
                                method_1845: () => number;
                            } | null
                        ) => number;
                    };
                    var11 = this.getSharedVertex5!.method_2978 as {
                        // 855 obf: bootstrap.call
                        call: (
                            arg0: {
                                method_2960: () => number;
                                method_2961: () => number;
                                method_2962: () => number;
                                method_2963: () => number;
                                method_2964: () => number;
                                method_2965: () => number;
                                method_2966: () => number;
                                method_2967: unknown;
                                method_2968: unknown;
                                method_2969: unknown;
                                method_2970: unknown;
                                method_2971: () => number;
                                method_2972: unknown;
                                method_2973: unknown;
                                method_2974: unknown;
                                method_2975: () => number;
                                method_2976: unknown;
                                method_2977: unknown;
                                method_2978: unknown;
                                method_2979: unknown;
                                method_2980: unknown;
                                method_2981: unknown;
                                method_2982: unknown;
                                method_2983: unknown;
                                method_2984: unknown;
                                method_1845: () => number;
                            } | null
                        ) => number;
                    };
                }

                if (var7 >= Math.PI / 4 && var7 <= (3 * Math.PI) / 4 && var11.call(this.getSharedVertex5) !== -1) {
                    this.field_2138.method_1763(var11.call(this.getSharedVertex5));
                } else if (var7 <= -Math.PI / 4 && var7 >= (-3 * Math.PI) / 4 && var10.call(this.getSharedVertex5) !== -1) {
                    this.field_2138.method_1763(var10.call(this.getSharedVertex5));
                } else if (var7 > (3 * Math.PI) / 4 || (var7 < (-3 * Math.PI) / 4 && (var9 as { call: (arg0: unknown) => number }).call(this.getSharedVertex5) !== -1)) {
                    this.field_2138.method_1763((var9 as { call: (arg0: unknown) => number }).call(this.getSharedVertex5));
                } else {
                    this.field_2138.method_1763(var8.call(this.getSharedVertex5));
                }

                return;
            }
            if (!this.field_3283.method_1053()) {
                let var12 = this.getSharedVertex5!.method_2967 as {
                    // 855 obf: bootstrap.call
                    call: (
                        arg0: {
                            method_2960: () => number;
                            method_2961: () => number;
                            method_2962: () => number;
                            method_2963: () => number;
                            method_2964: () => number;
                            method_2965: () => number;
                            method_2966: () => number;
                            method_2967: unknown;
                            method_2968: unknown;
                            method_2969: unknown;
                            method_2970: unknown;
                            method_2971: () => number;
                            method_2972: unknown;
                            method_2973: unknown;
                            method_2974: unknown;
                            method_2975: () => number;
                            method_2976: unknown;
                            method_2977: unknown;
                            method_2978: unknown;
                            method_2979: unknown;
                            method_2980: unknown;
                            method_2981: unknown;
                            method_2982: unknown;
                            method_2983: unknown;
                            method_2984: unknown;
                            method_1845: () => number;
                        } | null
                    ) => number;
                };
                let var13 = this.getSharedVertex5!.method_2979 as {
                    // 855 obf: bootstrap.call
                    call: (
                        arg0: {
                            method_2960: () => number;
                            method_2961: () => number;
                            method_2962: () => number;
                            method_2963: () => number;
                            method_2964: () => number;
                            method_2965: () => number;
                            method_2966: () => number;
                            method_2967: unknown;
                            method_2968: unknown;
                            method_2969: unknown;
                            method_2970: unknown;
                            method_2971: () => number;
                            method_2972: unknown;
                            method_2973: unknown;
                            method_2974: unknown;
                            method_2975: () => number;
                            method_2976: unknown;
                            method_2977: unknown;
                            method_2978: unknown;
                            method_2979: unknown;
                            method_2980: unknown;
                            method_2981: unknown;
                            method_2982: unknown;
                            method_2983: unknown;
                            method_2984: unknown;
                            method_1845: () => number;
                        } | null
                    ) => number;
                };
                let var14 = this.getSharedVertex5!.method_2980 as {
                    // 855 obf: bootstrap.call
                    call: (
                        arg0: {
                            method_2960: () => number;
                            method_2961: () => number;
                            method_2962: () => number;
                            method_2963: () => number;
                            method_2964: () => number;
                            method_2965: () => number;
                            method_2966: () => number;
                            method_2967: unknown;
                            method_2968: unknown;
                            method_2969: unknown;
                            method_2970: unknown;
                            method_2971: () => number;
                            method_2972: unknown;
                            method_2973: unknown;
                            method_2974: unknown;
                            method_2975: () => number;
                            method_2976: unknown;
                            method_2977: unknown;
                            method_2978: unknown;
                            method_2979: unknown;
                            method_2980: unknown;
                            method_2981: unknown;
                            method_2982: unknown;
                            method_2983: unknown;
                            method_2984: unknown;
                            method_1845: () => number;
                        } | null
                    ) => number;
                };
                if (arg0 === MoveSpeed.field_2498 && this.getSharedVertex5!.method_2971() !== -1) {
                    var12 = this.getSharedVertex5!.method_2971;
                    var13 = this.getSharedVertex5!.method_2981 as {
                        // 855 obf: bootstrap.call
                        call: (
                            arg0: {
                                method_2960: () => number;
                                method_2961: () => number;
                                method_2962: () => number;
                                method_2963: () => number;
                                method_2964: () => number;
                                method_2965: () => number;
                                method_2966: () => number;
                                method_2967: unknown;
                                method_2968: unknown;
                                method_2969: unknown;
                                method_2970: unknown;
                                method_2971: () => number;
                                method_2972: unknown;
                                method_2973: unknown;
                                method_2974: unknown;
                                method_2975: () => number;
                                method_2976: unknown;
                                method_2977: unknown;
                                method_2978: unknown;
                                method_2979: unknown;
                                method_2980: unknown;
                                method_2981: unknown;
                                method_2982: unknown;
                                method_2983: unknown;
                                method_2984: unknown;
                                method_1845: () => number;
                            } | null
                        ) => number;
                    };
                    var14 = this.getSharedVertex5!.method_2982 as {
                        // 855 obf: bootstrap.call
                        call: (
                            arg0: {
                                method_2960: () => number;
                                method_2961: () => number;
                                method_2962: () => number;
                                method_2963: () => number;
                                method_2964: () => number;
                                method_2965: () => number;
                                method_2966: () => number;
                                method_2967: unknown;
                                method_2968: unknown;
                                method_2969: unknown;
                                method_2970: unknown;
                                method_2971: () => number;
                                method_2972: unknown;
                                method_2973: unknown;
                                method_2974: unknown;
                                method_2975: () => number;
                                method_2976: unknown;
                                method_2977: unknown;
                                method_2978: unknown;
                                method_2979: unknown;
                                method_2980: unknown;
                                method_2981: unknown;
                                method_2982: unknown;
                                method_2983: unknown;
                                method_2984: unknown;
                                method_1845: () => number;
                            } | null
                        ) => number;
                    };
                } else if (arg0 === MoveSpeed.field_2497 && this.getSharedVertex5!.method_2975() !== -1) {
                    var12 = this.getSharedVertex5!.method_2975;
                    var13 = this.getSharedVertex5!.method_2983 as {
                        // 855 obf: bootstrap.call
                        call: (
                            arg0: {
                                method_2960: () => number;
                                method_2961: () => number;
                                method_2962: () => number;
                                method_2963: () => number;
                                method_2964: () => number;
                                method_2965: () => number;
                                method_2966: () => number;
                                method_2967: unknown;
                                method_2968: unknown;
                                method_2969: unknown;
                                method_2970: unknown;
                                method_2971: () => number;
                                method_2972: unknown;
                                method_2973: unknown;
                                method_2974: unknown;
                                method_2975: () => number;
                                method_2976: unknown;
                                method_2977: unknown;
                                method_2978: unknown;
                                method_2979: unknown;
                                method_2980: unknown;
                                method_2981: unknown;
                                method_2982: unknown;
                                method_2983: unknown;
                                method_2984: unknown;
                                method_1845: () => number;
                            } | null
                        ) => number;
                    };
                    var14 = this.getSharedVertex5!.method_2984 as {
                        // 855 obf: bootstrap.call
                        call: (
                            arg0: {
                                method_2960: () => number;
                                method_2961: () => number;
                                method_2962: () => number;
                                method_2963: () => number;
                                method_2964: () => number;
                                method_2965: () => number;
                                method_2966: () => number;
                                method_2967: unknown;
                                method_2968: unknown;
                                method_2969: unknown;
                                method_2970: unknown;
                                method_2971: () => number;
                                method_2972: unknown;
                                method_2973: unknown;
                                method_2974: unknown;
                                method_2975: () => number;
                                method_2976: unknown;
                                method_2977: unknown;
                                method_2978: unknown;
                                method_2979: unknown;
                                method_2980: unknown;
                                method_2981: unknown;
                                method_2982: unknown;
                                method_2983: unknown;
                                method_2984: unknown;
                                method_1845: () => number;
                            } | null
                        ) => number;
                    };
                }

                if (this.field_3283.method_2930() && var13.call(this.getSharedVertex5) !== -1) {
                    this.field_2138.method_1763(var13.call(this.getSharedVertex5));
                } else if (!this.field_3283.method_2930() && var14.call(this.getSharedVertex5) !== -1) {
                    this.field_2138.method_1763(var14.call(this.getSharedVertex5));
                } else {
                    this.field_2138.method_1763(var12.call(this.getSharedVertex5));
                }

                return;
            }
            if (arg0 === MoveSpeed.field_2498 && this.getSharedVertex5!.method_2971() !== -1) {
                this.field_2138.method_1763(this.getSharedVertex5!.method_2971());
            } else if (arg0 === MoveSpeed.field_2497 && this.getSharedVertex5!.method_2975() !== -1) {
                this.field_2138.method_1763(this.getSharedVertex5!.method_2975());
            } else {
                this.field_2138.method_1763((this.getSharedVertex5!.method_2967 as () => number)());
            }
        }
    }

    // 855 obf: bootstrap.bum._wph
    method_3031(this: PathingEntity, arg0: number): undefined {
        const var1 = this.field_3189.sceneManager.method_1323();
        if (var1 !== null) {
            (this.method_1336() as { method_343: (arg0: Float32Array<ArrayBufferLike>) => void }).method_343(field_5963.field_1638);
            field_5963.level = this.method_1151();
            const var2 = this.lightSources.getRecents();
            const var3 = (var1 as typeof var1 & { method_1900: (arg0: CoordFine, arg1: unknown[], arg2: boolean) => number }).method_1900(
                field_5963,
                var2,
                false
            );
            if (var3 === -1) {
                return;
            }
            this.lightSources.method_1796(var3);
            for (let var4 = 0; var4 < var3; var4++) {
                (var2[var4] as { method_356: (arg0: number, arg1: boolean) => void }).method_356(arg0, false);
            }
            this.getSharedVertex3 = false;
        }
    }

    // 855 obf: bootstrap.bum._wpj
    method_3032(this: PathingEntity): undefined {
        const var1 = this.field_3189.sceneManager.method_1323();
        if (var1 === null) {
            return;
        }
        (this.method_1336() as { method_343: (arg0: Float32Array<ArrayBufferLike>) => void }).method_343(field_5964);
        const var2 = method_4793(
            (
                var1 as typeof var1 & {
                    method_1328: () => {
                        // 855 obf: bootstrap._hfh
                        method_2375: (arg0: number, arg1: number, arg2: number) => number;
                    };
                }
            ).method_1328(),
            this.method_1151(),
            Math.floor(field_5964[0] / MapConstants.field_1418),
            Math.floor(field_5964[2] / MapConstants.field_1418),
            this.tileUnit
        );
        if (var2 === null) {
            return;
        } else {
            this.method_1813(var2);
            this.field_3285 = false;
        }
    }

    // 855 obf: bootstrap.bum._wpk
    method_3033(this: PathingEntity, arg0: CoordFine, arg1: boolean): undefined {
        if (!arg1) {
            const var1 = field_5964;
            const var2 = field_5965;
            this.node!.method_343(var1);
            (
                vec3.method_325 as ((arg0: Float32Array<ArrayBufferLike>, arg1: typeof var1, arg2: typeof var2) => number[]) &
                    typeof vec3.method_325
            )(arg0.field_1638, var1, var2);
            if (arg0.level === this.method_1151() && Math.abs(var2[0]) < MapConstants.field_1418 * 4 && Math.abs(var2[2]) < MapConstants.field_1418 * 4) {
                this.method_3000(arg0, MoveSpeed.field_1360);
                return;
            }
        }
        this.field_3268 = 0;
        this.getSharedVertex8 = 0;
        this.getSharedVertex9 = 0;
        this.method_3000(arg0, MoveSpeed.field_2496);
        this.method_1811(arg0.level);
        (this.method_1336() as { method_2194: (arg0: Float32Array<ArrayBufferLike>) => void }).method_2194(arg0.field_1638);
        (this.method_1336() as { method_2195: (arg0: number) => void }).method_2195(this.method_1841(0, 0, true) + field_5960);
    }

    // 855 obf: bootstrap.bum._wpm
    method_3034(this: PathingEntity, arg0: number): void {
        quat4.method_781(field_5961, arg0, field_5966);
        (this.method_1336() as { method_2197: (arg0: Float32Array<ArrayBuffer>) => void }).method_2197(field_5966);
    }

    // 855 obf: bootstrap.bum._wpo
    method_3035(this: PathingEntity): void {
        const var1 = this.method_1336();
        (var1 as { method_858: (arg0: Float32Array<ArrayBuffer>) => void }).method_858(field_5966);
        this.method_2413(field_5962, true);
        field_5964[0] = field_5962.x;
        field_5964[1] = field_5962.level;
        field_5964[2] = field_5962.field_1636;
        this.method_229(field_5965);
        const var2 = this.field_3268 > 0 && this.getSharedVertex9 === 0;
        (var1 as { method_2197: (arg0: unknown) => void }).method_2197(
            this.field_3283.method_2956(field_5964, field_5965, field_5966, var2)
        );
    }

    // 855 obf: bootstrap.bum._fwv
    method_1845(this: PathingEntity): number {
        return this.method_3036();
    }

    // 855 obf: bootstrap.bum._wpq
    method_3036(this: PathingEntity): number {
        let var1 = 0;
        if (this.getSharedVertex5 !== null) {
            var1 = this.getSharedVertex5.method_1845();
        }
        const var2 = this.field_2138.method_1761();
        if (var2 !== null && var2 !== undefined) {
            const var3 = var2.method_976();
            var1 += (var3 as { getHeight: () => number }).getHeight();
        }
        return var1;
    }

    // 855 obf: bootstrap.bum._voh
    method_3037(): boolean {
        return true;
    }

    // 855 obf: bootstrap.bum._wps
    method_3038(this: PathingEntity, arg0: number[], arg1: number, arg2: unknown): void {
        this.method_3040(arg0, arg1, true, arg2);
    }

    // 855 obf: bootstrap.bum._wpu
    method_3039(this: PathingEntity, arg0: number[], arg1: number, arg2: unknown): void {
        this.method_3040(arg0, arg1, false, arg2);
    }

    // 855 obf: bootstrap.bum._wpv
    method_3040(this: PathingEntity, arg0: number[], arg1: number, arg2: boolean, arg3: unknown): undefined {
        if (this.getSharedVertex6 !== null) {
            let var1 = true;
            for (let var2 = 0; var2 < MoveSpeed.field_2500; var2++) {
                if (this.getSharedVertex6[var2] !== arg0[var2]) {
                    var1 = false;
                    break;
                }
            }
            if (var1) {
                const var3 = this.field_2138.method_1753();
                if (var3 !== null && var3.method_233()) {
                    const var4 = (var3 as typeof var3 & { method_1707: () => { method_3052: () => number } }).method_1707().method_3052();
                    if (var4 === AnimationConstants.field_680) {
                        (var3 as typeof var3 & { method_380: (arg0: number, arg1: number) => void }).method_380(
                            this.field_3189.field_1322.method_2287(),
                            arg1
                        );
                    }
                    if (var4 === AnimationConstants.field_681) {
                        (var3 as typeof var3 & { method_1575: () => void }).method_1575();
                    }
                }
                return;
            }
        }
        let var5 = true;
        let var6 = this.getSharedVertex6 === null;
        let var7: {
            // 855 obf: bootstrap._dos
            method_235: () => number;
        } | null = null;
        let var8: {
            // 855 obf: bootstrap._dos
            method_235: () => number;
        } | null = null;
        for (let var9 = 0; var9 < MoveSpeed.field_2500; var9++) {
            if (arg0[var9] !== -1) {
                var5 = false;
            }
            if (var6) {
                continue;
            }
            var7 = (
                this.getSharedVertex6 !== null && this.getSharedVertex6[var9] !== -1
                    ? this.field_3189.field_1634.method_1317(Js5ConfigGroup_.field_342.field_330, this.getSharedVertex6[var9])
                    : null
            ) as {
                // 855 obf: bootstrap._dos
                method_235: () => number;
            } | null;
            var8 = (arg0[var9] !== -1 ? this.field_3189.field_1634.method_1317(Js5ConfigGroup_.field_342.field_330, arg0[var9]) : null) as {
                // 855 obf: bootstrap._dos
                method_235: () => number;
            } | null;
            if (var7 === null || var8 === null || var7.method_235() <= var8.method_235()) {
                var6 = true;
            }
        }
        if (var5 || var6) {
            this.field_2138.method_1776(arg1);
            if (arg2) {
                this.getSharedVertex8 = this.field_3268;
            }
            (this.field_2138.method_1762 as ((arg0: null) => boolean) & typeof this.field_2138.method_1762)(null);
            if (var5) {
                this.getSharedVertex6 = null;
                this.getSharedVertex7 = undefined;
            } else {
                if (this.getSharedVertex6 === null) {
                    this.getSharedVertex6 = new Int32Array(MoveSpeed.field_2500);
                }
                for (let var10 = 0; var10 < MoveSpeed.field_2500; var10++) {
                    this.getSharedVertex6[var10] = arg0[var10];
                }
                this.getSharedVertex7 = arg3;
            }
        }
    }

    // 855 obf: bootstrap.bum._mex
    method_1775(this: PathingEntity): void {
        if (this.field_2138.method_1775()) {
            this.getSharedVertex6 = null;
        }
        for (let var1 = 0; var1 < this.field_3284.length; var1++) {
            if (this.field_3284[var1] !== undefined && this.field_3284[var1]!.method_1719()) {
                this.field_3284[var1]!.method_93();
                this.field_3284[var1] = undefined;
            }
        }
    }

    // 855 obf: bootstrap.bum._wpw
    method_3041(this: PathingEntity, arg0: number | undefined): void {
        if (this.field_3288 !== this.field_3287) {
            this.method_3042();
        }
        if (arg0 === -1) {
            arg0 = undefined;
        }
        this.field_3288 = arg0;
    }

    // 855 obf: bootstrap.bum._wqa
    method_3042(this: PathingEntity): void {
        if (this.field_3287 !== undefined) {
            (this.field_3189.interfaceManager.method_1246() as { method_3053: (arg0: number) => void }).method_3053(this.field_3287);
            this.field_3286 = null;
            this.field_3287 = undefined;
        }
    }

    // 855 obf: bootstrap.bum._wqd
    method_3043(this: PathingEntity): boolean {
        if (this.field_3288 === undefined) {
            return false;
        }
        if (this.field_3287 === this.field_3288) {
            return true;
        }
        this.field_3286 = this.field_3258.method_1305(this.field_3288, true, this.field_3189.interfaceManager.method_2776);
        if (this.field_3286 === null) {
            return false;
        }
        this.field_3287 = this.field_3288;
        this.field_3189.field_1584.method_3047(this.field_3287);
        return true;
    }

    // 855 obf: bootstrap.bum._wqf
    method_3044(this: PathingEntity): unknown {
        return this.field_3286;
    }

    // 855 obf: bootstrap.bum._wqg
    method_3045(this: PathingEntity): number | undefined {
        return this.field_3287;
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(PathingEntity.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}

// 855 obf: bootstrap.bum.c
const method_4793 = (
    arg0: {
        // 855 obf: bootstrap._hfh
        method_2375: (arg0: number, arg1: number, arg2: number) => number;
    },
    arg1: number,
    arg2: number,
    arg3: number,
    arg4: number
) => {
    for (let var1 = arg1 - 1; var1 >= 0; var1--) {
        for (let var2 = arg2; var2 < arg2 + arg4; var2++) {
            for (let var3 = arg3; var3 < arg3 + arg4; var3++) {
                const var4 = arg0.method_2375(var1, var2, var3);
                if ((var4 & LinkMapConstants.field_1593) !== 0) {
                    return var1;
                } else if (var4 === -1) {
                    return null;
                }
            }
        }
    }
    return undefined;
};
