import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';
import type { AnimationWrapper } from '../../../game/runetek5/animation/AnimationWrapper';
import type { EntityChatLine } from '../../../game/runetek5/scene/entities/EntityChatLine';
import type { DrawableQueueManager } from '../../../graphics/runetek7/renderer/DrawableQueueManager';
import type { ObjType } from '../../../game/runetek5/config/objtype/ObjType';

import { Packet } from '../../../bytepacking/Packet';
import { MapConstants } from '../../../constants/MapConstants';
import { ArrayQueue } from '../../../datastructure/ArrayQueue';
import { AnimatedModel } from '../../../game/runetek5/animation/AnimatedModel';
import { SoundShape } from '../../../game/runetek5/audio/SoundShape';
import { SoundSystem } from '../../../game/runetek5/audio/SoundSystem';
import { SoundType } from '../../../game/runetek5/audio/SoundType';
import { SubBussType } from '../../../game/runetek5/audio/SubBussType';
import { Js5ConfigGroup_ } from '../../../game/runetek5/config/Js5ConfigGroup';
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
import { class_116 } from '../../../unidentified/class_116';
import { class_1 } from '../../../unidentified/class_1';
import { class_86 } from '../../../unidentified/class_86';

// 780 obf: bootstrap.ux
export interface PathingEntity extends Entity {
    // 780 obf: bootstrap.ux._uwc
    field_3096: number;

    // 780 obf: bootstrap.ux._uwd
    method_2989(): unknown;

    // 780 obf: bootstrap.ux._iff
    method_1524(): number;

    // 780 obf: bootstrap.ux._hdh
    method_1687(): undefined;

    // 780 obf: bootstrap.ux._nos
    method_2064(): null;

    // 780 obf: bootstrap.ux._jxo
    method_2038(): null;

    // 780 obf: bootstrap.ux._nou
    method_2065(): null;

    // 780 obf: bootstrap.ux._jxr
    method_2040(): null;

    // 780 obf: bootstrap.ux._pcw
    method_2066(arg0?: unknown): void;

    // 780 obf: bootstrap.ux._pcx
    method_2067(): void;

    // 780 obf: bootstrap.ux._npa
    method_2990(arg0?: unknown, arg1?: unknown): undefined;

    // 780 obf: bootstrap.ux._ift
    getDisplayName(): unknown;

    // 780 obf: bootstrap.ux._ifu
    method_2991(arg0: unknown): void;

    // 780 obf: bootstrap.ux._uwf
    method_2485(): unknown;

    // 780 obf: bootstrap.ux._uwg
    method_2992(arg0: unknown): void;

    // 780 obf: bootstrap.ux._uwh
    method_2993(arg0: string): void;

    // 780 obf: bootstrap.ux._uwi
    method_2994(arg0: unknown): void;

    // 780 obf: bootstrap.ux._uwk
    method_2995(arg0: unknown): string | undefined;

    // 780 obf: bootstrap.ux._uwm
    method_2996(): unknown;

    // 780 obf: bootstrap.ux._uwo
    method_2997(): number;

    // 780 obf: bootstrap.ux._uwp
    method_2998(arg0: number): void;

    // 780 obf: bootstrap.ux._tbc
    method_2179(): number;

    // 780 obf: bootstrap.ux._tyw
    method_2999(): boolean;

    // 780 obf: bootstrap.ux._tyv
    method_3000(): boolean;

    // 780 obf: bootstrap.ux._uwq
    method_3001(arg0: Packet, arg1: number): undefined;

    // 780 obf: bootstrap.ux._uws
    method_3002(arg0: number): { field_955: CoordFine; field_3311: number };

    // 780 obf: bootstrap.ux._uwu
    method_3003(arg0: CoordFine, arg1?: number): void;

    // 780 obf: bootstrap.ux._uww
    method_3004(): void;

    // 780 obf: bootstrap.ux._cay
    method_1832(arg0: number): void;

    // 780 obf: bootstrap.ux._uwx
    method_3005(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number): void;

    // 780 obf: bootstrap.ux._ig
    method_1445(
        arg0: unknown,
        arg1: unknown,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: unknown,
        arg6: unknown,
        arg7: unknown,
        arg8: number
    ): undefined;

    // 780 obf: bootstrap.ux._uxa
    method_3006(): HitmarksAndHeadbars;

    // 780 obf: bootstrap.ux._uxb
    method_3007(): AnimatedModel;

    // 780 obf: bootstrap.ux._uxc
    method_3008(): unknown;

    // 780 obf: bootstrap.ux._uxe
    method_3009(arg0: EntityChatLine | undefined): void;

    // 780 obf: bootstrap.ux._uxg
    method_2634(): number;

    // 780 obf: bootstrap.ux._uxi
    method_2635(arg0: number): void;

    // 780 obf: bootstrap.ux._npq
    method_3010(): number;

    // 780 obf: bootstrap.ux._uxk
    method_3011(): boolean;

    // 780 obf: bootstrap.ux._uxl
    method_2636(arg0: boolean): void;

    // 780 obf: bootstrap.ux._nnv
    method_3012(): null;

    // 780 obf: bootstrap.ux._uxm
    method_3013(arg0: number): void;

    // 780 obf: bootstrap.ux._uxn
    method_3014(): number;

    // 780 obf: bootstrap.ux._uxo
    method_3015(): unknown;

    // 780 obf: bootstrap.ux._cbc
    method_1834(arg0: unknown): void;

    // 780 obf: bootstrap.ux._cbd
    method_1835(arg0: unknown): void;

    // 780 obf: bootstrap.ux._cbf
    method_1836(arg0: unknown, arg1: unknown): void;

    // 780 obf: bootstrap.ux._cbh
    method_1838(arg0: unknown): void;

    // 780 obf: bootstrap.ux._cbg
    method_1837(arg0: number | undefined): void;

    // 780 obf: bootstrap.ux._ccb
    method_1827(): unknown;

    // 780 obf: bootstrap.ux._uxq
    method_3016(arg0: number):
        | {
              method_1470: (arg0: unknown, arg1: number) => void;
              method_1139: () => unknown;
              method_607: () => void;
              method_1476: (arg0: number) => unknown;
              method_1477: () => boolean;
          }
        | undefined;

    // 780 obf: bootstrap.ux._uxs
    method_3017(
        arg0: {
            // 780 obf: bootstrap._hw
            method_1470: (arg0: unknown, arg1: number) => void;

            // 780 obf: bootstrap._hu
            method_1139: () => unknown;

            // 780 obf: bootstrap._iq
            method_607: () => void;

            // 780 obf: bootstrap._ja
            method_1476: (arg0: number) => unknown;

            // 780 obf: bootstrap._iv
            method_1477: () => boolean;
        },
        arg1: number
    ): void;

    // 780 obf: bootstrap.ux._uxt
    method_3018(): void;

    // 780 obf: bootstrap.ux._uxu
    method_3019(arg0: unknown): void;

    // 780 obf: bootstrap.ux._uxv
    method_3020(): void;

    // 780 obf: bootstrap.ux._hw
    method_1470(): boolean;

    // 780 obf: bootstrap.ux._iq
    method_607(): void;

    // 780 obf: bootstrap.ux._uxw
    method_3021(): void;

    // 780 obf: bootstrap.ux._uxy
    method_3022(arg0: number): boolean;

    // 780 obf: bootstrap.ux._uxz
    method_3023(arg0: unknown, arg1: Float32Array, arg2: unknown, arg3: unknown, arg4: number): undefined;

    // 780 obf: bootstrap.ux._io
    method_1414(): void | undefined;

    // 780 obf: bootstrap.ux._ih
    method_707(arg0: DrawableQueueManager, arg1: unknown, arg2: Float32Array, arg3: unknown, arg4?: number): void;

    // 780 obf: bootstrap.ux._ij
    mainDraw(arg0: unknown, arg1: Float32Array, arg2: unknown, arg3?: number): void;

    // 780 obf: bootstrap.ux._uya
    method_3024(arg0: number): void;

    // 780 obf: bootstrap.ux._uyc
    method_2660(arg0: CoordGrid, arg1: boolean): void;

    // 780 obf: bootstrap.ux._uye
    method_3025(arg0: CoordGrid): void;

    // 780 obf: bootstrap.ux._eyn
    method_2308(arg0: CoordFine): void;

    // 780 obf: bootstrap.ux._uyg
    method_3026(arg0: CoordFine): void;

    // 780 obf: bootstrap.ux._uyi
    method_3027(): number;

    // 780 obf: bootstrap.ux._uyj
    method_3028(arg0: number[]): void;

    // 780 obf: bootstrap.ux._uyk
    method_1346(): boolean;

    // 780 obf: bootstrap.ux._uym
    method_3029(): undefined;

    // 780 obf: bootstrap.ux._uyo
    method_3030(arg0: number, arg1: number, arg2: number, arg3: number): void;

    // 780 obf: bootstrap.ux._uyp
    method_3031(arg0: number[], arg1: number, arg2: number, arg3: number, arg4: boolean): void;

    // 780 obf: bootstrap.ux._uyr
    method_3032(arg0: number, arg1: number | undefined): undefined;

    // 780 obf: bootstrap.ux._uyt
    method_3033(arg0: number): undefined;

    // 780 obf: bootstrap.ux._uyv
    method_3034(): undefined;

    // 780 obf: bootstrap.ux._uyx
    method_3035(arg0: CoordFine, arg1: boolean): undefined;

    // 780 obf: bootstrap.ux._uyz
    method_3036(arg0: number): void;

    // 780 obf: bootstrap.ux._uza
    method_3037(): void;

    // 780 obf: bootstrap.ux._fsx
    method_1429(): number;

    // 780 obf: bootstrap.ux._uzc
    method_3038(): number;

    // 780 obf: bootstrap.ux._tzw
    method_3039(): boolean;

    // 780 obf: bootstrap.ux._uzd
    method_3040(arg0: number[], arg1: unknown, arg2: unknown): void;

    // 780 obf: bootstrap.ux._uze
    method_3041(arg0: number[], arg1: unknown, arg2: unknown): void;

    // 780 obf: bootstrap.ux._uzf
    method_3042(arg0: number[], arg1: unknown, arg2: boolean, arg3: unknown): undefined;

    // 780 obf: bootstrap.ux._lqd
    method_2960(): void;

    // 780 obf: bootstrap.ux._uzg
    method_3043(arg0: number | undefined): void;

    // 780 obf: bootstrap.ux._uzj
    method_3044(): void;

    // 780 obf: bootstrap.ux._uzn
    method_2683(): boolean;

    // 780 obf: bootstrap.ux._uzo
    method_2684(): unknown;

    // 780 obf: bootstrap.ux._uzq
    method_3045(): number | undefined;
    // 780 obf: bootstrap.ux._hd
    field_1457: {
        field_3094: { method_2701: () => unknown; method_2752: unknown };
        field_1427: {
            method_1446(arg0: typeof Js5ConfigGroup_.field_337.field_327, arg1: number): ObjType | null;
            method_1446(arg0: number, arg1: number): unknown;
        };
        field_1458: unknown;
        field_1459: { method_1480: () => number; getGraphicsDefaults: () => { method_3046: () => unknown } };
        method_1523: () => { method_1481: () => unknown };
        field_266: unknown;
        sceneManager: { method_1518: () => { method_1548: () => { method_1092: unknown } } };
        field_1689: { method_2647: (arg0: unknown) => void };
        field_3124: { method_2778: (arg0: number | undefined) => void };
    };
    // 780 obf: bootstrap.ux._uui
    field_3312: { method_2668: (arg0: number | undefined, arg1: boolean, arg2: unknown) => unknown };
    // 780 obf: bootstrap.ux.slotID
    slotID: number;
    // 780 obf: bootstrap.ux._bee
    field_3144: unknown;
    // 780 obf: bootstrap.ux._uuk
    field_3313: unknown;
    // 780 obf: bootstrap.ux._uul
    field_3314: string | undefined;
    // 780 obf: bootstrap.ux._uun
    field_3315: unknown;
    // 780 obf: bootstrap.ux._uup
    field_3316: unknown;
    // 780 obf: bootstrap.ux._kgp
    field_1338: number;
    // 780 obf: bootstrap.ux._bnk
    tileUnit: number;
    // 780 obf: bootstrap.ux._uuq
    field_3317: ArrayQueue;
    // 780 obf: bootstrap.ux._uur
    field_3318: number;
    // 780 obf: bootstrap.ux._fct
    field_3319: number;
    // 780 obf: bootstrap.ux._uus
    field_3320: { field_955: CoordFine; field_3311: number }[];
    // 780 obf: bootstrap.ux._szd
    field_2800: number;
    // 780 obf: bootstrap.ux._uut
    field_3321: number[];
    // 780 obf: bootstrap.ux._uuu
    field_3322: number;
    // 780 obf: bootstrap.ux._uuw
    field_3323: number[];
    // 780 obf: bootstrap.ux._uuy
    field_3324: number;
    // 780 obf: bootstrap.ux._uuz
    field_3325: number;
    // 780 obf: bootstrap.ux._bql
    field_1110: Float32Array;
    // 780 obf: bootstrap.ux._fnp
    field_3326: Float32Array | number[] | undefined;
    // 780 obf: bootstrap.ux._fnq
    field_3327: Float32Array;
    // 780 obf: bootstrap.ux._uvb
    field_3328: boolean;
    // 780 obf: bootstrap.ux._uvd
    field_3329: Float32Array;
    // 780 obf: bootstrap.ux._uvf
    field_3330: HitmarksAndHeadbars;
    // 780 obf: bootstrap.ux._uvh
    field_3331: { method_2968: () => unknown } | undefined;
    // 780 obf: bootstrap.ux._uvi
    field_3332: number;
    // 780 obf: bootstrap.ux._uvj
    field_3333: boolean;
    // 780 obf: bootstrap.ux._uvl
    field_3334: boolean;
    // 780 obf: bootstrap.ux._fog
    lightSources: PointLightList;
    // 780 obf: bootstrap.ux._uvm
    field_3335: number;
    // 780 obf: bootstrap.ux._uvo
    field_3336: {
        method_2223: () => number;
        method_2219: () => number;
        method_2220: () => number;
        method_2221: () => number;
        method_2222: () => number;
        method_2199: () => number;
        method_2200: () => number;
        method_2201: unknown;
        method_2202: unknown;
        method_2203: unknown;
        method_2204: unknown;
        method_2207: () => number;
        method_2208: unknown;
        method_2209: unknown;
        method_2210: unknown;
        method_2213: () => number;
        method_2214: unknown;
        method_2215: unknown;
        method_2216: unknown;
        method_2205: unknown;
        method_2206: unknown;
        method_2211: unknown;
        method_2212: unknown;
        method_2217: unknown;
        method_2218: unknown;
        method_1429: () => number;
    } | null;
    // 780 obf: bootstrap.ux._uvp
    field_3337: Int32Array | null;
    // 780 obf: bootstrap.ux._uvr
    field_3338: unknown;
    // 780 obf: bootstrap.ux._uvt
    getSharedVertex8: number;
    // 780 obf: bootstrap.ux._uvv
    field_3339: number;
    // 780 obf: bootstrap.ux._fob
    field_3340: AnimatedModel;
    // 780 obf: bootstrap.ux._foc
    field_1113: unknown;
    // 780 obf: bootstrap.ux._prw
    field_3341: FacingController;
    // 780 obf: bootstrap.ux._uvx
    field_3342: (
        | {
              method_1470: (arg0: unknown, arg1: number) => void;
              method_1139: () => unknown;
              method_607: () => void;
              method_1476: (arg0: number) => unknown;
              method_1477: () => boolean;
          }
        | undefined
    )[];
    // 780 obf: bootstrap.ux._uvy
    field_3343: boolean;
    // 780 obf: bootstrap.ux._uwa
    field_3344: unknown;
    // 780 obf: bootstrap.ux._uzl
    field_3345: number | undefined;
    // 780 obf: bootstrap.ux._uzi
    field_3346: number | undefined;
    // 780 obf: bootstrap.ux._fnw
    field_3347: boolean;
}

// 780 obf: bootstrap.ux

// Candidate method: _iq = destroy

// 780 obf: bootstrap.ux.i
const field_5804 = -1;
// 780 obf: bootstrap.ux.a
const field_5805 = new Float32Array([0, 1, 0]);
// 780 obf: bootstrap.ux.b
const field_5806 = new CoordGrid();
// 780 obf: bootstrap.ux.g
const field_5807 = CoordFine();
// 780 obf: bootstrap.ux.e
const field_5808 = vec3.create();
// 780 obf: bootstrap.ux.f
const field_5809 = vec3.create();
// 780 obf: bootstrap.ux.c
const field_5810 = quat4.create();

// 780 obf: bootstrap.ux.<init>
// 780 obf: bootstrap.ux
export const PathingEntity = function PathingEntityInitializer(
    this: PathingEntity,
    arg0: {
        // 780 obf: bootstrap.node
        node: unknown;
        // 780 obf: bootstrap.parent
        parent: unknown;
        // 780 obf: bootstrap._csx
        world: unknown;
        // 780 obf: bootstrap._fpm
        field_855: number;
        // 780 obf: bootstrap.level
        level: number;
        // 780 obf: bootstrap._hd
        field_1457: unknown;
        // 780 obf: bootstrap.slotID
        slotID: number;
    }
): void {
    this.field_1457;
    this.field_3312;
    this.slotID = -1;
    if (arg0.node !== undefined && arg0.parent !== undefined && arg0.world !== undefined && arg0.field_855 !== undefined && arg0.level !== undefined && arg0.field_1457 !== undefined && arg0.slotID !== undefined) {
        BrowserRuntime.method_16(this, Entity, arg0.node, arg0.parent, arg0.world, arg0.field_855, arg0.level);
        this.field_1457 = arg0.field_1457 as {
            field_3094: { method_2701: () => unknown; method_2752: unknown };
            field_1427: {
                method_1446(arg0: typeof Js5ConfigGroup_.field_337.field_327, arg1: number): ObjType | null;
                method_1446(arg0: number, arg1: number): unknown;
            };
            field_1458: unknown;
            field_1459: { method_1480: () => number; getGraphicsDefaults: () => { method_3046: () => unknown } };
            method_1523: () => { method_1481: () => unknown };
            field_266: unknown;
            sceneManager: { method_1518: () => { method_1548: () => { method_1092: unknown } } };
            field_1689: { method_2647: (arg0: unknown) => void };
            field_3124: { method_2778: (arg0: number | undefined) => void };
        };
        this.field_3312 = this.field_1457.field_3094.method_2701() as {
            method_2668: (arg0: number | undefined, arg1: boolean, arg2: unknown) => unknown;
        };
        this.slotID = arg0.slotID;
    } else {
        throw new Error('1467 ');
    }
    this.field_3144 = undefined;
    this.field_3313 = undefined;
    this.field_3314 = undefined;
    this.field_3315 = undefined;
    this.field_3316 = (class_86 as ((arg0: { entity: PathingEntity }) => class_86) & typeof class_86)({
        entity: this
    });
    this.field_1338 = 0;
    this.tileUnit = 1;
    this.field_3317 = new ArrayQueue(false);
    this.field_3318 = 10;
    this.field_3319 = 0;
    this.field_3320 = new Array<{ field_955: CoordFine; field_3311: number }>();
    this.field_2800;
    this.field_3321 = [0, 0, 0];
    this.field_3322 = -1;
    this.field_3323 = [0, 0, 0];
    this.field_3324 = -1;
    this.field_3325 = 0;
    this.field_1110 = mat3_.create();
    this.field_3326 = undefined;
    this.field_3327 = mat4.create();
    this.field_3328 = false;
    this.field_3329 = mat4.create();
    this.field_3330 = new (HitmarksAndHeadbars as (new (arg0: unknown) => HitmarksAndHeadbars) & typeof HitmarksAndHeadbars)(
        this.field_1457
    );
    this.field_3331 = undefined;
    this.field_3332 = field_5804;
    this.field_3333 = false;
    this.field_3334 = true;
    this.lightSources = new PointLightList(undefined, PointLightConstants.field_545);
    this.field_3335 = -1;
    this.field_3336 = null;
    this.field_3337 = null;
    this.field_3338 = undefined;
    this.getSharedVertex8 = 0;
    this.field_3339 = 0;
    this.field_3340 = new (
        AnimatedModel as (new (
            arg0: { method_1446: (arg0: number, arg1: number) => unknown },
            arg1: unknown,
            arg2: undefined,
            arg3: undefined,
            arg4: (
                arg0: unknown,
                arg1: unknown,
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
    )(this.field_1457.field_1427, this.field_1457.field_1458, undefined, undefined, this.method_1445, this, undefined);
    this.field_1113 = null;
    this.field_3341 = (FacingController as ((arg0: unknown) => FacingController) & typeof FacingController)(this.field_1457);
    this.field_3342 = new Array<
        | {
              method_1470: (arg0: unknown, arg1: number) => void;
              method_1139: () => unknown;
              method_607: () => void;
              method_1476: (arg0: number) => unknown;
              method_1477: () => boolean;
          }
        | undefined
    >(class_1.field_2732);
    this.method_1832(class_116.field_1416 * class_116.field_1417);
    this.method_1409(new Capsule({ empty: true }));
    this.method_3003(CoordFine(0, 0, 0, 0));
    this.field_3343 = true;
    this.field_3344 = null;
    this.field_3345;
    this.field_3346;
    this.field_3347 = false;
} as {
    // 780 obf: bootstrap.ux.<init>
    new (arg0: {
        // 780 obf: bootstrap.node
        node: unknown;
        // 780 obf: bootstrap.parent
        parent: unknown;
        // 780 obf: bootstrap._csx
        world: unknown;
        // 780 obf: bootstrap._fpm
        field_855: number;
        // 780 obf: bootstrap.level
        level: number;
        // 780 obf: bootstrap._hd
        field_1457: unknown;
        // 780 obf: bootstrap.slotID
        slotID: number;
    }): PathingEntity;

    // 780 obf: bootstrap.ux.<init>
    (
        this: PathingEntity,
        arg0: {
            // 780 obf: bootstrap.node
            node: unknown;
            // 780 obf: bootstrap.parent
            parent: unknown;
            // 780 obf: bootstrap._csx
            world: unknown;
            // 780 obf: bootstrap._fpm
            field_855: number;
            // 780 obf: bootstrap.level
            level: number;
            // 780 obf: bootstrap._hd
            field_1457: unknown;
            // 780 obf: bootstrap.slotID
            slotID: number;
        }
    ): void;
    // 780 obf: bootstrap.ux.prototype
    prototype: Pick<
        PathingEntity,
        | 'field_3096'
        | 'method_2989'
        | 'method_1524'
        | 'method_1687'
        | 'method_2064'
        | 'method_2038'
        | 'method_2065'
        | 'method_2040'
        | 'method_2066'
        | 'method_2067'
        | 'method_2990'
        | 'getDisplayName'
        | 'method_2991'
        | 'method_2485'
        | 'method_2992'
        | 'method_2993'
        | 'method_2994'
        | 'method_2995'
        | 'method_2996'
        | 'method_2997'
        | 'method_2998'
        | 'method_2179'
        | 'method_2999'
        | 'method_3000'
        | 'method_3001'
        | 'method_3002'
        | 'method_3003'
        | 'method_3004'
        | 'method_1832'
        | 'method_3005'
        | 'method_1445'
        | 'method_3006'
        | 'method_3007'
        | 'method_3008'
        | 'method_3009'
        | 'method_2634'
        | 'method_2635'
        | 'method_3010'
        | 'method_3011'
        | 'method_2636'
        | 'method_3012'
        | 'method_3013'
        | 'method_3014'
        | 'method_3015'
        | 'method_1834'
        | 'method_1835'
        | 'method_1836'
        | 'method_1838'
        | 'method_1837'
        | 'method_1827'
        | 'method_3016'
        | 'method_3017'
        | 'method_3018'
        | 'method_3019'
        | 'method_3020'
        | 'method_1470'
        | 'method_607'
        | 'method_3021'
        | 'method_3022'
        | 'method_3023'
        | 'method_1414'
        | 'method_707'
        | 'mainDraw'
        | 'method_3024'
        | 'method_2660'
        | 'method_3025'
        | 'method_2308'
        | 'method_3026'
        | 'method_3027'
        | 'method_3028'
        | 'method_1346'
        | 'method_3029'
        | 'method_3030'
        | 'method_3031'
        | 'method_3032'
        | 'method_3033'
        | 'method_3034'
        | 'method_3035'
        | 'method_3036'
        | 'method_3037'
        | 'method_1429'
        | 'method_3038'
        | 'method_3039'
        | 'method_3040'
        | 'method_3041'
        | 'method_3042'
        | 'method_2960'
        | 'method_3043'
        | 'method_3044'
        | 'method_2683'
        | 'method_2684'
        | 'method_3045'
    >;
};
BrowserRuntime.method_15(Entity, PathingEntity);

// 780 obf: bootstrap.ux._uwc
if (!Reflect.set(PathingEntity.prototype, 'field_3096', field_5804)) {
    throw new TypeError('Cannot write property field_3096');
}
// 780 obf: bootstrap.ux
class PathingEntityMethods {
    // 780 obf: bootstrap.ux._uwd
    method_2989(this: PathingEntity): unknown {
        return this.field_1457;
    }

    // 780 obf: bootstrap.ux._iff
    method_1524(this: PathingEntity): number {
        return this.slotID;
    }

    // 780 obf: bootstrap.ux._hdh
    method_1687(): undefined {
        return undefined;
    }

    // 780 obf: bootstrap.ux._nos
    method_2064(): null {
        return null;
    }

    // 780 obf: bootstrap.ux._jxo
    method_2038(): null {
        return null;
    }

    // 780 obf: bootstrap.ux._nou
    method_2065(): null {
        return null;
    }

    // 780 obf: bootstrap.ux._jxr
    method_2040(): null {
        return null;
    }

    // 780 obf: bootstrap.ux._pcw
    method_2066(arg0?: unknown): void {}

    // 780 obf: bootstrap.ux._pcx
    method_2067(): void {}

    // 780 obf: bootstrap.ux._npa
    method_2990(arg0?: unknown, arg1?: unknown): undefined {
        return undefined;
    }

    // 780 obf: bootstrap.ux._ift
    getDisplayName(this: PathingEntity): unknown {
        return this.field_3144;
    }

    // 780 obf: bootstrap.ux._ifu
    method_2991(this: PathingEntity, arg0: string): void {
        this.field_3144 = arg0;
    }

    // 780 obf: bootstrap.ux._uwf
    method_2485(this: PathingEntity): unknown {
        return this.field_3313;
    }

    // 780 obf: bootstrap.ux._uwg
    method_2992(this: PathingEntity, arg0: unknown): void {
        this.field_3313 = arg0;
    }

    // 780 obf: bootstrap.ux._uwh
    method_2993(this: PathingEntity, arg0: string): void {
        this.field_3314 = arg0;
    }

    // 780 obf: bootstrap.ux._uwi
    method_2994(this: PathingEntity, arg0: unknown): void {
        this.field_3315 = arg0;
    }

    // 780 obf: bootstrap.ux._uwk
    method_2995(this: PathingEntity, arg0: boolean): string | undefined {
        let var1 = '';
        if (this.field_3314 !== undefined) {
            var1 = this.field_3314;
        }
        if (arg0) {
            var1 += this.field_3144;
        } else {
            var1 += this.field_3313;
        }
        if (this.field_3315 !== undefined) {
            var1 += this.field_3315;
        }
        return var1;
    }

    // 780 obf: bootstrap.ux._uwm
    method_2996(this: PathingEntity): unknown {
        return this.field_3316;
    }

    // 780 obf: bootstrap.ux._uwo
    method_2997(this: PathingEntity): number {
        return this.field_1338;
    }

    // 780 obf: bootstrap.ux._uwp
    method_2998(this: PathingEntity, arg0: number): void {
        this.field_1338 = arg0;
    }

    // 780 obf: bootstrap.ux._tbc
    method_2179(this: PathingEntity): number {
        return this.tileUnit;
    }

    // 780 obf: bootstrap.ux._tyw
    method_2999(): boolean {
        return false;
    }

    // 780 obf: bootstrap.ux._tyv
    method_3000(): boolean {
        return false;
    }

    // 780 obf: bootstrap.ux._uwq
    method_3001(this: PathingEntity, arg0: Packet, arg1: number): undefined {
        if (arg1 === 0) {
            return;
        }
        const var1 = arg0.getPos();
        let var2 = undefined;
        let var3 = 0;
        if (this.field_3317.method_515() === 0) {
            var2 = this.method_2990(arg0, undefined);
            var3 = arg0.getPos() - var1;
        }
        if (var2 !== undefined || this.field_3317.method_515() !== 0) {
            const var4 = new Packet(undefined, arg0.getData().slice(var1, var1 + arg1)) as Packet & {
                state: undefined;
            };
            var4.state = var2;
            var4.setPos(var3);
            this.field_3317.method_2592(var4);
            arg0.setPos(var1 + arg1);
        }
    }

    // 780 obf: bootstrap.ux._uws
    method_3002(this: PathingEntity, arg0: number): { field_955: CoordFine; field_3311: number } {
        return this.field_3320[arg0];
    }

    // 780 obf: bootstrap.ux._uwu
    method_3003(this: PathingEntity, arg0: CoordFine, arg1?: number): void {
        if (this.field_3319 < this.field_3318) {
            this.field_3319++;
        } else {
            for (let var1 = 0; var1 < this.field_3319 - 1; var1++) {
                this.field_3320[var1] = this.field_3320[var1 + 1];
            }
        }
        (this.field_3320[this.field_3319 - 1] as
            { field_955: CoordFine; field_3311: number } | { field_955: CoordFine; field_3311: number | undefined }) = {
            field_955: CoordFine(arg0),
            field_3311: arg1
        };
        this.method_2960();
    }

    // 780 obf: bootstrap.ux._uww
    method_3004(this: PathingEntity): void {
        this.field_3320.splice(0, 1);
        this.field_3319--;
        if (this.getSharedVertex8 > 0) {
            this.getSharedVertex8--;
        }
    }

    // 780 obf: bootstrap.ux._cay
    method_1832(this: PathingEntity, arg0: number): void {
        this.field_2800 = arg0;
        this.field_3341.method_1832(arg0);
    }

    // 780 obf: bootstrap.ux._uwx
    method_3005(
        this: PathingEntity,
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: number
    ): void {
        const var1 = this.field_1457.field_1459.method_1480();
        this.field_3321[0] = arg0 * MapConstants.field_937;
        this.field_3321[2] = arg1 * MapConstants.field_937;
        this.field_3323[0] = arg2 * MapConstants.field_937;
        this.field_3323[2] = arg3 * MapConstants.field_937;
        this.field_3322 = arg4 + var1;
        this.field_3324 = arg5 + var1;
        this.field_3325 = arg6;
        let var2: Float32Array;
        if (this.field_3319 === 0) {
            this.method_842(field_5808);
            var2 = field_5808;
        } else {
            var2 = this.field_3320[this.field_3320.length - 1].field_955.field_953;
            this.field_3320.splice(0, this.field_3320.length - 1);
            this.field_3319 = 1;
        }
        this.field_3321[0] += var2[0];
        this.field_3321[2] += var2[2];
        this.field_3323[0] += var2[0];
        this.field_3323[2] += var2[2];
        this.getSharedVertex8 = 0;
    }

    // 780 obf: bootstrap.ux._ig
    method_1445(
        this: PathingEntity,
        arg0: number,
        arg1: unknown,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: unknown,
        arg6: unknown,
        arg7: unknown,
        arg8: number
    ): undefined {
        if (arg4 <= 0) {
            if (this.field_1457 === undefined) {
                return;
            }
            const var1 = this.field_1457.method_1523();
            if (var1.method_1481() !== this) {
                return;
            }
        }
        const var2 = (
            SoundSystem.method_1389 as ((
                arg0: number,
                arg1_2: number,
                arg2: typeof arg1,
                arg3: number,
                arg4: number,
                arg5: PathingEntity,
                arg6: number,
                arg7: { field_1368: number; maxDistance: number },
                arg8: number[],
                arg9: number,
                arg10: number
            ) => { method_1183: () => number } | undefined) &
                typeof SoundSystem.method_1389
        )(
            SoundType.field_1176,
            arg0,
            arg1,
            arg3 != -1 ? (arg2 * arg3) / 100 : arg2,
            SubBussType.field_1272,
            this,
            arg4 > 0 ? SoundShape.field_1369 : SoundShape.field_1373,
            {
                field_1368: 0,
                maxDistance: arg4
            },
            (this.method_1100() as { method_1435: () => number[] }).method_1435(),
            this.method_1394(),
            arg8
        );
        if (var2 !== undefined) {
            (var2 as typeof var2 & { start: () => void }).start();
            (this.method_1434 as ((arg0: unknown) => void) & typeof this.method_1434)(var2);
        }
    }

    // 780 obf: bootstrap.ux._uxa
    method_3006(this: PathingEntity): HitmarksAndHeadbars {
        return this.field_3330;
    }

    // 780 obf: bootstrap.ux._uxb
    method_3007(this: PathingEntity): AnimatedModel {
        return this.field_3340;
    }

    // 780 obf: bootstrap.ux._uxc
    method_3008(this: PathingEntity): unknown {
        if ((this as PathingEntity & { method_3047: unknown }).method_3047 === undefined || !(this as PathingEntity & { method_3047: () => unknown }).method_3047()) {
            return this.field_3331;
        }
    }

    // 780 obf: bootstrap.ux._uxe
    method_3009(this: PathingEntity, arg0: { method_2968: () => unknown } | undefined): void {
        this.field_3331 = arg0;
    }

    // 780 obf: bootstrap.ux._uxg
    method_2634(this: PathingEntity): number {
        return this.field_3332;
    }

    // 780 obf: bootstrap.ux._uxi
    method_2635(this: PathingEntity, arg0: number): void {
        this.field_3332 = arg0;
    }

    // 780 obf: bootstrap.ux._npq
    method_3010(): number {
        return field_5804;
    }

    // 780 obf: bootstrap.ux._uxk
    method_3011(this: PathingEntity): boolean {
        return this.field_3333;
    }

    // 780 obf: bootstrap.ux._uxl
    method_2636(this: PathingEntity, arg0: boolean): void {
        this.field_3333 = arg0;
    }

    // 780 obf: bootstrap.ux._nnv
    method_3012(): null {
        return null;
    }

    // 780 obf: bootstrap.ux._uxm
    method_3013(this: PathingEntity, arg0: number): void {
        this.field_3335 = arg0;
        this.field_3336 = null;
    }

    // 780 obf: bootstrap.ux._uxn
    method_3014(this: PathingEntity): number {
        return this.field_3335;
    }

    // 780 obf: bootstrap.ux._uxo
    method_3015(this: PathingEntity): unknown {
        return this.field_3336;
    }

    // 780 obf: bootstrap.ux._cbc
    method_1834(this: PathingEntity, arg0: number | undefined): void {
        this.field_3341.method_1834(arg0);
    }

    // 780 obf: bootstrap.ux._cbd
    method_1835(this: PathingEntity, arg0: unknown): void {
        this.field_3341.method_1835(arg0);
    }

    // 780 obf: bootstrap.ux._cbf
    method_1836(this: PathingEntity, arg0: number, arg1: number): void {
        this.field_3341.method_1836(arg0, arg1);
    }

    // 780 obf: bootstrap.ux._cbh
    method_1838(this: PathingEntity, arg0: number): void {
        this.field_3341.method_1838(arg0);
    }

    // 780 obf: bootstrap.ux._cbg
    method_1837(this: PathingEntity, arg0: number | undefined): void {
        this.field_3341.method_1837(arg0);
    }

    // 780 obf: bootstrap.ux._ccb
    method_1827(this: PathingEntity): number {
        return this.field_3341.method_1827();
    }

    // 780 obf: bootstrap.ux._uxq
    method_3016(
        this: PathingEntity,
        arg0: number
    ):
        | {
              method_1470: (arg0: unknown, arg1: number) => void;
              method_1139: () => unknown;
              method_607: () => void;
              method_1476: (arg0: number) => unknown;
              method_1477: () => boolean;
          }
        | undefined {
        return this.field_3342[arg0];
    }

    // 780 obf: bootstrap.ux._uxs
    method_3017(
        this: PathingEntity,
        arg0: {
            // 780 obf: bootstrap._hw
            method_1470: (arg0: unknown, arg1: number) => void;

            // 780 obf: bootstrap._hu
            method_1139: () => unknown;

            // 780 obf: bootstrap._iq
            method_607: () => void;

            // 780 obf: bootstrap._ja
            method_1476: (arg0: number) => unknown;

            // 780 obf: bootstrap._iv
            method_1477: () => boolean;
        },
        arg1: number
    ): void {
        if (arg1 < 0 || arg1 >= class_1.field_2732) {
            throw new Error('1468 ' + arg1);
        }
        this.field_3342[arg1] = arg0;
    }

    // 780 obf: bootstrap.ux._uxt
    method_3018(this: PathingEntity): void {
        this.field_3336 = null;
        this.field_3337 = null;
        this.field_3338 = undefined;
        this.field_3340.method_2951();
    }

    // 780 obf: bootstrap.ux._uxu
    method_3019(this: PathingEntity, arg0: number): void {
        for (let var1 = 0; var1 < this.field_3342.length; var1++) {
            if (this.field_3342[var1] !== undefined) {
                this.field_3342[var1]!.method_1470(arg0, this.getSharedVertex8);
                if (this.field_3342[var1]!.method_1139()) {
                    this.field_3342[var1]!.method_607();
                    this.field_3342[var1] = undefined;
                }
            }
        }
    }

    // 780 obf: bootstrap.ux._uxv
    method_3020(this: PathingEntity): void {
        let var1 = this.field_3317.method_2594();
        while (var1 !== undefined) {
            (var1 as typeof var1 & { state: unknown }).state = this.method_2990(var1, (var1 as typeof var1 & { state: unknown }).state);
            if ((var1 as typeof var1 & { state: unknown }).state === undefined) {
                this.field_3317.method_2593();
                var1 = this.field_3317.method_2594();
            } else {
                break;
            }
        }
    }

    // 780 obf: bootstrap.ux._hw
    method_1470(this: PathingEntity): boolean {
        const var1 = this.field_1457.field_1459.method_1480();
        this.field_3332 = field_5804;
        if (this.method_1416()) {
            this.field_3332 = this.method_3010();
        }
        const var2 = this.method_2064();
        const var3 = this.method_2038();
        if (var2 === undefined) {
            return true;
        }
        if (var2 === null) {
            return false;
        }
        const var4 = this.field_3340.method_2939();
        const var5 = var4 !== null && var4.method_932();
        if (var5) {
            this.method_2066(var4);
        }
        const var6 = this.field_3340.method_2940();
        const var7 = (
            this.field_3340.method_1470 as ((arg0: number, arg1: unknown, arg2: unknown, arg3: typeof var3) => boolean) &
                typeof this.field_3340.method_1470
        )(var1, this.field_1457.field_266, var2, var3);
        const var8 = this.field_3340.method_2939() !== null || this.field_3340.method_2941();
        if (!var8) {
            this.method_2067();
        } else {
            this.method_2066(var6);
        }
        this.method_3019(var1);
        if (this.field_3336 === null && this.field_3335 !== -1) {
            this.field_3336 = this.field_1457.field_1427.method_1446(Js5ConfigGroup_.field_349.field_327, this.field_3335) as {
                method_2223: () => number;
                method_2219: () => number;
                method_2220: () => number;
                method_2221: () => number;
                method_2222: () => number;
                method_2199: () => number;
                method_2200: () => number;
                method_2201: unknown;
                method_2202: unknown;
                method_2203: unknown;
                method_2204: unknown;
                method_2207: () => number;
                method_2208: unknown;
                method_2209: unknown;
                method_2210: unknown;
                method_2213: () => number;
                method_2214: unknown;
                method_2215: unknown;
                method_2216: unknown;
                method_2205: unknown;
                method_2206: unknown;
                method_2211: unknown;
                method_2212: unknown;
                method_2217: unknown;
                method_2218: unknown;
                method_1429: () => number;
            } | null;
            if (this.field_3336 === null) {
                return false;
            }
            this.method_3021();
        }
        if (this.field_3331 !== undefined && Date.now() > (this.field_3331.method_2968() as number)) {
            this.field_3331 = undefined;
        }
        if (!var7) {
            return false;
        }
        return true;
    }

    // 780 obf: bootstrap.ux._iq
    method_607(this: PathingEntity): void {
        this.method_1431();
        (this as PathingEntity & { method_2951: () => void }).method_2951();
        this.field_3340.method_607();
        this.field_1113 = null;
        for (let var1 = 0; var1 < this.field_3342.length; var1++) {
            if (this.field_3342[var1] !== undefined) {
                this.field_3342[var1]!.method_607();
                this.field_3342[var1] = undefined;
            }
        }
        (this.method_1100() as { method_1488: () => void }).method_1488();
    }

    // 780 obf: bootstrap.ux._uxw
    method_3021(this: PathingEntity): void {
        const var1 = this.field_3340.method_1981();
        if (this.field_3336 !== null && this.field_3336.method_2223() !== -1 && (var1 === null || !var1.method_1467())) {
            this.field_3340.method_2949(this.field_3336.method_2223(), true);
        }
    }

    // 780 obf: bootstrap.ux._uxy
    method_3022(this: PathingEntity, arg0: number): boolean {
        return this.field_3322 > arg0 || this.field_3324 > arg0;
    }

    // 780 obf: bootstrap.ux._uxz
    method_3023(this: PathingEntity, arg0: unknown, arg1: Float32Array, arg2: unknown, arg3: unknown, arg4: number): undefined {
        if (arg0 !== null && (arg0 === undefined || this.method_1415(arg0))) {
            const var1 = this.field_3340.method_2947();
            if (var1 === null || var1 === undefined || ((this as PathingEntity & { method_3048: unknown }).method_3048 !== undefined && (this as PathingEntity & { method_3048: () => boolean }).method_3048() === true)) {
                this.method_1417(false);
                return;
            }
            if ((this.method_1398() as { method_2677: () => unknown }).method_2677()) {
                this.method_1417(false);
                return;
            }
            if (var1.method_1067() === 0) {
                this.method_1417(false);
                return;
            }
            if (this.field_3326 !== undefined) {
                mat4.method_24(arg1, this.field_3326, this.field_3327);
                this.field_3328 = true;
            } else {
                this.field_3328 = false;
            }
            const var2 = this.field_3328 ? this.field_3327 : arg1;
            mat4.method_41(var2, this.field_1110);
            this.field_1113 = this.method_3039() ? this.field_3340.method_2956(arg4, this.getSharedVertex8) : null;
            if (this.field_3340.method_2939() === null && !this.field_3340.method_2941() && !this.method_3022(arg4)) {
                this.field_3337 = null;
                this.field_3338 = undefined;
            }
            this.field_3340.method_2957(var2);
            const var3 = this.method_1408();
            if (var3 !== undefined) {
                const var4 = (this.method_1398() as { method_3049: () => unknown }).method_3049();
                const var5 = (
                    this.method_1100() as {
                        method_1535: () => {
                            method_1037: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: {} | null) => unknown;
                        };
                    }
                )
                    .method_1535()
                    .method_1037(arg3, arg2, (var4 as { width: unknown }).width, (var4 as { height: unknown }).height, var3);
                (this.method_1411 as ((arg0: typeof var5) => void) & typeof this.method_1411)(var5);
                if (var5) {
                    (this.method_1398() as { method_3050: (arg0: PathingEntity) => void }).method_3050(this);
                }
            }
            this.method_1414();
            this.method_1417(true);
        } else if (!this.method_1416()) {
            return;
        }

        if (this.field_3334) {
            this.method_3033(arg4);
        }
        if (this.field_3343) {
            this.method_3034();
        }
        if (arg0 !== undefined) {
            if (this.field_3332 === field_5804 || this.field_3333) {
                this.method_1419(false);
                return;
            }
            const var6 = EffectManager.method_889();
            const var7 = var6!.method_178(EffectId.field_385);
            if (var7) {
                const var8 = var6!.method_703(EffectId.field_385);
                let var9 = var8.field_869;
                if (this.field_1457 !== undefined) {
                    const var10 = this.field_1457.method_1523();
                    if (var10.method_1481() === this) {
                        var9 = var8.field_867;
                    }
                }
                if (var8.method_666() < var9) {
                    this.method_1419(false);
                    return;
                }
            }
            this.method_1419(true);
        }
    }

    // 780 obf: bootstrap.ux._io
    method_1414(this: PathingEntity): void | undefined {
        let var1 = 0;
        if (this.field_3340 !== null) {
            if (this.field_3340.method_263()) {
                this.method_1413(DrawableSortFlags.field_1281);
                return;
            }
            if (this.field_3340.method_2943() !== null) {
                var1 |= DrawableSortFlags.field_1280;
            }
        }
        const var2 = this.field_3340.method_2947();
        if (var2!.method_1072()) {
            var1 |= DrawableSortFlags.field_1280;
        }
        if (var2!.method_1073()) {
            var1 |= DrawableSortFlags.field_1278;
        }
        this.method_1413(var1);
    }

    // 780 obf: bootstrap.ux._ih
    method_707(this: PathingEntity, arg0: DrawableQueueManager, arg1: unknown, arg2: Float32Array, arg3: unknown, arg4?: number): void {
        const var1 = EffectManager.method_889();
        const var2 = var1!.method_703(EffectId.field_384);
        const var3 = var1!.method_178(EffectId.field_385);
        const var4 = this.lightSources.method_645() > 0 && !var3 && var2.isEnabled();
        if (var4) {
            (var2 as { method_650: (arg0: PointLightList) => void }).method_650(this.lightSources);
        }
        (
            this.field_3340.method_2947() as ReturnType<typeof this.field_3340.method_2947> & {
                method_707: (
                    arg0: DrawableQueueManager,
                    arg1: unknown,
                    arg2: unknown,
                    arg3: Float32Array<ArrayBufferLike>,
                    arg4: Float32Array<ArrayBufferLike>,
                    arg5: unknown,
                    arg6: boolean,
                    arg7: number | undefined,
                    arg8: unknown
                ) => void;
            }
        ).method_707(arg0, arg3, arg1, this.field_3328 ? this.field_3327 : arg2, this.field_1110, this.field_1113, false, arg4, undefined);
        arg0.setDrawGathering(RenderPassType.field_291, false);
        if (!var3 && (arg4 === undefined || arg4 === AlphaMode.field_925)) {
            (this.field_3340.method_2958 as ((arg0_2: typeof arg0, arg1_2: typeof arg1) => void) & typeof this.field_3340.method_2958)(
                arg0,
                arg1
            );
        }
        arg0.decreaseDrawCount(RenderPassType.field_291);
        if (var4) {
            var2.method_651();
        }
    }

    // 780 obf: bootstrap.ux._ij
    mainDraw(this: PathingEntity, arg0: unknown, arg1: Float32Array, arg2: unknown, arg3?: number): void {
        const var1 = EffectManager.method_889();
        const var2 = var1!.method_703(EffectId.field_384);
        const var3 = var1!.method_178(EffectId.field_385);
        const var4 = this.lightSources.method_645() > 0 && !var3 && var2.isEnabled();
        if (var4) {
            (var2 as { method_650: (arg0: PointLightList) => void }).method_650(this.lightSources);
        }
        const var5 = this.field_3340.method_2947();
        (
            var5 as typeof var5 & {
                method_768: (
                    arg0: unknown,
                    arg1: unknown,
                    arg2: Float32Array<ArrayBufferLike>,
                    arg3: Float32Array<ArrayBufferLike>,
                    arg4: unknown,
                    arg5: boolean,
                    arg6: number | undefined,
                    arg7: unknown
                ) => void;
            }
        ).method_768(arg2, arg0, this.field_3328 ? this.field_3327 : arg1, this.field_1110, this.field_1113, false, arg3, undefined);
        if (!var3 && !var1!.method_178(EffectId.field_291) && (arg3 === undefined || arg3 === AlphaMode.field_925)) {
            this.field_3340.method_2959(arg0);
        }
        if (var4) {
            var2.method_651();
        }
    }

    // 780 obf: bootstrap.ux._uya
    method_3024(this: PathingEntity, arg0: number): void {
        const var1 = arg0 - this.tileUnit;
        if (var1 !== 0) {
            const var2 = this.method_1100();
            (var2 as { method_46: (arg0: Float32Array<ArrayBufferLike>) => void }).method_46(field_5808);
            field_5808[0] += (var1 * MapConstants.field_937) / 2;
            field_5808[2] += (var1 * MapConstants.field_937) / 2;
            (var2 as { method_1486: (arg0: Float32Array<ArrayBufferLike>) => void }).method_1486(field_5808);
            this.tileUnit = arg0;
            this.field_3343 = true;
        }
    }

    // 780 obf: bootstrap.ux._uyc
    method_2660(this: PathingEntity, arg0: CoordGrid, arg1: boolean): void {
        (this.method_1100() as { method_46: (arg0: Float32Array<ArrayBufferLike>) => void }).method_46(field_5808);
        let var1 = 0;
        if (!arg1) {
            var1 = this.tileUnit / 2;
        }
        arg0.level = this.method_1394();
        arg0.x = Math.floor(field_5808[0] / MapConstants.field_937 - var1);
        arg0.field_954 = Math.floor(field_5808[2] / MapConstants.field_937 - var1);
    }

    // 780 obf: bootstrap.ux._uye
    method_3025(this: PathingEntity, arg0: CoordGrid): void {
        if (this.field_3319 < 1) {
            this.method_2660(arg0, false);
        } else {
            const var1 = this.tileUnit / 2;
            const var2 = this.method_3002(this.field_3319 - 1);
            arg0.level = var2.field_955.level;
            arg0.x = Math.floor(var2.field_955.field_953[0] / MapConstants.field_937 - var1);
            arg0.field_954 = Math.floor(var2.field_955.field_953[2] / MapConstants.field_937 - var1);
        }
    }

    // 780 obf: bootstrap.ux._eyn
    method_2308(this: PathingEntity, arg0: CoordFine): void {
        arg0.level = this.method_1394();
        (this.method_1100() as { method_46: (arg0: unknown) => void }).method_46(arg0.field_953);
    }

    // 780 obf: bootstrap.ux._uyg
    method_3026(this: PathingEntity, arg0: CoordFine): void {
        if (this.field_3319 < 1) {
            this.method_2308(arg0);
        } else {
            const var1 = this.method_3002(this.field_3319 - 1);
            arg0.set(var1.field_955);
        }
    }

    // 780 obf: bootstrap.ux._uyi
    method_3027(this: PathingEntity): number {
        if (this.field_3319 < 1) {
            return MoveSpeed.field_1502;
        } else {
            const var1 = this.method_3002(this.field_3319 - 1);
            return var1.field_3311;
        }
    }

    // 780 obf: bootstrap.ux._uyj
    method_3028(this: PathingEntity, arg0: number[]): void {
        (this.method_1100() as { method_46: (arg0: number[]) => void }).method_46(arg0);
        arg0[1] += 1024;
    }

    // 780 obf: bootstrap.ux._uyk
    method_1346(this: PathingEntity): boolean {
        let var1: number | undefined = undefined;

        const var2 = this.field_1457.sceneManager.method_1518();
        if (var2 === null) {
            return false;
        }
        const var3 = this.method_1100();
        if (!(var3 as { method_1540: () => unknown }).method_1540()) {
            const var4 = var2.method_1548();
            (var4.method_1092 as (arg0: unknown) => void)(var3);
            this.method_1393(var4);
            this.method_1399(var2);
            if (this.slotID === (this.field_1457.method_1523() as { method_1481: () => unknown } & { method_1524: () => number }).method_1524() && (this.field_1457.method_1523() as { method_1481: () => unknown } & { method_3051: () => unknown }).method_3051()) {
                this.field_1457.field_1689.method_2647(this.field_1457.field_1459.getGraphicsDefaults().method_3046());
                (this.field_1457.method_1523() as { method_1481: () => unknown } & { method_3052: (arg0: boolean) => void }).method_3052(
                    false
                );
            }
        }
        const var5 = this.field_1457.field_1459.method_1480();
        if (this.method_3022(var5)) {
            if (this.field_3337 !== null && !this.field_3340.method_2941()) {
                this.field_3340.method_2948(this.field_3337[0], 0, this.field_3338);
            }
            if (this.field_3340.method_2941()) {
                this.field_3322++;
                this.field_3324++;
                this.field_3339++;
                return false;
            }
        }
        if (this.field_3322 > var5) {
            this.method_3031(this.field_3321, this.field_3322, this.field_3325, var5, false);
            return true;
        }
        if (this.field_3324 > var5) {
            this.method_3031(this.field_3323, this.field_3324, this.field_3325, var5, true);
            return true;
        }
        let var6 = MoveSpeed.field_1502;
        const var7 = field_5808;
        if (this.field_3319 > 0) {
            const var8 = this.field_3340.method_2939();
            if (var8 !== null && !(var8 as typeof var8 & { method_1476: (arg0: number) => unknown }).method_1476(this.getSharedVertex8)) {
                this.field_3339++;
                return false;
            }
            for (let var9 = 0; var9 < this.field_3342.length; var9++) {
                if (this.field_3342[var9] !== undefined && !this.field_3342[var9]!.method_1476(this.getSharedVertex8)) {
                    this.field_3339++;
                    return false;
                }
            }
            const var10 = field_5809;
            (var3 as { method_46: (arg0: Float32Array<ArrayBufferLike>) => void }).method_46(var7);
            const var11 = this.method_3002(0);
            const var12 = var11.field_955.field_953;
            (vec3.method_23 as ((arg0: typeof var12, arg1: typeof var7, arg2: typeof var10) => number[]) & typeof vec3.method_23)(
                var12,
                var7,
                var10
            );
            var6 = var11.field_3311;
            if (var11.field_955.level !== this.method_1394() || Math.abs(var10[0]) > MapConstants.field_937 * 2 || Math.abs(var10[2]) > MapConstants.field_937 * 2) {
                const var13 = this.method_3002(this.field_3319 - 1);
                this.method_3035(var13.field_955, true);
                this.method_3004();
                return true;
            }
            var1 = AngleUtils_.method_1478(var10[0], var10[2]);
            if (var10[0] !== 0 || var10[2] !== 0) {
                this.method_1837(var1);
            }
            let var14 = MapConstants.field_937 / 32;
            const var15 = false;
            let var16 = true;
            if ((this as PathingEntity & { field_2333: unknown }).field_2333 !== undefined && (this as PathingEntity & { field_2333: unknown }).field_2333 !== null) {
                var16 = (this as PathingEntity & { field_2333: { field_2801: boolean } }).field_2333.field_2801;
            }
            if (var16) {
                if (!var15) {
                    if (this.field_3319 > 3) {
                        var14 = MapConstants.field_937 / 16;
                    } else if (this.field_3319 > 2) {
                        var14 = MapConstants.field_937 / 32 + MapConstants.field_937 / 64;
                    }
                }
            } else if (!var15) {
                if (this.field_3319 > 2) {
                    var14 = MapConstants.field_937 / 16;
                } else if (this.field_3319 > 1) {
                    var14 = MapConstants.field_937 / 32 + MapConstants.field_937 / 64;
                }
            }

            if (var6 === MoveSpeed.field_1503) {
                var14 /= 2;
            } else if (var6 === MoveSpeed.field_1505) {
                var14 *= 2;
            }

            if (this.field_3339 > 0) {
                var14 = MapConstants.field_937 / 16;
                this.field_3339--;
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

            (var3 as { method_1486: (arg0: Float32Array<ArrayBufferLike>) => void }).method_1486(var7);
            if (var7[0] === var12[0] && var7[2] === var12[2]) {
                this.method_3004();
            }
            this.field_3334 = true;
            this.field_3343 = true;
        } else {
            this.field_3339 = 0;
        }
        if (this.field_3336 !== null) {
            this.method_3032(var6, var1);
        }
        if (this.field_3337 !== null && !this.field_3340.method_2941()) {
            if (this.field_3340.method_2948(this.field_3337[MoveSpeed.method_1505(var6)], 0, this.field_3338) !== null) {
                this.getSharedVertex8 = this.field_3319;
            }
        }
        (var3 as { method_1543: (arg0: number) => void }).method_1543(this.method_1425(0, 0, true));
        if (this.field_1405 === false) {
            return true;
        }
        this.method_3037();
        return true;
    }

    // 780 obf: bootstrap.ux._uym
    method_3029(this: PathingEntity): undefined {
        if (this.field_3336 !== null) {
            if (this.field_3336.method_2219() !== 0 || this.field_3336.method_2220() !== 0) {
                this.method_3030(
                    this.field_3336.method_2219(),
                    this.field_3336.method_2220(),
                    this.field_3336.method_2221(),
                    this.field_3336.method_2222()
                );
                return;
            }
        }
        this.field_3326 = undefined;
        this.field_3347 = false;
    }

    // 780 obf: bootstrap.ux._uyo
    method_3030(this: PathingEntity, arg0: number, arg1: number, arg2: number, arg3: number): void {
        const var1 = Math.PI * 2;

        this.field_3326 = undefined;
        const var6 = arg0 / 2;
        const var7 = arg1 / 2;
        field_5808[0] = field_5808[1] = 0;
        field_5808[2] = 1;
        quat4.method_38(
            (
                this.method_1100() as { method_845: (arg0: Float32Array<ArrayBuffer>) => number[] | Float32Array<ArrayBufferLike> }
            ).method_845(field_5810),
            field_5808
        );
        const var8 = Math.atan2(field_5808[0], field_5808[2]);
        const var9 = Math.sin(var8);
        const var10 = Math.cos(var8);
        let var2 = -var6;
        let var3 = -var7;
        let var4 = var3 * var9 + var2 * var10;
        let var5 = var3 * var10 - var2 * var9;
        const var11 = this.method_1424(var4, var5, true);
        var2 = var6;
        var3 = -var7;
        var4 = var3 * var9 + var2 * var10;
        var5 = var3 * var10 - var2 * var9;
        const var12 = this.method_1424(var4, var5, true);
        var2 = -var6;
        var3 = var7;
        var4 = var3 * var9 + var2 * var10;
        var5 = var3 * var10 - var2 * var9;
        const var13 = this.method_1424(var4, var5, true);
        var2 = var6;
        var3 = var7;
        var4 = var3 * var9 + var2 * var10;
        var5 = var3 * var10 - var2 * var9;
        const var14 = this.method_1424(var4, var5, true);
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
                this.field_3326 = mat4.method_22(this.field_3329);
                mat4.method_47(this.field_3326, var19);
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
                if (this.field_3326 === undefined) {
                    this.field_3326 = mat4.method_22(this.field_3329);
                }
                mat4.method_49(this.field_3326, var21);
            }
        }
        let var23 = var11 + var14;
        if (var12 + var13 > var23) {
            var23 = var12 + var13;
        }
        if (var23 !== 0) {
            field_5808[0] = field_5808[2] = 0;
            field_5808[1] = var23 / 2;
            if (this.field_3326 === undefined) {
                this.field_3326 = mat4.method_22(this.field_3329);
            }
            mat4.translate(this.field_3326, field_5808);
        }
    }

    // 780 obf: bootstrap.ux._uyp
    method_3031(this: PathingEntity, arg0: number[], arg1: number, arg2: number, arg3: number, arg4: boolean): void {
        const var1 = arg1 - arg3;
        this.method_842(field_5808);
        field_5808[0] += (arg0[0] - field_5808[0]) / var1;
        field_5808[2] += (arg0[2] - field_5808[2]) / var1;
        const var2 = this.method_1100();
        (var2 as { method_1486: (arg0: Float32Array<ArrayBufferLike>) => void }).method_1486(field_5808);
        (var2 as { method_1543: (arg0: number) => void }).method_1543(this.method_1425(0, 0, true));
        this.field_3339 = 0;
        if (arg4) {
            this.method_3036(arg2);
        } else {
            this.method_1837(arg2);
            this.method_3037();
        }
    }

    // 780 obf: bootstrap.ux._uyr
    method_3032(this: PathingEntity, arg0: number, arg1: number | undefined): undefined {
        if (arg0 === MoveSpeed.field_1502) {
            if (!this.field_3341.method_1139()) {
                if (this.field_3341.method_1829()) {
                    const var1 = this.field_3336!.method_2199();
                    if (var1 !== -1) {
                        this.field_3340.method_2949(var1);
                        return;
                    }
                } else {
                    const var2 = this.field_3336!.method_2200();
                    if (var2 !== -1) {
                        this.field_3340.method_2949(var2);
                        return;
                    }
                }
            }
            const var3 = this.field_3340.method_1981();
            if (var3 === null || !var3.method_1467()) {
                this.method_3021();
                return;
            }
        } else {
            field_5808[0] = 0;
            field_5808[1] = 0;
            field_5808[2] = -1;
            (this.method_1100() as { method_845: (arg0: Float32Array<ArrayBuffer>) => void }).method_845(field_5810);
            quat4.method_38(field_5810, field_5808);
            const var4 = AngleUtils_.method_1478(field_5808[0], field_5808[2]);
            field_5808[0] = 0;
            field_5808[1] = 0;
            field_5808[2] = -1;
            this.field_3341.method_1826(field_5810);
            quat4.method_38(field_5810, field_5808);
            const var5 = AngleUtils_.method_1478(field_5808[0], field_5808[2]);
            const var6 = AngleUtils_.method_1479(var5 - var4);
            if (this.field_3341.method_1833() && var6 <= Math.PI / 4 && var6 >= -Math.PI / 4) {
                const var7 = AngleUtils_.method_1479(arg1! - var4);
                let var8 = this.field_3336!.method_2201 as {
                    // 780 obf: bootstrap.call
                    call: (
                        arg0: {
                            method_2223: () => number;
                            method_2219: () => number;
                            method_2220: () => number;
                            method_2221: () => number;
                            method_2222: () => number;
                            method_2199: () => number;
                            method_2200: () => number;
                            method_2201: unknown;
                            method_2202: unknown;
                            method_2203: unknown;
                            method_2204: unknown;
                            method_2207: () => number;
                            method_2208: unknown;
                            method_2209: unknown;
                            method_2210: unknown;
                            method_2213: () => number;
                            method_2214: unknown;
                            method_2215: unknown;
                            method_2216: unknown;
                            method_2205: unknown;
                            method_2206: unknown;
                            method_2211: unknown;
                            method_2212: unknown;
                            method_2217: unknown;
                            method_2218: unknown;
                            method_1429: () => number;
                        } | null
                    ) => number;
                };
                let var9 = this.field_3336!.method_2202;
                let var10 = this.field_3336!.method_2203 as {
                    // 780 obf: bootstrap.call
                    call: (
                        arg0: {
                            method_2223: () => number;
                            method_2219: () => number;
                            method_2220: () => number;
                            method_2221: () => number;
                            method_2222: () => number;
                            method_2199: () => number;
                            method_2200: () => number;
                            method_2201: unknown;
                            method_2202: unknown;
                            method_2203: unknown;
                            method_2204: unknown;
                            method_2207: () => number;
                            method_2208: unknown;
                            method_2209: unknown;
                            method_2210: unknown;
                            method_2213: () => number;
                            method_2214: unknown;
                            method_2215: unknown;
                            method_2216: unknown;
                            method_2205: unknown;
                            method_2206: unknown;
                            method_2211: unknown;
                            method_2212: unknown;
                            method_2217: unknown;
                            method_2218: unknown;
                            method_1429: () => number;
                        } | null
                    ) => number;
                };
                let var11 = this.field_3336!.method_2204 as {
                    // 780 obf: bootstrap.call
                    call: (
                        arg0: {
                            method_2223: () => number;
                            method_2219: () => number;
                            method_2220: () => number;
                            method_2221: () => number;
                            method_2222: () => number;
                            method_2199: () => number;
                            method_2200: () => number;
                            method_2201: unknown;
                            method_2202: unknown;
                            method_2203: unknown;
                            method_2204: unknown;
                            method_2207: () => number;
                            method_2208: unknown;
                            method_2209: unknown;
                            method_2210: unknown;
                            method_2213: () => number;
                            method_2214: unknown;
                            method_2215: unknown;
                            method_2216: unknown;
                            method_2205: unknown;
                            method_2206: unknown;
                            method_2211: unknown;
                            method_2212: unknown;
                            method_2217: unknown;
                            method_2218: unknown;
                            method_1429: () => number;
                        } | null
                    ) => number;
                };
                if (arg0 === MoveSpeed.field_1505 && this.field_3336!.method_2207() !== -1) {
                    var8 = this.field_3336!.method_2207;
                    var9 = this.field_3336!.method_2208;
                    var10 = this.field_3336!.method_2209 as {
                        // 780 obf: bootstrap.call
                        call: (
                            arg0: {
                                method_2223: () => number;
                                method_2219: () => number;
                                method_2220: () => number;
                                method_2221: () => number;
                                method_2222: () => number;
                                method_2199: () => number;
                                method_2200: () => number;
                                method_2201: unknown;
                                method_2202: unknown;
                                method_2203: unknown;
                                method_2204: unknown;
                                method_2207: () => number;
                                method_2208: unknown;
                                method_2209: unknown;
                                method_2210: unknown;
                                method_2213: () => number;
                                method_2214: unknown;
                                method_2215: unknown;
                                method_2216: unknown;
                                method_2205: unknown;
                                method_2206: unknown;
                                method_2211: unknown;
                                method_2212: unknown;
                                method_2217: unknown;
                                method_2218: unknown;
                                method_1429: () => number;
                            } | null
                        ) => number;
                    };
                    var11 = this.field_3336!.method_2210 as {
                        // 780 obf: bootstrap.call
                        call: (
                            arg0: {
                                method_2223: () => number;
                                method_2219: () => number;
                                method_2220: () => number;
                                method_2221: () => number;
                                method_2222: () => number;
                                method_2199: () => number;
                                method_2200: () => number;
                                method_2201: unknown;
                                method_2202: unknown;
                                method_2203: unknown;
                                method_2204: unknown;
                                method_2207: () => number;
                                method_2208: unknown;
                                method_2209: unknown;
                                method_2210: unknown;
                                method_2213: () => number;
                                method_2214: unknown;
                                method_2215: unknown;
                                method_2216: unknown;
                                method_2205: unknown;
                                method_2206: unknown;
                                method_2211: unknown;
                                method_2212: unknown;
                                method_2217: unknown;
                                method_2218: unknown;
                                method_1429: () => number;
                            } | null
                        ) => number;
                    };
                } else if (arg0 === MoveSpeed.field_1503 && this.field_3336!.method_2213() !== -1) {
                    var8 = this.field_3336!.method_2213;
                    var9 = this.field_3336!.method_2214;
                    var10 = this.field_3336!.method_2215 as {
                        // 780 obf: bootstrap.call
                        call: (
                            arg0: {
                                method_2223: () => number;
                                method_2219: () => number;
                                method_2220: () => number;
                                method_2221: () => number;
                                method_2222: () => number;
                                method_2199: () => number;
                                method_2200: () => number;
                                method_2201: unknown;
                                method_2202: unknown;
                                method_2203: unknown;
                                method_2204: unknown;
                                method_2207: () => number;
                                method_2208: unknown;
                                method_2209: unknown;
                                method_2210: unknown;
                                method_2213: () => number;
                                method_2214: unknown;
                                method_2215: unknown;
                                method_2216: unknown;
                                method_2205: unknown;
                                method_2206: unknown;
                                method_2211: unknown;
                                method_2212: unknown;
                                method_2217: unknown;
                                method_2218: unknown;
                                method_1429: () => number;
                            } | null
                        ) => number;
                    };
                    var11 = this.field_3336!.method_2216 as {
                        // 780 obf: bootstrap.call
                        call: (
                            arg0: {
                                method_2223: () => number;
                                method_2219: () => number;
                                method_2220: () => number;
                                method_2221: () => number;
                                method_2222: () => number;
                                method_2199: () => number;
                                method_2200: () => number;
                                method_2201: unknown;
                                method_2202: unknown;
                                method_2203: unknown;
                                method_2204: unknown;
                                method_2207: () => number;
                                method_2208: unknown;
                                method_2209: unknown;
                                method_2210: unknown;
                                method_2213: () => number;
                                method_2214: unknown;
                                method_2215: unknown;
                                method_2216: unknown;
                                method_2205: unknown;
                                method_2206: unknown;
                                method_2211: unknown;
                                method_2212: unknown;
                                method_2217: unknown;
                                method_2218: unknown;
                                method_1429: () => number;
                            } | null
                        ) => number;
                    };
                }

                if (var7 >= Math.PI / 4 && var7 <= (3 * Math.PI) / 4 && var11.call(this.field_3336) !== -1) {
                    this.field_3340.method_2949(var11.call(this.field_3336));
                } else if (var7 <= -Math.PI / 4 && var7 >= (-3 * (Math as typeof Math & { Pi: number }).Pi) / 4 && var10.call(this.field_3336) !== -1) {
                    this.field_3340.method_2949(var10.call(this.field_3336));
                } else if (var7 > (3 * Math.PI) / 4 || (var7 < (-3 * Math.PI) / 4 && (var9 as { call: (arg0: unknown) => number }).call(this.field_3336) !== -1)) {
                    this.field_3340.method_2949((var9 as { call: (arg0: unknown) => number }).call(this.field_3336));
                } else {
                    this.field_3340.method_2949(var8.call(this.field_3336));
                }

                return;
            }
            if (!this.field_3341.method_1139()) {
                let var12 = this.field_3336!.method_2201 as {
                    // 780 obf: bootstrap.call
                    call: (
                        arg0: {
                            method_2223: () => number;
                            method_2219: () => number;
                            method_2220: () => number;
                            method_2221: () => number;
                            method_2222: () => number;
                            method_2199: () => number;
                            method_2200: () => number;
                            method_2201: unknown;
                            method_2202: unknown;
                            method_2203: unknown;
                            method_2204: unknown;
                            method_2207: () => number;
                            method_2208: unknown;
                            method_2209: unknown;
                            method_2210: unknown;
                            method_2213: () => number;
                            method_2214: unknown;
                            method_2215: unknown;
                            method_2216: unknown;
                            method_2205: unknown;
                            method_2206: unknown;
                            method_2211: unknown;
                            method_2212: unknown;
                            method_2217: unknown;
                            method_2218: unknown;
                            method_1429: () => number;
                        } | null
                    ) => number;
                };
                let var13 = this.field_3336!.method_2205 as {
                    // 780 obf: bootstrap.call
                    call: (
                        arg0: {
                            method_2223: () => number;
                            method_2219: () => number;
                            method_2220: () => number;
                            method_2221: () => number;
                            method_2222: () => number;
                            method_2199: () => number;
                            method_2200: () => number;
                            method_2201: unknown;
                            method_2202: unknown;
                            method_2203: unknown;
                            method_2204: unknown;
                            method_2207: () => number;
                            method_2208: unknown;
                            method_2209: unknown;
                            method_2210: unknown;
                            method_2213: () => number;
                            method_2214: unknown;
                            method_2215: unknown;
                            method_2216: unknown;
                            method_2205: unknown;
                            method_2206: unknown;
                            method_2211: unknown;
                            method_2212: unknown;
                            method_2217: unknown;
                            method_2218: unknown;
                            method_1429: () => number;
                        } | null
                    ) => number;
                };
                let var14 = this.field_3336!.method_2206 as {
                    // 780 obf: bootstrap.call
                    call: (
                        arg0: {
                            method_2223: () => number;
                            method_2219: () => number;
                            method_2220: () => number;
                            method_2221: () => number;
                            method_2222: () => number;
                            method_2199: () => number;
                            method_2200: () => number;
                            method_2201: unknown;
                            method_2202: unknown;
                            method_2203: unknown;
                            method_2204: unknown;
                            method_2207: () => number;
                            method_2208: unknown;
                            method_2209: unknown;
                            method_2210: unknown;
                            method_2213: () => number;
                            method_2214: unknown;
                            method_2215: unknown;
                            method_2216: unknown;
                            method_2205: unknown;
                            method_2206: unknown;
                            method_2211: unknown;
                            method_2212: unknown;
                            method_2217: unknown;
                            method_2218: unknown;
                            method_1429: () => number;
                        } | null
                    ) => number;
                };
                if (arg0 === MoveSpeed.field_1505 && this.field_3336!.method_2207() !== -1) {
                    var12 = this.field_3336!.method_2207;
                    var13 = this.field_3336!.method_2211 as {
                        // 780 obf: bootstrap.call
                        call: (
                            arg0: {
                                method_2223: () => number;
                                method_2219: () => number;
                                method_2220: () => number;
                                method_2221: () => number;
                                method_2222: () => number;
                                method_2199: () => number;
                                method_2200: () => number;
                                method_2201: unknown;
                                method_2202: unknown;
                                method_2203: unknown;
                                method_2204: unknown;
                                method_2207: () => number;
                                method_2208: unknown;
                                method_2209: unknown;
                                method_2210: unknown;
                                method_2213: () => number;
                                method_2214: unknown;
                                method_2215: unknown;
                                method_2216: unknown;
                                method_2205: unknown;
                                method_2206: unknown;
                                method_2211: unknown;
                                method_2212: unknown;
                                method_2217: unknown;
                                method_2218: unknown;
                                method_1429: () => number;
                            } | null
                        ) => number;
                    };
                    var14 = this.field_3336!.method_2212 as {
                        // 780 obf: bootstrap.call
                        call: (
                            arg0: {
                                method_2223: () => number;
                                method_2219: () => number;
                                method_2220: () => number;
                                method_2221: () => number;
                                method_2222: () => number;
                                method_2199: () => number;
                                method_2200: () => number;
                                method_2201: unknown;
                                method_2202: unknown;
                                method_2203: unknown;
                                method_2204: unknown;
                                method_2207: () => number;
                                method_2208: unknown;
                                method_2209: unknown;
                                method_2210: unknown;
                                method_2213: () => number;
                                method_2214: unknown;
                                method_2215: unknown;
                                method_2216: unknown;
                                method_2205: unknown;
                                method_2206: unknown;
                                method_2211: unknown;
                                method_2212: unknown;
                                method_2217: unknown;
                                method_2218: unknown;
                                method_1429: () => number;
                            } | null
                        ) => number;
                    };
                } else if (arg0 === MoveSpeed.field_1503 && this.field_3336!.method_2213() !== -1) {
                    var12 = this.field_3336!.method_2213;
                    var13 = this.field_3336!.method_2217 as {
                        // 780 obf: bootstrap.call
                        call: (
                            arg0: {
                                method_2223: () => number;
                                method_2219: () => number;
                                method_2220: () => number;
                                method_2221: () => number;
                                method_2222: () => number;
                                method_2199: () => number;
                                method_2200: () => number;
                                method_2201: unknown;
                                method_2202: unknown;
                                method_2203: unknown;
                                method_2204: unknown;
                                method_2207: () => number;
                                method_2208: unknown;
                                method_2209: unknown;
                                method_2210: unknown;
                                method_2213: () => number;
                                method_2214: unknown;
                                method_2215: unknown;
                                method_2216: unknown;
                                method_2205: unknown;
                                method_2206: unknown;
                                method_2211: unknown;
                                method_2212: unknown;
                                method_2217: unknown;
                                method_2218: unknown;
                                method_1429: () => number;
                            } | null
                        ) => number;
                    };
                    var14 = this.field_3336!.method_2218 as {
                        // 780 obf: bootstrap.call
                        call: (
                            arg0: {
                                method_2223: () => number;
                                method_2219: () => number;
                                method_2220: () => number;
                                method_2221: () => number;
                                method_2222: () => number;
                                method_2199: () => number;
                                method_2200: () => number;
                                method_2201: unknown;
                                method_2202: unknown;
                                method_2203: unknown;
                                method_2204: unknown;
                                method_2207: () => number;
                                method_2208: unknown;
                                method_2209: unknown;
                                method_2210: unknown;
                                method_2213: () => number;
                                method_2214: unknown;
                                method_2215: unknown;
                                method_2216: unknown;
                                method_2205: unknown;
                                method_2206: unknown;
                                method_2211: unknown;
                                method_2212: unknown;
                                method_2217: unknown;
                                method_2218: unknown;
                                method_1429: () => number;
                            } | null
                        ) => number;
                    };
                }

                if (this.field_3341.method_1829() && var13.call(this.field_3336) !== -1) {
                    this.field_3340.method_2949(var13.call(this.field_3336));
                } else if (!this.field_3341.method_1829() && var14.call(this.field_3336) !== -1) {
                    this.field_3340.method_2949(var14.call(this.field_3336));
                } else {
                    this.field_3340.method_2949(var12.call(this.field_3336));
                }

                return;
            }
            if (arg0 === MoveSpeed.field_1505 && this.field_3336!.method_2207() !== -1) {
                this.field_3340.method_2949(this.field_3336!.method_2207());
            } else if (arg0 === MoveSpeed.field_1503 && this.field_3336!.method_2213() !== -1) {
                this.field_3340.method_2949(this.field_3336!.method_2213());
            } else {
                this.field_3340.method_2949((this.field_3336!.method_2201 as () => number)());
            }
        }
    }

    // 780 obf: bootstrap.ux._uyt
    method_3033(this: PathingEntity, arg0: number): undefined {
        const var1 = this.field_1457.sceneManager.method_1518();
        if (var1 !== null) {
            (this.method_1100() as { method_46: (arg0: Float32Array<ArrayBufferLike>) => void }).method_46(field_5807.field_953);
            field_5807.level = this.method_1394();
            const var2 = this.lightSources.getRecents();
            const var3 = (var1 as typeof var1 & { method_3053: (arg0: CoordFine, arg1: unknown[], arg2: boolean) => number }).method_3053(
                field_5807,
                var2,
                false
            );
            if (var3 === -1) {
                return;
            }
            this.lightSources.method_2961(var3);
            for (let var4 = 0; var4 < var3; var4++) {
                (var2[var4] as { method_3054: (arg0: number, arg1: boolean) => void }).method_3054(arg0, false);
            }
            this.field_3334 = false;
        }
    }

    // 780 obf: bootstrap.ux._uyv
    method_3034(this: PathingEntity): undefined {
        const var1 = this.field_1457.sceneManager.method_1518();
        if (var1 === null) {
            return;
        }
        (this.method_1100() as { method_46: (arg0: Float32Array<ArrayBufferLike>) => void }).method_46(field_5808);
        const var2 = method_4627(
            (
                var1 as typeof var1 & {
                    method_1436: () => {
                        // 780 obf: bootstrap._gyw
                        method_2628: (arg0: number, arg1: number, arg2: number) => number;
                    };
                }
            ).method_1436(),
            this.method_1394(),
            Math.floor(field_5808[0] / MapConstants.field_937),
            Math.floor(field_5808[2] / MapConstants.field_937),
            this.tileUnit
        );
        if (var2 === null) {
            return;
        } else {
            this.method_1397(var2);
            this.field_3343 = false;
        }
    }

    // 780 obf: bootstrap.ux._uyx
    method_3035(this: PathingEntity, arg0: CoordFine, arg1: boolean): undefined {
        if (!arg1) {
            const var1 = field_5808;
            const var2 = field_5809;
            this.node!.method_46(var1);
            (
                vec3.method_23 as ((arg0: Float32Array<ArrayBufferLike>, arg1: typeof var1, arg2: typeof var2) => number[]) &
                    typeof vec3.method_23
            )(arg0.field_953, var1, var2);
            if (arg0.level === this.method_1394() && Math.abs(var2[0]) < MapConstants.field_937 * 4 && Math.abs(var2[2]) < MapConstants.field_937 * 4) {
                this.method_3003(arg0, MoveSpeed.field_1504);
                return;
            }
        }
        this.field_3319 = 0;
        this.getSharedVertex8 = 0;
        this.field_3339 = 0;
        this.method_3003(arg0, MoveSpeed.field_1502);
        this.method_1395(arg0.level);
        (this.method_1100() as { method_1486: (arg0: Float32Array<ArrayBufferLike>) => void }).method_1486(arg0.field_953);
        (this.method_1100() as { method_1543: (arg0: number) => void }).method_1543(this.method_1425(0, 0, true));
    }

    // 780 obf: bootstrap.ux._uyz
    method_3036(this: PathingEntity, arg0: number): void {
        quat4.method_957(field_5805, arg0, field_5810);
        (this.method_1100() as { method_1487: (arg0: Float32Array<ArrayBuffer>) => void }).method_1487(field_5810);
    }

    // 780 obf: bootstrap.ux._uza
    method_3037(this: PathingEntity): void {
        const var1 = this.method_1100();
        (var1 as { method_845: (arg0: Float32Array<ArrayBuffer>) => void }).method_845(field_5810);
        this.method_2660(field_5806, true);
        field_5808[0] = field_5806.x;
        field_5808[1] = field_5806.level;
        field_5808[2] = field_5806.field_954;
        this.method_842(field_5809);
        const var2 = this.field_3319 > 0 && this.field_3339 === 0;
        (var1 as { method_1487: (arg0: unknown) => void }).method_1487(
            this.field_3341.method_1839(field_5808, field_5809, field_5810, var2)
        );
    }

    // 780 obf: bootstrap.ux._fsx
    method_1429(this: PathingEntity): number {
        return this.method_3038();
    }

    // 780 obf: bootstrap.ux._uzc
    method_3038(this: PathingEntity): number {
        let var1 = 0;
        if (this.field_3336 !== null) {
            var1 = this.field_3336.method_1429();
        }
        const var2 = this.field_3340.method_2947();
        if (var2 !== null && var2 !== undefined) {
            const var3 = var2.method_1058();
            var1 += (var3 as { getHeight: () => number }).getHeight();
        }
        return var1;
    }

    // 780 obf: bootstrap.ux._tzw
    method_3039(): boolean {
        return true;
    }

    // 780 obf: bootstrap.ux._uzd
    method_3040(this: PathingEntity, arg0: number[], arg1: unknown, arg2: unknown): void {
        this.method_3042(arg0, arg1, true, arg2);
    }

    // 780 obf: bootstrap.ux._uze
    method_3041(this: PathingEntity, arg0: number[], arg1: unknown, arg2: unknown): void {
        this.method_3042(arg0, arg1, false, arg2);
    }

    // 780 obf: bootstrap.ux._uzf
    method_3042(this: PathingEntity, arg0: number[], arg1: unknown, arg2: boolean, arg3: unknown): undefined {
        if (this.field_3337 !== null) {
            let var1 = true;
            for (let var2 = 0; var2 < MoveSpeed.field_1507; var2++) {
                if (this.field_3337[var2] !== arg0[var2]) {
                    var1 = false;
                    break;
                }
            }
            if (var1) {
                const var3: AnimationWrapper | ReturnType<typeof this.field_3340.method_2939> | null = this.field_3340.method_2939();
                if (var3 !== null && var3.method_932()) {
                    const var4 = (var3 as typeof var3 & { method_1465: () => { method_1801: () => number } }).method_1465().method_1801();
                    if (var4 === AnimationConstants.field_489) {
                        (var3 as typeof var3 & { method_179: (arg0: number, arg1: unknown) => void }).method_179(
                            this.field_1457.field_1459.method_1480(),
                            arg1
                        );
                    }
                    if (var4 === AnimationConstants.field_490) {
                        (var3 as typeof var3 & { method_1443: () => void }).method_1443();
                    }
                }
                return;
            }
        }
        let var5 = true;
        let var6 = this.field_3337 === null;
        let var7: {
            // 780 obf: bootstrap._dpr
            method_1142: () => number;
        } | null = null;
        let var8: {
            // 780 obf: bootstrap._dpr
            method_1142: () => number;
        } | null = null;
        for (let var9 = 0; var9 < MoveSpeed.field_1507; var9++) {
            if (arg0[var9] !== -1) {
                var5 = false;
            }
            if (var6) {
                continue;
            }
            var7 = (
                this.field_3337 !== null && this.field_3337[var9] !== -1
                    ? this.field_1457.field_1427.method_1446(Js5ConfigGroup_.field_339.field_327, this.field_3337[var9])
                    : null
            ) as {
                // 780 obf: bootstrap._dpr
                method_1142: () => number;
            } | null;
            var8 = (arg0[var9] !== -1 ? this.field_1457.field_1427.method_1446(Js5ConfigGroup_.field_339.field_327, arg0[var9]) : null) as {
                // 780 obf: bootstrap._dpr
                method_1142: () => number;
            } | null;
            if (var7 === null || var8 === null || var7.method_1142() <= var8.method_1142()) {
                var6 = true;
            }
        }
        if (var5 || var6) {
            const var10: AnimationWrapper | ReturnType<typeof this.field_3340.method_2939> | null = this.field_3340.method_2939();
            if (var10 !== null) {
                (var10 as typeof var10 & { method_1442: (arg0: unknown) => void }).method_1442(arg1);
            }
            if (arg2) {
                this.getSharedVertex8 = this.field_3319;
            }
            (this.field_3340.method_2948 as ((arg0: null) => boolean) & typeof this.field_3340.method_2948)(null);
            if (var5) {
                this.field_3337 = null;
                this.field_3338 = undefined;
            } else {
                if (this.field_3337 === null) {
                    this.field_3337 = new Int32Array(MoveSpeed.field_1507);
                }
                for (let var11 = 0; var11 < MoveSpeed.field_1507; var11++) {
                    this.field_3337[var11] = arg0[var11];
                }
                this.field_3338 = arg3;
            }
        }
    }

    // 780 obf: bootstrap.ux._lqd
    method_2960(this: PathingEntity): void {
        if (this.field_3340.method_2960()) {
            this.field_3337 = null;
        }
        for (let var1 = 0; var1 < this.field_3342.length; var1++) {
            if (this.field_3342[var1] !== undefined && this.field_3342[var1]!.method_1477()) {
                this.field_3342[var1]!.method_607();
                this.field_3342[var1] = undefined;
            }
        }
    }

    // 780 obf: bootstrap.ux._uzg
    method_3043(this: PathingEntity, arg0: number | undefined): void {
        if (this.field_3346 !== this.field_3345) {
            this.method_3044();
        }
        if (arg0 === -1) {
            arg0 = undefined;
        }
        this.field_3346 = arg0;
    }

    // 780 obf: bootstrap.ux._uzj
    method_3044(this: PathingEntity): void {
        if (this.field_3345 !== undefined) {
            (this.field_1457.field_3094.method_2701() as { method_2670: (arg0: number) => void }).method_2670(this.field_3345);
            this.field_3344 = null;
            this.field_3345 = undefined;
        }
    }

    // 780 obf: bootstrap.ux._uzn
    method_2683(this: PathingEntity): boolean {
        if (this.field_3346 === undefined) {
            return false;
        }
        if (this.field_3345 === this.field_3346) {
            return true;
        }
        this.field_3344 = this.field_3312.method_2668(this.field_3346, true, this.field_1457.field_3094.method_2752);
        if (this.field_3344 === null) {
            return false;
        }
        this.field_3345 = this.field_3346;
        this.field_1457.field_3124.method_2778(this.field_3345);
        return true;
    }

    // 780 obf: bootstrap.ux._uzo
    method_2684(this: PathingEntity): unknown {
        return this.field_3344;
    }

    // 780 obf: bootstrap.ux._uzq
    method_3045(this: PathingEntity): number | undefined {
        return this.field_3345;
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(PathingEntity.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}

// 780 obf: bootstrap.ux.d
const method_4627 = (
    arg0: {
        // 780 obf: bootstrap._gyw
        method_2628: (arg0: number, arg1: number, arg2: number) => number;
    },
    arg1: number,
    arg2: number,
    arg3: number,
    arg4: number
) => {
    for (let var1 = arg1 - 1; var1 >= 0; var1--) {
        for (let var2 = arg2 - 1; var2 < arg2 + arg4; var2++) {
            for (let var3 = arg3 - 1; var3 < arg3 + arg4; var3++) {
                const var4 = arg0.method_2628(var1, var2, var3);
                if (var4 === LinkMapConstants.field_3091) {
                    return var1;
                } else if (var4 === -1) {
                    return null;
                }
            }
        }
    }
    return undefined;
};
