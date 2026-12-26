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
import { class_140 } from '../../../unidentified/class_140';

// 822 obf: bootstrap.bxd
export interface PathingEntity extends Entity {
    // 822 obf: bootstrap.bxd._vyu
    field_1651: number;

    // 822 obf: bootstrap.bxd._vyv
    method_1736(): unknown;

    // 822 obf: bootstrap.bxd._ilr
    method_1737(): number;

    // 822 obf: bootstrap.bxd._hjj
    method_1738(): undefined;

    // 822 obf: bootstrap.bxd._odu
    method_1579(): null;

    // 822 obf: bootstrap.bxd._kfh
    method_1111(): null;

    // 822 obf: bootstrap.bxd._ody
    method_1580(): null;

    // 822 obf: bootstrap.bxd._kfk
    method_1113(): null;

    // 822 obf: bootstrap.bxd._prp
    method_1582(arg0?: unknown): void;

    // 822 obf: bootstrap.bxd._prq
    method_1585(): void;

    // 822 obf: bootstrap.bxd._oec
    method_1739(arg0?: unknown, arg1?: unknown): undefined;

    // 822 obf: bootstrap.bxd._fif
    getDisplayName(): unknown;

    // 822 obf: bootstrap.bxd._fig
    method_1740(arg0: unknown): void;

    // 822 obf: bootstrap.bxd._vyx
    method_1741(): unknown;

    // 822 obf: bootstrap.bxd._vyz
    method_1742(arg0: unknown): void;

    // 822 obf: bootstrap.bxd._vzb
    method_1743(arg0: string): void;

    // 822 obf: bootstrap.bxd._vzd
    method_1744(arg0: unknown): void;

    // 822 obf: bootstrap.bxd._vzf
    method_1745(arg0: unknown): string | undefined;

    // 822 obf: bootstrap.bxd._vzh
    method_1746(): unknown;

    // 822 obf: bootstrap.bxd._vzj
    method_1747(): number;

    // 822 obf: bootstrap.bxd._vzk
    method_1748(arg0: number): void;

    // 822 obf: bootstrap.bxd._ubq
    method_1749(): number;

    // 822 obf: bootstrap.bxd._vzm
    method_1750(arg0?: unknown): void;

    // 822 obf: bootstrap.bxd._vzn
    method_1751(arg0: number): void;

    // 822 obf: bootstrap.bxd._vaw
    method_1752(): number;

    // 822 obf: bootstrap.bxd._vau
    method_1753(): boolean;

    // 822 obf: bootstrap.bxd._vzp
    method_1754(arg0: Packet, arg1: number): undefined;

    // 822 obf: bootstrap.bxd._vzr
    method_1755(arg0: number): { field_1520: CoordFine; field_1652: number };

    // 822 obf: bootstrap.bxd._vzt
    method_1756(arg0: CoordFine, arg1?: number): void;

    // 822 obf: bootstrap.bxd._vzv
    method_1757(): void;

    // 822 obf: bootstrap.bxd._cbb
    method_1609(arg0: number): void;

    // 822 obf: bootstrap.bxd._vzw
    method_1758(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number): void;

    // 822 obf: bootstrap.bxd._jb
    method_1504(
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

    // 822 obf: bootstrap.bxd._vzz
    method_1759(): HitmarksAndHeadbars;

    // 822 obf: bootstrap.bxd._wab
    method_1760(): AnimatedModel;

    // 822 obf: bootstrap.bxd._wad
    method_1761(): unknown;

    // 822 obf: bootstrap.bxd._waf
    method_1762(arg0: EntityChatLine | undefined): void;

    // 822 obf: bootstrap.bxd._wah
    method_1763(): number;

    // 822 obf: bootstrap.bxd._wai
    method_1764(arg0: number): void;

    // 822 obf: bootstrap.bxd._oeq
    method_1765(): number;

    // 822 obf: bootstrap.bxd._wak
    method_1766(): boolean;

    // 822 obf: bootstrap.bxd._wam
    method_1767(arg0: boolean): void;

    // 822 obf: bootstrap.bxd._ocy
    method_1768(): null;

    // 822 obf: bootstrap.bxd._wao
    method_1769(arg0: number): void;

    // 822 obf: bootstrap.bxd._odi
    method_1770(): number;

    // 822 obf: bootstrap.bxd._waq
    method_1771(): unknown;

    // 822 obf: bootstrap.bxd._cbe
    method_1611(arg0: unknown): void;

    // 822 obf: bootstrap.bxd._cbf
    method_1612(arg0: unknown): void;

    // 822 obf: bootstrap.bxd._cbh
    method_1613(arg0: unknown, arg1: unknown): void;

    // 822 obf: bootstrap.bxd._cbk
    method_1615(arg0: unknown): void;

    // 822 obf: bootstrap.bxd._cbj
    method_1614(arg0: number | undefined): void;

    // 822 obf: bootstrap.bxd._cbx
    method_1595(): unknown;

    // 822 obf: bootstrap.bxd._war
    method_1772(arg0: number):
        | {
              method_1529: (arg0: unknown, arg1: number) => void;
              method_1044: () => unknown;
              method_150: () => void;
              method_1535: (arg0: number) => unknown;
              method_1536: () => boolean;
          }
        | undefined;

    // 822 obf: bootstrap.bxd._wat
    method_1773(
        arg0: {
            // 822 obf: bootstrap._ih
            method_1529: (arg0: unknown, arg1: number) => void;

            // 822 obf: bootstrap._ic
            method_1044: () => unknown;

            // 822 obf: bootstrap._jk
            method_150: () => void;

            // 822 obf: bootstrap._jp
            method_1535: (arg0: number) => unknown;

            // 822 obf: bootstrap._jo
            method_1536: () => boolean;
        },
        arg1: number
    ): void;

    // 822 obf: bootstrap.bxd._wau
    method_1774(): void;

    // 822 obf: bootstrap.bxd._waw
    method_1775(arg0: unknown): void;

    // 822 obf: bootstrap.bxd._way
    method_1776(): void;

    // 822 obf: bootstrap.bxd._ih
    method_1529(): boolean;

    // 822 obf: bootstrap.bxd._jk
    method_150(): void;

    // 822 obf: bootstrap.bxd._waz
    method_1777(): void;

    // 822 obf: bootstrap.bxd._wbb
    method_1778(arg0: number): boolean;

    // 822 obf: bootstrap.bxd._wbc
    method_1779(arg0: unknown, arg1: Float32Array, arg2: unknown, arg3: unknown, arg4: number): undefined;

    // 822 obf: bootstrap.bxd._ji
    method_1650(): void | undefined;

    // 822 obf: bootstrap.bxd._jd
    method_334(arg0: DrawableQueueManager, arg1: unknown, arg2: Float32Array, arg3: unknown, arg4?: number): void;

    // 822 obf: bootstrap.bxd._jf
    mainDraw(arg0: unknown, arg1: Float32Array, arg2: unknown, arg3?: number): void;

    // 822 obf: bootstrap.bxd._wbd
    method_1780(arg0: number): void;

    // 822 obf: bootstrap.bxd._wbf
    method_1781(arg0: CoordGrid, arg1: boolean): void;

    // 822 obf: bootstrap.bxd._wbh
    method_1782(arg0: CoordGrid): void;

    // 822 obf: bootstrap.bxd._fdx
    method_1783(arg0: CoordFine): void;

    // 822 obf: bootstrap.bxd._wbj
    method_1784(arg0: CoordFine): void;

    // 822 obf: bootstrap.bxd._wbl
    method_1785(): number;

    // 822 obf: bootstrap.bxd._wbn
    method_1786(arg0: number[]): void;

    // 822 obf: bootstrap.bxd._wbo
    method_1176(): boolean;

    // 822 obf: bootstrap.bxd._wbp
    method_1787(): undefined;

    // 822 obf: bootstrap.bxd._wbr
    method_1788(arg0: number, arg1: number, arg2: number, arg3: number): void;

    // 822 obf: bootstrap.bxd._wbt
    method_1789(arg0: number[], arg1: number, arg2: number, arg3: number, arg4: boolean): void;

    // 822 obf: bootstrap.bxd._wbu
    method_1790(arg0: number, arg1: number | undefined): undefined;

    // 822 obf: bootstrap.bxd._wbw
    method_1791(arg0: number): undefined;

    // 822 obf: bootstrap.bxd._wby
    method_1792(): undefined;

    // 822 obf: bootstrap.bxd._wca
    method_1793(arg0: CoordFine, arg1: boolean): undefined;

    // 822 obf: bootstrap.bxd._wcc
    method_1794(arg0: number): void;

    // 822 obf: bootstrap.bxd._wce
    method_1795(): void;

    // 822 obf: bootstrap.bxd._fyl
    method_1665(): number;

    // 822 obf: bootstrap.bxd._wcf
    method_1796(): number;

    // 822 obf: bootstrap.bxd._vbu
    method_1797(): boolean;

    // 822 obf: bootstrap.bxd._wcg
    method_1798(arg0: number[], arg1: unknown, arg2: unknown): void;

    // 822 obf: bootstrap.bxd._wci
    method_1799(arg0: number[], arg1: unknown, arg2: unknown): void;

    // 822 obf: bootstrap.bxd._wck
    method_1800(arg0: number[], arg1: unknown, arg2: boolean, arg3: unknown): undefined;

    // 822 obf: bootstrap.bxd._lzr
    method_1563(): void;

    // 822 obf: bootstrap.bxd._wcl
    method_1801(arg0: number | undefined): void;

    // 822 obf: bootstrap.bxd._wcp
    method_1802(): void;

    // 822 obf: bootstrap.bxd._wcs
    method_1803(): boolean;

    // 822 obf: bootstrap.bxd._wct
    method_1804(): unknown;

    // 822 obf: bootstrap.bxd._wcu
    method_1805(): number | undefined;
    // 822 obf: bootstrap.bxd._hn
    field_1611: {
        interfaceManager: { method_1806: () => unknown; method_1807: unknown };
        field_1488: {
            method_1505(arg0: typeof Js5ConfigGroup_.field_624.field_614, arg1: number): ObjType | null;
            method_1505(arg0: number, arg1: number): unknown;
        };
        field_1503: unknown;
        field_1612: { method_1681: () => number; getGraphicsDefaults: () => { method_1808: () => unknown } };
        method_1809: () => { method_1608: () => unknown };
        field_236: unknown;
        sceneManager: { method_1810: () => { method_1811: () => { method_1237: unknown } } };
        field_1653: { method_1812: (arg0: unknown) => void };
        field_1654: { method_1813: (arg0: number | undefined) => void };
    };
    // 822 obf: bootstrap.bxd._vxe
    field_1655: { method_1814: (arg0: number | undefined, arg1: boolean, arg2: unknown) => unknown };
    // 822 obf: bootstrap.bxd.slotID
    slotID: number;
    // 822 obf: bootstrap.bxd._beb
    field_1656: unknown;
    // 822 obf: bootstrap.bxd._vxg
    field_1657: unknown;
    // 822 obf: bootstrap.bxd._vxh
    field_1658: string | undefined;
    // 822 obf: bootstrap.bxd._vxj
    field_1659: unknown;
    // 822 obf: bootstrap.bxd._vxk
    field_1660: unknown;
    // 822 obf: bootstrap.bxd._koc
    field_1164: number;
    // 822 obf: bootstrap.bxd._bnf
    tileUnit: number;
    // 822 obf: bootstrap.bxd._vxl
    field_1661: number;
    // 822 obf: bootstrap.bxd._vxn
    field_1662: number;
    // 822 obf: bootstrap.bxd._vxo
    field_1663: Float32Array;
    // 822 obf: bootstrap.bxd._vxp
    field_1664: ArrayQueue;
    // 822 obf: bootstrap.bxd._vxq
    field_1665: number;
    // 822 obf: bootstrap.bxd._fia
    field_1666: number;
    // 822 obf: bootstrap.bxd._vxr
    field_1667: { field_1520: CoordFine; field_1652: number }[];
    // 822 obf: bootstrap.bxd._tzo
    field_1668: number;
    // 822 obf: bootstrap.bxd._vxs
    field_1669: number[];
    // 822 obf: bootstrap.bxd._vxt
    field_1670: number;
    // 822 obf: bootstrap.bxd._vxu
    field_1671: number[];
    // 822 obf: bootstrap.bxd._vxw
    field_1672: number;
    // 822 obf: bootstrap.bxd._vxy
    field_1673: number;
    // 822 obf: bootstrap.bxd._bqs
    field_819: Float32Array;
    // 822 obf: bootstrap.bxd._ftn
    field_1674: Float32Array | number[] | undefined;
    // 822 obf: bootstrap.bxd._fto
    field_1675: Float32Array;
    // 822 obf: bootstrap.bxd._vxz
    field_1676: boolean;
    // 822 obf: bootstrap.bxd._vya
    field_1677: Float32Array;
    // 822 obf: bootstrap.bxd._vyb
    field_1678: HitmarksAndHeadbars;
    // 822 obf: bootstrap.bxd._vyd
    field_1679: { method_1623: () => unknown } | undefined;
    // 822 obf: bootstrap.bxd._vye
    getSharedVertex0: number;
    // 822 obf: bootstrap.bxd._vyf
    field_1680: boolean;
    // 822 obf: bootstrap.bxd._vyg
    getSharedVertex3: boolean;
    // 822 obf: bootstrap.bxd._ftz
    lightSources: PointLightList;
    // 822 obf: bootstrap.bxd._vyi
    field_1681: number;
    // 822 obf: bootstrap.bxd._vyj
    getSharedVertex5: {
        method_1711: () => number;
        method_1712: () => number;
        method_1713: () => number;
        method_1714: () => number;
        method_1715: () => number;
        method_1716: () => number;
        method_1717: () => number;
        method_1718: unknown;
        method_1719: unknown;
        method_1720: unknown;
        method_1721: unknown;
        method_1722: () => number;
        method_1723: unknown;
        method_1724: unknown;
        method_1725: unknown;
        method_1726: () => number;
        method_1727: unknown;
        method_1728: unknown;
        method_1729: unknown;
        method_1730: unknown;
        method_1731: unknown;
        method_1732: unknown;
        method_1733: unknown;
        method_1734: unknown;
        method_1735: unknown;
        method_1665: () => number;
    } | null;
    // 822 obf: bootstrap.bxd._vyk
    getSharedVertex6: Int32Array | null;
    // 822 obf: bootstrap.bxd._vyl
    field_1682: unknown;
    // 822 obf: bootstrap.bxd._vym
    getSharedVertex8: number;
    // 822 obf: bootstrap.bxd._vyn
    getSharedVertex9: number;
    // 822 obf: bootstrap.bxd._ftu
    field_1683: AnimatedModel;
    // 822 obf: bootstrap.bxd._ftw
    field_702: unknown;
    // 822 obf: bootstrap.bxd._qjh
    field_1684: FacingController;
    // 822 obf: bootstrap.bxd._vyp
    field_1685: (
        | {
              method_1529: (arg0: unknown, arg1: number) => void;
              method_1044: () => unknown;
              method_150: () => void;
              method_1535: (arg0: number) => unknown;
              method_1536: () => boolean;
          }
        | undefined
    )[];
    // 822 obf: bootstrap.bxd._vyr
    field_1686: boolean;
    // 822 obf: bootstrap.bxd._vyt
    field_1687: unknown;
    // 822 obf: bootstrap.bxd._wcq
    field_1688: number | undefined;
    // 822 obf: bootstrap.bxd._wcn
    field_1689: number | undefined;
    // 822 obf: bootstrap.bxd._ftr
    field_1690: boolean;
}

// 822 obf: bootstrap.bxd

// Candidate method: _ih = build
// Candidate method: _jd = gatherDrawCommands
// Candidate method: _jk = destroy

// 822 obf: bootstrap.bxd.j
const field_5416 = -1;
// 822 obf: bootstrap.bxd.k
const field_5417 = 5;
// 822 obf: bootstrap.bxd.a
const field_5418 = new Float32Array([0, 1, 0]);
// 822 obf: bootstrap.bxd.b
const field_5419 = new CoordGrid();
// 822 obf: bootstrap.bxd.g
const field_5420 = CoordFine();
// 822 obf: bootstrap.bxd.d
const field_5421 = vec3.create();
// 822 obf: bootstrap.bxd.e
const field_5422 = vec3.create();
// 822 obf: bootstrap.bxd.c
const field_5423 = quat4.create();

// 822 obf: bootstrap.bxd.<init>
// 822 obf: bootstrap.bxd
export const PathingEntity = function PathingEntityInitializer(
    this: PathingEntity,
    arg0: {
        // 822 obf: bootstrap.node
        node: unknown;
        // 822 obf: bootstrap.parent
        parent: unknown;
        // 822 obf: bootstrap._cue
        world: unknown;
        // 822 obf: bootstrap._fvf
        field_234: number;
        // 822 obf: bootstrap.level
        level: number;
        // 822 obf: bootstrap._hn
        field_1611: unknown;
        // 822 obf: bootstrap.slotID
        slotID: number;
    }
): void {
    this.field_1611;
    this.field_1655;
    this.slotID = -1;
    if (arg0.node !== undefined && arg0.parent !== undefined && arg0.world !== undefined && arg0.field_234 !== undefined && arg0.level !== undefined && arg0.field_1611 !== undefined && arg0.slotID !== undefined) {
        BrowserRuntime.method_16(this, Entity, arg0.node, arg0.parent, arg0.world, arg0.field_234, arg0.level);
        this.field_1611 = arg0.field_1611 as {
            interfaceManager: { method_1806: () => unknown; method_1807: unknown };
            field_1488: {
                method_1505(arg0: typeof Js5ConfigGroup_.field_624.field_614, arg1: number): ObjType | null;
                method_1505(arg0: number, arg1: number): unknown;
            };
            field_1503: unknown;
            field_1612: { method_1681: () => number; getGraphicsDefaults: () => { method_1808: () => unknown } };
            method_1809: () => { method_1608: () => unknown };
            field_236: unknown;
            sceneManager: { method_1810: () => { method_1811: () => { method_1237: unknown } } };
            field_1653: { method_1812: (arg0: unknown) => void };
            field_1654: { method_1813: (arg0: number | undefined) => void };
        };
        this.field_1655 = this.field_1611.interfaceManager.method_1806() as {
            method_1814: (arg0: number | undefined, arg1: boolean, arg2: unknown) => unknown;
        };
        this.slotID = arg0.slotID;
    } else {
        throw new Error('1610 ');
    }
    this.field_1656 = undefined;
    this.field_1657 = undefined;
    this.field_1658 = undefined;
    this.field_1659 = undefined;
    this.field_1660 = (class_140 as ((arg0: { entity: PathingEntity }) => class_140) & typeof class_140)({
        entity: this
    });
    this.field_1164 = 0;
    this.tileUnit = 1;
    this.field_1661 = 0;
    this.field_1662 = 0;
    this.field_1663 = new Float32Array(4);
    this.field_1664 = new ArrayQueue(false);
    this.field_1665 = 10;
    this.field_1666 = 0;
    this.field_1667 = new Array<{ field_1520: CoordFine; field_1652: number }>();
    this.field_1668;
    this.field_1669 = [0, 0, 0];
    this.field_1670 = -1;
    this.field_1671 = [0, 0, 0];
    this.field_1672 = -1;
    this.field_1673 = 0;
    this.field_819 = mat3_.create();
    this.field_1674 = undefined;
    this.field_1675 = mat4.create();
    this.field_1676 = false;
    this.field_1677 = mat4.create();
    this.field_1678 = new (HitmarksAndHeadbars as (new (arg0: unknown) => HitmarksAndHeadbars) & typeof HitmarksAndHeadbars)(
        this.field_1611
    );
    this.field_1679 = undefined;
    this.getSharedVertex0 = field_5416;
    this.field_1680 = false;
    this.getSharedVertex3 = true;
    this.lightSources = new PointLightList(undefined, PointLightConstants.field_403);
    this.field_1681 = -1;
    this.getSharedVertex5 = null;
    this.getSharedVertex6 = null;
    this.field_1682 = undefined;
    this.getSharedVertex8 = 0;
    this.getSharedVertex9 = 0;
    this.field_1683 = new (
        AnimatedModel as (new (
            arg0: { method_1505: (arg0: number, arg1: number) => unknown },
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
    )(this.field_1611.field_1488, this.field_1611.field_1503, undefined, undefined, this.method_1504, this, undefined);
    this.field_702 = null;
    this.field_1684 = (FacingController as ((arg0: unknown) => FacingController) & typeof FacingController)(this.field_1611);
    this.field_1685 = new Array<
        | {
              method_1529: (arg0: unknown, arg1: number) => void;
              method_1044: () => unknown;
              method_150: () => void;
              method_1535: (arg0: number) => unknown;
              method_1536: () => boolean;
          }
        | undefined
    >(EffectAnimConstants.field_1583);
    this.method_1609(SequenceConstants.field_1485 * SequenceConstants.field_1486);
    this.method_1645(new Capsule({ empty: true }));
    this.method_1756(CoordFine(0, 0, 0, 0));
    this.field_1686 = true;
    this.field_1687 = null;
    this.field_1688;
    this.field_1689;
    this.field_1690 = false;
} as {
    // 822 obf: bootstrap.bxd.<init>
    new (arg0: {
        // 822 obf: bootstrap.node
        node: unknown;
        // 822 obf: bootstrap.parent
        parent: unknown;
        // 822 obf: bootstrap._cue
        world: unknown;
        // 822 obf: bootstrap._fvf
        field_234: number;
        // 822 obf: bootstrap.level
        level: number;
        // 822 obf: bootstrap._hn
        field_1611: unknown;
        // 822 obf: bootstrap.slotID
        slotID: number;
    }): PathingEntity;

    // 822 obf: bootstrap.bxd.<init>
    (
        this: PathingEntity,
        arg0: {
            // 822 obf: bootstrap.node
            node: unknown;
            // 822 obf: bootstrap.parent
            parent: unknown;
            // 822 obf: bootstrap._cue
            world: unknown;
            // 822 obf: bootstrap._fvf
            field_234: number;
            // 822 obf: bootstrap.level
            level: number;
            // 822 obf: bootstrap._hn
            field_1611: unknown;
            // 822 obf: bootstrap.slotID
            slotID: number;
        }
    ): void;
    // 822 obf: bootstrap.bxd.prototype
    prototype: Pick<
        PathingEntity,
        | 'field_1651'
        | 'method_1736'
        | 'method_1737'
        | 'method_1738'
        | 'method_1579'
        | 'method_1111'
        | 'method_1580'
        | 'method_1113'
        | 'method_1582'
        | 'method_1585'
        | 'method_1739'
        | 'getDisplayName'
        | 'method_1740'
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
        | 'method_1609'
        | 'method_1758'
        | 'method_1504'
        | 'method_1759'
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
        | 'method_1611'
        | 'method_1612'
        | 'method_1613'
        | 'method_1615'
        | 'method_1614'
        | 'method_1595'
        | 'method_1772'
        | 'method_1773'
        | 'method_1774'
        | 'method_1775'
        | 'method_1776'
        | 'method_1529'
        | 'method_150'
        | 'method_1777'
        | 'method_1778'
        | 'method_1779'
        | 'method_1650'
        | 'method_334'
        | 'mainDraw'
        | 'method_1780'
        | 'method_1781'
        | 'method_1782'
        | 'method_1783'
        | 'method_1784'
        | 'method_1785'
        | 'method_1786'
        | 'method_1176'
        | 'method_1787'
        | 'method_1788'
        | 'method_1789'
        | 'method_1790'
        | 'method_1791'
        | 'method_1792'
        | 'method_1793'
        | 'method_1794'
        | 'method_1795'
        | 'method_1665'
        | 'method_1796'
        | 'method_1797'
        | 'method_1798'
        | 'method_1799'
        | 'method_1800'
        | 'method_1563'
        | 'method_1801'
        | 'method_1802'
        | 'method_1803'
        | 'method_1804'
        | 'method_1805'
    >;
};
BrowserRuntime.method_15(Entity, PathingEntity);

// 822 obf: bootstrap.bxd._vyu
if (!Reflect.set(PathingEntity.prototype, 'field_1651', field_5416)) {
    throw new TypeError('Cannot write property field_1651');
}
// 822 obf: bootstrap.bxd
class PathingEntityMethods {
    // 822 obf: bootstrap.bxd._vyv
    method_1736(this: PathingEntity): unknown {
        return this.field_1611;
    }

    // 822 obf: bootstrap.bxd._ilr
    method_1737(this: PathingEntity): number {
        return this.slotID;
    }

    // 822 obf: bootstrap.bxd._hjj
    method_1738(): undefined {
        return undefined;
    }

    // 822 obf: bootstrap.bxd._odu
    method_1579(): null {
        return null;
    }

    // 822 obf: bootstrap.bxd._kfh
    method_1111(): null {
        return null;
    }

    // 822 obf: bootstrap.bxd._ody
    method_1580(): null {
        return null;
    }

    // 822 obf: bootstrap.bxd._kfk
    method_1113(): null {
        return null;
    }

    // 822 obf: bootstrap.bxd._prp
    method_1582(arg0?: unknown): void {}

    // 822 obf: bootstrap.bxd._prq
    method_1585(): void {}

    // 822 obf: bootstrap.bxd._oec
    method_1739(arg0?: unknown, arg1?: unknown): undefined {
        return undefined;
    }

    // 822 obf: bootstrap.bxd._fif
    getDisplayName(this: PathingEntity): unknown {
        return this.field_1656;
    }

    // 822 obf: bootstrap.bxd._fig
    method_1740(this: PathingEntity, arg0: string): void {
        this.field_1656 = arg0;
    }

    // 822 obf: bootstrap.bxd._vyx
    method_1741(this: PathingEntity): unknown {
        return this.field_1657;
    }

    // 822 obf: bootstrap.bxd._vyz
    method_1742(this: PathingEntity, arg0: unknown): void {
        this.field_1657 = arg0;
    }

    // 822 obf: bootstrap.bxd._vzb
    method_1743(this: PathingEntity, arg0: string): void {
        this.field_1658 = arg0;
    }

    // 822 obf: bootstrap.bxd._vzd
    method_1744(this: PathingEntity, arg0: unknown): void {
        this.field_1659 = arg0;
    }

    // 822 obf: bootstrap.bxd._vzf
    method_1745(this: PathingEntity, arg0: boolean): string | undefined {
        let var1 = '';
        if (this.field_1658 !== undefined) {
            var1 = this.field_1658;
        }
        if (arg0) {
            var1 += this.field_1656;
        } else {
            var1 += this.field_1657;
        }
        if (this.field_1659 !== undefined) {
            var1 += this.field_1659;
        }
        return var1;
    }

    // 822 obf: bootstrap.bxd._vzh
    method_1746(this: PathingEntity): unknown {
        return this.field_1660;
    }

    // 822 obf: bootstrap.bxd._vzj
    method_1747(this: PathingEntity): number {
        return this.field_1164;
    }

    // 822 obf: bootstrap.bxd._vzk
    method_1748(this: PathingEntity, arg0: number): void {
        this.field_1164 = arg0;
    }

    // 822 obf: bootstrap.bxd._ubq
    method_1749(this: PathingEntity): number {
        return this.tileUnit;
    }

    // 822 obf: bootstrap.bxd._vzm
    method_1750(this: PathingEntity, arg0?: unknown): void {
        this.field_1663[3] = 1;
    }

    // 822 obf: bootstrap.bxd._vzn
    method_1751(this: PathingEntity, arg0: number): void {
        this.field_1663[3] = -1;
        this.field_1661 = Date.now();
        this.field_1662 = arg0;
    }

    // 822 obf: bootstrap.bxd._vaw
    method_1752(): number {
        return PlayerGroupMembershipStatus.field_1636;
    }

    // 822 obf: bootstrap.bxd._vau
    method_1753(): boolean {
        return false;
    }

    // 822 obf: bootstrap.bxd._vzp
    method_1754(this: PathingEntity, arg0: Packet, arg1: number): undefined {
        if (arg1 === 0) {
            return;
        }
        const var1 = arg0.getPos();
        let var2 = undefined;
        let var3 = 0;
        if (this.field_1664.method_481() === 0) {
            var2 = this.method_1739(arg0, undefined);
            var3 = arg0.getPos() - var1;
        }
        if (var2 !== undefined || this.field_1664.method_481() !== 0) {
            const var4 = new Packet(undefined, arg0.getData().slice(var1, var1 + arg1)) as Packet & {
                state: undefined;
            };
            var4.state = var2;
            var4.setPos(var3);
            this.field_1664.method_1400(var4);
            arg0.setPos(var1 + arg1);
        }
    }

    // 822 obf: bootstrap.bxd._vzr
    method_1755(this: PathingEntity, arg0: number): { field_1520: CoordFine; field_1652: number } {
        return this.field_1667[arg0];
    }

    // 822 obf: bootstrap.bxd._vzt
    method_1756(this: PathingEntity, arg0: CoordFine, arg1?: number): void {
        if (this.field_1666 < this.field_1665) {
            this.field_1666++;
        } else {
            for (let var1 = 0; var1 < this.field_1666 - 1; var1++) {
                this.field_1667[var1] = this.field_1667[var1 + 1];
            }
        }
        (this.field_1667[this.field_1666 - 1] as
            { field_1520: CoordFine; field_1652: number } | { field_1520: CoordFine; field_1652: number | undefined }) = {
            field_1520: CoordFine(arg0),
            field_1652: arg1
        };
        this.method_1563();
    }

    // 822 obf: bootstrap.bxd._vzv
    method_1757(this: PathingEntity): void {
        this.field_1667.splice(0, 1);
        this.field_1666--;
        if (this.getSharedVertex8 > 0) {
            this.getSharedVertex8--;
        }
    }

    // 822 obf: bootstrap.bxd._cbb
    method_1609(this: PathingEntity, arg0: number): void {
        this.field_1668 = arg0;
        this.field_1684.method_1609(arg0);
    }

    // 822 obf: bootstrap.bxd._vzw
    method_1758(
        this: PathingEntity,
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: number
    ): void {
        const var1 = this.field_1611.field_1612.method_1681();
        this.field_1669[0] = arg0 * MapConstants.field_1133;
        this.field_1669[2] = arg1 * MapConstants.field_1133;
        this.field_1671[0] = arg2 * MapConstants.field_1133;
        this.field_1671[2] = arg3 * MapConstants.field_1133;
        this.field_1670 = arg4 + var1;
        this.field_1672 = arg5 + var1;
        this.field_1673 = arg6;
        let var2: Float32Array;
        if (this.field_1666 === 0) {
            this.method_347(field_5421);
            var2 = field_5421;
        } else {
            var2 = this.field_1667[this.field_1667.length - 1].field_1520.field_1460;
            this.field_1667.splice(0, this.field_1667.length - 1);
            this.field_1666 = 1;
        }
        this.field_1669[0] += var2[0];
        this.field_1669[2] += var2[2];
        this.field_1671[0] += var2[0];
        this.field_1671[2] += var2[2];
        this.getSharedVertex8 = 0;
    }

    // 822 obf: bootstrap.bxd._jb
    method_1504(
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
            if (this.field_1611 === undefined) {
                return;
            }
            const var1 = this.field_1611.method_1809();
            if (var1.method_1608() !== this) {
                return;
            }
        }
        const var2 = (
            SoundSystem.method_1498 as ((
                arg0: number,
                arg1: number,
                arg2: number,
                arg3: number,
                arg4: number,
                arg5: PathingEntity,
                arg6: number,
                arg7: { field_1413: number; maxDistance: number },
                arg8: number[],
                arg9: number,
                arg10: number
            ) => { method_1294: () => number } | undefined) &
                typeof SoundSystem.method_1498
        )(
            SoundType.field_1453,
            arg0,
            arg1,
            arg3 != -1 ? (arg2 * arg3) / 100 : arg2,
            SubBussType.field_1442,
            this,
            arg4 > 0 ? SoundShape.field_1427 : SoundShape.field_1431,
            {
                field_1413: 0,
                maxDistance: arg4
            },
            (this.method_1355() as { method_1671: () => number[] }).method_1671(),
            this.method_1630(),
            arg8
        );
        if (var2 !== undefined) {
            (var2 as typeof var2 & { start: () => void }).start();
            (this.method_1670 as ((arg0: unknown) => void) & typeof this.method_1670)(var2);
        }
    }

    // 822 obf: bootstrap.bxd._vzz
    method_1759(this: PathingEntity): HitmarksAndHeadbars {
        return this.field_1678;
    }

    // 822 obf: bootstrap.bxd._wab
    method_1760(this: PathingEntity): AnimatedModel {
        return this.field_1683;
    }

    // 822 obf: bootstrap.bxd._wad
    method_1761(this: PathingEntity): unknown {
        if ((this as PathingEntity & { method_1815: unknown }).method_1815 === undefined || !(this as PathingEntity & { method_1815: () => unknown }).method_1815()) {
            return this.field_1679;
        }
    }

    // 822 obf: bootstrap.bxd._waf
    method_1762(this: PathingEntity, arg0: { method_1623: () => unknown } | undefined): void {
        this.field_1679 = arg0;
    }

    // 822 obf: bootstrap.bxd._wah
    method_1763(this: PathingEntity): number {
        return this.getSharedVertex0;
    }

    // 822 obf: bootstrap.bxd._wai
    method_1764(this: PathingEntity, arg0: number): void {
        this.getSharedVertex0 = arg0;
    }

    // 822 obf: bootstrap.bxd._oeq
    method_1765(): number {
        return field_5416;
    }

    // 822 obf: bootstrap.bxd._wak
    method_1766(this: PathingEntity): boolean {
        return this.field_1680;
    }

    // 822 obf: bootstrap.bxd._wam
    method_1767(this: PathingEntity, arg0: boolean): void {
        this.field_1680 = arg0;
    }

    // 822 obf: bootstrap.bxd._ocy
    method_1768(): null {
        return null;
    }

    // 822 obf: bootstrap.bxd._wao
    method_1769(this: PathingEntity, arg0: number): void {
        this.field_1681 = arg0;
        this.getSharedVertex5 = null;
    }

    // 822 obf: bootstrap.bxd._odi
    method_1770(this: PathingEntity): number {
        return this.field_1681;
    }

    // 822 obf: bootstrap.bxd._waq
    method_1771(this: PathingEntity): unknown {
        return this.getSharedVertex5;
    }

    // 822 obf: bootstrap.bxd._cbe
    method_1611(this: PathingEntity, arg0: number | undefined): void {
        this.field_1684.method_1611(arg0);
    }

    // 822 obf: bootstrap.bxd._cbf
    method_1612(this: PathingEntity, arg0: unknown): void {
        this.field_1684.method_1612(arg0);
    }

    // 822 obf: bootstrap.bxd._cbh
    method_1613(this: PathingEntity, arg0: number, arg1: number): void {
        this.field_1684.method_1613(arg0, arg1);
    }

    // 822 obf: bootstrap.bxd._cbk
    method_1615(this: PathingEntity, arg0: number): void {
        this.field_1684.method_1615(arg0);
    }

    // 822 obf: bootstrap.bxd._cbj
    method_1614(this: PathingEntity, arg0: number | undefined): void {
        this.field_1684.method_1614(arg0);
    }

    // 822 obf: bootstrap.bxd._cbx
    method_1595(this: PathingEntity): number {
        return this.field_1684.method_1595();
    }

    // 822 obf: bootstrap.bxd._war
    method_1772(
        this: PathingEntity,
        arg0: number
    ):
        | {
              method_1529: (arg0: unknown, arg1: number) => void;
              method_1044: () => unknown;
              method_150: () => void;
              method_1535: (arg0: number) => unknown;
              method_1536: () => boolean;
          }
        | undefined {
        return this.field_1685[arg0];
    }

    // 822 obf: bootstrap.bxd._wat
    method_1773(
        this: PathingEntity,
        arg0: {
            // 822 obf: bootstrap._ih
            method_1529: (arg0: unknown, arg1: number) => void;

            // 822 obf: bootstrap._ic
            method_1044: () => unknown;

            // 822 obf: bootstrap._jk
            method_150: () => void;

            // 822 obf: bootstrap._jp
            method_1535: (arg0: number) => unknown;

            // 822 obf: bootstrap._jo
            method_1536: () => boolean;
        },
        arg1: number
    ): void {
        if (arg1 < 0 || arg1 >= EffectAnimConstants.field_1583) {
            throw new Error('1611 ' + arg1);
        }
        this.field_1685[arg1] = arg0;
    }

    // 822 obf: bootstrap.bxd._wau
    method_1774(this: PathingEntity): void {
        this.getSharedVertex5 = null;
        this.field_1682 = undefined;
        this.field_1683.method_1552();
    }

    // 822 obf: bootstrap.bxd._waw
    method_1775(this: PathingEntity, arg0: number): void {
        for (let var1 = 0; var1 < this.field_1685.length; var1++) {
            if (this.field_1685[var1] !== undefined) {
                this.field_1685[var1]!.method_1529(arg0, this.getSharedVertex8);
                if (this.field_1685[var1]!.method_1044()) {
                    this.field_1685[var1]!.method_150();
                    this.field_1685[var1] = undefined;
                }
            }
        }
    }

    // 822 obf: bootstrap.bxd._way
    method_1776(this: PathingEntity): void {
        let var1 = this.field_1664.method_1402();
        while (var1 !== undefined) {
            (var1 as typeof var1 & { state: unknown }).state = this.method_1739(var1, (var1 as typeof var1 & { state: unknown }).state);
            if ((var1 as typeof var1 & { state: unknown }).state === undefined) {
                this.field_1664.method_1401();
                var1 = this.field_1664.method_1402();
            } else {
                break;
            }
        }
    }

    // 822 obf: bootstrap.bxd._ih
    method_1529(this: PathingEntity): boolean {
        const var1 = this.field_1611.field_1612.method_1681();
        this.getSharedVertex0 = field_5416;
        if (this.method_1652()) {
            this.getSharedVertex0 = this.method_1765();
        }
        const var2 = this.method_1579();
        const var3 = this.method_1111();
        if (var2 === undefined) {
            return true;
        }
        if (var2 === null) {
            return false;
        }
        const var4 = this.field_1683.method_1541();
        const var5 = var4 !== null && var4.method_570();
        if (var5) {
            this.method_1582(var4);
        }
        const var6 = this.field_1683.method_1542();
        if (this.getSharedVertex5 === null && this.method_1770() !== -1) {
            this.getSharedVertex5 = this.field_1611.field_1488.method_1505(Js5ConfigGroup_.field_636.field_614, this.method_1770()) as {
                method_1711: () => number;
                method_1712: () => number;
                method_1713: () => number;
                method_1714: () => number;
                method_1715: () => number;
                method_1716: () => number;
                method_1717: () => number;
                method_1718: unknown;
                method_1719: unknown;
                method_1720: unknown;
                method_1721: unknown;
                method_1722: () => number;
                method_1723: unknown;
                method_1724: unknown;
                method_1725: unknown;
                method_1726: () => number;
                method_1727: unknown;
                method_1728: unknown;
                method_1729: unknown;
                method_1730: unknown;
                method_1731: unknown;
                method_1732: unknown;
                method_1733: unknown;
                method_1734: unknown;
                method_1735: unknown;
                method_1665: () => number;
            } | null;
            if (this.getSharedVertex5 === null) {
                return false;
            }
            this.method_1777();
        }
        const var7 = (
            this.field_1683.method_1529 as ((arg0: number, arg1: unknown, arg2: unknown, arg3: typeof var3) => boolean) &
                typeof this.field_1683.method_1529
        )(var1, this.field_1611.field_236, var2, var3);
        const var8 = this.field_1683.method_1541() !== null || this.field_1683.method_1543();
        if (!var8) {
            this.method_1585();
        } else {
            this.method_1582(var6);
        }
        this.method_1775(var1);
        if (this.field_1679 !== undefined && Date.now() > (this.field_1679.method_1623() as number)) {
            this.field_1679 = undefined;
        }
        if (!var7) {
            return false;
        }
        return true;
    }

    // 822 obf: bootstrap.bxd._jk
    method_150(this: PathingEntity): void {
        this.method_1667();
        (this as PathingEntity & { method_1552: () => void }).method_1552();
        this.field_1683.method_150();
        this.field_702 = null;
        for (let var1 = 0; var1 < this.field_1685.length; var1++) {
            if (this.field_1685[var1] !== undefined) {
                this.field_1685[var1]!.method_150();
                this.field_1685[var1] = undefined;
            }
        }
        (this.method_1355() as { method_1816: () => void }).method_1816();
    }

    // 822 obf: bootstrap.bxd._waz
    method_1777(this: PathingEntity): void {
        const var1 = this.field_1683.method_1537();
        if (this.getSharedVertex5 !== null && this.getSharedVertex5.method_1711() !== -1 && (var1 === null || !var1.method_1526())) {
            this.field_1683.method_1551(this.getSharedVertex5.method_1711(), true);
        }
        if (this.getSharedVertex5 !== null && this.getSharedVertex5.method_1711() === -1) {
            this.field_1683.field_1505 = null;
        }
    }

    // 822 obf: bootstrap.bxd._wbb
    method_1778(this: PathingEntity, arg0: number): boolean {
        return this.field_1670 > arg0 || this.field_1672 > arg0;
    }

    // 822 obf: bootstrap.bxd._wbc
    method_1779(this: PathingEntity, arg0: unknown, arg1: Float32Array, arg2: unknown, arg3: unknown, arg4: number): undefined {
        if (arg0 !== null && (arg0 === undefined || this.method_1651(arg0))) {
            const var1 = this.field_1683.method_1549();
            if (var1 === null || var1 === undefined || ((this as PathingEntity & { method_1817: unknown }).method_1817 !== undefined && (this as PathingEntity & { method_1817: () => boolean }).method_1817() === true)) {
                this.method_1653(false);
                return;
            }
            if ((this.method_1634() as { method_1818: () => unknown }).method_1818()) {
                this.method_1653(false);
                return;
            }
            if (var1.method_949() === 0) {
                this.method_1653(false);
                return;
            }
            if (this.field_1674 !== undefined) {
                mat4.method_227(arg1, this.field_1674, this.field_1675);
                this.field_1676 = true;
            } else {
                this.field_1676 = false;
            }
            const var2 = this.field_1676 ? this.field_1675 : arg1;
            mat4.method_246(var2, this.field_819);
            this.field_702 = this.method_1797() ? this.field_1683.method_1557(arg4, this.getSharedVertex8) : null;
            if (this.field_1683.method_1541() === null && !this.field_1683.method_1543() && !this.method_1778(arg4)) {
                this.getSharedVertex6 = null;
                this.field_1682 = undefined;
            }
            this.field_1683.method_1560(var2);
            const var3 = this.method_1644();
            if (var3 !== undefined) {
                const var4 = (this.method_1634() as { method_1819: () => unknown }).method_1819();
                const var5 = (
                    this.method_1355() as {
                        method_1820: () => {
                            method_638: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: {} | null) => unknown;
                        };
                    }
                )
                    .method_1820()
                    .method_638(arg3, arg2, (var4 as { width: unknown }).width, (var4 as { height: unknown }).height, var3);
                (this.method_1647 as ((arg0: typeof var5) => void) & typeof this.method_1647)(var5);
                if (var5) {
                    (this.method_1634() as { method_1821: (arg0: PathingEntity) => void }).method_1821(this);
                }
            }
            if (this.field_1663[3] < 0) {
                this.field_1663[3] = Math.min(0, -(1 - (Date.now() - this.field_1661) / this.field_1662));
            }
            this.method_1650();
            this.method_1653(true);
        } else if (!this.method_1652()) {
            return;
        }

        if (this.getSharedVertex3) {
            this.method_1791(arg4);
        }
        if (this.field_1686) {
            this.method_1792();
        }
        if (arg0 !== undefined) {
            if (this.getSharedVertex0 === field_5416 || this.field_1680) {
                this.method_1655(false);
                return;
            }
            const var6 = EffectManager.getEffectState();
            const var7 = var6!.method_285(EffectId.field_384);
            if (var7) {
                const var8 = var6!.method_212(EffectId.field_384);
                let var9 = var8.field_556;
                if (this.field_1611 !== undefined) {
                    const var10 = this.field_1611.method_1809();
                    if (var10.method_1608() === this) {
                        var9 = var8.field_554;
                    }
                }
                if (var8.method_427() < var9) {
                    this.method_1655(false);
                    return;
                }
            }
            this.method_1655(true);
        }
    }

    // 822 obf: bootstrap.bxd._ji
    method_1650(this: PathingEntity): void | undefined {
        let var1 = 0;
        if (this.field_1683 !== null) {
            if (this.field_1683.method_739()) {
                this.method_1649(DrawableSortFlags.field_1502);
                return;
            }
            if (this.field_1683.method_1545() !== null) {
                var1 |= DrawableSortFlags.field_1501;
            }
        }
        if (this.field_1663[3] < 0) {
            this.method_1649(DrawableSortFlags.field_1502);
            return;
        }
        const var2 = this.field_1683.method_1549();
        if (var2 !== null && var2 !== undefined) {
            if (var2.method_954()) {
                var1 |= DrawableSortFlags.field_1501;
            }
            if (var2.method_955()) {
                var1 |= DrawableSortFlags.field_1499;
            }
            this.method_1649(var1);
        }
    }

    // 822 obf: bootstrap.bxd._jd
    method_334(this: PathingEntity, arg0: DrawableQueueManager, arg1: unknown, arg2: Float32Array, arg3: unknown, arg4?: number): void {
        const var1 = EffectManager.getEffectState();
        const var2 = var1!.method_212(EffectId.field_383);
        const var3 = var1!.method_285(EffectId.field_384);
        const var4 = this.lightSources.method_517() > 0 && !var3 && var2.isEnabled();
        if (var4) {
            (var2 as { method_522: (arg0: PointLightList) => void }).method_522(this.lightSources);
        }
        let var5: Float32Array | undefined = undefined;
        if (this.field_1663[3] < 0) {
            var5 = this.field_1663;
        }
        (
            this.field_1683.method_1549() as ReturnType<typeof this.field_1683.method_1549> & {
                method_334: (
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
        ).method_334(arg0, arg3, arg1, this.field_1676 ? this.field_1675 : arg2, this.field_819, this.field_702, false, arg4, var5);
        arg0.setDrawGathering(RenderPassType.field_127, false);
        if (!var3 && (arg4 === undefined || arg4 === AlphaMode.field_59)) {
            (this.field_1683.method_1561 as ((arg0_2: typeof arg0, arg1_2: typeof arg1) => void) & typeof this.field_1683.method_1561)(
                arg0,
                arg1
            );
        }
        arg0.decreaseDrawCount(RenderPassType.field_127);
        if (var4) {
            var2.method_523();
        }
    }

    // 822 obf: bootstrap.bxd._jf
    mainDraw(this: PathingEntity, arg0: unknown, arg1: Float32Array, arg2: unknown, arg3?: number): void {
        const var1 = EffectManager.getEffectState();
        const var2 = var1!.method_212(EffectId.field_383);
        const var3 = var1!.method_285(EffectId.field_384);
        const var4 = this.lightSources.method_517() > 0 && !var3 && var2.isEnabled();
        if (var4) {
            (var2 as { method_522: (arg0: PointLightList) => void }).method_522(this.lightSources);
        }
        const var5 = this.field_1683.method_1549();
        let var6: Float32Array | undefined = undefined;
        if ((this as PathingEntity & { fadeIn: number }).fadeIn < 0) {
            var6 = this.field_1663;
        }
        (
            var5 as typeof var5 & {
                method_601: (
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
        ).method_601(arg2, arg0, this.field_1676 ? this.field_1675 : arg1, this.field_819, this.field_702, false, arg3, var6);
        if (!var3 && !var1!.method_285(EffectId.field_127) && (arg3 === undefined || arg3 === AlphaMode.field_59)) {
            this.field_1683.method_1562(arg0);
        }
        if (var4) {
            var2.method_523();
        }
    }

    // 822 obf: bootstrap.bxd._wbd
    method_1780(this: PathingEntity, arg0: number): void {
        const var1 = arg0 - this.tileUnit;
        if (var1 !== 0) {
            const var2 = this.method_1355();
            (var2 as { method_251: (arg0: Float32Array<ArrayBufferLike>) => void }).method_251(field_5421);
            field_5421[0] += (var1 * MapConstants.field_1133) / 2;
            field_5421[2] += (var1 * MapConstants.field_1133) / 2;
            (var2 as { method_1822: (arg0: Float32Array<ArrayBufferLike>) => void }).method_1822(field_5421);
            this.tileUnit = arg0;
            this.field_1686 = true;
        }
    }

    // 822 obf: bootstrap.bxd._wbf
    method_1781(this: PathingEntity, arg0: CoordGrid, arg1: boolean): void {
        (this.method_1355() as { method_251: (arg0: Float32Array<ArrayBufferLike>) => void }).method_251(field_5421);
        let var1 = 0;
        if (!arg1) {
            var1 = this.tileUnit / 2;
        }
        arg0.level = this.method_1630();
        arg0.x = Math.floor(field_5421[0] / MapConstants.field_1133 - var1);
        arg0.field_1519 = Math.floor(field_5421[2] / MapConstants.field_1133 - var1);
    }

    // 822 obf: bootstrap.bxd._wbh
    method_1782(this: PathingEntity, arg0: CoordGrid): void {
        if (this.field_1666 < 1) {
            this.method_1781(arg0, false);
        } else {
            const var1 = this.tileUnit / 2;
            const var2 = this.method_1755(this.field_1666 - 1);
            arg0.level = var2.field_1520.level;
            arg0.x = Math.floor(var2.field_1520.field_1460[0] / MapConstants.field_1133 - var1);
            arg0.field_1519 = Math.floor(var2.field_1520.field_1460[2] / MapConstants.field_1133 - var1);
        }
    }

    // 822 obf: bootstrap.bxd._fdx
    method_1783(this: PathingEntity, arg0: CoordFine): void {
        arg0.level = this.method_1630();
        (this.method_1355() as { method_251: (arg0: unknown) => void }).method_251(arg0.field_1460);
    }

    // 822 obf: bootstrap.bxd._wbj
    method_1784(this: PathingEntity, arg0: CoordFine): void {
        if (this.field_1666 < 1) {
            this.method_1783(arg0);
        } else {
            const var1 = this.method_1755(this.field_1666 - 1);
            arg0.set(var1.field_1520);
        }
    }

    // 822 obf: bootstrap.bxd._wbl
    method_1785(this: PathingEntity): number {
        if (this.field_1666 < 1) {
            return MoveSpeed.field_1644;
        } else {
            const var1 = this.method_1755(this.field_1666 - 1);
            return var1.field_1652;
        }
    }

    // 822 obf: bootstrap.bxd._wbn
    method_1786(this: PathingEntity, arg0: number[]): void {
        (this.method_1355() as { method_251: (arg0: number[]) => void }).method_251(arg0);
        arg0[1] += 1024;
    }

    // 822 obf: bootstrap.bxd._wbo
    method_1176(this: PathingEntity): boolean {
        let var1: number | undefined = undefined;

        const var2 = this.field_1611.sceneManager.method_1810();
        if (var2 === null) {
            return false;
        }
        const var3 = this.method_1355();
        if (!(var3 as { method_1823: () => unknown }).method_1823()) {
            const var4 = var2.method_1811();
            (var4.method_1237 as (arg0: unknown) => void)(var3);
            this.method_1629(var4);
            this.method_1635(var2);
            if (this.slotID === (this.field_1611.method_1809() as { method_1608: () => unknown } & { method_1737: () => number }).method_1737() && (this.field_1611.method_1809() as { method_1608: () => unknown } & { method_1824: () => unknown }).method_1824()) {
                this.field_1611.field_1653.method_1812(this.field_1611.field_1612.getGraphicsDefaults().method_1808());
                (this.field_1611.method_1809() as { method_1608: () => unknown } & { method_1825: (arg0: boolean) => void }).method_1825(
                    false
                );
            }
        }
        const var5 = this.field_1611.field_1612.method_1681();
        if (this.method_1778(var5)) {
            if (this.getSharedVertex6 !== null && !this.field_1683.method_1543()) {
                this.field_1683.method_1550(this.getSharedVertex6[0], 0, this.field_1682);
            }
            if (this.field_1683.method_1543()) {
                this.field_1670++;
                this.field_1672++;
                this.getSharedVertex9++;
                return false;
            }
        }
        if (this.field_1670 > var5) {
            this.method_1789(this.field_1669, this.field_1670, this.field_1673, var5, false);
            return true;
        }
        if (this.field_1672 > var5) {
            this.method_1789(this.field_1671, this.field_1672, this.field_1673, var5, true);
            return true;
        }
        let var6 = MoveSpeed.field_1644;
        const var7 = field_5421;
        if (this.field_1666 > 0) {
            const var8 = this.field_1683.method_1541();
            if (var8 !== null && !(var8 as typeof var8 & { method_1535: (arg0: number) => unknown }).method_1535(this.getSharedVertex8)) {
                this.getSharedVertex9++;
                return false;
            }
            for (let var9 = 0; var9 < this.field_1685.length; var9++) {
                if (this.field_1685[var9] !== undefined && !this.field_1685[var9]!.method_1535(this.getSharedVertex8)) {
                    this.getSharedVertex9++;
                    return false;
                }
            }
            const var10 = field_5422;
            (var3 as { method_251: (arg0: Float32Array<ArrayBufferLike>) => void }).method_251(var7);
            const var11 = this.method_1755(0);
            const var12 = var11.field_1520.field_1460;
            (vec3.method_226 as ((arg0: typeof var12, arg1: typeof var7, arg2: typeof var10) => number[]) & typeof vec3.method_226)(
                var12,
                var7,
                var10
            );
            var6 = var11.field_1652;
            if (var11.field_1520.level !== this.method_1630() || Math.abs(var10[0]) > MapConstants.field_1133 * 2 || Math.abs(var10[2]) > MapConstants.field_1133 * 2) {
                const var13 = this.method_1755(this.field_1666 - 1);
                this.method_1793(var13.field_1520, true);
                this.method_1757();
                return true;
            }
            var1 = AngleUtils_.method_1592(var10[0], var10[2]);
            if (var10[0] !== 0 || var10[2] !== 0) {
                this.method_1614(var1);
            }
            let var14 = MapConstants.field_1133 / 32;
            const var15 = false;
            let var16 = true;
            if ((this as PathingEntity & { field_1691: unknown }).field_1691 !== undefined && (this as PathingEntity & { field_1691: unknown }).field_1691 !== null) {
                var16 = (this as PathingEntity & { field_1691: { field_1692: boolean } }).field_1691.field_1692;
            }
            if (var16) {
                if (!var15) {
                    if (this.field_1666 > 3) {
                        var14 = MapConstants.field_1133 / 16;
                    } else if (this.field_1666 > 2) {
                        var14 = MapConstants.field_1133 / 32 + MapConstants.field_1133 / 64;
                    }
                }
            } else if (!var15) {
                if (this.field_1666 > 2) {
                    var14 = MapConstants.field_1133 / 16;
                } else if (this.field_1666 > 1) {
                    var14 = MapConstants.field_1133 / 32 + MapConstants.field_1133 / 64;
                }
            }

            if (var6 === MoveSpeed.field_1645) {
                var14 /= 2;
            } else if (var6 === MoveSpeed.field_1647) {
                var14 *= 2;
            }

            if (this.getSharedVertex9 > 0) {
                var14 = MapConstants.field_1133 / 16;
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

            (var3 as { method_1822: (arg0: Float32Array<ArrayBufferLike>) => void }).method_1822(var7);
            if (var7[0] === var12[0] && var7[2] === var12[2]) {
                this.method_1757();
            }
            this.getSharedVertex3 = true;
            this.field_1686 = true;
        } else {
            this.getSharedVertex9 = 0;
        }
        if (this.getSharedVertex5 !== null) {
            this.method_1790(var6, var1);
        }
        if (this.getSharedVertex6 !== null && !this.field_1683.method_1543()) {
            if (this.field_1683.method_1550(this.getSharedVertex6[MoveSpeed.method_1704(var6)], 0, this.field_1682) !== null) {
                this.getSharedVertex8 = this.field_1666;
            }
        }
        (var3 as { method_1826: (arg0: number) => void }).method_1826(this.method_1661(0, 0, true) + field_5417);
        if (this.field_1625 === false) {
            return true;
        }
        this.method_1795();
        return true;
    }

    // 822 obf: bootstrap.bxd._wbp
    method_1787(this: PathingEntity): undefined {
        if (this.getSharedVertex5 !== null) {
            if (this.getSharedVertex5.method_1712() !== 0 || this.getSharedVertex5.method_1713() !== 0) {
                this.method_1788(
                    this.getSharedVertex5.method_1712(),
                    this.getSharedVertex5.method_1713(),
                    this.getSharedVertex5.method_1714(),
                    this.getSharedVertex5.method_1715()
                );
                return;
            }
        }
        this.field_1674 = undefined;
        this.field_1690 = false;
    }

    // 822 obf: bootstrap.bxd._wbr
    method_1788(this: PathingEntity, arg0: number, arg1: number, arg2: number, arg3: number): void {
        const var1 = Math.PI * 2;

        this.field_1674 = undefined;
        const var6 = arg0 / 2;
        const var7 = arg1 / 2;
        field_5421[0] = field_5421[1] = 0;
        field_5421[2] = 1;
        quat4.method_243(
            (
                this.method_1355() as { method_350: (arg0: Float32Array<ArrayBuffer>) => number[] | Float32Array<ArrayBufferLike> }
            ).method_350(field_5423),
            field_5421
        );
        const var8 = Math.atan2(field_5421[0], field_5421[2]);
        const var9 = Math.sin(var8);
        const var10 = Math.cos(var8);
        let var2 = -var6;
        let var3 = -var7;
        let var4 = var3 * var9 + var2 * var10;
        let var5 = var3 * var10 - var2 * var9;
        const var11 = this.method_1660(var4, var5, true);
        var2 = var6;
        var3 = -var7;
        var4 = var3 * var9 + var2 * var10;
        var5 = var3 * var10 - var2 * var9;
        const var12 = this.method_1660(var4, var5, true);
        var2 = -var6;
        var3 = var7;
        var4 = var3 * var9 + var2 * var10;
        var5 = var3 * var10 - var2 * var9;
        const var13 = this.method_1660(var4, var5, true);
        var2 = var6;
        var3 = var7;
        var4 = var3 * var9 + var2 * var10;
        var5 = var3 * var10 - var2 * var9;
        const var14 = this.method_1660(var4, var5, true);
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
                this.field_1674 = mat4.method_225(this.field_1677);
                mat4.method_252(this.field_1674, var19);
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
                if (this.field_1674 === undefined) {
                    this.field_1674 = mat4.method_225(this.field_1677);
                }
                mat4.method_254(this.field_1674, var21);
            }
        }
        let var23 = var11 + var14;
        if (var12 + var13 > var23) {
            var23 = var12 + var13;
        }
        if (var23 !== 0) {
            field_5421[0] = field_5421[2] = 0;
            field_5421[1] = var23 / 2;
            if (this.field_1674 === undefined) {
                this.field_1674 = mat4.method_225(this.field_1677);
            }
            mat4.translate(this.field_1674, field_5421);
        }
    }

    // 822 obf: bootstrap.bxd._wbt
    method_1789(this: PathingEntity, arg0: number[], arg1: number, arg2: number, arg3: number, arg4: boolean): void {
        const var1 = arg1 - arg3;
        this.method_347(field_5421);
        field_5421[0] += (arg0[0] - field_5421[0]) / var1;
        field_5421[2] += (arg0[2] - field_5421[2]) / var1;
        const var2 = this.method_1355();
        (var2 as { method_1822: (arg0: Float32Array<ArrayBufferLike>) => void }).method_1822(field_5421);
        (var2 as { method_1826: (arg0: number) => void }).method_1826(this.method_1661(0, 0, true) + field_5417);
        this.getSharedVertex9 = 0;
        if (arg4) {
            this.method_1794(arg2);
        } else {
            this.method_1614(arg2);
            this.method_1795();
        }
    }

    // 822 obf: bootstrap.bxd._wbu
    method_1790(this: PathingEntity, arg0: number, arg1: number | undefined): undefined {
        if (arg0 === MoveSpeed.field_1644) {
            if (!this.field_1684.method_1044()) {
                if (this.field_1684.method_1597()) {
                    const var1 = this.getSharedVertex5!.method_1716();
                    if (var1 !== -1) {
                        this.field_1683.method_1551(var1);
                        return;
                    }
                } else {
                    const var2 = this.getSharedVertex5!.method_1717();
                    if (var2 !== -1) {
                        this.field_1683.method_1551(var2);
                        return;
                    }
                }
            }
            const var3 = this.field_1683.method_1537();
            if (var3 === null || !var3.method_1526()) {
                this.method_1777();
                return;
            }
        } else {
            field_5421[0] = 0;
            field_5421[1] = 0;
            field_5421[2] = -1;
            (this.method_1355() as { method_350: (arg0: Float32Array<ArrayBuffer>) => void }).method_350(field_5423);
            quat4.method_243(field_5423, field_5421);
            const var4 = AngleUtils_.method_1592(field_5421[0], field_5421[2]);
            field_5421[0] = 0;
            field_5421[1] = 0;
            field_5421[2] = -1;
            this.field_1684.method_1594(field_5423);
            quat4.method_243(field_5423, field_5421);
            const var5 = AngleUtils_.method_1592(field_5421[0], field_5421[2]);
            const var6 = AngleUtils_.method_1593(var5 - var4);
            if (this.field_1684.method_1610() && var6 <= Math.PI / 4 && var6 >= -Math.PI / 4) {
                const var7 = AngleUtils_.method_1593(arg1! - var4);
                let var8 = this.getSharedVertex5!.method_1718 as {
                    // 822 obf: bootstrap.call
                    call: (
                        arg0: {
                            method_1711: () => number;
                            method_1712: () => number;
                            method_1713: () => number;
                            method_1714: () => number;
                            method_1715: () => number;
                            method_1716: () => number;
                            method_1717: () => number;
                            method_1718: unknown;
                            method_1719: unknown;
                            method_1720: unknown;
                            method_1721: unknown;
                            method_1722: () => number;
                            method_1723: unknown;
                            method_1724: unknown;
                            method_1725: unknown;
                            method_1726: () => number;
                            method_1727: unknown;
                            method_1728: unknown;
                            method_1729: unknown;
                            method_1730: unknown;
                            method_1731: unknown;
                            method_1732: unknown;
                            method_1733: unknown;
                            method_1734: unknown;
                            method_1735: unknown;
                            method_1665: () => number;
                        } | null
                    ) => number;
                };
                let var9 = this.getSharedVertex5!.method_1719;
                let var10 = this.getSharedVertex5!.method_1720 as {
                    // 822 obf: bootstrap.call
                    call: (
                        arg0: {
                            method_1711: () => number;
                            method_1712: () => number;
                            method_1713: () => number;
                            method_1714: () => number;
                            method_1715: () => number;
                            method_1716: () => number;
                            method_1717: () => number;
                            method_1718: unknown;
                            method_1719: unknown;
                            method_1720: unknown;
                            method_1721: unknown;
                            method_1722: () => number;
                            method_1723: unknown;
                            method_1724: unknown;
                            method_1725: unknown;
                            method_1726: () => number;
                            method_1727: unknown;
                            method_1728: unknown;
                            method_1729: unknown;
                            method_1730: unknown;
                            method_1731: unknown;
                            method_1732: unknown;
                            method_1733: unknown;
                            method_1734: unknown;
                            method_1735: unknown;
                            method_1665: () => number;
                        } | null
                    ) => number;
                };
                let var11 = this.getSharedVertex5!.method_1721 as {
                    // 822 obf: bootstrap.call
                    call: (
                        arg0: {
                            method_1711: () => number;
                            method_1712: () => number;
                            method_1713: () => number;
                            method_1714: () => number;
                            method_1715: () => number;
                            method_1716: () => number;
                            method_1717: () => number;
                            method_1718: unknown;
                            method_1719: unknown;
                            method_1720: unknown;
                            method_1721: unknown;
                            method_1722: () => number;
                            method_1723: unknown;
                            method_1724: unknown;
                            method_1725: unknown;
                            method_1726: () => number;
                            method_1727: unknown;
                            method_1728: unknown;
                            method_1729: unknown;
                            method_1730: unknown;
                            method_1731: unknown;
                            method_1732: unknown;
                            method_1733: unknown;
                            method_1734: unknown;
                            method_1735: unknown;
                            method_1665: () => number;
                        } | null
                    ) => number;
                };
                if (arg0 === MoveSpeed.field_1647 && this.getSharedVertex5!.method_1722() !== -1) {
                    var8 = this.getSharedVertex5!.method_1722;
                    var9 = this.getSharedVertex5!.method_1723;
                    var10 = this.getSharedVertex5!.method_1724 as {
                        // 822 obf: bootstrap.call
                        call: (
                            arg0: {
                                method_1711: () => number;
                                method_1712: () => number;
                                method_1713: () => number;
                                method_1714: () => number;
                                method_1715: () => number;
                                method_1716: () => number;
                                method_1717: () => number;
                                method_1718: unknown;
                                method_1719: unknown;
                                method_1720: unknown;
                                method_1721: unknown;
                                method_1722: () => number;
                                method_1723: unknown;
                                method_1724: unknown;
                                method_1725: unknown;
                                method_1726: () => number;
                                method_1727: unknown;
                                method_1728: unknown;
                                method_1729: unknown;
                                method_1730: unknown;
                                method_1731: unknown;
                                method_1732: unknown;
                                method_1733: unknown;
                                method_1734: unknown;
                                method_1735: unknown;
                                method_1665: () => number;
                            } | null
                        ) => number;
                    };
                    var11 = this.getSharedVertex5!.method_1725 as {
                        // 822 obf: bootstrap.call
                        call: (
                            arg0: {
                                method_1711: () => number;
                                method_1712: () => number;
                                method_1713: () => number;
                                method_1714: () => number;
                                method_1715: () => number;
                                method_1716: () => number;
                                method_1717: () => number;
                                method_1718: unknown;
                                method_1719: unknown;
                                method_1720: unknown;
                                method_1721: unknown;
                                method_1722: () => number;
                                method_1723: unknown;
                                method_1724: unknown;
                                method_1725: unknown;
                                method_1726: () => number;
                                method_1727: unknown;
                                method_1728: unknown;
                                method_1729: unknown;
                                method_1730: unknown;
                                method_1731: unknown;
                                method_1732: unknown;
                                method_1733: unknown;
                                method_1734: unknown;
                                method_1735: unknown;
                                method_1665: () => number;
                            } | null
                        ) => number;
                    };
                } else if (arg0 === MoveSpeed.field_1645 && this.getSharedVertex5!.method_1726() !== -1) {
                    var8 = this.getSharedVertex5!.method_1726;
                    var9 = this.getSharedVertex5!.method_1727;
                    var10 = this.getSharedVertex5!.method_1728 as {
                        // 822 obf: bootstrap.call
                        call: (
                            arg0: {
                                method_1711: () => number;
                                method_1712: () => number;
                                method_1713: () => number;
                                method_1714: () => number;
                                method_1715: () => number;
                                method_1716: () => number;
                                method_1717: () => number;
                                method_1718: unknown;
                                method_1719: unknown;
                                method_1720: unknown;
                                method_1721: unknown;
                                method_1722: () => number;
                                method_1723: unknown;
                                method_1724: unknown;
                                method_1725: unknown;
                                method_1726: () => number;
                                method_1727: unknown;
                                method_1728: unknown;
                                method_1729: unknown;
                                method_1730: unknown;
                                method_1731: unknown;
                                method_1732: unknown;
                                method_1733: unknown;
                                method_1734: unknown;
                                method_1735: unknown;
                                method_1665: () => number;
                            } | null
                        ) => number;
                    };
                    var11 = this.getSharedVertex5!.method_1729 as {
                        // 822 obf: bootstrap.call
                        call: (
                            arg0: {
                                method_1711: () => number;
                                method_1712: () => number;
                                method_1713: () => number;
                                method_1714: () => number;
                                method_1715: () => number;
                                method_1716: () => number;
                                method_1717: () => number;
                                method_1718: unknown;
                                method_1719: unknown;
                                method_1720: unknown;
                                method_1721: unknown;
                                method_1722: () => number;
                                method_1723: unknown;
                                method_1724: unknown;
                                method_1725: unknown;
                                method_1726: () => number;
                                method_1727: unknown;
                                method_1728: unknown;
                                method_1729: unknown;
                                method_1730: unknown;
                                method_1731: unknown;
                                method_1732: unknown;
                                method_1733: unknown;
                                method_1734: unknown;
                                method_1735: unknown;
                                method_1665: () => number;
                            } | null
                        ) => number;
                    };
                }

                if (var7 >= Math.PI / 4 && var7 <= (3 * Math.PI) / 4 && var11.call(this.getSharedVertex5) !== -1) {
                    this.field_1683.method_1551(var11.call(this.getSharedVertex5));
                } else if (var7 <= -Math.PI / 4 && var7 >= (-3 * Math.PI) / 4 && var10.call(this.getSharedVertex5) !== -1) {
                    this.field_1683.method_1551(var10.call(this.getSharedVertex5));
                } else if (var7 > (3 * Math.PI) / 4 || (var7 < (-3 * Math.PI) / 4 && (var9 as { call: (arg0: unknown) => number }).call(this.getSharedVertex5) !== -1)) {
                    this.field_1683.method_1551((var9 as { call: (arg0: unknown) => number }).call(this.getSharedVertex5));
                } else {
                    this.field_1683.method_1551(var8.call(this.getSharedVertex5));
                }

                return;
            }
            if (!this.field_1684.method_1044()) {
                let var12 = this.getSharedVertex5!.method_1718 as {
                    // 822 obf: bootstrap.call
                    call: (
                        arg0: {
                            method_1711: () => number;
                            method_1712: () => number;
                            method_1713: () => number;
                            method_1714: () => number;
                            method_1715: () => number;
                            method_1716: () => number;
                            method_1717: () => number;
                            method_1718: unknown;
                            method_1719: unknown;
                            method_1720: unknown;
                            method_1721: unknown;
                            method_1722: () => number;
                            method_1723: unknown;
                            method_1724: unknown;
                            method_1725: unknown;
                            method_1726: () => number;
                            method_1727: unknown;
                            method_1728: unknown;
                            method_1729: unknown;
                            method_1730: unknown;
                            method_1731: unknown;
                            method_1732: unknown;
                            method_1733: unknown;
                            method_1734: unknown;
                            method_1735: unknown;
                            method_1665: () => number;
                        } | null
                    ) => number;
                };
                let var13 = this.getSharedVertex5!.method_1730 as {
                    // 822 obf: bootstrap.call
                    call: (
                        arg0: {
                            method_1711: () => number;
                            method_1712: () => number;
                            method_1713: () => number;
                            method_1714: () => number;
                            method_1715: () => number;
                            method_1716: () => number;
                            method_1717: () => number;
                            method_1718: unknown;
                            method_1719: unknown;
                            method_1720: unknown;
                            method_1721: unknown;
                            method_1722: () => number;
                            method_1723: unknown;
                            method_1724: unknown;
                            method_1725: unknown;
                            method_1726: () => number;
                            method_1727: unknown;
                            method_1728: unknown;
                            method_1729: unknown;
                            method_1730: unknown;
                            method_1731: unknown;
                            method_1732: unknown;
                            method_1733: unknown;
                            method_1734: unknown;
                            method_1735: unknown;
                            method_1665: () => number;
                        } | null
                    ) => number;
                };
                let var14 = this.getSharedVertex5!.method_1731 as {
                    // 822 obf: bootstrap.call
                    call: (
                        arg0: {
                            method_1711: () => number;
                            method_1712: () => number;
                            method_1713: () => number;
                            method_1714: () => number;
                            method_1715: () => number;
                            method_1716: () => number;
                            method_1717: () => number;
                            method_1718: unknown;
                            method_1719: unknown;
                            method_1720: unknown;
                            method_1721: unknown;
                            method_1722: () => number;
                            method_1723: unknown;
                            method_1724: unknown;
                            method_1725: unknown;
                            method_1726: () => number;
                            method_1727: unknown;
                            method_1728: unknown;
                            method_1729: unknown;
                            method_1730: unknown;
                            method_1731: unknown;
                            method_1732: unknown;
                            method_1733: unknown;
                            method_1734: unknown;
                            method_1735: unknown;
                            method_1665: () => number;
                        } | null
                    ) => number;
                };
                if (arg0 === MoveSpeed.field_1647 && this.getSharedVertex5!.method_1722() !== -1) {
                    var12 = this.getSharedVertex5!.method_1722;
                    var13 = this.getSharedVertex5!.method_1732 as {
                        // 822 obf: bootstrap.call
                        call: (
                            arg0: {
                                method_1711: () => number;
                                method_1712: () => number;
                                method_1713: () => number;
                                method_1714: () => number;
                                method_1715: () => number;
                                method_1716: () => number;
                                method_1717: () => number;
                                method_1718: unknown;
                                method_1719: unknown;
                                method_1720: unknown;
                                method_1721: unknown;
                                method_1722: () => number;
                                method_1723: unknown;
                                method_1724: unknown;
                                method_1725: unknown;
                                method_1726: () => number;
                                method_1727: unknown;
                                method_1728: unknown;
                                method_1729: unknown;
                                method_1730: unknown;
                                method_1731: unknown;
                                method_1732: unknown;
                                method_1733: unknown;
                                method_1734: unknown;
                                method_1735: unknown;
                                method_1665: () => number;
                            } | null
                        ) => number;
                    };
                    var14 = this.getSharedVertex5!.method_1733 as {
                        // 822 obf: bootstrap.call
                        call: (
                            arg0: {
                                method_1711: () => number;
                                method_1712: () => number;
                                method_1713: () => number;
                                method_1714: () => number;
                                method_1715: () => number;
                                method_1716: () => number;
                                method_1717: () => number;
                                method_1718: unknown;
                                method_1719: unknown;
                                method_1720: unknown;
                                method_1721: unknown;
                                method_1722: () => number;
                                method_1723: unknown;
                                method_1724: unknown;
                                method_1725: unknown;
                                method_1726: () => number;
                                method_1727: unknown;
                                method_1728: unknown;
                                method_1729: unknown;
                                method_1730: unknown;
                                method_1731: unknown;
                                method_1732: unknown;
                                method_1733: unknown;
                                method_1734: unknown;
                                method_1735: unknown;
                                method_1665: () => number;
                            } | null
                        ) => number;
                    };
                } else if (arg0 === MoveSpeed.field_1645 && this.getSharedVertex5!.method_1726() !== -1) {
                    var12 = this.getSharedVertex5!.method_1726;
                    var13 = this.getSharedVertex5!.method_1734 as {
                        // 822 obf: bootstrap.call
                        call: (
                            arg0: {
                                method_1711: () => number;
                                method_1712: () => number;
                                method_1713: () => number;
                                method_1714: () => number;
                                method_1715: () => number;
                                method_1716: () => number;
                                method_1717: () => number;
                                method_1718: unknown;
                                method_1719: unknown;
                                method_1720: unknown;
                                method_1721: unknown;
                                method_1722: () => number;
                                method_1723: unknown;
                                method_1724: unknown;
                                method_1725: unknown;
                                method_1726: () => number;
                                method_1727: unknown;
                                method_1728: unknown;
                                method_1729: unknown;
                                method_1730: unknown;
                                method_1731: unknown;
                                method_1732: unknown;
                                method_1733: unknown;
                                method_1734: unknown;
                                method_1735: unknown;
                                method_1665: () => number;
                            } | null
                        ) => number;
                    };
                    var14 = this.getSharedVertex5!.method_1735 as {
                        // 822 obf: bootstrap.call
                        call: (
                            arg0: {
                                method_1711: () => number;
                                method_1712: () => number;
                                method_1713: () => number;
                                method_1714: () => number;
                                method_1715: () => number;
                                method_1716: () => number;
                                method_1717: () => number;
                                method_1718: unknown;
                                method_1719: unknown;
                                method_1720: unknown;
                                method_1721: unknown;
                                method_1722: () => number;
                                method_1723: unknown;
                                method_1724: unknown;
                                method_1725: unknown;
                                method_1726: () => number;
                                method_1727: unknown;
                                method_1728: unknown;
                                method_1729: unknown;
                                method_1730: unknown;
                                method_1731: unknown;
                                method_1732: unknown;
                                method_1733: unknown;
                                method_1734: unknown;
                                method_1735: unknown;
                                method_1665: () => number;
                            } | null
                        ) => number;
                    };
                }

                if (this.field_1684.method_1597() && var13.call(this.getSharedVertex5) !== -1) {
                    this.field_1683.method_1551(var13.call(this.getSharedVertex5));
                } else if (!this.field_1684.method_1597() && var14.call(this.getSharedVertex5) !== -1) {
                    this.field_1683.method_1551(var14.call(this.getSharedVertex5));
                } else {
                    this.field_1683.method_1551(var12.call(this.getSharedVertex5));
                }

                return;
            }
            if (arg0 === MoveSpeed.field_1647 && this.getSharedVertex5!.method_1722() !== -1) {
                this.field_1683.method_1551(this.getSharedVertex5!.method_1722());
            } else if (arg0 === MoveSpeed.field_1645 && this.getSharedVertex5!.method_1726() !== -1) {
                this.field_1683.method_1551(this.getSharedVertex5!.method_1726());
            } else {
                this.field_1683.method_1551((this.getSharedVertex5!.method_1718 as () => number)());
            }
        }
    }

    // 822 obf: bootstrap.bxd._wbw
    method_1791(this: PathingEntity, arg0: number): undefined {
        const var1 = this.field_1611.sceneManager.method_1810();
        if (var1 !== null) {
            (this.method_1355() as { method_251: (arg0: Float32Array<ArrayBufferLike>) => void }).method_251(field_5420.field_1460);
            field_5420.level = this.method_1630();
            const var2 = this.lightSources.getRecents();
            const var3 = (var1 as typeof var1 & { method_1827: (arg0: CoordFine, arg1: unknown[], arg2: boolean) => number }).method_1827(
                field_5420,
                var2,
                false
            );
            if (var3 === -1) {
                return;
            }
            this.lightSources.method_1625(var3);
            for (let var4 = 0; var4 < var3; var4++) {
                (var2[var4] as { method_1052: (arg0: number, arg1: boolean) => void }).method_1052(arg0, false);
            }
            this.getSharedVertex3 = false;
        }
    }

    // 822 obf: bootstrap.bxd._wby
    method_1792(this: PathingEntity): undefined {
        const var1 = this.field_1611.sceneManager.method_1810();
        if (var1 === null) {
            return;
        }
        (this.method_1355() as { method_251: (arg0: Float32Array<ArrayBufferLike>) => void }).method_251(field_5421);
        const var2 = method_4670(
            (
                var1 as typeof var1 & {
                    method_1672: () => {
                        // 822 obf: bootstrap._heq
                        method_1710: (arg0: number, arg1: number, arg2: number) => number;
                    };
                }
            ).method_1672(),
            this.method_1630(),
            Math.floor(field_5421[0] / MapConstants.field_1133),
            Math.floor(field_5421[2] / MapConstants.field_1133),
            this.tileUnit
        );
        if (var2 === null) {
            return;
        } else {
            this.method_1633(var2);
            this.field_1686 = false;
        }
    }

    // 822 obf: bootstrap.bxd._wca
    method_1793(this: PathingEntity, arg0: CoordFine, arg1: boolean): undefined {
        if (!arg1) {
            const var1 = field_5421;
            const var2 = field_5422;
            this.node!.method_251(var1);
            (
                vec3.method_226 as ((arg0: Float32Array<ArrayBufferLike>, arg1: typeof var1, arg2: typeof var2) => number[]) &
                    typeof vec3.method_226
            )(arg0.field_1460, var1, var2);
            if (arg0.level === this.method_1630() && Math.abs(var2[0]) < MapConstants.field_1133 * 4 && Math.abs(var2[2]) < MapConstants.field_1133 * 4) {
                this.method_1756(arg0, MoveSpeed.field_1646);
                return;
            }
        }
        this.field_1666 = 0;
        this.getSharedVertex8 = 0;
        this.getSharedVertex9 = 0;
        this.method_1756(arg0, MoveSpeed.field_1644);
        this.method_1631(arg0.level);
        (this.method_1355() as { method_1822: (arg0: Float32Array<ArrayBufferLike>) => void }).method_1822(arg0.field_1460);
        (this.method_1355() as { method_1826: (arg0: number) => void }).method_1826(this.method_1661(0, 0, true) + field_5417);
    }

    // 822 obf: bootstrap.bxd._wcc
    method_1794(this: PathingEntity, arg0: number): void {
        quat4.method_546(field_5418, arg0, field_5423);
        (this.method_1355() as { method_1828: (arg0: Float32Array<ArrayBuffer>) => void }).method_1828(field_5423);
    }

    // 822 obf: bootstrap.bxd._wce
    method_1795(this: PathingEntity): void {
        const var1 = this.method_1355();
        (var1 as { method_350: (arg0: Float32Array<ArrayBuffer>) => void }).method_350(field_5423);
        this.method_1781(field_5419, true);
        field_5421[0] = field_5419.x;
        field_5421[1] = field_5419.level;
        field_5421[2] = field_5419.field_1519;
        this.method_347(field_5422);
        const var2 = this.field_1666 > 0 && this.getSharedVertex9 === 0;
        (var1 as { method_1828: (arg0: unknown) => void }).method_1828(
            this.field_1684.method_1616(field_5421, field_5422, field_5423, var2)
        );
    }

    // 822 obf: bootstrap.bxd._fyl
    method_1665(this: PathingEntity): number {
        return this.method_1796();
    }

    // 822 obf: bootstrap.bxd._wcf
    method_1796(this: PathingEntity): number {
        let var1 = 0;
        if (this.getSharedVertex5 !== null) {
            var1 = this.getSharedVertex5.method_1665();
        }
        const var2 = this.field_1683.method_1549();
        if (var2 !== null && var2 !== undefined) {
            const var3 = var2.method_939();
            var1 += (var3 as { getHeight: () => number }).getHeight();
        }
        return var1;
    }

    // 822 obf: bootstrap.bxd._vbu
    method_1797(): boolean {
        return true;
    }

    // 822 obf: bootstrap.bxd._wcg
    method_1798(this: PathingEntity, arg0: number[], arg1: number, arg2: unknown): void {
        this.method_1800(arg0, arg1, true, arg2);
    }

    // 822 obf: bootstrap.bxd._wci
    method_1799(this: PathingEntity, arg0: number[], arg1: number, arg2: unknown): void {
        this.method_1800(arg0, arg1, false, arg2);
    }

    // 822 obf: bootstrap.bxd._wck
    method_1800(this: PathingEntity, arg0: number[], arg1: number, arg2: boolean, arg3: unknown): undefined {
        if (this.getSharedVertex6 !== null) {
            let var1 = true;
            for (let var2 = 0; var2 < MoveSpeed.field_1649; var2++) {
                if (this.getSharedVertex6[var2] !== arg0[var2]) {
                    var1 = false;
                    break;
                }
            }
            if (var1) {
                const var3 = this.field_1683.method_1541();
                if (var3 !== null && var3.method_570()) {
                    const var4 = (var3 as typeof var3 & { method_1524: () => { method_1829: () => number } }).method_1524().method_1829();
                    if (var4 === AnimationConstants.field_427) {
                        (var3 as typeof var3 & { method_33: (arg0: number, arg1: number) => void }).method_33(
                            this.field_1611.field_1612.method_1681(),
                            arg1
                        );
                    }
                    if (var4 === AnimationConstants.field_428) {
                        (var3 as typeof var3 & { method_1050: () => void }).method_1050();
                    }
                }
                return;
            }
        }
        let var5 = true;
        let var6 = this.getSharedVertex6 === null;
        let var7: {
            // 822 obf: bootstrap._dro
            method_1058: () => number;
        } | null = null;
        let var8: {
            // 822 obf: bootstrap._dro
            method_1058: () => number;
        } | null = null;
        for (let var9 = 0; var9 < MoveSpeed.field_1649; var9++) {
            if (arg0[var9] !== -1) {
                var5 = false;
            }
            if (var6) {
                continue;
            }
            var7 = (
                this.getSharedVertex6 !== null && this.getSharedVertex6[var9] !== -1
                    ? this.field_1611.field_1488.method_1505(Js5ConfigGroup_.field_626.field_614, this.getSharedVertex6[var9])
                    : null
            ) as {
                // 822 obf: bootstrap._dro
                method_1058: () => number;
            } | null;
            var8 = (arg0[var9] !== -1 ? this.field_1611.field_1488.method_1505(Js5ConfigGroup_.field_626.field_614, arg0[var9]) : null) as {
                // 822 obf: bootstrap._dro
                method_1058: () => number;
            } | null;
            if (var7 === null || var8 === null || var7.method_1058() <= var8.method_1058()) {
                var6 = true;
            }
        }
        if (var5 || var6) {
            this.field_1683.method_1564(arg1);
            if (arg2) {
                this.getSharedVertex8 = this.field_1666;
            }
            (this.field_1683.method_1550 as ((arg0: null) => boolean) & typeof this.field_1683.method_1550)(null);
            if (var5) {
                this.getSharedVertex6 = null;
                this.field_1682 = undefined;
            } else {
                if (this.getSharedVertex6 === null) {
                    this.getSharedVertex6 = new Int32Array(MoveSpeed.field_1649);
                }
                for (let var10 = 0; var10 < MoveSpeed.field_1649; var10++) {
                    this.getSharedVertex6[var10] = arg0[var10];
                }
                this.field_1682 = arg3;
            }
        }
    }

    // 822 obf: bootstrap.bxd._lzr
    method_1563(this: PathingEntity): void {
        if (this.field_1683.method_1563()) {
            this.getSharedVertex6 = null;
        }
        for (let var1 = 0; var1 < this.field_1685.length; var1++) {
            if (this.field_1685[var1] !== undefined && this.field_1685[var1]!.method_1536()) {
                this.field_1685[var1]!.method_150();
                this.field_1685[var1] = undefined;
            }
        }
    }

    // 822 obf: bootstrap.bxd._wcl
    method_1801(this: PathingEntity, arg0: number | undefined): void {
        if (this.field_1689 !== this.field_1688) {
            this.method_1802();
        }
        if (arg0 === -1) {
            arg0 = undefined;
        }
        this.field_1689 = arg0;
    }

    // 822 obf: bootstrap.bxd._wcp
    method_1802(this: PathingEntity): void {
        if (this.field_1688 !== undefined) {
            (this.field_1611.interfaceManager.method_1806() as { method_1830: (arg0: number) => void }).method_1830(this.field_1688);
            this.field_1687 = null;
            this.field_1688 = undefined;
        }
    }

    // 822 obf: bootstrap.bxd._wcs
    method_1803(this: PathingEntity): boolean {
        if (this.field_1689 === undefined) {
            return false;
        }
        if (this.field_1688 === this.field_1689) {
            return true;
        }
        this.field_1687 = this.field_1655.method_1814(this.field_1689, true, this.field_1611.interfaceManager.method_1807);
        if (this.field_1687 === null) {
            return false;
        }
        this.field_1688 = this.field_1689;
        this.field_1611.field_1654.method_1813(this.field_1688);
        return true;
    }

    // 822 obf: bootstrap.bxd._wct
    method_1804(this: PathingEntity): unknown {
        return this.field_1687;
    }

    // 822 obf: bootstrap.bxd._wcu
    method_1805(this: PathingEntity): number | undefined {
        return this.field_1688;
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(PathingEntity.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}

// 822 obf: bootstrap.bxd.i
const method_4670 = (
    arg0: {
        // 822 obf: bootstrap._heq
        method_1710: (arg0: number, arg1: number, arg2: number) => number;
    },
    arg1: number,
    arg2: number,
    arg3: number,
    arg4: number
) => {
    for (let var1 = arg1 - 1; var1 >= 0; var1--) {
        for (let var2 = arg2; var2 < arg2 + arg4; var2++) {
            for (let var3 = arg3; var3 < arg3 + arg4; var3++) {
                const var4 = arg0.method_1710(var1, var2, var3);
                if ((var4 & LinkMapConstants.field_1578) !== 0) {
                    return var1;
                } else if (var4 === -1) {
                    return null;
                }
            }
        }
    }
    return undefined;
};
