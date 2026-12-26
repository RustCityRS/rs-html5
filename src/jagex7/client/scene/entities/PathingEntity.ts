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
import { EntityVarDomain } from '../../../game/runetek5/config/vartype/EntityVarDomain';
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

// 858 obf: bootstrap.boi
export interface PathingEntity extends Entity {
    // 858 obf: bootstrap.boi._wlx
    field_1688: number;

    // 858 obf: bootstrap.boi._wlz
    method_1858(): unknown;

    // 858 obf: bootstrap.boi._ipl
    getSlotID(): number;

    // 858 obf: bootstrap.boi._hjd
    getParentLayer$0(): undefined;

    // 858 obf: bootstrap.boi._oiz
    method_1710(): null;

    // 858 obf: bootstrap.boi._kji
    getBodyModel(): null;

    // 858 obf: bootstrap.boi._ojb
    method_1707(): null;

    // 858 obf: bootstrap.boi._kjl
    getHeadModel(): null;

    // 858 obf: bootstrap.boi._pzo
    method_1708(arg0?: unknown): void;

    // 858 obf: bootstrap.boi._pzq
    method_1709(): void;

    // 858 obf: bootstrap.boi._ojg
    method_1859(arg0?: unknown, arg1?: unknown): undefined;

    // 858 obf: bootstrap.boi._fey
    getDisplayName(): unknown;

    // 858 obf: bootstrap.boi._fez
    method_649(arg0: unknown): void;

    // 858 obf: bootstrap.boi._wma
    method_1860(): unknown;

    // 858 obf: bootstrap.boi._wmb
    method_1861(arg0: unknown): void;

    // 858 obf: bootstrap.boi._wmd
    method_1862(arg0: string): void;

    // 858 obf: bootstrap.boi._wmf
    method_1863(arg0: unknown): void;

    // 858 obf: bootstrap.boi._wmg
    method_1864(arg0: unknown): string | undefined;

    // 858 obf: bootstrap.boi._wmh
    method_1865(): unknown;

    // 858 obf: bootstrap.boi._wmi
    method_1866(): number;

    // 858 obf: bootstrap.boi._wmk
    method_1867(arg0: number): void;

    // 858 obf: bootstrap.boi._ung
    method_1868(): number;

    // 858 obf: bootstrap.boi._wml
    method_1869(arg0?: unknown): void;

    // 858 obf: bootstrap.boi._wmm
    method_1870(arg0: number): void;

    // 858 obf: bootstrap.boi._vml
    isPlayerGroupMember(): number;

    // 858 obf: bootstrap.boi._vmj
    isFriendChatMember(): boolean;

    // 858 obf: bootstrap.boi._wmo
    method_1871(arg0: boolean): void;

    // 858 obf: bootstrap.boi._wmq
    method_1872(): boolean;

    // 858 obf: bootstrap.boi._wms
    method_1873(arg0: Packet, arg1: number): undefined;

    // 858 obf: bootstrap.boi._wmt
    method_1874(arg0: number): { field_852: CoordFine; field_1689: number };

    // 858 obf: bootstrap.boi._wmu
    method_1875(arg0: CoordFine, arg1?: number): void;

    // 858 obf: bootstrap.boi._wmv
    method_1876(): void;

    // 858 obf: bootstrap.boi._cbz
    method_1837(arg0: number): void;

    // 858 obf: bootstrap.boi._wmx
    method_1877(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number): void;

    // 858 obf: bootstrap.boi._ig
    method_1209(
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

    // 858 obf: bootstrap.boi._wnb
    method_1878(): HitmarksAndHeadbars;

    // 858 obf: bootstrap.boi._wnc
    method_1879(): AnimatedModel;

    // 858 obf: bootstrap.boi._wne
    method_1880(): unknown;

    // 858 obf: bootstrap.boi._wnf
    method_1881(arg0: EntityChatLine | undefined): void;

    // 858 obf: bootstrap.boi._wnh
    method_1883(): number;

    // 858 obf: bootstrap.boi._wni
    method_1884(arg0: number): void;

    // 858 obf: bootstrap.boi._ojt
    method_1885(): number;

    // 858 obf: bootstrap.boi._wnj
    method_1886(): boolean;

    // 858 obf: bootstrap.boi._wnl
    method_1887(arg0: boolean): void;

    // 858 obf: bootstrap.boi._ohy
    getHeadIcons(): null;

    // 858 obf: bootstrap.boi._wnm
    method_1888(arg0: number): void;

    // 858 obf: bootstrap.boi._oil
    method_1889(): number;

    // 858 obf: bootstrap.boi._wno
    method_1890(): unknown;

    // 858 obf: bootstrap.boi._ccb
    method_1839(arg0: unknown): void;

    // 858 obf: bootstrap.boi._ccd
    method_1840(arg0: unknown): void;

    // 858 obf: bootstrap.boi._ccf
    method_1841(arg0: unknown, arg1: unknown): void;

    // 858 obf: bootstrap.boi._cci
    method_1843(arg0: unknown): void;

    // 858 obf: bootstrap.boi._ccg
    method_1842(arg0: number | undefined): void;

    // 858 obf: bootstrap.boi._cdb
    method_1822(): unknown;

    // 858 obf: bootstrap.boi._wnq
    method_1891(arg0: number):
        | {
              build: (arg0: unknown, arg1: number) => void;
              method_587: () => unknown;
              destroy: () => void;
              method_1228: (arg0: number) => unknown;
              method_1229: () => boolean;
          }
        | undefined;

    // 858 obf: bootstrap.boi._wns
    method_1892(
        arg0: {
            // 858 obf: bootstrap._hw
            build: (arg0: unknown, arg1: number) => void;

            // 858 obf: bootstrap._hu
            method_587: () => unknown;

            // 858 obf: bootstrap._iv
            destroy: () => void;

            // 858 obf: bootstrap._je
            method_1228: (arg0: number) => unknown;

            // 858 obf: bootstrap._jd
            method_1229: () => boolean;
        },
        arg1: number
    ): void;

    // 858 obf: bootstrap.boi._wnu
    method_1893(): void;

    // 858 obf: bootstrap.boi._wnv
    method_1894(arg0: unknown): void;

    // 858 obf: bootstrap.boi._wnw
    method_1895(): void;

    // 858 obf: bootstrap.boi._hw
    build(): boolean;

    // 858 obf: bootstrap.boi._iv
    destroy(): void;

    // 858 obf: bootstrap.boi._wny
    method_1896(): void;

    // 858 obf: bootstrap.boi._woa
    method_1897(arg0: number): boolean;

    // 858 obf: bootstrap.boi._wob
    method_1898(arg0: unknown, arg1: Float32Array, arg2: unknown, arg3: unknown, arg4: number): undefined;

    // 858 obf: bootstrap.boi._it
    method_1107(): void | undefined;

    // 858 obf: bootstrap.boi._ij
    gatherDrawCommands(arg0: DrawableQueueManager, arg1: unknown, arg2: Float32Array, arg3: unknown, arg4?: number): void;

    // 858 obf: bootstrap.boi._il
    mainDraw(arg0: unknown, arg1: Float32Array, arg2: unknown, arg3?: number): void;

    // 858 obf: bootstrap.boi._wod
    method_1899(arg0: number): void;

    // 858 obf: bootstrap.boi._wof
    method_1900(arg0: CoordGrid, arg1: boolean): void;

    // 858 obf: bootstrap.boi._woh
    method_1901(arg0: CoordGrid): void;

    // 858 obf: bootstrap.boi._faj
    method_1902(arg0: CoordFine): void;

    // 858 obf: bootstrap.boi._woj
    method_1903(arg0: CoordFine): void;

    // 858 obf: bootstrap.boi._wol
    method_1904(): number;

    // 858 obf: bootstrap.boi._wom
    method_1905(arg0: number[]): void;

    // 858 obf: bootstrap.boi._won
    method_804(): boolean;

    // 858 obf: bootstrap.boi._wop
    method_1906(): undefined;

    // 858 obf: bootstrap.boi._woq
    method_1907(arg0: number, arg1: number, arg2: number, arg3: number): void;

    // 858 obf: bootstrap.boi._wos
    method_1908(arg0: number): void;

    // 858 obf: bootstrap.boi._wou
    method_1909(arg0: number): void;

    // 858 obf: bootstrap.boi._wov
    method_1910(arg0: number, arg1: number | undefined): undefined;

    // 858 obf: bootstrap.boi._wow
    method_1911(arg0: number): undefined;

    // 858 obf: bootstrap.boi._wox
    method_1912(): undefined;

    // 858 obf: bootstrap.boi._woy
    method_1913(arg0: CoordFine, arg1: boolean): undefined;

    // 858 obf: bootstrap.boi._woz
    method_1914(arg0: number): void;

    // 858 obf: bootstrap.boi._wpb
    method_1915(): void;

    // 858 obf: bootstrap.boi._fwc
    getOverlayHeight(): number;

    // 858 obf: bootstrap.boi._wpd
    method_1916(): number;

    // 858 obf: bootstrap.boi._vnn
    method_1917(): boolean;

    // 858 obf: bootstrap.boi._wpe
    method_1462(arg0: number[], arg1: unknown, arg2: unknown): void;

    // 858 obf: bootstrap.boi._wpg
    method_1918(arg0: number[], arg1: unknown, arg2: unknown): void;

    // 858 obf: bootstrap.boi._wpi
    method_1919(arg0: number[], arg1: unknown, arg2: boolean, arg3: unknown): undefined;

    // 858 obf: bootstrap.boi._met
    method_1255(): void;

    // 858 obf: bootstrap.boi._wpj
    method_1920(arg0: number | undefined): void;

    // 858 obf: bootstrap.boi._wpm
    method_1921(): void;

    // 858 obf: bootstrap.boi._wpp
    method_1922(): boolean;

    // 858 obf: bootstrap.boi._wpq
    method_1923(): unknown;

    // 858 obf: bootstrap.boi._wps
    method_1924(): number | undefined;
    // 858 obf: bootstrap.boi._hf
    field_1686: {
        interfaceManager: { method_1925: () => unknown; method_1682: unknown };
        configProvider: {
            getConfigType(arg0: typeof Js5ConfigGroup_.OBJTYPE.groupId, arg1: number): ObjType | null;
            getConfigType(arg0: number, arg1: number): unknown;
        };
        field_1194: unknown;
        field_1434: { method_1634: () => number; getGraphicsDefaults: () => { method_1926: () => unknown } };
        getUserDetails: () => { getPlayer: () => unknown };
        field_33: unknown;
        sceneManager: { getActiveWorld: () => { getSceneRootNode: () => { addChild: unknown } } };
        mainLogicManager: { method_1927: (arg0: unknown) => void };
        scriptRunner: { method_1928: (arg0: number | undefined) => void };
    };
    // 858 obf: bootstrap.boi._wjw
    field_1690: { getInterface: (arg0: number | undefined, arg1: boolean, arg2: unknown) => unknown };
    // 858 obf: bootstrap.boi.slotID
    slotID: number;
    // 858 obf: bootstrap.boi._bef
    field_1587: unknown;
    // 858 obf: bootstrap.boi._wjy
    field_1691: unknown;
    // 858 obf: bootstrap.boi._wka
    field_1692: string | undefined;
    // 858 obf: bootstrap.boi._wkc
    field_1693: unknown;
    // 858 obf: bootstrap.boi._wkd
    field_1694: unknown;
    // 858 obf: bootstrap.boi._kss
    field_824: number;
    // 858 obf: bootstrap.boi._bny
    tileUnit: number;
    // 858 obf: bootstrap.boi._wkf
    field_1695: number;
    // 858 obf: bootstrap.boi._wkh
    field_1696: number;
    // 858 obf: bootstrap.boi._wki
    field_1697: Float32Array;
    // 858 obf: bootstrap.boi._wkj
    field_1698: ArrayQueue;
    // 858 obf: bootstrap.boi._wkk
    field_1699: number;
    // 858 obf: bootstrap.boi._fer
    field_1700: number;
    // 858 obf: bootstrap.boi._wkm
    field_1701: { field_852: CoordFine; field_1689: number }[];
    // 858 obf: bootstrap.boi._ulg
    turnspeed: number;
    // 858 obf: bootstrap.boi._wkn
    field_1702: number[];
    // 858 obf: bootstrap.boi._wkp
    field_1703: number;
    // 858 obf: bootstrap.boi._wkr
    field_1704: number[];
    // 858 obf: bootstrap.boi._wks
    field_1705: number;
    // 858 obf: bootstrap.boi._wkt
    field_1706: number;
    // 858 obf: bootstrap.boi._brk
    field_524: Float32Array;
    // 858 obf: bootstrap.boi._fre
    field_1225: Float32Array | number[] | undefined;
    // 858 obf: bootstrap.boi._frg
    field_1226: Float32Array;
    // 858 obf: bootstrap.boi._wku
    field_1707: boolean;
    // 858 obf: bootstrap.boi._wkw
    field_1708: Float32Array;
    // 858 obf: bootstrap.boi._wky
    field_1709: HitmarksAndHeadbars;
    // 858 obf: bootstrap.boi._wla
    field_1710: { method_1882: () => unknown } | undefined;
    // 858 obf: bootstrap.boi._wlc
    getSharedVertex0: number;
    // 858 obf: bootstrap.boi._wle
    getSharedVertex1: boolean;
    // 858 obf: bootstrap.boi._wlg
    getSharedVertex2: boolean;
    // 858 obf: bootstrap.boi._wlh
    getSharedVertex3: boolean;
    // 858 obf: bootstrap.boi._frw
    lightSources: PointLightList;
    // 858 obf: bootstrap.boi._wlj
    getSharedVertex4: number;
    // 858 obf: bootstrap.boi._wll
    getSharedVertex5: {
        method_1849: () => number;
        getOffsetX: () => number;
        getOffsetY: () => number;
        method_1850: () => number;
        method_1851: () => number;
        getReadyAnimL: () => number;
        getReadyAnimR: () => number;
        getWalkAnim: unknown;
        getWalkAnimB: unknown;
        getWalkAnimL: unknown;
        getWalkAnimR: unknown;
        getRunAnim: () => number;
        getRunAnimB: unknown;
        getRunAnimL: unknown;
        getRunAnimR: unknown;
        getCrawlAnim: () => number;
        getCrawlAnimB: unknown;
        getCrawlAnimL: unknown;
        getCrawlAnimR: unknown;
        method_1852: unknown;
        method_1853: unknown;
        method_1854: unknown;
        method_1855: unknown;
        method_1856: unknown;
        method_1857: unknown;
        getOverlayHeight: () => number;
    } | null;
    // 858 obf: bootstrap.boi._wlm
    getSharedVertex6: Int32Array | null;
    // 858 obf: bootstrap.boi._wln
    getSharedVertex7: unknown;
    // 858 obf: bootstrap.boi._wlp
    getSharedVertex8: number;
    // 858 obf: bootstrap.boi._wlq
    getSharedVertex9: number;
    // 858 obf: bootstrap.boi._fro
    field_1231: AnimatedModel;
    // 858 obf: bootstrap.boi._frq
    field_527: unknown;
    // 858 obf: bootstrap.boi._qrb
    field_1711: FacingController;
    // 858 obf: bootstrap.boi._wls
    field_1712: (
        | {
              build: (arg0: unknown, arg1: number) => void;
              method_587: () => unknown;
              destroy: () => void;
              method_1228: (arg0: number) => unknown;
              method_1229: () => boolean;
          }
        | undefined
    )[];
    // 858 obf: bootstrap.boi._wlu
    field_1713: boolean;
    // 858 obf: bootstrap.boi._wlw
    field_1714: unknown;
    // 858 obf: bootstrap.boi._wpo
    field_1715: number | undefined;
    // 858 obf: bootstrap.boi._wpk
    field_1716: number | undefined;
    // 858 obf: bootstrap.boi._frl
    field_1131: boolean;
}

// 858 obf: bootstrap.boi

// 858 obf: bootstrap.boi.e
const field_4100 = -1;
// 858 obf: bootstrap.boi.k
const field_4101 = 5;
// 858 obf: bootstrap.boi.a
const field_4102 = new Float32Array([0, 1, 0]);
// 858 obf: bootstrap.boi.b
const field_4103 = new CoordGrid();
// 858 obf: bootstrap.boi.i
const field_4104 = CoordFine();
// 858 obf: bootstrap.boi.g
const field_4105 = vec3.create();
// 858 obf: bootstrap.boi.h
const field_4106 = vec3.create();
// 858 obf: bootstrap.boi.c
const field_4107 = quat4.create();

// 858 obf: bootstrap.boi.<init>
// 858 obf: bootstrap.boi
export const PathingEntity = function PathingEntityInitializer(
    this: PathingEntity,
    arg0: {
        // 858 obf: bootstrap.node
        node: unknown;
        // 858 obf: bootstrap.parent
        parent: unknown;
        // 858 obf: bootstrap._clq
        world: unknown;
        // 858 obf: bootstrap._fta
        entityType: number;
        // 858 obf: bootstrap.level
        level: number;
        // 858 obf: bootstrap._hf
        field_1686: unknown;
        // 858 obf: bootstrap.slotID
        slotID: number;
    }
): void {
    this.field_1686;
    this.field_1690;
    this.slotID = -1;
    if (arg0.node !== undefined && arg0.parent !== undefined && arg0.world !== undefined && arg0.entityType !== undefined && arg0.level !== undefined && arg0.field_1686 !== undefined && arg0.slotID !== undefined) {
        BrowserRuntime.method_15(this, Entity, arg0.node, arg0.parent, arg0.world, arg0.entityType, arg0.level);
        this.field_1686 = arg0.field_1686 as {
            interfaceManager: { method_1925: () => unknown; method_1682: unknown };
            configProvider: {
                getConfigType(arg0: typeof Js5ConfigGroup_.OBJTYPE.groupId, arg1: number): ObjType | null;
                getConfigType(arg0: number, arg1: number): unknown;
            };
            field_1194: unknown;
            field_1434: { method_1634: () => number; getGraphicsDefaults: () => { method_1926: () => unknown } };
            getUserDetails: () => { getPlayer: () => unknown };
            field_33: unknown;
            sceneManager: { getActiveWorld: () => { getSceneRootNode: () => { addChild: unknown } } };
            mainLogicManager: { method_1927: (arg0: unknown) => void };
            scriptRunner: { method_1928: (arg0: number | undefined) => void };
        };
        this.field_1690 = this.field_1686.interfaceManager.method_1925() as {
            getInterface: (arg0: number | undefined, arg1: boolean, arg2: unknown) => unknown;
        };
        this.slotID = arg0.slotID;
    } else {
        throw new Error('1755 ');
    }
    this.field_1587 = undefined;
    this.field_1691 = undefined;
    this.field_1692 = undefined;
    this.field_1693 = undefined;
    this.field_1694 = (EntityVarDomain as ((arg0: { entity: PathingEntity }) => EntityVarDomain) & typeof EntityVarDomain)({
        entity: this
    });
    this.field_824 = 0;
    this.tileUnit = 1;
    this.field_1695 = 0;
    this.field_1696 = 0;
    this.field_1697 = new Float32Array(4);
    this.field_1698 = new ArrayQueue(false);
    this.field_1699 = 10;
    this.field_1700 = 0;
    this.field_1701 = new Array<{ field_852: CoordFine; field_1689: number }>();
    this.turnspeed;
    this.field_1702 = [0, 0, 0];
    this.field_1703 = -1;
    this.field_1704 = [0, 0, 0];
    this.field_1705 = -1;
    this.field_1706 = 0;
    this.field_524 = mat3_.create();
    this.field_1225 = undefined;
    this.field_1226 = mat4.create();
    this.field_1707 = false;
    this.field_1708 = mat4.create();
    this.field_1709 = new (HitmarksAndHeadbars as (new (arg0: unknown) => HitmarksAndHeadbars) & typeof HitmarksAndHeadbars)(
        this.field_1686
    );
    this.field_1710 = undefined;
    this.getSharedVertex0 = field_4100;
    this.getSharedVertex1 = false;
    this.getSharedVertex2 = false;
    this.getSharedVertex3 = true;
    this.lightSources = new PointLightList(undefined, PointLightConstants.MAX_MODEL_POINTLIGHTS);
    this.getSharedVertex4 = -1;
    this.getSharedVertex5 = null;
    this.getSharedVertex6 = null;
    this.getSharedVertex7 = undefined;
    this.getSharedVertex8 = 0;
    this.getSharedVertex9 = 0;
    this.field_1231 = new (
        AnimatedModel as (new (
            arg0: { getConfigType: (arg0: number, arg1: number) => unknown },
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
    )(this.field_1686.configProvider, this.field_1686.field_1194, undefined, undefined, this.method_1209, this, undefined);
    this.field_527 = null;
    this.field_1711 = (FacingController as ((arg0: unknown) => FacingController) & typeof FacingController)(this.field_1686);
    this.field_1712 = new Array<
        | {
              build: (arg0: unknown, arg1: number) => void;
              method_587: () => unknown;
              destroy: () => void;
              method_1228: (arg0: number) => unknown;
              method_1229: () => boolean;
          }
        | undefined
    >(EffectAnimConstants.field_1606);
    this.method_1837(SequenceConstants.field_368 * SequenceConstants.field_369);
    this.method_1103(new Capsule({ empty: true }));
    this.method_1875(CoordFine(0, 0, 0, 0));
    this.field_1713 = true;
    this.field_1714 = null;
    this.field_1715;
    this.field_1716;
    this.field_1131 = false;
} as {
    // 858 obf: bootstrap.boi.<init>
    new (arg0: {
        // 858 obf: bootstrap.node
        node: unknown;
        // 858 obf: bootstrap.parent
        parent: unknown;
        // 858 obf: bootstrap._clq
        world: unknown;
        // 858 obf: bootstrap._fta
        entityType: number;
        // 858 obf: bootstrap.level
        level: number;
        // 858 obf: bootstrap._hf
        field_1686: unknown;
        // 858 obf: bootstrap.slotID
        slotID: number;
    }): PathingEntity;

    // 858 obf: bootstrap.boi.<init>
    (
        this: PathingEntity,
        arg0: {
            // 858 obf: bootstrap.node
            node: unknown;
            // 858 obf: bootstrap.parent
            parent: unknown;
            // 858 obf: bootstrap._clq
            world: unknown;
            // 858 obf: bootstrap._fta
            entityType: number;
            // 858 obf: bootstrap.level
            level: number;
            // 858 obf: bootstrap._hf
            field_1686: unknown;
            // 858 obf: bootstrap.slotID
            slotID: number;
        }
    ): void;
    // 858 obf: bootstrap.boi.prototype
    prototype: Pick<
        PathingEntity,
        | 'field_1688'
        | 'method_1858'
        | 'getSlotID'
        | 'getParentLayer$0'
        | 'method_1710'
        | 'getBodyModel'
        | 'method_1707'
        | 'getHeadModel'
        | 'method_1708'
        | 'method_1709'
        | 'method_1859'
        | 'getDisplayName'
        | 'method_649'
        | 'method_1860'
        | 'method_1861'
        | 'method_1862'
        | 'method_1863'
        | 'method_1864'
        | 'method_1865'
        | 'method_1866'
        | 'method_1867'
        | 'method_1868'
        | 'method_1869'
        | 'method_1870'
        | 'isPlayerGroupMember'
        | 'isFriendChatMember'
        | 'method_1871'
        | 'method_1872'
        | 'method_1873'
        | 'method_1874'
        | 'method_1875'
        | 'method_1876'
        | 'method_1837'
        | 'method_1877'
        | 'method_1209'
        | 'method_1878'
        | 'method_1879'
        | 'method_1880'
        | 'method_1881'
        | 'method_1883'
        | 'method_1884'
        | 'method_1885'
        | 'method_1886'
        | 'method_1887'
        | 'getHeadIcons'
        | 'method_1888'
        | 'method_1889'
        | 'method_1890'
        | 'method_1839'
        | 'method_1840'
        | 'method_1841'
        | 'method_1843'
        | 'method_1842'
        | 'method_1822'
        | 'method_1891'
        | 'method_1892'
        | 'method_1893'
        | 'method_1894'
        | 'method_1895'
        | 'build'
        | 'destroy'
        | 'method_1896'
        | 'method_1897'
        | 'method_1898'
        | 'method_1107'
        | 'gatherDrawCommands'
        | 'mainDraw'
        | 'method_1899'
        | 'method_1900'
        | 'method_1901'
        | 'method_1902'
        | 'method_1903'
        | 'method_1904'
        | 'method_1905'
        | 'method_804'
        | 'method_1906'
        | 'method_1907'
        | 'method_1908'
        | 'method_1909'
        | 'method_1910'
        | 'method_1911'
        | 'method_1912'
        | 'method_1913'
        | 'method_1914'
        | 'method_1915'
        | 'getOverlayHeight'
        | 'method_1916'
        | 'method_1917'
        | 'method_1462'
        | 'method_1918'
        | 'method_1919'
        | 'method_1255'
        | 'method_1920'
        | 'method_1921'
        | 'method_1922'
        | 'method_1923'
        | 'method_1924'
    >;
};
BrowserRuntime.method_14(Entity, PathingEntity);

// 858 obf: bootstrap.boi._wlx
if (!Reflect.set(PathingEntity.prototype, 'field_1688', field_4100)) {
    throw new TypeError('Cannot write property field_1688');
}
// 858 obf: bootstrap.boi
class PathingEntityMethods {
    // 858 obf: bootstrap.boi._wlz
    method_1858(this: PathingEntity): unknown {
        return this.field_1686;
    }

    // 858 obf: bootstrap.boi._ipl
    getSlotID(this: PathingEntity): number {
        return this.slotID;
    }

    // 858 obf: bootstrap.boi._hjd
    getParentLayer$0(): undefined {
        return undefined;
    }

    // 858 obf: bootstrap.boi._oiz
    method_1710(): null {
        return null;
    }

    // 858 obf: bootstrap.boi._kji
    getBodyModel(): null {
        return null;
    }

    // 858 obf: bootstrap.boi._ojb
    method_1707(): null {
        return null;
    }

    // 858 obf: bootstrap.boi._kjl
    getHeadModel(): null {
        return null;
    }

    // 858 obf: bootstrap.boi._pzo
    method_1708(arg0?: unknown): void {}

    // 858 obf: bootstrap.boi._pzq
    method_1709(): void {}

    // 858 obf: bootstrap.boi._ojg
    method_1859(arg0?: unknown, arg1?: unknown): undefined {
        return undefined;
    }

    // 858 obf: bootstrap.boi._fey
    getDisplayName(this: PathingEntity): unknown {
        return this.field_1587;
    }

    // 858 obf: bootstrap.boi._fez
    method_649(this: PathingEntity, arg0: string): void {
        this.field_1587 = arg0;
    }

    // 858 obf: bootstrap.boi._wma
    method_1860(this: PathingEntity): unknown {
        return this.field_1691;
    }

    // 858 obf: bootstrap.boi._wmb
    method_1861(this: PathingEntity, arg0: unknown): void {
        this.field_1691 = arg0;
    }

    // 858 obf: bootstrap.boi._wmd
    method_1862(this: PathingEntity, arg0: string): void {
        this.field_1692 = arg0;
    }

    // 858 obf: bootstrap.boi._wmf
    method_1863(this: PathingEntity, arg0: unknown): void {
        this.field_1693 = arg0;
    }

    // 858 obf: bootstrap.boi._wmg
    method_1864(this: PathingEntity, arg0: boolean): string | undefined {
        let var1 = '';
        if (this.field_1692 !== undefined) {
            var1 = this.field_1692;
        }
        if (arg0) {
            var1 += this.field_1587;
        } else {
            var1 += this.field_1691;
        }
        if (this.field_1693 !== undefined) {
            var1 += this.field_1693;
        }
        return var1;
    }

    // 858 obf: bootstrap.boi._wmh
    method_1865(this: PathingEntity): unknown {
        return this.field_1694;
    }

    // 858 obf: bootstrap.boi._wmi
    method_1866(this: PathingEntity): number {
        return this.field_824;
    }

    // 858 obf: bootstrap.boi._wmk
    method_1867(this: PathingEntity, arg0: number): void {
        this.field_824 = arg0;
    }

    // 858 obf: bootstrap.boi._ung
    method_1868(this: PathingEntity): number {
        return this.tileUnit;
    }

    // 858 obf: bootstrap.boi._wml
    method_1869(this: PathingEntity, arg0?: unknown): void {
        this.field_1697[3] = 1;
    }

    // 858 obf: bootstrap.boi._wmm
    method_1870(this: PathingEntity, arg0: number): void {
        this.field_1697[3] = -1;
        this.field_1695 = Date.now();
        this.field_1696 = arg0;
    }

    // 858 obf: bootstrap.boi._vml
    isPlayerGroupMember(): number {
        return PlayerGroupMembershipStatus.NO;
    }

    // 858 obf: bootstrap.boi._vmj
    isFriendChatMember(): boolean {
        return false;
    }

    // 858 obf: bootstrap.boi._wmo
    method_1871(this: PathingEntity, arg0: boolean): void {
        this.getSharedVertex2 = arg0;
    }

    // 858 obf: bootstrap.boi._wmq
    method_1872(this: PathingEntity): boolean {
        return this.getSharedVertex2;
    }

    // 858 obf: bootstrap.boi._wms
    method_1873(this: PathingEntity, arg0: Packet, arg1: number): undefined {
        if (arg1 === 0) {
            return;
        }
        const var1 = arg0.getPos();
        let var2 = undefined;
        let var3 = 0;
        if (this.field_1698.getLength() === 0) {
            var2 = this.method_1859(arg0, undefined);
            var3 = arg0.getPos() - var1;
        }
        if (var2 !== undefined || this.field_1698.getLength() !== 0) {
            const var4 = new Packet(undefined, arg0.getData().slice(var1, var1 + arg1)) as Packet & {
                state: undefined;
            };
            var4.state = var2;
            var4.setPos(var3);
            this.field_1698.method_975(var4);
            arg0.setPos(var1 + arg1);
        }
    }

    // 858 obf: bootstrap.boi._wmt
    method_1874(this: PathingEntity, arg0: number): { field_852: CoordFine; field_1689: number } {
        return this.field_1701[arg0];
    }

    // 858 obf: bootstrap.boi._wmu
    method_1875(this: PathingEntity, arg0: CoordFine, arg1?: number): void {
        if (this.field_1700 < this.field_1699) {
            this.field_1700++;
        } else {
            for (let var1 = 0; var1 < this.field_1700 - 1; var1++) {
                this.field_1701[var1] = this.field_1701[var1 + 1];
            }
        }
        (this.field_1701[this.field_1700 - 1] as
            { field_852: CoordFine; field_1689: number } | { field_852: CoordFine; field_1689: number | undefined }) = {
            field_852: CoordFine(arg0),
            field_1689: arg1
        };
        this.method_1255();
    }

    // 858 obf: bootstrap.boi._wmv
    method_1876(this: PathingEntity): void {
        this.field_1701.splice(0, 1);
        this.field_1700--;
        if (this.getSharedVertex8 > 0) {
            this.getSharedVertex8--;
        }
    }

    // 858 obf: bootstrap.boi._cbz
    method_1837(this: PathingEntity, arg0: number): void {
        this.turnspeed = arg0;
        this.field_1711.method_1837(arg0);
    }

    // 858 obf: bootstrap.boi._wmx
    method_1877(
        this: PathingEntity,
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: number
    ): void {
        const var1 = this.field_1686.field_1434.method_1634();
        this.field_1702[0] = arg0 * MapConstants.FINE_PER_TILE;
        this.field_1702[2] = arg1 * MapConstants.FINE_PER_TILE;
        this.field_1704[0] = arg2 * MapConstants.FINE_PER_TILE;
        this.field_1704[2] = arg3 * MapConstants.FINE_PER_TILE;
        this.field_1703 = arg4 + var1;
        this.field_1705 = arg5 + var1;
        this.field_1706 = arg6;
        let var2: Float32Array;
        if (this.field_1700 === 0) {
            this.getPosition(field_4105);
            var2 = field_4105;
        } else {
            var2 = this.field_1701[this.field_1701.length - 1].field_852.field_851;
            this.field_1701.splice(0, this.field_1701.length - 1);
            this.field_1700 = 1;
        }
        this.field_1702[0] += var2[0];
        this.field_1702[2] += var2[2];
        this.field_1704[0] += var2[0];
        this.field_1704[2] += var2[2];
        this.getSharedVertex8 = 0;
    }

    // 858 obf: bootstrap.boi._ig
    method_1209(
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
            if (this.field_1686 === undefined) {
                return;
            }
            const var1 = this.field_1686.getUserDetails();
            if (var1.getPlayer() !== this) {
                return;
            }
        }
        const var2 = (
            SoundSystem.createSound as ((
                arg0: number,
                arg1: number,
                arg2: number,
                arg3: number,
                arg4: number,
                arg5: PathingEntity,
                arg6: number,
                arg7: { field_1088: number; maxDistance: number },
                arg8: number[],
                arg9: number,
                arg10: number
            ) => { method_921: () => number } | undefined) &
                typeof SoundSystem.createSound
        )(
            SoundType.field_966,
            arg0,
            arg1,
            arg3 != -1 ? (arg2 * arg3) / 100 : arg2,
            SubBussType.NPC_ANIMATION_SUB,
            this,
            arg4 > 0 ? SoundShape.field_1036 : SoundShape.field_1040,
            {
                field_1088: 0,
                maxDistance: arg4
            },
            (this.getNode() as { getWorldTranslation: () => number[] }).getWorldTranslation(),
            this.getLevel(),
            arg8
        );
        if (var2 !== undefined) {
            (var2 as typeof var2 & { start: () => void }).start();
            (this.method_1092 as ((arg0: unknown) => void) & typeof this.method_1092)(var2);
        }
    }

    // 858 obf: bootstrap.boi._wnb
    method_1878(this: PathingEntity): HitmarksAndHeadbars {
        return this.field_1709;
    }

    // 858 obf: bootstrap.boi._wnc
    method_1879(this: PathingEntity): AnimatedModel {
        return this.field_1231;
    }

    // 858 obf: bootstrap.boi._wne
    method_1880(this: PathingEntity): unknown {
        if ((this as PathingEntity & { method_1929: unknown }).method_1929 === undefined || !(this as PathingEntity & { method_1929: () => unknown }).method_1929()) {
            return this.field_1710;
        }
    }

    // 858 obf: bootstrap.boi._wnf
    method_1881(this: PathingEntity, arg0: { method_1882: () => unknown } | undefined): void {
        this.field_1710 = arg0;
    }

    // 858 obf: bootstrap.boi._wnh
    method_1883(this: PathingEntity): number {
        return this.getSharedVertex0;
    }

    // 858 obf: bootstrap.boi._wni
    method_1884(this: PathingEntity, arg0: number): void {
        this.getSharedVertex0 = arg0;
    }

    // 858 obf: bootstrap.boi._ojt
    method_1885(): number {
        return field_4100;
    }

    // 858 obf: bootstrap.boi._wnj
    method_1886(this: PathingEntity): boolean {
        return this.getSharedVertex1;
    }

    // 858 obf: bootstrap.boi._wnl
    method_1887(this: PathingEntity, arg0: boolean): void {
        this.getSharedVertex1 = arg0;
    }

    // 858 obf: bootstrap.boi._ohy
    getHeadIcons(): null {
        return null;
    }

    // 858 obf: bootstrap.boi._wnm
    method_1888(this: PathingEntity, arg0: number): void {
        this.getSharedVertex4 = arg0;
        this.getSharedVertex5 = null;
    }

    // 858 obf: bootstrap.boi._oil
    method_1889(this: PathingEntity): number {
        return this.getSharedVertex4;
    }

    // 858 obf: bootstrap.boi._wno
    method_1890(this: PathingEntity): unknown {
        return this.getSharedVertex5;
    }

    // 858 obf: bootstrap.boi._ccb
    method_1839(this: PathingEntity, arg0: number | undefined): void {
        this.field_1711.method_1839(arg0);
    }

    // 858 obf: bootstrap.boi._ccd
    method_1840(this: PathingEntity, arg0: number): void {
        this.field_1711.method_1840(arg0);
    }

    // 858 obf: bootstrap.boi._ccf
    method_1841(this: PathingEntity, arg0: number, arg1: number): void {
        this.field_1711.method_1841(arg0, arg1);
    }

    // 858 obf: bootstrap.boi._cci
    method_1843(this: PathingEntity, arg0: number): void {
        this.field_1711.method_1843(arg0);
    }

    // 858 obf: bootstrap.boi._ccg
    method_1842(this: PathingEntity, arg0: number | undefined): void {
        this.field_1711.method_1842(arg0);
    }

    // 858 obf: bootstrap.boi._cdb
    method_1822(this: PathingEntity): number {
        return this.field_1711.method_1822();
    }

    // 858 obf: bootstrap.boi._wnq
    method_1891(
        this: PathingEntity,
        arg0: number
    ):
        | {
              build: (arg0: unknown, arg1: number) => void;
              method_587: () => unknown;
              destroy: () => void;
              method_1228: (arg0: number) => unknown;
              method_1229: () => boolean;
          }
        | undefined {
        return this.field_1712[arg0];
    }

    // 858 obf: bootstrap.boi._wns
    method_1892(
        this: PathingEntity,
        arg0: {
            // 858 obf: bootstrap._hw
            build: (arg0: unknown, arg1: number) => void;

            // 858 obf: bootstrap._hu
            method_587: () => unknown;

            // 858 obf: bootstrap._iv
            destroy: () => void;

            // 858 obf: bootstrap._je
            method_1228: (arg0: number) => unknown;

            // 858 obf: bootstrap._jd
            method_1229: () => boolean;
        },
        arg1: number
    ): void {
        if (arg1 < 0 || arg1 >= EffectAnimConstants.field_1606) {
            throw new Error('1756 ' + arg1);
        }
        this.field_1712[arg1] = arg0;
    }

    // 858 obf: bootstrap.boi._wnu
    method_1893(this: PathingEntity): void {
        this.getSharedVertex5 = null;
        this.getSharedVertex7 = undefined;
        this.field_1231.method_1244();
    }

    // 858 obf: bootstrap.boi._wnv
    method_1894(this: PathingEntity, arg0: number): void {
        for (let var1 = 0; var1 < this.field_1712.length; var1++) {
            if (this.field_1712[var1] !== undefined) {
                this.field_1712[var1]!.build(arg0, this.getSharedVertex8);
                if (this.field_1712[var1]!.method_587()) {
                    this.field_1712[var1]!.destroy();
                    this.field_1712[var1] = undefined;
                }
            }
        }
    }

    // 858 obf: bootstrap.boi._wnw
    method_1895(this: PathingEntity): void {
        let var1 = this.field_1698.method_977();
        while (var1 !== undefined) {
            (var1 as typeof var1 & { state: unknown }).state = this.method_1859(var1, (var1 as typeof var1 & { state: unknown }).state);
            if ((var1 as typeof var1 & { state: unknown }).state === undefined) {
                this.field_1698.method_976();
                var1 = this.field_1698.method_977();
            } else {
                break;
            }
        }
    }

    // 858 obf: bootstrap.boi._hw
    build(this: PathingEntity): boolean {
        const var1 = this.field_1686.field_1434.method_1634();
        this.getSharedVertex0 = field_4100;
        if (this.method_1109()) {
            this.getSharedVertex0 = this.method_1885();
        }
        const var2 = this.method_1710();
        const var3 = this.getBodyModel();
        if (var2 === undefined) {
            return true;
        }
        if (var2 === null) {
            return false;
        }
        const var4 = this.field_1231.method_1234();
        const var5 = var4 !== null && var4.isLoaded();
        if (var5) {
            this.method_1708(var4);
        }
        const var6 = this.field_1231.method_1235();
        if (this.getSharedVertex5 === null && this.method_1889() !== -1) {
            this.getSharedVertex5 = this.field_1686.configProvider.getConfigType(Js5ConfigGroup_.BASTYPE.groupId, this.method_1889()) as {
                method_1849: () => number;
                getOffsetX: () => number;
                getOffsetY: () => number;
                method_1850: () => number;
                method_1851: () => number;
                getReadyAnimL: () => number;
                getReadyAnimR: () => number;
                getWalkAnim: unknown;
                getWalkAnimB: unknown;
                getWalkAnimL: unknown;
                getWalkAnimR: unknown;
                getRunAnim: () => number;
                getRunAnimB: unknown;
                getRunAnimL: unknown;
                getRunAnimR: unknown;
                getCrawlAnim: () => number;
                getCrawlAnimB: unknown;
                getCrawlAnimL: unknown;
                getCrawlAnimR: unknown;
                method_1852: unknown;
                method_1853: unknown;
                method_1854: unknown;
                method_1855: unknown;
                method_1856: unknown;
                method_1857: unknown;
                getOverlayHeight: () => number;
            } | null;
            if (this.getSharedVertex5 === null) {
                return false;
            }
            this.method_1896();
        }
        const var7 = (
            this.field_1231.build as ((arg0: number, arg1: unknown, arg2: unknown, arg3: typeof var3) => boolean) &
                typeof this.field_1231.build
        )(var1, this.field_1686.field_33, var2, var3);
        const var8 = this.field_1231.method_1234() !== null || this.field_1231.method_1236();
        if (!var8) {
            this.method_1709();
        } else {
            this.method_1708(var6);
        }
        this.method_1894(var1);
        if (this.field_1710 !== undefined && Date.now() > (this.field_1710.method_1882() as number)) {
            this.field_1710 = undefined;
        }
        if (!var7) {
            return false;
        }
        return true;
    }

    // 858 obf: bootstrap.boi._iv
    destroy(this: PathingEntity): void {
        this.method_1123();
        (this as PathingEntity & { method_1244: () => void }).method_1244();
        this.field_1231.destroy();
        this.field_527 = null;
        for (let var1 = 0; var1 < this.field_1712.length; var1++) {
            if (this.field_1712[var1] !== undefined) {
                this.field_1712[var1]!.destroy();
                this.field_1712[var1] = undefined;
            }
        }
        (this.getNode() as { removeFromParent: () => void }).removeFromParent();
    }

    // 858 obf: bootstrap.boi._wny
    method_1896(this: PathingEntity): void {
        const var1 = this.field_1231.method_1230();
        if (this.getSharedVertex5 !== null && this.getSharedVertex5.method_1849() !== -1 && (var1 === null || var1.method_1217() !== this.getSharedVertex5.method_1849())) {
            this.field_1231.method_1243(this.getSharedVertex5.method_1849(), true);
        }
        if (this.getSharedVertex5 !== null && this.getSharedVertex5.method_1849() === -1) {
            this.field_1231.field_1196 = null;
        }
    }

    // 858 obf: bootstrap.boi._woa
    method_1897(this: PathingEntity, arg0: number): boolean {
        return this.field_1703 > arg0 || this.field_1705 > arg0;
    }

    // 858 obf: bootstrap.boi._wob
    method_1898(this: PathingEntity, arg0: unknown, arg1: Float32Array, arg2: unknown, arg3: unknown, arg4: number): undefined {
        if (arg0 !== null && (arg0 === undefined || this.method_1108(arg0))) {
            const var1 = this.field_1231.method_1242();
            if (var1 === null || var1 === undefined || ((this as PathingEntity & { method_1930: unknown }).method_1930 !== undefined && (this as PathingEntity & { method_1930: () => boolean }).method_1930() === true)) {
                this.method_1110(false);
                return;
            }
            if ((this.getWorld() as { method_1421: () => unknown }).method_1421()) {
                this.method_1110(false);
                return;
            }
            if (var1.method_541() === 0) {
                this.method_1110(false);
                return;
            }
            if (this.field_1225 !== undefined) {
                mat4.multiply(arg1, this.field_1225, this.field_1226);
                this.field_1707 = true;
            } else {
                this.field_1707 = false;
            }
            const var2 = this.field_1707 ? this.field_1226 : arg1;
            mat4.method_142(var2, this.field_524);
            this.field_527 = this.method_1917() ? this.field_1231.method_1249(arg4, this.getSharedVertex8) : null;
            if (this.field_1231.method_1234() === null && !this.field_1231.method_1236() && !this.method_1897(arg4)) {
                this.getSharedVertex6 = null;
                this.getSharedVertex7 = undefined;
            }
            this.field_1231.method_1252(var2);
            const var3 = this.method_1102();
            if (var3 !== undefined) {
                const var4 = (this.getWorld() as { method_1137: () => unknown }).method_1137();
                const var5 = (
                    this.getNode() as {
                        getWorldBoundingBox: () => {
                            testVisibility: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: {} | null) => unknown;
                        };
                    }
                )
                    .getWorldBoundingBox()
                    .testVisibility(arg3, arg2, (var4 as { width: unknown }).width, (var4 as { height: unknown }).height, var3);
                (this.method_1105 as ((arg0: typeof var5) => void) & typeof this.method_1105)(var5);
                if (var5) {
                    (this.getWorld() as { method_1138: (arg0: PathingEntity) => void }).method_1138(this);
                }
            }
            if (this.field_1697[3] < 0) {
                this.field_1697[3] = Math.min(0, -(1 - (Date.now() - this.field_1695) / this.field_1696));
            }
            this.method_1107();
            this.method_1110(true);
        } else if (!this.method_1109()) {
            return;
        }

        if (this.getSharedVertex3) {
            this.method_1911(arg4);
        }
        if (this.field_1713) {
            this.method_1912();
        }
        if (arg0 !== undefined) {
            if (this.getSharedVertex0 === field_4100 || this.getSharedVertex1) {
                this.method_1112(false);
                return;
            }
            const var6 = EffectManager.getEffectState();
            const var7 = var6!.method_185(EffectId.SUNLIGHT_SHADOWS);
            if (var7) {
                const var8 = var6!.getEffect(EffectId.SUNLIGHT_SHADOWS);
                let var9 = var8.field_353;
                if (this.field_1686 !== undefined) {
                    const var10 = this.field_1686.getUserDetails();
                    if (var10.getPlayer() === this) {
                        var9 = var8.field_351;
                    }
                }
                if (var8.method_218() < var9) {
                    this.method_1112(false);
                    return;
                }
            }
            this.method_1112(true);
        }
    }

    // 858 obf: bootstrap.boi._it
    method_1107(this: PathingEntity): void | undefined {
        let var1 = 0;
        if (this.field_1231 !== null) {
            if (this.field_1231.isModifiesAlpha()) {
                this.method_1106(DrawableSortFlags.field_1117);
                return;
            }
            if (this.field_1231.method_1238() !== null) {
                var1 |= DrawableSortFlags.FLAG_ALPHA_LAST;
            }
        }
        if (this.field_1697[3] < 0) {
            this.method_1106(DrawableSortFlags.field_1117);
            return;
        }
        const var2 = this.field_1231.method_1242();
        if (var2 !== null && var2 !== undefined) {
            if (var2.method_546()) {
                var1 |= DrawableSortFlags.FLAG_ALPHA_LAST;
            }
            if (var2.method_547()) {
                var1 |= DrawableSortFlags.FLAG_OPAQUE;
            }
            this.method_1106(var1);
        }
    }

    // 858 obf: bootstrap.boi._ij
    gatherDrawCommands(
        this: PathingEntity,
        arg0: DrawableQueueManager,
        arg1: unknown,
        arg2: Float32Array,
        arg3: unknown,
        arg4?: number
    ): void {
        const var1 = EffectManager.getEffectState();
        const var2 = var1!.getEffect(EffectId.POINTLIGHT);
        const var3 = var1!.method_185(EffectId.SUNLIGHT_SHADOWS);
        const var4 = this.lightSources.method_368() > 0 && !var3 && var2.isEnabled();
        if (var4) {
            (var2 as { method_371: (arg0: PointLightList) => void }).method_371(this.lightSources);
        }
        let var5: Float32Array | undefined = undefined;
        if (this.field_1697[3] < 0) {
            var5 = this.field_1697;
        }
        (
            this.field_1231.method_1242() as ReturnType<typeof this.field_1231.method_1242> & {
                gatherDrawCommands: (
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
        ).gatherDrawCommands(arg0, arg3, arg1, this.field_1707 ? this.field_1226 : arg2, this.field_524, this.field_527, false, arg4, var5);
        arg0.setDrawGathering(RenderPassType.field_209, false);
        if (!var3 && (arg4 === undefined || arg4 === AlphaMode.BLENDED)) {
            (this.field_1231.method_1253 as ((arg0_2: typeof arg0, arg1_2: typeof arg1) => void) & typeof this.field_1231.method_1253)(
                arg0,
                arg1
            );
        }
        arg0.decreaseDrawCount(RenderPassType.field_209);
        if (var4) {
            var2.method_372();
        }
    }

    // 858 obf: bootstrap.boi._il
    mainDraw(this: PathingEntity, arg0: unknown, arg1: Float32Array, arg2: unknown, arg3?: number): void {
        const var1 = EffectManager.getEffectState();
        const var2 = var1!.getEffect(EffectId.POINTLIGHT);
        const var3 = var1!.method_185(EffectId.SUNLIGHT_SHADOWS);
        const var4 = this.lightSources.method_368() > 0 && !var3 && var2.isEnabled();
        if (var4) {
            (var2 as { method_371: (arg0: PointLightList) => void }).method_371(this.lightSources);
        }
        const var5 = this.field_1231.method_1242();
        let var6: Float32Array | undefined = undefined;
        if ((this as PathingEntity & { fadeIn: number }).fadeIn < 0) {
            var6 = this.field_1697;
        }
        (
            var5 as typeof var5 & {
                method_486: (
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
        ).method_486(arg2, arg0, this.field_1707 ? this.field_1226 : arg1, this.field_524, this.field_527, false, arg3, var6);
        if (!var3 && !var1!.method_185(EffectId.field_209) && (arg3 === undefined || arg3 === AlphaMode.BLENDED)) {
            this.field_1231.method_1254(arg0);
        }
        if (var4) {
            var2.method_372();
        }
    }

    // 858 obf: bootstrap.boi._wod
    method_1899(this: PathingEntity, arg0: number): void {
        const var1 = arg0 - this.tileUnit;
        if (var1 !== 0) {
            const var2 = this.getNode();
            (var2 as { getTranslation: (arg0: Float32Array<ArrayBuffer>) => void }).getTranslation(field_4105);
            field_4105[0] += (var1 * MapConstants.FINE_PER_TILE) / 2;
            field_4105[2] += (var1 * MapConstants.FINE_PER_TILE) / 2;
            (var2 as { method_1139: (arg0: Float32Array<ArrayBuffer>) => void }).method_1139(field_4105);
            this.tileUnit = arg0;
            this.field_1713 = true;
        }
    }

    // 858 obf: bootstrap.boi._wof
    method_1900(this: PathingEntity, arg0: CoordGrid, arg1: boolean): void {
        (this.getNode() as { getTranslation: (arg0: Float32Array<ArrayBuffer>) => void }).getTranslation(field_4105);
        let var1 = 0;
        if (!arg1) {
            var1 = this.tileUnit / 2;
        }
        arg0.level = this.getLevel();
        arg0.x = Math.floor(field_4105[0] / MapConstants.FINE_PER_TILE - var1);
        arg0.z = Math.floor(field_4105[2] / MapConstants.FINE_PER_TILE - var1);
    }

    // 858 obf: bootstrap.boi._woh
    method_1901(this: PathingEntity, arg0: CoordGrid): void {
        if (this.field_1700 < 1) {
            this.method_1900(arg0, false);
        } else {
            const var1 = this.tileUnit / 2;
            const var2 = this.method_1874(this.field_1700 - 1);
            arg0.level = var2.field_852.level;
            arg0.x = Math.floor(var2.field_852.field_851[0] / MapConstants.FINE_PER_TILE - var1);
            arg0.z = Math.floor(var2.field_852.field_851[2] / MapConstants.FINE_PER_TILE - var1);
        }
    }

    // 858 obf: bootstrap.boi._faj
    method_1902(this: PathingEntity, arg0: CoordFine): void {
        arg0.level = this.getLevel();
        (this.getNode() as { getTranslation: (arg0: unknown) => void }).getTranslation(arg0.field_851);
    }

    // 858 obf: bootstrap.boi._woj
    method_1903(this: PathingEntity, arg0: CoordFine): void {
        if (this.field_1700 < 1) {
            this.method_1902(arg0);
        } else {
            const var1 = this.method_1874(this.field_1700 - 1);
            arg0.set(var1.field_852);
        }
    }

    // 858 obf: bootstrap.boi._wol
    method_1904(this: PathingEntity): number {
        if (this.field_1700 < 1) {
            return MoveSpeed.field_1491;
        } else {
            const var1 = this.method_1874(this.field_1700 - 1);
            return var1.field_1689;
        }
    }

    // 858 obf: bootstrap.boi._wom
    method_1905(this: PathingEntity, arg0: number[]): void {
        (this.getNode() as { getTranslation: (arg0: number[]) => void }).getTranslation(arg0);
        arg0[1] += 1024;
    }

    // 858 obf: bootstrap.boi._won
    method_804(this: PathingEntity): boolean {
        let var1: number | undefined = undefined;

        const var2 = this.field_1686.sceneManager.getActiveWorld();
        if (var2 === null) {
            return false;
        }
        const var3 = this.getNode();
        if (!(var3 as { hasParent: () => unknown }).hasParent()) {
            const var4 = var2.getSceneRootNode();
            (var4.addChild as (arg0: unknown) => void)(var3);
            this.setParent(var4);
            this.setWorld(var2);
            if (this.slotID === (this.field_1686.getUserDetails() as { getPlayer: () => unknown } & { getSlotID: () => number }).getSlotID() && (this.field_1686.getUserDetails() as { getPlayer: () => unknown } & { method_1931: () => unknown }).method_1931()) {
                this.field_1686.mainLogicManager.method_1927(this.field_1686.field_1434.getGraphicsDefaults().method_1926());
                (this.field_1686.getUserDetails() as { getPlayer: () => unknown } & { method_1932: (arg0: boolean) => void }).method_1932(
                    false
                );
            }
        }
        const var5 = this.field_1686.field_1434.method_1634();
        if (this.method_1897(var5)) {
            if (this.getSharedVertex6 !== null && !this.field_1231.method_1236()) {
                this.field_1231.setAnimation(this.getSharedVertex6[0], 0, this.getSharedVertex7);
            }
            if (this.field_1231.method_1236()) {
                this.field_1703++;
                this.field_1705++;
                this.getSharedVertex9++;
                return false;
            }
        }
        if (this.field_1703 > var5) {
            this.method_1908(var5);
            return true;
        }
        if (this.field_1705 > var5) {
            this.method_1909(var5);
            return true;
        }
        let var6 = MoveSpeed.field_1491;
        const var7 = field_4105;
        if (this.field_1700 > 0) {
            const var8 = this.field_1231.method_1234();
            if (var8 !== null && !(var8 as typeof var8 & { method_1228: (arg0: number) => unknown }).method_1228(this.getSharedVertex8)) {
                this.getSharedVertex9++;
                return false;
            }
            for (let var9 = 0; var9 < this.field_1712.length; var9++) {
                if (this.field_1712[var9] !== undefined && !this.field_1712[var9]!.method_1228(this.getSharedVertex8)) {
                    this.getSharedVertex9++;
                    return false;
                }
            }
            const var10 = field_4106;
            (var3 as { getTranslation: (arg0: Float32Array<ArrayBuffer>) => void }).getTranslation(var7);
            const var11 = this.method_1874(0);
            const var12 = var11.field_852.field_851;
            vec3.subtract(var12, var7, var10);
            var6 = var11.field_1689;
            if (var11.field_852.level !== this.getLevel() || Math.abs(var10[0]) > MapConstants.FINE_PER_TILE * 2 || Math.abs(var10[2]) > MapConstants.FINE_PER_TILE * 2) {
                const var13 = this.method_1874(this.field_1700 - 1);
                this.method_1913(var13.field_852, true);
                this.method_1876();
                return true;
            }
            var1 = AngleUtils_.method_1308(var10[0], var10[2]);
            if (var10[0] !== 0 || var10[2] !== 0) {
                this.method_1842(var1);
            }
            let var14 = MapConstants.FINE_PER_TILE / 32;
            const var15 = false;
            let var16 = true;
            if ((this as PathingEntity & { field_1664: unknown }).field_1664 !== undefined && (this as PathingEntity & { field_1664: unknown }).field_1664 !== null) {
                var16 = (this as PathingEntity & { field_1664: { walksmoothing: boolean } }).field_1664.walksmoothing;
            }
            if (var16) {
                if (!var15) {
                    if (this.field_1700 > 3) {
                        var14 = MapConstants.FINE_PER_TILE / 16;
                    } else if (this.field_1700 > 2) {
                        var14 = MapConstants.FINE_PER_TILE / 32 + MapConstants.FINE_PER_TILE / 64;
                    }
                }
            } else if (!var15) {
                if (this.field_1700 > 2) {
                    var14 = MapConstants.FINE_PER_TILE / 16;
                } else if (this.field_1700 > 1) {
                    var14 = MapConstants.FINE_PER_TILE / 32 + MapConstants.FINE_PER_TILE / 64;
                }
            }

            if (var6 === MoveSpeed.field_1492) {
                var14 /= 2;
            } else if (var6 === MoveSpeed.field_1493) {
                var14 *= 2;
            }

            if (this.getSharedVertex9 > 0) {
                var14 = MapConstants.FINE_PER_TILE / 16;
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

            (var3 as { method_1139: (arg0: Float32Array<ArrayBuffer>) => void }).method_1139(var7);
            if (var7[0] === var12[0] && var7[2] === var12[2]) {
                this.method_1876();
            }
            this.getSharedVertex3 = true;
            this.field_1713 = true;
        } else {
            this.getSharedVertex9 = 0;
        }
        if (this.getSharedVertex5 !== null) {
            this.method_1910(var6, var1);
        }
        if (this.getSharedVertex6 !== null && !this.field_1231.method_1236()) {
            if (this.field_1231.setAnimation(this.getSharedVertex6[MoveSpeed.method_1459(var6)], 0, this.getSharedVertex7) !== null) {
                this.getSharedVertex8 = this.field_1700;
            }
        }
        (var3 as { setPositionY: (arg0: number) => void }).setPositionY(this.method_1118(0, 0, true) + field_4101);
        if (this.field_1111 === false) {
            return true;
        }
        this.method_1915();
        return true;
    }

    // 858 obf: bootstrap.boi._wop
    method_1906(this: PathingEntity): undefined {
        if (this.getSharedVertex5 !== null) {
            if (this.getSharedVertex5.getOffsetX() !== 0 || this.getSharedVertex5.getOffsetY() !== 0) {
                this.method_1907(
                    this.getSharedVertex5.getOffsetX(),
                    this.getSharedVertex5.getOffsetY(),
                    this.getSharedVertex5.method_1850(),
                    this.getSharedVertex5.method_1851()
                );
                return;
            }
        }
        this.field_1225 = undefined;
        this.field_1131 = false;
    }

    // 858 obf: bootstrap.boi._woq
    method_1907(this: PathingEntity, arg0: number, arg1: number, arg2: number, arg3: number): void {
        const var1 = Math.PI * 2;

        this.field_1225 = undefined;
        const var6 = arg0 / 2;
        const var7 = arg1 / 2;
        field_4105[0] = field_4105[1] = 0;
        field_4105[2] = 1;
        quat4.multiplyVec3(
            (
                this.getNode() as { getRotationQuat: (arg0: Float32Array<ArrayBuffer>) => number[] | Float32Array<ArrayBufferLike> }
            ).getRotationQuat(field_4107),
            field_4105
        );
        const var8 = Math.atan2(field_4105[0], field_4105[2]);
        const var9 = Math.sin(var8);
        const var10 = Math.cos(var8);
        let var2 = -var6;
        let var3 = -var7;
        let var4 = var3 * var9 + var2 * var10;
        let var5 = var3 * var10 - var2 * var9;
        const var11 = this.method_1117(var4, var5, true);
        var2 = var6;
        var3 = -var7;
        var4 = var3 * var9 + var2 * var10;
        var5 = var3 * var10 - var2 * var9;
        const var12 = this.method_1117(var4, var5, true);
        var2 = -var6;
        var3 = var7;
        var4 = var3 * var9 + var2 * var10;
        var5 = var3 * var10 - var2 * var9;
        const var13 = this.method_1117(var4, var5, true);
        var2 = var6;
        var3 = var7;
        var4 = var3 * var9 + var2 * var10;
        var5 = var3 * var10 - var2 * var9;
        const var14 = this.method_1117(var4, var5, true);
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
                this.field_1225 = mat4.identity(this.field_1708);
                mat4.rotateX(this.field_1225, var19);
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
                if (this.field_1225 === undefined) {
                    this.field_1225 = mat4.identity(this.field_1708);
                }
                mat4.rotateZ(this.field_1225, var21);
            }
        }
        let var23 = var11 + var14;
        if (var12 + var13 > var23) {
            var23 = var12 + var13;
        }
        if (var23 !== 0) {
            field_4105[0] = field_4105[2] = 0;
            field_4105[1] = var23 / 2;
            if (this.field_1225 === undefined) {
                this.field_1225 = mat4.identity(this.field_1708);
            }
            mat4.translate(this.field_1225, field_4105);
        }
    }

    // 858 obf: bootstrap.boi._wos
    method_1908(this: PathingEntity, arg0: number): void {
        const var1 = this.field_1703 - arg0;
        this.getPosition(field_4105);
        field_4105[0] += (this.field_1702[0] - field_4105[0]) / var1;
        field_4105[2] += (this.field_1702[2] - field_4105[2]) / var1;
        const var2 = this.getNode();
        (var2 as { method_1139: (arg0: Float32Array<ArrayBuffer>) => void }).method_1139(field_4105);
        (var2 as { setPositionY: (arg0: number) => void }).setPositionY(this.method_1118(0, 0, true) + field_4101);
        this.getSharedVertex9 = 0;
        this.method_1842(this.field_1706);
        this.method_1915();
    }

    // 858 obf: bootstrap.boi._wou
    method_1909(this: PathingEntity, arg0: number): void {
        const var1 = this.field_1705 - this.field_1703;
        const var2 = arg0 - this.field_1703;
        field_4105[0] = (this.field_1702[0] * (var1 - var2) + this.field_1704[0] * var2) / var1;
        field_4105[2] = (this.field_1702[2] * (var1 - var2) + this.field_1704[2] * var2) / var1;
        const var3 = this.getNode();
        (var3 as { method_1139: (arg0: Float32Array<ArrayBuffer>) => void }).method_1139(field_4105);
        (var3 as { setPositionY: (arg0: number) => void }).setPositionY(this.method_1118(0, 0, true) + field_4101);
        this.getSharedVertex9 = 0;
        this.method_1842(this.field_1706);
        this.method_1915();
    }

    // 858 obf: bootstrap.boi._wov
    method_1910(this: PathingEntity, arg0: number, arg1: number | undefined): undefined {
        if (arg0 === MoveSpeed.field_1491) {
            if (!this.field_1711.method_587()) {
                if (this.field_1711.method_1824()) {
                    const var1 = this.getSharedVertex5!.getReadyAnimL();
                    if (var1 !== -1) {
                        this.field_1231.method_1243(var1);
                        return;
                    }
                } else {
                    const var2 = this.getSharedVertex5!.getReadyAnimR();
                    if (var2 !== -1) {
                        this.field_1231.method_1243(var2);
                        return;
                    }
                }
            }
            const var3 = this.field_1231.method_1230();
            if (var3 === null || !var3.method_1220()) {
                this.method_1896();
                return;
            }
        } else {
            field_4105[0] = 0;
            field_4105[1] = 0;
            field_4105[2] = -1;
            (this.getNode() as { getRotationQuat: (arg0: Float32Array<ArrayBuffer>) => void }).getRotationQuat(field_4107);
            quat4.multiplyVec3(field_4107, field_4105);
            const var4 = AngleUtils_.method_1308(field_4105[0], field_4105[2]);
            field_4105[0] = 0;
            field_4105[1] = 0;
            field_4105[2] = -1;
            this.field_1711.method_1821(field_4107);
            quat4.multiplyVec3(field_4107, field_4105);
            const var5 = AngleUtils_.method_1308(field_4105[0], field_4105[2]);
            const var6 = AngleUtils_.method_1309(var5 - var4);
            if (this.field_1711.method_1838() && var6 <= Math.PI / 4 && var6 >= -Math.PI / 4) {
                const var7 = AngleUtils_.method_1309(arg1! - var4);
                let var8 = this.getSharedVertex5!.getWalkAnim as {
                    // 858 obf: bootstrap.call
                    call: (
                        arg0: {
                            method_1849: () => number;
                            getOffsetX: () => number;
                            getOffsetY: () => number;
                            method_1850: () => number;
                            method_1851: () => number;
                            getReadyAnimL: () => number;
                            getReadyAnimR: () => number;
                            getWalkAnim: unknown;
                            getWalkAnimB: unknown;
                            getWalkAnimL: unknown;
                            getWalkAnimR: unknown;
                            getRunAnim: () => number;
                            getRunAnimB: unknown;
                            getRunAnimL: unknown;
                            getRunAnimR: unknown;
                            getCrawlAnim: () => number;
                            getCrawlAnimB: unknown;
                            getCrawlAnimL: unknown;
                            getCrawlAnimR: unknown;
                            method_1852: unknown;
                            method_1853: unknown;
                            method_1854: unknown;
                            method_1855: unknown;
                            method_1856: unknown;
                            method_1857: unknown;
                            getOverlayHeight: () => number;
                        } | null
                    ) => number;
                };
                let var9 = this.getSharedVertex5!.getWalkAnimB;
                let var10 = this.getSharedVertex5!.getWalkAnimL as {
                    // 858 obf: bootstrap.call
                    call: (
                        arg0: {
                            method_1849: () => number;
                            getOffsetX: () => number;
                            getOffsetY: () => number;
                            method_1850: () => number;
                            method_1851: () => number;
                            getReadyAnimL: () => number;
                            getReadyAnimR: () => number;
                            getWalkAnim: unknown;
                            getWalkAnimB: unknown;
                            getWalkAnimL: unknown;
                            getWalkAnimR: unknown;
                            getRunAnim: () => number;
                            getRunAnimB: unknown;
                            getRunAnimL: unknown;
                            getRunAnimR: unknown;
                            getCrawlAnim: () => number;
                            getCrawlAnimB: unknown;
                            getCrawlAnimL: unknown;
                            getCrawlAnimR: unknown;
                            method_1852: unknown;
                            method_1853: unknown;
                            method_1854: unknown;
                            method_1855: unknown;
                            method_1856: unknown;
                            method_1857: unknown;
                            getOverlayHeight: () => number;
                        } | null
                    ) => number;
                };
                let var11 = this.getSharedVertex5!.getWalkAnimR as {
                    // 858 obf: bootstrap.call
                    call: (
                        arg0: {
                            method_1849: () => number;
                            getOffsetX: () => number;
                            getOffsetY: () => number;
                            method_1850: () => number;
                            method_1851: () => number;
                            getReadyAnimL: () => number;
                            getReadyAnimR: () => number;
                            getWalkAnim: unknown;
                            getWalkAnimB: unknown;
                            getWalkAnimL: unknown;
                            getWalkAnimR: unknown;
                            getRunAnim: () => number;
                            getRunAnimB: unknown;
                            getRunAnimL: unknown;
                            getRunAnimR: unknown;
                            getCrawlAnim: () => number;
                            getCrawlAnimB: unknown;
                            getCrawlAnimL: unknown;
                            getCrawlAnimR: unknown;
                            method_1852: unknown;
                            method_1853: unknown;
                            method_1854: unknown;
                            method_1855: unknown;
                            method_1856: unknown;
                            method_1857: unknown;
                            getOverlayHeight: () => number;
                        } | null
                    ) => number;
                };
                if (arg0 === MoveSpeed.field_1493 && this.getSharedVertex5!.getRunAnim() !== -1) {
                    var8 = this.getSharedVertex5!.getRunAnim;
                    var9 = this.getSharedVertex5!.getRunAnimB;
                    var10 = this.getSharedVertex5!.getRunAnimL as {
                        // 858 obf: bootstrap.call
                        call: (
                            arg0: {
                                method_1849: () => number;
                                getOffsetX: () => number;
                                getOffsetY: () => number;
                                method_1850: () => number;
                                method_1851: () => number;
                                getReadyAnimL: () => number;
                                getReadyAnimR: () => number;
                                getWalkAnim: unknown;
                                getWalkAnimB: unknown;
                                getWalkAnimL: unknown;
                                getWalkAnimR: unknown;
                                getRunAnim: () => number;
                                getRunAnimB: unknown;
                                getRunAnimL: unknown;
                                getRunAnimR: unknown;
                                getCrawlAnim: () => number;
                                getCrawlAnimB: unknown;
                                getCrawlAnimL: unknown;
                                getCrawlAnimR: unknown;
                                method_1852: unknown;
                                method_1853: unknown;
                                method_1854: unknown;
                                method_1855: unknown;
                                method_1856: unknown;
                                method_1857: unknown;
                                getOverlayHeight: () => number;
                            } | null
                        ) => number;
                    };
                    var11 = this.getSharedVertex5!.getRunAnimR as {
                        // 858 obf: bootstrap.call
                        call: (
                            arg0: {
                                method_1849: () => number;
                                getOffsetX: () => number;
                                getOffsetY: () => number;
                                method_1850: () => number;
                                method_1851: () => number;
                                getReadyAnimL: () => number;
                                getReadyAnimR: () => number;
                                getWalkAnim: unknown;
                                getWalkAnimB: unknown;
                                getWalkAnimL: unknown;
                                getWalkAnimR: unknown;
                                getRunAnim: () => number;
                                getRunAnimB: unknown;
                                getRunAnimL: unknown;
                                getRunAnimR: unknown;
                                getCrawlAnim: () => number;
                                getCrawlAnimB: unknown;
                                getCrawlAnimL: unknown;
                                getCrawlAnimR: unknown;
                                method_1852: unknown;
                                method_1853: unknown;
                                method_1854: unknown;
                                method_1855: unknown;
                                method_1856: unknown;
                                method_1857: unknown;
                                getOverlayHeight: () => number;
                            } | null
                        ) => number;
                    };
                } else if (arg0 === MoveSpeed.field_1492 && this.getSharedVertex5!.getCrawlAnim() !== -1) {
                    var8 = this.getSharedVertex5!.getCrawlAnim;
                    var9 = this.getSharedVertex5!.getCrawlAnimB;
                    var10 = this.getSharedVertex5!.getCrawlAnimL as {
                        // 858 obf: bootstrap.call
                        call: (
                            arg0: {
                                method_1849: () => number;
                                getOffsetX: () => number;
                                getOffsetY: () => number;
                                method_1850: () => number;
                                method_1851: () => number;
                                getReadyAnimL: () => number;
                                getReadyAnimR: () => number;
                                getWalkAnim: unknown;
                                getWalkAnimB: unknown;
                                getWalkAnimL: unknown;
                                getWalkAnimR: unknown;
                                getRunAnim: () => number;
                                getRunAnimB: unknown;
                                getRunAnimL: unknown;
                                getRunAnimR: unknown;
                                getCrawlAnim: () => number;
                                getCrawlAnimB: unknown;
                                getCrawlAnimL: unknown;
                                getCrawlAnimR: unknown;
                                method_1852: unknown;
                                method_1853: unknown;
                                method_1854: unknown;
                                method_1855: unknown;
                                method_1856: unknown;
                                method_1857: unknown;
                                getOverlayHeight: () => number;
                            } | null
                        ) => number;
                    };
                    var11 = this.getSharedVertex5!.getCrawlAnimR as {
                        // 858 obf: bootstrap.call
                        call: (
                            arg0: {
                                method_1849: () => number;
                                getOffsetX: () => number;
                                getOffsetY: () => number;
                                method_1850: () => number;
                                method_1851: () => number;
                                getReadyAnimL: () => number;
                                getReadyAnimR: () => number;
                                getWalkAnim: unknown;
                                getWalkAnimB: unknown;
                                getWalkAnimL: unknown;
                                getWalkAnimR: unknown;
                                getRunAnim: () => number;
                                getRunAnimB: unknown;
                                getRunAnimL: unknown;
                                getRunAnimR: unknown;
                                getCrawlAnim: () => number;
                                getCrawlAnimB: unknown;
                                getCrawlAnimL: unknown;
                                getCrawlAnimR: unknown;
                                method_1852: unknown;
                                method_1853: unknown;
                                method_1854: unknown;
                                method_1855: unknown;
                                method_1856: unknown;
                                method_1857: unknown;
                                getOverlayHeight: () => number;
                            } | null
                        ) => number;
                    };
                }

                if (var7 >= Math.PI / 4 && var7 <= (3 * Math.PI) / 4 && var11.call(this.getSharedVertex5) !== -1) {
                    this.field_1231.method_1243(var11.call(this.getSharedVertex5));
                } else if (var7 <= -Math.PI / 4 && var7 >= (-3 * Math.PI) / 4 && var10.call(this.getSharedVertex5) !== -1) {
                    this.field_1231.method_1243(var10.call(this.getSharedVertex5));
                } else if (var7 > (3 * Math.PI) / 4 || (var7 < (-3 * Math.PI) / 4 && (var9 as { call: (arg0: unknown) => number }).call(this.getSharedVertex5) !== -1)) {
                    this.field_1231.method_1243((var9 as { call: (arg0: unknown) => number }).call(this.getSharedVertex5));
                } else {
                    this.field_1231.method_1243(var8.call(this.getSharedVertex5));
                }

                return;
            }
            if (!this.field_1711.method_587()) {
                let var12 = this.getSharedVertex5!.getWalkAnim as {
                    // 858 obf: bootstrap.call
                    call: (
                        arg0: {
                            method_1849: () => number;
                            getOffsetX: () => number;
                            getOffsetY: () => number;
                            method_1850: () => number;
                            method_1851: () => number;
                            getReadyAnimL: () => number;
                            getReadyAnimR: () => number;
                            getWalkAnim: unknown;
                            getWalkAnimB: unknown;
                            getWalkAnimL: unknown;
                            getWalkAnimR: unknown;
                            getRunAnim: () => number;
                            getRunAnimB: unknown;
                            getRunAnimL: unknown;
                            getRunAnimR: unknown;
                            getCrawlAnim: () => number;
                            getCrawlAnimB: unknown;
                            getCrawlAnimL: unknown;
                            getCrawlAnimR: unknown;
                            method_1852: unknown;
                            method_1853: unknown;
                            method_1854: unknown;
                            method_1855: unknown;
                            method_1856: unknown;
                            method_1857: unknown;
                            getOverlayHeight: () => number;
                        } | null
                    ) => number;
                };
                let var13 = this.getSharedVertex5!.method_1852 as {
                    // 858 obf: bootstrap.call
                    call: (
                        arg0: {
                            method_1849: () => number;
                            getOffsetX: () => number;
                            getOffsetY: () => number;
                            method_1850: () => number;
                            method_1851: () => number;
                            getReadyAnimL: () => number;
                            getReadyAnimR: () => number;
                            getWalkAnim: unknown;
                            getWalkAnimB: unknown;
                            getWalkAnimL: unknown;
                            getWalkAnimR: unknown;
                            getRunAnim: () => number;
                            getRunAnimB: unknown;
                            getRunAnimL: unknown;
                            getRunAnimR: unknown;
                            getCrawlAnim: () => number;
                            getCrawlAnimB: unknown;
                            getCrawlAnimL: unknown;
                            getCrawlAnimR: unknown;
                            method_1852: unknown;
                            method_1853: unknown;
                            method_1854: unknown;
                            method_1855: unknown;
                            method_1856: unknown;
                            method_1857: unknown;
                            getOverlayHeight: () => number;
                        } | null
                    ) => number;
                };
                let var14 = this.getSharedVertex5!.method_1853 as {
                    // 858 obf: bootstrap.call
                    call: (
                        arg0: {
                            method_1849: () => number;
                            getOffsetX: () => number;
                            getOffsetY: () => number;
                            method_1850: () => number;
                            method_1851: () => number;
                            getReadyAnimL: () => number;
                            getReadyAnimR: () => number;
                            getWalkAnim: unknown;
                            getWalkAnimB: unknown;
                            getWalkAnimL: unknown;
                            getWalkAnimR: unknown;
                            getRunAnim: () => number;
                            getRunAnimB: unknown;
                            getRunAnimL: unknown;
                            getRunAnimR: unknown;
                            getCrawlAnim: () => number;
                            getCrawlAnimB: unknown;
                            getCrawlAnimL: unknown;
                            getCrawlAnimR: unknown;
                            method_1852: unknown;
                            method_1853: unknown;
                            method_1854: unknown;
                            method_1855: unknown;
                            method_1856: unknown;
                            method_1857: unknown;
                            getOverlayHeight: () => number;
                        } | null
                    ) => number;
                };
                if (arg0 === MoveSpeed.field_1493 && this.getSharedVertex5!.getRunAnim() !== -1) {
                    var12 = this.getSharedVertex5!.getRunAnim;
                    var13 = this.getSharedVertex5!.method_1854 as {
                        // 858 obf: bootstrap.call
                        call: (
                            arg0: {
                                method_1849: () => number;
                                getOffsetX: () => number;
                                getOffsetY: () => number;
                                method_1850: () => number;
                                method_1851: () => number;
                                getReadyAnimL: () => number;
                                getReadyAnimR: () => number;
                                getWalkAnim: unknown;
                                getWalkAnimB: unknown;
                                getWalkAnimL: unknown;
                                getWalkAnimR: unknown;
                                getRunAnim: () => number;
                                getRunAnimB: unknown;
                                getRunAnimL: unknown;
                                getRunAnimR: unknown;
                                getCrawlAnim: () => number;
                                getCrawlAnimB: unknown;
                                getCrawlAnimL: unknown;
                                getCrawlAnimR: unknown;
                                method_1852: unknown;
                                method_1853: unknown;
                                method_1854: unknown;
                                method_1855: unknown;
                                method_1856: unknown;
                                method_1857: unknown;
                                getOverlayHeight: () => number;
                            } | null
                        ) => number;
                    };
                    var14 = this.getSharedVertex5!.method_1855 as {
                        // 858 obf: bootstrap.call
                        call: (
                            arg0: {
                                method_1849: () => number;
                                getOffsetX: () => number;
                                getOffsetY: () => number;
                                method_1850: () => number;
                                method_1851: () => number;
                                getReadyAnimL: () => number;
                                getReadyAnimR: () => number;
                                getWalkAnim: unknown;
                                getWalkAnimB: unknown;
                                getWalkAnimL: unknown;
                                getWalkAnimR: unknown;
                                getRunAnim: () => number;
                                getRunAnimB: unknown;
                                getRunAnimL: unknown;
                                getRunAnimR: unknown;
                                getCrawlAnim: () => number;
                                getCrawlAnimB: unknown;
                                getCrawlAnimL: unknown;
                                getCrawlAnimR: unknown;
                                method_1852: unknown;
                                method_1853: unknown;
                                method_1854: unknown;
                                method_1855: unknown;
                                method_1856: unknown;
                                method_1857: unknown;
                                getOverlayHeight: () => number;
                            } | null
                        ) => number;
                    };
                } else if (arg0 === MoveSpeed.field_1492 && this.getSharedVertex5!.getCrawlAnim() !== -1) {
                    var12 = this.getSharedVertex5!.getCrawlAnim;
                    var13 = this.getSharedVertex5!.method_1856 as {
                        // 858 obf: bootstrap.call
                        call: (
                            arg0: {
                                method_1849: () => number;
                                getOffsetX: () => number;
                                getOffsetY: () => number;
                                method_1850: () => number;
                                method_1851: () => number;
                                getReadyAnimL: () => number;
                                getReadyAnimR: () => number;
                                getWalkAnim: unknown;
                                getWalkAnimB: unknown;
                                getWalkAnimL: unknown;
                                getWalkAnimR: unknown;
                                getRunAnim: () => number;
                                getRunAnimB: unknown;
                                getRunAnimL: unknown;
                                getRunAnimR: unknown;
                                getCrawlAnim: () => number;
                                getCrawlAnimB: unknown;
                                getCrawlAnimL: unknown;
                                getCrawlAnimR: unknown;
                                method_1852: unknown;
                                method_1853: unknown;
                                method_1854: unknown;
                                method_1855: unknown;
                                method_1856: unknown;
                                method_1857: unknown;
                                getOverlayHeight: () => number;
                            } | null
                        ) => number;
                    };
                    var14 = this.getSharedVertex5!.method_1857 as {
                        // 858 obf: bootstrap.call
                        call: (
                            arg0: {
                                method_1849: () => number;
                                getOffsetX: () => number;
                                getOffsetY: () => number;
                                method_1850: () => number;
                                method_1851: () => number;
                                getReadyAnimL: () => number;
                                getReadyAnimR: () => number;
                                getWalkAnim: unknown;
                                getWalkAnimB: unknown;
                                getWalkAnimL: unknown;
                                getWalkAnimR: unknown;
                                getRunAnim: () => number;
                                getRunAnimB: unknown;
                                getRunAnimL: unknown;
                                getRunAnimR: unknown;
                                getCrawlAnim: () => number;
                                getCrawlAnimB: unknown;
                                getCrawlAnimL: unknown;
                                getCrawlAnimR: unknown;
                                method_1852: unknown;
                                method_1853: unknown;
                                method_1854: unknown;
                                method_1855: unknown;
                                method_1856: unknown;
                                method_1857: unknown;
                                getOverlayHeight: () => number;
                            } | null
                        ) => number;
                    };
                }

                if (this.field_1711.method_1824() && var13.call(this.getSharedVertex5) !== -1) {
                    this.field_1231.method_1243(var13.call(this.getSharedVertex5));
                } else if (!this.field_1711.method_1824() && var14.call(this.getSharedVertex5) !== -1) {
                    this.field_1231.method_1243(var14.call(this.getSharedVertex5));
                } else {
                    this.field_1231.method_1243(var12.call(this.getSharedVertex5));
                }

                return;
            }
            if (arg0 === MoveSpeed.field_1493 && this.getSharedVertex5!.getRunAnim() !== -1) {
                this.field_1231.method_1243(this.getSharedVertex5!.getRunAnim());
            } else if (arg0 === MoveSpeed.field_1492 && this.getSharedVertex5!.getCrawlAnim() !== -1) {
                this.field_1231.method_1243(this.getSharedVertex5!.getCrawlAnim());
            } else {
                this.field_1231.method_1243((this.getSharedVertex5!.getWalkAnim as () => number)());
            }
        }
    }

    // 858 obf: bootstrap.boi._wow
    method_1911(this: PathingEntity, arg0: number): undefined {
        const var1 = this.field_1686.sceneManager.getActiveWorld();
        if (var1 !== null) {
            (this.getNode() as { getTranslation: (arg0: Float32Array<ArrayBufferLike>) => void }).getTranslation(field_4104.field_851);
            field_4104.level = this.getLevel();
            const var2 = this.lightSources.getRecents();
            const var3 = (var1 as typeof var1 & { method_1273: (arg0: CoordFine, arg1: unknown[], arg2: boolean) => number }).method_1273(
                field_4104,
                var2,
                false
            );
            if (var3 === -1) {
                return;
            }
            this.lightSources.method_912(var3);
            for (let var4 = 0; var4 < var3; var4++) {
                (var2[var4] as { update: (arg0: number, arg1: boolean) => void }).update(arg0, false);
            }
            this.getSharedVertex3 = false;
        }
    }

    // 858 obf: bootstrap.boi._wox
    method_1912(this: PathingEntity): undefined {
        const var1 = this.field_1686.sceneManager.getActiveWorld();
        if (var1 === null) {
            return;
        }
        (this.getNode() as { getTranslation: (arg0: Float32Array<ArrayBuffer>) => void }).getTranslation(field_4105);
        const var2 = method_3649(
            (
                var1 as typeof var1 & {
                    method_1125: () => {
                        // 858 obf: bootstrap._hei
                        getTileLink: (arg0: number, arg1: number, arg2: number) => number;
                    };
                }
            ).method_1125(),
            this.getLevel(),
            Math.floor(field_4105[0] / MapConstants.FINE_PER_TILE),
            Math.floor(field_4105[2] / MapConstants.FINE_PER_TILE),
            this.tileUnit
        );
        if (var2 === null) {
            return;
        } else {
            this.method_1095(var2);
            this.field_1713 = false;
        }
    }

    // 858 obf: bootstrap.boi._woy
    method_1913(this: PathingEntity, arg0: CoordFine, arg1: boolean): undefined {
        if (!arg1) {
            const var1 = field_4105;
            const var2 = field_4106;
            this.node!.getTranslation(var1);
            vec3.subtract(arg0.field_851, var1, var2);
            if (arg0.level === this.getLevel() && Math.abs(var2[0]) < MapConstants.FINE_PER_TILE * 4 && Math.abs(var2[2]) < MapConstants.FINE_PER_TILE * 4) {
                this.method_1875(arg0, MoveSpeed.WALK);
                return;
            }
        }
        this.field_1700 = 0;
        this.getSharedVertex8 = 0;
        this.getSharedVertex9 = 0;
        this.method_1875(arg0, MoveSpeed.field_1491);
        this.setLevel(arg0.level);
        (this.getNode() as { method_1139: (arg0: Float32Array<ArrayBufferLike>) => void }).method_1139(arg0.field_851);
        (this.getNode() as { setPositionY: (arg0: number) => void }).setPositionY(this.method_1118(0, 0, true) + field_4101);
    }

    // 858 obf: bootstrap.boi._woz
    method_1914(this: PathingEntity, arg0: number): void {
        quat4.fromAngleAxis(field_4102, arg0, field_4107);
        (this.getNode() as { setRotationQuat: (arg0: Float32Array<ArrayBuffer>) => void }).setRotationQuat(field_4107);
    }

    // 858 obf: bootstrap.boi._wpb
    method_1915(this: PathingEntity): void {
        const var1 = this.getNode();
        (var1 as { getRotationQuat: (arg0: Float32Array<ArrayBuffer>) => void }).getRotationQuat(field_4107);
        this.method_1900(field_4103, true);
        field_4105[0] = field_4103.x;
        field_4105[1] = field_4103.level;
        field_4105[2] = field_4103.z;
        this.getPosition(field_4106);
        const var2 = this.field_1700 > 0 && this.getSharedVertex9 === 0;
        (var1 as { setRotationQuat: (arg0: unknown) => void }).setRotationQuat(
            this.field_1711.method_1844(field_4105, field_4106, field_4107, var2)
        );
    }

    // 858 obf: bootstrap.boi._fwc
    getOverlayHeight(this: PathingEntity): number {
        return this.method_1916();
    }

    // 858 obf: bootstrap.boi._wpd
    method_1916(this: PathingEntity): number {
        let var1 = 0;
        if (this.getSharedVertex5 !== null) {
            var1 = this.getSharedVertex5.getOverlayHeight();
        }
        const var2 = this.field_1231.method_1242();
        if (var2 !== null && var2 !== undefined) {
            const var3 = var2.getAABB();
            var1 += (var3 as { getHeight: () => number }).getHeight();
        }
        return var1;
    }

    // 858 obf: bootstrap.boi._vnn
    method_1917(): boolean {
        return true;
    }

    // 858 obf: bootstrap.boi._wpe
    method_1462(this: PathingEntity, arg0: number[], arg1: number, arg2: unknown): void {
        this.method_1919(arg0, arg1, true, arg2);
    }

    // 858 obf: bootstrap.boi._wpg
    method_1918(this: PathingEntity, arg0: number[], arg1: number, arg2: unknown): void {
        this.method_1919(arg0, arg1, false, arg2);
    }

    // 858 obf: bootstrap.boi._wpi
    method_1919(this: PathingEntity, arg0: number[], arg1: number, arg2: boolean, arg3: unknown): undefined {
        if (this.getSharedVertex6 !== null) {
            let var1 = true;
            for (let var2 = 0; var2 < MoveSpeed.COUNT; var2++) {
                if (this.getSharedVertex6[var2] !== arg0[var2]) {
                    var1 = false;
                    break;
                }
            }
            if (var1) {
                const var3 = this.field_1231.method_1234();
                if (var3 !== null && var3.isLoaded()) {
                    const var4 = (var3 as typeof var3 & { method_1218: () => { method_631: () => number } }).method_1218().method_631();
                    if (var4 === AnimationConstants.field_279) {
                        (var3 as typeof var3 & { reset: (arg0: number, arg1: number) => void }).reset(
                            this.field_1686.field_1434.method_1634(),
                            arg1
                        );
                    }
                    if (var4 === AnimationConstants.field_280) {
                        (var3 as typeof var3 & { method_1207: () => void }).method_1207();
                    }
                }
                return;
            }
        }
        let var5 = true;
        let var6 = this.getSharedVertex6 === null;
        let var7: {
            // 858 obf: bootstrap._dpn
            getPriority: () => number;
        } | null = null;
        let var8: {
            // 858 obf: bootstrap._dpn
            getPriority: () => number;
        } | null = null;
        for (let var9 = 0; var9 < MoveSpeed.COUNT; var9++) {
            if (arg0[var9] !== -1) {
                var5 = false;
            }
            if (var6) {
                continue;
            }
            var7 = (
                this.getSharedVertex6 !== null && this.getSharedVertex6[var9] !== -1
                    ? this.field_1686.configProvider.getConfigType(Js5ConfigGroup_.SEQTYPE.groupId, this.getSharedVertex6[var9])
                    : null
            ) as {
                // 858 obf: bootstrap._dpn
                getPriority: () => number;
            } | null;
            var8 = (
                arg0[var9] !== -1 ? this.field_1686.configProvider.getConfigType(Js5ConfigGroup_.SEQTYPE.groupId, arg0[var9]) : null
            ) as {
                // 858 obf: bootstrap._dpn
                getPriority: () => number;
            } | null;
            if (var7 === null || var8 === null || var7.getPriority() <= var8.getPriority()) {
                var6 = true;
            }
        }
        if (var5 || var6) {
            this.field_1231.method_1256(arg1);
            if (arg2) {
                this.getSharedVertex8 = this.field_1700;
            }
            (this.field_1231.setAnimation as ((arg0: null) => boolean) & typeof this.field_1231.setAnimation)(null);
            if (var5) {
                this.getSharedVertex6 = null;
                this.getSharedVertex7 = undefined;
            } else {
                if (this.getSharedVertex6 === null) {
                    this.getSharedVertex6 = new Int32Array(MoveSpeed.COUNT);
                }
                for (let var10 = 0; var10 < MoveSpeed.COUNT; var10++) {
                    this.getSharedVertex6[var10] = arg0[var10];
                }
                this.getSharedVertex7 = arg3;
            }
        }
    }

    // 858 obf: bootstrap.boi._met
    method_1255(this: PathingEntity): void {
        if (this.field_1231.method_1255()) {
            this.getSharedVertex6 = null;
        }
        for (let var1 = 0; var1 < this.field_1712.length; var1++) {
            if (this.field_1712[var1] !== undefined && this.field_1712[var1]!.method_1229()) {
                this.field_1712[var1]!.destroy();
                this.field_1712[var1] = undefined;
            }
        }
    }

    // 858 obf: bootstrap.boi._wpj
    method_1920(this: PathingEntity, arg0: number | undefined): void {
        if (this.field_1716 !== this.field_1715) {
            this.method_1921();
        }
        if (arg0 === -1) {
            arg0 = undefined;
        }
        this.field_1716 = arg0;
    }

    // 858 obf: bootstrap.boi._wpm
    method_1921(this: PathingEntity): void {
        if (this.field_1715 !== undefined) {
            (this.field_1686.interfaceManager.method_1925() as { method_1933: (arg0: number) => void }).method_1933(this.field_1715);
            this.field_1714 = null;
            this.field_1715 = undefined;
        }
    }

    // 858 obf: bootstrap.boi._wpp
    method_1922(this: PathingEntity): boolean {
        if (this.field_1716 === undefined) {
            return false;
        }
        if (this.field_1715 === this.field_1716) {
            return true;
        }
        this.field_1714 = this.field_1690.getInterface(this.field_1716, true, this.field_1686.interfaceManager.method_1682);
        if (this.field_1714 === null) {
            return false;
        }
        this.field_1715 = this.field_1716;
        this.field_1686.scriptRunner.method_1928(this.field_1715);
        return true;
    }

    // 858 obf: bootstrap.boi._wpq
    method_1923(this: PathingEntity): unknown {
        return this.field_1714;
    }

    // 858 obf: bootstrap.boi._wps
    method_1924(this: PathingEntity): number | undefined {
        return this.field_1715;
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(PathingEntity.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}

// 858 obf: bootstrap.boi.d
const method_3649 = (
    arg0: {
        // 858 obf: bootstrap._hei
        getTileLink: (arg0: number, arg1: number, arg2: number) => number;
    },
    arg1: number,
    arg2: number,
    arg3: number,
    arg4: number
) => {
    for (let var1 = arg1 - 1; var1 >= 0; var1--) {
        for (let var2 = arg2; var2 < arg2 + arg4; var2++) {
            for (let var3 = arg3; var3 < arg3 + arg4; var3++) {
                const var4 = arg0.getTileLink(var1, var2, var3);
                if ((var4 & LinkMapConstants.REMOVE_ROOFS) !== 0) {
                    return var1;
                } else if (var4 === -1) {
                    return null;
                }
            }
        }
    }
    return undefined;
};
