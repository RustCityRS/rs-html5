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
import { class_149 } from '../../../unidentified/class_149';
import { class_65 } from '../../../unidentified/class_65';

// 789 obf: bootstrap.oz
export interface PathingEntity extends Entity {
    // 789 obf: bootstrap.oz._vjt
    field_1704: number;

    // 789 obf: bootstrap.oz._vjv
    method_1711(): unknown;

    // 789 obf: bootstrap.oz._igq
    method_1712(): number;

    // 789 obf: bootstrap.oz._hfk
    method_1713(): undefined;

    // 789 obf: bootstrap.oz._nwa
    method_1559(): null;

    // 789 obf: bootstrap.oz._kas
    method_1558(): null;

    // 789 obf: bootstrap.oz._nwc
    method_1561(): null;

    // 789 obf: bootstrap.oz._kaw
    method_1560(): null;

    // 789 obf: bootstrap.oz._pjs
    method_1563(arg0?: unknown): void;

    // 789 obf: bootstrap.oz._pjt
    method_1566(): void;

    // 789 obf: bootstrap.oz._nwg
    method_1714(arg0?: unknown, arg1?: unknown): undefined;

    // 789 obf: bootstrap.oz._ihc
    getDisplayName(): unknown;

    // 789 obf: bootstrap.oz._ihd
    method_1715(arg0: unknown): void;

    // 789 obf: bootstrap.oz._vjw
    method_1716(): unknown;

    // 789 obf: bootstrap.oz._vjx
    method_1717(arg0: unknown): void;

    // 789 obf: bootstrap.oz._vjy
    method_1718(arg0: string): void;

    // 789 obf: bootstrap.oz._vka
    method_1719(arg0: unknown): void;

    // 789 obf: bootstrap.oz._vkc
    method_1720(arg0: unknown): string | undefined;

    // 789 obf: bootstrap.oz._vkd
    method_1721(): unknown;

    // 789 obf: bootstrap.oz._vke
    method_1722(): number;

    // 789 obf: bootstrap.oz._vkg
    method_1723(arg0: number): void;

    // 789 obf: bootstrap.oz._tmx
    method_1724(): number;

    // 789 obf: bootstrap.oz._vki
    method_1725(arg0?: unknown): void;

    // 789 obf: bootstrap.oz._vkj
    method_1726(arg0: number): void;

    // 789 obf: bootstrap.oz._ulh
    method_1727(): boolean;

    // 789 obf: bootstrap.oz._ulf
    method_1728(): boolean;

    // 789 obf: bootstrap.oz._vkl
    method_1729(arg0: Packet, arg1: number): undefined;

    // 789 obf: bootstrap.oz._vkn
    method_1730(arg0: number): { field_119: CoordFine; field_1705: number };

    // 789 obf: bootstrap.oz._vko
    method_1731(arg0: CoordFine, arg1?: number): void;

    // 789 obf: bootstrap.oz._vkp
    method_1732(): void;

    // 789 obf: bootstrap.oz._cbd
    method_1630(arg0: number): void;

    // 789 obf: bootstrap.oz._vkq
    method_1733(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number): void;

    // 789 obf: bootstrap.oz._io
    method_1513(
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

    // 789 obf: bootstrap.oz._vkt
    method_1734(): HitmarksAndHeadbars;

    // 789 obf: bootstrap.oz._vkv
    method_1735(): AnimatedModel;

    // 789 obf: bootstrap.oz._vkx
    method_1736(): unknown;

    // 789 obf: bootstrap.oz._vky
    method_1737(arg0: EntityChatLine | undefined): void;

    // 789 obf: bootstrap.oz._vkz
    method_1738(): number;

    // 789 obf: bootstrap.oz._vla
    method_1739(arg0: number): void;

    // 789 obf: bootstrap.oz._nwu
    method_1740(): number;

    // 789 obf: bootstrap.oz._vlc
    method_1741(): boolean;

    // 789 obf: bootstrap.oz._vle
    method_1742(arg0: boolean): void;

    // 789 obf: bootstrap.oz._nva
    method_1743(): null;

    // 789 obf: bootstrap.oz._vlg
    method_1744(arg0: number): void;

    // 789 obf: bootstrap.oz._nvk
    method_1745(): number;

    // 789 obf: bootstrap.oz._vli
    method_1746(): unknown;

    // 789 obf: bootstrap.oz._cbf
    method_1632(arg0: unknown): void;

    // 789 obf: bootstrap.oz._cbh
    method_1633(arg0: unknown): void;

    // 789 obf: bootstrap.oz._cbj
    method_1634(arg0: unknown, arg1: unknown): void;

    // 789 obf: bootstrap.oz._cbm
    method_1636(arg0: unknown): void;

    // 789 obf: bootstrap.oz._cbl
    method_1635(arg0: number | undefined): void;

    // 789 obf: bootstrap.oz._ccg
    method_1624(): unknown;

    // 789 obf: bootstrap.oz._vlk
    method_1747(arg0: number):
        | {
              method_1537: (arg0: unknown, arg1: number) => void;
              method_1237: () => unknown;
              method_135: () => void;
              method_1543: (arg0: number) => unknown;
              method_1544: () => boolean;
          }
        | undefined;

    // 789 obf: bootstrap.oz._vll
    method_1748(
        arg0: {
            // 789 obf: bootstrap._ic
            method_1537: (arg0: unknown, arg1: number) => void;

            // 789 obf: bootstrap._ia
            method_1237: () => unknown;

            // 789 obf: bootstrap._jc
            method_135: () => void;

            // 789 obf: bootstrap._ji
            method_1543: (arg0: number) => unknown;

            // 789 obf: bootstrap._jh
            method_1544: () => boolean;
        },
        arg1: number
    ): void;

    // 789 obf: bootstrap.oz._vln
    method_1749(): void;

    // 789 obf: bootstrap.oz._vlo
    method_1750(arg0: unknown): void;

    // 789 obf: bootstrap.oz._vlq
    method_1751(): void;

    // 789 obf: bootstrap.oz._ic
    method_1537(): boolean;

    // 789 obf: bootstrap.oz._jc
    method_135(): void;

    // 789 obf: bootstrap.oz._vls
    method_1752(): void;

    // 789 obf: bootstrap.oz._vlu
    method_1753(arg0: number): boolean;

    // 789 obf: bootstrap.oz._vlv
    method_1754(arg0: unknown, arg1: Float32Array, arg2: unknown, arg3: unknown, arg4: number): undefined;

    // 789 obf: bootstrap.oz._ja
    method_1413(): void | undefined;

    // 789 obf: bootstrap.oz._ir
    method_647(arg0: DrawableQueueManager, arg1: unknown, arg2: Float32Array, arg3: unknown, arg4?: number): void;

    // 789 obf: bootstrap.oz._it
    mainDraw(arg0: unknown, arg1: Float32Array, arg2: unknown, arg3?: number): void;

    // 789 obf: bootstrap.oz._vlw
    method_1755(arg0: number): void;

    // 789 obf: bootstrap.oz._vly
    method_1756(arg0: CoordGrid, arg1: boolean): void;

    // 789 obf: bootstrap.oz._vlz
    method_1757(arg0: CoordGrid): void;

    // 789 obf: bootstrap.oz._fad
    method_1758(arg0: CoordFine): void;

    // 789 obf: bootstrap.oz._vmb
    method_1759(arg0: CoordFine): void;

    // 789 obf: bootstrap.oz._vmc
    method_1760(): number;

    // 789 obf: bootstrap.oz._vmd
    method_1761(arg0: number[]): void;

    // 789 obf: bootstrap.oz._vmf
    method_1610(): boolean;

    // 789 obf: bootstrap.oz._vmg
    method_1762(): undefined;

    // 789 obf: bootstrap.oz._vmi
    method_1763(arg0: number, arg1: number, arg2: number, arg3: number): void;

    // 789 obf: bootstrap.oz._vmj
    method_1764(arg0: number[], arg1: number, arg2: number, arg3: number, arg4: boolean): void;

    // 789 obf: bootstrap.oz._vml
    method_1765(arg0: number, arg1: number | undefined): undefined;

    // 789 obf: bootstrap.oz._vmm
    method_1766(arg0: number): undefined;

    // 789 obf: bootstrap.oz._vmo
    method_1767(): undefined;

    // 789 obf: bootstrap.oz._vmp
    method_1768(arg0: CoordFine, arg1: boolean): undefined;

    // 789 obf: bootstrap.oz._vmr
    method_1769(arg0: number): void;

    // 789 obf: bootstrap.oz._vmt
    method_1770(): void;

    // 789 obf: bootstrap.oz._fvl
    method_1429(): number;

    // 789 obf: bootstrap.oz._vmu
    method_1771(): number;

    // 789 obf: bootstrap.oz._umi
    method_1772(): boolean;

    // 789 obf: bootstrap.oz._vmw
    method_1773(arg0: number[], arg1: unknown, arg2: unknown): void;

    // 789 obf: bootstrap.oz._vmx
    method_1774(arg0: number[], arg1: unknown, arg2: unknown): void;

    // 789 obf: bootstrap.oz._vmz
    method_1775(arg0: number[], arg1: unknown, arg2: boolean, arg3: unknown): undefined;

    // 789 obf: bootstrap.oz._luj
    method_1676(): void;

    // 789 obf: bootstrap.oz._vna
    method_1776(arg0: number | undefined): void;

    // 789 obf: bootstrap.oz._vne
    method_1777(): void;

    // 789 obf: bootstrap.oz._vnh
    method_1778(): boolean;

    // 789 obf: bootstrap.oz._vni
    method_1779(): unknown;

    // 789 obf: bootstrap.oz._vnj
    method_1780(): number | undefined;
    // 789 obf: bootstrap.oz._hk
    field_1481: {
        interfaceManager: { method_1781: () => unknown; method_1782: unknown };
        field_1523: {
            method_1493(arg0: typeof Js5ConfigGroup_.field_490.field_480, arg1: number): ObjType | null;
            method_1493(arg0: number, arg1: number): unknown;
        };
        field_1585: unknown;
        field_1482: { method_1492: () => number; getGraphicsDefaults: () => { method_1783: () => unknown } };
        method_1784: () => { method_1629: () => unknown };
        field_259: unknown;
        sceneManager: { method_1785: () => { method_1786: () => { method_437: unknown } } };
        field_1706: { method_1787: (arg0: unknown) => void };
        field_1707: { method_1788: (arg0: number | undefined) => void };
    };
    // 789 obf: bootstrap.oz._vhw
    field_1708: { method_1789: (arg0: number | undefined, arg1: boolean, arg2: unknown) => unknown };
    // 789 obf: bootstrap.oz.slotID
    slotID: number;
    // 789 obf: bootstrap.oz._bdm
    field_1709: unknown;
    // 789 obf: bootstrap.oz._vhx
    field_1710: unknown;
    // 789 obf: bootstrap.oz._vhy
    field_1711: string | undefined;
    // 789 obf: bootstrap.oz._vhz
    field_1712: unknown;
    // 789 obf: bootstrap.oz._vic
    field_1713: unknown;
    // 789 obf: bootstrap.oz._kkh
    field_1636: number;
    // 789 obf: bootstrap.oz._bna
    tileUnit: number;
    // 789 obf: bootstrap.oz._vie
    field_1714: number;
    // 789 obf: bootstrap.oz._vig
    field_1715: number;
    // 789 obf: bootstrap.oz._vii
    field_1716: Float32Array;
    // 789 obf: bootstrap.oz._vij
    field_1717: ArrayQueue;
    // 789 obf: bootstrap.oz._vik
    field_1718: number;
    // 789 obf: bootstrap.oz._fer
    field_1719: number;
    // 789 obf: bootstrap.oz._vim
    field_1720: { field_119: CoordFine; field_1705: number }[];
    // 789 obf: bootstrap.oz._tkw
    field_1721: number;
    // 789 obf: bootstrap.oz._vio
    field_1722: number[];
    // 789 obf: bootstrap.oz._vip
    field_1723: number;
    // 789 obf: bootstrap.oz._vir
    field_1724: number[];
    // 789 obf: bootstrap.oz._vis
    field_1725: number;
    // 789 obf: bootstrap.oz._vit
    field_1726: number;
    // 789 obf: bootstrap.oz._bqq
    field_1070: Float32Array;
    // 789 obf: bootstrap.oz._fqe
    field_1727: Float32Array | number[] | undefined;
    // 789 obf: bootstrap.oz._fqf
    field_1728: Float32Array;
    // 789 obf: bootstrap.oz._viv
    field_1729: boolean;
    // 789 obf: bootstrap.oz._viw
    field_1730: Float32Array;
    // 789 obf: bootstrap.oz._vix
    field_1731: HitmarksAndHeadbars;
    // 789 obf: bootstrap.oz._viz
    field_1732: { method_1442: () => unknown } | undefined;
    // 789 obf: bootstrap.oz._vjb
    getSharedVertex0: number;
    // 789 obf: bootstrap.oz._vjd
    field_1733: boolean;
    // 789 obf: bootstrap.oz._vje
    getSharedVertex3: boolean;
    // 789 obf: bootstrap.oz._fqr
    lightSources: PointLightList;
    // 789 obf: bootstrap.oz._vjf
    field_1734: number;
    // 789 obf: bootstrap.oz._vjg
    getSharedVertex5: {
        method_1686: () => number;
        method_1687: () => number;
        method_1688: () => number;
        method_1689: () => number;
        method_1690: () => number;
        method_1691: () => number;
        method_1692: () => number;
        method_1693: unknown;
        method_1694: unknown;
        method_1695: unknown;
        method_1696: unknown;
        method_1697: () => number;
        method_1698: unknown;
        method_1699: unknown;
        method_1700: unknown;
        method_1701: () => number;
        method_1702: unknown;
        method_1703: unknown;
        method_1704: unknown;
        method_1705: unknown;
        method_1706: unknown;
        method_1707: unknown;
        method_1708: unknown;
        method_1709: unknown;
        method_1710: unknown;
        method_1429: () => number;
    } | null;
    // 789 obf: bootstrap.oz._vji
    getSharedVertex6: Int32Array | null;
    // 789 obf: bootstrap.oz._vjj
    field_1735: unknown;
    // 789 obf: bootstrap.oz._vjk
    getSharedVertex8: number;
    // 789 obf: bootstrap.oz._vjm
    field_1736: number;
    // 789 obf: bootstrap.oz._fql
    field_1737: AnimatedModel;
    // 789 obf: bootstrap.oz._fqn
    field_890: unknown;
    // 789 obf: bootstrap.oz._pzz
    field_1738: FacingController;
    // 789 obf: bootstrap.oz._vjo
    field_1739: (
        | {
              method_1537: (arg0: unknown, arg1: number) => void;
              method_1237: () => unknown;
              method_135: () => void;
              method_1543: (arg0: number) => unknown;
              method_1544: () => boolean;
          }
        | undefined
    )[];
    // 789 obf: bootstrap.oz._vjq
    field_1740: boolean;
    // 789 obf: bootstrap.oz._vjs
    field_1741: unknown;
    // 789 obf: bootstrap.oz._vng
    field_1742: number | undefined;
    // 789 obf: bootstrap.oz._vnc
    field_1743: number | undefined;
    // 789 obf: bootstrap.oz._fqj
    field_1744: boolean;
}

// 789 obf: bootstrap.oz

// Candidate method: _ic = build
// Candidate method: _ir = gatherDrawCommands
// Candidate method: _jc = destroy

// 789 obf: bootstrap.oz.i
const field_5285 = -1;
// 789 obf: bootstrap.oz.a
const field_5286 = new Float32Array([0, 1, 0]);
// 789 obf: bootstrap.oz.b
const field_5287 = new CoordGrid();
// 789 obf: bootstrap.oz.f
const field_5288 = CoordFine();
// 789 obf: bootstrap.oz.d
const field_5289 = vec3.create();
// 789 obf: bootstrap.oz.e
const field_5290 = vec3.create();
// 789 obf: bootstrap.oz.c
const field_5291 = quat4.create();

// 789 obf: bootstrap.oz.<init>
// 789 obf: bootstrap.oz
export const PathingEntity = function PathingEntityInitializer(
    this: PathingEntity,
    arg0: {
        // 789 obf: bootstrap.node
        node: unknown;
        // 789 obf: bootstrap.parent
        parent: unknown;
        // 789 obf: bootstrap._ctl
        world: unknown;
        // 789 obf: bootstrap._frx
        field_235: number;
        // 789 obf: bootstrap.level
        level: number;
        // 789 obf: bootstrap._hk
        field_1481: unknown;
        // 789 obf: bootstrap.slotID
        slotID: number;
    }
): void {
    this.field_1481;
    this.field_1708;
    this.slotID = -1;
    if (arg0.node !== undefined && arg0.parent !== undefined && arg0.world !== undefined && arg0.field_235 !== undefined && arg0.level !== undefined && arg0.field_1481 !== undefined && arg0.slotID !== undefined) {
        BrowserRuntime.method_36(this, Entity, arg0.node, arg0.parent, arg0.world, arg0.field_235, arg0.level);
        this.field_1481 = arg0.field_1481 as {
            interfaceManager: { method_1781: () => unknown; method_1782: unknown };
            field_1523: {
                method_1493(arg0: typeof Js5ConfigGroup_.field_490.field_480, arg1: number): ObjType | null;
                method_1493(arg0: number, arg1: number): unknown;
            };
            field_1585: unknown;
            field_1482: { method_1492: () => number; getGraphicsDefaults: () => { method_1783: () => unknown } };
            method_1784: () => { method_1629: () => unknown };
            field_259: unknown;
            sceneManager: { method_1785: () => { method_1786: () => { method_437: unknown } } };
            field_1706: { method_1787: (arg0: unknown) => void };
            field_1707: { method_1788: (arg0: number | undefined) => void };
        };
        this.field_1708 = this.field_1481.interfaceManager.method_1781() as {
            method_1789: (arg0: number | undefined, arg1: boolean, arg2: unknown) => unknown;
        };
        this.slotID = arg0.slotID;
    } else {
        throw new Error('1293 ');
    }
    this.field_1709 = undefined;
    this.field_1710 = undefined;
    this.field_1711 = undefined;
    this.field_1712 = undefined;
    this.field_1713 = (class_65 as ((arg0: { entity: PathingEntity }) => class_65) & typeof class_65)({
        entity: this
    });
    this.field_1636 = 0;
    this.tileUnit = 1;
    this.field_1714 = 0;
    this.field_1715 = 0;
    this.field_1716 = new Float32Array(4);
    this.field_1717 = new ArrayQueue(false);
    this.field_1718 = 10;
    this.field_1719 = 0;
    this.field_1720 = new Array<{ field_119: CoordFine; field_1705: number }>();
    this.field_1721;
    this.field_1722 = [0, 0, 0];
    this.field_1723 = -1;
    this.field_1724 = [0, 0, 0];
    this.field_1725 = -1;
    this.field_1726 = 0;
    this.field_1070 = mat3_.create();
    this.field_1727 = undefined;
    this.field_1728 = mat4.create();
    this.field_1729 = false;
    this.field_1730 = mat4.create();
    this.field_1731 = new (HitmarksAndHeadbars as (new (arg0: unknown) => HitmarksAndHeadbars) & typeof HitmarksAndHeadbars)(
        this.field_1481
    );
    this.field_1732 = undefined;
    this.getSharedVertex0 = field_5285;
    this.field_1733 = false;
    this.getSharedVertex3 = true;
    this.lightSources = new PointLightList(undefined, PointLightConstants.field_631);
    this.field_1734 = -1;
    this.getSharedVertex5 = null;
    this.getSharedVertex6 = null;
    this.field_1735 = undefined;
    this.getSharedVertex8 = 0;
    this.field_1736 = 0;
    this.field_1737 = new (
        AnimatedModel as (new (
            arg0: { method_1493: (arg0: number, arg1: number) => unknown },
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
    )(this.field_1481.field_1523, this.field_1481.field_1585, undefined, undefined, this.method_1513, this, undefined);
    this.field_890 = null;
    this.field_1738 = (FacingController as ((arg0: unknown) => FacingController) & typeof FacingController)(this.field_1481);
    this.field_1739 = new Array<
        | {
              method_1537: (arg0: unknown, arg1: number) => void;
              method_1237: () => unknown;
              method_135: () => void;
              method_1543: (arg0: number) => unknown;
              method_1544: () => boolean;
          }
        | undefined
    >(class_149.field_1682);
    this.method_1630(SequenceConstants.field_1542 * SequenceConstants.field_1543);
    this.method_1408(new Capsule({ empty: true }));
    this.method_1731(CoordFine(0, 0, 0, 0));
    this.field_1740 = true;
    this.field_1741 = null;
    this.field_1742;
    this.field_1743;
    this.field_1744 = false;
} as {
    // 789 obf: bootstrap.oz.<init>
    new (arg0: {
        // 789 obf: bootstrap.node
        node: unknown;
        // 789 obf: bootstrap.parent
        parent: unknown;
        // 789 obf: bootstrap._ctl
        world: unknown;
        // 789 obf: bootstrap._frx
        field_235: number;
        // 789 obf: bootstrap.level
        level: number;
        // 789 obf: bootstrap._hk
        field_1481: unknown;
        // 789 obf: bootstrap.slotID
        slotID: number;
    }): PathingEntity;

    // 789 obf: bootstrap.oz.<init>
    (
        this: PathingEntity,
        arg0: {
            // 789 obf: bootstrap.node
            node: unknown;
            // 789 obf: bootstrap.parent
            parent: unknown;
            // 789 obf: bootstrap._ctl
            world: unknown;
            // 789 obf: bootstrap._frx
            field_235: number;
            // 789 obf: bootstrap.level
            level: number;
            // 789 obf: bootstrap._hk
            field_1481: unknown;
            // 789 obf: bootstrap.slotID
            slotID: number;
        }
    ): void;
    // 789 obf: bootstrap.oz.prototype
    prototype: Pick<
        PathingEntity,
        | 'field_1704'
        | 'method_1711'
        | 'method_1712'
        | 'method_1713'
        | 'method_1559'
        | 'method_1558'
        | 'method_1561'
        | 'method_1560'
        | 'method_1563'
        | 'method_1566'
        | 'method_1714'
        | 'getDisplayName'
        | 'method_1715'
        | 'method_1716'
        | 'method_1717'
        | 'method_1718'
        | 'method_1719'
        | 'method_1720'
        | 'method_1721'
        | 'method_1722'
        | 'method_1723'
        | 'method_1724'
        | 'method_1725'
        | 'method_1726'
        | 'method_1727'
        | 'method_1728'
        | 'method_1729'
        | 'method_1730'
        | 'method_1731'
        | 'method_1732'
        | 'method_1630'
        | 'method_1733'
        | 'method_1513'
        | 'method_1734'
        | 'method_1735'
        | 'method_1736'
        | 'method_1737'
        | 'method_1738'
        | 'method_1739'
        | 'method_1740'
        | 'method_1741'
        | 'method_1742'
        | 'method_1743'
        | 'method_1744'
        | 'method_1745'
        | 'method_1746'
        | 'method_1632'
        | 'method_1633'
        | 'method_1634'
        | 'method_1636'
        | 'method_1635'
        | 'method_1624'
        | 'method_1747'
        | 'method_1748'
        | 'method_1749'
        | 'method_1750'
        | 'method_1751'
        | 'method_1537'
        | 'method_135'
        | 'method_1752'
        | 'method_1753'
        | 'method_1754'
        | 'method_1413'
        | 'method_647'
        | 'mainDraw'
        | 'method_1755'
        | 'method_1756'
        | 'method_1757'
        | 'method_1758'
        | 'method_1759'
        | 'method_1760'
        | 'method_1761'
        | 'method_1610'
        | 'method_1762'
        | 'method_1763'
        | 'method_1764'
        | 'method_1765'
        | 'method_1766'
        | 'method_1767'
        | 'method_1768'
        | 'method_1769'
        | 'method_1770'
        | 'method_1429'
        | 'method_1771'
        | 'method_1772'
        | 'method_1773'
        | 'method_1774'
        | 'method_1775'
        | 'method_1676'
        | 'method_1776'
        | 'method_1777'
        | 'method_1778'
        | 'method_1779'
        | 'method_1780'
    >;
};
BrowserRuntime.method_35(Entity, PathingEntity);

// 789 obf: bootstrap.oz._vjt
if (!Reflect.set(PathingEntity.prototype, 'field_1704', field_5285)) {
    throw new TypeError('Cannot write property field_1704');
}
// 789 obf: bootstrap.oz
class PathingEntityMethods {
    // 789 obf: bootstrap.oz._vjv
    method_1711(this: PathingEntity): unknown {
        return this.field_1481;
    }

    // 789 obf: bootstrap.oz._igq
    method_1712(this: PathingEntity): number {
        return this.slotID;
    }

    // 789 obf: bootstrap.oz._hfk
    method_1713(): undefined {
        return undefined;
    }

    // 789 obf: bootstrap.oz._nwa
    method_1559(): null {
        return null;
    }

    // 789 obf: bootstrap.oz._kas
    method_1558(): null {
        return null;
    }

    // 789 obf: bootstrap.oz._nwc
    method_1561(): null {
        return null;
    }

    // 789 obf: bootstrap.oz._kaw
    method_1560(): null {
        return null;
    }

    // 789 obf: bootstrap.oz._pjs
    method_1563(arg0?: unknown): void {}

    // 789 obf: bootstrap.oz._pjt
    method_1566(): void {}

    // 789 obf: bootstrap.oz._nwg
    method_1714(arg0?: unknown, arg1?: unknown): undefined {
        return undefined;
    }

    // 789 obf: bootstrap.oz._ihc
    getDisplayName(this: PathingEntity): unknown {
        return this.field_1709;
    }

    // 789 obf: bootstrap.oz._ihd
    method_1715(this: PathingEntity, arg0: string): void {
        this.field_1709 = arg0;
    }

    // 789 obf: bootstrap.oz._vjw
    method_1716(this: PathingEntity): unknown {
        return this.field_1710;
    }

    // 789 obf: bootstrap.oz._vjx
    method_1717(this: PathingEntity, arg0: unknown): void {
        this.field_1710 = arg0;
    }

    // 789 obf: bootstrap.oz._vjy
    method_1718(this: PathingEntity, arg0: string): void {
        this.field_1711 = arg0;
    }

    // 789 obf: bootstrap.oz._vka
    method_1719(this: PathingEntity, arg0: unknown): void {
        this.field_1712 = arg0;
    }

    // 789 obf: bootstrap.oz._vkc
    method_1720(this: PathingEntity, arg0: boolean): string | undefined {
        let var1 = '';
        if (this.field_1711 !== undefined) {
            var1 = this.field_1711;
        }
        if (arg0) {
            var1 += this.field_1709;
        } else {
            var1 += this.field_1710;
        }
        if (this.field_1712 !== undefined) {
            var1 += this.field_1712;
        }
        return var1;
    }

    // 789 obf: bootstrap.oz._vkd
    method_1721(this: PathingEntity): unknown {
        return this.field_1713;
    }

    // 789 obf: bootstrap.oz._vke
    method_1722(this: PathingEntity): number {
        return this.field_1636;
    }

    // 789 obf: bootstrap.oz._vkg
    method_1723(this: PathingEntity, arg0: number): void {
        this.field_1636 = arg0;
    }

    // 789 obf: bootstrap.oz._tmx
    method_1724(this: PathingEntity): number {
        return this.tileUnit;
    }

    // 789 obf: bootstrap.oz._vki
    method_1725(this: PathingEntity, arg0?: unknown): void {
        this.field_1716[3] = 1;
    }

    // 789 obf: bootstrap.oz._vkj
    method_1726(this: PathingEntity, arg0: number): void {
        this.field_1716[3] = -1;
        this.field_1714 = Date.now();
        this.field_1715 = arg0;
    }

    // 789 obf: bootstrap.oz._ulh
    method_1727(): boolean {
        return false;
    }

    // 789 obf: bootstrap.oz._ulf
    method_1728(): boolean {
        return false;
    }

    // 789 obf: bootstrap.oz._vkl
    method_1729(this: PathingEntity, arg0: Packet, arg1: number): undefined {
        if (arg1 === 0) {
            return;
        }
        const var1 = arg0.getPos();
        let var2 = undefined;
        let var3 = 0;
        if (this.field_1717.method_527() === 0) {
            var2 = this.method_1714(arg0, undefined);
            var3 = arg0.getPos() - var1;
        }
        if (var2 !== undefined || this.field_1717.method_527() !== 0) {
            const var4 = new Packet(undefined, arg0.getData().slice(var1, var1 + arg1)) as Packet & {
                state: undefined;
            };
            var4.state = var2;
            var4.setPos(var3);
            this.field_1717.method_1388(var4);
            arg0.setPos(var1 + arg1);
        }
    }

    // 789 obf: bootstrap.oz._vkn
    method_1730(this: PathingEntity, arg0: number): { field_119: CoordFine; field_1705: number } {
        return this.field_1720[arg0];
    }

    // 789 obf: bootstrap.oz._vko
    method_1731(this: PathingEntity, arg0: CoordFine, arg1?: number): void {
        if (this.field_1719 < this.field_1718) {
            this.field_1719++;
        } else {
            for (let var1 = 0; var1 < this.field_1719 - 1; var1++) {
                this.field_1720[var1] = this.field_1720[var1 + 1];
            }
        }
        (this.field_1720[this.field_1719 - 1] as
            { field_119: CoordFine; field_1705: number } | { field_119: CoordFine; field_1705: number | undefined }) = {
            field_119: CoordFine(arg0),
            field_1705: arg1
        };
        this.method_1676();
    }

    // 789 obf: bootstrap.oz._vkp
    method_1732(this: PathingEntity): void {
        this.field_1720.splice(0, 1);
        this.field_1719--;
        if (this.getSharedVertex8 > 0) {
            this.getSharedVertex8--;
        }
    }

    // 789 obf: bootstrap.oz._cbd
    method_1630(this: PathingEntity, arg0: number): void {
        this.field_1721 = arg0;
        this.field_1738.method_1630(arg0);
    }

    // 789 obf: bootstrap.oz._vkq
    method_1733(
        this: PathingEntity,
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: number
    ): void {
        const var1 = this.field_1481.field_1482.method_1492();
        this.field_1722[0] = arg0 * MapConstants.field_101;
        this.field_1722[2] = arg1 * MapConstants.field_101;
        this.field_1724[0] = arg2 * MapConstants.field_101;
        this.field_1724[2] = arg3 * MapConstants.field_101;
        this.field_1723 = arg4 + var1;
        this.field_1725 = arg5 + var1;
        this.field_1726 = arg6;
        let var2: Float32Array;
        if (this.field_1719 === 0) {
            this.method_573(field_5289);
            var2 = field_5289;
        } else {
            var2 = this.field_1720[this.field_1720.length - 1].field_119.field_117;
            this.field_1720.splice(0, this.field_1720.length - 1);
            this.field_1719 = 1;
        }
        this.field_1722[0] += var2[0];
        this.field_1722[2] += var2[2];
        this.field_1724[0] += var2[0];
        this.field_1724[2] += var2[2];
        this.getSharedVertex8 = 0;
    }

    // 789 obf: bootstrap.oz._io
    method_1513(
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
            if (this.field_1481 === undefined) {
                return;
            }
            const var1 = this.field_1481.method_1784();
            if (var1.method_1629() !== this) {
                return;
            }
        }
        const var2 = (
            SoundSystem.method_1384 as ((
                arg0: number,
                arg1_2: number,
                arg2: typeof arg1,
                arg3: number,
                arg4: number,
                arg5: PathingEntity,
                arg6: number,
                arg7: { field_1342: number; maxDistance: number },
                arg8: number[],
                arg9: number,
                arg10: number
            ) => { method_1206: () => number } | undefined) &
                typeof SoundSystem.method_1384
        )(
            SoundType.field_1368,
            arg0,
            arg1,
            arg3 != -1 ? (arg2 * arg3) / 100 : arg2,
            SubBussType.field_1333,
            this,
            arg4 > 0 ? SoundShape.field_1162 : SoundShape.field_1166,
            {
                field_1342: 0,
                maxDistance: arg4
            },
            (this.method_1266() as { method_1435: () => number[] }).method_1435(),
            this.method_1393(),
            arg8
        );
        if (var2 !== undefined) {
            (var2 as typeof var2 & { start: () => void }).start();
            (this.method_1434 as ((arg0: unknown) => void) & typeof this.method_1434)(var2);
        }
    }

    // 789 obf: bootstrap.oz._vkt
    method_1734(this: PathingEntity): HitmarksAndHeadbars {
        return this.field_1731;
    }

    // 789 obf: bootstrap.oz._vkv
    method_1735(this: PathingEntity): AnimatedModel {
        return this.field_1737;
    }

    // 789 obf: bootstrap.oz._vkx
    method_1736(this: PathingEntity): unknown {
        if ((this as PathingEntity & { method_1790: unknown }).method_1790 === undefined || !(this as PathingEntity & { method_1790: () => unknown }).method_1790()) {
            return this.field_1732;
        }
    }

    // 789 obf: bootstrap.oz._vky
    method_1737(this: PathingEntity, arg0: { method_1442: () => unknown } | undefined): void {
        this.field_1732 = arg0;
    }

    // 789 obf: bootstrap.oz._vkz
    method_1738(this: PathingEntity): number {
        return this.getSharedVertex0;
    }

    // 789 obf: bootstrap.oz._vla
    method_1739(this: PathingEntity, arg0: number): void {
        this.getSharedVertex0 = arg0;
    }

    // 789 obf: bootstrap.oz._nwu
    method_1740(): number {
        return field_5285;
    }

    // 789 obf: bootstrap.oz._vlc
    method_1741(this: PathingEntity): boolean {
        return this.field_1733;
    }

    // 789 obf: bootstrap.oz._vle
    method_1742(this: PathingEntity, arg0: boolean): void {
        this.field_1733 = arg0;
    }

    // 789 obf: bootstrap.oz._nva
    method_1743(): null {
        return null;
    }

    // 789 obf: bootstrap.oz._vlg
    method_1744(this: PathingEntity, arg0: number): void {
        this.field_1734 = arg0;
        this.getSharedVertex5 = null;
    }

    // 789 obf: bootstrap.oz._nvk
    method_1745(this: PathingEntity): number {
        return this.field_1734;
    }

    // 789 obf: bootstrap.oz._vli
    method_1746(this: PathingEntity): unknown {
        return this.getSharedVertex5;
    }

    // 789 obf: bootstrap.oz._cbf
    method_1632(this: PathingEntity, arg0: number | undefined): void {
        this.field_1738.method_1632(arg0);
    }

    // 789 obf: bootstrap.oz._cbh
    method_1633(this: PathingEntity, arg0: unknown): void {
        this.field_1738.method_1633(arg0);
    }

    // 789 obf: bootstrap.oz._cbj
    method_1634(this: PathingEntity, arg0: number, arg1: number): void {
        this.field_1738.method_1634(arg0, arg1);
    }

    // 789 obf: bootstrap.oz._cbm
    method_1636(this: PathingEntity, arg0: number): void {
        this.field_1738.method_1636(arg0);
    }

    // 789 obf: bootstrap.oz._cbl
    method_1635(this: PathingEntity, arg0: number | undefined): void {
        this.field_1738.method_1635(arg0);
    }

    // 789 obf: bootstrap.oz._ccg
    method_1624(this: PathingEntity): number {
        return this.field_1738.method_1624();
    }

    // 789 obf: bootstrap.oz._vlk
    method_1747(
        this: PathingEntity,
        arg0: number
    ):
        | {
              method_1537: (arg0: unknown, arg1: number) => void;
              method_1237: () => unknown;
              method_135: () => void;
              method_1543: (arg0: number) => unknown;
              method_1544: () => boolean;
          }
        | undefined {
        return this.field_1739[arg0];
    }

    // 789 obf: bootstrap.oz._vll
    method_1748(
        this: PathingEntity,
        arg0: {
            // 789 obf: bootstrap._ic
            method_1537: (arg0: unknown, arg1: number) => void;

            // 789 obf: bootstrap._ia
            method_1237: () => unknown;

            // 789 obf: bootstrap._jc
            method_135: () => void;

            // 789 obf: bootstrap._ji
            method_1543: (arg0: number) => unknown;

            // 789 obf: bootstrap._jh
            method_1544: () => boolean;
        },
        arg1: number
    ): void {
        if (arg1 < 0 || arg1 >= class_149.field_1682) {
            throw new Error('1294 ' + arg1);
        }
        this.field_1739[arg1] = arg0;
    }

    // 789 obf: bootstrap.oz._vln
    method_1749(this: PathingEntity): void {
        this.getSharedVertex5 = null;
        this.field_1735 = undefined;
        this.field_1737.method_1665();
    }

    // 789 obf: bootstrap.oz._vlo
    method_1750(this: PathingEntity, arg0: number): void {
        for (let var1 = 0; var1 < this.field_1739.length; var1++) {
            if (this.field_1739[var1] !== undefined) {
                this.field_1739[var1]!.method_1537(arg0, this.getSharedVertex8);
                if (this.field_1739[var1]!.method_1237()) {
                    this.field_1739[var1]!.method_135();
                    this.field_1739[var1] = undefined;
                }
            }
        }
    }

    // 789 obf: bootstrap.oz._vlq
    method_1751(this: PathingEntity): void {
        let var1 = this.field_1717.method_1390();
        while (var1 !== undefined) {
            (var1 as typeof var1 & { state: unknown }).state = this.method_1714(var1, (var1 as typeof var1 & { state: unknown }).state);
            if ((var1 as typeof var1 & { state: unknown }).state === undefined) {
                this.field_1717.method_1389();
                var1 = this.field_1717.method_1390();
            } else {
                break;
            }
        }
    }

    // 789 obf: bootstrap.oz._ic
    method_1537(this: PathingEntity): boolean {
        const var1 = this.field_1481.field_1482.method_1492();
        this.getSharedVertex0 = field_5285;
        if (this.method_1416()) {
            this.getSharedVertex0 = this.method_1740();
        }
        const var2 = this.method_1559();
        const var3 = this.method_1558();
        if (var2 === undefined) {
            return true;
        }
        if (var2 === null) {
            return false;
        }
        const var4 = this.field_1737.method_1653();
        const var5 = var4 !== null && var4.method_856();
        if (var5) {
            this.method_1563(var4);
        }
        const var6 = this.field_1737.method_1654();
        if (this.getSharedVertex5 === null && this.method_1745() !== -1) {
            this.getSharedVertex5 = this.field_1481.field_1523.method_1493(Js5ConfigGroup_.field_502.field_480, this.method_1745()) as {
                method_1686: () => number;
                method_1687: () => number;
                method_1688: () => number;
                method_1689: () => number;
                method_1690: () => number;
                method_1691: () => number;
                method_1692: () => number;
                method_1693: unknown;
                method_1694: unknown;
                method_1695: unknown;
                method_1696: unknown;
                method_1697: () => number;
                method_1698: unknown;
                method_1699: unknown;
                method_1700: unknown;
                method_1701: () => number;
                method_1702: unknown;
                method_1703: unknown;
                method_1704: unknown;
                method_1705: unknown;
                method_1706: unknown;
                method_1707: unknown;
                method_1708: unknown;
                method_1709: unknown;
                method_1710: unknown;
                method_1429: () => number;
            } | null;
            if (this.getSharedVertex5 === null) {
                return false;
            }
            this.method_1752();
        }
        const var7 = (
            this.field_1737.method_1537 as ((arg0: number, arg1: unknown, arg2: unknown, arg3: typeof var3) => boolean) &
                typeof this.field_1737.method_1537
        )(var1, this.field_1481.field_259, var2, var3);
        const var8 = this.field_1737.method_1653() !== null || this.field_1737.method_1655();
        if (!var8) {
            this.method_1566();
        } else {
            this.method_1563(var6);
        }
        this.method_1750(var1);
        if (this.field_1732 !== undefined && Date.now() > (this.field_1732.method_1442() as number)) {
            this.field_1732 = undefined;
        }
        if (!var7) {
            return false;
        }
        return true;
    }

    // 789 obf: bootstrap.oz._jc
    method_135(this: PathingEntity): void {
        this.method_1431();
        (this as PathingEntity & { method_1665: () => void }).method_1665();
        this.field_1737.method_135();
        this.field_890 = null;
        for (let var1 = 0; var1 < this.field_1739.length; var1++) {
            if (this.field_1739[var1] !== undefined) {
                this.field_1739[var1]!.method_135();
                this.field_1739[var1] = undefined;
            }
        }
        (this.method_1266() as { method_1791: () => void }).method_1791();
    }

    // 789 obf: bootstrap.oz._vls
    method_1752(this: PathingEntity): void {
        const var1 = this.field_1737.method_1649();
        if (this.getSharedVertex5 !== null && this.getSharedVertex5.method_1686() !== -1 && (var1 === null || !var1.method_1534())) {
            this.field_1737.method_1663(this.getSharedVertex5.method_1686(), true);
        }
        if (this.getSharedVertex5 !== null && this.getSharedVertex5.method_1686() === -1) {
            this.field_1737.field_1684 = null;
        }
    }

    // 789 obf: bootstrap.oz._vlu
    method_1753(this: PathingEntity, arg0: number): boolean {
        return this.field_1723 > arg0 || this.field_1725 > arg0;
    }

    // 789 obf: bootstrap.oz._vlv
    method_1754(this: PathingEntity, arg0: unknown, arg1: Float32Array, arg2: unknown, arg3: unknown, arg4: number): undefined {
        if (arg0 !== null && (arg0 === undefined || this.method_1415(arg0))) {
            const var1 = this.field_1737.method_1661();
            if (var1 === null || var1 === undefined || ((this as PathingEntity & { method_1792: unknown }).method_1792 !== undefined && (this as PathingEntity & { method_1792: () => boolean }).method_1792() === true)) {
                this.method_1417(false);
                return;
            }
            if ((this.method_1397() as { method_1793: () => unknown }).method_1793()) {
                this.method_1417(false);
                return;
            }
            if (var1.method_1015() === 0) {
                this.method_1417(false);
                return;
            }
            if (this.field_1727 !== undefined) {
                mat4.method_371(arg1, this.field_1727, this.field_1728);
                this.field_1729 = true;
            } else {
                this.field_1729 = false;
            }
            const var2 = this.field_1729 ? this.field_1728 : arg1;
            mat4.method_417(var2, this.field_1070);
            this.field_890 = this.method_1772() ? this.field_1737.method_1670(arg4, this.getSharedVertex8) : null;
            if (this.field_1737.method_1653() === null && !this.field_1737.method_1655() && !this.method_1753(arg4)) {
                this.getSharedVertex6 = null;
                this.field_1735 = undefined;
            }
            this.field_1737.method_1673(var2);
            const var3 = this.method_1407();
            if (var3 !== undefined) {
                const var4 = (this.method_1397() as { method_1794: () => unknown }).method_1794();
                const var5 = (
                    this.method_1266() as {
                        method_1795: () => {
                            method_540: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: {} | null) => unknown;
                        };
                    }
                )
                    .method_1795()
                    .method_540(arg3, arg2, (var4 as { width: unknown }).width, (var4 as { height: unknown }).height, var3);
                (this.method_1410 as ((arg0: typeof var5) => void) & typeof this.method_1410)(var5);
                if (var5) {
                    (this.method_1397() as { method_1796: (arg0: PathingEntity) => void }).method_1796(this);
                }
            }
            if (this.field_1716[3] < 0) {
                this.field_1716[3] = Math.min(0, -(1 - (Date.now() - this.field_1714) / this.field_1715));
            }
            this.method_1413();
            this.method_1417(true);
        } else if (!this.method_1416()) {
            return;
        }

        if (this.getSharedVertex3) {
            this.method_1766(arg4);
        }
        if (this.field_1740) {
            this.method_1767();
        }
        if (arg0 !== undefined) {
            if (this.getSharedVertex0 === field_5285 || this.field_1733) {
                this.method_1419(false);
                return;
            }
            const var6 = EffectManager.method_715();
            const var7 = var6!.method_459(EffectId.field_542);
            if (var7) {
                const var8 = var6!.method_643(EffectId.field_542);
                let var9 = var8.field_747;
                if (this.field_1481 !== undefined) {
                    const var10 = this.field_1481.method_1784();
                    if (var10.method_1629() === this) {
                        var9 = var8.field_745;
                    }
                }
                if (var8.method_606() < var9) {
                    this.method_1419(false);
                    return;
                }
            }
            this.method_1419(true);
        }
    }

    // 789 obf: bootstrap.oz._ja
    method_1413(this: PathingEntity): void | undefined {
        let var1 = 0;
        if (this.field_1737 !== null) {
            if (this.field_1737.method_977()) {
                this.method_1412(DrawableSortFlags.field_1558);
                return;
            }
            if (this.field_1737.method_1657() !== null) {
                var1 |= DrawableSortFlags.field_1557;
            }
        }
        if (this.field_1716[3] < 0) {
            this.method_1412(DrawableSortFlags.field_1558);
            return;
        }
        const var2 = this.field_1737.method_1661();
        if (var2!.method_1020()) {
            var1 |= DrawableSortFlags.field_1557;
        }
        if (var2!.method_1021()) {
            var1 |= DrawableSortFlags.field_1555;
        }
        this.method_1412(var1);
    }

    // 789 obf: bootstrap.oz._ir
    method_647(this: PathingEntity, arg0: DrawableQueueManager, arg1: unknown, arg2: Float32Array, arg3: unknown, arg4?: number): void {
        const var1 = EffectManager.method_715();
        const var2 = var1!.method_643(EffectId.field_540);
        const var3 = var1!.method_459(EffectId.field_542);
        const var4 = this.lightSources.method_626() > 0 && !var3 && var2.isEnabled();
        if (var4) {
            (var2 as { method_631: (arg0: PointLightList) => void }).method_631(this.lightSources);
        }
        let var5: Float32Array | undefined = undefined;
        if (this.field_1716[3] < 0) {
            var5 = this.field_1716;
        }
        (
            this.field_1737.method_1661() as ReturnType<typeof this.field_1737.method_1661> & {
                method_647: (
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
        ).method_647(arg0, arg3, arg1, this.field_1729 ? this.field_1728 : arg2, this.field_1070, this.field_890, false, arg4, var5);
        arg0.setDrawGathering(RenderPassType.field_541, false);
        if (!var3 && (arg4 === undefined || arg4 === AlphaMode.field_196)) {
            (this.field_1737.method_1674 as ((arg0_2: typeof arg0, arg1_2: typeof arg1) => void) & typeof this.field_1737.method_1674)(
                arg0,
                arg1
            );
        }
        arg0.decreaseDrawCount(RenderPassType.field_541);
        if (var4) {
            var2.method_632();
        }
    }

    // 789 obf: bootstrap.oz._it
    mainDraw(this: PathingEntity, arg0: unknown, arg1: Float32Array, arg2: unknown, arg3?: number): void {
        const var1 = EffectManager.method_715();
        const var2 = var1!.method_643(EffectId.field_540);
        const var3 = var1!.method_459(EffectId.field_542);
        const var4 = this.lightSources.method_626() > 0 && !var3 && var2.isEnabled();
        if (var4) {
            (var2 as { method_631: (arg0: PointLightList) => void }).method_631(this.lightSources);
        }
        const var5 = this.field_1737.method_1661();
        let var6: Float32Array | undefined = undefined;
        if ((this as PathingEntity & { fadeIn: number }).fadeIn < 0) {
            var6 = this.field_1716;
        }
        (
            var5 as typeof var5 & {
                method_870: (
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
        ).method_870(arg2, arg0, this.field_1729 ? this.field_1728 : arg1, this.field_1070, this.field_890, false, arg3, var6);
        if (!var3 && !var1!.method_459(EffectId.field_541) && (arg3 === undefined || arg3 === AlphaMode.field_196)) {
            this.field_1737.method_1675(arg0);
        }
        if (var4) {
            var2.method_632();
        }
    }

    // 789 obf: bootstrap.oz._vlw
    method_1755(this: PathingEntity, arg0: number): void {
        const var1 = arg0 - this.tileUnit;
        if (var1 !== 0) {
            const var2 = this.method_1266();
            (var2 as { method_422: (arg0: Float32Array<ArrayBufferLike>) => void }).method_422(field_5289);
            field_5289[0] += (var1 * MapConstants.field_101) / 2;
            field_5289[2] += (var1 * MapConstants.field_101) / 2;
            (var2 as { method_1797: (arg0: Float32Array<ArrayBufferLike>) => void }).method_1797(field_5289);
            this.tileUnit = arg0;
            this.field_1740 = true;
        }
    }

    // 789 obf: bootstrap.oz._vly
    method_1756(this: PathingEntity, arg0: CoordGrid, arg1: boolean): void {
        (this.method_1266() as { method_422: (arg0: Float32Array<ArrayBufferLike>) => void }).method_422(field_5289);
        let var1 = 0;
        if (!arg1) {
            var1 = this.tileUnit / 2;
        }
        arg0.level = this.method_1393();
        arg0.x = Math.floor(field_5289[0] / MapConstants.field_101 - var1);
        arg0.field_118 = Math.floor(field_5289[2] / MapConstants.field_101 - var1);
    }

    // 789 obf: bootstrap.oz._vlz
    method_1757(this: PathingEntity, arg0: CoordGrid): void {
        if (this.field_1719 < 1) {
            this.method_1756(arg0, false);
        } else {
            const var1 = this.tileUnit / 2;
            const var2 = this.method_1730(this.field_1719 - 1);
            arg0.level = var2.field_119.level;
            arg0.x = Math.floor(var2.field_119.field_117[0] / MapConstants.field_101 - var1);
            arg0.field_118 = Math.floor(var2.field_119.field_117[2] / MapConstants.field_101 - var1);
        }
    }

    // 789 obf: bootstrap.oz._fad
    method_1758(this: PathingEntity, arg0: CoordFine): void {
        arg0.level = this.method_1393();
        (this.method_1266() as { method_422: (arg0: unknown) => void }).method_422(arg0.field_117);
    }

    // 789 obf: bootstrap.oz._vmb
    method_1759(this: PathingEntity, arg0: CoordFine): void {
        if (this.field_1719 < 1) {
            this.method_1758(arg0);
        } else {
            const var1 = this.method_1730(this.field_1719 - 1);
            arg0.set(var1.field_119);
        }
    }

    // 789 obf: bootstrap.oz._vmc
    method_1760(this: PathingEntity): number {
        if (this.field_1719 < 1) {
            return MoveSpeed.field_1422;
        } else {
            const var1 = this.method_1730(this.field_1719 - 1);
            return var1.field_1705;
        }
    }

    // 789 obf: bootstrap.oz._vmd
    method_1761(this: PathingEntity, arg0: number[]): void {
        (this.method_1266() as { method_422: (arg0: number[]) => void }).method_422(arg0);
        arg0[1] += 1024;
    }

    // 789 obf: bootstrap.oz._vmf
    method_1610(this: PathingEntity): boolean {
        let var1: number | undefined = undefined;

        const var2 = this.field_1481.sceneManager.method_1785();
        if (var2 === null) {
            return false;
        }
        const var3 = this.method_1266();
        if (!(var3 as { method_1798: () => unknown }).method_1798()) {
            const var4 = var2.method_1786();
            (var4.method_437 as (arg0: unknown) => void)(var3);
            this.method_1392(var4);
            this.method_1398(var2);
            if (this.slotID === (this.field_1481.method_1784() as { method_1629: () => unknown } & { method_1712: () => number }).method_1712() && (this.field_1481.method_1784() as { method_1629: () => unknown } & { method_1799: () => unknown }).method_1799()) {
                this.field_1481.field_1706.method_1787(this.field_1481.field_1482.getGraphicsDefaults().method_1783());
                (this.field_1481.method_1784() as { method_1629: () => unknown } & { method_1800: (arg0: boolean) => void }).method_1800(
                    false
                );
            }
        }
        const var5 = this.field_1481.field_1482.method_1492();
        if (this.method_1753(var5)) {
            if (this.getSharedVertex6 !== null && !this.field_1737.method_1655()) {
                this.field_1737.method_1662(this.getSharedVertex6[0], 0, this.field_1735);
            }
            if (this.field_1737.method_1655()) {
                this.field_1723++;
                this.field_1725++;
                this.field_1736++;
                return false;
            }
        }
        if (this.field_1723 > var5) {
            this.method_1764(this.field_1722, this.field_1723, this.field_1726, var5, false);
            return true;
        }
        if (this.field_1725 > var5) {
            this.method_1764(this.field_1724, this.field_1725, this.field_1726, var5, true);
            return true;
        }
        let var6 = MoveSpeed.field_1422;
        const var7 = field_5289;
        if (this.field_1719 > 0) {
            const var8 = this.field_1737.method_1653();
            if (var8 !== null && !(var8 as typeof var8 & { method_1543: (arg0: number) => unknown }).method_1543(this.getSharedVertex8)) {
                this.field_1736++;
                return false;
            }
            for (let var9 = 0; var9 < this.field_1739.length; var9++) {
                if (this.field_1739[var9] !== undefined && !this.field_1739[var9]!.method_1543(this.getSharedVertex8)) {
                    this.field_1736++;
                    return false;
                }
            }
            const var10 = field_5290;
            (var3 as { method_422: (arg0: Float32Array<ArrayBufferLike>) => void }).method_422(var7);
            const var11 = this.method_1730(0);
            const var12 = var11.field_119.field_117;
            (vec3.method_370 as ((arg0: typeof var12, arg1: typeof var7, arg2: typeof var10) => number[]) & typeof vec3.method_370)(
                var12,
                var7,
                var10
            );
            var6 = var11.field_1705;
            if (var11.field_119.level !== this.method_1393() || Math.abs(var10[0]) > MapConstants.field_101 * 2 || Math.abs(var10[2]) > MapConstants.field_101 * 2) {
                const var13 = this.method_1730(this.field_1719 - 1);
                this.method_1768(var13.field_119, true);
                this.method_1732();
                return true;
            }
            var1 = AngleUtils_.method_1575(var10[0], var10[2]);
            if (var10[0] !== 0 || var10[2] !== 0) {
                this.method_1635(var1);
            }
            let var14 = MapConstants.field_101 / 32;
            const var15 = false;
            let var16 = true;
            if ((this as PathingEntity & { field_1745: unknown }).field_1745 !== undefined && (this as PathingEntity & { field_1745: unknown }).field_1745 !== null) {
                var16 = (this as PathingEntity & { field_1745: { field_1746: boolean } }).field_1745.field_1746;
            }
            if (var16) {
                if (!var15) {
                    if (this.field_1719 > 3) {
                        var14 = MapConstants.field_101 / 16;
                    } else if (this.field_1719 > 2) {
                        var14 = MapConstants.field_101 / 32 + MapConstants.field_101 / 64;
                    }
                }
            } else if (!var15) {
                if (this.field_1719 > 2) {
                    var14 = MapConstants.field_101 / 16;
                } else if (this.field_1719 > 1) {
                    var14 = MapConstants.field_101 / 32 + MapConstants.field_101 / 64;
                }
            }

            if (var6 === MoveSpeed.field_1423) {
                var14 /= 2;
            } else if (var6 === MoveSpeed.field_1425) {
                var14 *= 2;
            }

            if (this.field_1736 > 0) {
                var14 = MapConstants.field_101 / 16;
                this.field_1736--;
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

            (var3 as { method_1797: (arg0: Float32Array<ArrayBufferLike>) => void }).method_1797(var7);
            if (var7[0] === var12[0] && var7[2] === var12[2]) {
                this.method_1732();
            }
            this.getSharedVertex3 = true;
            this.field_1740 = true;
        } else {
            this.field_1736 = 0;
        }
        if (this.getSharedVertex5 !== null) {
            this.method_1765(var6, var1);
        }
        if (this.getSharedVertex6 !== null && !this.field_1737.method_1655()) {
            if (this.field_1737.method_1662(this.getSharedVertex6[MoveSpeed.method_1440(var6)], 0, this.field_1735) !== null) {
                this.getSharedVertex8 = this.field_1719;
            }
        }
        (var3 as { method_1801: (arg0: number) => void }).method_1801(this.method_1425(0, 0, true));
        if (this.field_1419 === false) {
            return true;
        }
        this.method_1770();
        return true;
    }

    // 789 obf: bootstrap.oz._vmg
    method_1762(this: PathingEntity): undefined {
        if (this.getSharedVertex5 !== null) {
            if (this.getSharedVertex5.method_1687() !== 0 || this.getSharedVertex5.method_1688() !== 0) {
                this.method_1763(
                    this.getSharedVertex5.method_1687(),
                    this.getSharedVertex5.method_1688(),
                    this.getSharedVertex5.method_1689(),
                    this.getSharedVertex5.method_1690()
                );
                return;
            }
        }
        this.field_1727 = undefined;
        this.field_1744 = false;
    }

    // 789 obf: bootstrap.oz._vmi
    method_1763(this: PathingEntity, arg0: number, arg1: number, arg2: number, arg3: number): void {
        const var1 = Math.PI * 2;

        this.field_1727 = undefined;
        const var6 = arg0 / 2;
        const var7 = arg1 / 2;
        field_5289[0] = field_5289[1] = 0;
        field_5289[2] = 1;
        quat4.method_414(
            (
                this.method_1266() as { method_780: (arg0: Float32Array<ArrayBuffer>) => number[] | Float32Array<ArrayBufferLike> }
            ).method_780(field_5291),
            field_5289
        );
        const var8 = Math.atan2(field_5289[0], field_5289[2]);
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
                this.field_1727 = mat4.method_369(this.field_1730);
                mat4.method_423(this.field_1727, var19);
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
                if (this.field_1727 === undefined) {
                    this.field_1727 = mat4.method_369(this.field_1730);
                }
                mat4.method_425(this.field_1727, var21);
            }
        }
        let var23 = var11 + var14;
        if (var12 + var13 > var23) {
            var23 = var12 + var13;
        }
        if (var23 !== 0) {
            field_5289[0] = field_5289[2] = 0;
            field_5289[1] = var23 / 2;
            if (this.field_1727 === undefined) {
                this.field_1727 = mat4.method_369(this.field_1730);
            }
            mat4.translate(this.field_1727, field_5289);
        }
    }

    // 789 obf: bootstrap.oz._vmj
    method_1764(this: PathingEntity, arg0: number[], arg1: number, arg2: number, arg3: number, arg4: boolean): void {
        const var1 = arg1 - arg3;
        this.method_573(field_5289);
        field_5289[0] += (arg0[0] - field_5289[0]) / var1;
        field_5289[2] += (arg0[2] - field_5289[2]) / var1;
        const var2 = this.method_1266();
        (var2 as { method_1797: (arg0: Float32Array<ArrayBufferLike>) => void }).method_1797(field_5289);
        (var2 as { method_1801: (arg0: number) => void }).method_1801(this.method_1425(0, 0, true));
        this.field_1736 = 0;
        if (arg4) {
            this.method_1769(arg2);
        } else {
            this.method_1635(arg2);
            this.method_1770();
        }
    }

    // 789 obf: bootstrap.oz._vml
    method_1765(this: PathingEntity, arg0: number, arg1: number | undefined): undefined {
        if (arg0 === MoveSpeed.field_1422) {
            if (!this.field_1738.method_1237()) {
                if (this.field_1738.method_1626()) {
                    const var1 = this.getSharedVertex5!.method_1691();
                    if (var1 !== -1) {
                        this.field_1737.method_1663(var1);
                        return;
                    }
                } else {
                    const var2 = this.getSharedVertex5!.method_1692();
                    if (var2 !== -1) {
                        this.field_1737.method_1663(var2);
                        return;
                    }
                }
            }
            const var3 = this.field_1737.method_1649();
            if (var3 === null || !var3.method_1534()) {
                this.method_1752();
                return;
            }
        } else {
            field_5289[0] = 0;
            field_5289[1] = 0;
            field_5289[2] = -1;
            (this.method_1266() as { method_780: (arg0: Float32Array<ArrayBuffer>) => void }).method_780(field_5291);
            quat4.method_414(field_5291, field_5289);
            const var4 = AngleUtils_.method_1575(field_5289[0], field_5289[2]);
            field_5289[0] = 0;
            field_5289[1] = 0;
            field_5289[2] = -1;
            this.field_1738.method_1623(field_5291);
            quat4.method_414(field_5291, field_5289);
            const var5 = AngleUtils_.method_1575(field_5289[0], field_5289[2]);
            const var6 = AngleUtils_.method_1576(var5 - var4);
            if (this.field_1738.method_1631() && var6 <= Math.PI / 4 && var6 >= -Math.PI / 4) {
                const var7 = AngleUtils_.method_1576(arg1! - var4);
                let var8 = this.getSharedVertex5!.method_1693 as {
                    // 789 obf: bootstrap.call
                    call: (
                        arg0: {
                            method_1686: () => number;
                            method_1687: () => number;
                            method_1688: () => number;
                            method_1689: () => number;
                            method_1690: () => number;
                            method_1691: () => number;
                            method_1692: () => number;
                            method_1693: unknown;
                            method_1694: unknown;
                            method_1695: unknown;
                            method_1696: unknown;
                            method_1697: () => number;
                            method_1698: unknown;
                            method_1699: unknown;
                            method_1700: unknown;
                            method_1701: () => number;
                            method_1702: unknown;
                            method_1703: unknown;
                            method_1704: unknown;
                            method_1705: unknown;
                            method_1706: unknown;
                            method_1707: unknown;
                            method_1708: unknown;
                            method_1709: unknown;
                            method_1710: unknown;
                            method_1429: () => number;
                        } | null
                    ) => number;
                };
                let var9 = this.getSharedVertex5!.method_1694;
                let var10 = this.getSharedVertex5!.method_1695 as {
                    // 789 obf: bootstrap.call
                    call: (
                        arg0: {
                            method_1686: () => number;
                            method_1687: () => number;
                            method_1688: () => number;
                            method_1689: () => number;
                            method_1690: () => number;
                            method_1691: () => number;
                            method_1692: () => number;
                            method_1693: unknown;
                            method_1694: unknown;
                            method_1695: unknown;
                            method_1696: unknown;
                            method_1697: () => number;
                            method_1698: unknown;
                            method_1699: unknown;
                            method_1700: unknown;
                            method_1701: () => number;
                            method_1702: unknown;
                            method_1703: unknown;
                            method_1704: unknown;
                            method_1705: unknown;
                            method_1706: unknown;
                            method_1707: unknown;
                            method_1708: unknown;
                            method_1709: unknown;
                            method_1710: unknown;
                            method_1429: () => number;
                        } | null
                    ) => number;
                };
                let var11 = this.getSharedVertex5!.method_1696 as {
                    // 789 obf: bootstrap.call
                    call: (
                        arg0: {
                            method_1686: () => number;
                            method_1687: () => number;
                            method_1688: () => number;
                            method_1689: () => number;
                            method_1690: () => number;
                            method_1691: () => number;
                            method_1692: () => number;
                            method_1693: unknown;
                            method_1694: unknown;
                            method_1695: unknown;
                            method_1696: unknown;
                            method_1697: () => number;
                            method_1698: unknown;
                            method_1699: unknown;
                            method_1700: unknown;
                            method_1701: () => number;
                            method_1702: unknown;
                            method_1703: unknown;
                            method_1704: unknown;
                            method_1705: unknown;
                            method_1706: unknown;
                            method_1707: unknown;
                            method_1708: unknown;
                            method_1709: unknown;
                            method_1710: unknown;
                            method_1429: () => number;
                        } | null
                    ) => number;
                };
                if (arg0 === MoveSpeed.field_1425 && this.getSharedVertex5!.method_1697() !== -1) {
                    var8 = this.getSharedVertex5!.method_1697;
                    var9 = this.getSharedVertex5!.method_1698;
                    var10 = this.getSharedVertex5!.method_1699 as {
                        // 789 obf: bootstrap.call
                        call: (
                            arg0: {
                                method_1686: () => number;
                                method_1687: () => number;
                                method_1688: () => number;
                                method_1689: () => number;
                                method_1690: () => number;
                                method_1691: () => number;
                                method_1692: () => number;
                                method_1693: unknown;
                                method_1694: unknown;
                                method_1695: unknown;
                                method_1696: unknown;
                                method_1697: () => number;
                                method_1698: unknown;
                                method_1699: unknown;
                                method_1700: unknown;
                                method_1701: () => number;
                                method_1702: unknown;
                                method_1703: unknown;
                                method_1704: unknown;
                                method_1705: unknown;
                                method_1706: unknown;
                                method_1707: unknown;
                                method_1708: unknown;
                                method_1709: unknown;
                                method_1710: unknown;
                                method_1429: () => number;
                            } | null
                        ) => number;
                    };
                    var11 = this.getSharedVertex5!.method_1700 as {
                        // 789 obf: bootstrap.call
                        call: (
                            arg0: {
                                method_1686: () => number;
                                method_1687: () => number;
                                method_1688: () => number;
                                method_1689: () => number;
                                method_1690: () => number;
                                method_1691: () => number;
                                method_1692: () => number;
                                method_1693: unknown;
                                method_1694: unknown;
                                method_1695: unknown;
                                method_1696: unknown;
                                method_1697: () => number;
                                method_1698: unknown;
                                method_1699: unknown;
                                method_1700: unknown;
                                method_1701: () => number;
                                method_1702: unknown;
                                method_1703: unknown;
                                method_1704: unknown;
                                method_1705: unknown;
                                method_1706: unknown;
                                method_1707: unknown;
                                method_1708: unknown;
                                method_1709: unknown;
                                method_1710: unknown;
                                method_1429: () => number;
                            } | null
                        ) => number;
                    };
                } else if (arg0 === MoveSpeed.field_1423 && this.getSharedVertex5!.method_1701() !== -1) {
                    var8 = this.getSharedVertex5!.method_1701;
                    var9 = this.getSharedVertex5!.method_1702;
                    var10 = this.getSharedVertex5!.method_1703 as {
                        // 789 obf: bootstrap.call
                        call: (
                            arg0: {
                                method_1686: () => number;
                                method_1687: () => number;
                                method_1688: () => number;
                                method_1689: () => number;
                                method_1690: () => number;
                                method_1691: () => number;
                                method_1692: () => number;
                                method_1693: unknown;
                                method_1694: unknown;
                                method_1695: unknown;
                                method_1696: unknown;
                                method_1697: () => number;
                                method_1698: unknown;
                                method_1699: unknown;
                                method_1700: unknown;
                                method_1701: () => number;
                                method_1702: unknown;
                                method_1703: unknown;
                                method_1704: unknown;
                                method_1705: unknown;
                                method_1706: unknown;
                                method_1707: unknown;
                                method_1708: unknown;
                                method_1709: unknown;
                                method_1710: unknown;
                                method_1429: () => number;
                            } | null
                        ) => number;
                    };
                    var11 = this.getSharedVertex5!.method_1704 as {
                        // 789 obf: bootstrap.call
                        call: (
                            arg0: {
                                method_1686: () => number;
                                method_1687: () => number;
                                method_1688: () => number;
                                method_1689: () => number;
                                method_1690: () => number;
                                method_1691: () => number;
                                method_1692: () => number;
                                method_1693: unknown;
                                method_1694: unknown;
                                method_1695: unknown;
                                method_1696: unknown;
                                method_1697: () => number;
                                method_1698: unknown;
                                method_1699: unknown;
                                method_1700: unknown;
                                method_1701: () => number;
                                method_1702: unknown;
                                method_1703: unknown;
                                method_1704: unknown;
                                method_1705: unknown;
                                method_1706: unknown;
                                method_1707: unknown;
                                method_1708: unknown;
                                method_1709: unknown;
                                method_1710: unknown;
                                method_1429: () => number;
                            } | null
                        ) => number;
                    };
                }

                if (var7 >= Math.PI / 4 && var7 <= (3 * Math.PI) / 4 && var11.call(this.getSharedVertex5) !== -1) {
                    this.field_1737.method_1663(var11.call(this.getSharedVertex5));
                } else if (var7 <= -Math.PI / 4 && var7 >= (-3 * (Math as typeof Math & { Pi: number }).Pi) / 4 && var10.call(this.getSharedVertex5) !== -1) {
                    this.field_1737.method_1663(var10.call(this.getSharedVertex5));
                } else if (var7 > (3 * Math.PI) / 4 || (var7 < (-3 * Math.PI) / 4 && (var9 as { call: (arg0: unknown) => number }).call(this.getSharedVertex5) !== -1)) {
                    this.field_1737.method_1663((var9 as { call: (arg0: unknown) => number }).call(this.getSharedVertex5));
                } else {
                    this.field_1737.method_1663(var8.call(this.getSharedVertex5));
                }

                return;
            }
            if (!this.field_1738.method_1237()) {
                let var12 = this.getSharedVertex5!.method_1693 as {
                    // 789 obf: bootstrap.call
                    call: (
                        arg0: {
                            method_1686: () => number;
                            method_1687: () => number;
                            method_1688: () => number;
                            method_1689: () => number;
                            method_1690: () => number;
                            method_1691: () => number;
                            method_1692: () => number;
                            method_1693: unknown;
                            method_1694: unknown;
                            method_1695: unknown;
                            method_1696: unknown;
                            method_1697: () => number;
                            method_1698: unknown;
                            method_1699: unknown;
                            method_1700: unknown;
                            method_1701: () => number;
                            method_1702: unknown;
                            method_1703: unknown;
                            method_1704: unknown;
                            method_1705: unknown;
                            method_1706: unknown;
                            method_1707: unknown;
                            method_1708: unknown;
                            method_1709: unknown;
                            method_1710: unknown;
                            method_1429: () => number;
                        } | null
                    ) => number;
                };
                let var13 = this.getSharedVertex5!.method_1705 as {
                    // 789 obf: bootstrap.call
                    call: (
                        arg0: {
                            method_1686: () => number;
                            method_1687: () => number;
                            method_1688: () => number;
                            method_1689: () => number;
                            method_1690: () => number;
                            method_1691: () => number;
                            method_1692: () => number;
                            method_1693: unknown;
                            method_1694: unknown;
                            method_1695: unknown;
                            method_1696: unknown;
                            method_1697: () => number;
                            method_1698: unknown;
                            method_1699: unknown;
                            method_1700: unknown;
                            method_1701: () => number;
                            method_1702: unknown;
                            method_1703: unknown;
                            method_1704: unknown;
                            method_1705: unknown;
                            method_1706: unknown;
                            method_1707: unknown;
                            method_1708: unknown;
                            method_1709: unknown;
                            method_1710: unknown;
                            method_1429: () => number;
                        } | null
                    ) => number;
                };
                let var14 = this.getSharedVertex5!.method_1706 as {
                    // 789 obf: bootstrap.call
                    call: (
                        arg0: {
                            method_1686: () => number;
                            method_1687: () => number;
                            method_1688: () => number;
                            method_1689: () => number;
                            method_1690: () => number;
                            method_1691: () => number;
                            method_1692: () => number;
                            method_1693: unknown;
                            method_1694: unknown;
                            method_1695: unknown;
                            method_1696: unknown;
                            method_1697: () => number;
                            method_1698: unknown;
                            method_1699: unknown;
                            method_1700: unknown;
                            method_1701: () => number;
                            method_1702: unknown;
                            method_1703: unknown;
                            method_1704: unknown;
                            method_1705: unknown;
                            method_1706: unknown;
                            method_1707: unknown;
                            method_1708: unknown;
                            method_1709: unknown;
                            method_1710: unknown;
                            method_1429: () => number;
                        } | null
                    ) => number;
                };
                if (arg0 === MoveSpeed.field_1425 && this.getSharedVertex5!.method_1697() !== -1) {
                    var12 = this.getSharedVertex5!.method_1697;
                    var13 = this.getSharedVertex5!.method_1707 as {
                        // 789 obf: bootstrap.call
                        call: (
                            arg0: {
                                method_1686: () => number;
                                method_1687: () => number;
                                method_1688: () => number;
                                method_1689: () => number;
                                method_1690: () => number;
                                method_1691: () => number;
                                method_1692: () => number;
                                method_1693: unknown;
                                method_1694: unknown;
                                method_1695: unknown;
                                method_1696: unknown;
                                method_1697: () => number;
                                method_1698: unknown;
                                method_1699: unknown;
                                method_1700: unknown;
                                method_1701: () => number;
                                method_1702: unknown;
                                method_1703: unknown;
                                method_1704: unknown;
                                method_1705: unknown;
                                method_1706: unknown;
                                method_1707: unknown;
                                method_1708: unknown;
                                method_1709: unknown;
                                method_1710: unknown;
                                method_1429: () => number;
                            } | null
                        ) => number;
                    };
                    var14 = this.getSharedVertex5!.method_1708 as {
                        // 789 obf: bootstrap.call
                        call: (
                            arg0: {
                                method_1686: () => number;
                                method_1687: () => number;
                                method_1688: () => number;
                                method_1689: () => number;
                                method_1690: () => number;
                                method_1691: () => number;
                                method_1692: () => number;
                                method_1693: unknown;
                                method_1694: unknown;
                                method_1695: unknown;
                                method_1696: unknown;
                                method_1697: () => number;
                                method_1698: unknown;
                                method_1699: unknown;
                                method_1700: unknown;
                                method_1701: () => number;
                                method_1702: unknown;
                                method_1703: unknown;
                                method_1704: unknown;
                                method_1705: unknown;
                                method_1706: unknown;
                                method_1707: unknown;
                                method_1708: unknown;
                                method_1709: unknown;
                                method_1710: unknown;
                                method_1429: () => number;
                            } | null
                        ) => number;
                    };
                } else if (arg0 === MoveSpeed.field_1423 && this.getSharedVertex5!.method_1701() !== -1) {
                    var12 = this.getSharedVertex5!.method_1701;
                    var13 = this.getSharedVertex5!.method_1709 as {
                        // 789 obf: bootstrap.call
                        call: (
                            arg0: {
                                method_1686: () => number;
                                method_1687: () => number;
                                method_1688: () => number;
                                method_1689: () => number;
                                method_1690: () => number;
                                method_1691: () => number;
                                method_1692: () => number;
                                method_1693: unknown;
                                method_1694: unknown;
                                method_1695: unknown;
                                method_1696: unknown;
                                method_1697: () => number;
                                method_1698: unknown;
                                method_1699: unknown;
                                method_1700: unknown;
                                method_1701: () => number;
                                method_1702: unknown;
                                method_1703: unknown;
                                method_1704: unknown;
                                method_1705: unknown;
                                method_1706: unknown;
                                method_1707: unknown;
                                method_1708: unknown;
                                method_1709: unknown;
                                method_1710: unknown;
                                method_1429: () => number;
                            } | null
                        ) => number;
                    };
                    var14 = this.getSharedVertex5!.method_1710 as {
                        // 789 obf: bootstrap.call
                        call: (
                            arg0: {
                                method_1686: () => number;
                                method_1687: () => number;
                                method_1688: () => number;
                                method_1689: () => number;
                                method_1690: () => number;
                                method_1691: () => number;
                                method_1692: () => number;
                                method_1693: unknown;
                                method_1694: unknown;
                                method_1695: unknown;
                                method_1696: unknown;
                                method_1697: () => number;
                                method_1698: unknown;
                                method_1699: unknown;
                                method_1700: unknown;
                                method_1701: () => number;
                                method_1702: unknown;
                                method_1703: unknown;
                                method_1704: unknown;
                                method_1705: unknown;
                                method_1706: unknown;
                                method_1707: unknown;
                                method_1708: unknown;
                                method_1709: unknown;
                                method_1710: unknown;
                                method_1429: () => number;
                            } | null
                        ) => number;
                    };
                }

                if (this.field_1738.method_1626() && var13.call(this.getSharedVertex5) !== -1) {
                    this.field_1737.method_1663(var13.call(this.getSharedVertex5));
                } else if (!this.field_1738.method_1626() && var14.call(this.getSharedVertex5) !== -1) {
                    this.field_1737.method_1663(var14.call(this.getSharedVertex5));
                } else {
                    this.field_1737.method_1663(var12.call(this.getSharedVertex5));
                }

                return;
            }
            if (arg0 === MoveSpeed.field_1425 && this.getSharedVertex5!.method_1697() !== -1) {
                this.field_1737.method_1663(this.getSharedVertex5!.method_1697());
            } else if (arg0 === MoveSpeed.field_1423 && this.getSharedVertex5!.method_1701() !== -1) {
                this.field_1737.method_1663(this.getSharedVertex5!.method_1701());
            } else {
                this.field_1737.method_1663((this.getSharedVertex5!.method_1693 as () => number)());
            }
        }
    }

    // 789 obf: bootstrap.oz._vmm
    method_1766(this: PathingEntity, arg0: number): undefined {
        const var1 = this.field_1481.sceneManager.method_1785();
        if (var1 !== null) {
            (this.method_1266() as { method_422: (arg0: Float32Array<ArrayBufferLike>) => void }).method_422(field_5288.field_117);
            field_5288.level = this.method_1393();
            const var2 = this.lightSources.getRecents();
            const var3 = (var1 as typeof var1 & { method_1802: (arg0: CoordFine, arg1: unknown[], arg2: boolean) => number }).method_1802(
                field_5288,
                var2,
                false
            );
            if (var3 === -1) {
                return;
            }
            this.lightSources.method_1593(var3);
            for (let var4 = 0; var4 < var3; var4++) {
                (var2[var4] as { method_1803: (arg0: number, arg1: boolean) => void }).method_1803(arg0, false);
            }
            this.getSharedVertex3 = false;
        }
    }

    // 789 obf: bootstrap.oz._vmo
    method_1767(this: PathingEntity): undefined {
        const var1 = this.field_1481.sceneManager.method_1785();
        if (var1 === null) {
            return;
        }
        (this.method_1266() as { method_422: (arg0: Float32Array<ArrayBufferLike>) => void }).method_422(field_5289);
        const var2 = method_4544(
            (
                var1 as typeof var1 & {
                    method_1436: () => {
                        // 789 obf: bootstrap._hav
                        method_1685: (arg0: number, arg1: number, arg2: number) => number;
                    };
                }
            ).method_1436(),
            this.method_1393(),
            Math.floor(field_5289[0] / MapConstants.field_101),
            Math.floor(field_5289[2] / MapConstants.field_101),
            this.tileUnit
        );
        if (var2 === null) {
            return;
        } else {
            this.method_1396(var2);
            this.field_1740 = false;
        }
    }

    // 789 obf: bootstrap.oz._vmp
    method_1768(this: PathingEntity, arg0: CoordFine, arg1: boolean): undefined {
        if (!arg1) {
            const var1 = field_5289;
            const var2 = field_5290;
            this.node!.method_422(var1);
            (
                vec3.method_370 as ((arg0: Float32Array<ArrayBufferLike>, arg1: typeof var1, arg2: typeof var2) => number[]) &
                    typeof vec3.method_370
            )(arg0.field_117, var1, var2);
            if (arg0.level === this.method_1393() && Math.abs(var2[0]) < MapConstants.field_101 * 4 && Math.abs(var2[2]) < MapConstants.field_101 * 4) {
                this.method_1731(arg0, MoveSpeed.field_1424);
                return;
            }
        }
        this.field_1719 = 0;
        this.getSharedVertex8 = 0;
        this.field_1736 = 0;
        this.method_1731(arg0, MoveSpeed.field_1422);
        this.method_1394(arg0.level);
        (this.method_1266() as { method_1797: (arg0: Float32Array<ArrayBufferLike>) => void }).method_1797(arg0.field_117);
        (this.method_1266() as { method_1801: (arg0: number) => void }).method_1801(this.method_1425(0, 0, true));
    }

    // 789 obf: bootstrap.oz._vmr
    method_1769(this: PathingEntity, arg0: number): void {
        quat4.method_567(field_5286, arg0, field_5291);
        (this.method_1266() as { method_1804: (arg0: Float32Array<ArrayBuffer>) => void }).method_1804(field_5291);
    }

    // 789 obf: bootstrap.oz._vmt
    method_1770(this: PathingEntity): void {
        const var1 = this.method_1266();
        (var1 as { method_780: (arg0: Float32Array<ArrayBuffer>) => void }).method_780(field_5291);
        this.method_1756(field_5287, true);
        field_5289[0] = field_5287.x;
        field_5289[1] = field_5287.level;
        field_5289[2] = field_5287.field_118;
        this.method_573(field_5290);
        const var2 = this.field_1719 > 0 && this.field_1736 === 0;
        (var1 as { method_1804: (arg0: unknown) => void }).method_1804(
            this.field_1738.method_1637(field_5289, field_5290, field_5291, var2)
        );
    }

    // 789 obf: bootstrap.oz._fvl
    method_1429(this: PathingEntity): number {
        return this.method_1771();
    }

    // 789 obf: bootstrap.oz._vmu
    method_1771(this: PathingEntity): number {
        let var1 = 0;
        if (this.getSharedVertex5 !== null) {
            var1 = this.getSharedVertex5.method_1429();
        }
        const var2 = this.field_1737.method_1661();
        if (var2 !== null && var2 !== undefined) {
            const var3 = var2.method_1005();
            var1 += (var3 as { getHeight: () => number }).getHeight();
        }
        return var1;
    }

    // 789 obf: bootstrap.oz._umi
    method_1772(): boolean {
        return true;
    }

    // 789 obf: bootstrap.oz._vmw
    method_1773(this: PathingEntity, arg0: number[], arg1: number, arg2: unknown): void {
        this.method_1775(arg0, arg1, true, arg2);
    }

    // 789 obf: bootstrap.oz._vmx
    method_1774(this: PathingEntity, arg0: number[], arg1: number, arg2: unknown): void {
        this.method_1775(arg0, arg1, false, arg2);
    }

    // 789 obf: bootstrap.oz._vmz
    method_1775(this: PathingEntity, arg0: number[], arg1: number, arg2: boolean, arg3: unknown): undefined {
        if (this.getSharedVertex6 !== null) {
            let var1 = true;
            for (let var2 = 0; var2 < MoveSpeed.field_1427; var2++) {
                if (this.getSharedVertex6[var2] !== arg0[var2]) {
                    var1 = false;
                    break;
                }
            }
            if (var1) {
                const var3 = this.field_1737.method_1653();
                if (var3 !== null && var3.method_856()) {
                    const var4 = (var3 as typeof var3 & { method_1532: () => { method_1805: () => number } }).method_1532().method_1805();
                    if (var4 === AnimationConstants.field_648) {
                        (var3 as typeof var3 & { method_444: (arg0: number, arg1: unknown) => void }).method_444(
                            this.field_1481.field_1482.method_1492(),
                            arg1
                        );
                    }
                    if (var4 === AnimationConstants.field_649) {
                        (var3 as typeof var3 & { method_1510: () => void }).method_1510();
                    }
                }
                return;
            }
        }
        let var5 = true;
        let var6 = this.getSharedVertex6 === null;
        let var7: {
            // 789 obf: bootstrap._dpz
            method_1223: () => number;
        } | null = null;
        let var8: {
            // 789 obf: bootstrap._dpz
            method_1223: () => number;
        } | null = null;
        for (let var9 = 0; var9 < MoveSpeed.field_1427; var9++) {
            if (arg0[var9] !== -1) {
                var5 = false;
            }
            if (var6) {
                continue;
            }
            var7 = (
                this.getSharedVertex6 !== null && this.getSharedVertex6[var9] !== -1
                    ? this.field_1481.field_1523.method_1493(Js5ConfigGroup_.field_492.field_480, this.getSharedVertex6[var9])
                    : null
            ) as {
                // 789 obf: bootstrap._dpz
                method_1223: () => number;
            } | null;
            var8 = (arg0[var9] !== -1 ? this.field_1481.field_1523.method_1493(Js5ConfigGroup_.field_492.field_480, arg0[var9]) : null) as {
                // 789 obf: bootstrap._dpz
                method_1223: () => number;
            } | null;
            if (var7 === null || var8 === null || var7.method_1223() <= var8.method_1223()) {
                var6 = true;
            }
        }
        if (var5 || var6) {
            this.field_1737.method_1677(arg1);
            if (arg2) {
                this.getSharedVertex8 = this.field_1719;
            }
            (this.field_1737.method_1662 as ((arg0: null) => boolean) & typeof this.field_1737.method_1662)(null);
            if (var5) {
                this.getSharedVertex6 = null;
                this.field_1735 = undefined;
            } else {
                if (this.getSharedVertex6 === null) {
                    this.getSharedVertex6 = new Int32Array(MoveSpeed.field_1427);
                }
                for (let var10 = 0; var10 < MoveSpeed.field_1427; var10++) {
                    this.getSharedVertex6[var10] = arg0[var10];
                }
                this.field_1735 = arg3;
            }
        }
    }

    // 789 obf: bootstrap.oz._luj
    method_1676(this: PathingEntity): void {
        if (this.field_1737.method_1676()) {
            this.getSharedVertex6 = null;
        }
        for (let var1 = 0; var1 < this.field_1739.length; var1++) {
            if (this.field_1739[var1] !== undefined && this.field_1739[var1]!.method_1544()) {
                this.field_1739[var1]!.method_135();
                this.field_1739[var1] = undefined;
            }
        }
    }

    // 789 obf: bootstrap.oz._vna
    method_1776(this: PathingEntity, arg0: number | undefined): void {
        if (this.field_1743 !== this.field_1742) {
            this.method_1777();
        }
        if (arg0 === -1) {
            arg0 = undefined;
        }
        this.field_1743 = arg0;
    }

    // 789 obf: bootstrap.oz._vne
    method_1777(this: PathingEntity): void {
        if (this.field_1742 !== undefined) {
            (this.field_1481.interfaceManager.method_1781() as { method_1806: (arg0: number) => void }).method_1806(this.field_1742);
            this.field_1741 = null;
            this.field_1742 = undefined;
        }
    }

    // 789 obf: bootstrap.oz._vnh
    method_1778(this: PathingEntity): boolean {
        if (this.field_1743 === undefined) {
            return false;
        }
        if (this.field_1742 === this.field_1743) {
            return true;
        }
        this.field_1741 = this.field_1708.method_1789(this.field_1743, true, this.field_1481.interfaceManager.method_1782);
        if (this.field_1741 === null) {
            return false;
        }
        this.field_1742 = this.field_1743;
        this.field_1481.field_1707.method_1788(this.field_1742);
        return true;
    }

    // 789 obf: bootstrap.oz._vni
    method_1779(this: PathingEntity): unknown {
        return this.field_1741;
    }

    // 789 obf: bootstrap.oz._vnj
    method_1780(this: PathingEntity): number | undefined {
        return this.field_1742;
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(PathingEntity.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}

// 789 obf: bootstrap.oz.h
const method_4544 = (
    arg0: {
        // 789 obf: bootstrap._hav
        method_1685: (arg0: number, arg1: number, arg2: number) => number;
    },
    arg1: number,
    arg2: number,
    arg3: number,
    arg4: number
) => {
    for (let var1 = arg1 - 1; var1 >= 0; var1--) {
        for (let var2 = arg2; var2 < arg2 + arg4; var2++) {
            for (let var3 = arg3; var3 < arg3 + arg4; var3++) {
                const var4 = arg0.method_1685(var1, var2, var3);
                if ((var4 & LinkMapConstants.field_1701) !== 0) {
                    return var1;
                } else if (var4 === -1) {
                    return null;
                }
            }
        }
    }
    return undefined;
};
