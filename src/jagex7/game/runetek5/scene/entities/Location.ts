import { BrowserRuntime } from '../../../../core/platform/BrowserRuntime';
import type { ConfigProvider } from '../../../../client/config/ConfigProvider';

import type { RT7Core } from '../../../../graphics/runetek7/RT7Core';
import type { DrawableQueueManager } from '../../../../graphics/runetek7/renderer/DrawableQueueManager';
import { MapConstants } from '../../../../constants/MapConstants';
import { mat3_ } from '../../../../glMatrix/mat3';
import { mat4 } from '../../../../glMatrix/mat4';
import { AnimationConstants } from '../../../../graphics/runetek7/animation/AnimationConstants';
import { AlphaMode } from '../../../../graphics/runetek7/constants/AlphaMode';
import { RenderPassType } from '../../../../graphics/runetek7/constants/RenderPassType';
import { EffectId } from '../../../../graphics/runetek7/effects/EffectId';
import { EffectManager } from '../../../../graphics/runetek7/effects/EffectManager';
import { PointLightConstants } from '../../../../graphics/runetek7/lighting/PointLightConstants';
import { PointLightList } from '../../../../graphics/runetek7/lighting/PointLightList';
import { HillChange } from '../../../../graphics/runetek7/model/HillChange';
import { ModelRT7 } from '../../../../graphics/runetek7/model/ModelRT7';
import { ReflectionManager } from '../../../../graphics/runetek7/reflection/ReflectionManager';
import { DrawableSortFlags } from '../../../../graphics/runetek7/renderer/DrawableSortFlags';
import { AABB } from '../../../../math/primitives/AABB';
import { Capsule } from '../../../../math/primitives/Capsule';
import { CoordFine } from '../../../shared/movement/CoordFine';
import { CoordGrid } from '../../../shared/movement/CoordGrid';
import { AnimatedModel } from '../../animation/AnimatedModel';
import { AssetPriority } from '../../assetbuilder/AssetPriority';
import { BuildSingleLocationMain } from '../../assetbuilder/jobs/buildsinglelocation/BuildSingleLocationMain';
import { SoundShape } from '../../audio/SoundShape';
import { SoundSystem } from '../../audio/SoundSystem';
import { SoundType } from '../../audio/SoundType';
import { SubBussType } from '../../audio/SubBussType';
import { AnimationDetailOption } from '../../clientoptions/options/AnimationDetailOption';
import { Js5ConfigGroup_ } from '../../config/Js5ConfigGroup';
import { LocShape } from '../../config/loctype/LocShape';
import { Entity } from '../Entity';
import { EntityType } from '../EntityType';

// Candidate method: _is = build
// Candidate method: _jf = gatherDrawCommands
// Candidate method: _jl = destroy

// 854 obf: bootstrap.cbg.e
const field_5377 = {};
// 854 obf: bootstrap.cbg.d
const field_5378 = 0;
// 854 obf: bootstrap.cbg.b
const field_5379 = 1;
// 854 obf: bootstrap.cbg.g
const field_5380 = 2;
// 854 obf: bootstrap.cbg.c
const field_5381 = CoordFine();
// 854 obf: bootstrap.cbg
export class Location {
    // 854 obf: bootstrap.cbg._zy
    field_1695: number;
    // 854 obf: bootstrap.cbg._fri
    field_1696: {
        method_1675: () => unknown;
        method_1676: () => unknown;
        method_1557: () => unknown;
        method_1555: (arg0: number) => number;
        method_1556: (arg0: number) => number;
        method_1677: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: number, arg5: number, arg6: boolean) => number;
        method_1554: (arg0: number, arg1: boolean) => unknown;
    } | null;
    // 854 obf: bootstrap.cbg._dtq
    field_1579:
        | {
              method_1678: () => unknown;
              getName: () => unknown;
              method_944: () => number;
              field_1697: unknown;
              getOffset: () => number[];
              method_1679: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown;
              method_1680: () => unknown;
              method_1681: (
                  arg0: unknown,
                  arg1: number,
                  arg2: number,
                  arg3: number,
                  arg4: boolean,
                  arg5: undefined,
                  arg6: boolean
              ) => unknown;
              method_1581: () => number;
              method_1682: (
                  arg0: {
                      method_1675: () => unknown;
                      method_1676: () => unknown;
                      method_1557: () => unknown;
                      method_1555: (arg0: number) => number;
                      method_1556: (arg0: number) => number;
                      method_1677: (
                          arg0: unknown,
                          arg1: unknown,
                          arg2: number,
                          arg3: number,
                          arg4: number,
                          arg5: number,
                          arg6: boolean
                      ) => number;
                      method_1554: (arg0: number, arg1: boolean) => unknown;
                  } | null,
                  arg1: number,
                  arg2: unknown,
                  arg3: number,
                  arg4: number,
                  arg5: number,
                  arg6: number,
                  arg7: boolean
              ) => boolean;
              method_1683: (
                  arg0: {
                      method_1675: () => unknown;
                      method_1676: () => unknown;
                      method_1557: () => unknown;
                      method_1555: (arg0: number) => number;
                      method_1556: (arg0: number) => number;
                      method_1677: (
                          arg0: unknown,
                          arg1: unknown,
                          arg2: number,
                          arg3: number,
                          arg4: number,
                          arg5: number,
                          arg6: boolean
                      ) => number;
                      method_1554: (arg0: number, arg1: boolean) => unknown;
                  } | null,
                  arg1: unknown,
                  arg2: number,
                  arg3: number,
                  arg4: number,
                  arg5: number,
                  arg6: boolean
              ) => unknown;
              randomanimframe: unknown;
              method_1684: (arg0: number) => unknown;
              method_1557: () => unknown;
              method_1685: () => unknown;
              method_1554: (arg0: number, arg1: boolean) => unknown;
              method_1686: (arg0: number) => number;
              method_1555: (arg0: number) => unknown;
              method_1556: (arg0: number) => unknown;
              method_1687: () => number;
              method_1688: () => number;
              method_1689: () => number;
              method_1690: () => number;
              method_1691: () => number;
              method_1692: () => unknown;
              method_1693: () => unknown;
              method_1694: () => unknown;
              method_1695: () => unknown;
              method_1696: () => number[];
              method_1697: () => number;
              method_1698: () => unknown;
              method_1699: () => unknown;
              method_1700: () => unknown;
              method_1701: () => unknown;
              method_1702: () => number;
              method_1703: () => number;
          }
        | null
        | undefined;
    // 854 obf: bootstrap.cbg._dtw
    field_1581: boolean;
    // 854 obf: bootstrap.cbg._fso
    field_1507: unknown;
    // 854 obf: bootstrap.cbg._dts
    field_1580: number;
    // 854 obf: bootstrap.cbg._dtu
    angle: number;
    // 854 obf: bootstrap.cbg._fsq
    field_1698: boolean;
    // 854 obf: bootstrap.cbg._ftj
    field_1699!: boolean;
    // 854 obf: bootstrap.cbg._frk
    field_1700: unknown;
    // 854 obf: bootstrap.cbg._dto
    field_1578: CoordGrid;
    // 854 obf: bootstrap.cbg._fsu
    field_1701: number;
    // 854 obf: bootstrap.cbg._fss
    field_1702: number;
    // 854 obf: bootstrap.cbg._frm
    centreHeight: number;
    // 854 obf: bootstrap.cbg._fro
    field_1703: number;
    // 854 obf: bootstrap.cbg._frp
    field_1704: boolean;
    // 854 obf: bootstrap.cbg._dua
    hidden: boolean;
    // 854 obf: bootstrap.cbg._dub
    field_1583: boolean;
    // 854 obf: bootstrap.cbg._frq
    field_1705: number | undefined;
    // 854 obf: bootstrap.cbg._frs
    field_1706: undefined;
    // 854 obf: bootstrap.cbg._fru
    field_1707: number;
    // 854 obf: bootstrap.cbg._frv
    field_1708: unknown;
    // 854 obf: bootstrap.cbg._bra
    field_770: Float32Array;
    // 854 obf: bootstrap.cbg._bzq
    patchData: { waterColour: unknown; patchOrigin: number[]; colourEndDistance: number; colourStartDistance: number } | undefined;
    // 854 obf: bootstrap.cbg._frw
    field_1709: Float32Array | undefined;
    // 854 obf: bootstrap.cbg._fry
    field_1710: Float32Array | undefined;
    // 854 obf: bootstrap.cbg._bzs
    field_1711: number;
    // 854 obf: bootstrap.cbg._brb
    field_771: Float32Array | undefined;
    // 854 obf: bootstrap.cbg._oa
    sourceModel: unknown;
    // 854 obf: bootstrap.cbg._nv
    renderModel: ModelRT7 | null | undefined;
    // 854 obf: bootstrap.cbg._frz
    field_1712: BuildSingleLocationMain | undefined;
    // 854 obf: bootstrap.cbg._ftf
    field_1713: { renderModel: { method_128: () => void; method_129: () => void }; sourceModel: unknown } | undefined;
    // 854 obf: bootstrap.cbg._fsb
    field_1714: boolean;
    // 854 obf: bootstrap.cbg._fsd
    field_1715: boolean;
    // 854 obf: bootstrap.cbg._fse
    field_1716: number;
    // 854 obf: bootstrap.cbg._fsf
    field_1717: AnimatedModel | undefined;
    // 854 obf: bootstrap.cbg._fsh
    field_773: unknown;
    // 854 obf: bootstrap.cbg._fsi
    animationSeq: unknown;
    // 854 obf: bootstrap.cbg._fsj
    field_1718: number;
    // 854 obf: bootstrap.cbg._fsk
    lightSources: PointLightList | undefined;
    // 854 obf: bootstrap.cbg._fsl
    field_1719: boolean;
    // 854 obf: bootstrap.cbg._fsm
    field_1720: number;
    // 854 obf: bootstrap.cbg._ftl
    field_1721: number | undefined;
    // 854 obf: bootstrap.bui._fue
    method_1079!: typeof Entity.prototype.method_1079;
    // 854 obf: bootstrap.bui._fug
    method_778!: typeof Entity.prototype.method_778;
    // 854 obf: bootstrap.bui._fuh
    method_1445!: typeof Entity.prototype.method_1445;
    // 854 obf: bootstrap.bui._fui
    method_300!: typeof Entity.prototype.method_300;
    // 854 obf: bootstrap.bui._fuk
    method_1446!: typeof Entity.prototype.method_1446;
    // 854 obf: bootstrap.bui._ful
    method_1447!: typeof Entity.prototype.method_1447;
    // 854 obf: bootstrap.bui._fum
    method_1448!: typeof Entity.prototype.method_1448;
    // 854 obf: bootstrap.bui._fun
    method_1449!: typeof Entity.prototype.method_1449;
    // 854 obf: bootstrap.bui._fuo
    method_1450!: typeof Entity.prototype.method_1450;
    // 854 obf: bootstrap.bui._fuq
    method_1451!: typeof Entity.prototype.method_1451;
    // 854 obf: bootstrap.bui._fut
    method_1452!: typeof Entity.prototype.method_1452;
    // 854 obf: bootstrap.bui._fuv
    method_1453!: typeof Entity.prototype.method_1453;
    // 854 obf: bootstrap.bui._fuw
    method_1454!: typeof Entity.prototype.method_1454;
    // 854 obf: bootstrap.bui._fuy
    method_1455!: typeof Entity.prototype.method_1455;
    // 854 obf: bootstrap.bui._fuz
    method_1456!: typeof Entity.prototype.method_1456;
    // 854 obf: bootstrap.bui._fva
    method_1457!: typeof Entity.prototype.method_1457;
    // 854 obf: bootstrap.bui._fvc
    method_89!: typeof Entity.prototype.method_89;
    // 854 obf: bootstrap.bui._fvd
    method_1458!: typeof Entity.prototype.method_1458;
    // 854 obf: bootstrap.bui._fve
    method_989!: typeof Entity.prototype.method_989;
    // 854 obf: bootstrap.bui._fvg
    method_1459!: typeof Entity.prototype.method_1459;
    // 854 obf: bootstrap.bui._fvh
    method_1460!: typeof Entity.prototype.method_1460;
    // 854 obf: bootstrap.bui._fvj
    method_1461!: typeof Entity.prototype.method_1461;
    // 854 obf: bootstrap.bui._fvl
    method_1462!: typeof Entity.prototype.method_1462;
    // 854 obf: bootstrap.bui._fvm
    method_1463!: typeof Entity.prototype.method_1463;
    // 854 obf: bootstrap.bui._bdg
    method_828!: typeof Entity.prototype.method_828;
    // 854 obf: bootstrap.bui.getWorldPosition
    getWorldPosition!: typeof Entity.prototype.getWorldPosition;
    // 854 obf: bootstrap.bui._fvo
    method_1464!: typeof Entity.prototype.method_1464;
    // 854 obf: bootstrap.bui._fvp
    method_1465!: typeof Entity.prototype.method_1465;
    // 854 obf: bootstrap.bui._fvr
    method_1468!: typeof Entity.prototype.method_1468;
    // 854 obf: bootstrap.bui._fvu
    method_1469!: typeof Entity.prototype.method_1469;
    // 854 obf: bootstrap.bui._fvw
    method_1470!: typeof Entity.prototype.method_1470;
    // 854 obf: bootstrap.bui._fvy
    method_1471!: typeof Entity.prototype.method_1471;
    // 854 obf: bootstrap.bui._fwa
    method_1472!: typeof Entity.prototype.method_1472;
    // 854 obf: bootstrap.bui._fwb
    method_1473!: typeof Entity.prototype.method_1473;
    // 854 obf: bootstrap.bui._fwc
    method_1474!: typeof Entity.prototype.method_1474;
    // 854 obf: bootstrap.bui._fwe
    method_1475!: typeof Entity.prototype.method_1475;
    // 854 obf: bootstrap.bui._fwg
    method_1476!: typeof Entity.prototype.method_1476;
    // 854 obf: bootstrap.bui._fwh
    method_1477!: typeof Entity.prototype.method_1477;
    // 854 obf: bootstrap.bui._fwl
    method_1478!: typeof Entity.prototype.method_1478;
    // 854 obf: bootstrap.bui._fwn
    method_1479!: typeof Entity.prototype.method_1479;
    // 854 obf: bootstrap.bui._fwp
    method_1480!: typeof Entity.prototype.method_1480;
    // 854 obf: bootstrap.bui._fwr
    method_1481!: typeof Entity.prototype.method_1481;
    // 854 obf: bootstrap.bui._fwt
    method_1482!: typeof Entity.prototype.method_1482;
    // 854 obf: bootstrap.bui._fwu
    method_1484!: typeof Entity.prototype.method_1484;
    // 854 obf: bootstrap.bui._fww
    method_1485!: typeof Entity.prototype.method_1485;
    // 854 obf: bootstrap.bui._fwy
    method_1486!: typeof Entity.prototype.method_1486;
    // 854 obf: bootstrap.bui._fxa
    method_1487!: typeof Entity.prototype.method_1487;
    // 854 obf: bootstrap.bui.node
    node!: {
        method_89: () => { getHeight: () => number };
        method_1458: (arg0: Float32Array<ArrayBufferLike>) => void;
        method_48: (arg0: unknown) => void;
        method_1488: () => Float32Array<ArrayBufferLike>;
    } | null;
    // 854 obf: bootstrap.bui.parent
    parent!: { method_1457: unknown } | null;
    // 854 obf: bootstrap.bui._ftn
    field_435!: number;
    // 854 obf: bootstrap.bui._ftp
    field_1503!: number;
    // 854 obf: bootstrap.bui._ftq
    field_1504: { field_1505: unknown; field_1506: unknown }[] | undefined;
    // 854 obf: bootstrap.bui.level
    level!: number;
    // 854 obf: bootstrap.bui._cku
    world!: {
        method_1489: () => { method_1490: (arg0: number, arg1: number) => boolean };
        method_1491: () => { method_1492: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number };
    } | null;
    // 854 obf: bootstrap.bui._ftr
    field_1508!: number;
    // 854 obf: bootstrap.bui._ftt
    field_1509!: number;
    // 854 obf: bootstrap.bui._ftv
    field_1510!: boolean;
    // 854 obf: bootstrap.bui._ftw
    field_1511: unknown;
    // 854 obf: bootstrap.bui._ftx
    field_1512!: boolean;
    // 854 obf: bootstrap.bui._ftz
    field_1513!: number;
    // 854 obf: bootstrap.bui._fvs
    field_1514: unknown;
    // 854 obf: bootstrap.bui._fua
    field_1515!: boolean;
    // 854 obf: bootstrap.bui._fub
    field_1516!: boolean;
    // 854 obf: bootstrap.bui._fud
    field_1517!: boolean;

    // 854 obf: bootstrap.cbg.<init>
    constructor(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: number,
        arg7: boolean,
        arg8: boolean,
        arg9: number,
        arg10: number,
        arg11: number,
        arg12: number,
        arg13?: unknown,
        arg14?: unknown,
        arg15?: number,
        arg16?: boolean,
        arg17?: ModelRT7 | null | undefined,
        arg18?: unknown,
        arg19?: unknown
    ) {
        this.field_1695 = -1;
        this.field_1696 = null;
        this.field_1579 = null;

        this.field_1700 = undefined;

        this.centreHeight = -1;
        this.field_1703 = -1;
        this.field_1704 = false;
        this.hidden = false;
        this.field_1583 = false;
        this.field_1705 = undefined;
        this.field_1706 = undefined;
        this.field_1707 = -1;
        this.field_1708 = undefined;
        this.field_770 = mat3_.create();
        this.patchData = undefined;
        this.field_1709 = undefined;
        this.field_1710 = undefined;
        this.field_1711 = 0;
        this.field_771 = new Float32Array(4);
        this.sourceModel = null;
        this.renderModel = null;
        this.field_1712 = undefined;

        this.field_1714 = false;
        this.field_1715 = false;
        this.field_1716 = -1;
        this.field_1717 = undefined;
        this.field_773 = undefined;
        this.animationSeq = undefined;
        this.field_1718 = 0;
        this.lightSources = undefined;
        this.field_1719 = false;
        this.field_1720 = 0;
        if (arg0 !== undefined && arg1 !== undefined && arg2 !== undefined && arg3 !== undefined && arg5 !== undefined && arg6 !== undefined && arg7 !== undefined && arg8 !== undefined && arg4 !== undefined && arg17 !== undefined && arg9 !== undefined && arg10 !== undefined && arg11 !== undefined && arg12 !== undefined) {
            BrowserRuntime.method_16(this, Entity, arg0, arg1, arg2, EntityType.field_1041, arg3);
            this.field_1695 = this.field_1707 = arg4;
            this.field_1581 = arg8;
            this.field_1507 = arg13;
            this.field_1580 = arg5;
            this.angle = arg6;
            this.field_1698 = arg7;
            if (arg14 !== undefined) {
                this.lightSources = new (PointLightList as (new (arg0: typeof arg14) => PointLightList) & typeof PointLightList)(arg14);
            }
            this.field_1578 = new CoordGrid(arg3, arg9, arg10);
            this.field_1702 = arg11;
            this.field_1701 = arg12;
            if (arg15 !== undefined) {
                this.field_1703 = arg15;
            }
            if (arg5 === LocShape.field_1596 && arg16 !== undefined) {
                this.field_1704 = arg16;
            }
            this.renderModel = arg17;
            this.renderModel!.method_315();
            this.renderModel!.method_129();
            if (this.field_1579 !== null && (this.field_1579 as { method_1678: () => unknown }).method_1678() !== null) {
                this.method_1458(AABB((this.field_1579 as { method_1678: () => Float32Array<ArrayBufferLike> }).method_1678()));
            } else {
                this.method_1458(AABB(this.renderModel!.method_89() as Float32Array<ArrayBufferLike>));
            }
            this.field_1711 = Date.now();
            this.field_771[3] = -1;
            this.field_1705 = field_5378;
        } else if (arg0 !== undefined && arg1 !== undefined && arg2 !== undefined && arg3 !== undefined && arg5 !== undefined && arg6 !== undefined && arg7 !== undefined && arg8 !== undefined && arg4 !== undefined && arg9 !== undefined && arg10 !== undefined && arg11 !== undefined && arg12 !== undefined) {
            BrowserRuntime.method_16(this, Entity, arg0, arg1, arg2, EntityType.field_1041, arg3);
            this.field_1695 = this.field_1707 = arg4;
            this.field_1581 = arg8;
            this.field_1507 = arg13;
            this.field_1580 = arg5;
            this.angle = arg6;
            this.field_1698 = arg7;
            if (arg14 !== undefined) {
                this.lightSources = new (PointLightList as (new (arg0: typeof arg14) => PointLightList) & typeof PointLightList)(arg14);
            }
            this.field_1578 = new CoordGrid(arg3, arg9, arg10);
            this.field_1702 = arg11;
            this.field_1701 = arg12;
            if (arg18 !== undefined) {
                this.field_1708 = arg18;
            }
            if (arg19 !== undefined) {
                this.field_1700 = arg19;
            }
            if (arg15 !== undefined) {
                this.field_1703 = arg15;
            }
            if (arg5 === LocShape.field_1596 && arg16 !== undefined) {
                this.field_1704 = arg16;
            }
            this.field_1705 = field_5379;
        } else {
            throw new Error('1187 ');
        }
    }

    // 854 obf: bootstrap.cbg._bfe
    getID(): number {
        return this.field_1695;
    }

    // 854 obf: bootstrap.cbg._dud
    method_1544(): unknown {
        return this.field_1579;
    }

    // 854 obf: bootstrap.cbg._duf
    method_1545(): unknown {
        return this.field_1696;
    }

    // 854 obf: bootstrap.cbg._fsw
    method_1666(): number {
        return this.angle;
    }

    // 854 obf: bootstrap.cbg.getName
    getName(): unknown {
        return this.field_1579!.getName();
    }

    // 854 obf: bootstrap.cbg._fsy
    method_1667(): number {
        return this.field_1580;
    }

    // 854 obf: bootstrap.cbg._dug
    method_1546(): CoordGrid {
        return this.field_1578;
    }

    // 854 obf: bootstrap.cbg._dul
    method_1550(): boolean {
        return true;
    }

    // 854 obf: bootstrap.cbg._bzp
    method_1551(): boolean {
        return this.hidden;
    }

    // 854 obf: bootstrap.cbg._dum
    method_1552(): boolean {
        return this.field_1583;
    }

    // 854 obf: bootstrap.cbg._fta
    method_1668(arg0: number): void {
        this.field_1716 = arg0;
    }

    // 854 obf: bootstrap.cbg._ftb
    method_1669(): number {
        return this.field_1716;
    }

    // 854 obf: bootstrap.cbg._ftc
    method_1670(): boolean {
        if (this.renderModel === null || this.field_1708 !== undefined) {
            return true;
        }
        return false;
    }

    // 854 obf: bootstrap.cbg.hide
    hide(): void {
        this.hidden = true;
        if (this.field_1721 !== field_5378) {
            this.method_1553(field_5380);
        }
    }

    // 854 obf: bootstrap.cbg._dui
    method_1547(): void {
        this.hidden = false;
        if (this.field_1721 !== field_5378) {
            this.method_1553(field_5379);
        }
    }

    // 854 obf: bootstrap.cbg._duj
    method_1548(): void {
        this.field_1583 = true;
        if (this.field_1721 !== field_5378) {
            this.method_1553(field_5380);
        }
    }

    // 854 obf: bootstrap.cbg._duk
    method_1549(): void {
        this.field_1583 = false;
        if (this.field_1721 !== field_5378) {
            this.method_1553(field_5379);
        }
    }

    // 854 obf: bootstrap.cbg._fte
    method_1671(): void {
        this.field_1712 = undefined;
        this.field_1713!.renderModel.method_128();
        this.field_1713 = undefined;
    }

    // 854 obf: bootstrap.cbg._ftg
    method_1650(arg0: unknown, arg1: number): void {
        this.animationSeq = arg0;
        this.field_1718 = arg1;
        this.method_1457(1);
    }

    // 854 obf: bootstrap.cbg._fth
    method_1672(): boolean {
        if (this.field_1579!.method_944() !== -1 && (!this.field_1579!.field_1697 || (this.world as ({ method_1489: () => { method_1490: (arg0: number, arg1: number) => boolean }; method_1491: () => { method_1492: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number; }; } | null) & { method_1704: () => { field_1408: { getValue: () => number } } }).method_1704().field_1408.getValue() === AnimationDetailOption.HIGH)) {
            return true;
        }
        if (this.animationSeq !== undefined) {
            return true;
        }
        if (this.renderModel!.method_910() !== undefined) {
            return true;
        }
        if (this.field_1717 !== undefined && this.field_1717.method_134()) {
            return true;
        }
        return false;
    }

    // 854 obf: bootstrap.cbg._is
    method_1616(
        arg0: typeof RT7Core | undefined,
        arg1: unknown,
        arg2: typeof ConfigProvider,
        arg3: {
            // 854 obf: bootstrap._hbs
            method_1665: (arg0: BuildSingleLocationMain | undefined) => boolean;
        },
        arg4: unknown,
        arg5: unknown
    ): undefined;
    method_1616(
        this: Location,
        arg0: typeof RT7Core | undefined,
        arg1: unknown,
        arg2: typeof ConfigProvider,
        arg3: {
            // 854 obf: bootstrap._hbs
            method_1665: (arg0: BuildSingleLocationMain | undefined) => boolean;
        },
        arg4: unknown,
        arg5: unknown
    ): undefined {
        if (this.field_1696 === null) {
            this.field_1696 = arg2.method_1522(Js5ConfigGroup_.field_592.field_587, this.field_1695) as {
                method_1675: () => unknown;
                method_1676: () => unknown;
                method_1557: () => unknown;
                method_1555: (arg0: number) => number;
                method_1556: (arg0: number) => number;
                method_1677: (
                    arg0: unknown,
                    arg1: unknown,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: number,
                    arg6: boolean
                ) => number;
                method_1554: (arg0: number, arg1: boolean) => unknown;
            } | null;
            if (this.field_1696 === null) {
                return;
            }
            if (this.field_1696.method_1675()) {
                this.field_1579 = this.field_1696.method_1676() as typeof this.field_1579;
                if (this.field_1579 === null) {
                    this.field_1696 = null;
                    return;
                }
            } else {
                (this.field_1579 as
                    | typeof this.field_1579
                    | {
                          method_1675: () => unknown;
                          method_1676: () => unknown;
                          method_1557: () => unknown;
                          method_1555: (arg0: number) => number;
                          method_1556: (arg0: number) => number;
                          method_1677: (
                              arg0: unknown,
                              arg1: unknown,
                              arg2: number,
                              arg3: number,
                              arg4: number,
                              arg5: number,
                              arg6: boolean
                          ) => number;
                          method_1554: (arg0: number, arg1: boolean) => unknown;
                      }) = this.field_1696;
            }
            if (this.field_1696.method_1557() || this.field_1696.method_1675()) {
                this.method_1461(new Capsule({ empty: true }));
            }
            if (!this.field_1696.method_1557()) {
                this.method_1459(true);
            }
        }
        if (this.field_1579 === undefined) {
            this.method_1453(this.method_1454());
            return;
        }
        const var1 = this.field_1578.x * MapConstants.field_982;
        const var2 = this.field_1578.field_948 * MapConstants.field_982;
        const var3 = this.field_1696.method_1555(this.angle) * MapConstants.field_982;
        const var4 = this.field_1696.method_1556(this.angle) * MapConstants.field_982;
        if (this.centreHeight === -1) {
            this.centreHeight = this.field_1696.method_1677(
                this.field_1696,
                (this.method_1450() as { method_1491: () => unknown }).method_1491(),
                this.method_1475(var1, var2),
                this.field_1578.x,
                this.field_1578.field_948,
                this.angle,
                !this.field_1581
            );
            if (this.centreHeight !== -1) {
                const var5 = this.method_1079();
                const var6 = this.field_1579!.getOffset();
                (
                    LocShape.method_1565 as ((
                        arg0: number,
                        arg1: number,
                        arg2: number,
                        arg3: boolean,
                        arg4: typeof field_5377
                    ) => ReturnType<typeof LocShape.method_1565>) &
                        typeof LocShape.method_1565
                )(this.field_1580, this.angle, this.field_1703, this.field_1704, field_5377);
                const var7 =
                    this.field_1702 * MapConstants.field_982 +
                    var3 / 2 +
                    (var6 === null ? 0 : var6[0]) +
                    (field_5377 as typeof field_5377 & { field_1585: number }).field_1585;
                const var8 =
                    this.field_1701 * MapConstants.field_982 +
                    var4 / 2 +
                    (var6 === null ? 0 : var6[2]) +
                    (field_5377 as typeof field_5377 & { field_1586: number }).field_1586;
                (var5 as { method_1705: (arg0: unknown) => void }).method_1705(
                    (field_5377 as typeof field_5377 & { field_1584: unknown }).field_1584
                );
                (var5 as { method_1706: (arg0: number, arg1: number, arg2: number) => void }).method_1706(
                    var7,
                    this.centreHeight + (var6 === null ? 0 : var6[1]),
                    var8
                );
            }
        }
        if (this.centreHeight === -1) {
            return;
        }
        if (this.field_1507 === undefined) {
            this.field_1507 = this.field_1579!.method_1679(
                (this.method_1450() as { method_1489: () => unknown }).method_1489(),
                this.method_1446(),
                this.field_1578.x,
                this.field_1578.field_948,
                this.angle
            );
        }
        if (this.lightSources === undefined) {
            const var9 = this.method_1450();
            field_5381.level = this.level;
            const var10 = var1 + var3 / 2;
            const var11 = var2 + var4 / 2;
            field_5381.field_1468[0] = var10;
            field_5381.field_1468[1] = this.centreHeight;
            field_5381.field_1468[2] = var11;
            const var12 = new Array<unknown>(PointLightConstants.field_340);
            const var13 = (this.method_1450() as { method_1707: (arg0: CoordFine, arg1: unknown[], arg2: boolean) => number }).method_1707(
                field_5381,
                var12,
                false
            );
            if (var13 === -1) {
                return;
            }
            var12.length = var13;
            this.lightSources = new PointLightList(var12);
        }
        if (this.renderModel === null || this.field_1714) {
            if (this.field_1579!.method_1680() !== null) {
                if (this.field_1712 === undefined) {
                    this.field_1713 = (
                        this.field_1579!.method_1681 as (
                            arg0: typeof arg4,
                            arg1: number,
                            arg2: number,
                            arg3: number,
                            arg4_2: boolean,
                            arg5: unknown,
                            arg6: boolean
                        ) => { renderModel: { method_128: () => void; method_129: () => void }; sourceModel: unknown } | undefined
                    )(arg4, AssetPriority.field_1484, this.field_1580, this.angle, this.field_1698, this.field_1700, true) as
                        { renderModel: { method_128: () => void; method_129: () => void }; sourceModel: unknown } | undefined;
                    if (this.field_1713 === null) {
                        return;
                    }
                    if (this.field_1713 !== undefined) {
                        this.field_1713.renderModel.method_129();
                        this.sourceModel = this.field_1713.sourceModel;
                        const var14 = this.field_1579!.method_1581();
                        if (var14 === HillChange.field_883 || var14 === HillChange.field_884 || var14 === HillChange.field_885) {
                            this.field_1699 = this.field_1579!.method_1682(
                                this.field_1696,
                                this.centreHeight,
                                (this.method_1450() as { method_1491: () => unknown }).method_1491(),
                                this.method_1475(var1, var2),
                                this.field_1578.x,
                                this.field_1578.field_948,
                                this.angle,
                                !this.field_1581
                            );
                        } else {
                            this.field_1699 = false;
                        }
                        let var15: unknown = null;
                        if (this.field_1699 === false && var14 !== HillChange.field_882) {
                            var15 = this.field_1579!.method_1683(
                                this.field_1696,
                                (this.method_1450() as { method_1491: () => unknown }).method_1491(),
                                this.method_1475(var1, var2),
                                this.field_1578.x,
                                this.field_1578.field_948,
                                this.angle,
                                !this.field_1581
                            );
                            if (var15 === undefined) {
                                var15 = null;
                            }
                        }
                        this.field_1712 = new (
                            BuildSingleLocationMain as (new (
                                arg0: number,
                                arg1: unknown,
                                arg2: unknown,
                                arg3: { method_128: () => void; method_129: () => void },
                                arg4: number,
                                arg5: number,
                                arg6: typeof var15
                            ) => BuildSingleLocationMain) &
                                typeof BuildSingleLocationMain
                        )(
                            AssetPriority.field_1484,
                            this.field_1579,
                            this.field_1696,
                            this.field_1713.renderModel,
                            this.angle,
                            this.centreHeight,
                            var15
                        );
                        if (!arg3.method_1665(this.field_1712)) {
                            this.method_1671();
                            return;
                        }
                    } else {
                        this.renderModel = undefined;
                    }
                }
                if (this.field_1712 !== undefined) {
                    const var16 = this.field_1712.method_974();
                    if (!(var16 as { field_998: unknown }).field_998) {
                        return;
                    } else if (!(var16 as { field_1002: unknown }).field_1002) {
                        this.method_1671();
                        return;
                    }

                    const var17 = this.field_1712.method_988();
                    if ((var17 as { hillTransform: unknown }).hillTransform !== undefined) {
                        this.field_1709 = new (Float32Array as (new (arg0: unknown) => Float32Array<ArrayBuffer>) & typeof Float32Array)(
                            (var17 as { hillTransform: unknown }).hillTransform
                        );
                    }
                    if (this.field_1714 && this.renderModel !== null) {
                        this.method_302();
                    }
                    this.field_1714 = false;
                    this.renderModel = new (
                        ModelRT7 as (new (
                            arg0_2: undefined,
                            arg1: undefined,
                            arg2: typeof arg0,
                            arg3: undefined,
                            arg4: undefined,
                            arg5: undefined,
                            arg6: unknown
                        ) => ModelRT7) &
                            typeof ModelRT7
                    )(undefined, undefined, arg0, undefined, undefined, undefined, (var17 as { renderModel: unknown }).renderModel);
                    this.renderModel.method_129();
                    this.renderModel.method_315();
                    if (this.field_1579!.method_1678() !== null) {
                        this.method_1458(AABB(this.field_1579!.method_1678() as Float32Array<ArrayBufferLike>));
                    } else {
                        this.method_1458(AABB(this.renderModel.method_89() as Float32Array<ArrayBufferLike>));
                    }
                    this.method_1671();
                }
            } else {
                this.renderModel = undefined;
            }
        }
        let var18 = true;
        if (this.renderModel !== undefined) {
            if (this.patchData === undefined && (this.method_1079() as { method_1708: () => unknown }).method_1708()) {
                this.patchData = (
                    this.method_778() as {
                        method_1709: (
                            arg0: unknown
                        ) =>
                            | { waterColour: unknown; patchOrigin: number[]; colourEndDistance: number; colourStartDistance: number }
                            | undefined;
                    }
                ).method_1709((this.method_1079() as { method_1488: () => unknown }).method_1488());
            }
            if (this.method_1672()) {
                if (this.field_1717 === undefined) {
                    if (this.sourceModel === null) {
                        const var19 = (
                            this.field_1579!.method_1681 as (
                                arg0: typeof arg4,
                                arg1: number,
                                arg2: number,
                                arg3: number,
                                arg4_2: boolean,
                                arg5: unknown,
                                arg6: boolean
                            ) => unknown
                        )(arg4, AssetPriority.field_317, this.field_1580, this.angle, this.field_1698, this.field_1700, true);
                        if (var19 !== null) {
                            this.sourceModel = (var19 as typeof var19 & { sourceModel: unknown }).sourceModel;
                        } else {
                            var18 = false;
                        }
                    }
                    if (this.sourceModel !== null) {
                        this.field_1717 = new AnimatedModel(
                            arg2,
                            arg3,
                            false,
                            AnimationConstants.field_354,
                            this.method_1592,
                            this,
                            this.field_1579!.randomanimframe as boolean | undefined
                        );
                        if (!this.field_1579!.field_1697 || (this.world as ({ method_1489: () => { method_1490: (arg0: number, arg1: number) => boolean }; method_1491: () => { method_1492: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number; }; } | null) & { method_1704: () => { field_1408: { getValue: () => number } } }).method_1704().field_1408.getValue() === AnimationDetailOption.HIGH) {
                            this.field_1717.method_1651(this.field_1579!.method_944());
                        }
                    }
                }
                if (this.field_1717 !== undefined) {
                    if (this.animationSeq !== undefined) {
                        (this.field_1717.method_1650 as ((arg0: {} | null, arg1: number) => boolean) & typeof this.field_1717.method_1650)(
                            this.animationSeq,
                            this.field_1718
                        );
                        this.animationSeq = undefined;
                    }
                    (
                        this.field_1717.method_1616 as ((
                            arg0_2: typeof arg5,
                            arg1: typeof arg0,
                            arg2: ModelRT7 | null,
                            arg3: unknown,
                            arg4: number
                        ) => boolean) &
                            typeof this.field_1717.method_1616
                    )(arg5, arg0, this.renderModel, this.sourceModel, 0);
                    var18 = !this.field_1717.method_1643() && !this.field_1717.method_1639();
                }
            } else {
                this.field_1717 = undefined;
            }
        }
        if (this.field_1708 !== undefined) {
            (this.method_778() as { method_1710: (arg0: {} | null, arg1: Location) => void }).method_1710(this.field_1708, this);
            this.field_1708 = undefined;
        }
        if (this.hidden === true || this.method_1553(this.field_1705)) {
            this.field_1721 = this.field_1705;
            this.field_1705 = field_5378;
        } else {
            var18 = false;
        }
        if (var18) {
            this.method_1453(this.method_1454());
        }
    }

    // 854 obf: bootstrap.cbg._jl
    method_302(): void {
        this.method_1553(field_5380);
        if (this.renderModel !== null && this.renderModel !== undefined) {
            this.renderModel.method_128();
            this.renderModel = null;
        }
        this.sourceModel = null;
        if (this.field_1717 !== undefined) {
            this.field_1717.method_302();
            this.field_1717 = undefined;
        }
        this.field_773 = undefined;
        this.method_1484();
    }

    // 854 obf: bootstrap.cbg._jf
    method_612(arg0: DrawableQueueManager, arg1: unknown, arg2: unknown, arg3: unknown, arg4?: number): void {
        const var1 = EffectManager.method_703();
        const var2 = var1!.method_126(EffectId.field_87);
        const var3 = var1!.method_608(EffectId.field_85);
        if (this.field_1719) {
            (var3 as { method_597: (arg0: PointLightList | undefined) => void }).method_597(this.lightSources);
        }
        if (this.patchData !== undefined) {
            var1!.method_697(EffectId.field_94);
            const var4 = var1!.method_608(EffectId.field_94);
            (var4 as { method_622: (arg0: unknown) => void }).method_622(this.patchData.waterColour);
            var4.method_623(
                this.patchData.patchOrigin[1] - this.patchData.colourEndDistance,
                this.patchData.patchOrigin[1] - this.patchData.colourStartDistance
            );
        }
        const var5 = this.field_1579!.method_1684(this.field_1580);
        arg0.setDrawGathering(RenderPassType.field_86, var5);
        arg0.setDrawGathering(RenderPassType.field_98, var5);
        const var6 = (this.method_1450() as { method_1711: () => number }).method_1711();
        const var7 = (!this.field_1579!.method_1557() && this.method_1446() >= var6) || this.method_1446() > var6;
        (
            this.renderModel!.method_612 as ((
                arg0_2: typeof arg0,
                arg1_2: typeof arg3,
                arg2: typeof arg1,
                arg3_2: unknown,
                arg4_2: Float32Array<ArrayBufferLike>,
                arg5: unknown,
                arg6: boolean,
                arg7: typeof arg4,
                arg8: Float32Array<ArrayBufferLike> | undefined,
                arg9: boolean
            ) => void) &
                typeof ModelRT7.prototype.method_612
        )(arg0, arg3, arg1, this.field_1710 ?? arg2, this.field_770, this.field_773, false, arg4, this.field_771, var7);
        if (this.patchData !== undefined) {
            var1!.method_698(EffectId.field_94);
        }
        if (this.field_1717 !== undefined && !var2 && !var1!.method_126(EffectId.field_86) && (arg4 === undefined || arg4 === AlphaMode.field_497)) {
            (this.field_1717.method_1661 as ((arg0_2: typeof arg0, arg1_2: typeof arg1) => void) & typeof this.field_1717.method_1661)(
                arg0,
                arg1
            );
        }
        arg0.decreaseDrawCount(RenderPassType.field_98);
        arg0.decreaseDrawCount(RenderPassType.field_86);
        if (this.field_1719) {
            var3.method_598();
        }
    }

    // 854 obf: bootstrap.cbg._bzw
    method_1673(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): undefined {
        if (this.renderModel === undefined) {
            return;
        }
        if (this.field_1581 || this.hidden) {
            return;
        }
        if (this.field_1579 === undefined) {
            return;
        }
        if (this.renderModel === null || this.field_1579 === null) {
            return;
        }
        if (this.field_1579.method_1685()) {
            return;
        }
        const var1 = false;
        const var2 = true;
        const var3 = false;
        (
            this.renderModel.method_755 as ((
                arg0_2: number,
                arg1: typeof arg0,
                arg2: unknown,
                arg3_2: Float32Array<ArrayBufferLike>,
                arg4: unknown,
                arg5: boolean,
                arg6: typeof arg3,
                arg7: undefined,
                arg8: boolean
            ) => boolean | undefined) &
                typeof this.renderModel.method_755
        )(0, arg0, this.field_1710 ?? arg1, this.field_770, this.field_773, var2, arg3, undefined, var3);
    }

    // 854 obf: bootstrap.cbg._jg
    mainDraw(arg0: unknown, arg1: unknown, arg2: unknown, arg3?: number): void {
        const var1 = EffectManager.method_703();
        const var2 = var1!.method_126(EffectId.field_87);
        const var3 = var1!.method_608(EffectId.field_85);
        if (this.field_1719) {
            (var3 as { method_597: (arg0: PointLightList | undefined) => void }).method_597(this.lightSources);
        }
        if (this.patchData !== undefined) {
            var1!.method_697(EffectId.field_94);
            const var4 = var1!.method_608(EffectId.field_94);
            (var4 as { method_622: (arg0: unknown) => void }).method_622(this.patchData.waterColour);
            var4.method_623(
                this.patchData.patchOrigin[1] - this.patchData.colourEndDistance,
                this.patchData.patchOrigin[1] - this.patchData.colourStartDistance
            );
        }
        const var5 = (this.method_1450() as { method_1711: () => number }).method_1711();
        const var6 = (!this.field_1579!.method_1557() && this.method_1446() >= var5) || this.method_1446() > var5;
        (
            this.renderModel!.method_755 as ((
                arg0_2: typeof arg2,
                arg1: typeof arg0,
                arg2_2: unknown,
                arg3_2: Float32Array<ArrayBufferLike>,
                arg4: unknown,
                arg5: boolean,
                arg6: typeof arg3,
                arg7: Float32Array<ArrayBufferLike> | undefined,
                arg8: boolean
            ) => boolean | undefined) &
                typeof ModelRT7.prototype.method_755
        )(arg2, arg0, this.field_1710 ?? arg1, this.field_770, this.field_773, false, arg3, this.field_771, var6);
        if (this.patchData !== undefined) {
            var1!.method_698(EffectId.field_94);
        }
        if (this.field_1717 !== undefined && !var2 && !var1!.method_126(EffectId.field_86) && (arg3 === undefined || arg3 === AlphaMode.field_497)) {
            this.field_1717.method_1662(arg0);
        }
        if (this.field_1719) {
            var3.method_598();
        }
    }

    // 854 obf: bootstrap.cbg._ftm
    method_1674(arg0: unknown, arg1: Float32Array, arg2: unknown, arg3: unknown, arg4: unknown): void {
        if (this.field_1709 !== undefined) {
            if (this.field_1710 === undefined) {
                this.field_1710 = mat4.create();
            }
            mat4.method_24(arg1, this.field_1709, this.field_1710);
        } else {
            this.field_1710 = undefined;
        }
        const var1 = this.field_1710 ?? arg1;
        mat4.method_43(var1, this.field_770);
        if (this.field_1717 !== undefined) {
            this.field_773 = this.field_1717.method_1657(arg4, 0);
        } else {
            this.field_773 = undefined;
        }
    }

    // 854 obf: bootstrap.cbg._jh
    method_1467(arg0: unknown, arg1: Float32Array, arg2: unknown, arg3: unknown, arg4: unknown): void | undefined;
    method_1467(this: Location, arg0: unknown, arg1: Float32Array, arg2: unknown, arg3: unknown, arg4: unknown): void | undefined {
        if (this.method_1468(arg0)) {
            if (this.field_1696 === null || this.hidden) {
                this.method_1470(false);
                return;
            }
            const var1 = this.field_1696.method_1676();
            if (this.field_1696.method_1675()) {
                if (var1 === undefined) {
                    this.method_302();
                    this.field_1579 = var1;
                    this.field_1707 = -1;
                } else if (var1 !== null && ((this.renderModel === null && (var1 as typeof var1 & { method_1680: () => unknown }).method_1680() !== null) || this.field_1707 !== (var1 as typeof var1 & { method_798: () => number }).method_798())) {
                    this.field_1714 = true;
                    this.field_1579 = var1 as typeof this.field_1579;
                    this.field_1707 = (var1 as typeof var1 & { method_798: () => number }).method_798();
                    this.method_1457(1);
                }
            }
            if (this.field_1579 === null || this.field_1579 === undefined || this.renderModel === null || this.renderModel === undefined) {
                this.method_1470(false);
                return;
            }
            if (this.field_1717 === undefined && this.renderModel.method_917() === 0) {
                this.method_1470(false);
                return;
            }
            if (this.field_1579.method_1685()) {
                this.method_1470(false);
                return;
            }
            if (this.field_1709 !== undefined) {
                if (this.field_1710 === undefined) {
                    this.field_1710 = mat4.create();
                }
                mat4.method_24(arg1, this.field_1709, this.field_1710);
            } else {
                this.field_1710 = undefined;
            }
            const var2 = this.field_1710 ?? arg1;
            mat4.method_43(var2, this.field_770);
            if (this.field_1717 !== undefined) {
                this.field_773 = this.field_1717.method_1657(arg4, 0);
                this.field_1717.method_1660(var2);
            } else {
                this.field_773 = undefined;
            }
            const var3 = this.method_1460();
            if (var3 !== undefined && var1 !== null && (var1 as typeof var1 & { method_1557: () => unknown }).method_1557()) {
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
                    (this.method_1450() as { method_1562: (arg0: Location) => void }).method_1562(this);
                }
            }
            if (this.field_771 !== undefined && this.field_771[3] < 0) {
                this.field_771[3] = (Date.now() - this.field_1711) / 1e3 - 1;
                if (this.field_771[3] >= 0) {
                    this.field_771 = undefined;
                }
            }
            this.method_1466();
            this.method_1470(true);
        } else if (!this.method_1469()) {
            return;
        }

        if (ReflectionManager.method_344()) {
            if (this.field_1581 || this.field_1580 === LocShape.field_1609) {
                this.method_1472(false);
                return;
            }
            if (!this.field_1715) {
                this.field_1715 = (this.method_1450() as { method_1712: (arg0: Location) => boolean }).method_1712(this);
            }
            if (!this.method_1473()) {
                this.method_1472(false);
                return;
            }
        }
        const var6 = EffectManager.method_703();
        const var7 = var6!.method_126(EffectId.field_87);
        if (var7) {
            if (!this.field_1579!.method_1684(this.field_1580)) {
                this.method_1472(false);
                return;
            }
            const var8 = var6!.method_608(EffectId.field_87);
            if (var8.method_655() < var8.field_736) {
                this.method_1472(false);
                return;
            }
        }
        const var9 = var6!.method_126(EffectId.field_86);
        if (var9) {
            if (!this.field_1579!.method_1684(this.field_1580)) {
                this.method_1472(false);
                return;
            }
        }
        const var10 = var6!.method_126(EffectId.field_98);
        if (var10) {
            if (!this.field_1579!.method_1684(this.field_1580)) {
                this.method_1472(false);
                return;
            }
        }
        const var11 = var6!.method_608(EffectId.field_85);
        this.field_1719 = this.lightSources !== undefined && var11.isEnabled() && !var7;
        if (this.field_1719) {
            const var12 = this.lightSources!.getRecents();
            for (let var13 = 0; var13 < var12.length; var13++) {
                (var12[var13] as { method_87: (arg0: unknown, arg1: boolean) => void }).method_87(arg4, false);
            }
        }
        this.method_1472(true);
    }

    // 854 obf: bootstrap.cbg._duo
    method_1553(arg0: number | undefined): boolean {
        if (arg0 === field_5378) {
            return true;
        }
        if (this.field_1579 === null || this.renderModel === null) {
            return false;
        }
        if (!this.field_1579!.method_1554(this.field_1580, this.field_1581) || !this.field_1696!.method_1554(this.field_1580, this.field_1581)) {
            return true;
        }
        let var1: ((arg0: number, arg1: number, arg2: number, arg3: unknown, arg4: unknown, arg5: number) => unknown) | undefined =
            undefined;
        if (arg0 === field_5379) {
            var1 = (
                this.method_1450() as {
                    method_1491: () => {
                        method_1558:
                            ((arg0: number, arg1: number, arg2: number, arg3: unknown, arg4: unknown, arg5: number) => unknown) | undefined;
                    };
                }
            ).method_1491().method_1558;
        } else if (arg0 === field_5380) {
            var1 = (
                this.method_1450() as {
                    method_1491: () => {
                        method_1559:
                            ((arg0: number, arg1: number, arg2: number, arg3: unknown, arg4: unknown, arg5: number) => unknown) | undefined;
                    };
                }
            ).method_1491().method_1559;
        }

        const var2 = this.field_1579!.method_1686(this.field_1580);
        var1!(
            this.method_1475(),
            this.field_1578.x,
            this.field_1578.field_948,
            this.field_1579!.method_1555(this.angle),
            this.field_1579!.method_1556(this.angle),
            var2 === 0 && this.renderModel !== undefined
                ? (this.renderModel.method_89() as { method_60: () => number[] }).method_60()[1]
                : var2
        );
        return true;
    }

    // 854 obf: bootstrap.cbg._jk
    method_1466(): void | undefined {
        if (this.field_771 !== undefined && this.field_771[3] < 0) {
            this.method_1465(DrawableSortFlags.field_1502);
            return;
        }
        let var1 = 0;
        if (this.field_1717 !== undefined) {
            if (this.field_1717.method_729()) {
                this.method_1465(DrawableSortFlags.field_1502);
                return;
            }
            if (this.field_1717.method_1645() !== null) {
                var1 |= DrawableSortFlags.field_1501;
            }
        }
        if (this.renderModel !== null && this.renderModel !== undefined) {
            if (this.renderModel.method_922()) {
                var1 |= DrawableSortFlags.field_1501;
            }
            if (this.renderModel.method_923()) {
                var1 |= DrawableSortFlags.field_1499;
            }
        }
        if (var1 !== 0) {
            this.method_1465(var1);
        }
    }

    // 854 obf: bootstrap.cbg._jr
    method_1483(): undefined;
    method_1483(this: Location): undefined {
        let var1:
            | {
                  // 854 obf: bootstrap._qin
                  method_1048: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;

                  // 854 obf: bootstrap.start
                  start: () => void;
              }
            | undefined;

        --this.field_1720;
        this.method_1485();
        if (this.field_1579 === null || this.field_1579 === undefined) {
            return;
        }
        const var2 = this.field_1579.method_1687();
        const var3 = this.field_1579.method_1688();
        if (var2 >= 0 && !this.method_1486(var2)) {
            (var1 as
                | {
                      // 854 obf: bootstrap._qin
                      method_1048: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;

                      // 854 obf: bootstrap.start
                      start: () => void;
                  }
                | { method_1025: () => number }
                | undefined) = (
                SoundSystem.method_1438 as ((
                    arg0: number,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: Location,
                    arg6: number,
                    arg7: { field_1377: number; maxDistance: number },
                    arg8: unknown,
                    arg9: number
                ) => { method_1025: () => number } | undefined) &
                    typeof SoundSystem.method_1438
            )(
                SoundType.field_1451,
                var2,
                -1,
                this.field_1579.method_1689(),
                SubBussType.field_1142,
                this,
                var3,
                {
                    field_1377: 0,
                    maxDistance: this.field_1579.method_1690() + this.field_1579.method_1691()
                },
                this.getWorldPosition(),
                this.method_1446()
            );
            if (var1 !== undefined) {
                var1.method_1048(
                    this.field_1579.method_1692(),
                    this.field_1579.method_1693(),
                    this.field_1579.method_1694(),
                    this.field_1579.method_1695()
                );
                var1.start();
                this.method_1487(var1, var2);
            }
        }
        const var4 = this.field_1579.method_1696();
        if (this.field_1720 <= 0 && var4 !== undefined && var4.length > 0) {
            let var5 = true;
            for (let var6 = 0; var6 < var4.length; var6++) {
                if (this.method_1486(var4[var6])) {
                    var5 = false;
                    break;
                }
            }
            if (var5) {
                const var7 = var4[Math.floor(Math.random() * var4.length)];
                const var8 = this.field_1579.method_1697();
                if (var7 >= 0) {
                    (var1 as
                        | {
                              // 854 obf: bootstrap._qin
                              method_1048: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;

                              // 854 obf: bootstrap.start
                              start: () => void;
                          }
                        | { method_1025: () => number }
                        | undefined) = (
                        SoundSystem.method_1438 as ((
                            arg0: number,
                            arg1: number,
                            arg2: number,
                            arg3: number,
                            arg4: number,
                            arg5: Location,
                            arg6: number,
                            arg7: { field_1377: number; maxDistance: number },
                            arg8: unknown,
                            arg9: number
                        ) => { method_1025: () => number } | undefined) &
                            typeof SoundSystem.method_1438
                    )(
                        SoundType.field_1452,
                        var7,
                        0,
                        this.field_1579.method_1689(),
                        SubBussType.field_1141,
                        this,
                        var8,
                        {
                            field_1377: 0,
                            maxDistance: this.field_1579.method_1690() + this.field_1579.method_1691()
                        },
                        this.getWorldPosition(),
                        this.method_1446()
                    );
                    if (var1 !== undefined) {
                        var1.method_1048(
                            this.field_1579.method_1698(),
                            this.field_1579.method_1699(),
                            this.field_1579.method_1700(),
                            this.field_1579.method_1701()
                        );
                        var1.start();
                        this.method_1487(var1, var7);
                        const var9 = this.field_1579.method_1702();
                        const var10 = this.field_1579.method_1703();
                        this.field_1720 = Math.floor(var9 + Math.random() * (var10 - var9));
                    }
                }
            }
        }
    }

    // 854 obf: bootstrap.cbg._jd
    method_1592(
        arg0: unknown,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: unknown,
        arg5: unknown,
        arg6: unknown,
        arg7: unknown,
        arg8: number
    ): undefined;
    method_1592(
        this: Location,
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: unknown,
        arg5: unknown,
        arg6: unknown,
        arg7: unknown,
        arg8: number
    ): undefined {
        if (this.field_1579 === null || this.field_1579 === undefined) {
            return;
        }
        const var1 = (
            SoundSystem.method_1438 as ((
                arg0: number,
                arg1: number,
                arg2: number,
                arg3: number,
                arg4: number,
                arg5: Location,
                arg6: number,
                arg7: { field_1377: number; maxDistance: unknown },
                arg8: number[],
                arg9: number,
                arg10: number
            ) => { method_1025: () => number } | undefined) &
                typeof SoundSystem.method_1438
        )(
            SoundType.field_1454,
            arg0,
            arg1,
            arg3 != -1 ? (arg2 * arg3) / 100 : arg2,
            SubBussType.field_1138,
            this,
            SoundShape.field_1440,
            {
                field_1377: 0,
                maxDistance: arg4
            },
            (this.method_1079() as { method_1488: () => number[] }).method_1488(),
            this.method_1446(),
            arg8
        );
        if (var1 !== undefined) {
            (var1 as typeof var1 & { start: () => void }).start();
            (this.method_1487 as ((arg0: unknown) => void) & typeof this.method_1487)(var1);
        }
    }
    static {
        Object.setPrototypeOf(this.prototype, Entity.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
