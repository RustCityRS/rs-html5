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
import { class_81 } from '../../../unidentified/class_81';

// 854 obf: bootstrap.bvz
export interface PathingEntity extends Entity {
    // 854 obf: bootstrap.bvz._wms
    field_3696: number;

    // 854 obf: bootstrap.bvz._wmu
    method_3816(): unknown;

    // 854 obf: bootstrap.bvz._ipq
    method_2312(): number;

    // 854 obf: bootstrap.bvz._hjo
    method_2624(): undefined;

    // 854 obf: bootstrap.bvz._ojb
    method_2064(): null;

    // 854 obf: bootstrap.bvz._kis
    method_2063(): null;

    // 854 obf: bootstrap.bvz._ojf
    method_2066(): null;

    // 854 obf: bootstrap.bvz._kiw
    method_2065(): null;

    // 854 obf: bootstrap.bvz._qae
    method_3099(arg0?: unknown): void;

    // 854 obf: bootstrap.bvz._qag
    method_3100(): void;

    // 854 obf: bootstrap.bvz._ojj
    method_3817(arg0?: unknown, arg1?: unknown): undefined;

    // 854 obf: bootstrap.bvz._ffs
    getDisplayName(): unknown;

    // 854 obf: bootstrap.bvz._fft
    method_2789(arg0: unknown): void;

    // 854 obf: bootstrap.bvz._wmw
    method_2331(): unknown;

    // 854 obf: bootstrap.bvz._wmx
    method_3818(arg0: unknown): void;

    // 854 obf: bootstrap.bvz._wmz
    method_3819(arg0: string): void;

    // 854 obf: bootstrap.bvz._wna
    method_3820(arg0: unknown): void;

    // 854 obf: bootstrap.bvz._wnc
    method_2333(arg0: unknown): string | undefined;

    // 854 obf: bootstrap.bvz._wne
    method_3714(): unknown;

    // 854 obf: bootstrap.bvz._wng
    method_3821(): number;

    // 854 obf: bootstrap.bvz._wnh
    method_3822(arg0: number): void;

    // 854 obf: bootstrap.bvz._uop
    method_2043(): number;

    // 854 obf: bootstrap.bvz._wnj
    method_3823(arg0?: unknown): void;

    // 854 obf: bootstrap.bvz._wnl
    method_3824(arg0: number): void;

    // 854 obf: bootstrap.bvz._vns
    method_2118(): number;

    // 854 obf: bootstrap.bvz._vnr
    method_2563(): boolean;

    // 854 obf: bootstrap.bvz._wnn
    method_3825(arg0: boolean): void;

    // 854 obf: bootstrap.bvz._wno
    method_3424(): boolean;

    // 854 obf: bootstrap.bvz._wnq
    method_3826(arg0: Packet, arg1: number): undefined;

    // 854 obf: bootstrap.bvz._wnr
    method_3827(arg0: number): { field_1518: CoordFine; field_4001: number };

    // 854 obf: bootstrap.bvz._wns
    method_3828(arg0: CoordFine, arg1?: number): void;

    // 854 obf: bootstrap.bvz._wnt
    method_3829(): void;

    // 854 obf: bootstrap.bvz._cbc
    method_3797(arg0: number): void;

    // 854 obf: bootstrap.bvz._wnv
    method_3830(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number): void;

    // 854 obf: bootstrap.bvz._jd
    method_1592(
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

    // 854 obf: bootstrap.bvz._wny
    method_2117(): HitmarksAndHeadbars;

    // 854 obf: bootstrap.bvz._woa
    method_3831(): AnimatedModel;

    // 854 obf: bootstrap.bvz._woc
    method_2119(): unknown;

    // 854 obf: bootstrap.bvz._wod
    method_3832(arg0: EntityChatLine | undefined): void;

    // 854 obf: bootstrap.bvz._wof
    method_3423(): number;

    // 854 obf: bootstrap.bvz._wog
    method_3425(arg0: number): void;

    // 854 obf: bootstrap.bvz._ojv
    method_3833(): number;

    // 854 obf: bootstrap.bvz._woh
    method_2113(): boolean;

    // 854 obf: bootstrap.bvz._woi
    method_3426(arg0: boolean): void;

    // 854 obf: bootstrap.bvz._oia
    method_2116(): null;

    // 854 obf: bootstrap.bvz._wok
    method_3834(arg0: number): void;

    // 854 obf: bootstrap.bvz._oin
    method_3835(): number;

    // 854 obf: bootstrap.bvz._wol
    method_3836(): unknown;

    // 854 obf: bootstrap.bvz._cbf
    method_3799(arg0: unknown): void;

    // 854 obf: bootstrap.bvz._cbh
    method_3800(arg0: unknown): void;

    // 854 obf: bootstrap.bvz._cbi
    method_3801(arg0: unknown, arg1: unknown): void;

    // 854 obf: bootstrap.bvz._cbm
    method_3803(arg0: unknown): void;

    // 854 obf: bootstrap.bvz._cbk
    method_3802(arg0: number | undefined): void;

    // 854 obf: bootstrap.bvz._ccg
    method_3646(): unknown;

    // 854 obf: bootstrap.bvz._wom
    method_3837(arg0: number):
        | {
              method_1616: (arg0: unknown, arg1: number) => void;
              method_789: () => unknown;
              method_302: () => void;
              method_1622: (arg0: number) => unknown;
              method_1623: () => boolean;
          }
        | undefined;

    // 854 obf: bootstrap.bvz._won
    method_3838(
        arg0: {
            // 854 obf: bootstrap._is
            method_1616: (arg0: unknown, arg1: number) => void;

            // 854 obf: bootstrap._ir
            method_789: () => unknown;

            // 854 obf: bootstrap._jl
            method_302: () => void;

            // 854 obf: bootstrap._jq
            method_1622: (arg0: number) => unknown;

            // 854 obf: bootstrap._jp
            method_1623: () => boolean;
        },
        arg1: number
    ): void;

    // 854 obf: bootstrap.bvz._wop
    method_3839(): void;

    // 854 obf: bootstrap.bvz._wor
    method_3840(arg0: unknown): void;

    // 854 obf: bootstrap.bvz._wot
    method_3841(): void;

    // 854 obf: bootstrap.bvz._is
    method_1616(): boolean;

    // 854 obf: bootstrap.bvz._jl
    method_302(): void;

    // 854 obf: bootstrap.bvz._wov
    method_3842(): void;

    // 854 obf: bootstrap.bvz._wox
    method_3843(arg0: number): boolean;

    // 854 obf: bootstrap.bvz._woy
    method_3844(arg0: unknown, arg1: Float32Array, arg2: unknown, arg3: unknown, arg4: number): undefined;

    // 854 obf: bootstrap.bvz._jk
    method_1466(): void | undefined;

    // 854 obf: bootstrap.bvz._jf
    method_612(arg0: DrawableQueueManager, arg1: unknown, arg2: Float32Array, arg3: unknown, arg4?: number): void;

    // 854 obf: bootstrap.bvz._jg
    mainDraw(arg0: unknown, arg1: Float32Array, arg2: unknown, arg3?: number): void;

    // 854 obf: bootstrap.bvz._woz
    method_3845(arg0: number): void;

    // 854 obf: bootstrap.bvz._wpa
    method_2112(arg0: CoordGrid, arg1: boolean): void;

    // 854 obf: bootstrap.bvz._wpc
    method_3846(arg0: CoordGrid): void;

    // 854 obf: bootstrap.bvz._fbe
    method_2402(arg0: CoordFine): void;

    // 854 obf: bootstrap.bvz._wpd
    method_3847(arg0: CoordFine): void;

    // 854 obf: bootstrap.bvz._wpf
    method_3848(): number;

    // 854 obf: bootstrap.bvz._wph
    method_3849(arg0: number[]): void;

    // 854 obf: bootstrap.bvz._wpi
    method_1580(): boolean;

    // 854 obf: bootstrap.bvz._wpk
    method_3850(): undefined;

    // 854 obf: bootstrap.bvz._wpm
    method_3851(arg0: number, arg1: number, arg2: number, arg3: number): void;

    // 854 obf: bootstrap.bvz._wpn
    method_3852(arg0: number): void;

    // 854 obf: bootstrap.bvz._wpp
    method_3853(arg0: number): void;

    // 854 obf: bootstrap.bvz._wpq
    method_3854(arg0: number, arg1: number | undefined): undefined;

    // 854 obf: bootstrap.bvz._wps
    method_3855(arg0: number): undefined;

    // 854 obf: bootstrap.bvz._wpu
    method_3856(): undefined;

    // 854 obf: bootstrap.bvz._wpv
    method_3857(arg0: CoordFine, arg1: boolean): undefined;

    // 854 obf: bootstrap.bvz._wpw
    method_3858(arg0: number): void;

    // 854 obf: bootstrap.bvz._wpx
    method_3859(): void;

    // 854 obf: bootstrap.bvz._fwt
    method_1482(): number;

    // 854 obf: bootstrap.bvz._wpz
    method_3860(): number;

    // 854 obf: bootstrap.bvz._vop
    method_3861(): boolean;

    // 854 obf: bootstrap.bvz._wqb
    method_3862(arg0: number[], arg1: unknown, arg2: unknown): void;

    // 854 obf: bootstrap.bvz._wqc
    method_3863(arg0: number[], arg1: unknown, arg2: unknown): void;

    // 854 obf: bootstrap.bvz._wqe
    method_3864(arg0: number[], arg1: unknown, arg2: boolean, arg3: unknown): undefined;

    // 854 obf: bootstrap.bvz._meu
    method_1663(): void;

    // 854 obf: bootstrap.bvz._wqg
    method_3865(arg0: number | undefined): void;

    // 854 obf: bootstrap.bvz._wqk
    method_3866(): void;

    // 854 obf: bootstrap.bvz._wqn
    method_3523(): boolean;

    // 854 obf: bootstrap.bvz._wqo
    method_3524(): unknown;

    // 854 obf: bootstrap.bvz._wqp
    method_3867(): number | undefined;
    // 854 obf: bootstrap.bvz._hq
    field_2833: {
        interfaceManager: { method_3192: () => unknown; method_2734: unknown };
        field_1662: {
            method_1522(arg0: typeof Js5ConfigGroup_.field_597.field_587, arg1: number): ObjType | null;
            method_1522(arg0: number, arg1: number): unknown;
        };
        field_1679: unknown;
        field_2329: { method_2107: () => number; getGraphicsDefaults: () => { method_2356: () => unknown } };
        method_2311: () => { method_2315: () => unknown };
        field_261: unknown;
        sceneManager: { method_2308: () => { method_2193: () => { method_854: unknown } } };
        field_2582: { method_2378: (arg0: unknown) => void };
        field_3123: { method_3528: (arg0: number | undefined) => void };
    };
    // 854 obf: bootstrap.bvz._wku
    field_4002: { method_2733: (arg0: number | undefined, arg1: boolean, arg2: unknown) => unknown };
    // 854 obf: bootstrap.bvz.slotID
    slotID: number;
    // 854 obf: bootstrap.bvz._bdv
    field_59: unknown;
    // 854 obf: bootstrap.bvz._wkw
    field_4003: unknown;
    // 854 obf: bootstrap.bvz._wkx
    field_4004: string | undefined;
    // 854 obf: bootstrap.bvz._wky
    field_4005: unknown;
    // 854 obf: bootstrap.bvz._wkz
    field_4006: unknown;
    // 854 obf: bootstrap.bvz._ksl
    field_1616: number;
    // 854 obf: bootstrap.bvz._bnn
    tileUnit: number;
    // 854 obf: bootstrap.bvz._wla
    field_4007: number;
    // 854 obf: bootstrap.bvz._wlc
    field_4008: number;
    // 854 obf: bootstrap.bvz._wle
    field_4009: Float32Array;
    // 854 obf: bootstrap.bvz._wlf
    field_4010: ArrayQueue;
    // 854 obf: bootstrap.bvz._wlg
    field_4011: number;
    // 854 obf: bootstrap.bvz._ffo
    field_3853: number;
    // 854 obf: bootstrap.bvz._wli
    field_4012: { field_1518: CoordFine; field_4001: number }[];
    // 854 obf: bootstrap.bvz._umo
    field_2229: number;
    // 854 obf: bootstrap.bvz._wlk
    field_4013: number[];
    // 854 obf: bootstrap.bvz._wll
    field_4014: number;
    // 854 obf: bootstrap.bvz._wln
    field_4015: number[];
    // 854 obf: bootstrap.bvz._wlp
    field_4016: number;
    // 854 obf: bootstrap.bvz._wlq
    field_4017: number;
    // 854 obf: bootstrap.bvz._bra
    field_770: Float32Array;
    // 854 obf: bootstrap.bvz._frw
    field_1709: Float32Array | number[] | undefined;
    // 854 obf: bootstrap.bvz._fry
    field_1710: Float32Array;
    // 854 obf: bootstrap.bvz._wls
    field_4018: boolean;
    // 854 obf: bootstrap.bvz._wlt
    field_4019: Float32Array;
    // 854 obf: bootstrap.bvz._wlv
    field_4020: HitmarksAndHeadbars;
    // 854 obf: bootstrap.bvz._wlw
    field_4021: { method_3806: () => unknown } | undefined;
    // 854 obf: bootstrap.bvz._wlx
    getSharedVertex0: number;
    // 854 obf: bootstrap.bvz._wly
    field_4022: boolean;
    // 854 obf: bootstrap.bvz._wma
    field_4023: boolean;
    // 854 obf: bootstrap.bvz._wmc
    getSharedVertex3: boolean;
    // 854 obf: bootstrap.bvz._fsk
    lightSources: PointLightList;
    // 854 obf: bootstrap.bvz._wme
    field_4024: number;
    // 854 obf: bootstrap.bvz._wmg
    getSharedVertex5: {
        method_2265: () => number;
        method_2261: () => number;
        method_2262: () => number;
        method_2263: () => number;
        method_2264: () => number;
        method_2241: () => number;
        method_2242: () => number;
        method_2243: unknown;
        method_2244: unknown;
        method_2245: unknown;
        method_2246: unknown;
        method_2249: () => number;
        method_2250: unknown;
        method_2251: unknown;
        method_2252: unknown;
        method_2255: () => number;
        method_2256: unknown;
        method_2257: unknown;
        method_2258: unknown;
        method_2247: unknown;
        method_2248: unknown;
        method_2253: unknown;
        method_2254: unknown;
        method_2259: unknown;
        method_2260: unknown;
        method_1482: () => number;
    } | null;
    // 854 obf: bootstrap.bvz._wmi
    getSharedVertex6: Int32Array | null;
    // 854 obf: bootstrap.bvz._wmj
    getSharedVertex7: unknown;
    // 854 obf: bootstrap.bvz._wmk
    getSharedVertex8: number;
    // 854 obf: bootstrap.bvz._wmm
    getSharedVertex9: number;
    // 854 obf: bootstrap.bvz._fsf
    field_1717: AnimatedModel;
    // 854 obf: bootstrap.bvz._fsh
    field_773: unknown;
    // 854 obf: bootstrap.bvz._qsj
    field_4025: FacingController;
    // 854 obf: bootstrap.bvz._wmo
    field_4026: (
        | {
              method_1616: (arg0: unknown, arg1: number) => void;
              method_789: () => unknown;
              method_302: () => void;
              method_1622: (arg0: number) => unknown;
              method_1623: () => boolean;
          }
        | undefined
    )[];
    // 854 obf: bootstrap.bvz._wmp
    field_4027: boolean;
    // 854 obf: bootstrap.bvz._wmr
    field_4028: unknown;
    // 854 obf: bootstrap.bvz._wql
    field_4029: number | undefined;
    // 854 obf: bootstrap.bvz._wqi
    field_4030: number | undefined;
    // 854 obf: bootstrap.bvz._fsd
    field_1715: boolean;
}

// 854 obf: bootstrap.bvz

// Candidate method: _is = build
// Candidate method: _jf = gatherDrawCommands
// Candidate method: _jl = destroy

// 854 obf: bootstrap.bvz.c
const field_6604 = -1;
// 854 obf: bootstrap.bvz.k
const field_6605 = 5;
// 854 obf: bootstrap.bvz.a
const field_6606 = new Float32Array([0, 1, 0]);
// 854 obf: bootstrap.bvz.b
const field_6607 = new CoordGrid();
// 854 obf: bootstrap.bvz.i
const field_6608 = CoordFine();
// 854 obf: bootstrap.bvz.g
const field_6609 = vec3.create();
// 854 obf: bootstrap.bvz.h
const field_6610 = vec3.create();
// 854 obf: bootstrap.bvz.d
const field_6611 = quat4.create();

// 854 obf: bootstrap.bvz.<init>
// 854 obf: bootstrap.bvz
export const PathingEntity = function PathingEntityInitializer(
    this: PathingEntity,
    arg0: {
        // 854 obf: bootstrap.node
        node: unknown;
        // 854 obf: bootstrap.parent
        parent: unknown;
        // 854 obf: bootstrap._cku
        world: unknown;
        // 854 obf: bootstrap._ftn
        field_435: number;
        // 854 obf: bootstrap.level
        level: number;
        // 854 obf: bootstrap._hq
        field_2833: unknown;
        // 854 obf: bootstrap.slotID
        slotID: number;
    }
): void {
    this.field_2833;
    this.field_4002;
    this.slotID = -1;
    if (arg0.node !== undefined && arg0.parent !== undefined && arg0.world !== undefined && arg0.field_435 !== undefined && arg0.level !== undefined && arg0.field_2833 !== undefined && arg0.slotID !== undefined) {
        BrowserRuntime.method_16(this, Entity, arg0.node, arg0.parent, arg0.world, arg0.field_435, arg0.level);
        this.field_2833 = arg0.field_2833 as {
            interfaceManager: { method_3192: () => unknown; method_2734: unknown };
            field_1662: {
                method_1522(arg0: typeof Js5ConfigGroup_.field_597.field_587, arg1: number): ObjType | null;
                method_1522(arg0: number, arg1: number): unknown;
            };
            field_1679: unknown;
            field_2329: { method_2107: () => number; getGraphicsDefaults: () => { method_2356: () => unknown } };
            method_2311: () => { method_2315: () => unknown };
            field_261: unknown;
            sceneManager: { method_2308: () => { method_2193: () => { method_854: unknown } } };
            field_2582: { method_2378: (arg0: unknown) => void };
            field_3123: { method_3528: (arg0: number | undefined) => void };
        };
        this.field_4002 = this.field_2833.interfaceManager.method_3192() as {
            method_2733: (arg0: number | undefined, arg1: boolean, arg2: unknown) => unknown;
        };
        this.slotID = arg0.slotID;
    } else {
        throw new Error('1889 ');
    }
    this.field_59 = undefined;
    this.field_4003 = undefined;
    this.field_4004 = undefined;
    this.field_4005 = undefined;
    this.field_4006 = (class_81 as ((arg0: { entity: PathingEntity }) => class_81) & typeof class_81)({
        entity: this
    });
    this.field_1616 = 0;
    this.tileUnit = 1;
    this.field_4007 = 0;
    this.field_4008 = 0;
    this.field_4009 = new Float32Array(4);
    this.field_4010 = new ArrayQueue(false);
    this.field_4011 = 10;
    this.field_3853 = 0;
    this.field_4012 = new Array<{ field_1518: CoordFine; field_4001: number }>();
    this.field_2229;
    this.field_4013 = [0, 0, 0];
    this.field_4014 = -1;
    this.field_4015 = [0, 0, 0];
    this.field_4016 = -1;
    this.field_4017 = 0;
    this.field_770 = mat3_.create();
    this.field_1709 = undefined;
    this.field_1710 = mat4.create();
    this.field_4018 = false;
    this.field_4019 = mat4.create();
    this.field_4020 = new (HitmarksAndHeadbars as (new (arg0: unknown) => HitmarksAndHeadbars) & typeof HitmarksAndHeadbars)(
        this.field_2833
    );
    this.field_4021 = undefined;
    this.getSharedVertex0 = field_6604;
    this.field_4022 = false;
    this.field_4023 = false;
    this.getSharedVertex3 = true;
    this.lightSources = new PointLightList(undefined, PointLightConstants.field_340);
    this.field_4024 = -1;
    this.getSharedVertex5 = null;
    this.getSharedVertex6 = null;
    this.getSharedVertex7 = undefined;
    this.getSharedVertex8 = 0;
    this.getSharedVertex9 = 0;
    this.field_1717 = new (
        AnimatedModel as (new (
            arg0: { method_1522: (arg0: number, arg1: number) => unknown },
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
    )(this.field_2833.field_1662, this.field_2833.field_1679, undefined, undefined, this.method_1592, this, undefined);
    this.field_773 = null;
    this.field_4025 = (FacingController as ((arg0: unknown) => FacingController) & typeof FacingController)(this.field_2833);
    this.field_4026 = new Array<
        | {
              method_1616: (arg0: unknown, arg1: number) => void;
              method_789: () => unknown;
              method_302: () => void;
              method_1622: (arg0: number) => unknown;
              method_1623: () => boolean;
          }
        | undefined
    >(EffectAnimConstants.field_2934);
    this.method_3797(SequenceConstants.field_1640 * SequenceConstants.field_1641);
    this.method_1461(new Capsule({ empty: true }));
    this.method_3828(CoordFine(0, 0, 0, 0));
    this.field_4027 = true;
    this.field_4028 = null;
    this.field_4029;
    this.field_4030;
    this.field_1715 = false;
} as {
    // 854 obf: bootstrap.bvz.<init>
    new (arg0: {
        // 854 obf: bootstrap.node
        node: unknown;
        // 854 obf: bootstrap.parent
        parent: unknown;
        // 854 obf: bootstrap._cku
        world: unknown;
        // 854 obf: bootstrap._ftn
        field_435: number;
        // 854 obf: bootstrap.level
        level: number;
        // 854 obf: bootstrap._hq
        field_2833: unknown;
        // 854 obf: bootstrap.slotID
        slotID: number;
    }): PathingEntity;

    // 854 obf: bootstrap.bvz.<init>
    (
        this: PathingEntity,
        arg0: {
            // 854 obf: bootstrap.node
            node: unknown;
            // 854 obf: bootstrap.parent
            parent: unknown;
            // 854 obf: bootstrap._cku
            world: unknown;
            // 854 obf: bootstrap._ftn
            field_435: number;
            // 854 obf: bootstrap.level
            level: number;
            // 854 obf: bootstrap._hq
            field_2833: unknown;
            // 854 obf: bootstrap.slotID
            slotID: number;
        }
    ): void;
    // 854 obf: bootstrap.bvz.prototype
    prototype: Pick<
        PathingEntity,
        | 'field_3696'
        | 'method_3816'
        | 'method_2312'
        | 'method_2624'
        | 'method_2064'
        | 'method_2063'
        | 'method_2066'
        | 'method_2065'
        | 'method_3099'
        | 'method_3100'
        | 'method_3817'
        | 'getDisplayName'
        | 'method_2789'
        | 'method_2331'
        | 'method_3818'
        | 'method_3819'
        | 'method_3820'
        | 'method_2333'
        | 'method_3714'
        | 'method_3821'
        | 'method_3822'
        | 'method_2043'
        | 'method_3823'
        | 'method_3824'
        | 'method_2118'
        | 'method_2563'
        | 'method_3825'
        | 'method_3424'
        | 'method_3826'
        | 'method_3827'
        | 'method_3828'
        | 'method_3829'
        | 'method_3797'
        | 'method_3830'
        | 'method_1592'
        | 'method_2117'
        | 'method_3831'
        | 'method_2119'
        | 'method_3832'
        | 'method_3423'
        | 'method_3425'
        | 'method_3833'
        | 'method_2113'
        | 'method_3426'
        | 'method_2116'
        | 'method_3834'
        | 'method_3835'
        | 'method_3836'
        | 'method_3799'
        | 'method_3800'
        | 'method_3801'
        | 'method_3803'
        | 'method_3802'
        | 'method_3646'
        | 'method_3837'
        | 'method_3838'
        | 'method_3839'
        | 'method_3840'
        | 'method_3841'
        | 'method_1616'
        | 'method_302'
        | 'method_3842'
        | 'method_3843'
        | 'method_3844'
        | 'method_1466'
        | 'method_612'
        | 'mainDraw'
        | 'method_3845'
        | 'method_2112'
        | 'method_3846'
        | 'method_2402'
        | 'method_3847'
        | 'method_3848'
        | 'method_3849'
        | 'method_1580'
        | 'method_3850'
        | 'method_3851'
        | 'method_3852'
        | 'method_3853'
        | 'method_3854'
        | 'method_3855'
        | 'method_3856'
        | 'method_3857'
        | 'method_3858'
        | 'method_3859'
        | 'method_1482'
        | 'method_3860'
        | 'method_3861'
        | 'method_3862'
        | 'method_3863'
        | 'method_3864'
        | 'method_1663'
        | 'method_3865'
        | 'method_3866'
        | 'method_3523'
        | 'method_3524'
        | 'method_3867'
    >;
};
BrowserRuntime.method_15(Entity, PathingEntity);

// 854 obf: bootstrap.bvz._wms
if (!Reflect.set(PathingEntity.prototype, 'field_3696', field_6604)) {
    throw new TypeError('Cannot write property field_3696');
}
// 854 obf: bootstrap.bvz
class PathingEntityMethods {
    // 854 obf: bootstrap.bvz._wmu
    method_3816(this: PathingEntity): unknown {
        return this.field_2833;
    }

    // 854 obf: bootstrap.bvz._ipq
    method_2312(this: PathingEntity): number {
        return this.slotID;
    }

    // 854 obf: bootstrap.bvz._hjo
    method_2624(): undefined {
        return undefined;
    }

    // 854 obf: bootstrap.bvz._ojb
    method_2064(): null {
        return null;
    }

    // 854 obf: bootstrap.bvz._kis
    method_2063(): null {
        return null;
    }

    // 854 obf: bootstrap.bvz._ojf
    method_2066(): null {
        return null;
    }

    // 854 obf: bootstrap.bvz._kiw
    method_2065(): null {
        return null;
    }

    // 854 obf: bootstrap.bvz._qae
    method_3099(arg0?: unknown): void {}

    // 854 obf: bootstrap.bvz._qag
    method_3100(): void {}

    // 854 obf: bootstrap.bvz._ojj
    method_3817(arg0?: unknown, arg1?: unknown): undefined {
        return undefined;
    }

    // 854 obf: bootstrap.bvz._ffs
    getDisplayName(this: PathingEntity): unknown {
        return this.field_59;
    }

    // 854 obf: bootstrap.bvz._fft
    method_2789(this: PathingEntity, arg0: string): void {
        this.field_59 = arg0;
    }

    // 854 obf: bootstrap.bvz._wmw
    method_2331(this: PathingEntity): unknown {
        return this.field_4003;
    }

    // 854 obf: bootstrap.bvz._wmx
    method_3818(this: PathingEntity, arg0: unknown): void {
        this.field_4003 = arg0;
    }

    // 854 obf: bootstrap.bvz._wmz
    method_3819(this: PathingEntity, arg0: string): void {
        this.field_4004 = arg0;
    }

    // 854 obf: bootstrap.bvz._wna
    method_3820(this: PathingEntity, arg0: unknown): void {
        this.field_4005 = arg0;
    }

    // 854 obf: bootstrap.bvz._wnc
    method_2333(this: PathingEntity, arg0: boolean): string | undefined {
        let var1 = '';
        if (this.field_4004 !== undefined) {
            var1 = this.field_4004;
        }
        if (arg0) {
            var1 += this.field_59;
        } else {
            var1 += this.field_4003;
        }
        if (this.field_4005 !== undefined) {
            var1 += this.field_4005;
        }
        return var1;
    }

    // 854 obf: bootstrap.bvz._wne
    method_3714(this: PathingEntity): unknown {
        return this.field_4006;
    }

    // 854 obf: bootstrap.bvz._wng
    method_3821(this: PathingEntity): number {
        return this.field_1616;
    }

    // 854 obf: bootstrap.bvz._wnh
    method_3822(this: PathingEntity, arg0: number): void {
        this.field_1616 = arg0;
    }

    // 854 obf: bootstrap.bvz._uop
    method_2043(this: PathingEntity): number {
        return this.tileUnit;
    }

    // 854 obf: bootstrap.bvz._wnj
    method_3823(this: PathingEntity, arg0?: unknown): void {
        this.field_4009[3] = 1;
    }

    // 854 obf: bootstrap.bvz._wnl
    method_3824(this: PathingEntity, arg0: number): void {
        this.field_4009[3] = -1;
        this.field_4007 = Date.now();
        this.field_4008 = arg0;
    }

    // 854 obf: bootstrap.bvz._vns
    method_2118(): number {
        return PlayerGroupMembershipStatus.field_2326;
    }

    // 854 obf: bootstrap.bvz._vnr
    method_2563(): boolean {
        return false;
    }

    // 854 obf: bootstrap.bvz._wnn
    method_3825(this: PathingEntity, arg0: boolean): void {
        this.field_4023 = arg0;
    }

    // 854 obf: bootstrap.bvz._wno
    method_3424(this: PathingEntity): boolean {
        return this.field_4023;
    }

    // 854 obf: bootstrap.bvz._wnq
    method_3826(this: PathingEntity, arg0: Packet, arg1: number): undefined {
        if (arg1 === 0) {
            return;
        }
        const var1 = arg0.getPos();
        let var2 = undefined;
        let var3 = 0;
        if (this.field_4010.method_68() === 0) {
            var2 = this.method_3817(arg0, undefined);
            var3 = arg0.getPos() - var1;
        }
        if (var2 !== undefined || this.field_4010.method_68() !== 0) {
            const var4 = Packet(undefined, arg0.getData().slice(var1, var1 + arg1)) as Packet & {
                state: undefined;
            };
            var4.state = var2;
            var4.setPos(var3);
            this.field_4010.method_1069(var4);
            arg0.setPos(var1 + arg1);
        }
    }

    // 854 obf: bootstrap.bvz._wnr
    method_3827(this: PathingEntity, arg0: number): { field_1518: CoordFine; field_4001: number } {
        return this.field_4012[arg0];
    }

    // 854 obf: bootstrap.bvz._wns
    method_3828(this: PathingEntity, arg0: CoordFine, arg1?: number): void {
        if (this.field_3853 < this.field_4011) {
            this.field_3853++;
        } else {
            for (let var1 = 0; var1 < this.field_3853 - 1; var1++) {
                this.field_4012[var1] = this.field_4012[var1 + 1];
            }
        }
        (this.field_4012[this.field_3853 - 1] as
            { field_1518: CoordFine; field_4001: number } | { field_1518: CoordFine; field_4001: number | undefined }) = {
            field_1518: CoordFine(arg0),
            field_4001: arg1
        };
        this.method_1663();
    }

    // 854 obf: bootstrap.bvz._wnt
    method_3829(this: PathingEntity): void {
        this.field_4012.splice(0, 1);
        this.field_3853--;
        if (this.getSharedVertex8 > 0) {
            this.getSharedVertex8--;
        }
    }

    // 854 obf: bootstrap.bvz._cbc
    method_3797(this: PathingEntity, arg0: number): void {
        this.field_2229 = arg0;
        this.field_4025.method_3797(arg0);
    }

    // 854 obf: bootstrap.bvz._wnv
    method_3830(
        this: PathingEntity,
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: number
    ): void {
        const var1 = this.field_2833.field_2329.method_2107();
        this.field_4013[0] = arg0 * MapConstants.field_982;
        this.field_4013[2] = arg1 * MapConstants.field_982;
        this.field_4015[0] = arg2 * MapConstants.field_982;
        this.field_4015[2] = arg3 * MapConstants.field_982;
        this.field_4014 = arg4 + var1;
        this.field_4016 = arg5 + var1;
        this.field_4017 = arg6;
        let var2: Float32Array;
        if (this.field_3853 === 0) {
            this.method_828(field_6609);
            var2 = field_6609;
        } else {
            var2 = this.field_4012[this.field_4012.length - 1].field_1518.field_1468;
            this.field_4012.splice(0, this.field_4012.length - 1);
            this.field_3853 = 1;
        }
        this.field_4013[0] += var2[0];
        this.field_4013[2] += var2[2];
        this.field_4015[0] += var2[0];
        this.field_4015[2] += var2[2];
        this.getSharedVertex8 = 0;
    }

    // 854 obf: bootstrap.bvz._jd
    method_1592(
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
            if (this.field_2833 === undefined) {
                return;
            }
            const var1 = this.field_2833.method_2311();
            if (var1.method_2315() !== this) {
                return;
            }
        }
        const var2 = (
            SoundSystem.method_1438 as ((
                arg0: number,
                arg1: number,
                arg2: number,
                arg3: number,
                arg4: number,
                arg5: PathingEntity,
                arg6: number,
                arg7: { field_1377: number; maxDistance: number },
                arg8: number[],
                arg9: number,
                arg10: number
            ) => { method_1025: () => number } | undefined) &
                typeof SoundSystem.method_1438
        )(
            SoundType.field_1455,
            arg0,
            arg1,
            arg3 != -1 ? (arg2 * arg3) / 100 : arg2,
            SubBussType.field_1137,
            this,
            arg4 > 0 ? SoundShape.field_1440 : SoundShape.field_1444,
            {
                field_1377: 0,
                maxDistance: arg4
            },
            (this.method_1079() as { method_1488: () => number[] }).method_1488(),
            this.method_1446(),
            arg8
        );
        if (var2 !== undefined) {
            (var2 as typeof var2 & { start: () => void }).start();
            (this.method_1487 as ((arg0: unknown) => void) & typeof this.method_1487)(var2);
        }
    }

    // 854 obf: bootstrap.bvz._wny
    method_2117(this: PathingEntity): HitmarksAndHeadbars {
        return this.field_4020;
    }

    // 854 obf: bootstrap.bvz._woa
    method_3831(this: PathingEntity): AnimatedModel {
        return this.field_1717;
    }

    // 854 obf: bootstrap.bvz._woc
    method_2119(this: PathingEntity): unknown {
        if ((this as PathingEntity & { method_3868: unknown }).method_3868 === undefined || !(this as PathingEntity & { method_3868: () => unknown }).method_3868()) {
            return this.field_4021;
        }
    }

    // 854 obf: bootstrap.bvz._wod
    method_3832(this: PathingEntity, arg0: { method_3806: () => unknown } | undefined): void {
        this.field_4021 = arg0;
    }

    // 854 obf: bootstrap.bvz._wof
    method_3423(this: PathingEntity): number {
        return this.getSharedVertex0;
    }

    // 854 obf: bootstrap.bvz._wog
    method_3425(this: PathingEntity, arg0: number): void {
        this.getSharedVertex0 = arg0;
    }

    // 854 obf: bootstrap.bvz._ojv
    method_3833(): number {
        return field_6604;
    }

    // 854 obf: bootstrap.bvz._woh
    method_2113(this: PathingEntity): boolean {
        return this.field_4022;
    }

    // 854 obf: bootstrap.bvz._woi
    method_3426(this: PathingEntity, arg0: boolean): void {
        this.field_4022 = arg0;
    }

    // 854 obf: bootstrap.bvz._oia
    method_2116(): null {
        return null;
    }

    // 854 obf: bootstrap.bvz._wok
    method_3834(this: PathingEntity, arg0: number): void {
        this.field_4024 = arg0;
        this.getSharedVertex5 = null;
    }

    // 854 obf: bootstrap.bvz._oin
    method_3835(this: PathingEntity): number {
        return this.field_4024;
    }

    // 854 obf: bootstrap.bvz._wol
    method_3836(this: PathingEntity): unknown {
        return this.getSharedVertex5;
    }

    // 854 obf: bootstrap.bvz._cbf
    method_3799(this: PathingEntity, arg0: number | undefined): void {
        this.field_4025.method_3799(arg0);
    }

    // 854 obf: bootstrap.bvz._cbh
    method_3800(this: PathingEntity, arg0: unknown): void {
        this.field_4025.method_3800(arg0);
    }

    // 854 obf: bootstrap.bvz._cbi
    method_3801(this: PathingEntity, arg0: number, arg1: number): void {
        this.field_4025.method_3801(arg0, arg1);
    }

    // 854 obf: bootstrap.bvz._cbm
    method_3803(this: PathingEntity, arg0: number): void {
        this.field_4025.method_3803(arg0);
    }

    // 854 obf: bootstrap.bvz._cbk
    method_3802(this: PathingEntity, arg0: number | undefined): void {
        this.field_4025.method_3802(arg0);
    }

    // 854 obf: bootstrap.bvz._ccg
    method_3646(this: PathingEntity): number {
        return this.field_4025.method_3646();
    }

    // 854 obf: bootstrap.bvz._wom
    method_3837(
        this: PathingEntity,
        arg0: number
    ):
        | {
              method_1616: (arg0: unknown, arg1: number) => void;
              method_789: () => unknown;
              method_302: () => void;
              method_1622: (arg0: number) => unknown;
              method_1623: () => boolean;
          }
        | undefined {
        return this.field_4026[arg0];
    }

    // 854 obf: bootstrap.bvz._won
    method_3838(
        this: PathingEntity,
        arg0: {
            // 854 obf: bootstrap._is
            method_1616: (arg0: unknown, arg1: number) => void;

            // 854 obf: bootstrap._ir
            method_789: () => unknown;

            // 854 obf: bootstrap._jl
            method_302: () => void;

            // 854 obf: bootstrap._jq
            method_1622: (arg0: number) => unknown;

            // 854 obf: bootstrap._jp
            method_1623: () => boolean;
        },
        arg1: number
    ): void {
        if (arg1 < 0 || arg1 >= EffectAnimConstants.field_2934) {
            throw new Error('1890 ' + arg1);
        }
        this.field_4026[arg1] = arg0;
    }

    // 854 obf: bootstrap.bvz._wop
    method_3839(this: PathingEntity): void {
        this.getSharedVertex5 = null;
        this.getSharedVertex7 = undefined;
        this.field_1717.method_1652();
    }

    // 854 obf: bootstrap.bvz._wor
    method_3840(this: PathingEntity, arg0: number): void {
        for (let var1 = 0; var1 < this.field_4026.length; var1++) {
            if (this.field_4026[var1] !== undefined) {
                this.field_4026[var1]!.method_1616(arg0, this.getSharedVertex8);
                if (this.field_4026[var1]!.method_789()) {
                    this.field_4026[var1]!.method_302();
                    this.field_4026[var1] = undefined;
                }
            }
        }
    }

    // 854 obf: bootstrap.bvz._wot
    method_3841(this: PathingEntity): void {
        let var1 = this.field_4010.method_1071();
        while (var1 !== undefined) {
            (var1 as typeof var1 & { state: unknown }).state = this.method_3817(var1, (var1 as typeof var1 & { state: unknown }).state);
            if ((var1 as typeof var1 & { state: unknown }).state === undefined) {
                this.field_4010.method_1070();
                var1 = this.field_4010.method_1071();
            } else {
                break;
            }
        }
    }

    // 854 obf: bootstrap.bvz._is
    method_1616(this: PathingEntity): boolean {
        const var1 = this.field_2833.field_2329.method_2107();
        this.getSharedVertex0 = field_6604;
        if (this.method_1469()) {
            this.getSharedVertex0 = this.method_3833();
        }
        const var2 = this.method_2064();
        const var3 = this.method_2063();
        if (var2 === undefined) {
            return true;
        }
        if (var2 === null) {
            return false;
        }
        const var4 = this.field_1717.method_1641();
        const var5 = var4 !== null && var4.method_587();
        if (var5) {
            this.method_3099(var4);
        }
        const var6 = this.field_1717.method_1642();
        if (this.getSharedVertex5 === null && this.method_3835() !== -1) {
            this.getSharedVertex5 = this.field_2833.field_1662.method_1522(Js5ConfigGroup_.field_609.field_587, this.method_3835()) as {
                method_2265: () => number;
                method_2261: () => number;
                method_2262: () => number;
                method_2263: () => number;
                method_2264: () => number;
                method_2241: () => number;
                method_2242: () => number;
                method_2243: unknown;
                method_2244: unknown;
                method_2245: unknown;
                method_2246: unknown;
                method_2249: () => number;
                method_2250: unknown;
                method_2251: unknown;
                method_2252: unknown;
                method_2255: () => number;
                method_2256: unknown;
                method_2257: unknown;
                method_2258: unknown;
                method_2247: unknown;
                method_2248: unknown;
                method_2253: unknown;
                method_2254: unknown;
                method_2259: unknown;
                method_2260: unknown;
                method_1482: () => number;
            } | null;
            if (this.getSharedVertex5 === null) {
                return false;
            }
            this.method_3842();
        }
        const var7 = (
            this.field_1717.method_1616 as ((arg0: number, arg1: unknown, arg2: unknown, arg3: typeof var3) => boolean) &
                typeof this.field_1717.method_1616
        )(var1, this.field_2833.field_261, var2, var3);
        const var8 = this.field_1717.method_1641() !== null || this.field_1717.method_1643();
        if (!var8) {
            this.method_3100();
        } else {
            this.method_3099(var6);
        }
        this.method_3840(var1);
        if (this.field_4021 !== undefined && Date.now() > (this.field_4021.method_3806() as number)) {
            this.field_4021 = undefined;
        }
        if (!var7) {
            return false;
        }
        return true;
    }

    // 854 obf: bootstrap.bvz._jl
    method_302(this: PathingEntity): void {
        this.method_1484();
        (this as PathingEntity & { method_1652: () => void }).method_1652();
        this.field_1717.method_302();
        this.field_773 = null;
        for (let var1 = 0; var1 < this.field_4026.length; var1++) {
            if (this.field_4026[var1] !== undefined) {
                this.field_4026[var1]!.method_302();
                this.field_4026[var1] = undefined;
            }
        }
        (this.method_1079() as { method_1764: () => void }).method_1764();
    }

    // 854 obf: bootstrap.bvz._wov
    method_3842(this: PathingEntity): void {
        const var1 = this.field_1717.method_1637();
        if (this.getSharedVertex5 !== null && this.getSharedVertex5.method_2265() !== -1 && (var1 === null || var1.method_1610() !== this.getSharedVertex5.method_2265())) {
            this.field_1717.method_1651(this.getSharedVertex5.method_2265(), true);
        }
        if (this.getSharedVertex5 !== null && this.getSharedVertex5.method_2265() === -1) {
            this.field_1717.field_1681 = null;
        }
    }

    // 854 obf: bootstrap.bvz._wox
    method_3843(this: PathingEntity, arg0: number): boolean {
        return this.field_4014 > arg0 || this.field_4016 > arg0;
    }

    // 854 obf: bootstrap.bvz._woy
    method_3844(this: PathingEntity, arg0: unknown, arg1: Float32Array, arg2: unknown, arg3: unknown, arg4: number): undefined {
        if (arg0 !== null && (arg0 === undefined || this.method_1468(arg0))) {
            const var1 = this.field_1717.method_1649();
            if (var1 === null || var1 === undefined || ((this as PathingEntity & { method_2115: unknown }).method_2115 !== undefined && (this as PathingEntity & { method_2115: () => boolean }).method_2115() === true)) {
                this.method_1470(false);
                return;
            }
            if ((this.method_1450() as { method_1987: () => unknown }).method_1987()) {
                this.method_1470(false);
                return;
            }
            if (var1.method_917() === 0) {
                this.method_1470(false);
                return;
            }
            if (this.field_1709 !== undefined) {
                mat4.method_24(arg1, this.field_1709, this.field_1710);
                this.field_4018 = true;
            } else {
                this.field_4018 = false;
            }
            const var2 = this.field_4018 ? this.field_1710 : arg1;
            mat4.method_43(var2, this.field_770);
            this.field_773 = this.method_3861() ? this.field_1717.method_1657(arg4, this.getSharedVertex8) : null;
            if (this.field_1717.method_1641() === null && !this.field_1717.method_1643() && !this.method_3843(arg4)) {
                this.getSharedVertex6 = null;
                this.getSharedVertex7 = undefined;
            }
            this.field_1717.method_1660(var2);
            const var3 = this.method_1460();
            if (var3 !== undefined) {
                const var4 = (this.method_1450() as { method_1560: () => unknown }).method_1560();
                const var5 = (
                    this.method_1079() as {
                        method_1561: () => {
                            method_81: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: {} | null) => unknown;
                        };
                    }
                )
                    .method_1561()
                    .method_81(arg3, arg2, (var4 as { width: unknown }).width, (var4 as { height: unknown }).height, var3);
                (this.method_1463 as ((arg0: typeof var5) => void) & typeof this.method_1463)(var5);
                if (var5) {
                    (this.method_1450() as { method_1562: (arg0: PathingEntity) => void }).method_1562(this);
                }
            }
            if (this.field_4009[3] < 0) {
                this.field_4009[3] = Math.min(0, -(1 - (Date.now() - this.field_4007) / this.field_4008));
            }
            this.method_1466();
            this.method_1470(true);
        } else if (!this.method_1469()) {
            return;
        }

        if (this.getSharedVertex3) {
            this.method_3855(arg4);
        }
        if (this.field_4027) {
            this.method_3856();
        }
        if (arg0 !== undefined) {
            if (this.getSharedVertex0 === field_6604 || this.field_4022) {
                this.method_1472(false);
                return;
            }
            const var6 = EffectManager.method_703();
            const var7 = var6!.method_126(EffectId.field_87);
            if (var7) {
                const var8 = var6!.method_608(EffectId.field_87);
                let var9 = var8.field_737;
                if (this.field_2833 !== undefined) {
                    const var10 = this.field_2833.method_2311();
                    if (var10.method_2315() === this) {
                        var9 = var8.field_735;
                    }
                }
                if (var8.method_655() < var9) {
                    this.method_1472(false);
                    return;
                }
            }
            this.method_1472(true);
        }
    }

    // 854 obf: bootstrap.bvz._jk
    method_1466(this: PathingEntity): void | undefined {
        let var1 = 0;
        if (this.field_1717 !== null) {
            if (this.field_1717.method_729()) {
                this.method_1465(DrawableSortFlags.field_1502);
                return;
            }
            if (this.field_1717.method_1645() !== null) {
                var1 |= DrawableSortFlags.field_1501;
            }
        }
        if (this.field_4009[3] < 0) {
            this.method_1465(DrawableSortFlags.field_1502);
            return;
        }
        const var2 = this.field_1717.method_1649();
        if (var2 !== null && var2 !== undefined) {
            if (var2.method_922()) {
                var1 |= DrawableSortFlags.field_1501;
            }
            if (var2.method_923()) {
                var1 |= DrawableSortFlags.field_1499;
            }
            this.method_1465(var1);
        }
    }

    // 854 obf: bootstrap.bvz._jf
    method_612(this: PathingEntity, arg0: DrawableQueueManager, arg1: unknown, arg2: Float32Array, arg3: unknown, arg4?: number): void {
        const var1 = EffectManager.method_703();
        const var2 = var1!.method_608(EffectId.field_85);
        const var3 = var1!.method_126(EffectId.field_87);
        const var4 = this.lightSources.method_592() > 0 && !var3 && var2.isEnabled();
        if (var4) {
            (var2 as { method_597: (arg0: PointLightList) => void }).method_597(this.lightSources);
        }
        let var5: Float32Array | undefined = undefined;
        if (this.field_4009[3] < 0) {
            var5 = this.field_4009;
        }
        (
            this.field_1717.method_1649() as ReturnType<typeof this.field_1717.method_1649> & {
                method_612: (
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
        ).method_612(arg0, arg3, arg1, this.field_4018 ? this.field_1710 : arg2, this.field_770, this.field_773, false, arg4, var5);
        arg0.setDrawGathering(RenderPassType.field_86, false);
        if (!var3 && (arg4 === undefined || arg4 === AlphaMode.field_497)) {
            (this.field_1717.method_1661 as ((arg0_2: typeof arg0, arg1_2: typeof arg1) => void) & typeof this.field_1717.method_1661)(
                arg0,
                arg1
            );
        }
        arg0.decreaseDrawCount(RenderPassType.field_86);
        if (var4) {
            var2.method_598();
        }
    }

    // 854 obf: bootstrap.bvz._jg
    mainDraw(this: PathingEntity, arg0: unknown, arg1: Float32Array, arg2: unknown, arg3?: number): void {
        const var1 = EffectManager.method_703();
        const var2 = var1!.method_608(EffectId.field_85);
        const var3 = var1!.method_126(EffectId.field_87);
        const var4 = this.lightSources.method_592() > 0 && !var3 && var2.isEnabled();
        if (var4) {
            (var2 as { method_597: (arg0: PointLightList) => void }).method_597(this.lightSources);
        }
        const var5 = this.field_1717.method_1649();
        let var6: Float32Array | undefined = undefined;
        if ((this as PathingEntity & { fadeIn: number }).fadeIn < 0) {
            var6 = this.field_4009;
        }
        (
            var5 as typeof var5 & {
                method_755: (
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
        ).method_755(arg2, arg0, this.field_4018 ? this.field_1710 : arg1, this.field_770, this.field_773, false, arg3, var6);
        if (!var3 && !var1!.method_126(EffectId.field_86) && (arg3 === undefined || arg3 === AlphaMode.field_497)) {
            this.field_1717.method_1662(arg0);
        }
        if (var4) {
            var2.method_598();
        }
    }

    // 854 obf: bootstrap.bvz._woz
    method_3845(this: PathingEntity, arg0: number): void {
        const var1 = arg0 - this.tileUnit;
        if (var1 !== 0) {
            const var2 = this.method_1079();
            (var2 as { method_48: (arg0: Float32Array<ArrayBufferLike>) => void }).method_48(field_6609);
            field_6609[0] += (var1 * MapConstants.field_982) / 2;
            field_6609[2] += (var1 * MapConstants.field_982) / 2;
            (var2 as { method_1766: (arg0: Float32Array<ArrayBufferLike>) => void }).method_1766(field_6609);
            this.tileUnit = arg0;
            this.field_4027 = true;
        }
    }

    // 854 obf: bootstrap.bvz._wpa
    method_2112(this: PathingEntity, arg0: CoordGrid, arg1: boolean): void {
        (this.method_1079() as { method_48: (arg0: Float32Array<ArrayBufferLike>) => void }).method_48(field_6609);
        let var1 = 0;
        if (!arg1) {
            var1 = this.tileUnit / 2;
        }
        arg0.level = this.method_1446();
        arg0.x = Math.floor(field_6609[0] / MapConstants.field_982 - var1);
        arg0.field_948 = Math.floor(field_6609[2] / MapConstants.field_982 - var1);
    }

    // 854 obf: bootstrap.bvz._wpc
    method_3846(this: PathingEntity, arg0: CoordGrid): void {
        if (this.field_3853 < 1) {
            this.method_2112(arg0, false);
        } else {
            const var1 = this.tileUnit / 2;
            const var2 = this.method_3827(this.field_3853 - 1);
            arg0.level = var2.field_1518.level;
            arg0.x = Math.floor(var2.field_1518.field_1468[0] / MapConstants.field_982 - var1);
            arg0.field_948 = Math.floor(var2.field_1518.field_1468[2] / MapConstants.field_982 - var1);
        }
    }

    // 854 obf: bootstrap.bvz._fbe
    method_2402(this: PathingEntity, arg0: CoordFine): void {
        arg0.level = this.method_1446();
        (this.method_1079() as { method_48: (arg0: unknown) => void }).method_48(arg0.field_1468);
    }

    // 854 obf: bootstrap.bvz._wpd
    method_3847(this: PathingEntity, arg0: CoordFine): void {
        if (this.field_3853 < 1) {
            this.method_2402(arg0);
        } else {
            const var1 = this.method_3827(this.field_3853 - 1);
            arg0.set(var1.field_1518);
        }
    }

    // 854 obf: bootstrap.bvz._wpf
    method_3848(this: PathingEntity): number {
        if (this.field_3853 < 1) {
            return MoveSpeed.field_2202;
        } else {
            const var1 = this.method_3827(this.field_3853 - 1);
            return var1.field_4001;
        }
    }

    // 854 obf: bootstrap.bvz._wph
    method_3849(this: PathingEntity, arg0: number[]): void {
        (this.method_1079() as { method_48: (arg0: number[]) => void }).method_48(arg0);
        arg0[1] += 1024;
    }

    // 854 obf: bootstrap.bvz._wpi
    method_1580(this: PathingEntity): boolean {
        let var1: number | undefined = undefined;

        const var2 = this.field_2833.sceneManager.method_2308();
        if (var2 === null) {
            return false;
        }
        const var3 = this.method_1079();
        if (!(var3 as { method_1708: () => unknown }).method_1708()) {
            const var4 = var2.method_2193();
            (var4.method_854 as (arg0: unknown) => void)(var3);
            this.method_1445(var4);
            this.method_1451(var2);
            if (this.slotID === (this.field_2833.method_2311() as { method_2315: () => unknown } & { method_2312: () => number }).method_2312() && (this.field_2833.method_2311() as { method_2315: () => unknown } & { method_3869: () => unknown }).method_3869()) {
                this.field_2833.field_2582.method_2378(this.field_2833.field_2329.getGraphicsDefaults().method_2356());
                (this.field_2833.method_2311() as { method_2315: () => unknown } & { method_3870: (arg0: boolean) => void }).method_3870(
                    false
                );
            }
        }
        const var5 = this.field_2833.field_2329.method_2107();
        if (this.method_3843(var5)) {
            if (this.getSharedVertex6 !== null && !this.field_1717.method_1643()) {
                this.field_1717.method_1650(this.getSharedVertex6[0], 0, this.getSharedVertex7);
            }
            if (this.field_1717.method_1643()) {
                this.field_4014++;
                this.field_4016++;
                this.getSharedVertex9++;
                return false;
            }
        }
        if (this.field_4014 > var5) {
            this.method_3852(var5);
            return true;
        }
        if (this.field_4016 > var5) {
            this.method_3853(var5);
            return true;
        }
        let var6 = MoveSpeed.field_2202;
        const var7 = field_6609;
        if (this.field_3853 > 0) {
            const var8 = this.field_1717.method_1641();
            if (var8 !== null && !(var8 as typeof var8 & { method_1622: (arg0: number) => unknown }).method_1622(this.getSharedVertex8)) {
                this.getSharedVertex9++;
                return false;
            }
            for (let var9 = 0; var9 < this.field_4026.length; var9++) {
                if (this.field_4026[var9] !== undefined && !this.field_4026[var9]!.method_1622(this.getSharedVertex8)) {
                    this.getSharedVertex9++;
                    return false;
                }
            }
            const var10 = field_6610;
            (var3 as { method_48: (arg0: Float32Array<ArrayBufferLike>) => void }).method_48(var7);
            const var11 = this.method_3827(0);
            const var12 = var11.field_1518.field_1468;
            (vec3.method_23 as ((arg0: typeof var12, arg1: typeof var7, arg2: typeof var10) => number[]) & typeof vec3.method_23)(
                var12,
                var7,
                var10
            );
            var6 = var11.field_4001;
            if (var11.field_1518.level !== this.method_1446() || Math.abs(var10[0]) > MapConstants.field_982 * 2 || Math.abs(var10[2]) > MapConstants.field_982 * 2) {
                const var13 = this.method_3827(this.field_3853 - 1);
                this.method_3857(var13.field_1518, true);
                this.method_3829();
                return true;
            }
            var1 = AngleUtils_.method_1846(var10[0], var10[2]);
            if (var10[0] !== 0 || var10[2] !== 0) {
                this.method_3802(var1);
            }
            let var14 = MapConstants.field_982 / 32;
            const var15 = false;
            let var16 = true;
            if ((this as PathingEntity & { field_2009: unknown }).field_2009 !== undefined && (this as PathingEntity & { field_2009: unknown }).field_2009 !== null) {
                var16 = (this as PathingEntity & { field_2009: { walksmoothing: boolean } }).field_2009.walksmoothing;
            }
            if (var16) {
                if (!var15) {
                    if (this.field_3853 > 3) {
                        var14 = MapConstants.field_982 / 16;
                    } else if (this.field_3853 > 2) {
                        var14 = MapConstants.field_982 / 32 + MapConstants.field_982 / 64;
                    }
                }
            } else if (!var15) {
                if (this.field_3853 > 2) {
                    var14 = MapConstants.field_982 / 16;
                } else if (this.field_3853 > 1) {
                    var14 = MapConstants.field_982 / 32 + MapConstants.field_982 / 64;
                }
            }

            if (var6 === MoveSpeed.field_2203) {
                var14 /= 2;
            } else if (var6 === MoveSpeed.field_2205) {
                var14 *= 2;
            }

            if (this.getSharedVertex9 > 0) {
                var14 = MapConstants.field_982 / 16;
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

            (var3 as { method_1766: (arg0: Float32Array<ArrayBufferLike>) => void }).method_1766(var7);
            if (var7[0] === var12[0] && var7[2] === var12[2]) {
                this.method_3829();
            }
            this.getSharedVertex3 = true;
            this.field_4027 = true;
        } else {
            this.getSharedVertex9 = 0;
        }
        if (this.getSharedVertex5 !== null) {
            this.method_3854(var6, var1);
        }
        if (this.getSharedVertex6 !== null && !this.field_1717.method_1643()) {
            if (this.field_1717.method_1650(this.getSharedVertex6[MoveSpeed.method_2015(var6)], 0, this.getSharedVertex7) !== null) {
                this.getSharedVertex8 = this.field_3853;
            }
        }
        (var3 as { method_1767: (arg0: number) => void }).method_1767(this.method_1478(0, 0, true) + field_6605);
        if (this.field_1515 === false) {
            return true;
        }
        this.method_3859();
        return true;
    }

    // 854 obf: bootstrap.bvz._wpk
    method_3850(this: PathingEntity): undefined {
        if (this.getSharedVertex5 !== null) {
            if (this.getSharedVertex5.method_2261() !== 0 || this.getSharedVertex5.method_2262() !== 0) {
                this.method_3851(
                    this.getSharedVertex5.method_2261(),
                    this.getSharedVertex5.method_2262(),
                    this.getSharedVertex5.method_2263(),
                    this.getSharedVertex5.method_2264()
                );
                return;
            }
        }
        this.field_1709 = undefined;
        this.field_1715 = false;
    }

    // 854 obf: bootstrap.bvz._wpm
    method_3851(this: PathingEntity, arg0: number, arg1: number, arg2: number, arg3: number): void {
        const var1 = Math.PI * 2;

        this.field_1709 = undefined;
        const var6 = arg0 / 2;
        const var7 = arg1 / 2;
        field_6609[0] = field_6609[1] = 0;
        field_6609[2] = 1;
        quat4.method_40(
            (
                this.method_1079() as { method_831: (arg0: Float32Array<ArrayBuffer>) => number[] | Float32Array<ArrayBufferLike> }
            ).method_831(field_6611),
            field_6609
        );
        const var8 = Math.atan2(field_6609[0], field_6609[2]);
        const var9 = Math.sin(var8);
        const var10 = Math.cos(var8);
        let var2 = -var6;
        let var3 = -var7;
        let var4 = var3 * var9 + var2 * var10;
        let var5 = var3 * var10 - var2 * var9;
        const var11 = this.method_1477(var4, var5, true);
        var2 = var6;
        var3 = -var7;
        var4 = var3 * var9 + var2 * var10;
        var5 = var3 * var10 - var2 * var9;
        const var12 = this.method_1477(var4, var5, true);
        var2 = -var6;
        var3 = var7;
        var4 = var3 * var9 + var2 * var10;
        var5 = var3 * var10 - var2 * var9;
        const var13 = this.method_1477(var4, var5, true);
        var2 = var6;
        var3 = var7;
        var4 = var3 * var9 + var2 * var10;
        var5 = var3 * var10 - var2 * var9;
        const var14 = this.method_1477(var4, var5, true);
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
                this.field_1709 = mat4.method_22(this.field_4019);
                mat4.method_49(this.field_1709, var19);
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
                if (this.field_1709 === undefined) {
                    this.field_1709 = mat4.method_22(this.field_4019);
                }
                mat4.method_51(this.field_1709, var21);
            }
        }
        let var23 = var11 + var14;
        if (var12 + var13 > var23) {
            var23 = var12 + var13;
        }
        if (var23 !== 0) {
            field_6609[0] = field_6609[2] = 0;
            field_6609[1] = var23 / 2;
            if (this.field_1709 === undefined) {
                this.field_1709 = mat4.method_22(this.field_4019);
            }
            mat4.translate(this.field_1709, field_6609);
        }
    }

    // 854 obf: bootstrap.bvz._wpn
    method_3852(this: PathingEntity, arg0: number): void {
        const var1 = this.field_4014 - arg0;
        this.method_828(field_6609);
        field_6609[0] += (this.field_4013[0] - field_6609[0]) / var1;
        field_6609[2] += (this.field_4013[2] - field_6609[2]) / var1;
        const var2 = this.method_1079();
        (var2 as { method_1766: (arg0: Float32Array<ArrayBufferLike>) => void }).method_1766(field_6609);
        (var2 as { method_1767: (arg0: number) => void }).method_1767(this.method_1478(0, 0, true) + field_6605);
        this.getSharedVertex9 = 0;
        this.method_3802(this.field_4017);
        this.method_3859();
    }

    // 854 obf: bootstrap.bvz._wpp
    method_3853(this: PathingEntity, arg0: number): void {
        const var1 = this.field_4016 - this.field_4014;
        const var2 = arg0 - this.field_4014;
        field_6609[0] = (this.field_4013[0] * (var1 - var2) + this.field_4015[0] * var2) / var1;
        field_6609[2] = (this.field_4013[2] * (var1 - var2) + this.field_4015[2] * var2) / var1;
        const var3 = this.method_1079();
        (var3 as { method_1766: (arg0: Float32Array<ArrayBufferLike>) => void }).method_1766(field_6609);
        (var3 as { method_1767: (arg0: number) => void }).method_1767(this.method_1478(0, 0, true) + field_6605);
        this.getSharedVertex9 = 0;
        this.method_3802(this.field_4017);
        this.method_3859();
    }

    // 854 obf: bootstrap.bvz._wpq
    method_3854(this: PathingEntity, arg0: number, arg1: number | undefined): undefined {
        if (arg0 === MoveSpeed.field_2202) {
            if (!this.field_4025.method_789()) {
                if (this.field_4025.method_3738()) {
                    const var1 = this.getSharedVertex5!.method_2241();
                    if (var1 !== -1) {
                        this.field_1717.method_1651(var1);
                        return;
                    }
                } else {
                    const var2 = this.getSharedVertex5!.method_2242();
                    if (var2 !== -1) {
                        this.field_1717.method_1651(var2);
                        return;
                    }
                }
            }
            const var3 = this.field_1717.method_1637();
            if (var3 === null || !var3.method_1613()) {
                this.method_3842();
                return;
            }
        } else {
            field_6609[0] = 0;
            field_6609[1] = 0;
            field_6609[2] = -1;
            (this.method_1079() as { method_831: (arg0: Float32Array<ArrayBuffer>) => void }).method_831(field_6611);
            quat4.method_40(field_6611, field_6609);
            const var4 = AngleUtils_.method_1846(field_6609[0], field_6609[2]);
            field_6609[0] = 0;
            field_6609[1] = 0;
            field_6609[2] = -1;
            this.field_4025.method_3736(field_6611);
            quat4.method_40(field_6611, field_6609);
            const var5 = AngleUtils_.method_1846(field_6609[0], field_6609[2]);
            const var6 = AngleUtils_.method_1847(var5 - var4);
            if (this.field_4025.method_3798() && var6 <= Math.PI / 4 && var6 >= -Math.PI / 4) {
                const var7 = AngleUtils_.method_1847(arg1! - var4);
                let var8 = this.getSharedVertex5!.method_2243 as {
                    // 854 obf: bootstrap.call
                    call: (
                        arg0: {
                            method_2265: () => number;
                            method_2261: () => number;
                            method_2262: () => number;
                            method_2263: () => number;
                            method_2264: () => number;
                            method_2241: () => number;
                            method_2242: () => number;
                            method_2243: unknown;
                            method_2244: unknown;
                            method_2245: unknown;
                            method_2246: unknown;
                            method_2249: () => number;
                            method_2250: unknown;
                            method_2251: unknown;
                            method_2252: unknown;
                            method_2255: () => number;
                            method_2256: unknown;
                            method_2257: unknown;
                            method_2258: unknown;
                            method_2247: unknown;
                            method_2248: unknown;
                            method_2253: unknown;
                            method_2254: unknown;
                            method_2259: unknown;
                            method_2260: unknown;
                            method_1482: () => number;
                        } | null
                    ) => number;
                };
                let var9 = this.getSharedVertex5!.method_2244;
                let var10 = this.getSharedVertex5!.method_2245 as {
                    // 854 obf: bootstrap.call
                    call: (
                        arg0: {
                            method_2265: () => number;
                            method_2261: () => number;
                            method_2262: () => number;
                            method_2263: () => number;
                            method_2264: () => number;
                            method_2241: () => number;
                            method_2242: () => number;
                            method_2243: unknown;
                            method_2244: unknown;
                            method_2245: unknown;
                            method_2246: unknown;
                            method_2249: () => number;
                            method_2250: unknown;
                            method_2251: unknown;
                            method_2252: unknown;
                            method_2255: () => number;
                            method_2256: unknown;
                            method_2257: unknown;
                            method_2258: unknown;
                            method_2247: unknown;
                            method_2248: unknown;
                            method_2253: unknown;
                            method_2254: unknown;
                            method_2259: unknown;
                            method_2260: unknown;
                            method_1482: () => number;
                        } | null
                    ) => number;
                };
                let var11 = this.getSharedVertex5!.method_2246 as {
                    // 854 obf: bootstrap.call
                    call: (
                        arg0: {
                            method_2265: () => number;
                            method_2261: () => number;
                            method_2262: () => number;
                            method_2263: () => number;
                            method_2264: () => number;
                            method_2241: () => number;
                            method_2242: () => number;
                            method_2243: unknown;
                            method_2244: unknown;
                            method_2245: unknown;
                            method_2246: unknown;
                            method_2249: () => number;
                            method_2250: unknown;
                            method_2251: unknown;
                            method_2252: unknown;
                            method_2255: () => number;
                            method_2256: unknown;
                            method_2257: unknown;
                            method_2258: unknown;
                            method_2247: unknown;
                            method_2248: unknown;
                            method_2253: unknown;
                            method_2254: unknown;
                            method_2259: unknown;
                            method_2260: unknown;
                            method_1482: () => number;
                        } | null
                    ) => number;
                };
                if (arg0 === MoveSpeed.field_2205 && this.getSharedVertex5!.method_2249() !== -1) {
                    var8 = this.getSharedVertex5!.method_2249;
                    var9 = this.getSharedVertex5!.method_2250;
                    var10 = this.getSharedVertex5!.method_2251 as {
                        // 854 obf: bootstrap.call
                        call: (
                            arg0: {
                                method_2265: () => number;
                                method_2261: () => number;
                                method_2262: () => number;
                                method_2263: () => number;
                                method_2264: () => number;
                                method_2241: () => number;
                                method_2242: () => number;
                                method_2243: unknown;
                                method_2244: unknown;
                                method_2245: unknown;
                                method_2246: unknown;
                                method_2249: () => number;
                                method_2250: unknown;
                                method_2251: unknown;
                                method_2252: unknown;
                                method_2255: () => number;
                                method_2256: unknown;
                                method_2257: unknown;
                                method_2258: unknown;
                                method_2247: unknown;
                                method_2248: unknown;
                                method_2253: unknown;
                                method_2254: unknown;
                                method_2259: unknown;
                                method_2260: unknown;
                                method_1482: () => number;
                            } | null
                        ) => number;
                    };
                    var11 = this.getSharedVertex5!.method_2252 as {
                        // 854 obf: bootstrap.call
                        call: (
                            arg0: {
                                method_2265: () => number;
                                method_2261: () => number;
                                method_2262: () => number;
                                method_2263: () => number;
                                method_2264: () => number;
                                method_2241: () => number;
                                method_2242: () => number;
                                method_2243: unknown;
                                method_2244: unknown;
                                method_2245: unknown;
                                method_2246: unknown;
                                method_2249: () => number;
                                method_2250: unknown;
                                method_2251: unknown;
                                method_2252: unknown;
                                method_2255: () => number;
                                method_2256: unknown;
                                method_2257: unknown;
                                method_2258: unknown;
                                method_2247: unknown;
                                method_2248: unknown;
                                method_2253: unknown;
                                method_2254: unknown;
                                method_2259: unknown;
                                method_2260: unknown;
                                method_1482: () => number;
                            } | null
                        ) => number;
                    };
                } else if (arg0 === MoveSpeed.field_2203 && this.getSharedVertex5!.method_2255() !== -1) {
                    var8 = this.getSharedVertex5!.method_2255;
                    var9 = this.getSharedVertex5!.method_2256;
                    var10 = this.getSharedVertex5!.method_2257 as {
                        // 854 obf: bootstrap.call
                        call: (
                            arg0: {
                                method_2265: () => number;
                                method_2261: () => number;
                                method_2262: () => number;
                                method_2263: () => number;
                                method_2264: () => number;
                                method_2241: () => number;
                                method_2242: () => number;
                                method_2243: unknown;
                                method_2244: unknown;
                                method_2245: unknown;
                                method_2246: unknown;
                                method_2249: () => number;
                                method_2250: unknown;
                                method_2251: unknown;
                                method_2252: unknown;
                                method_2255: () => number;
                                method_2256: unknown;
                                method_2257: unknown;
                                method_2258: unknown;
                                method_2247: unknown;
                                method_2248: unknown;
                                method_2253: unknown;
                                method_2254: unknown;
                                method_2259: unknown;
                                method_2260: unknown;
                                method_1482: () => number;
                            } | null
                        ) => number;
                    };
                    var11 = this.getSharedVertex5!.method_2258 as {
                        // 854 obf: bootstrap.call
                        call: (
                            arg0: {
                                method_2265: () => number;
                                method_2261: () => number;
                                method_2262: () => number;
                                method_2263: () => number;
                                method_2264: () => number;
                                method_2241: () => number;
                                method_2242: () => number;
                                method_2243: unknown;
                                method_2244: unknown;
                                method_2245: unknown;
                                method_2246: unknown;
                                method_2249: () => number;
                                method_2250: unknown;
                                method_2251: unknown;
                                method_2252: unknown;
                                method_2255: () => number;
                                method_2256: unknown;
                                method_2257: unknown;
                                method_2258: unknown;
                                method_2247: unknown;
                                method_2248: unknown;
                                method_2253: unknown;
                                method_2254: unknown;
                                method_2259: unknown;
                                method_2260: unknown;
                                method_1482: () => number;
                            } | null
                        ) => number;
                    };
                }

                if (var7 >= Math.PI / 4 && var7 <= (3 * Math.PI) / 4 && var11.call(this.getSharedVertex5) !== -1) {
                    this.field_1717.method_1651(var11.call(this.getSharedVertex5));
                } else if (var7 <= -Math.PI / 4 && var7 >= (-3 * Math.PI) / 4 && var10.call(this.getSharedVertex5) !== -1) {
                    this.field_1717.method_1651(var10.call(this.getSharedVertex5));
                } else if (var7 > (3 * Math.PI) / 4 || (var7 < (-3 * Math.PI) / 4 && (var9 as { call: (arg0: unknown) => number }).call(this.getSharedVertex5) !== -1)) {
                    this.field_1717.method_1651((var9 as { call: (arg0: unknown) => number }).call(this.getSharedVertex5));
                } else {
                    this.field_1717.method_1651(var8.call(this.getSharedVertex5));
                }

                return;
            }
            if (!this.field_4025.method_789()) {
                let var12 = this.getSharedVertex5!.method_2243 as {
                    // 854 obf: bootstrap.call
                    call: (
                        arg0: {
                            method_2265: () => number;
                            method_2261: () => number;
                            method_2262: () => number;
                            method_2263: () => number;
                            method_2264: () => number;
                            method_2241: () => number;
                            method_2242: () => number;
                            method_2243: unknown;
                            method_2244: unknown;
                            method_2245: unknown;
                            method_2246: unknown;
                            method_2249: () => number;
                            method_2250: unknown;
                            method_2251: unknown;
                            method_2252: unknown;
                            method_2255: () => number;
                            method_2256: unknown;
                            method_2257: unknown;
                            method_2258: unknown;
                            method_2247: unknown;
                            method_2248: unknown;
                            method_2253: unknown;
                            method_2254: unknown;
                            method_2259: unknown;
                            method_2260: unknown;
                            method_1482: () => number;
                        } | null
                    ) => number;
                };
                let var13 = this.getSharedVertex5!.method_2247 as {
                    // 854 obf: bootstrap.call
                    call: (
                        arg0: {
                            method_2265: () => number;
                            method_2261: () => number;
                            method_2262: () => number;
                            method_2263: () => number;
                            method_2264: () => number;
                            method_2241: () => number;
                            method_2242: () => number;
                            method_2243: unknown;
                            method_2244: unknown;
                            method_2245: unknown;
                            method_2246: unknown;
                            method_2249: () => number;
                            method_2250: unknown;
                            method_2251: unknown;
                            method_2252: unknown;
                            method_2255: () => number;
                            method_2256: unknown;
                            method_2257: unknown;
                            method_2258: unknown;
                            method_2247: unknown;
                            method_2248: unknown;
                            method_2253: unknown;
                            method_2254: unknown;
                            method_2259: unknown;
                            method_2260: unknown;
                            method_1482: () => number;
                        } | null
                    ) => number;
                };
                let var14 = this.getSharedVertex5!.method_2248 as {
                    // 854 obf: bootstrap.call
                    call: (
                        arg0: {
                            method_2265: () => number;
                            method_2261: () => number;
                            method_2262: () => number;
                            method_2263: () => number;
                            method_2264: () => number;
                            method_2241: () => number;
                            method_2242: () => number;
                            method_2243: unknown;
                            method_2244: unknown;
                            method_2245: unknown;
                            method_2246: unknown;
                            method_2249: () => number;
                            method_2250: unknown;
                            method_2251: unknown;
                            method_2252: unknown;
                            method_2255: () => number;
                            method_2256: unknown;
                            method_2257: unknown;
                            method_2258: unknown;
                            method_2247: unknown;
                            method_2248: unknown;
                            method_2253: unknown;
                            method_2254: unknown;
                            method_2259: unknown;
                            method_2260: unknown;
                            method_1482: () => number;
                        } | null
                    ) => number;
                };
                if (arg0 === MoveSpeed.field_2205 && this.getSharedVertex5!.method_2249() !== -1) {
                    var12 = this.getSharedVertex5!.method_2249;
                    var13 = this.getSharedVertex5!.method_2253 as {
                        // 854 obf: bootstrap.call
                        call: (
                            arg0: {
                                method_2265: () => number;
                                method_2261: () => number;
                                method_2262: () => number;
                                method_2263: () => number;
                                method_2264: () => number;
                                method_2241: () => number;
                                method_2242: () => number;
                                method_2243: unknown;
                                method_2244: unknown;
                                method_2245: unknown;
                                method_2246: unknown;
                                method_2249: () => number;
                                method_2250: unknown;
                                method_2251: unknown;
                                method_2252: unknown;
                                method_2255: () => number;
                                method_2256: unknown;
                                method_2257: unknown;
                                method_2258: unknown;
                                method_2247: unknown;
                                method_2248: unknown;
                                method_2253: unknown;
                                method_2254: unknown;
                                method_2259: unknown;
                                method_2260: unknown;
                                method_1482: () => number;
                            } | null
                        ) => number;
                    };
                    var14 = this.getSharedVertex5!.method_2254 as {
                        // 854 obf: bootstrap.call
                        call: (
                            arg0: {
                                method_2265: () => number;
                                method_2261: () => number;
                                method_2262: () => number;
                                method_2263: () => number;
                                method_2264: () => number;
                                method_2241: () => number;
                                method_2242: () => number;
                                method_2243: unknown;
                                method_2244: unknown;
                                method_2245: unknown;
                                method_2246: unknown;
                                method_2249: () => number;
                                method_2250: unknown;
                                method_2251: unknown;
                                method_2252: unknown;
                                method_2255: () => number;
                                method_2256: unknown;
                                method_2257: unknown;
                                method_2258: unknown;
                                method_2247: unknown;
                                method_2248: unknown;
                                method_2253: unknown;
                                method_2254: unknown;
                                method_2259: unknown;
                                method_2260: unknown;
                                method_1482: () => number;
                            } | null
                        ) => number;
                    };
                } else if (arg0 === MoveSpeed.field_2203 && this.getSharedVertex5!.method_2255() !== -1) {
                    var12 = this.getSharedVertex5!.method_2255;
                    var13 = this.getSharedVertex5!.method_2259 as {
                        // 854 obf: bootstrap.call
                        call: (
                            arg0: {
                                method_2265: () => number;
                                method_2261: () => number;
                                method_2262: () => number;
                                method_2263: () => number;
                                method_2264: () => number;
                                method_2241: () => number;
                                method_2242: () => number;
                                method_2243: unknown;
                                method_2244: unknown;
                                method_2245: unknown;
                                method_2246: unknown;
                                method_2249: () => number;
                                method_2250: unknown;
                                method_2251: unknown;
                                method_2252: unknown;
                                method_2255: () => number;
                                method_2256: unknown;
                                method_2257: unknown;
                                method_2258: unknown;
                                method_2247: unknown;
                                method_2248: unknown;
                                method_2253: unknown;
                                method_2254: unknown;
                                method_2259: unknown;
                                method_2260: unknown;
                                method_1482: () => number;
                            } | null
                        ) => number;
                    };
                    var14 = this.getSharedVertex5!.method_2260 as {
                        // 854 obf: bootstrap.call
                        call: (
                            arg0: {
                                method_2265: () => number;
                                method_2261: () => number;
                                method_2262: () => number;
                                method_2263: () => number;
                                method_2264: () => number;
                                method_2241: () => number;
                                method_2242: () => number;
                                method_2243: unknown;
                                method_2244: unknown;
                                method_2245: unknown;
                                method_2246: unknown;
                                method_2249: () => number;
                                method_2250: unknown;
                                method_2251: unknown;
                                method_2252: unknown;
                                method_2255: () => number;
                                method_2256: unknown;
                                method_2257: unknown;
                                method_2258: unknown;
                                method_2247: unknown;
                                method_2248: unknown;
                                method_2253: unknown;
                                method_2254: unknown;
                                method_2259: unknown;
                                method_2260: unknown;
                                method_1482: () => number;
                            } | null
                        ) => number;
                    };
                }

                if (this.field_4025.method_3738() && var13.call(this.getSharedVertex5) !== -1) {
                    this.field_1717.method_1651(var13.call(this.getSharedVertex5));
                } else if (!this.field_4025.method_3738() && var14.call(this.getSharedVertex5) !== -1) {
                    this.field_1717.method_1651(var14.call(this.getSharedVertex5));
                } else {
                    this.field_1717.method_1651(var12.call(this.getSharedVertex5));
                }

                return;
            }
            if (arg0 === MoveSpeed.field_2205 && this.getSharedVertex5!.method_2249() !== -1) {
                this.field_1717.method_1651(this.getSharedVertex5!.method_2249());
            } else if (arg0 === MoveSpeed.field_2203 && this.getSharedVertex5!.method_2255() !== -1) {
                this.field_1717.method_1651(this.getSharedVertex5!.method_2255());
            } else {
                this.field_1717.method_1651((this.getSharedVertex5!.method_2243 as () => number)());
            }
        }
    }

    // 854 obf: bootstrap.bvz._wps
    method_3855(this: PathingEntity, arg0: number): undefined {
        const var1 = this.field_2833.sceneManager.method_2308();
        if (var1 !== null) {
            (this.method_1079() as { method_48: (arg0: Float32Array<ArrayBufferLike>) => void }).method_48(field_6608.field_1468);
            field_6608.level = this.method_1446();
            const var2 = this.lightSources.getRecents();
            const var3 = (var1 as typeof var1 & { method_1707: (arg0: CoordFine, arg1: unknown[], arg2: boolean) => number }).method_1707(
                field_6608,
                var2,
                false
            );
            if (var3 === -1) {
                return;
            }
            this.lightSources.method_1442(var3);
            for (let var4 = 0; var4 < var3; var4++) {
                (var2[var4] as { method_87: (arg0: number, arg1: boolean) => void }).method_87(arg0, false);
            }
            this.getSharedVertex3 = false;
        }
    }

    // 854 obf: bootstrap.bvz._wpu
    method_3856(this: PathingEntity): undefined {
        const var1 = this.field_2833.sceneManager.method_2308();
        if (var1 === null) {
            return;
        }
        (this.method_1079() as { method_48: (arg0: Float32Array<ArrayBufferLike>) => void }).method_48(field_6609);
        const var2 = method_5205(
            (
                var1 as typeof var1 & {
                    method_1489: () => {
                        // 854 obf: bootstrap._hev
                        method_1796: (arg0: number, arg1: number, arg2: number) => number;
                    };
                }
            ).method_1489(),
            this.method_1446(),
            Math.floor(field_6609[0] / MapConstants.field_982),
            Math.floor(field_6609[2] / MapConstants.field_982),
            this.tileUnit
        );
        if (var2 === null) {
            return;
        } else {
            this.method_1449(var2);
            this.field_4027 = false;
        }
    }

    // 854 obf: bootstrap.bvz._wpv
    method_3857(this: PathingEntity, arg0: CoordFine, arg1: boolean): undefined {
        if (!arg1) {
            const var1 = field_6609;
            const var2 = field_6610;
            this.node!.method_48(var1);
            (
                vec3.method_23 as ((arg0: Float32Array<ArrayBufferLike>, arg1: typeof var1, arg2: typeof var2) => number[]) &
                    typeof vec3.method_23
            )(arg0.field_1468, var1, var2);
            if (arg0.level === this.method_1446() && Math.abs(var2[0]) < MapConstants.field_982 * 4 && Math.abs(var2[2]) < MapConstants.field_982 * 4) {
                this.method_3828(arg0, MoveSpeed.field_2204);
                return;
            }
        }
        this.field_3853 = 0;
        this.getSharedVertex8 = 0;
        this.getSharedVertex9 = 0;
        this.method_3828(arg0, MoveSpeed.field_2202);
        this.method_1447(arg0.level);
        (this.method_1079() as { method_1766: (arg0: Float32Array<ArrayBufferLike>) => void }).method_1766(arg0.field_1468);
        (this.method_1079() as { method_1767: (arg0: number) => void }).method_1767(this.method_1478(0, 0, true) + field_6605);
    }

    // 854 obf: bootstrap.bvz._wpw
    method_3858(this: PathingEntity, arg0: number): void {
        quat4.method_705(field_6606, arg0, field_6611);
        (this.method_1079() as { method_1769: (arg0: Float32Array<ArrayBuffer>) => void }).method_1769(field_6611);
    }

    // 854 obf: bootstrap.bvz._wpx
    method_3859(this: PathingEntity): void {
        const var1 = this.method_1079();
        (var1 as { method_831: (arg0: Float32Array<ArrayBuffer>) => void }).method_831(field_6611);
        this.method_2112(field_6607, true);
        field_6609[0] = field_6607.x;
        field_6609[1] = field_6607.level;
        field_6609[2] = field_6607.field_948;
        this.method_828(field_6610);
        const var2 = this.field_3853 > 0 && this.getSharedVertex9 === 0;
        (var1 as { method_1769: (arg0: unknown) => void }).method_1769(
            this.field_4025.method_3804(field_6609, field_6610, field_6611, var2)
        );
    }

    // 854 obf: bootstrap.bvz._fwt
    method_1482(this: PathingEntity): number {
        return this.method_3860();
    }

    // 854 obf: bootstrap.bvz._wpz
    method_3860(this: PathingEntity): number {
        let var1 = 0;
        if (this.getSharedVertex5 !== null) {
            var1 = this.getSharedVertex5.method_1482();
        }
        const var2 = this.field_1717.method_1649();
        if (var2 !== null && var2 !== undefined) {
            const var3 = var2.method_89();
            var1 += (var3 as { getHeight: () => number }).getHeight();
        }
        return var1;
    }

    // 854 obf: bootstrap.bvz._vop
    method_3861(): boolean {
        return true;
    }

    // 854 obf: bootstrap.bvz._wqb
    method_3862(this: PathingEntity, arg0: number[], arg1: number, arg2: unknown): void {
        this.method_3864(arg0, arg1, true, arg2);
    }

    // 854 obf: bootstrap.bvz._wqc
    method_3863(this: PathingEntity, arg0: number[], arg1: number, arg2: unknown): void {
        this.method_3864(arg0, arg1, false, arg2);
    }

    // 854 obf: bootstrap.bvz._wqe
    method_3864(this: PathingEntity, arg0: number[], arg1: number, arg2: boolean, arg3: unknown): undefined {
        if (this.getSharedVertex6 !== null) {
            let var1 = true;
            for (let var2 = 0; var2 < MoveSpeed.field_2207; var2++) {
                if (this.getSharedVertex6[var2] !== arg0[var2]) {
                    var1 = false;
                    break;
                }
            }
            if (var1) {
                const var3 = this.field_1717.method_1641();
                if (var3 !== null && var3.method_587()) {
                    const var4 = (var3 as typeof var3 & { method_1611: () => { method_3224: () => number } }).method_1611().method_3224();
                    if (var4 === AnimationConstants.field_357) {
                        (var3 as typeof var3 & { method_64: (arg0: number, arg1: unknown) => void }).method_64(
                            this.field_2833.field_2329.method_2107(),
                            arg1
                        );
                    }
                    if (var4 === AnimationConstants.field_358) {
                        (var3 as typeof var3 & { method_1590: () => void }).method_1590();
                    }
                }
                return;
            }
        }
        let var5 = true;
        let var6 = this.getSharedVertex6 === null;
        let var7: {
            // 854 obf: bootstrap._dpn
            method_976: () => number;
        } | null = null;
        let var8: {
            // 854 obf: bootstrap._dpn
            method_976: () => number;
        } | null = null;
        for (let var9 = 0; var9 < MoveSpeed.field_2207; var9++) {
            if (arg0[var9] !== -1) {
                var5 = false;
            }
            if (var6) {
                continue;
            }
            var7 = (
                this.getSharedVertex6 !== null && this.getSharedVertex6[var9] !== -1
                    ? this.field_2833.field_1662.method_1522(Js5ConfigGroup_.field_599.field_587, this.getSharedVertex6[var9])
                    : null
            ) as {
                // 854 obf: bootstrap._dpn
                method_976: () => number;
            } | null;
            var8 = (arg0[var9] !== -1 ? this.field_2833.field_1662.method_1522(Js5ConfigGroup_.field_599.field_587, arg0[var9]) : null) as {
                // 854 obf: bootstrap._dpn
                method_976: () => number;
            } | null;
            if (var7 === null || var8 === null || var7.method_976() <= var8.method_976()) {
                var6 = true;
            }
        }
        if (var5 || var6) {
            this.field_1717.method_1664(arg1);
            if (arg2) {
                this.getSharedVertex8 = this.field_3853;
            }
            (this.field_1717.method_1650 as ((arg0: null) => boolean) & typeof this.field_1717.method_1650)(null);
            if (var5) {
                this.getSharedVertex6 = null;
                this.getSharedVertex7 = undefined;
            } else {
                if (this.getSharedVertex6 === null) {
                    this.getSharedVertex6 = new Int32Array(MoveSpeed.field_2207);
                }
                for (let var10 = 0; var10 < MoveSpeed.field_2207; var10++) {
                    this.getSharedVertex6[var10] = arg0[var10];
                }
                this.getSharedVertex7 = arg3;
            }
        }
    }

    // 854 obf: bootstrap.bvz._meu
    method_1663(this: PathingEntity): void {
        if (this.field_1717.method_1663()) {
            this.getSharedVertex6 = null;
        }
        for (let var1 = 0; var1 < this.field_4026.length; var1++) {
            if (this.field_4026[var1] !== undefined && this.field_4026[var1]!.method_1623()) {
                this.field_4026[var1]!.method_302();
                this.field_4026[var1] = undefined;
            }
        }
    }

    // 854 obf: bootstrap.bvz._wqg
    method_3865(this: PathingEntity, arg0: number | undefined): void {
        if (this.field_4030 !== this.field_4029) {
            this.method_3866();
        }
        if (arg0 === -1) {
            arg0 = undefined;
        }
        this.field_4030 = arg0;
    }

    // 854 obf: bootstrap.bvz._wqk
    method_3866(this: PathingEntity): void {
        if (this.field_4029 !== undefined) {
            (this.field_2833.interfaceManager.method_3192() as { method_3483: (arg0: number) => void }).method_3483(this.field_4029);
            this.field_4028 = null;
            this.field_4029 = undefined;
        }
    }

    // 854 obf: bootstrap.bvz._wqn
    method_3523(this: PathingEntity): boolean {
        if (this.field_4030 === undefined) {
            return false;
        }
        if (this.field_4029 === this.field_4030) {
            return true;
        }
        this.field_4028 = this.field_4002.method_2733(this.field_4030, true, this.field_2833.interfaceManager.method_2734);
        if (this.field_4028 === null) {
            return false;
        }
        this.field_4029 = this.field_4030;
        this.field_2833.field_3123.method_3528(this.field_4029);
        return true;
    }

    // 854 obf: bootstrap.bvz._wqo
    method_3524(this: PathingEntity): unknown {
        return this.field_4028;
    }

    // 854 obf: bootstrap.bvz._wqp
    method_3867(this: PathingEntity): number | undefined {
        return this.field_4029;
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(PathingEntity.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}

// 854 obf: bootstrap.bvz.e
const method_5205 = (
    arg0: {
        // 854 obf: bootstrap._hev
        method_1796: (arg0: number, arg1: number, arg2: number) => number;
    },
    arg1: number,
    arg2: number,
    arg3: number,
    arg4: number
) => {
    for (let var1 = arg1 - 1; var1 >= 0; var1--) {
        for (let var2 = arg2; var2 < arg2 + arg4; var2++) {
            for (let var3 = arg3; var3 < arg3 + arg4; var3++) {
                const var4 = arg0.method_1796(var1, var2, var3);
                if ((var4 & LinkMapConstants.field_1735) !== 0) {
                    return var1;
                } else if (var4 === -1) {
                    return null;
                }
            }
        }
    }
    return undefined;
};
