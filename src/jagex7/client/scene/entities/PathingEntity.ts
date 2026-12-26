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
import { class_88 } from '../../../unidentified/class_88';

// 831 obf: bootstrap.cr
export interface PathingEntity extends Entity {
    // 831 obf: bootstrap.cr._wja
    field_2253: number;

    // 831 obf: bootstrap.cr._wjb
    method_1733(): unknown;

    // 831 obf: bootstrap.cr._iro
    method_1734(): number;

    // 831 obf: bootstrap.cr._hlm
    method_1735(): undefined;

    // 831 obf: bootstrap.cr._ojt
    method_1736(): null;

    // 831 obf: bootstrap.cr._klj
    method_1586(): null;

    // 831 obf: bootstrap.cr._ojx
    method_1737(): null;

    // 831 obf: bootstrap.cr._kln
    method_1588(): null;

    // 831 obf: bootstrap.cr._pyz
    method_1738(arg0?: unknown): void;

    // 831 obf: bootstrap.cr._pzb
    method_1739(): void;

    // 831 obf: bootstrap.cr._okc
    method_1740(arg0?: unknown, arg1?: unknown): undefined;

    // 831 obf: bootstrap.cr._fiv
    getDisplayName(): unknown;

    // 831 obf: bootstrap.cr._fiw
    method_1741(arg0: unknown): void;

    // 831 obf: bootstrap.cr._wjc
    method_1742(): unknown;

    // 831 obf: bootstrap.cr._wje
    method_1743(arg0: unknown): void;

    // 831 obf: bootstrap.cr._wjg
    method_1744(arg0: string): void;

    // 831 obf: bootstrap.cr._wji
    method_1745(arg0: unknown): void;

    // 831 obf: bootstrap.cr._wjk
    method_1746(arg0: unknown): string | undefined;

    // 831 obf: bootstrap.cr._wjm
    method_1747(): unknown;

    // 831 obf: bootstrap.cr._wjn
    method_1748(): number;

    // 831 obf: bootstrap.cr._wjo
    method_1749(arg0: number): void;

    // 831 obf: bootstrap.cr._ulx
    method_1750(): number;

    // 831 obf: bootstrap.cr._wjq
    method_1751(arg0?: unknown): void;

    // 831 obf: bootstrap.cr._wjs
    method_1752(arg0: number): void;

    // 831 obf: bootstrap.cr._vlb
    method_1753(): number;

    // 831 obf: bootstrap.cr._vla
    method_1754(): boolean;

    // 831 obf: bootstrap.cr._wjt
    method_1755(arg0: Packet, arg1: number): undefined;

    // 831 obf: bootstrap.cr._wju
    method_1756(arg0: number): { field_1990: CoordFine; field_2254: number };

    // 831 obf: bootstrap.cr._wjw
    method_1757(arg0: CoordFine, arg1?: number): void;

    // 831 obf: bootstrap.cr._wjx
    method_1758(): void;

    // 831 obf: bootstrap.cr._ccb
    method_1691(arg0: number): void;

    // 831 obf: bootstrap.cr._wjy
    method_1759(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number): void;

    // 831 obf: bootstrap.cr._is
    method_1482(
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

    // 831 obf: bootstrap.cr._wkb
    method_1760(): HitmarksAndHeadbars;

    // 831 obf: bootstrap.cr._wkc
    method_1761(): AnimatedModel;

    // 831 obf: bootstrap.cr._wke
    method_1762(): unknown;

    // 831 obf: bootstrap.cr._wkf
    method_1763(arg0: EntityChatLine | undefined): void;

    // 831 obf: bootstrap.cr._wkg
    method_1764(): number;

    // 831 obf: bootstrap.cr._wkh
    method_1765(arg0: number): void;

    // 831 obf: bootstrap.cr._okq
    method_1766(): number;

    // 831 obf: bootstrap.cr._wkj
    method_1767(): boolean;

    // 831 obf: bootstrap.cr._wkl
    method_1768(arg0: boolean): void;

    // 831 obf: bootstrap.cr._oiq
    method_1769(): null;

    // 831 obf: bootstrap.cr._wkm
    method_1770(arg0: number): void;

    // 831 obf: bootstrap.cr._ojg
    method_1771(): number;

    // 831 obf: bootstrap.cr._wkn
    method_1772(): unknown;

    // 831 obf: bootstrap.cr._cce
    method_1693(arg0: unknown): void;

    // 831 obf: bootstrap.cr._ccf
    method_1694(arg0: unknown): void;

    // 831 obf: bootstrap.cr._ccg
    method_1695(arg0: unknown, arg1: unknown): void;

    // 831 obf: bootstrap.cr._cck
    method_1697(arg0: unknown): void;

    // 831 obf: bootstrap.cr._cci
    method_1696(arg0: number | undefined): void;

    // 831 obf: bootstrap.cr._cdb
    method_1685(): unknown;

    // 831 obf: bootstrap.cr._wkp
    method_1773(arg0: number):
        | {
              method_1507: (arg0: unknown, arg1: number) => void;
              method_1083: () => unknown;
              method_420: () => void;
              method_1513: (arg0: number) => unknown;
              method_1514: () => boolean;
          }
        | undefined;

    // 831 obf: bootstrap.cr._wkq
    method_1774(
        arg0: {
            // 831 obf: bootstrap._ih
            method_1507: (arg0: unknown, arg1: number) => void;

            // 831 obf: bootstrap._ie
            method_1083: () => unknown;

            // 831 obf: bootstrap._je
            method_420: () => void;

            // 831 obf: bootstrap._jl
            method_1513: (arg0: number) => unknown;

            // 831 obf: bootstrap._jh
            method_1514: () => boolean;
        },
        arg1: number
    ): void;

    // 831 obf: bootstrap.cr._wks
    method_1775(): void;

    // 831 obf: bootstrap.cr._wkt
    method_1776(arg0: unknown): void;

    // 831 obf: bootstrap.cr._wkv
    method_1777(): void;

    // 831 obf: bootstrap.cr._ih
    method_1507(): boolean;

    // 831 obf: bootstrap.cr._je
    method_420(): void;

    // 831 obf: bootstrap.cr._wkx
    method_1778(): void;

    // 831 obf: bootstrap.cr._wkz
    method_1779(arg0: number): boolean;

    // 831 obf: bootstrap.cr._wlb
    method_1780(arg0: unknown, arg1: Float32Array, arg2: unknown, arg3: unknown, arg4: number): undefined;

    // 831 obf: bootstrap.cr._jc
    method_1657(): void | undefined;

    // 831 obf: bootstrap.cr._it
    method_569(arg0: DrawableQueueManager, arg1: unknown, arg2: Float32Array, arg3: unknown, arg4?: number): void;

    // 831 obf: bootstrap.cr._iv
    mainDraw(arg0: unknown, arg1: Float32Array, arg2: unknown, arg3?: number): void;

    // 831 obf: bootstrap.cr._wlc
    method_1781(arg0: number): void;

    // 831 obf: bootstrap.cr._wle
    method_1782(arg0: CoordGrid, arg1: boolean): void;

    // 831 obf: bootstrap.cr._wlf
    method_1783(arg0: CoordGrid): void;

    // 831 obf: bootstrap.cr._fee
    method_1784(arg0: CoordFine): void;

    // 831 obf: bootstrap.cr._wlg
    method_1785(arg0: CoordFine): void;

    // 831 obf: bootstrap.cr._wlh
    method_1786(): number;

    // 831 obf: bootstrap.cr._wli
    method_1787(arg0: number[]): void;

    // 831 obf: bootstrap.cr._wlk
    method_1361(): boolean;

    // 831 obf: bootstrap.cr._wlm
    method_1788(): undefined;

    // 831 obf: bootstrap.cr._wlo
    method_1789(arg0: number, arg1: number, arg2: number, arg3: number): void;

    // 831 obf: bootstrap.cr._wlq
    method_1790(arg0: number[], arg1: number, arg2: number, arg3: number, arg4: boolean): void;

    // 831 obf: bootstrap.cr._wlr
    method_1791(arg0: number, arg1: number | undefined): undefined;

    // 831 obf: bootstrap.cr._wls
    method_1792(arg0: number): undefined;

    // 831 obf: bootstrap.cr._wlt
    method_1793(): undefined;

    // 831 obf: bootstrap.cr._wlv
    method_1794(arg0: CoordFine, arg1: boolean): undefined;

    // 831 obf: bootstrap.cr._wlw
    method_1795(arg0: number): void;

    // 831 obf: bootstrap.cr._wlx
    method_1796(): void;

    // 831 obf: bootstrap.cr._fzj
    method_1672(): number;

    // 831 obf: bootstrap.cr._wly
    method_1797(): number;

    // 831 obf: bootstrap.cr._vmb
    method_1798(): boolean;

    // 831 obf: bootstrap.cr._wlz
    method_1799(arg0: number[], arg1: unknown, arg2: unknown): void;

    // 831 obf: bootstrap.cr._wmb
    method_1800(arg0: number[], arg1: unknown, arg2: unknown): void;

    // 831 obf: bootstrap.cr._wmd
    method_1801(arg0: number[], arg1: unknown, arg2: boolean, arg3: unknown): undefined;

    // 831 obf: bootstrap.cr._mgc
    method_1542(): void;

    // 831 obf: bootstrap.cr._wmf
    method_1802(arg0: number | undefined): void;

    // 831 obf: bootstrap.cr._wmh
    method_1803(): void;

    // 831 obf: bootstrap.cr._wml
    method_1804(): boolean;

    // 831 obf: bootstrap.cr._wmn
    method_1805(): unknown;

    // 831 obf: bootstrap.cr._wmo
    method_1806(): number | undefined;
    // 831 obf: bootstrap.cr._hn
    field_2118: {
        interfaceManager: { method_1807: () => unknown; method_1808: unknown };
        field_1946: {
            method_1483(arg0: typeof Js5ConfigGroup_.field_1277.field_1267, arg1: number): ObjType | null;
            method_1483(arg0: number, arg1: number): unknown;
        };
        field_1973: unknown;
        field_2119: { method_1607: () => number; getGraphicsDefaults: () => { method_1809: () => unknown } };
        method_1810: () => { method_1690: () => unknown };
        field_936: unknown;
        sceneManager: { method_1811: () => { method_1812: () => { method_1059: unknown } } };
        field_2255: { method_1813: (arg0: unknown) => void };
        field_2256: { method_1814: (arg0: number | undefined) => void };
    };
    // 831 obf: bootstrap.cr._whd
    field_2257: { method_1815: (arg0: number | undefined, arg1: boolean, arg2: unknown) => unknown };
    // 831 obf: bootstrap.cr.slotID
    slotID: number;
    // 831 obf: bootstrap.cr._bep
    field_2258: unknown;
    // 831 obf: bootstrap.cr._whf
    field_2259: unknown;
    // 831 obf: bootstrap.cr._whg
    field_2260: string | undefined;
    // 831 obf: bootstrap.cr._whh
    field_2261: unknown;
    // 831 obf: bootstrap.cr._whj
    field_2262: unknown;
    // 831 obf: bootstrap.cr._kum
    field_1797: number;
    // 831 obf: bootstrap.cr._bog
    tileUnit: number;
    // 831 obf: bootstrap.cr._whk
    field_2263: number;
    // 831 obf: bootstrap.cr._whl
    field_2264: number;
    // 831 obf: bootstrap.cr._whm
    field_2265: Float32Array;
    // 831 obf: bootstrap.cr._who
    field_2266: ArrayQueue;
    // 831 obf: bootstrap.cr._whp
    field_2267: number;
    // 831 obf: bootstrap.cr._fip
    field_2268: number;
    // 831 obf: bootstrap.cr._whq
    field_2269: { field_1990: CoordFine; field_2254: number }[];
    // 831 obf: bootstrap.cr._ujz
    field_2270: number;
    // 831 obf: bootstrap.cr._whs
    field_2271: number[];
    // 831 obf: bootstrap.cr._whu
    field_2272: number;
    // 831 obf: bootstrap.cr._whv
    field_2273: number[];
    // 831 obf: bootstrap.cr._whw
    field_2274: number;
    // 831 obf: bootstrap.cr._whx
    field_2275: number;
    // 831 obf: bootstrap.cr._bro
    field_1433: Float32Array;
    // 831 obf: bootstrap.cr._fug
    field_2276: Float32Array | number[] | undefined;
    // 831 obf: bootstrap.cr._fui
    field_2277: Float32Array;
    // 831 obf: bootstrap.cr._whz
    field_2278: boolean;
    // 831 obf: bootstrap.cr._wib
    field_2279: Float32Array;
    // 831 obf: bootstrap.cr._wid
    field_2280: HitmarksAndHeadbars;
    // 831 obf: bootstrap.cr._wie
    field_2281: { method_1590: () => unknown } | undefined;
    // 831 obf: bootstrap.cr._wif
    getSharedVertex0: number;
    // 831 obf: bootstrap.cr._wih
    field_2282: boolean;
    // 831 obf: bootstrap.cr._wii
    getSharedVertex3: boolean;
    // 831 obf: bootstrap.cr._fux
    lightSources: PointLightList;
    // 831 obf: bootstrap.cr._wik
    field_2283: number;
    // 831 obf: bootstrap.cr._wim
    getSharedVertex5: {
        method_1708: () => number;
        method_1709: () => number;
        method_1710: () => number;
        method_1711: () => number;
        method_1712: () => number;
        method_1713: () => number;
        method_1714: () => number;
        method_1715: unknown;
        method_1716: unknown;
        method_1717: unknown;
        method_1718: unknown;
        method_1719: () => number;
        method_1720: unknown;
        method_1721: unknown;
        method_1722: unknown;
        method_1723: () => number;
        method_1724: unknown;
        method_1725: unknown;
        method_1726: unknown;
        method_1727: unknown;
        method_1728: unknown;
        method_1729: unknown;
        method_1730: unknown;
        method_1731: unknown;
        method_1732: unknown;
        method_1672: () => number;
    } | null;
    // 831 obf: bootstrap.cr._win
    getSharedVertex6: Int32Array | null;
    // 831 obf: bootstrap.cr._wio
    field_2284: unknown;
    // 831 obf: bootstrap.cr._wiq
    getSharedVertex8: number;
    // 831 obf: bootstrap.cr._wis
    getSharedVertex9: number;
    // 831 obf: bootstrap.cr._fuq
    field_2285: AnimatedModel;
    // 831 obf: bootstrap.cr._fus
    field_1354: unknown;
    // 831 obf: bootstrap.cr._qqu
    field_2286: FacingController;
    // 831 obf: bootstrap.cr._wiu
    field_2287: (
        | {
              method_1507: (arg0: unknown, arg1: number) => void;
              method_1083: () => unknown;
              method_420: () => void;
              method_1513: (arg0: number) => unknown;
              method_1514: () => boolean;
          }
        | undefined
    )[];
    // 831 obf: bootstrap.cr._wiw
    field_2288: boolean;
    // 831 obf: bootstrap.cr._wiy
    field_2289: unknown;
    // 831 obf: bootstrap.cr._wmj
    field_2290: number | undefined;
    // 831 obf: bootstrap.cr._wmg
    field_2291: number | undefined;
    // 831 obf: bootstrap.cr._fun
    field_2292: boolean;
}

// 831 obf: bootstrap.cr

// Candidate method: _ih = build
// Candidate method: _it = gatherDrawCommands
// Candidate method: _je = destroy

// 831 obf: bootstrap.cr.k
const field_5529 = -1;
// 831 obf: bootstrap.cr.j
const field_5530 = 5;
// 831 obf: bootstrap.cr.a
const field_5531 = new Float32Array([0, 1, 0]);
// 831 obf: bootstrap.cr.b
const field_5532 = new CoordGrid();
// 831 obf: bootstrap.cr.g
const field_5533 = CoordFine();
// 831 obf: bootstrap.cr.d
const field_5534 = vec3.create();
// 831 obf: bootstrap.cr.e
const field_5535 = vec3.create();
// 831 obf: bootstrap.cr.c
const field_5536 = quat4.create();

// 831 obf: bootstrap.cr.<init>
// 831 obf: bootstrap.cr
export const PathingEntity = function PathingEntityInitializer(
    this: PathingEntity,
    arg0: {
        // 831 obf: bootstrap.node
        node: unknown;
        // 831 obf: bootstrap.parent
        parent: unknown;
        // 831 obf: bootstrap._cut
        world: unknown;
        // 831 obf: bootstrap._fwc
        field_1020: number;
        // 831 obf: bootstrap.level
        level: number;
        // 831 obf: bootstrap._hn
        field_2118: unknown;
        // 831 obf: bootstrap.slotID
        slotID: number;
    }
): void {
    this.field_2118;
    this.field_2257;
    this.slotID = -1;
    if (arg0.node !== undefined && arg0.parent !== undefined && arg0.world !== undefined && arg0.field_1020 !== undefined && arg0.level !== undefined && arg0.field_2118 !== undefined && arg0.slotID !== undefined) {
        BrowserRuntime.method_36(this, Entity, arg0.node, arg0.parent, arg0.world, arg0.field_1020, arg0.level);
        this.field_2118 = arg0.field_2118 as {
            interfaceManager: { method_1807: () => unknown; method_1808: unknown };
            field_1946: {
                method_1483(arg0: typeof Js5ConfigGroup_.field_1277.field_1267, arg1: number): ObjType | null;
                method_1483(arg0: number, arg1: number): unknown;
            };
            field_1973: unknown;
            field_2119: { method_1607: () => number; getGraphicsDefaults: () => { method_1809: () => unknown } };
            method_1810: () => { method_1690: () => unknown };
            field_936: unknown;
            sceneManager: { method_1811: () => { method_1812: () => { method_1059: unknown } } };
            field_2255: { method_1813: (arg0: unknown) => void };
            field_2256: { method_1814: (arg0: number | undefined) => void };
        };
        this.field_2257 = this.field_2118.interfaceManager.method_1807() as {
            method_1815: (arg0: number | undefined, arg1: boolean, arg2: unknown) => unknown;
        };
        this.slotID = arg0.slotID;
    } else {
        throw new Error('872 ');
    }
    this.field_2258 = undefined;
    this.field_2259 = undefined;
    this.field_2260 = undefined;
    this.field_2261 = undefined;
    this.field_2262 = (class_88 as ((arg0: { entity: PathingEntity }) => class_88) & typeof class_88)({
        entity: this
    });
    this.field_1797 = 0;
    this.tileUnit = 1;
    this.field_2263 = 0;
    this.field_2264 = 0;
    this.field_2265 = new Float32Array(4);
    this.field_2266 = new ArrayQueue(false);
    this.field_2267 = 10;
    this.field_2268 = 0;
    this.field_2269 = new Array<{ field_1990: CoordFine; field_2254: number }>();
    this.field_2270;
    this.field_2271 = [0, 0, 0];
    this.field_2272 = -1;
    this.field_2273 = [0, 0, 0];
    this.field_2274 = -1;
    this.field_2275 = 0;
    this.field_1433 = mat3_.create();
    this.field_2276 = undefined;
    this.field_2277 = mat4.create();
    this.field_2278 = false;
    this.field_2279 = mat4.create();
    this.field_2280 = new (HitmarksAndHeadbars as (new (arg0: unknown) => HitmarksAndHeadbars) & typeof HitmarksAndHeadbars)(
        this.field_2118
    );
    this.field_2281 = undefined;
    this.getSharedVertex0 = field_5529;
    this.field_2282 = false;
    this.getSharedVertex3 = true;
    this.lightSources = new PointLightList(undefined, PointLightConstants.field_931);
    this.field_2283 = -1;
    this.getSharedVertex5 = null;
    this.getSharedVertex6 = null;
    this.field_2284 = undefined;
    this.getSharedVertex8 = 0;
    this.getSharedVertex9 = 0;
    this.field_2285 = new (
        AnimatedModel as (new (
            arg0: { method_1483: (arg0: number, arg1: number) => unknown },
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
    )(this.field_2118.field_1946, this.field_2118.field_1973, undefined, undefined, this.method_1482, this, undefined);
    this.field_1354 = null;
    this.field_2286 = (FacingController as ((arg0: unknown) => FacingController) & typeof FacingController)(this.field_2118);
    this.field_2287 = new Array<
        | {
              method_1507: (arg0: unknown, arg1: number) => void;
              method_1083: () => unknown;
              method_420: () => void;
              method_1513: (arg0: number) => unknown;
              method_1514: () => boolean;
          }
        | undefined
    >(EffectAnimConstants.field_2100);
    this.method_1691(SequenceConstants.field_1943 * SequenceConstants.field_1944);
    this.method_1652(new Capsule({ empty: true }));
    this.method_1757(CoordFine(0, 0, 0, 0));
    this.field_2288 = true;
    this.field_2289 = null;
    this.field_2290;
    this.field_2291;
    this.field_2292 = false;
} as {
    // 831 obf: bootstrap.cr.<init>
    new (arg0: {
        // 831 obf: bootstrap.node
        node: unknown;
        // 831 obf: bootstrap.parent
        parent: unknown;
        // 831 obf: bootstrap._cut
        world: unknown;
        // 831 obf: bootstrap._fwc
        field_1020: number;
        // 831 obf: bootstrap.level
        level: number;
        // 831 obf: bootstrap._hn
        field_2118: unknown;
        // 831 obf: bootstrap.slotID
        slotID: number;
    }): PathingEntity;

    // 831 obf: bootstrap.cr.<init>
    (
        this: PathingEntity,
        arg0: {
            // 831 obf: bootstrap.node
            node: unknown;
            // 831 obf: bootstrap.parent
            parent: unknown;
            // 831 obf: bootstrap._cut
            world: unknown;
            // 831 obf: bootstrap._fwc
            field_1020: number;
            // 831 obf: bootstrap.level
            level: number;
            // 831 obf: bootstrap._hn
            field_2118: unknown;
            // 831 obf: bootstrap.slotID
            slotID: number;
        }
    ): void;
    // 831 obf: bootstrap.cr.prototype
    prototype: Pick<
        PathingEntity,
        | 'field_2253'
        | 'method_1733'
        | 'method_1734'
        | 'method_1735'
        | 'method_1736'
        | 'method_1586'
        | 'method_1737'
        | 'method_1588'
        | 'method_1738'
        | 'method_1739'
        | 'method_1740'
        | 'getDisplayName'
        | 'method_1741'
        | 'method_1742'
        | 'method_1743'
        | 'method_1744'
        | 'method_1745'
        | 'method_1746'
        | 'method_1747'
        | 'method_1748'
        | 'method_1749'
        | 'method_1750'
        | 'method_1751'
        | 'method_1752'
        | 'method_1753'
        | 'method_1754'
        | 'method_1755'
        | 'method_1756'
        | 'method_1757'
        | 'method_1758'
        | 'method_1691'
        | 'method_1759'
        | 'method_1482'
        | 'method_1760'
        | 'method_1761'
        | 'method_1762'
        | 'method_1763'
        | 'method_1764'
        | 'method_1765'
        | 'method_1766'
        | 'method_1767'
        | 'method_1768'
        | 'method_1769'
        | 'method_1770'
        | 'method_1771'
        | 'method_1772'
        | 'method_1693'
        | 'method_1694'
        | 'method_1695'
        | 'method_1697'
        | 'method_1696'
        | 'method_1685'
        | 'method_1773'
        | 'method_1774'
        | 'method_1775'
        | 'method_1776'
        | 'method_1777'
        | 'method_1507'
        | 'method_420'
        | 'method_1778'
        | 'method_1779'
        | 'method_1780'
        | 'method_1657'
        | 'method_569'
        | 'mainDraw'
        | 'method_1781'
        | 'method_1782'
        | 'method_1783'
        | 'method_1784'
        | 'method_1785'
        | 'method_1786'
        | 'method_1787'
        | 'method_1361'
        | 'method_1788'
        | 'method_1789'
        | 'method_1790'
        | 'method_1791'
        | 'method_1792'
        | 'method_1793'
        | 'method_1794'
        | 'method_1795'
        | 'method_1796'
        | 'method_1672'
        | 'method_1797'
        | 'method_1798'
        | 'method_1799'
        | 'method_1800'
        | 'method_1801'
        | 'method_1542'
        | 'method_1802'
        | 'method_1803'
        | 'method_1804'
        | 'method_1805'
        | 'method_1806'
    >;
};
BrowserRuntime.method_35(Entity, PathingEntity);

// 831 obf: bootstrap.cr._wja
if (!Reflect.set(PathingEntity.prototype, 'field_2253', field_5529)) {
    throw new TypeError('Cannot write property field_2253');
}
// 831 obf: bootstrap.cr
class PathingEntityMethods {
    // 831 obf: bootstrap.cr._wjb
    method_1733(this: PathingEntity): unknown {
        return this.field_2118;
    }

    // 831 obf: bootstrap.cr._iro
    method_1734(this: PathingEntity): number {
        return this.slotID;
    }

    // 831 obf: bootstrap.cr._hlm
    method_1735(): undefined {
        return undefined;
    }

    // 831 obf: bootstrap.cr._ojt
    method_1736(): null {
        return null;
    }

    // 831 obf: bootstrap.cr._klj
    method_1586(): null {
        return null;
    }

    // 831 obf: bootstrap.cr._ojx
    method_1737(): null {
        return null;
    }

    // 831 obf: bootstrap.cr._kln
    method_1588(): null {
        return null;
    }

    // 831 obf: bootstrap.cr._pyz
    method_1738(arg0?: unknown): void {}

    // 831 obf: bootstrap.cr._pzb
    method_1739(): void {}

    // 831 obf: bootstrap.cr._okc
    method_1740(arg0?: unknown, arg1?: unknown): undefined {
        return undefined;
    }

    // 831 obf: bootstrap.cr._fiv
    getDisplayName(this: PathingEntity): unknown {
        return this.field_2258;
    }

    // 831 obf: bootstrap.cr._fiw
    method_1741(this: PathingEntity, arg0: string): void {
        this.field_2258 = arg0;
    }

    // 831 obf: bootstrap.cr._wjc
    method_1742(this: PathingEntity): unknown {
        return this.field_2259;
    }

    // 831 obf: bootstrap.cr._wje
    method_1743(this: PathingEntity, arg0: unknown): void {
        this.field_2259 = arg0;
    }

    // 831 obf: bootstrap.cr._wjg
    method_1744(this: PathingEntity, arg0: string): void {
        this.field_2260 = arg0;
    }

    // 831 obf: bootstrap.cr._wji
    method_1745(this: PathingEntity, arg0: unknown): void {
        this.field_2261 = arg0;
    }

    // 831 obf: bootstrap.cr._wjk
    method_1746(this: PathingEntity, arg0: boolean): string | undefined {
        let var1 = '';
        if (this.field_2260 !== undefined) {
            var1 = this.field_2260;
        }
        if (arg0) {
            var1 += this.field_2258;
        } else {
            var1 += this.field_2259;
        }
        if (this.field_2261 !== undefined) {
            var1 += this.field_2261;
        }
        return var1;
    }

    // 831 obf: bootstrap.cr._wjm
    method_1747(this: PathingEntity): unknown {
        return this.field_2262;
    }

    // 831 obf: bootstrap.cr._wjn
    method_1748(this: PathingEntity): number {
        return this.field_1797;
    }

    // 831 obf: bootstrap.cr._wjo
    method_1749(this: PathingEntity, arg0: number): void {
        this.field_1797 = arg0;
    }

    // 831 obf: bootstrap.cr._ulx
    method_1750(this: PathingEntity): number {
        return this.tileUnit;
    }

    // 831 obf: bootstrap.cr._wjq
    method_1751(this: PathingEntity, arg0?: unknown): void {
        this.field_2265[3] = 1;
    }

    // 831 obf: bootstrap.cr._wjs
    method_1752(this: PathingEntity, arg0: number): void {
        this.field_2265[3] = -1;
        this.field_2263 = Date.now();
        this.field_2264 = arg0;
    }

    // 831 obf: bootstrap.cr._vlb
    method_1753(): number {
        return PlayerGroupMembershipStatus.field_2120;
    }

    // 831 obf: bootstrap.cr._vla
    method_1754(): boolean {
        return false;
    }

    // 831 obf: bootstrap.cr._wjt
    method_1755(this: PathingEntity, arg0: Packet, arg1: number): undefined {
        if (arg1 === 0) {
            return;
        }
        const var1 = arg0.getPos();
        let var2 = undefined;
        let var3 = 0;
        if (this.field_2266.method_155() === 0) {
            var2 = this.method_1740(arg0, undefined);
            var3 = arg0.getPos() - var1;
        }
        if (var2 !== undefined || this.field_2266.method_155() !== 0) {
            const var4 = new Packet(undefined, arg0.getData().slice(var1, var1 + arg1)) as Packet & {
                state: undefined;
            };
            var4.state = var2;
            var4.setPos(var3);
            this.field_2266.method_1199(var4);
            arg0.setPos(var1 + arg1);
        }
    }

    // 831 obf: bootstrap.cr._wju
    method_1756(this: PathingEntity, arg0: number): { field_1990: CoordFine; field_2254: number } {
        return this.field_2269[arg0];
    }

    // 831 obf: bootstrap.cr._wjw
    method_1757(this: PathingEntity, arg0: CoordFine, arg1?: number): void {
        if (this.field_2268 < this.field_2267) {
            this.field_2268++;
        } else {
            for (let var1 = 0; var1 < this.field_2268 - 1; var1++) {
                this.field_2269[var1] = this.field_2269[var1 + 1];
            }
        }
        (this.field_2269[this.field_2268 - 1] as
            { field_1990: CoordFine; field_2254: number } | { field_1990: CoordFine; field_2254: number | undefined }) = {
            field_1990: CoordFine(arg0),
            field_2254: arg1
        };
        this.method_1542();
    }

    // 831 obf: bootstrap.cr._wjx
    method_1758(this: PathingEntity): void {
        this.field_2269.splice(0, 1);
        this.field_2268--;
        if (this.getSharedVertex8 > 0) {
            this.getSharedVertex8--;
        }
    }

    // 831 obf: bootstrap.cr._ccb
    method_1691(this: PathingEntity, arg0: number): void {
        this.field_2270 = arg0;
        this.field_2286.method_1691(arg0);
    }

    // 831 obf: bootstrap.cr._wjy
    method_1759(
        this: PathingEntity,
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: number
    ): void {
        const var1 = this.field_2118.field_2119.method_1607();
        this.field_2271[0] = arg0 * MapConstants.field_912;
        this.field_2271[2] = arg1 * MapConstants.field_912;
        this.field_2273[0] = arg2 * MapConstants.field_912;
        this.field_2273[2] = arg3 * MapConstants.field_912;
        this.field_2272 = arg4 + var1;
        this.field_2274 = arg5 + var1;
        this.field_2275 = arg6;
        let var2: Float32Array;
        if (this.field_2268 === 0) {
            this.method_942(field_5534);
            var2 = field_5534;
        } else {
            var2 = this.field_2269[this.field_2269.length - 1].field_1990.field_1920;
            this.field_2269.splice(0, this.field_2269.length - 1);
            this.field_2268 = 1;
        }
        this.field_2271[0] += var2[0];
        this.field_2271[2] += var2[2];
        this.field_2273[0] += var2[0];
        this.field_2273[2] += var2[2];
        this.getSharedVertex8 = 0;
    }

    // 831 obf: bootstrap.cr._is
    method_1482(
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
            if (this.field_2118 === undefined) {
                return;
            }
            const var1 = this.field_2118.method_1810();
            if (var1.method_1690() !== this) {
                return;
            }
        }
        const var2 = (
            SoundSystem.method_1478 as ((
                arg0: number,
                arg1: number,
                arg2: number,
                arg3: number,
                arg4: number,
                arg5: PathingEntity,
                arg6: number,
                arg7: { field_1759: number; maxDistance: number },
                arg8: number[],
                arg9: number,
                arg10: number
            ) => { method_1210: () => number } | undefined) &
                typeof SoundSystem.method_1478
        )(
            SoundType.field_1698,
            arg0,
            arg1,
            arg3 != -1 ? (arg2 * arg3) / 100 : arg2,
            SubBussType.field_1913,
            this,
            arg4 > 0 ? SoundShape.field_1851 : SoundShape.field_1855,
            {
                field_1759: 0,
                maxDistance: arg4
            },
            (this.method_1290() as { method_1678: () => number[] }).method_1678(),
            this.method_1637(),
            arg8
        );
        if (var2 !== undefined) {
            (var2 as typeof var2 & { start: () => void }).start();
            (this.method_1677 as ((arg0: unknown) => void) & typeof this.method_1677)(var2);
        }
    }

    // 831 obf: bootstrap.cr._wkb
    method_1760(this: PathingEntity): HitmarksAndHeadbars {
        return this.field_2280;
    }

    // 831 obf: bootstrap.cr._wkc
    method_1761(this: PathingEntity): AnimatedModel {
        return this.field_2285;
    }

    // 831 obf: bootstrap.cr._wke
    method_1762(this: PathingEntity): unknown {
        if ((this as PathingEntity & { method_1816: unknown }).method_1816 === undefined || !(this as PathingEntity & { method_1816: () => unknown }).method_1816()) {
            return this.field_2281;
        }
    }

    // 831 obf: bootstrap.cr._wkf
    method_1763(this: PathingEntity, arg0: { method_1590: () => unknown } | undefined): void {
        this.field_2281 = arg0;
    }

    // 831 obf: bootstrap.cr._wkg
    method_1764(this: PathingEntity): number {
        return this.getSharedVertex0;
    }

    // 831 obf: bootstrap.cr._wkh
    method_1765(this: PathingEntity, arg0: number): void {
        this.getSharedVertex0 = arg0;
    }

    // 831 obf: bootstrap.cr._okq
    method_1766(): number {
        return field_5529;
    }

    // 831 obf: bootstrap.cr._wkj
    method_1767(this: PathingEntity): boolean {
        return this.field_2282;
    }

    // 831 obf: bootstrap.cr._wkl
    method_1768(this: PathingEntity, arg0: boolean): void {
        this.field_2282 = arg0;
    }

    // 831 obf: bootstrap.cr._oiq
    method_1769(): null {
        return null;
    }

    // 831 obf: bootstrap.cr._wkm
    method_1770(this: PathingEntity, arg0: number): void {
        this.field_2283 = arg0;
        this.getSharedVertex5 = null;
    }

    // 831 obf: bootstrap.cr._ojg
    method_1771(this: PathingEntity): number {
        return this.field_2283;
    }

    // 831 obf: bootstrap.cr._wkn
    method_1772(this: PathingEntity): unknown {
        return this.getSharedVertex5;
    }

    // 831 obf: bootstrap.cr._cce
    method_1693(this: PathingEntity, arg0: number | undefined): void {
        this.field_2286.method_1693(arg0);
    }

    // 831 obf: bootstrap.cr._ccf
    method_1694(this: PathingEntity, arg0: unknown): void {
        this.field_2286.method_1694(arg0);
    }

    // 831 obf: bootstrap.cr._ccg
    method_1695(this: PathingEntity, arg0: number, arg1: number): void {
        this.field_2286.method_1695(arg0, arg1);
    }

    // 831 obf: bootstrap.cr._cck
    method_1697(this: PathingEntity, arg0: number): void {
        this.field_2286.method_1697(arg0);
    }

    // 831 obf: bootstrap.cr._cci
    method_1696(this: PathingEntity, arg0: number | undefined): void {
        this.field_2286.method_1696(arg0);
    }

    // 831 obf: bootstrap.cr._cdb
    method_1685(this: PathingEntity): number {
        return this.field_2286.method_1685();
    }

    // 831 obf: bootstrap.cr._wkp
    method_1773(
        this: PathingEntity,
        arg0: number
    ):
        | {
              method_1507: (arg0: unknown, arg1: number) => void;
              method_1083: () => unknown;
              method_420: () => void;
              method_1513: (arg0: number) => unknown;
              method_1514: () => boolean;
          }
        | undefined {
        return this.field_2287[arg0];
    }

    // 831 obf: bootstrap.cr._wkq
    method_1774(
        this: PathingEntity,
        arg0: {
            // 831 obf: bootstrap._ih
            method_1507: (arg0: unknown, arg1: number) => void;

            // 831 obf: bootstrap._ie
            method_1083: () => unknown;

            // 831 obf: bootstrap._je
            method_420: () => void;

            // 831 obf: bootstrap._jl
            method_1513: (arg0: number) => unknown;

            // 831 obf: bootstrap._jh
            method_1514: () => boolean;
        },
        arg1: number
    ): void {
        if (arg1 < 0 || arg1 >= EffectAnimConstants.field_2100) {
            throw new Error('873 ' + arg1);
        }
        this.field_2287[arg1] = arg0;
    }

    // 831 obf: bootstrap.cr._wks
    method_1775(this: PathingEntity): void {
        this.getSharedVertex5 = null;
        this.field_2284 = undefined;
        this.field_2285.method_1531();
    }

    // 831 obf: bootstrap.cr._wkt
    method_1776(this: PathingEntity, arg0: number): void {
        for (let var1 = 0; var1 < this.field_2287.length; var1++) {
            if (this.field_2287[var1] !== undefined) {
                this.field_2287[var1]!.method_1507(arg0, this.getSharedVertex8);
                if (this.field_2287[var1]!.method_1083()) {
                    this.field_2287[var1]!.method_420();
                    this.field_2287[var1] = undefined;
                }
            }
        }
    }

    // 831 obf: bootstrap.cr._wkv
    method_1777(this: PathingEntity): void {
        let var1 = this.field_2266.method_1201();
        while (var1 !== undefined) {
            (var1 as typeof var1 & { state: unknown }).state = this.method_1740(var1, (var1 as typeof var1 & { state: unknown }).state);
            if ((var1 as typeof var1 & { state: unknown }).state === undefined) {
                this.field_2266.method_1200();
                var1 = this.field_2266.method_1201();
            } else {
                break;
            }
        }
    }

    // 831 obf: bootstrap.cr._ih
    method_1507(this: PathingEntity): boolean {
        const var1 = this.field_2118.field_2119.method_1607();
        this.getSharedVertex0 = field_5529;
        if (this.method_1659()) {
            this.getSharedVertex0 = this.method_1766();
        }
        const var2 = this.method_1736();
        const var3 = this.method_1586();
        if (var2 === undefined) {
            return true;
        }
        if (var2 === null) {
            return false;
        }
        const var4 = this.field_2285.method_1520();
        const var5 = var4 !== null && var4.method_815();
        if (var5) {
            this.method_1738(var4);
        }
        const var6 = this.field_2285.method_1521();
        if (this.getSharedVertex5 === null && this.method_1771() !== -1) {
            this.getSharedVertex5 = this.field_2118.field_1946.method_1483(Js5ConfigGroup_.field_1289.field_1267, this.method_1771()) as {
                method_1708: () => number;
                method_1709: () => number;
                method_1710: () => number;
                method_1711: () => number;
                method_1712: () => number;
                method_1713: () => number;
                method_1714: () => number;
                method_1715: unknown;
                method_1716: unknown;
                method_1717: unknown;
                method_1718: unknown;
                method_1719: () => number;
                method_1720: unknown;
                method_1721: unknown;
                method_1722: unknown;
                method_1723: () => number;
                method_1724: unknown;
                method_1725: unknown;
                method_1726: unknown;
                method_1727: unknown;
                method_1728: unknown;
                method_1729: unknown;
                method_1730: unknown;
                method_1731: unknown;
                method_1732: unknown;
                method_1672: () => number;
            } | null;
            if (this.getSharedVertex5 === null) {
                return false;
            }
            this.method_1778();
        }
        const var7 = (
            this.field_2285.method_1507 as ((arg0: number, arg1: unknown, arg2: unknown, arg3: typeof var3) => boolean) &
                typeof this.field_2285.method_1507
        )(var1, this.field_2118.field_936, var2, var3);
        const var8 = this.field_2285.method_1520() !== null || this.field_2285.method_1522();
        if (!var8) {
            this.method_1739();
        } else {
            this.method_1738(var6);
        }
        this.method_1776(var1);
        if (this.field_2281 !== undefined && Date.now() > (this.field_2281.method_1590() as number)) {
            this.field_2281 = undefined;
        }
        if (!var7) {
            return false;
        }
        return true;
    }

    // 831 obf: bootstrap.cr._je
    method_420(this: PathingEntity): void {
        this.method_1674();
        (this as PathingEntity & { method_1531: () => void }).method_1531();
        this.field_2285.method_420();
        this.field_1354 = null;
        for (let var1 = 0; var1 < this.field_2287.length; var1++) {
            if (this.field_2287[var1] !== undefined) {
                this.field_2287[var1]!.method_420();
                this.field_2287[var1] = undefined;
            }
        }
        (this.method_1290() as { method_1817: () => void }).method_1817();
    }

    // 831 obf: bootstrap.cr._wkx
    method_1778(this: PathingEntity): void {
        const var1 = this.field_2285.method_1516();
        if (this.getSharedVertex5 !== null && this.getSharedVertex5.method_1708() !== -1 && (var1 === null || !var1.method_1504())) {
            this.field_2285.method_1530(this.getSharedVertex5.method_1708(), true);
        }
        if (this.getSharedVertex5 !== null && this.getSharedVertex5.method_1708() === -1) {
            this.field_2285.field_1975 = null;
        }
    }

    // 831 obf: bootstrap.cr._wkz
    method_1779(this: PathingEntity, arg0: number): boolean {
        return this.field_2272 > arg0 || this.field_2274 > arg0;
    }

    // 831 obf: bootstrap.cr._wlb
    method_1780(this: PathingEntity, arg0: unknown, arg1: Float32Array, arg2: unknown, arg3: unknown, arg4: number): undefined {
        if (arg0 !== null && (arg0 === undefined || this.method_1658(arg0))) {
            const var1 = this.field_2285.method_1528();
            if (var1 === null || var1 === undefined || ((this as PathingEntity & { method_1818: unknown }).method_1818 !== undefined && (this as PathingEntity & { method_1818: () => boolean }).method_1818() === true)) {
                this.method_1660(false);
                return;
            }
            if ((this.method_1641() as { method_1819: () => unknown }).method_1819()) {
                this.method_1660(false);
                return;
            }
            if (var1.method_1034() === 0) {
                this.method_1660(false);
                return;
            }
            if (this.field_2276 !== undefined) {
                mat4.method_185(arg1, this.field_2276, this.field_2277);
                this.field_2278 = true;
            } else {
                this.field_2278 = false;
            }
            const var2 = this.field_2278 ? this.field_2277 : arg1;
            mat4.method_370(var2, this.field_1433);
            this.field_1354 = this.method_1798() ? this.field_2285.method_1536(arg4, this.getSharedVertex8) : null;
            if (this.field_2285.method_1520() === null && !this.field_2285.method_1522() && !this.method_1779(arg4)) {
                this.getSharedVertex6 = null;
                this.field_2284 = undefined;
            }
            this.field_2285.method_1539(var2);
            const var3 = this.method_1651();
            if (var3 !== undefined) {
                const var4 = (this.method_1641() as { method_1820: () => unknown }).method_1820();
                const var5 = (
                    this.method_1290() as {
                        method_1821: () => {
                            method_1006: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: {} | null) => unknown;
                        };
                    }
                )
                    .method_1821()
                    .method_1006(arg3, arg2, (var4 as { width: unknown }).width, (var4 as { height: unknown }).height, var3);
                (this.method_1654 as ((arg0: typeof var5) => void) & typeof this.method_1654)(var5);
                if (var5) {
                    (this.method_1641() as { method_1822: (arg0: PathingEntity) => void }).method_1822(this);
                }
            }
            if (this.field_2265[3] < 0) {
                this.field_2265[3] = Math.min(0, -(1 - (Date.now() - this.field_2263) / this.field_2264));
            }
            this.method_1657();
            this.method_1660(true);
        } else if (!this.method_1659()) {
            return;
        }

        if (this.getSharedVertex3) {
            this.method_1792(arg4);
        }
        if (this.field_2288) {
            this.method_1793();
        }
        if (arg0 !== undefined) {
            if (this.getSharedVertex0 === field_5529 || this.field_2282) {
                this.method_1662(false);
                return;
            }
            const var6 = EffectManager.method_758();
            const var7 = var6!.method_356(EffectId.field_645);
            if (var7) {
                const var8 = var6!.method_144(EffectId.field_645);
                let var9 = var8.field_1113;
                if (this.field_2118 !== undefined) {
                    const var10 = this.field_2118.method_1810();
                    if (var10.method_1690() === this) {
                        var9 = var8.field_1111;
                    }
                }
                if (var8.method_534() < var9) {
                    this.method_1662(false);
                    return;
                }
            }
            this.method_1662(true);
        }
    }

    // 831 obf: bootstrap.cr._jc
    method_1657(this: PathingEntity): void | undefined {
        let var1 = 0;
        if (this.field_2285 !== null) {
            if (this.field_2285.method_651()) {
                this.method_1656(DrawableSortFlags.field_1834);
                return;
            }
            if (this.field_2285.method_1524() !== null) {
                var1 |= DrawableSortFlags.field_1833;
            }
        }
        if (this.field_2265[3] < 0) {
            this.method_1656(DrawableSortFlags.field_1834);
            return;
        }
        const var2 = this.field_2285.method_1528();
        if (var2 !== null && var2 !== undefined) {
            if (var2.method_1039()) {
                var1 |= DrawableSortFlags.field_1833;
            }
            if (var2.method_1040()) {
                var1 |= DrawableSortFlags.field_1831;
            }
            this.method_1656(var1);
        }
    }

    // 831 obf: bootstrap.cr._it
    method_569(this: PathingEntity, arg0: DrawableQueueManager, arg1: unknown, arg2: Float32Array, arg3: unknown, arg4?: number): void {
        const var1 = EffectManager.method_758();
        const var2 = var1!.method_144(EffectId.field_643);
        const var3 = var1!.method_356(EffectId.field_645);
        const var4 = this.lightSources.method_500() > 0 && !var3 && var2.isEnabled();
        if (var4) {
            (var2 as { method_505: (arg0: PointLightList) => void }).method_505(this.lightSources);
        }
        let var5: Float32Array | undefined = undefined;
        if (this.field_2265[3] < 0) {
            var5 = this.field_2265;
        }
        (
            this.field_2285.method_1528() as ReturnType<typeof this.field_2285.method_1528> & {
                method_569: (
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
        ).method_569(arg0, arg3, arg1, this.field_2278 ? this.field_2277 : arg2, this.field_1433, this.field_1354, false, arg4, var5);
        arg0.setDrawGathering(RenderPassType.field_644, false);
        if (!var3 && (arg4 === undefined || arg4 === AlphaMode.field_1161)) {
            (this.field_2285.method_1540 as ((arg0_2: typeof arg0, arg1_2: typeof arg1) => void) & typeof this.field_2285.method_1540)(
                arg0,
                arg1
            );
        }
        arg0.decreaseDrawCount(RenderPassType.field_644);
        if (var4) {
            var2.method_506();
        }
    }

    // 831 obf: bootstrap.cr._iv
    mainDraw(this: PathingEntity, arg0: unknown, arg1: Float32Array, arg2: unknown, arg3?: number): void {
        const var1 = EffectManager.method_758();
        const var2 = var1!.method_144(EffectId.field_643);
        const var3 = var1!.method_356(EffectId.field_645);
        const var4 = this.lightSources.method_500() > 0 && !var3 && var2.isEnabled();
        if (var4) {
            (var2 as { method_505: (arg0: PointLightList) => void }).method_505(this.lightSources);
        }
        const var5 = this.field_2285.method_1528();
        let var6: Float32Array | undefined = undefined;
        if ((this as PathingEntity & { fadeIn: number }).fadeIn < 0) {
            var6 = this.field_2265;
        }
        (
            var5 as typeof var5 & {
                method_844: (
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
        ).method_844(arg2, arg0, this.field_2278 ? this.field_2277 : arg1, this.field_1433, this.field_1354, false, arg3, var6);
        if (!var3 && !var1!.method_356(EffectId.field_644) && (arg3 === undefined || arg3 === AlphaMode.field_1161)) {
            this.field_2285.method_1541(arg0);
        }
        if (var4) {
            var2.method_506();
        }
    }

    // 831 obf: bootstrap.cr._wlc
    method_1781(this: PathingEntity, arg0: number): void {
        const var1 = arg0 - this.tileUnit;
        if (var1 !== 0) {
            const var2 = this.method_1290();
            (var2 as { method_375: (arg0: Float32Array<ArrayBufferLike>) => void }).method_375(field_5534);
            field_5534[0] += (var1 * MapConstants.field_912) / 2;
            field_5534[2] += (var1 * MapConstants.field_912) / 2;
            (var2 as { method_1823: (arg0: Float32Array<ArrayBufferLike>) => void }).method_1823(field_5534);
            this.tileUnit = arg0;
            this.field_2288 = true;
        }
    }

    // 831 obf: bootstrap.cr._wle
    method_1782(this: PathingEntity, arg0: CoordGrid, arg1: boolean): void {
        (this.method_1290() as { method_375: (arg0: Float32Array<ArrayBufferLike>) => void }).method_375(field_5534);
        let var1 = 0;
        if (!arg1) {
            var1 = this.tileUnit / 2;
        }
        arg0.level = this.method_1637();
        arg0.x = Math.floor(field_5534[0] / MapConstants.field_912 - var1);
        arg0.field_1989 = Math.floor(field_5534[2] / MapConstants.field_912 - var1);
    }

    // 831 obf: bootstrap.cr._wlf
    method_1783(this: PathingEntity, arg0: CoordGrid): void {
        if (this.field_2268 < 1) {
            this.method_1782(arg0, false);
        } else {
            const var1 = this.tileUnit / 2;
            const var2 = this.method_1756(this.field_2268 - 1);
            arg0.level = var2.field_1990.level;
            arg0.x = Math.floor(var2.field_1990.field_1920[0] / MapConstants.field_912 - var1);
            arg0.field_1989 = Math.floor(var2.field_1990.field_1920[2] / MapConstants.field_912 - var1);
        }
    }

    // 831 obf: bootstrap.cr._fee
    method_1784(this: PathingEntity, arg0: CoordFine): void {
        arg0.level = this.method_1637();
        (this.method_1290() as { method_375: (arg0: unknown) => void }).method_375(arg0.field_1920);
    }

    // 831 obf: bootstrap.cr._wlg
    method_1785(this: PathingEntity, arg0: CoordFine): void {
        if (this.field_2268 < 1) {
            this.method_1784(arg0);
        } else {
            const var1 = this.method_1756(this.field_2268 - 1);
            arg0.set(var1.field_1990);
        }
    }

    // 831 obf: bootstrap.cr._wlh
    method_1786(this: PathingEntity): number {
        if (this.field_2268 < 1) {
            return MoveSpeed.field_98;
        } else {
            const var1 = this.method_1756(this.field_2268 - 1);
            return var1.field_2254;
        }
    }

    // 831 obf: bootstrap.cr._wli
    method_1787(this: PathingEntity, arg0: number[]): void {
        (this.method_1290() as { method_375: (arg0: number[]) => void }).method_375(arg0);
        arg0[1] += 1024;
    }

    // 831 obf: bootstrap.cr._wlk
    method_1361(this: PathingEntity): boolean {
        let var1: number | undefined = undefined;

        const var2 = this.field_2118.sceneManager.method_1811();
        if (var2 === null) {
            return false;
        }
        const var3 = this.method_1290();
        if (!(var3 as { method_1824: () => unknown }).method_1824()) {
            const var4 = var2.method_1812();
            (var4.method_1059 as (arg0: unknown) => void)(var3);
            this.method_1636(var4);
            this.method_1642(var2);
            if (this.slotID === (this.field_2118.method_1810() as { method_1690: () => unknown } & { method_1734: () => number }).method_1734() && (this.field_2118.method_1810() as { method_1690: () => unknown } & { method_1825: () => unknown }).method_1825()) {
                this.field_2118.field_2255.method_1813(this.field_2118.field_2119.getGraphicsDefaults().method_1809());
                (this.field_2118.method_1810() as { method_1690: () => unknown } & { method_1826: (arg0: boolean) => void }).method_1826(
                    false
                );
            }
        }
        const var5 = this.field_2118.field_2119.method_1607();
        if (this.method_1779(var5)) {
            if (this.getSharedVertex6 !== null && !this.field_2285.method_1522()) {
                this.field_2285.method_1529(this.getSharedVertex6[0], 0, this.field_2284);
            }
            if (this.field_2285.method_1522()) {
                this.field_2272++;
                this.field_2274++;
                this.getSharedVertex9++;
                return false;
            }
        }
        if (this.field_2272 > var5) {
            this.method_1790(this.field_2271, this.field_2272, this.field_2275, var5, false);
            return true;
        }
        if (this.field_2274 > var5) {
            this.method_1790(this.field_2273, this.field_2274, this.field_2275, var5, true);
            return true;
        }
        let var6 = MoveSpeed.field_98;
        const var7 = field_5534;
        if (this.field_2268 > 0) {
            const var8 = this.field_2285.method_1520();
            if (var8 !== null && !(var8 as typeof var8 & { method_1513: (arg0: number) => unknown }).method_1513(this.getSharedVertex8)) {
                this.getSharedVertex9++;
                return false;
            }
            for (let var9 = 0; var9 < this.field_2287.length; var9++) {
                if (this.field_2287[var9] !== undefined && !this.field_2287[var9]!.method_1513(this.getSharedVertex8)) {
                    this.getSharedVertex9++;
                    return false;
                }
            }
            const var10 = field_5535;
            (var3 as { method_375: (arg0: Float32Array<ArrayBufferLike>) => void }).method_375(var7);
            const var11 = this.method_1756(0);
            const var12 = var11.field_1990.field_1920;
            (vec3.method_184 as ((arg0: typeof var12, arg1: typeof var7, arg2: typeof var10) => number[]) & typeof vec3.method_184)(
                var12,
                var7,
                var10
            );
            var6 = var11.field_2254;
            if (var11.field_1990.level !== this.method_1637() || Math.abs(var10[0]) > MapConstants.field_912 * 2 || Math.abs(var10[2]) > MapConstants.field_912 * 2) {
                const var13 = this.method_1756(this.field_2268 - 1);
                this.method_1794(var13.field_1990, true);
                this.method_1758();
                return true;
            }
            var1 = AngleUtils_.method_1628(var10[0], var10[2]);
            if (var10[0] !== 0 || var10[2] !== 0) {
                this.method_1696(var1);
            }
            let var14 = MapConstants.field_912 / 32;
            const var15 = false;
            let var16 = true;
            if ((this as PathingEntity & { field_2293: unknown }).field_2293 !== undefined && (this as PathingEntity & { field_2293: unknown }).field_2293 !== null) {
                var16 = (this as PathingEntity & { field_2293: { field_2294: boolean } }).field_2293.field_2294;
            }
            if (var16) {
                if (!var15) {
                    if (this.field_2268 > 3) {
                        var14 = MapConstants.field_912 / 16;
                    } else if (this.field_2268 > 2) {
                        var14 = MapConstants.field_912 / 32 + MapConstants.field_912 / 64;
                    }
                }
            } else if (!var15) {
                if (this.field_2268 > 2) {
                    var14 = MapConstants.field_912 / 16;
                } else if (this.field_2268 > 1) {
                    var14 = MapConstants.field_912 / 32 + MapConstants.field_912 / 64;
                }
            }

            if (var6 === MoveSpeed.field_99) {
                var14 /= 2;
            } else if (var6 === MoveSpeed.field_101) {
                var14 *= 2;
            }

            if (this.getSharedVertex9 > 0) {
                var14 = MapConstants.field_912 / 16;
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

            (var3 as { method_1823: (arg0: Float32Array<ArrayBufferLike>) => void }).method_1823(var7);
            if (var7[0] === var12[0] && var7[2] === var12[2]) {
                this.method_1758();
            }
            this.getSharedVertex3 = true;
            this.field_2288 = true;
        } else {
            this.getSharedVertex9 = 0;
        }
        if (this.getSharedVertex5 !== null) {
            this.method_1791(var6, var1);
        }
        if (this.getSharedVertex6 !== null && !this.field_2285.method_1522()) {
            if (this.field_2285.method_1529(this.getSharedVertex6[MoveSpeed.method_40(var6)], 0, this.field_2284) !== null) {
                this.getSharedVertex8 = this.field_2268;
            }
        }
        (var3 as { method_1827: (arg0: number) => void }).method_1827(this.method_1668(0, 0, true) + field_5530);
        if (this.field_2168 === false) {
            return true;
        }
        this.method_1796();
        return true;
    }

    // 831 obf: bootstrap.cr._wlm
    method_1788(this: PathingEntity): undefined {
        if (this.getSharedVertex5 !== null) {
            if (this.getSharedVertex5.method_1709() !== 0 || this.getSharedVertex5.method_1710() !== 0) {
                this.method_1789(
                    this.getSharedVertex5.method_1709(),
                    this.getSharedVertex5.method_1710(),
                    this.getSharedVertex5.method_1711(),
                    this.getSharedVertex5.method_1712()
                );
                return;
            }
        }
        this.field_2276 = undefined;
        this.field_2292 = false;
    }

    // 831 obf: bootstrap.cr._wlo
    method_1789(this: PathingEntity, arg0: number, arg1: number, arg2: number, arg3: number): void {
        const var1 = Math.PI * 2;

        this.field_2276 = undefined;
        const var6 = arg0 / 2;
        const var7 = arg1 / 2;
        field_5534[0] = field_5534[1] = 0;
        field_5534[2] = 1;
        quat4.method_368(
            (
                this.method_1290() as { method_945: (arg0: Float32Array<ArrayBuffer>) => number[] | Float32Array<ArrayBufferLike> }
            ).method_945(field_5536),
            field_5534
        );
        const var8 = Math.atan2(field_5534[0], field_5534[2]);
        const var9 = Math.sin(var8);
        const var10 = Math.cos(var8);
        let var2 = -var6;
        let var3 = -var7;
        let var4 = var3 * var9 + var2 * var10;
        let var5 = var3 * var10 - var2 * var9;
        const var11 = this.method_1667(var4, var5, true);
        var2 = var6;
        var3 = -var7;
        var4 = var3 * var9 + var2 * var10;
        var5 = var3 * var10 - var2 * var9;
        const var12 = this.method_1667(var4, var5, true);
        var2 = -var6;
        var3 = var7;
        var4 = var3 * var9 + var2 * var10;
        var5 = var3 * var10 - var2 * var9;
        const var13 = this.method_1667(var4, var5, true);
        var2 = var6;
        var3 = var7;
        var4 = var3 * var9 + var2 * var10;
        var5 = var3 * var10 - var2 * var9;
        const var14 = this.method_1667(var4, var5, true);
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
                this.field_2276 = mat4.method_168(this.field_2279);
                mat4.method_376(this.field_2276, var19);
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
                if (this.field_2276 === undefined) {
                    this.field_2276 = mat4.method_168(this.field_2279);
                }
                mat4.method_378(this.field_2276, var21);
            }
        }
        let var23 = var11 + var14;
        if (var12 + var13 > var23) {
            var23 = var12 + var13;
        }
        if (var23 !== 0) {
            field_5534[0] = field_5534[2] = 0;
            field_5534[1] = var23 / 2;
            if (this.field_2276 === undefined) {
                this.field_2276 = mat4.method_168(this.field_2279);
            }
            mat4.translate(this.field_2276, field_5534);
        }
    }

    // 831 obf: bootstrap.cr._wlq
    method_1790(this: PathingEntity, arg0: number[], arg1: number, arg2: number, arg3: number, arg4: boolean): void {
        const var1 = arg1 - arg3;
        this.method_942(field_5534);
        field_5534[0] += (arg0[0] - field_5534[0]) / var1;
        field_5534[2] += (arg0[2] - field_5534[2]) / var1;
        const var2 = this.method_1290();
        (var2 as { method_1823: (arg0: Float32Array<ArrayBufferLike>) => void }).method_1823(field_5534);
        (var2 as { method_1827: (arg0: number) => void }).method_1827(this.method_1668(0, 0, true) + field_5530);
        this.getSharedVertex9 = 0;
        if (arg4) {
            this.method_1795(arg2);
        } else {
            this.method_1696(arg2);
            this.method_1796();
        }
    }

    // 831 obf: bootstrap.cr._wlr
    method_1791(this: PathingEntity, arg0: number, arg1: number | undefined): undefined {
        if (arg0 === MoveSpeed.field_98) {
            if (!this.field_2286.method_1083()) {
                if (this.field_2286.method_1687()) {
                    const var1 = this.getSharedVertex5!.method_1713();
                    if (var1 !== -1) {
                        this.field_2285.method_1530(var1);
                        return;
                    }
                } else {
                    const var2 = this.getSharedVertex5!.method_1714();
                    if (var2 !== -1) {
                        this.field_2285.method_1530(var2);
                        return;
                    }
                }
            }
            const var3 = this.field_2285.method_1516();
            if (var3 === null || !var3.method_1504()) {
                this.method_1778();
                return;
            }
        } else {
            field_5534[0] = 0;
            field_5534[1] = 0;
            field_5534[2] = -1;
            (this.method_1290() as { method_945: (arg0: Float32Array<ArrayBuffer>) => void }).method_945(field_5536);
            quat4.method_368(field_5536, field_5534);
            const var4 = AngleUtils_.method_1628(field_5534[0], field_5534[2]);
            field_5534[0] = 0;
            field_5534[1] = 0;
            field_5534[2] = -1;
            this.field_2286.method_1684(field_5536);
            quat4.method_368(field_5536, field_5534);
            const var5 = AngleUtils_.method_1628(field_5534[0], field_5534[2]);
            const var6 = AngleUtils_.method_1629(var5 - var4);
            if (this.field_2286.method_1692() && var6 <= Math.PI / 4 && var6 >= -Math.PI / 4) {
                const var7 = AngleUtils_.method_1629(arg1! - var4);
                let var8 = this.getSharedVertex5!.method_1715 as {
                    // 831 obf: bootstrap.call
                    call: (
                        arg0: {
                            method_1708: () => number;
                            method_1709: () => number;
                            method_1710: () => number;
                            method_1711: () => number;
                            method_1712: () => number;
                            method_1713: () => number;
                            method_1714: () => number;
                            method_1715: unknown;
                            method_1716: unknown;
                            method_1717: unknown;
                            method_1718: unknown;
                            method_1719: () => number;
                            method_1720: unknown;
                            method_1721: unknown;
                            method_1722: unknown;
                            method_1723: () => number;
                            method_1724: unknown;
                            method_1725: unknown;
                            method_1726: unknown;
                            method_1727: unknown;
                            method_1728: unknown;
                            method_1729: unknown;
                            method_1730: unknown;
                            method_1731: unknown;
                            method_1732: unknown;
                            method_1672: () => number;
                        } | null
                    ) => number;
                };
                let var9 = this.getSharedVertex5!.method_1716;
                let var10 = this.getSharedVertex5!.method_1717 as {
                    // 831 obf: bootstrap.call
                    call: (
                        arg0: {
                            method_1708: () => number;
                            method_1709: () => number;
                            method_1710: () => number;
                            method_1711: () => number;
                            method_1712: () => number;
                            method_1713: () => number;
                            method_1714: () => number;
                            method_1715: unknown;
                            method_1716: unknown;
                            method_1717: unknown;
                            method_1718: unknown;
                            method_1719: () => number;
                            method_1720: unknown;
                            method_1721: unknown;
                            method_1722: unknown;
                            method_1723: () => number;
                            method_1724: unknown;
                            method_1725: unknown;
                            method_1726: unknown;
                            method_1727: unknown;
                            method_1728: unknown;
                            method_1729: unknown;
                            method_1730: unknown;
                            method_1731: unknown;
                            method_1732: unknown;
                            method_1672: () => number;
                        } | null
                    ) => number;
                };
                let var11 = this.getSharedVertex5!.method_1718 as {
                    // 831 obf: bootstrap.call
                    call: (
                        arg0: {
                            method_1708: () => number;
                            method_1709: () => number;
                            method_1710: () => number;
                            method_1711: () => number;
                            method_1712: () => number;
                            method_1713: () => number;
                            method_1714: () => number;
                            method_1715: unknown;
                            method_1716: unknown;
                            method_1717: unknown;
                            method_1718: unknown;
                            method_1719: () => number;
                            method_1720: unknown;
                            method_1721: unknown;
                            method_1722: unknown;
                            method_1723: () => number;
                            method_1724: unknown;
                            method_1725: unknown;
                            method_1726: unknown;
                            method_1727: unknown;
                            method_1728: unknown;
                            method_1729: unknown;
                            method_1730: unknown;
                            method_1731: unknown;
                            method_1732: unknown;
                            method_1672: () => number;
                        } | null
                    ) => number;
                };
                if (arg0 === MoveSpeed.field_101 && this.getSharedVertex5!.method_1719() !== -1) {
                    var8 = this.getSharedVertex5!.method_1719;
                    var9 = this.getSharedVertex5!.method_1720;
                    var10 = this.getSharedVertex5!.method_1721 as {
                        // 831 obf: bootstrap.call
                        call: (
                            arg0: {
                                method_1708: () => number;
                                method_1709: () => number;
                                method_1710: () => number;
                                method_1711: () => number;
                                method_1712: () => number;
                                method_1713: () => number;
                                method_1714: () => number;
                                method_1715: unknown;
                                method_1716: unknown;
                                method_1717: unknown;
                                method_1718: unknown;
                                method_1719: () => number;
                                method_1720: unknown;
                                method_1721: unknown;
                                method_1722: unknown;
                                method_1723: () => number;
                                method_1724: unknown;
                                method_1725: unknown;
                                method_1726: unknown;
                                method_1727: unknown;
                                method_1728: unknown;
                                method_1729: unknown;
                                method_1730: unknown;
                                method_1731: unknown;
                                method_1732: unknown;
                                method_1672: () => number;
                            } | null
                        ) => number;
                    };
                    var11 = this.getSharedVertex5!.method_1722 as {
                        // 831 obf: bootstrap.call
                        call: (
                            arg0: {
                                method_1708: () => number;
                                method_1709: () => number;
                                method_1710: () => number;
                                method_1711: () => number;
                                method_1712: () => number;
                                method_1713: () => number;
                                method_1714: () => number;
                                method_1715: unknown;
                                method_1716: unknown;
                                method_1717: unknown;
                                method_1718: unknown;
                                method_1719: () => number;
                                method_1720: unknown;
                                method_1721: unknown;
                                method_1722: unknown;
                                method_1723: () => number;
                                method_1724: unknown;
                                method_1725: unknown;
                                method_1726: unknown;
                                method_1727: unknown;
                                method_1728: unknown;
                                method_1729: unknown;
                                method_1730: unknown;
                                method_1731: unknown;
                                method_1732: unknown;
                                method_1672: () => number;
                            } | null
                        ) => number;
                    };
                } else if (arg0 === MoveSpeed.field_99 && this.getSharedVertex5!.method_1723() !== -1) {
                    var8 = this.getSharedVertex5!.method_1723;
                    var9 = this.getSharedVertex5!.method_1724;
                    var10 = this.getSharedVertex5!.method_1725 as {
                        // 831 obf: bootstrap.call
                        call: (
                            arg0: {
                                method_1708: () => number;
                                method_1709: () => number;
                                method_1710: () => number;
                                method_1711: () => number;
                                method_1712: () => number;
                                method_1713: () => number;
                                method_1714: () => number;
                                method_1715: unknown;
                                method_1716: unknown;
                                method_1717: unknown;
                                method_1718: unknown;
                                method_1719: () => number;
                                method_1720: unknown;
                                method_1721: unknown;
                                method_1722: unknown;
                                method_1723: () => number;
                                method_1724: unknown;
                                method_1725: unknown;
                                method_1726: unknown;
                                method_1727: unknown;
                                method_1728: unknown;
                                method_1729: unknown;
                                method_1730: unknown;
                                method_1731: unknown;
                                method_1732: unknown;
                                method_1672: () => number;
                            } | null
                        ) => number;
                    };
                    var11 = this.getSharedVertex5!.method_1726 as {
                        // 831 obf: bootstrap.call
                        call: (
                            arg0: {
                                method_1708: () => number;
                                method_1709: () => number;
                                method_1710: () => number;
                                method_1711: () => number;
                                method_1712: () => number;
                                method_1713: () => number;
                                method_1714: () => number;
                                method_1715: unknown;
                                method_1716: unknown;
                                method_1717: unknown;
                                method_1718: unknown;
                                method_1719: () => number;
                                method_1720: unknown;
                                method_1721: unknown;
                                method_1722: unknown;
                                method_1723: () => number;
                                method_1724: unknown;
                                method_1725: unknown;
                                method_1726: unknown;
                                method_1727: unknown;
                                method_1728: unknown;
                                method_1729: unknown;
                                method_1730: unknown;
                                method_1731: unknown;
                                method_1732: unknown;
                                method_1672: () => number;
                            } | null
                        ) => number;
                    };
                }

                if (var7 >= Math.PI / 4 && var7 <= (3 * Math.PI) / 4 && var11.call(this.getSharedVertex5) !== -1) {
                    this.field_2285.method_1530(var11.call(this.getSharedVertex5));
                } else if (var7 <= -Math.PI / 4 && var7 >= (-3 * Math.PI) / 4 && var10.call(this.getSharedVertex5) !== -1) {
                    this.field_2285.method_1530(var10.call(this.getSharedVertex5));
                } else if (var7 > (3 * Math.PI) / 4 || (var7 < (-3 * Math.PI) / 4 && (var9 as { call: (arg0: unknown) => number }).call(this.getSharedVertex5) !== -1)) {
                    this.field_2285.method_1530((var9 as { call: (arg0: unknown) => number }).call(this.getSharedVertex5));
                } else {
                    this.field_2285.method_1530(var8.call(this.getSharedVertex5));
                }

                return;
            }
            if (!this.field_2286.method_1083()) {
                let var12 = this.getSharedVertex5!.method_1715 as {
                    // 831 obf: bootstrap.call
                    call: (
                        arg0: {
                            method_1708: () => number;
                            method_1709: () => number;
                            method_1710: () => number;
                            method_1711: () => number;
                            method_1712: () => number;
                            method_1713: () => number;
                            method_1714: () => number;
                            method_1715: unknown;
                            method_1716: unknown;
                            method_1717: unknown;
                            method_1718: unknown;
                            method_1719: () => number;
                            method_1720: unknown;
                            method_1721: unknown;
                            method_1722: unknown;
                            method_1723: () => number;
                            method_1724: unknown;
                            method_1725: unknown;
                            method_1726: unknown;
                            method_1727: unknown;
                            method_1728: unknown;
                            method_1729: unknown;
                            method_1730: unknown;
                            method_1731: unknown;
                            method_1732: unknown;
                            method_1672: () => number;
                        } | null
                    ) => number;
                };
                let var13 = this.getSharedVertex5!.method_1727 as {
                    // 831 obf: bootstrap.call
                    call: (
                        arg0: {
                            method_1708: () => number;
                            method_1709: () => number;
                            method_1710: () => number;
                            method_1711: () => number;
                            method_1712: () => number;
                            method_1713: () => number;
                            method_1714: () => number;
                            method_1715: unknown;
                            method_1716: unknown;
                            method_1717: unknown;
                            method_1718: unknown;
                            method_1719: () => number;
                            method_1720: unknown;
                            method_1721: unknown;
                            method_1722: unknown;
                            method_1723: () => number;
                            method_1724: unknown;
                            method_1725: unknown;
                            method_1726: unknown;
                            method_1727: unknown;
                            method_1728: unknown;
                            method_1729: unknown;
                            method_1730: unknown;
                            method_1731: unknown;
                            method_1732: unknown;
                            method_1672: () => number;
                        } | null
                    ) => number;
                };
                let var14 = this.getSharedVertex5!.method_1728 as {
                    // 831 obf: bootstrap.call
                    call: (
                        arg0: {
                            method_1708: () => number;
                            method_1709: () => number;
                            method_1710: () => number;
                            method_1711: () => number;
                            method_1712: () => number;
                            method_1713: () => number;
                            method_1714: () => number;
                            method_1715: unknown;
                            method_1716: unknown;
                            method_1717: unknown;
                            method_1718: unknown;
                            method_1719: () => number;
                            method_1720: unknown;
                            method_1721: unknown;
                            method_1722: unknown;
                            method_1723: () => number;
                            method_1724: unknown;
                            method_1725: unknown;
                            method_1726: unknown;
                            method_1727: unknown;
                            method_1728: unknown;
                            method_1729: unknown;
                            method_1730: unknown;
                            method_1731: unknown;
                            method_1732: unknown;
                            method_1672: () => number;
                        } | null
                    ) => number;
                };
                if (arg0 === MoveSpeed.field_101 && this.getSharedVertex5!.method_1719() !== -1) {
                    var12 = this.getSharedVertex5!.method_1719;
                    var13 = this.getSharedVertex5!.method_1729 as {
                        // 831 obf: bootstrap.call
                        call: (
                            arg0: {
                                method_1708: () => number;
                                method_1709: () => number;
                                method_1710: () => number;
                                method_1711: () => number;
                                method_1712: () => number;
                                method_1713: () => number;
                                method_1714: () => number;
                                method_1715: unknown;
                                method_1716: unknown;
                                method_1717: unknown;
                                method_1718: unknown;
                                method_1719: () => number;
                                method_1720: unknown;
                                method_1721: unknown;
                                method_1722: unknown;
                                method_1723: () => number;
                                method_1724: unknown;
                                method_1725: unknown;
                                method_1726: unknown;
                                method_1727: unknown;
                                method_1728: unknown;
                                method_1729: unknown;
                                method_1730: unknown;
                                method_1731: unknown;
                                method_1732: unknown;
                                method_1672: () => number;
                            } | null
                        ) => number;
                    };
                    var14 = this.getSharedVertex5!.method_1730 as {
                        // 831 obf: bootstrap.call
                        call: (
                            arg0: {
                                method_1708: () => number;
                                method_1709: () => number;
                                method_1710: () => number;
                                method_1711: () => number;
                                method_1712: () => number;
                                method_1713: () => number;
                                method_1714: () => number;
                                method_1715: unknown;
                                method_1716: unknown;
                                method_1717: unknown;
                                method_1718: unknown;
                                method_1719: () => number;
                                method_1720: unknown;
                                method_1721: unknown;
                                method_1722: unknown;
                                method_1723: () => number;
                                method_1724: unknown;
                                method_1725: unknown;
                                method_1726: unknown;
                                method_1727: unknown;
                                method_1728: unknown;
                                method_1729: unknown;
                                method_1730: unknown;
                                method_1731: unknown;
                                method_1732: unknown;
                                method_1672: () => number;
                            } | null
                        ) => number;
                    };
                } else if (arg0 === MoveSpeed.field_99 && this.getSharedVertex5!.method_1723() !== -1) {
                    var12 = this.getSharedVertex5!.method_1723;
                    var13 = this.getSharedVertex5!.method_1731 as {
                        // 831 obf: bootstrap.call
                        call: (
                            arg0: {
                                method_1708: () => number;
                                method_1709: () => number;
                                method_1710: () => number;
                                method_1711: () => number;
                                method_1712: () => number;
                                method_1713: () => number;
                                method_1714: () => number;
                                method_1715: unknown;
                                method_1716: unknown;
                                method_1717: unknown;
                                method_1718: unknown;
                                method_1719: () => number;
                                method_1720: unknown;
                                method_1721: unknown;
                                method_1722: unknown;
                                method_1723: () => number;
                                method_1724: unknown;
                                method_1725: unknown;
                                method_1726: unknown;
                                method_1727: unknown;
                                method_1728: unknown;
                                method_1729: unknown;
                                method_1730: unknown;
                                method_1731: unknown;
                                method_1732: unknown;
                                method_1672: () => number;
                            } | null
                        ) => number;
                    };
                    var14 = this.getSharedVertex5!.method_1732 as {
                        // 831 obf: bootstrap.call
                        call: (
                            arg0: {
                                method_1708: () => number;
                                method_1709: () => number;
                                method_1710: () => number;
                                method_1711: () => number;
                                method_1712: () => number;
                                method_1713: () => number;
                                method_1714: () => number;
                                method_1715: unknown;
                                method_1716: unknown;
                                method_1717: unknown;
                                method_1718: unknown;
                                method_1719: () => number;
                                method_1720: unknown;
                                method_1721: unknown;
                                method_1722: unknown;
                                method_1723: () => number;
                                method_1724: unknown;
                                method_1725: unknown;
                                method_1726: unknown;
                                method_1727: unknown;
                                method_1728: unknown;
                                method_1729: unknown;
                                method_1730: unknown;
                                method_1731: unknown;
                                method_1732: unknown;
                                method_1672: () => number;
                            } | null
                        ) => number;
                    };
                }

                if (this.field_2286.method_1687() && var13.call(this.getSharedVertex5) !== -1) {
                    this.field_2285.method_1530(var13.call(this.getSharedVertex5));
                } else if (!this.field_2286.method_1687() && var14.call(this.getSharedVertex5) !== -1) {
                    this.field_2285.method_1530(var14.call(this.getSharedVertex5));
                } else {
                    this.field_2285.method_1530(var12.call(this.getSharedVertex5));
                }

                return;
            }
            if (arg0 === MoveSpeed.field_101 && this.getSharedVertex5!.method_1719() !== -1) {
                this.field_2285.method_1530(this.getSharedVertex5!.method_1719());
            } else if (arg0 === MoveSpeed.field_99 && this.getSharedVertex5!.method_1723() !== -1) {
                this.field_2285.method_1530(this.getSharedVertex5!.method_1723());
            } else {
                this.field_2285.method_1530((this.getSharedVertex5!.method_1715 as () => number)());
            }
        }
    }

    // 831 obf: bootstrap.cr._wls
    method_1792(this: PathingEntity, arg0: number): undefined {
        const var1 = this.field_2118.sceneManager.method_1811();
        if (var1 !== null) {
            (this.method_1290() as { method_375: (arg0: Float32Array<ArrayBufferLike>) => void }).method_375(field_5533.field_1920);
            field_5533.level = this.method_1637();
            const var2 = this.lightSources.getRecents();
            const var3 = (var1 as typeof var1 & { method_1828: (arg0: CoordFine, arg1: unknown[], arg2: boolean) => number }).method_1828(
                field_5533,
                var2,
                false
            );
            if (var3 === -1) {
                return;
            }
            this.lightSources.method_1625(var3);
            for (let var4 = 0; var4 < var3; var4++) {
                (var2[var4] as { method_1367: (arg0: number, arg1: boolean) => void }).method_1367(arg0, false);
            }
            this.getSharedVertex3 = false;
        }
    }

    // 831 obf: bootstrap.cr._wlt
    method_1793(this: PathingEntity): undefined {
        const var1 = this.field_2118.sceneManager.method_1811();
        if (var1 === null) {
            return;
        }
        (this.method_1290() as { method_375: (arg0: Float32Array<ArrayBufferLike>) => void }).method_375(field_5534);
        const var2 = method_4657(
            (
                var1 as typeof var1 & {
                    method_1679: () => {
                        // 831 obf: bootstrap._hgw
                        method_1707: (arg0: number, arg1: number, arg2: number) => number;
                    };
                }
            ).method_1679(),
            this.method_1637(),
            Math.floor(field_5534[0] / MapConstants.field_912),
            Math.floor(field_5534[2] / MapConstants.field_912),
            this.tileUnit
        );
        if (var2 === null) {
            return;
        } else {
            this.method_1640(var2);
            this.field_2288 = false;
        }
    }

    // 831 obf: bootstrap.cr._wlv
    method_1794(this: PathingEntity, arg0: CoordFine, arg1: boolean): undefined {
        if (!arg1) {
            const var1 = field_5534;
            const var2 = field_5535;
            this.node!.method_375(var1);
            (
                vec3.method_184 as ((arg0: Float32Array<ArrayBufferLike>, arg1: typeof var1, arg2: typeof var2) => number[]) &
                    typeof vec3.method_184
            )(arg0.field_1920, var1, var2);
            if (arg0.level === this.method_1637() && Math.abs(var2[0]) < MapConstants.field_912 * 4 && Math.abs(var2[2]) < MapConstants.field_912 * 4) {
                this.method_1757(arg0, MoveSpeed.field_100);
                return;
            }
        }
        this.field_2268 = 0;
        this.getSharedVertex8 = 0;
        this.getSharedVertex9 = 0;
        this.method_1757(arg0, MoveSpeed.field_98);
        this.method_1638(arg0.level);
        (this.method_1290() as { method_1823: (arg0: Float32Array<ArrayBufferLike>) => void }).method_1823(arg0.field_1920);
        (this.method_1290() as { method_1827: (arg0: number) => void }).method_1827(this.method_1668(0, 0, true) + field_5530);
    }

    // 831 obf: bootstrap.cr._wlw
    method_1795(this: PathingEntity, arg0: number): void {
        quat4.method_605(field_5531, arg0, field_5536);
        (this.method_1290() as { method_1829: (arg0: Float32Array<ArrayBuffer>) => void }).method_1829(field_5536);
    }

    // 831 obf: bootstrap.cr._wlx
    method_1796(this: PathingEntity): void {
        const var1 = this.method_1290();
        (var1 as { method_945: (arg0: Float32Array<ArrayBuffer>) => void }).method_945(field_5536);
        this.method_1782(field_5532, true);
        field_5534[0] = field_5532.x;
        field_5534[1] = field_5532.level;
        field_5534[2] = field_5532.field_1989;
        this.method_942(field_5535);
        const var2 = this.field_2268 > 0 && this.getSharedVertex9 === 0;
        (var1 as { method_1829: (arg0: unknown) => void }).method_1829(
            this.field_2286.method_1698(field_5534, field_5535, field_5536, var2)
        );
    }

    // 831 obf: bootstrap.cr._fzj
    method_1672(this: PathingEntity): number {
        return this.method_1797();
    }

    // 831 obf: bootstrap.cr._wly
    method_1797(this: PathingEntity): number {
        let var1 = 0;
        if (this.getSharedVertex5 !== null) {
            var1 = this.getSharedVertex5.method_1672();
        }
        const var2 = this.field_2285.method_1528();
        if (var2 !== null && var2 !== undefined) {
            const var3 = var2.method_1024();
            var1 += (var3 as { getHeight: () => number }).getHeight();
        }
        return var1;
    }

    // 831 obf: bootstrap.cr._vmb
    method_1798(): boolean {
        return true;
    }

    // 831 obf: bootstrap.cr._wlz
    method_1799(this: PathingEntity, arg0: number[], arg1: number, arg2: unknown): void {
        this.method_1801(arg0, arg1, true, arg2);
    }

    // 831 obf: bootstrap.cr._wmb
    method_1800(this: PathingEntity, arg0: number[], arg1: number, arg2: unknown): void {
        this.method_1801(arg0, arg1, false, arg2);
    }

    // 831 obf: bootstrap.cr._wmd
    method_1801(this: PathingEntity, arg0: number[], arg1: number, arg2: boolean, arg3: unknown): undefined {
        if (this.getSharedVertex6 !== null) {
            let var1 = true;
            for (let var2 = 0; var2 < MoveSpeed.field_103; var2++) {
                if (this.getSharedVertex6[var2] !== arg0[var2]) {
                    var1 = false;
                    break;
                }
            }
            if (var1) {
                const var3 = this.field_2285.method_1520();
                if (var3 !== null && var3.method_815()) {
                    const var4 = (var3 as typeof var3 & { method_1502: () => { method_1830: () => number } }).method_1502().method_1830();
                    if (var4 === AnimationConstants.field_957) {
                        (var3 as typeof var3 & { method_154: (arg0: number, arg1: number) => void }).method_154(
                            this.field_2118.field_2119.method_1607(),
                            arg1
                        );
                    }
                    if (var4 === AnimationConstants.field_958) {
                        (var3 as typeof var3 & { method_1365: () => void }).method_1365();
                    }
                }
                return;
            }
        }
        let var5 = true;
        let var6 = this.getSharedVertex6 === null;
        let var7: {
            // 831 obf: bootstrap._drr
            method_1227: () => number;
        } | null = null;
        let var8: {
            // 831 obf: bootstrap._drr
            method_1227: () => number;
        } | null = null;
        for (let var9 = 0; var9 < MoveSpeed.field_103; var9++) {
            if (arg0[var9] !== -1) {
                var5 = false;
            }
            if (var6) {
                continue;
            }
            var7 = (
                this.getSharedVertex6 !== null && this.getSharedVertex6[var9] !== -1
                    ? this.field_2118.field_1946.method_1483(Js5ConfigGroup_.field_1279.field_1267, this.getSharedVertex6[var9])
                    : null
            ) as {
                // 831 obf: bootstrap._drr
                method_1227: () => number;
            } | null;
            var8 = (
                arg0[var9] !== -1 ? this.field_2118.field_1946.method_1483(Js5ConfigGroup_.field_1279.field_1267, arg0[var9]) : null
            ) as {
                // 831 obf: bootstrap._drr
                method_1227: () => number;
            } | null;
            if (var7 === null || var8 === null || var7.method_1227() <= var8.method_1227()) {
                var6 = true;
            }
        }
        if (var5 || var6) {
            this.field_2285.method_1543(arg1);
            if (arg2) {
                this.getSharedVertex8 = this.field_2268;
            }
            (this.field_2285.method_1529 as ((arg0: null) => boolean) & typeof this.field_2285.method_1529)(null);
            if (var5) {
                this.getSharedVertex6 = null;
                this.field_2284 = undefined;
            } else {
                if (this.getSharedVertex6 === null) {
                    this.getSharedVertex6 = new Int32Array(MoveSpeed.field_103);
                }
                for (let var10 = 0; var10 < MoveSpeed.field_103; var10++) {
                    this.getSharedVertex6[var10] = arg0[var10];
                }
                this.field_2284 = arg3;
            }
        }
    }

    // 831 obf: bootstrap.cr._mgc
    method_1542(this: PathingEntity): void {
        if (this.field_2285.method_1542()) {
            this.getSharedVertex6 = null;
        }
        for (let var1 = 0; var1 < this.field_2287.length; var1++) {
            if (this.field_2287[var1] !== undefined && this.field_2287[var1]!.method_1514()) {
                this.field_2287[var1]!.method_420();
                this.field_2287[var1] = undefined;
            }
        }
    }

    // 831 obf: bootstrap.cr._wmf
    method_1802(this: PathingEntity, arg0: number | undefined): void {
        if (this.field_2291 !== this.field_2290) {
            this.method_1803();
        }
        if (arg0 === -1) {
            arg0 = undefined;
        }
        this.field_2291 = arg0;
    }

    // 831 obf: bootstrap.cr._wmh
    method_1803(this: PathingEntity): void {
        if (this.field_2290 !== undefined) {
            (this.field_2118.interfaceManager.method_1807() as { method_1831: (arg0: number) => void }).method_1831(this.field_2290);
            this.field_2289 = null;
            this.field_2290 = undefined;
        }
    }

    // 831 obf: bootstrap.cr._wml
    method_1804(this: PathingEntity): boolean {
        if (this.field_2291 === undefined) {
            return false;
        }
        if (this.field_2290 === this.field_2291) {
            return true;
        }
        this.field_2289 = this.field_2257.method_1815(this.field_2291, true, this.field_2118.interfaceManager.method_1808);
        if (this.field_2289 === null) {
            return false;
        }
        this.field_2290 = this.field_2291;
        this.field_2118.field_2256.method_1814(this.field_2290);
        return true;
    }

    // 831 obf: bootstrap.cr._wmn
    method_1805(this: PathingEntity): unknown {
        return this.field_2289;
    }

    // 831 obf: bootstrap.cr._wmo
    method_1806(this: PathingEntity): number | undefined {
        return this.field_2290;
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(PathingEntity.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}

// 831 obf: bootstrap.cr.i
const method_4657 = (
    arg0: {
        // 831 obf: bootstrap._hgw
        method_1707: (arg0: number, arg1: number, arg2: number) => number;
    },
    arg1: number,
    arg2: number,
    arg3: number,
    arg4: number
) => {
    for (let var1 = arg1 - 1; var1 >= 0; var1--) {
        for (let var2 = arg2; var2 < arg2 + arg4; var2++) {
            for (let var3 = arg3; var3 < arg3 + arg4; var3++) {
                const var4 = arg0.method_1707(var1, var2, var3);
                if ((var4 & LinkMapConstants.field_1608) !== 0) {
                    return var1;
                } else if (var4 === -1) {
                    return null;
                }
            }
        }
    }
    return undefined;
};
