import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';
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
import { class_170 } from '../../../unidentified/class_170';
import { class_48 } from '../../../unidentified/class_48';
import { class_76 } from '../../../unidentified/class_76';

// 783 obf: bootstrap.bnf
export interface PathingEntity extends Entity {
    // 783 obf: bootstrap.bnf._uxh
    field_2838: number;

    // 783 obf: bootstrap.bnf._uxi
    method_2372(): unknown;

    // 783 obf: bootstrap.bnf._iep
    method_2373(): number;

    // 783 obf: bootstrap.bnf._hdc
    method_196(): undefined;

    // 783 obf: bootstrap.bnf._nom
    method_1888(): null;

    // 783 obf: bootstrap.bnf._jyb
    method_1887(): null;

    // 783 obf: bootstrap.bnf._noo
    method_1890(): null;

    // 783 obf: bootstrap.bnf._jye
    method_1889(): null;

    // 783 obf: bootstrap.bnf._pce
    method_2374(arg0?: unknown): void;

    // 783 obf: bootstrap.bnf._pcg
    method_2375(): void;

    // 783 obf: bootstrap.bnf._not
    _not(arg0?: unknown, arg1?: unknown): undefined;

    // 783 obf: bootstrap.bnf._ifb
    getDisplayName(): unknown;

    // 783 obf: bootstrap.bnf._ifc
    method_2376(arg0: unknown): void;

    // 783 obf: bootstrap.bnf._uxj
    method_2377(): unknown;

    // 783 obf: bootstrap.bnf._uxk
    method_2378(arg0: unknown): void;

    // 783 obf: bootstrap.bnf._uxm
    method_2379(arg0: string): void;

    // 783 obf: bootstrap.bnf._uxn
    method_2380(arg0: unknown): void;

    // 783 obf: bootstrap.bnf._uxp
    method_2381(arg0: unknown): string | undefined;

    // 783 obf: bootstrap.bnf._uxr
    method_2382(): unknown;

    // 783 obf: bootstrap.bnf._uxt
    method_2383(): number;

    // 783 obf: bootstrap.bnf._uxu
    method_2384(arg0: number): void;

    // 783 obf: bootstrap.bnf._tcj
    method_1862(): number;

    // 783 obf: bootstrap.bnf._uxw
    method_2385(arg0?: unknown): void;

    // 783 obf: bootstrap.bnf._uxy
    method_2386(arg0: number): void;

    // 783 obf: bootstrap.bnf._uag
    method_2287(): boolean;

    // 783 obf: bootstrap.bnf._uae
    method_2387(): boolean;

    // 783 obf: bootstrap.bnf._uya
    method_2388(arg0: Packet, arg1: number): undefined;

    // 783 obf: bootstrap.bnf._uyc
    method_2389(arg0: number): { field_1785: CoordFine; field_2839: number };

    // 783 obf: bootstrap.bnf._uyd
    method_2390(arg0: CoordFine, arg1?: number): void;

    // 783 obf: bootstrap.bnf._uye
    method_2391(): void;

    // 783 obf: bootstrap.bnf._cao
    method_2335(arg0: number): void;

    // 783 obf: bootstrap.bnf._uyf
    method_2392(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number): void;

    // 783 obf: bootstrap.bnf._ik
    method_2018(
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

    // 783 obf: bootstrap.bnf._uyh
    method_2286(): HitmarksAndHeadbars;

    // 783 obf: bootstrap.bnf._uyi
    method_2393(): AnimatedModel;

    // 783 obf: bootstrap.bnf._uyj
    method_2288(): unknown;

    // 783 obf: bootstrap.bnf._uyl
    method_2394(arg0: EntityChatLine | undefined): void;

    // 783 obf: bootstrap.bnf._uyn
    method_2395(): number;

    // 783 obf: bootstrap.bnf._uyo
    method_2396(arg0: number): void;

    // 783 obf: bootstrap.bnf._npj
    method_2397(): number;

    // 783 obf: bootstrap.bnf._uyp
    method_2282(): boolean;

    // 783 obf: bootstrap.bnf._uyr
    method_2398(arg0: boolean): void;

    // 783 obf: bootstrap.bnf._nnr
    method_2285(): null;

    // 783 obf: bootstrap.bnf._uys
    method_2399(arg0: number): void;

    // 783 obf: bootstrap.bnf._nny
    method_2400(): number;

    // 783 obf: bootstrap.bnf._uyt
    method_2401(): unknown;

    // 783 obf: bootstrap.bnf._car
    method_2337(arg0: unknown): void;

    // 783 obf: bootstrap.bnf._cau
    method_2338(arg0: unknown): void;

    // 783 obf: bootstrap.bnf._cav
    method_2339(arg0: unknown, arg1: unknown): void;

    // 783 obf: bootstrap.bnf._cay
    method_2341(arg0: unknown): void;

    // 783 obf: bootstrap.bnf._caw
    method_2340(arg0: number | undefined): void;

    // 783 obf: bootstrap.bnf._cbn
    method_2330(): unknown;

    // 783 obf: bootstrap.bnf._uyu
    method_2402(arg0: number):
        | {
              method_2043: (arg0: unknown, arg1: number) => void;
              method_1350: () => unknown;
              method_68: () => void;
              method_2049: (arg0: number) => unknown;
              method_2050: () => boolean;
          }
        | undefined;

    // 783 obf: bootstrap.bnf._uyw
    method_2403(
        arg0: {
            // 783 obf: bootstrap._ia
            method_2043: (arg0: unknown, arg1: number) => void;

            // 783 obf: bootstrap._hy
            method_1350: () => unknown;

            // 783 obf: bootstrap._it
            method_68: () => void;

            // 783 obf: bootstrap._jd
            method_2049: (arg0: number) => unknown;

            // 783 obf: bootstrap._jc
            method_2050: () => boolean;
        },
        arg1: number
    ): void;

    // 783 obf: bootstrap.bnf._uyy
    method_2404(): void;

    // 783 obf: bootstrap.bnf._uyz
    method_2405(arg0: unknown): void;

    // 783 obf: bootstrap.bnf._uza
    method_2406(): void;

    // 783 obf: bootstrap.bnf._ia
    method_2043(): boolean;

    // 783 obf: bootstrap.bnf._it
    method_68(): void;

    // 783 obf: bootstrap.bnf._uzc
    method_2407(): void;

    // 783 obf: bootstrap.bnf._uzd
    method_2408(arg0: number): boolean;

    // 783 obf: bootstrap.bnf._uzf
    method_2409(arg0: unknown, arg1: Float32Array, arg2: unknown, arg3: unknown, arg4: number): undefined;

    // 783 obf: bootstrap.bnf._is
    method_1647(): void | undefined;

    // 783 obf: bootstrap.bnf._il
    method_1009(arg0: DrawableQueueManager, arg1: unknown, arg2: Float32Array, arg3: unknown, arg4?: number): void;

    // 783 obf: bootstrap.bnf._io
    mainDraw(arg0: unknown, arg1: Float32Array, arg2: unknown, arg3?: number): void;

    // 783 obf: bootstrap.bnf._uzg
    method_2410(arg0: number): void;

    // 783 obf: bootstrap.bnf._uzh
    method_2250(arg0: CoordGrid, arg1: boolean): void;

    // 783 obf: bootstrap.bnf._uzi
    method_2411(arg0: CoordGrid): void;

    // 783 obf: bootstrap.bnf._exz
    method_2412(arg0: CoordFine): void;

    // 783 obf: bootstrap.bnf._uzk
    method_2413(arg0: CoordFine): void;

    // 783 obf: bootstrap.bnf._uzl
    method_2414(): number;

    // 783 obf: bootstrap.bnf._uzn
    method_2415(arg0: number[]): void;

    // 783 obf: bootstrap.bnf._uzo
    method_1988(): boolean;

    // 783 obf: bootstrap.bnf._uzp
    method_2416(): undefined;

    // 783 obf: bootstrap.bnf._uzr
    method_2417(arg0: number, arg1: number, arg2: number, arg3: number): void;

    // 783 obf: bootstrap.bnf._uzt
    method_2418(arg0: number[], arg1: number, arg2: number, arg3: number, arg4: boolean): void;

    // 783 obf: bootstrap.bnf._uzv
    method_2419(arg0: number, arg1: number | undefined): undefined;

    // 783 obf: bootstrap.bnf._uzx
    method_2420(arg0: number): undefined;

    // 783 obf: bootstrap.bnf._uzy
    method_2421(): undefined;

    // 783 obf: bootstrap.bnf._uzz
    method_2422(arg0: CoordFine, arg1: boolean): undefined;

    // 783 obf: bootstrap.bnf._vab
    method_2423(arg0: number): void;

    // 783 obf: bootstrap.bnf._vac
    method_2424(): void;

    // 783 obf: bootstrap.bnf._fsm
    method_1663(): number;

    // 783 obf: bootstrap.bnf._vae
    method_2425(): number;

    // 783 obf: bootstrap.bnf._ubj
    method_2426(): boolean;

    // 783 obf: bootstrap.bnf._vag
    method_2427(arg0: number[], arg1: unknown, arg2: unknown): void;

    // 783 obf: bootstrap.bnf._vah
    method_2428(arg0: number[], arg1: unknown, arg2: unknown): void;

    // 783 obf: bootstrap.bnf._vaj
    method_2429(arg0: number[], arg1: unknown, arg2: boolean, arg3: unknown): undefined;

    // 783 obf: bootstrap.bnf._lph
    method_2078(): void;

    // 783 obf: bootstrap.bnf._vak
    method_2430(arg0: number | undefined): void;

    // 783 obf: bootstrap.bnf._vap
    method_2431(): void;

    // 783 obf: bootstrap.bnf._vat
    method_2432(): boolean;

    // 783 obf: bootstrap.bnf._vau
    method_2433(): unknown;

    // 783 obf: bootstrap.bnf._vav
    method_2434(): number | undefined;
    // 783 obf: bootstrap.bnf._hk
    field_2814: {
        field_1694: { method_2435: () => unknown; method_2436: unknown };
        field_2052: {
            method_2019(arg0: typeof Js5ConfigGroup_.field_1126.field_634, arg1: number): ObjType | null;
            method_2019(arg0: number, arg1: number): unknown;
        };
        field_2517: unknown;
        field_1693: { method_1746: () => number; getGraphicsDefaults: () => { method_1678: () => unknown } };
        method_1744: () => { method_1748: () => unknown };
        field_159: unknown;
        sceneManager: { method_1745: () => { method_2437: () => { method_1444: unknown } } };
        field_1691: { method_1701: (arg0: unknown) => void };
        field_2840: { method_2438: (arg0: number | undefined) => void };
    };
    // 783 obf: bootstrap.bnf._uvj
    field_2841: { method_2439: (arg0: number | undefined, arg1: boolean, arg2: unknown) => unknown };
    // 783 obf: bootstrap.bnf.slotID
    slotID: number;
    // 783 obf: bootstrap.bnf._bdv
    field_2586: unknown;
    // 783 obf: bootstrap.bnf._uvl
    field_2842: unknown;
    // 783 obf: bootstrap.bnf._uvn
    field_2843: string | undefined;
    // 783 obf: bootstrap.bnf._uvp
    field_2844: unknown;
    // 783 obf: bootstrap.bnf._uvq
    field_2845: unknown;
    // 783 obf: bootstrap.bnf._kgh
    field_2318: number;
    // 783 obf: bootstrap.bnf._bmz
    tileUnit: number;
    // 783 obf: bootstrap.bnf._uvr
    field_2846: number;
    // 783 obf: bootstrap.bnf._uvt
    field_2847: number;
    // 783 obf: bootstrap.bnf._uvv
    field_2848: Float32Array;
    // 783 obf: bootstrap.bnf._uvw
    field_2849: ArrayQueue;
    // 783 obf: bootstrap.bnf._uvy
    field_2850: number;
    // 783 obf: bootstrap.bnf._fct
    field_2851: number;
    // 783 obf: bootstrap.bnf._uwa
    field_2852: { field_1785: CoordFine; field_2839: number }[];
    // 783 obf: bootstrap.bnf._tao
    field_1855: number;
    // 783 obf: bootstrap.bnf._uwc
    field_2853: number[];
    // 783 obf: bootstrap.bnf._uwd
    field_2854: number;
    // 783 obf: bootstrap.bnf._uwf
    field_2855: number[];
    // 783 obf: bootstrap.bnf._uwg
    field_2856: number;
    // 783 obf: bootstrap.bnf._uwh
    field_2857: number;
    // 783 obf: bootstrap.bnf._bqh
    field_1249: Float32Array;
    // 783 obf: bootstrap.bnf._fnl
    field_2575: Float32Array | number[] | undefined;
    // 783 obf: bootstrap.bnf._fnm
    field_2576: Float32Array;
    // 783 obf: bootstrap.bnf._uwj
    field_2858: boolean;
    // 783 obf: bootstrap.bnf._uwk
    field_2859: Float32Array;
    // 783 obf: bootstrap.bnf._uwl
    field_2860: HitmarksAndHeadbars;
    // 783 obf: bootstrap.bnf._uwn
    field_2861: { method_2307: () => unknown } | undefined;
    // 783 obf: bootstrap.bnf._uwo
    field_2862: number;
    // 783 obf: bootstrap.bnf._uwq
    field_2863: boolean;
    // 783 obf: bootstrap.bnf._uws
    getSharedVertex3: boolean;
    // 783 obf: bootstrap.bnf._foe
    lightSources: PointLightList;
    // 783 obf: bootstrap.bnf._uwt
    field_2864: number;
    // 783 obf: bootstrap.bnf._uwv
    field_2865: {
        method_2347: () => number;
        method_2348: () => number;
        method_2349: () => number;
        method_2350: () => number;
        method_2351: () => number;
        method_2352: () => number;
        method_2353: () => number;
        method_2354: unknown;
        method_2355: unknown;
        method_2356: unknown;
        method_2357: unknown;
        method_2358: () => number;
        method_2359: unknown;
        method_2360: unknown;
        method_2361: unknown;
        method_2362: () => number;
        method_2363: unknown;
        method_2364: unknown;
        method_2365: unknown;
        method_2366: unknown;
        method_2367: unknown;
        method_2368: unknown;
        method_2369: unknown;
        method_2370: unknown;
        method_2371: unknown;
        method_1663: () => number;
    } | null;
    // 783 obf: bootstrap.bnf._uwx
    getSharedVertex6: Int32Array | null;
    // 783 obf: bootstrap.bnf._uwz
    field_2866: unknown;
    // 783 obf: bootstrap.bnf._uxa
    getSharedVertex8: number;
    // 783 obf: bootstrap.bnf._uxb
    field_2867: number;
    // 783 obf: bootstrap.bnf._fnv
    field_2581: AnimatedModel;
    // 783 obf: bootstrap.bnf._foa
    field_1252: unknown;
    // 783 obf: bootstrap.bnf._prw
    field_2868: FacingController;
    // 783 obf: bootstrap.bnf._uxc
    field_2869: (
        | {
              method_2043: (arg0: unknown, arg1: number) => void;
              method_1350: () => unknown;
              method_68: () => void;
              method_2049: (arg0: number) => unknown;
              method_2050: () => boolean;
          }
        | undefined
    )[];
    // 783 obf: bootstrap.bnf._uxe
    field_2870: boolean;
    // 783 obf: bootstrap.bnf._uxf
    field_2871: unknown;
    // 783 obf: bootstrap.bnf._vas
    field_2872: number | undefined;
    // 783 obf: bootstrap.bnf._van
    field_2873: number | undefined;
    // 783 obf: bootstrap.bnf._fnr
    field_2354: boolean;
}

// 783 obf: bootstrap.bnf

// Candidate method: _il = gatherDrawCommands
// Candidate method: _it = destroy

// 783 obf: bootstrap.bnf.e
const field_5574 = -1;
// 783 obf: bootstrap.bnf.a
const field_5575 = new Float32Array([0, 1, 0]);
// 783 obf: bootstrap.bnf.b
const field_5576 = new CoordGrid();
// 783 obf: bootstrap.bnf.h
const field_5577 = CoordFine();
// 783 obf: bootstrap.bnf.f
const field_5578 = vec3.create();
// 783 obf: bootstrap.bnf.g
const field_5579 = vec3.create();
// 783 obf: bootstrap.bnf.d
const field_5580 = quat4.create();

// 783 obf: bootstrap.bnf.<init>
// 783 obf: bootstrap.bnf
export const PathingEntity = function PathingEntityInitializer(
    this: PathingEntity,
    arg0: {
        // 783 obf: bootstrap.node
        node: unknown;
        // 783 obf: bootstrap.parent
        parent: unknown;
        // 783 obf: bootstrap._csr
        world: unknown;
        // 783 obf: bootstrap._fpn
        field_83: number;
        // 783 obf: bootstrap.level
        level: number;
        // 783 obf: bootstrap._hk
        field_2814: unknown;
        // 783 obf: bootstrap.slotID
        slotID: number;
    }
): void {
    this.field_2814;
    this.field_2841;
    this.slotID = -1;
    if (arg0.node !== undefined && arg0.parent !== undefined && arg0.world !== undefined && arg0.field_83 !== undefined && arg0.level !== undefined && arg0.field_2814 !== undefined && arg0.slotID !== undefined) {
        BrowserRuntime.method_16(this, Entity, arg0.node, arg0.parent, arg0.world, arg0.field_83, arg0.level);
        this.field_2814 = arg0.field_2814 as {
            field_1694: { method_2435: () => unknown; method_2436: unknown };
            field_2052: {
                method_2019(arg0: typeof Js5ConfigGroup_.field_1126.field_634, arg1: number): ObjType | null;
                method_2019(arg0: number, arg1: number): unknown;
            };
            field_2517: unknown;
            field_1693: { method_1746: () => number; getGraphicsDefaults: () => { method_1678: () => unknown } };
            method_1744: () => { method_1748: () => unknown };
            field_159: unknown;
            sceneManager: { method_1745: () => { method_2437: () => { method_1444: unknown } } };
            field_1691: { method_1701: (arg0: unknown) => void };
            field_2840: { method_2438: (arg0: number | undefined) => void };
        };
        this.field_2841 = this.field_2814.field_1694.method_2435() as {
            method_2439: (arg0: number | undefined, arg1: boolean, arg2: unknown) => unknown;
        };
        this.slotID = arg0.slotID;
    } else {
        throw new Error('1752 ');
    }
    this.field_2586 = undefined;
    this.field_2842 = undefined;
    this.field_2843 = undefined;
    this.field_2844 = undefined;
    this.field_2845 = (class_76 as ((arg0: { entity: PathingEntity }) => class_76) & typeof class_76)({
        entity: this
    });
    this.field_2318 = 0;
    this.tileUnit = 1;
    this.field_2846 = 0;
    this.field_2847 = 0;
    this.field_2848 = new Float32Array(4);
    this.field_2849 = new ArrayQueue(false);
    this.field_2850 = 10;
    this.field_2851 = 0;
    this.field_2852 = new Array<{ field_1785: CoordFine; field_2839: number }>();
    this.field_1855;
    this.field_2853 = [0, 0, 0];
    this.field_2854 = -1;
    this.field_2855 = [0, 0, 0];
    this.field_2856 = -1;
    this.field_2857 = 0;
    this.field_1249 = mat3_.create();
    this.field_2575 = undefined;
    this.field_2576 = mat4.create();
    this.field_2858 = false;
    this.field_2859 = mat4.create();
    this.field_2860 = new (HitmarksAndHeadbars as (new (arg0: unknown) => HitmarksAndHeadbars) & typeof HitmarksAndHeadbars)(
        this.field_2814
    );
    this.field_2861 = undefined;
    this.field_2862 = field_5574;
    this.field_2863 = false;
    this.getSharedVertex3 = true;
    this.lightSources = new PointLightList(undefined, PointLightConstants.field_848);
    this.field_2864 = -1;
    this.field_2865 = null;
    this.getSharedVertex6 = null;
    this.field_2866 = undefined;
    this.getSharedVertex8 = 0;
    this.field_2867 = 0;
    this.field_2581 = new (
        AnimatedModel as (new (
            arg0: { method_2019: (arg0: number, arg1: number) => unknown },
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
    )(this.field_2814.field_2052, this.field_2814.field_2517, undefined, undefined, this.method_2018, this, undefined);
    this.field_1252 = null;
    this.field_2868 = (FacingController as ((arg0: unknown) => FacingController) & typeof FacingController)(this.field_2814);
    this.field_2869 = new Array<
        | {
              method_2043: (arg0: unknown, arg1: number) => void;
              method_1350: () => unknown;
              method_68: () => void;
              method_2049: (arg0: number) => unknown;
              method_2050: () => boolean;
          }
        | undefined
    >(class_48.field_2821);
    this.method_2335(class_170.field_2493 * class_170.field_2494);
    this.method_1642(new Capsule({ empty: true }));
    this.method_2390(CoordFine(0, 0, 0, 0));
    this.field_2870 = true;
    this.field_2871 = null;
    this.field_2872;
    this.field_2873;
    this.field_2354 = false;
} as {
    // 783 obf: bootstrap.bnf.<init>
    new (arg0: {
        // 783 obf: bootstrap.node
        node: unknown;
        // 783 obf: bootstrap.parent
        parent: unknown;
        // 783 obf: bootstrap._csr
        world: unknown;
        // 783 obf: bootstrap._fpn
        field_83: number;
        // 783 obf: bootstrap.level
        level: number;
        // 783 obf: bootstrap._hk
        field_2814: unknown;
        // 783 obf: bootstrap.slotID
        slotID: number;
    }): PathingEntity;

    // 783 obf: bootstrap.bnf.<init>
    (
        this: PathingEntity,
        arg0: {
            // 783 obf: bootstrap.node
            node: unknown;
            // 783 obf: bootstrap.parent
            parent: unknown;
            // 783 obf: bootstrap._csr
            world: unknown;
            // 783 obf: bootstrap._fpn
            field_83: number;
            // 783 obf: bootstrap.level
            level: number;
            // 783 obf: bootstrap._hk
            field_2814: unknown;
            // 783 obf: bootstrap.slotID
            slotID: number;
        }
    ): void;
    // 783 obf: bootstrap.bnf.prototype
    prototype: Pick<
        PathingEntity,
        | 'field_2838'
        | 'method_2372'
        | 'method_2373'
        | 'method_196'
        | 'method_1888'
        | 'method_1887'
        | 'method_1890'
        | 'method_1889'
        | 'method_2374'
        | 'method_2375'
        | '_not'
        | 'getDisplayName'
        | 'method_2376'
        | 'method_2377'
        | 'method_2378'
        | 'method_2379'
        | 'method_2380'
        | 'method_2381'
        | 'method_2382'
        | 'method_2383'
        | 'method_2384'
        | 'method_1862'
        | 'method_2385'
        | 'method_2386'
        | 'method_2287'
        | 'method_2387'
        | 'method_2388'
        | 'method_2389'
        | 'method_2390'
        | 'method_2391'
        | 'method_2335'
        | 'method_2392'
        | 'method_2018'
        | 'method_2286'
        | 'method_2393'
        | 'method_2288'
        | 'method_2394'
        | 'method_2395'
        | 'method_2396'
        | 'method_2397'
        | 'method_2282'
        | 'method_2398'
        | 'method_2285'
        | 'method_2399'
        | 'method_2400'
        | 'method_2401'
        | 'method_2337'
        | 'method_2338'
        | 'method_2339'
        | 'method_2341'
        | 'method_2340'
        | 'method_2330'
        | 'method_2402'
        | 'method_2403'
        | 'method_2404'
        | 'method_2405'
        | 'method_2406'
        | 'method_2043'
        | 'method_68'
        | 'method_2407'
        | 'method_2408'
        | 'method_2409'
        | 'method_1647'
        | 'method_1009'
        | 'mainDraw'
        | 'method_2410'
        | 'method_2250'
        | 'method_2411'
        | 'method_2412'
        | 'method_2413'
        | 'method_2414'
        | 'method_2415'
        | 'method_1988'
        | 'method_2416'
        | 'method_2417'
        | 'method_2418'
        | 'method_2419'
        | 'method_2420'
        | 'method_2421'
        | 'method_2422'
        | 'method_2423'
        | 'method_2424'
        | 'method_1663'
        | 'method_2425'
        | 'method_2426'
        | 'method_2427'
        | 'method_2428'
        | 'method_2429'
        | 'method_2078'
        | 'method_2430'
        | 'method_2431'
        | 'method_2432'
        | 'method_2433'
        | 'method_2434'
    >;
};
BrowserRuntime.method_15(Entity, PathingEntity);

// 783 obf: bootstrap.bnf._uxh
if (!Reflect.set(PathingEntity.prototype, 'field_2838', field_5574)) {
    throw new TypeError('Cannot write property field_2838');
}
// 783 obf: bootstrap.bnf
class PathingEntityMethods {
    // 783 obf: bootstrap.bnf._uxi
    method_2372(this: PathingEntity): unknown {
        return this.field_2814;
    }

    // 783 obf: bootstrap.bnf._iep
    method_2373(this: PathingEntity): number {
        return this.slotID;
    }

    // 783 obf: bootstrap.bnf._hdc
    method_196(): undefined {
        return undefined;
    }

    // 783 obf: bootstrap.bnf._nom
    method_1888(): null {
        return null;
    }

    // 783 obf: bootstrap.bnf._jyb
    method_1887(): null {
        return null;
    }

    // 783 obf: bootstrap.bnf._noo
    method_1890(): null {
        return null;
    }

    // 783 obf: bootstrap.bnf._jye
    method_1889(): null {
        return null;
    }

    // 783 obf: bootstrap.bnf._pce
    method_2374(arg0?: unknown): void {}

    // 783 obf: bootstrap.bnf._pcg
    method_2375(): void {}

    // 783 obf: bootstrap.bnf._not
    _not(arg0?: unknown, arg1?: unknown): undefined {
        return undefined;
    }

    // 783 obf: bootstrap.bnf._ifb
    getDisplayName(this: PathingEntity): unknown {
        return this.field_2586;
    }

    // 783 obf: bootstrap.bnf._ifc
    method_2376(this: PathingEntity, arg0: string): void {
        this.field_2586 = arg0;
    }

    // 783 obf: bootstrap.bnf._uxj
    method_2377(this: PathingEntity): unknown {
        return this.field_2842;
    }

    // 783 obf: bootstrap.bnf._uxk
    method_2378(this: PathingEntity, arg0: unknown): void {
        this.field_2842 = arg0;
    }

    // 783 obf: bootstrap.bnf._uxm
    method_2379(this: PathingEntity, arg0: string): void {
        this.field_2843 = arg0;
    }

    // 783 obf: bootstrap.bnf._uxn
    method_2380(this: PathingEntity, arg0: unknown): void {
        this.field_2844 = arg0;
    }

    // 783 obf: bootstrap.bnf._uxp
    method_2381(this: PathingEntity, arg0: boolean): string | undefined {
        let var1 = '';
        if (this.field_2843 !== undefined) {
            var1 = this.field_2843;
        }
        if (arg0) {
            var1 += this.field_2586;
        } else {
            var1 += this.field_2842;
        }
        if (this.field_2844 !== undefined) {
            var1 += this.field_2844;
        }
        return var1;
    }

    // 783 obf: bootstrap.bnf._uxr
    method_2382(this: PathingEntity): unknown {
        return this.field_2845;
    }

    // 783 obf: bootstrap.bnf._uxt
    method_2383(this: PathingEntity): number {
        return this.field_2318;
    }

    // 783 obf: bootstrap.bnf._uxu
    method_2384(this: PathingEntity, arg0: number): void {
        this.field_2318 = arg0;
    }

    // 783 obf: bootstrap.bnf._tcj
    method_1862(this: PathingEntity): number {
        return this.tileUnit;
    }

    // 783 obf: bootstrap.bnf._uxw
    method_2385(this: PathingEntity, arg0?: unknown): void {
        this.field_2848[3] = 1;
    }

    // 783 obf: bootstrap.bnf._uxy
    method_2386(this: PathingEntity, arg0: number): void {
        this.field_2848[3] = -1;
        this.field_2846 = Date.now();
        this.field_2847 = arg0;
    }

    // 783 obf: bootstrap.bnf._uag
    method_2287(): boolean {
        return false;
    }

    // 783 obf: bootstrap.bnf._uae
    method_2387(): boolean {
        return false;
    }

    // 783 obf: bootstrap.bnf._uya
    method_2388(this: PathingEntity, arg0: Packet, arg1: number): undefined {
        if (arg1 === 0) {
            return;
        }
        const var1 = arg0.getPos();
        let var2 = undefined;
        let var3 = 0;
        if (this.field_2849.method_429() === 0) {
            var2 = this._not(arg0, undefined);
            var3 = arg0.getPos() - var1;
        }
        if (var2 !== undefined || this.field_2849.method_429() !== 0) {
            const var4 = new Packet(undefined, arg0.getData().slice(var1, var1 + arg1)) as Packet & {
                state: undefined;
            };
            var4.state = var2;
            var4.setPos(var3);
            this.field_2849.method_2344(var4);
            arg0.setPos(var1 + arg1);
        }
    }

    // 783 obf: bootstrap.bnf._uyc
    method_2389(this: PathingEntity, arg0: number): { field_1785: CoordFine; field_2839: number } {
        return this.field_2852[arg0];
    }

    // 783 obf: bootstrap.bnf._uyd
    method_2390(this: PathingEntity, arg0: CoordFine, arg1?: number): void {
        if (this.field_2851 < this.field_2850) {
            this.field_2851++;
        } else {
            for (let var1 = 0; var1 < this.field_2851 - 1; var1++) {
                this.field_2852[var1] = this.field_2852[var1 + 1];
            }
        }
        (this.field_2852[this.field_2851 - 1] as
            { field_1785: CoordFine; field_2839: number } | { field_1785: CoordFine; field_2839: number | undefined }) = {
            field_1785: CoordFine(arg0),
            field_2839: arg1
        };
        this.method_2078();
    }

    // 783 obf: bootstrap.bnf._uye
    method_2391(this: PathingEntity): void {
        this.field_2852.splice(0, 1);
        this.field_2851--;
        if (this.getSharedVertex8 > 0) {
            this.getSharedVertex8--;
        }
    }

    // 783 obf: bootstrap.bnf._cao
    method_2335(this: PathingEntity, arg0: number): void {
        this.field_1855 = arg0;
        this.field_2868.method_2335(arg0);
    }

    // 783 obf: bootstrap.bnf._uyf
    method_2392(
        this: PathingEntity,
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: number
    ): void {
        const var1 = this.field_2814.field_1693.method_1746();
        this.field_2853[0] = arg0 * MapConstants.field_1586;
        this.field_2853[2] = arg1 * MapConstants.field_1586;
        this.field_2855[0] = arg2 * MapConstants.field_1586;
        this.field_2855[2] = arg3 * MapConstants.field_1586;
        this.field_2854 = arg4 + var1;
        this.field_2856 = arg5 + var1;
        this.field_2857 = arg6;
        let var2: Float32Array;
        if (this.field_2851 === 0) {
            this.method_745(field_5578);
            var2 = field_5578;
        } else {
            var2 = this.field_2852[this.field_2852.length - 1].field_1785.field_1452;
            this.field_2852.splice(0, this.field_2852.length - 1);
            this.field_2851 = 1;
        }
        this.field_2853[0] += var2[0];
        this.field_2853[2] += var2[2];
        this.field_2855[0] += var2[0];
        this.field_2855[2] += var2[2];
        this.getSharedVertex8 = 0;
    }

    // 783 obf: bootstrap.bnf._ik
    method_2018(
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
            if (this.field_2814 === undefined) {
                return;
            }
            const var1 = this.field_2814.method_1744();
            if (var1.method_1748() !== this) {
                return;
            }
        }
        const var2 = (
            SoundSystem.method_1624 as ((
                arg0: number,
                arg1: number,
                arg2: number,
                arg3: number,
                arg4: number,
                arg5: PathingEntity,
                arg6: number,
                arg7: { field_1489: number; maxDistance: number },
                arg8: number[],
                arg9: number,
                arg10: number
            ) => { method_1396: () => number } | undefined) &
                typeof SoundSystem.method_1624
        )(
            SoundType.field_1480,
            arg0,
            arg1,
            arg3 != -1 ? (arg2 * arg3) / 100 : arg2,
            SubBussType.field_1458,
            this,
            arg4 > 0 ? SoundShape.field_1560 : SoundShape.field_1564,
            {
                field_1489: 0,
                maxDistance: arg4
            },
            (this.method_1337() as { method_1432: () => number[] }).method_1432(),
            this.method_1628(),
            arg8
        );
        if (var2 !== undefined) {
            (var2 as typeof var2 & { start: () => void }).start();
            (this.method_1668 as ((arg0: unknown) => void) & typeof this.method_1668)(var2);
        }
    }

    // 783 obf: bootstrap.bnf._uyh
    method_2286(this: PathingEntity): HitmarksAndHeadbars {
        return this.field_2860;
    }

    // 783 obf: bootstrap.bnf._uyi
    method_2393(this: PathingEntity): AnimatedModel {
        return this.field_2581;
    }

    // 783 obf: bootstrap.bnf._uyj
    method_2288(this: PathingEntity): unknown {
        if ((this as PathingEntity & { method_2440: unknown }).method_2440 === undefined || !(this as PathingEntity & { method_2440: () => unknown }).method_2440()) {
            return this.field_2861;
        }
    }

    // 783 obf: bootstrap.bnf._uyl
    method_2394(this: PathingEntity, arg0: { method_2307: () => unknown } | undefined): void {
        this.field_2861 = arg0;
    }

    // 783 obf: bootstrap.bnf._uyn
    method_2395(this: PathingEntity): number {
        return this.field_2862;
    }

    // 783 obf: bootstrap.bnf._uyo
    method_2396(this: PathingEntity, arg0: number): void {
        this.field_2862 = arg0;
    }

    // 783 obf: bootstrap.bnf._npj
    method_2397(): number {
        return field_5574;
    }

    // 783 obf: bootstrap.bnf._uyp
    method_2282(this: PathingEntity): boolean {
        return this.field_2863;
    }

    // 783 obf: bootstrap.bnf._uyr
    method_2398(this: PathingEntity, arg0: boolean): void {
        this.field_2863 = arg0;
    }

    // 783 obf: bootstrap.bnf._nnr
    method_2285(): null {
        return null;
    }

    // 783 obf: bootstrap.bnf._uys
    method_2399(this: PathingEntity, arg0: number): void {
        this.field_2864 = arg0;
        this.field_2865 = null;
    }

    // 783 obf: bootstrap.bnf._nny
    method_2400(this: PathingEntity): number {
        return this.field_2864;
    }

    // 783 obf: bootstrap.bnf._uyt
    method_2401(this: PathingEntity): unknown {
        return this.field_2865;
    }

    // 783 obf: bootstrap.bnf._car
    method_2337(this: PathingEntity, arg0: number | undefined): void {
        this.field_2868.method_2337(arg0);
    }

    // 783 obf: bootstrap.bnf._cau
    method_2338(this: PathingEntity, arg0: number): void {
        this.field_2868.method_2338(arg0);
    }

    // 783 obf: bootstrap.bnf._cav
    method_2339(this: PathingEntity, arg0: number, arg1: number): void {
        this.field_2868.method_2339(arg0, arg1);
    }

    // 783 obf: bootstrap.bnf._cay
    method_2341(this: PathingEntity, arg0: number): void {
        this.field_2868.method_2341(arg0);
    }

    // 783 obf: bootstrap.bnf._caw
    method_2340(this: PathingEntity, arg0: number | undefined): void {
        this.field_2868.method_2340(arg0);
    }

    // 783 obf: bootstrap.bnf._cbn
    method_2330(this: PathingEntity): number {
        return this.field_2868.method_2330();
    }

    // 783 obf: bootstrap.bnf._uyu
    method_2402(
        this: PathingEntity,
        arg0: number
    ):
        | {
              method_2043: (arg0: unknown, arg1: number) => void;
              method_1350: () => unknown;
              method_68: () => void;
              method_2049: (arg0: number) => unknown;
              method_2050: () => boolean;
          }
        | undefined {
        return this.field_2869[arg0];
    }

    // 783 obf: bootstrap.bnf._uyw
    method_2403(
        this: PathingEntity,
        arg0: {
            // 783 obf: bootstrap._ia
            method_2043: (arg0: unknown, arg1: number) => void;

            // 783 obf: bootstrap._hy
            method_1350: () => unknown;

            // 783 obf: bootstrap._it
            method_68: () => void;

            // 783 obf: bootstrap._jd
            method_2049: (arg0: number) => unknown;

            // 783 obf: bootstrap._jc
            method_2050: () => boolean;
        },
        arg1: number
    ): void {
        if (arg1 < 0 || arg1 >= class_48.field_2821) {
            throw new Error('1753 ' + arg1);
        }
        this.field_2869[arg1] = arg0;
    }

    // 783 obf: bootstrap.bnf._uyy
    method_2404(this: PathingEntity): void {
        this.field_2865 = null;
        this.getSharedVertex6 = null;
        this.field_2866 = undefined;
        this.field_2581.method_2067();
    }

    // 783 obf: bootstrap.bnf._uyz
    method_2405(this: PathingEntity, arg0: number): void {
        for (let var1 = 0; var1 < this.field_2869.length; var1++) {
            if (this.field_2869[var1] !== undefined) {
                this.field_2869[var1]!.method_2043(arg0, this.getSharedVertex8);
                if (this.field_2869[var1]!.method_1350()) {
                    this.field_2869[var1]!.method_68();
                    this.field_2869[var1] = undefined;
                }
            }
        }
    }

    // 783 obf: bootstrap.bnf._uza
    method_2406(this: PathingEntity): void {
        let var1 = this.field_2849.method_2346();
        while (var1 !== undefined) {
            (var1 as typeof var1 & { state: unknown }).state = this._not(var1, (var1 as typeof var1 & { state: unknown }).state);
            if ((var1 as typeof var1 & { state: unknown }).state === undefined) {
                this.field_2849.method_2345();
                var1 = this.field_2849.method_2346();
            } else {
                break;
            }
        }
    }

    // 783 obf: bootstrap.bnf._ia
    method_2043(this: PathingEntity): boolean {
        const var1 = this.field_2814.field_1693.method_1746();
        this.field_2862 = field_5574;
        if (this.method_1650()) {
            this.field_2862 = this.method_2397();
        }
        const var2 = this.method_1888();
        const var3 = this.method_1887();
        if (var2 === undefined) {
            return true;
        }
        if (var2 === null) {
            return false;
        }
        const var4 = this.field_2581.method_2055();
        const var5 = var4 !== null && var4.method_921();
        if (var5) {
            this.method_2374(var4);
        }
        const var6 = this.field_2581.method_2056();
        const var7 = (
            this.field_2581.method_2043 as ((arg0: number, arg1: unknown, arg2: unknown, arg3: typeof var3) => boolean) &
                typeof this.field_2581.method_2043
        )(var1, this.field_2814.field_159, var2, var3);
        const var8 = this.field_2581.method_2055() !== null || this.field_2581.method_2057();
        if (!var8) {
            this.method_2375();
        } else {
            this.method_2374(var6);
        }
        this.method_2405(var1);
        if (this.field_2865 === null && this.method_2400() !== -1) {
            this.field_2865 = this.field_2814.field_2052.method_2019(Js5ConfigGroup_.field_1138.field_634, this.method_2400()) as {
                method_2347: () => number;
                method_2348: () => number;
                method_2349: () => number;
                method_2350: () => number;
                method_2351: () => number;
                method_2352: () => number;
                method_2353: () => number;
                method_2354: unknown;
                method_2355: unknown;
                method_2356: unknown;
                method_2357: unknown;
                method_2358: () => number;
                method_2359: unknown;
                method_2360: unknown;
                method_2361: unknown;
                method_2362: () => number;
                method_2363: unknown;
                method_2364: unknown;
                method_2365: unknown;
                method_2366: unknown;
                method_2367: unknown;
                method_2368: unknown;
                method_2369: unknown;
                method_2370: unknown;
                method_2371: unknown;
                method_1663: () => number;
            } | null;
            if (this.field_2865 === null) {
                return false;
            }
            this.method_2407();
        }
        if (this.field_2861 !== undefined && Date.now() > (this.field_2861.method_2307() as number)) {
            this.field_2861 = undefined;
        }
        if (!var7) {
            return false;
        }
        return true;
    }

    // 783 obf: bootstrap.bnf._it
    method_68(this: PathingEntity): void {
        this.method_1665();
        (this as PathingEntity & { method_2067: () => void }).method_2067();
        this.field_2581.method_68();
        this.field_1252 = null;
        for (let var1 = 0; var1 < this.field_2869.length; var1++) {
            if (this.field_2869[var1] !== undefined) {
                this.field_2869[var1]!.method_68();
                this.field_2869[var1] = undefined;
            }
        }
        (this.method_1337() as { method_1446: () => void }).method_1446();
    }

    // 783 obf: bootstrap.bnf._uzc
    method_2407(this: PathingEntity): void {
        const var1 = this.field_2581.method_2051();
        if (this.field_2865 !== null && this.field_2865.method_2347() !== -1 && (var1 === null || !var1.method_2040())) {
            this.field_2581.method_2065(this.field_2865.method_2347(), true);
        }
        if (this.field_2865 !== null && this.field_2865.method_2347() === -1) {
            this.field_2581.field_2519 = null;
        }
    }

    // 783 obf: bootstrap.bnf._uzd
    method_2408(this: PathingEntity, arg0: number): boolean {
        return this.field_2854 > arg0 || this.field_2856 > arg0;
    }

    // 783 obf: bootstrap.bnf._uzf
    method_2409(this: PathingEntity, arg0: unknown, arg1: Float32Array, arg2: unknown, arg3: unknown, arg4: number): undefined {
        if (arg0 !== null && (arg0 === undefined || this.method_1649(arg0))) {
            const var1 = this.field_2581.method_2063();
            if (var1 === null || var1 === undefined || ((this as PathingEntity & { method_2284: unknown }).method_2284 !== undefined && (this as PathingEntity & { method_2284: () => boolean }).method_2284() === true)) {
                this.method_1651(false);
                return;
            }
            if ((this.method_1632() as { method_2441: () => unknown }).method_2441()) {
                this.method_1651(false);
                return;
            }
            if (var1.method_1297() === 0) {
                this.method_1651(false);
                return;
            }
            if (this.field_2575 !== undefined) {
                mat4.method_598(arg1, this.field_2575, this.field_2576);
                this.field_2858 = true;
            } else {
                this.field_2858 = false;
            }
            const var2 = this.field_2858 ? this.field_2576 : arg1;
            mat4.method_610(var2, this.field_1249);
            this.field_1252 = this.method_2426() ? this.field_2581.method_2072(arg4, this.getSharedVertex8) : null;
            if (this.field_2581.method_2055() === null && !this.field_2581.method_2057() && !this.method_2408(arg4)) {
                this.getSharedVertex6 = null;
                this.field_2866 = undefined;
            }
            this.field_2581.method_2075(var2);
            const var3 = this.method_1641();
            if (var3 !== undefined) {
                const var4 = (this.method_1632() as { method_1969: () => unknown }).method_1969();
                const var5 = (
                    this.method_1337() as {
                        method_1438: () => {
                            method_1260: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: {} | null) => unknown;
                        };
                    }
                )
                    .method_1438()
                    .method_1260(arg3, arg2, (var4 as { width: unknown }).width, (var4 as { height: unknown }).height, var3);
                (this.method_1644 as ((arg0: typeof var5) => void) & typeof this.method_1644)(var5);
                if (var5) {
                    (this.method_1632() as { method_1970: (arg0: PathingEntity) => void }).method_1970(this);
                }
            }
            if (this.field_2848[3] < 0) {
                this.field_2848[3] = Math.min(0, -(1 - (Date.now() - this.field_2846) / this.field_2847));
            }
            this.method_1647();
            this.method_1651(true);
        } else if (!this.method_1650()) {
            return;
        }

        if (this.getSharedVertex3) {
            this.method_2420(arg4);
        }
        if (this.field_2870) {
            this.method_2421();
        }
        if (arg0 !== undefined) {
            if (this.field_2862 === field_5574 || this.field_2863) {
                this.method_1653(false);
                return;
            }
            const var6 = EffectManager.method_1055();
            const var7 = var6!.method_707(EffectId.field_370);
            if (var7) {
                const var8 = var6!.method_642(EffectId.field_370);
                let var9 = var8.field_1189;
                if (this.field_2814 !== undefined) {
                    const var10 = this.field_2814.method_1744();
                    if (var10.method_1748() === this) {
                        var9 = var8.field_1187;
                    }
                }
                if (var8.method_991() < var9) {
                    this.method_1653(false);
                    return;
                }
            }
            this.method_1653(true);
        }
    }

    // 783 obf: bootstrap.bnf._is
    method_1647(this: PathingEntity): void | undefined {
        let var1 = 0;
        if (this.field_2581 !== null) {
            if (this.field_2581.method_1094()) {
                this.method_1646(DrawableSortFlags.field_2290);
                return;
            }
            if (this.field_2581.method_2059() !== null) {
                var1 |= DrawableSortFlags.field_2289;
            }
        }
        if (this.field_2848[3] < 0) {
            this.method_1646(DrawableSortFlags.field_2290);
            return;
        }
        const var2 = this.field_2581.method_2063();
        if (var2!.method_1302()) {
            var1 |= DrawableSortFlags.field_2289;
        }
        if (var2!.method_1303()) {
            var1 |= DrawableSortFlags.field_2287;
        }
        this.method_1646(var1);
    }

    // 783 obf: bootstrap.bnf._il
    method_1009(this: PathingEntity, arg0: DrawableQueueManager, arg1: unknown, arg2: Float32Array, arg3: unknown, arg4?: number): void {
        const var1 = EffectManager.method_1055();
        const var2 = var1!.method_642(EffectId.field_368);
        const var3 = var1!.method_707(EffectId.field_370);
        const var4 = this.lightSources.method_1032() > 0 && !var3 && var2.isEnabled();
        if (var4) {
            (var2 as { method_1036: (arg0: PointLightList) => void }).method_1036(this.lightSources);
        }
        let var5: Float32Array | undefined = undefined;
        if (this.field_2848[3] < 0) {
            var5 = this.field_2848;
        }
        (
            this.field_2581.method_2063() as ReturnType<typeof this.field_2581.method_2063> & {
                method_1009: (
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
        ).method_1009(arg0, arg3, arg1, this.field_2858 ? this.field_2576 : arg2, this.field_1249, this.field_1252, false, arg4, var5);
        arg0.setDrawGathering(RenderPassType.field_369, false);
        if (!var3 && (arg4 === undefined || arg4 === AlphaMode.field_937)) {
            (this.field_2581.method_2076 as ((arg0_2: typeof arg0, arg1_2: typeof arg1) => void) & typeof this.field_2581.method_2076)(
                arg0,
                arg1
            );
        }
        arg0.decreaseDrawCount(RenderPassType.field_369);
        if (var4) {
            var2.method_1037();
        }
    }

    // 783 obf: bootstrap.bnf._io
    mainDraw(this: PathingEntity, arg0: unknown, arg1: Float32Array, arg2: unknown, arg3?: number): void {
        const var1 = EffectManager.method_1055();
        const var2 = var1!.method_642(EffectId.field_368);
        const var3 = var1!.method_707(EffectId.field_370);
        const var4 = this.lightSources.method_1032() > 0 && !var3 && var2.isEnabled();
        if (var4) {
            (var2 as { method_1036: (arg0: PointLightList) => void }).method_1036(this.lightSources);
        }
        const var5 = this.field_2581.method_2063();
        let var6: Float32Array | undefined = undefined;
        if ((this as PathingEntity & { fadeIn: number }).fadeIn < 0) {
            var6 = this.field_2848;
        }
        (
            var5 as typeof var5 & {
                method_1120: (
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
        ).method_1120(arg2, arg0, this.field_2858 ? this.field_2576 : arg1, this.field_1249, this.field_1252, false, arg3, var6);
        if (!var3 && !var1!.method_707(EffectId.field_369) && (arg3 === undefined || arg3 === AlphaMode.field_937)) {
            this.field_2581.method_2077(arg0);
        }
        if (var4) {
            var2.method_1037();
        }
    }

    // 783 obf: bootstrap.bnf._uzg
    method_2410(this: PathingEntity, arg0: number): void {
        const var1 = arg0 - this.tileUnit;
        if (var1 !== 0) {
            const var2 = this.method_1337();
            (var2 as { method_615: (arg0: Float32Array<ArrayBufferLike>) => void }).method_615(field_5578);
            field_5578[0] += (var1 * MapConstants.field_1586) / 2;
            field_5578[2] += (var1 * MapConstants.field_1586) / 2;
            (var2 as { method_1448: (arg0: Float32Array<ArrayBufferLike>) => void }).method_1448(field_5578);
            this.tileUnit = arg0;
            this.field_2870 = true;
        }
    }

    // 783 obf: bootstrap.bnf._uzh
    method_2250(this: PathingEntity, arg0: CoordGrid, arg1: boolean): void {
        (this.method_1337() as { method_615: (arg0: Float32Array<ArrayBufferLike>) => void }).method_615(field_5578);
        let var1 = 0;
        if (!arg1) {
            var1 = this.tileUnit / 2;
        }
        arg0.level = this.method_1628();
        arg0.x = Math.floor(field_5578[0] / MapConstants.field_1586 - var1);
        arg0.field_1784 = Math.floor(field_5578[2] / MapConstants.field_1586 - var1);
    }

    // 783 obf: bootstrap.bnf._uzi
    method_2411(this: PathingEntity, arg0: CoordGrid): void {
        if (this.field_2851 < 1) {
            this.method_2250(arg0, false);
        } else {
            const var1 = this.tileUnit / 2;
            const var2 = this.method_2389(this.field_2851 - 1);
            arg0.level = var2.field_1785.level;
            arg0.x = Math.floor(var2.field_1785.field_1452[0] / MapConstants.field_1586 - var1);
            arg0.field_1784 = Math.floor(var2.field_1785.field_1452[2] / MapConstants.field_1586 - var1);
        }
    }

    // 783 obf: bootstrap.bnf._exz
    method_2412(this: PathingEntity, arg0: CoordFine): void {
        arg0.level = this.method_1628();
        (this.method_1337() as { method_615: (arg0: unknown) => void }).method_615(arg0.field_1452);
    }

    // 783 obf: bootstrap.bnf._uzk
    method_2413(this: PathingEntity, arg0: CoordFine): void {
        if (this.field_2851 < 1) {
            this.method_2412(arg0);
        } else {
            const var1 = this.method_2389(this.field_2851 - 1);
            arg0.set(var1.field_1785);
        }
    }

    // 783 obf: bootstrap.bnf._uzl
    method_2414(this: PathingEntity): number {
        if (this.field_2851 < 1) {
            return MoveSpeed.field_1738;
        } else {
            const var1 = this.method_2389(this.field_2851 - 1);
            return var1.field_2839;
        }
    }

    // 783 obf: bootstrap.bnf._uzn
    method_2415(this: PathingEntity, arg0: number[]): void {
        (this.method_1337() as { method_615: (arg0: number[]) => void }).method_615(arg0);
        arg0[1] += 1024;
    }

    // 783 obf: bootstrap.bnf._uzo
    method_1988(this: PathingEntity): boolean {
        let var1: number | undefined = undefined;

        const var2 = this.field_2814.sceneManager.method_1745();
        if (var2 === null) {
            return false;
        }
        const var3 = this.method_1337();
        if (!(var3 as { method_1443: () => unknown }).method_1443()) {
            const var4 = var2.method_2437();
            (var4.method_1444 as (arg0: unknown) => void)(var3);
            this.method_1445(var4);
            this.method_1633(var2);
            if (this.slotID === (this.field_2814.method_1744() as { method_1748: () => unknown } & { method_2373: () => number }).method_2373() && (this.field_2814.method_1744() as { method_1748: () => unknown } & { method_2442: () => unknown }).method_2442()) {
                this.field_2814.field_1691.method_1701(this.field_2814.field_1693.getGraphicsDefaults().method_1678());
                (this.field_2814.method_1744() as { method_1748: () => unknown } & { method_2443: (arg0: boolean) => void }).method_2443(
                    false
                );
            }
        }
        const var5 = this.field_2814.field_1693.method_1746();
        if (this.method_2408(var5)) {
            if (this.getSharedVertex6 !== null && !this.field_2581.method_2057()) {
                this.field_2581.method_2064(this.getSharedVertex6[0], 0, this.field_2866);
            }
            if (this.field_2581.method_2057()) {
                this.field_2854++;
                this.field_2856++;
                this.field_2867++;
                return false;
            }
        }
        if (this.field_2854 > var5) {
            this.method_2418(this.field_2853, this.field_2854, this.field_2857, var5, false);
            return true;
        }
        if (this.field_2856 > var5) {
            this.method_2418(this.field_2855, this.field_2856, this.field_2857, var5, true);
            return true;
        }
        let var6 = MoveSpeed.field_1738;
        const var7 = field_5578;
        if (this.field_2851 > 0) {
            const var8 = this.field_2581.method_2055();
            if (var8 !== null && !(var8 as typeof var8 & { method_2049: (arg0: number) => unknown }).method_2049(this.getSharedVertex8)) {
                this.field_2867++;
                return false;
            }
            for (let var9 = 0; var9 < this.field_2869.length; var9++) {
                if (this.field_2869[var9] !== undefined && !this.field_2869[var9]!.method_2049(this.getSharedVertex8)) {
                    this.field_2867++;
                    return false;
                }
            }
            const var10 = field_5579;
            (var3 as { method_615: (arg0: Float32Array<ArrayBufferLike>) => void }).method_615(var7);
            const var11 = this.method_2389(0);
            const var12 = var11.field_1785.field_1452;
            (vec3.method_597 as ((arg0: typeof var12, arg1: typeof var7, arg2: typeof var10) => number[]) & typeof vec3.method_597)(
                var12,
                var7,
                var10
            );
            var6 = var11.field_2839;
            if (var11.field_1785.level !== this.method_1628() || Math.abs(var10[0]) > MapConstants.field_1586 * 2 || Math.abs(var10[2]) > MapConstants.field_1586 * 2) {
                const var13 = this.method_2389(this.field_2851 - 1);
                this.method_2422(var13.field_1785, true);
                this.method_2391();
                return true;
            }
            var1 = AngleUtils_.method_1324(var10[0], var10[2]);
            if (var10[0] !== 0 || var10[2] !== 0) {
                this.method_2340(var1);
            }
            let var14 = MapConstants.field_1586 / 32;
            const var15 = false;
            let var16 = true;
            if ((this as PathingEntity & { field_1766: unknown }).field_1766 !== undefined && (this as PathingEntity & { field_1766: unknown }).field_1766 !== null) {
                var16 = (this as PathingEntity & { field_1766: { field_1857: boolean } }).field_1766.field_1857;
            }
            if (var16) {
                if (!var15) {
                    if (this.field_2851 > 3) {
                        var14 = MapConstants.field_1586 / 16;
                    } else if (this.field_2851 > 2) {
                        var14 = MapConstants.field_1586 / 32 + MapConstants.field_1586 / 64;
                    }
                }
            } else if (!var15) {
                if (this.field_2851 > 2) {
                    var14 = MapConstants.field_1586 / 16;
                } else if (this.field_2851 > 1) {
                    var14 = MapConstants.field_1586 / 32 + MapConstants.field_1586 / 64;
                }
            }

            if (var6 === MoveSpeed.field_1739) {
                var14 /= 2;
            } else if (var6 === MoveSpeed.field_1741) {
                var14 *= 2;
            }

            if (this.field_2867 > 0) {
                var14 = MapConstants.field_1586 / 16;
                this.field_2867--;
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

            (var3 as { method_1448: (arg0: Float32Array<ArrayBufferLike>) => void }).method_1448(var7);
            if (var7[0] === var12[0] && var7[2] === var12[2]) {
                this.method_2391();
            }
            this.getSharedVertex3 = true;
            this.field_2870 = true;
        } else {
            this.field_2867 = 0;
        }
        if (this.field_2865 !== null) {
            this.method_2419(var6, var1);
        }
        if (this.getSharedVertex6 !== null && !this.field_2581.method_2057()) {
            if (this.field_2581.method_2064(this.getSharedVertex6[MoveSpeed.method_1765(var6)], 0, this.field_2866) !== null) {
                this.getSharedVertex8 = this.field_2851;
            }
        }
        (var3 as { method_1450: (arg0: number) => void }).method_1450(this.method_1659(0, 0, true));
        if (this.field_1671 === false) {
            return true;
        }
        this.method_2424();
        return true;
    }

    // 783 obf: bootstrap.bnf._uzp
    method_2416(this: PathingEntity): undefined {
        if (this.field_2865 !== null) {
            if (this.field_2865.method_2348() !== 0 || this.field_2865.method_2349() !== 0) {
                this.method_2417(
                    this.field_2865.method_2348(),
                    this.field_2865.method_2349(),
                    this.field_2865.method_2350(),
                    this.field_2865.method_2351()
                );
                return;
            }
        }
        this.field_2575 = undefined;
        this.field_2354 = false;
    }

    // 783 obf: bootstrap.bnf._uzr
    method_2417(this: PathingEntity, arg0: number, arg1: number, arg2: number, arg3: number): void {
        const var1 = Math.PI * 2;

        this.field_2575 = undefined;
        const var6 = arg0 / 2;
        const var7 = arg1 / 2;
        field_5578[0] = field_5578[1] = 0;
        field_5578[2] = 1;
        quat4.method_594(
            (
                this.method_1337() as { method_1237: (arg0: Float32Array<ArrayBuffer>) => number[] | Float32Array<ArrayBufferLike> }
            ).method_1237(field_5580),
            field_5578
        );
        const var8 = Math.atan2(field_5578[0], field_5578[2]);
        const var9 = Math.sin(var8);
        const var10 = Math.cos(var8);
        let var2 = -var6;
        let var3 = -var7;
        let var4 = var3 * var9 + var2 * var10;
        let var5 = var3 * var10 - var2 * var9;
        const var11 = this.method_1658(var4, var5, true);
        var2 = var6;
        var3 = -var7;
        var4 = var3 * var9 + var2 * var10;
        var5 = var3 * var10 - var2 * var9;
        const var12 = this.method_1658(var4, var5, true);
        var2 = -var6;
        var3 = var7;
        var4 = var3 * var9 + var2 * var10;
        var5 = var3 * var10 - var2 * var9;
        const var13 = this.method_1658(var4, var5, true);
        var2 = var6;
        var3 = var7;
        var4 = var3 * var9 + var2 * var10;
        var5 = var3 * var10 - var2 * var9;
        const var14 = this.method_1658(var4, var5, true);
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
                this.field_2575 = mat4.method_590(this.field_2859);
                mat4.method_616(this.field_2575, var19);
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
                if (this.field_2575 === undefined) {
                    this.field_2575 = mat4.method_590(this.field_2859);
                }
                mat4.method_618(this.field_2575, var21);
            }
        }
        let var23 = var11 + var14;
        if (var12 + var13 > var23) {
            var23 = var12 + var13;
        }
        if (var23 !== 0) {
            field_5578[0] = field_5578[2] = 0;
            field_5578[1] = var23 / 2;
            if (this.field_2575 === undefined) {
                this.field_2575 = mat4.method_590(this.field_2859);
            }
            mat4.translate(this.field_2575, field_5578);
        }
    }

    // 783 obf: bootstrap.bnf._uzt
    method_2418(this: PathingEntity, arg0: number[], arg1: number, arg2: number, arg3: number, arg4: boolean): void {
        const var1 = arg1 - arg3;
        this.method_745(field_5578);
        field_5578[0] += (arg0[0] - field_5578[0]) / var1;
        field_5578[2] += (arg0[2] - field_5578[2]) / var1;
        const var2 = this.method_1337();
        (var2 as { method_1448: (arg0: Float32Array<ArrayBufferLike>) => void }).method_1448(field_5578);
        (var2 as { method_1450: (arg0: number) => void }).method_1450(this.method_1659(0, 0, true));
        this.field_2867 = 0;
        if (arg4) {
            this.method_2423(arg2);
        } else {
            this.method_2340(arg2);
            this.method_2424();
        }
    }

    // 783 obf: bootstrap.bnf._uzv
    method_2419(this: PathingEntity, arg0: number, arg1: number | undefined): undefined {
        if (arg0 === MoveSpeed.field_1738) {
            if (!this.field_2868.method_1350()) {
                if (this.field_2868.method_2332()) {
                    const var1 = this.field_2865!.method_2352();
                    if (var1 !== -1) {
                        this.field_2581.method_2065(var1);
                        return;
                    }
                } else {
                    const var2 = this.field_2865!.method_2353();
                    if (var2 !== -1) {
                        this.field_2581.method_2065(var2);
                        return;
                    }
                }
            }
            const var3 = this.field_2581.method_2051();
            if (var3 === null || !var3.method_2040()) {
                this.method_2407();
                return;
            }
        } else {
            field_5578[0] = 0;
            field_5578[1] = 0;
            field_5578[2] = -1;
            (this.method_1337() as { method_1237: (arg0: Float32Array<ArrayBuffer>) => void }).method_1237(field_5580);
            quat4.method_594(field_5580, field_5578);
            const var4 = AngleUtils_.method_1324(field_5578[0], field_5578[2]);
            field_5578[0] = 0;
            field_5578[1] = 0;
            field_5578[2] = -1;
            this.field_2868.method_2329(field_5580);
            quat4.method_594(field_5580, field_5578);
            const var5 = AngleUtils_.method_1324(field_5578[0], field_5578[2]);
            const var6 = AngleUtils_.method_1325(var5 - var4);
            if (this.field_2868.method_2336() && var6 <= Math.PI / 4 && var6 >= -Math.PI / 4) {
                const var7 = AngleUtils_.method_1325(arg1! - var4);
                let var8 = this.field_2865!.method_2354 as {
                    // 783 obf: bootstrap.call
                    call: (
                        arg0: {
                            method_2347: () => number;
                            method_2348: () => number;
                            method_2349: () => number;
                            method_2350: () => number;
                            method_2351: () => number;
                            method_2352: () => number;
                            method_2353: () => number;
                            method_2354: unknown;
                            method_2355: unknown;
                            method_2356: unknown;
                            method_2357: unknown;
                            method_2358: () => number;
                            method_2359: unknown;
                            method_2360: unknown;
                            method_2361: unknown;
                            method_2362: () => number;
                            method_2363: unknown;
                            method_2364: unknown;
                            method_2365: unknown;
                            method_2366: unknown;
                            method_2367: unknown;
                            method_2368: unknown;
                            method_2369: unknown;
                            method_2370: unknown;
                            method_2371: unknown;
                            method_1663: () => number;
                        } | null
                    ) => number;
                };
                let var9 = this.field_2865!.method_2355;
                let var10 = this.field_2865!.method_2356 as {
                    // 783 obf: bootstrap.call
                    call: (
                        arg0: {
                            method_2347: () => number;
                            method_2348: () => number;
                            method_2349: () => number;
                            method_2350: () => number;
                            method_2351: () => number;
                            method_2352: () => number;
                            method_2353: () => number;
                            method_2354: unknown;
                            method_2355: unknown;
                            method_2356: unknown;
                            method_2357: unknown;
                            method_2358: () => number;
                            method_2359: unknown;
                            method_2360: unknown;
                            method_2361: unknown;
                            method_2362: () => number;
                            method_2363: unknown;
                            method_2364: unknown;
                            method_2365: unknown;
                            method_2366: unknown;
                            method_2367: unknown;
                            method_2368: unknown;
                            method_2369: unknown;
                            method_2370: unknown;
                            method_2371: unknown;
                            method_1663: () => number;
                        } | null
                    ) => number;
                };
                let var11 = this.field_2865!.method_2357 as {
                    // 783 obf: bootstrap.call
                    call: (
                        arg0: {
                            method_2347: () => number;
                            method_2348: () => number;
                            method_2349: () => number;
                            method_2350: () => number;
                            method_2351: () => number;
                            method_2352: () => number;
                            method_2353: () => number;
                            method_2354: unknown;
                            method_2355: unknown;
                            method_2356: unknown;
                            method_2357: unknown;
                            method_2358: () => number;
                            method_2359: unknown;
                            method_2360: unknown;
                            method_2361: unknown;
                            method_2362: () => number;
                            method_2363: unknown;
                            method_2364: unknown;
                            method_2365: unknown;
                            method_2366: unknown;
                            method_2367: unknown;
                            method_2368: unknown;
                            method_2369: unknown;
                            method_2370: unknown;
                            method_2371: unknown;
                            method_1663: () => number;
                        } | null
                    ) => number;
                };
                if (arg0 === MoveSpeed.field_1741 && this.field_2865!.method_2358() !== -1) {
                    var8 = this.field_2865!.method_2358;
                    var9 = this.field_2865!.method_2359;
                    var10 = this.field_2865!.method_2360 as {
                        // 783 obf: bootstrap.call
                        call: (
                            arg0: {
                                method_2347: () => number;
                                method_2348: () => number;
                                method_2349: () => number;
                                method_2350: () => number;
                                method_2351: () => number;
                                method_2352: () => number;
                                method_2353: () => number;
                                method_2354: unknown;
                                method_2355: unknown;
                                method_2356: unknown;
                                method_2357: unknown;
                                method_2358: () => number;
                                method_2359: unknown;
                                method_2360: unknown;
                                method_2361: unknown;
                                method_2362: () => number;
                                method_2363: unknown;
                                method_2364: unknown;
                                method_2365: unknown;
                                method_2366: unknown;
                                method_2367: unknown;
                                method_2368: unknown;
                                method_2369: unknown;
                                method_2370: unknown;
                                method_2371: unknown;
                                method_1663: () => number;
                            } | null
                        ) => number;
                    };
                    var11 = this.field_2865!.method_2361 as {
                        // 783 obf: bootstrap.call
                        call: (
                            arg0: {
                                method_2347: () => number;
                                method_2348: () => number;
                                method_2349: () => number;
                                method_2350: () => number;
                                method_2351: () => number;
                                method_2352: () => number;
                                method_2353: () => number;
                                method_2354: unknown;
                                method_2355: unknown;
                                method_2356: unknown;
                                method_2357: unknown;
                                method_2358: () => number;
                                method_2359: unknown;
                                method_2360: unknown;
                                method_2361: unknown;
                                method_2362: () => number;
                                method_2363: unknown;
                                method_2364: unknown;
                                method_2365: unknown;
                                method_2366: unknown;
                                method_2367: unknown;
                                method_2368: unknown;
                                method_2369: unknown;
                                method_2370: unknown;
                                method_2371: unknown;
                                method_1663: () => number;
                            } | null
                        ) => number;
                    };
                } else if (arg0 === MoveSpeed.field_1739 && this.field_2865!.method_2362() !== -1) {
                    var8 = this.field_2865!.method_2362;
                    var9 = this.field_2865!.method_2363;
                    var10 = this.field_2865!.method_2364 as {
                        // 783 obf: bootstrap.call
                        call: (
                            arg0: {
                                method_2347: () => number;
                                method_2348: () => number;
                                method_2349: () => number;
                                method_2350: () => number;
                                method_2351: () => number;
                                method_2352: () => number;
                                method_2353: () => number;
                                method_2354: unknown;
                                method_2355: unknown;
                                method_2356: unknown;
                                method_2357: unknown;
                                method_2358: () => number;
                                method_2359: unknown;
                                method_2360: unknown;
                                method_2361: unknown;
                                method_2362: () => number;
                                method_2363: unknown;
                                method_2364: unknown;
                                method_2365: unknown;
                                method_2366: unknown;
                                method_2367: unknown;
                                method_2368: unknown;
                                method_2369: unknown;
                                method_2370: unknown;
                                method_2371: unknown;
                                method_1663: () => number;
                            } | null
                        ) => number;
                    };
                    var11 = this.field_2865!.method_2365 as {
                        // 783 obf: bootstrap.call
                        call: (
                            arg0: {
                                method_2347: () => number;
                                method_2348: () => number;
                                method_2349: () => number;
                                method_2350: () => number;
                                method_2351: () => number;
                                method_2352: () => number;
                                method_2353: () => number;
                                method_2354: unknown;
                                method_2355: unknown;
                                method_2356: unknown;
                                method_2357: unknown;
                                method_2358: () => number;
                                method_2359: unknown;
                                method_2360: unknown;
                                method_2361: unknown;
                                method_2362: () => number;
                                method_2363: unknown;
                                method_2364: unknown;
                                method_2365: unknown;
                                method_2366: unknown;
                                method_2367: unknown;
                                method_2368: unknown;
                                method_2369: unknown;
                                method_2370: unknown;
                                method_2371: unknown;
                                method_1663: () => number;
                            } | null
                        ) => number;
                    };
                }

                if (var7 >= Math.PI / 4 && var7 <= (3 * Math.PI) / 4 && var11.call(this.field_2865) !== -1) {
                    this.field_2581.method_2065(var11.call(this.field_2865));
                } else if (var7 <= -Math.PI / 4 && var7 >= (-3 * (Math as typeof Math & { Pi: number }).Pi) / 4 && var10.call(this.field_2865) !== -1) {
                    this.field_2581.method_2065(var10.call(this.field_2865));
                } else if (var7 > (3 * Math.PI) / 4 || (var7 < (-3 * Math.PI) / 4 && (var9 as { call: (arg0: unknown) => number }).call(this.field_2865) !== -1)) {
                    this.field_2581.method_2065((var9 as { call: (arg0: unknown) => number }).call(this.field_2865));
                } else {
                    this.field_2581.method_2065(var8.call(this.field_2865));
                }

                return;
            }
            if (!this.field_2868.method_1350()) {
                let var12 = this.field_2865!.method_2354 as {
                    // 783 obf: bootstrap.call
                    call: (
                        arg0: {
                            method_2347: () => number;
                            method_2348: () => number;
                            method_2349: () => number;
                            method_2350: () => number;
                            method_2351: () => number;
                            method_2352: () => number;
                            method_2353: () => number;
                            method_2354: unknown;
                            method_2355: unknown;
                            method_2356: unknown;
                            method_2357: unknown;
                            method_2358: () => number;
                            method_2359: unknown;
                            method_2360: unknown;
                            method_2361: unknown;
                            method_2362: () => number;
                            method_2363: unknown;
                            method_2364: unknown;
                            method_2365: unknown;
                            method_2366: unknown;
                            method_2367: unknown;
                            method_2368: unknown;
                            method_2369: unknown;
                            method_2370: unknown;
                            method_2371: unknown;
                            method_1663: () => number;
                        } | null
                    ) => number;
                };
                let var13 = this.field_2865!.method_2366 as {
                    // 783 obf: bootstrap.call
                    call: (
                        arg0: {
                            method_2347: () => number;
                            method_2348: () => number;
                            method_2349: () => number;
                            method_2350: () => number;
                            method_2351: () => number;
                            method_2352: () => number;
                            method_2353: () => number;
                            method_2354: unknown;
                            method_2355: unknown;
                            method_2356: unknown;
                            method_2357: unknown;
                            method_2358: () => number;
                            method_2359: unknown;
                            method_2360: unknown;
                            method_2361: unknown;
                            method_2362: () => number;
                            method_2363: unknown;
                            method_2364: unknown;
                            method_2365: unknown;
                            method_2366: unknown;
                            method_2367: unknown;
                            method_2368: unknown;
                            method_2369: unknown;
                            method_2370: unknown;
                            method_2371: unknown;
                            method_1663: () => number;
                        } | null
                    ) => number;
                };
                let var14 = this.field_2865!.method_2367 as {
                    // 783 obf: bootstrap.call
                    call: (
                        arg0: {
                            method_2347: () => number;
                            method_2348: () => number;
                            method_2349: () => number;
                            method_2350: () => number;
                            method_2351: () => number;
                            method_2352: () => number;
                            method_2353: () => number;
                            method_2354: unknown;
                            method_2355: unknown;
                            method_2356: unknown;
                            method_2357: unknown;
                            method_2358: () => number;
                            method_2359: unknown;
                            method_2360: unknown;
                            method_2361: unknown;
                            method_2362: () => number;
                            method_2363: unknown;
                            method_2364: unknown;
                            method_2365: unknown;
                            method_2366: unknown;
                            method_2367: unknown;
                            method_2368: unknown;
                            method_2369: unknown;
                            method_2370: unknown;
                            method_2371: unknown;
                            method_1663: () => number;
                        } | null
                    ) => number;
                };
                if (arg0 === MoveSpeed.field_1741 && this.field_2865!.method_2358() !== -1) {
                    var12 = this.field_2865!.method_2358;
                    var13 = this.field_2865!.method_2368 as {
                        // 783 obf: bootstrap.call
                        call: (
                            arg0: {
                                method_2347: () => number;
                                method_2348: () => number;
                                method_2349: () => number;
                                method_2350: () => number;
                                method_2351: () => number;
                                method_2352: () => number;
                                method_2353: () => number;
                                method_2354: unknown;
                                method_2355: unknown;
                                method_2356: unknown;
                                method_2357: unknown;
                                method_2358: () => number;
                                method_2359: unknown;
                                method_2360: unknown;
                                method_2361: unknown;
                                method_2362: () => number;
                                method_2363: unknown;
                                method_2364: unknown;
                                method_2365: unknown;
                                method_2366: unknown;
                                method_2367: unknown;
                                method_2368: unknown;
                                method_2369: unknown;
                                method_2370: unknown;
                                method_2371: unknown;
                                method_1663: () => number;
                            } | null
                        ) => number;
                    };
                    var14 = this.field_2865!.method_2369 as {
                        // 783 obf: bootstrap.call
                        call: (
                            arg0: {
                                method_2347: () => number;
                                method_2348: () => number;
                                method_2349: () => number;
                                method_2350: () => number;
                                method_2351: () => number;
                                method_2352: () => number;
                                method_2353: () => number;
                                method_2354: unknown;
                                method_2355: unknown;
                                method_2356: unknown;
                                method_2357: unknown;
                                method_2358: () => number;
                                method_2359: unknown;
                                method_2360: unknown;
                                method_2361: unknown;
                                method_2362: () => number;
                                method_2363: unknown;
                                method_2364: unknown;
                                method_2365: unknown;
                                method_2366: unknown;
                                method_2367: unknown;
                                method_2368: unknown;
                                method_2369: unknown;
                                method_2370: unknown;
                                method_2371: unknown;
                                method_1663: () => number;
                            } | null
                        ) => number;
                    };
                } else if (arg0 === MoveSpeed.field_1739 && this.field_2865!.method_2362() !== -1) {
                    var12 = this.field_2865!.method_2362;
                    var13 = this.field_2865!.method_2370 as {
                        // 783 obf: bootstrap.call
                        call: (
                            arg0: {
                                method_2347: () => number;
                                method_2348: () => number;
                                method_2349: () => number;
                                method_2350: () => number;
                                method_2351: () => number;
                                method_2352: () => number;
                                method_2353: () => number;
                                method_2354: unknown;
                                method_2355: unknown;
                                method_2356: unknown;
                                method_2357: unknown;
                                method_2358: () => number;
                                method_2359: unknown;
                                method_2360: unknown;
                                method_2361: unknown;
                                method_2362: () => number;
                                method_2363: unknown;
                                method_2364: unknown;
                                method_2365: unknown;
                                method_2366: unknown;
                                method_2367: unknown;
                                method_2368: unknown;
                                method_2369: unknown;
                                method_2370: unknown;
                                method_2371: unknown;
                                method_1663: () => number;
                            } | null
                        ) => number;
                    };
                    var14 = this.field_2865!.method_2371 as {
                        // 783 obf: bootstrap.call
                        call: (
                            arg0: {
                                method_2347: () => number;
                                method_2348: () => number;
                                method_2349: () => number;
                                method_2350: () => number;
                                method_2351: () => number;
                                method_2352: () => number;
                                method_2353: () => number;
                                method_2354: unknown;
                                method_2355: unknown;
                                method_2356: unknown;
                                method_2357: unknown;
                                method_2358: () => number;
                                method_2359: unknown;
                                method_2360: unknown;
                                method_2361: unknown;
                                method_2362: () => number;
                                method_2363: unknown;
                                method_2364: unknown;
                                method_2365: unknown;
                                method_2366: unknown;
                                method_2367: unknown;
                                method_2368: unknown;
                                method_2369: unknown;
                                method_2370: unknown;
                                method_2371: unknown;
                                method_1663: () => number;
                            } | null
                        ) => number;
                    };
                }

                if (this.field_2868.method_2332() && var13.call(this.field_2865) !== -1) {
                    this.field_2581.method_2065(var13.call(this.field_2865));
                } else if (!this.field_2868.method_2332() && var14.call(this.field_2865) !== -1) {
                    this.field_2581.method_2065(var14.call(this.field_2865));
                } else {
                    this.field_2581.method_2065(var12.call(this.field_2865));
                }

                return;
            }
            if (arg0 === MoveSpeed.field_1741 && this.field_2865!.method_2358() !== -1) {
                this.field_2581.method_2065(this.field_2865!.method_2358());
            } else if (arg0 === MoveSpeed.field_1739 && this.field_2865!.method_2362() !== -1) {
                this.field_2581.method_2065(this.field_2865!.method_2362());
            } else {
                this.field_2581.method_2065((this.field_2865!.method_2354 as () => number)());
            }
        }
    }

    // 783 obf: bootstrap.bnf._uzx
    method_2420(this: PathingEntity, arg0: number): undefined {
        const var1 = this.field_2814.sceneManager.method_1745();
        if (var1 !== null) {
            (this.method_1337() as { method_615: (arg0: Float32Array<ArrayBufferLike>) => void }).method_615(field_5577.field_1452);
            field_5577.level = this.method_1628();
            const var2 = this.lightSources.getRecents();
            const var3 = (var1 as typeof var1 & { method_2117: (arg0: CoordFine, arg1: unknown[], arg2: boolean) => number }).method_2117(
                field_5577,
                var2,
                false
            );
            if (var3 === -1) {
                return;
            }
            this.lightSources.method_1971(var3);
            for (let var4 = 0; var4 < var3; var4++) {
                (var2[var4] as { method_2011: (arg0: number, arg1: boolean) => void }).method_2011(arg0, false);
            }
            this.getSharedVertex3 = false;
        }
    }

    // 783 obf: bootstrap.bnf._uzy
    method_2421(this: PathingEntity): undefined {
        const var1 = this.field_2814.sceneManager.method_1745();
        if (var1 === null) {
            return;
        }
        (this.method_1337() as { method_615: (arg0: Float32Array<ArrayBufferLike>) => void }).method_615(field_5578);
        const var2 = method_4517(
            (
                var1 as typeof var1 & {
                    method_1669: () => {
                        // 783 obf: bootstrap._gyl
                        method_2198: (arg0: number, arg1: number, arg2: number) => number;
                    };
                }
            ).method_1669(),
            this.method_1628(),
            Math.floor(field_5578[0] / MapConstants.field_1586),
            Math.floor(field_5578[2] / MapConstants.field_1586),
            this.tileUnit
        );
        if (var2 === null) {
            return;
        } else {
            this.method_1631(var2);
            this.field_2870 = false;
        }
    }

    // 783 obf: bootstrap.bnf._uzz
    method_2422(this: PathingEntity, arg0: CoordFine, arg1: boolean): undefined {
        if (!arg1) {
            const var1 = field_5578;
            const var2 = field_5579;
            this.node!.method_615(var1);
            (
                vec3.method_597 as ((arg0: Float32Array<ArrayBufferLike>, arg1: typeof var1, arg2: typeof var2) => number[]) &
                    typeof vec3.method_597
            )(arg0.field_1452, var1, var2);
            if (arg0.level === this.method_1628() && Math.abs(var2[0]) < MapConstants.field_1586 * 4 && Math.abs(var2[2]) < MapConstants.field_1586 * 4) {
                this.method_2390(arg0, MoveSpeed.field_1740);
                return;
            }
        }
        this.field_2851 = 0;
        this.getSharedVertex8 = 0;
        this.field_2867 = 0;
        this.method_2390(arg0, MoveSpeed.field_1738);
        this.method_1629(arg0.level);
        (this.method_1337() as { method_1448: (arg0: Float32Array<ArrayBufferLike>) => void }).method_1448(arg0.field_1452);
        (this.method_1337() as { method_1450: (arg0: number) => void }).method_1450(this.method_1659(0, 0, true));
    }

    // 783 obf: bootstrap.bnf._vab
    method_2423(this: PathingEntity, arg0: number): void {
        quat4.method_626(field_5575, arg0, field_5580);
        (this.method_1337() as { method_1452: (arg0: Float32Array<ArrayBuffer>) => void }).method_1452(field_5580);
    }

    // 783 obf: bootstrap.bnf._vac
    method_2424(this: PathingEntity): void {
        const var1 = this.method_1337();
        (var1 as { method_1237: (arg0: Float32Array<ArrayBuffer>) => void }).method_1237(field_5580);
        this.method_2250(field_5576, true);
        field_5578[0] = field_5576.x;
        field_5578[1] = field_5576.level;
        field_5578[2] = field_5576.field_1784;
        this.method_745(field_5579);
        const var2 = this.field_2851 > 0 && this.field_2867 === 0;
        (var1 as { method_1452: (arg0: unknown) => void }).method_1452(
            this.field_2868.method_2342(field_5578, field_5579, field_5580, var2)
        );
    }

    // 783 obf: bootstrap.bnf._fsm
    method_1663(this: PathingEntity): number {
        return this.method_2425();
    }

    // 783 obf: bootstrap.bnf._vae
    method_2425(this: PathingEntity): number {
        let var1 = 0;
        if (this.field_2865 !== null) {
            var1 = this.field_2865.method_1663();
        }
        const var2 = this.field_2581.method_2063();
        if (var2 !== null && var2 !== undefined) {
            const var3 = var2.method_1287();
            var1 += (var3 as { getHeight: () => number }).getHeight();
        }
        return var1;
    }

    // 783 obf: bootstrap.bnf._ubj
    method_2426(): boolean {
        return true;
    }

    // 783 obf: bootstrap.bnf._vag
    method_2427(this: PathingEntity, arg0: number[], arg1: number, arg2: unknown): void {
        this.method_2429(arg0, arg1, true, arg2);
    }

    // 783 obf: bootstrap.bnf._vah
    method_2428(this: PathingEntity, arg0: number[], arg1: number, arg2: unknown): void {
        this.method_2429(arg0, arg1, false, arg2);
    }

    // 783 obf: bootstrap.bnf._vaj
    method_2429(this: PathingEntity, arg0: number[], arg1: number, arg2: boolean, arg3: unknown): undefined {
        if (this.getSharedVertex6 !== null) {
            let var1 = true;
            for (let var2 = 0; var2 < MoveSpeed.field_1743; var2++) {
                if (this.getSharedVertex6[var2] !== arg0[var2]) {
                    var1 = false;
                    break;
                }
            }
            if (var1) {
                const var3 = this.field_2581.method_2055();
                if (var3 !== null && var3.method_921()) {
                    const var4 = (var3 as typeof var3 & { method_2038: () => { method_2444: () => number } }).method_2038().method_2444();
                    if (var4 === AnimationConstants.field_865) {
                        (var3 as typeof var3 & { method_388: (arg0: number, arg1: unknown) => void }).method_388(
                            this.field_2814.field_1693.method_1746(),
                            arg1
                        );
                    }
                    if (var4 === AnimationConstants.field_866) {
                        (var3 as typeof var3 & { method_1947: () => void }).method_1947();
                    }
                }
                return;
            }
        }
        let var5 = true;
        let var6 = this.getSharedVertex6 === null;
        let var7: {
            // 783 obf: bootstrap._dow
            method_1353: () => number;
        } | null = null;
        let var8: {
            // 783 obf: bootstrap._dow
            method_1353: () => number;
        } | null = null;
        for (let var9 = 0; var9 < MoveSpeed.field_1743; var9++) {
            if (arg0[var9] !== -1) {
                var5 = false;
            }
            if (var6) {
                continue;
            }
            var7 = (
                this.getSharedVertex6 !== null && this.getSharedVertex6[var9] !== -1
                    ? this.field_2814.field_2052.method_2019(Js5ConfigGroup_.field_1128.field_634, this.getSharedVertex6[var9])
                    : null
            ) as {
                // 783 obf: bootstrap._dow
                method_1353: () => number;
            } | null;
            var8 = (
                arg0[var9] !== -1 ? this.field_2814.field_2052.method_2019(Js5ConfigGroup_.field_1128.field_634, arg0[var9]) : null
            ) as {
                // 783 obf: bootstrap._dow
                method_1353: () => number;
            } | null;
            if (var7 === null || var8 === null || var7.method_1353() <= var8.method_1353()) {
                var6 = true;
            }
        }
        if (var5 || var6) {
            this.field_2581.method_2079(arg1);
            if (arg2) {
                this.getSharedVertex8 = this.field_2851;
            }
            (this.field_2581.method_2064 as ((arg0: null) => boolean) & typeof this.field_2581.method_2064)(null);
            if (var5) {
                this.getSharedVertex6 = null;
                this.field_2866 = undefined;
            } else {
                if (this.getSharedVertex6 === null) {
                    this.getSharedVertex6 = new Int32Array(MoveSpeed.field_1743);
                }
                for (let var10 = 0; var10 < MoveSpeed.field_1743; var10++) {
                    this.getSharedVertex6[var10] = arg0[var10];
                }
                this.field_2866 = arg3;
            }
        }
    }

    // 783 obf: bootstrap.bnf._lph
    method_2078(this: PathingEntity): void {
        if (this.field_2581.method_2078()) {
            this.getSharedVertex6 = null;
        }
        for (let var1 = 0; var1 < this.field_2869.length; var1++) {
            if (this.field_2869[var1] !== undefined && this.field_2869[var1]!.method_2050()) {
                this.field_2869[var1]!.method_68();
                this.field_2869[var1] = undefined;
            }
        }
    }

    // 783 obf: bootstrap.bnf._vak
    method_2430(this: PathingEntity, arg0: number | undefined): void {
        if (this.field_2873 !== this.field_2872) {
            this.method_2431();
        }
        if (arg0 === -1) {
            arg0 = undefined;
        }
        this.field_2873 = arg0;
    }

    // 783 obf: bootstrap.bnf._vap
    method_2431(this: PathingEntity): void {
        if (this.field_2872 !== undefined) {
            (this.field_2814.field_1694.method_2435() as { method_2445: (arg0: number) => void }).method_2445(this.field_2872);
            this.field_2871 = null;
            this.field_2872 = undefined;
        }
    }

    // 783 obf: bootstrap.bnf._vat
    method_2432(this: PathingEntity): boolean {
        if (this.field_2873 === undefined) {
            return false;
        }
        if (this.field_2872 === this.field_2873) {
            return true;
        }
        this.field_2871 = this.field_2841.method_2439(this.field_2873, true, this.field_2814.field_1694.method_2436);
        if (this.field_2871 === null) {
            return false;
        }
        this.field_2872 = this.field_2873;
        this.field_2814.field_2840.method_2438(this.field_2872);
        return true;
    }

    // 783 obf: bootstrap.bnf._vau
    method_2433(this: PathingEntity): unknown {
        return this.field_2871;
    }

    // 783 obf: bootstrap.bnf._vav
    method_2434(this: PathingEntity): number | undefined {
        return this.field_2872;
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(PathingEntity.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}

// 783 obf: bootstrap.bnf.c
const method_4517 = (
    arg0: {
        // 783 obf: bootstrap._gyl
        method_2198: (arg0: number, arg1: number, arg2: number) => number;
    },
    arg1: number,
    arg2: number,
    arg3: number,
    arg4: number
) => {
    for (let var1 = arg1 - 1; var1 >= 0; var1--) {
        for (let var2 = arg2 - 1; var2 < arg2 + arg4; var2++) {
            for (let var3 = arg3 - 1; var3 < arg3 + arg4; var3++) {
                const var4 = arg0.method_2198(var1, var2, var3);
                if (var4 === LinkMapConstants.field_2256) {
                    return var1;
                } else if (var4 === -1) {
                    return null;
                }
            }
        }
    }
    return undefined;
};
