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

// Candidate method: _ih = build
// Candidate method: _jd = gatherDrawCommands
// Candidate method: _jk = destroy

// 822 obf: bootstrap.bfq.e
const field_5472 = {};
// 822 obf: bootstrap.bfq.d
const field_5473 = 0;
// 822 obf: bootstrap.bfq.b
const field_5474 = 1;
// 822 obf: bootstrap.bfq.g
const field_5475 = 2;
// 822 obf: bootstrap.bfq.c
const field_5476 = CoordFine();
// 822 obf: bootstrap.bfq
export class Location {
    // 822 obf: bootstrap.bfq._zu
    field_1857: number;
    // 822 obf: bootstrap.bfq._ftb
    field_2046: {
        method_2004: () => unknown;
        method_2005: () => unknown;
        method_2006: () => unknown;
        method_1970: (arg0: number) => number;
        method_1971: (arg0: number) => number;
        method_2007: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: number, arg5: number, arg6: boolean) => number;
        method_1969: (arg0: number, arg1: boolean) => unknown;
    } | null;
    // 822 obf: bootstrap.bfq._dwb
    field_1870:
        | {
              method_2008: () => unknown;
              getName: () => unknown;
              method_1242: () => number;
              field_2047: unknown;
              getOffset: () => number[];
              method_2009: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown;
              method_2010: () => unknown;
              method_2011: (
                  arg0: unknown,
                  arg1: number,
                  arg2: number,
                  arg3: number,
                  arg4: boolean,
                  arg5: undefined,
                  arg6: boolean
              ) => unknown;
              method_1992: () => number;
              method_2012: (
                  arg0: {
                      method_2004: () => unknown;
                      method_2005: () => unknown;
                      method_2006: () => unknown;
                      method_1970: (arg0: number) => number;
                      method_1971: (arg0: number) => number;
                      method_2007: (
                          arg0: unknown,
                          arg1: unknown,
                          arg2: number,
                          arg3: number,
                          arg4: number,
                          arg5: number,
                          arg6: boolean
                      ) => number;
                      method_1969: (arg0: number, arg1: boolean) => unknown;
                  } | null,
                  arg1: number,
                  arg2: unknown,
                  arg3: number,
                  arg4: number,
                  arg5: number,
                  arg6: number,
                  arg7: boolean
              ) => boolean;
              method_2013: (
                  arg0: {
                      method_2004: () => unknown;
                      method_2005: () => unknown;
                      method_2006: () => unknown;
                      method_1970: (arg0: number) => number;
                      method_1971: (arg0: number) => number;
                      method_2007: (
                          arg0: unknown,
                          arg1: unknown,
                          arg2: number,
                          arg3: number,
                          arg4: number,
                          arg5: number,
                          arg6: boolean
                      ) => number;
                      method_1969: (arg0: number, arg1: boolean) => unknown;
                  } | null,
                  arg1: unknown,
                  arg2: number,
                  arg3: number,
                  arg4: number,
                  arg5: number,
                  arg6: boolean
              ) => unknown;
              field_2048: unknown;
              method_2014: (arg0: number) => unknown;
              method_2006: () => unknown;
              method_2015: () => unknown;
              method_1969: (arg0: number, arg1: boolean) => unknown;
              method_2016: (arg0: number) => number;
              method_1970: (arg0: number) => unknown;
              method_1971: (arg0: number) => unknown;
              method_2017: () => number;
              method_2018: () => number;
              method_2019: () => number;
              method_2020: () => number;
              method_2021: () => number;
              method_2022: () => unknown;
              method_2023: () => unknown;
              method_2024: () => unknown;
              method_2025: () => unknown;
              method_2026: () => number[];
              method_2027: () => number;
              method_2028: () => unknown;
              method_2029: () => unknown;
              method_2030: () => unknown;
              method_2031: () => unknown;
              method_2032: () => number;
              method_2033: () => number;
          }
        | null
        | undefined;
    // 822 obf: bootstrap.bfq._dwh
    field_1872: boolean;
    // 822 obf: bootstrap.bfq._fuf
    field_1617: unknown;
    // 822 obf: bootstrap.bfq._dwd
    field_1871: number;
    // 822 obf: bootstrap.bfq._dwf
    angle: number;
    // 822 obf: bootstrap.bfq._fug
    field_2049: boolean;
    // 822 obf: bootstrap.bfq._fva
    field_2050!: boolean;
    // 822 obf: bootstrap.bfq._ftc
    field_2051: unknown;
    // 822 obf: bootstrap.bfq._dwa
    field_1869: CoordGrid;
    // 822 obf: bootstrap.bfq._fuk
    field_2052: number;
    // 822 obf: bootstrap.bfq._fui
    field_2053: number;
    // 822 obf: bootstrap.bfq._fte
    centreHeight: number;
    // 822 obf: bootstrap.bfq._ftf
    field_2054: number;
    // 822 obf: bootstrap.bfq._ftg
    field_2055: boolean;
    // 822 obf: bootstrap.bfq._dwl
    hidden: boolean;
    // 822 obf: bootstrap.bfq._dwn
    field_1874: boolean;
    // 822 obf: bootstrap.bfq._fti
    field_2056: number | undefined;
    // 822 obf: bootstrap.bfq._ftj
    field_2057: undefined;
    // 822 obf: bootstrap.bfq._ftk
    field_2058: number;
    // 822 obf: bootstrap.bfq._ftm
    field_2059: unknown;
    // 822 obf: bootstrap.bfq._bqs
    field_819: Float32Array;
    // 822 obf: bootstrap.bfq._bzu
    patchData: { waterColour: unknown; patchOrigin: number[]; colourEndDistance: number; colourStartDistance: number } | undefined;
    // 822 obf: bootstrap.bfq._ftn
    field_1674: Float32Array | undefined;
    // 822 obf: bootstrap.bfq._fto
    field_1675: Float32Array | undefined;
    // 822 obf: bootstrap.bfq._bzv
    field_2060: number;
    // 822 obf: bootstrap.bfq._bqu
    field_701: Float32Array | undefined;
    // 822 obf: bootstrap.bfq._ns
    sourceModel: unknown;
    // 822 obf: bootstrap.bfq._nk
    renderModel: ModelRT7 | null | undefined;
    // 822 obf: bootstrap.bfq._ftp
    field_2061: BuildSingleLocationMain | undefined;
    // 822 obf: bootstrap.bfq._fuw
    field_2062: { renderModel: { method_156: () => void; method_155: () => void }; sourceModel: unknown } | undefined;
    // 822 obf: bootstrap.bfq._ftq
    field_2063: boolean;
    // 822 obf: bootstrap.bfq._ftr
    field_1690: boolean;
    // 822 obf: bootstrap.bfq._fts
    field_2064: number;
    // 822 obf: bootstrap.bfq._ftu
    field_1683: AnimatedModel | undefined;
    // 822 obf: bootstrap.bfq._ftw
    field_702: unknown;
    // 822 obf: bootstrap.bfq._ftx
    animationSeq: unknown;
    // 822 obf: bootstrap.bfq._fty
    field_2065: number;
    // 822 obf: bootstrap.bfq._ftz
    lightSources: PointLightList | undefined;
    // 822 obf: bootstrap.bfq._fub
    field_2066: boolean;
    // 822 obf: bootstrap.bfq._fuc
    field_2067: number;
    // 822 obf: bootstrap.bfq._fvc
    field_2068: number | undefined;
    // 822 obf: bootstrap.bdf._fvx
    method_1355!: typeof Entity.prototype.method_1355;
    // 822 obf: bootstrap.bdf._fvy
    method_1145!: typeof Entity.prototype.method_1145;
    // 822 obf: bootstrap.bdf._fwa
    method_1629!: typeof Entity.prototype.method_1629;
    // 822 obf: bootstrap.bdf._fwc
    method_129!: typeof Entity.prototype.method_129;
    // 822 obf: bootstrap.bdf._fwe
    method_1630!: typeof Entity.prototype.method_1630;
    // 822 obf: bootstrap.bdf._fwf
    method_1631!: typeof Entity.prototype.method_1631;
    // 822 obf: bootstrap.bdf._fwg
    method_1632!: typeof Entity.prototype.method_1632;
    // 822 obf: bootstrap.bdf._fwi
    method_1633!: typeof Entity.prototype.method_1633;
    // 822 obf: bootstrap.bdf._fwk
    method_1634!: typeof Entity.prototype.method_1634;
    // 822 obf: bootstrap.bdf._fwm
    method_1635!: typeof Entity.prototype.method_1635;
    // 822 obf: bootstrap.bdf._fwn
    method_1636!: typeof Entity.prototype.method_1636;
    // 822 obf: bootstrap.bdf._fwo
    method_1637!: typeof Entity.prototype.method_1637;
    // 822 obf: bootstrap.bdf._fwq
    method_1638!: typeof Entity.prototype.method_1638;
    // 822 obf: bootstrap.bdf._fws
    method_1639!: typeof Entity.prototype.method_1639;
    // 822 obf: bootstrap.bdf._fwt
    method_1640!: typeof Entity.prototype.method_1640;
    // 822 obf: bootstrap.bdf._fwv
    method_1641!: typeof Entity.prototype.method_1641;
    // 822 obf: bootstrap.bdf._fwx
    method_939!: typeof Entity.prototype.method_939;
    // 822 obf: bootstrap.bdf._fwz
    method_1642!: typeof Entity.prototype.method_1642;
    // 822 obf: bootstrap.bdf._fxb
    method_1628!: typeof Entity.prototype.method_1628;
    // 822 obf: bootstrap.bdf._fxd
    method_1643!: typeof Entity.prototype.method_1643;
    // 822 obf: bootstrap.bdf._fxf
    method_1644!: typeof Entity.prototype.method_1644;
    // 822 obf: bootstrap.bdf._fxh
    method_1645!: typeof Entity.prototype.method_1645;
    // 822 obf: bootstrap.bdf._fxi
    method_1646!: typeof Entity.prototype.method_1646;
    // 822 obf: bootstrap.bdf._fxk
    method_1647!: typeof Entity.prototype.method_1647;
    // 822 obf: bootstrap.bdf._bdn
    method_347!: typeof Entity.prototype.method_347;
    // 822 obf: bootstrap.bdf.getWorldPosition
    getWorldPosition!: typeof Entity.prototype.getWorldPosition;
    // 822 obf: bootstrap.bdf._fxl
    method_1648!: typeof Entity.prototype.method_1648;
    // 822 obf: bootstrap.bdf._fxm
    method_1649!: typeof Entity.prototype.method_1649;
    // 822 obf: bootstrap.bdf._fxo
    method_1651!: typeof Entity.prototype.method_1651;
    // 822 obf: bootstrap.bdf._fxs
    method_1652!: typeof Entity.prototype.method_1652;
    // 822 obf: bootstrap.bdf._fxu
    method_1653!: typeof Entity.prototype.method_1653;
    // 822 obf: bootstrap.bdf._fxv
    method_1654!: typeof Entity.prototype.method_1654;
    // 822 obf: bootstrap.bdf._fxw
    method_1655!: typeof Entity.prototype.method_1655;
    // 822 obf: bootstrap.bdf._fxx
    method_1656!: typeof Entity.prototype.method_1656;
    // 822 obf: bootstrap.bdf._fxy
    method_1657!: typeof Entity.prototype.method_1657;
    // 822 obf: bootstrap.bdf._fxz
    method_1658!: typeof Entity.prototype.method_1658;
    // 822 obf: bootstrap.bdf._fya
    method_1659!: typeof Entity.prototype.method_1659;
    // 822 obf: bootstrap.bdf._fyb
    method_1660!: typeof Entity.prototype.method_1660;
    // 822 obf: bootstrap.bdf._fyf
    method_1661!: typeof Entity.prototype.method_1661;
    // 822 obf: bootstrap.bdf._fyh
    method_1662!: typeof Entity.prototype.method_1662;
    // 822 obf: bootstrap.bdf._fyj
    method_1663!: typeof Entity.prototype.method_1663;
    // 822 obf: bootstrap.bdf._fyk
    method_1664!: typeof Entity.prototype.method_1664;
    // 822 obf: bootstrap.bdf._fyl
    method_1665!: typeof Entity.prototype.method_1665;
    // 822 obf: bootstrap.bdf._fym
    method_1667!: typeof Entity.prototype.method_1667;
    // 822 obf: bootstrap.bdf._fyo
    method_1668!: typeof Entity.prototype.method_1668;
    // 822 obf: bootstrap.bdf._fyr
    method_1669!: typeof Entity.prototype.method_1669;
    // 822 obf: bootstrap.bdf._fys
    method_1670!: typeof Entity.prototype.method_1670;
    // 822 obf: bootstrap.bdf.node
    node!: {
        method_939: () => { getHeight: () => number };
        method_1642: (arg0: Float32Array<ArrayBufferLike>) => void;
        method_251: (arg0: unknown) => void;
        method_1671: () => Float32Array<ArrayBufferLike>;
    } | null;
    // 822 obf: bootstrap.bdf.parent
    parent!: { method_1641: unknown } | null;
    // 822 obf: bootstrap.bdf._fvf
    field_234!: number;
    // 822 obf: bootstrap.bdf._fvg
    field_1613!: number;
    // 822 obf: bootstrap.bdf._fvi
    field_1614: { field_1615: unknown; field_1616: unknown }[] | undefined;
    // 822 obf: bootstrap.bdf.level
    level!: number;
    // 822 obf: bootstrap.bdf._cue
    world!: {
        method_1672: () => { method_1673: (arg0: number, arg1: number) => boolean };
        method_1674: () => { method_1675: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number };
    } | null;
    // 822 obf: bootstrap.bdf._fvk
    field_1618!: number;
    // 822 obf: bootstrap.bdf._fvl
    field_1619!: number;
    // 822 obf: bootstrap.bdf._fvn
    field_1620!: boolean;
    // 822 obf: bootstrap.bdf._fvo
    field_1621: unknown;
    // 822 obf: bootstrap.bdf._fvq
    field_1622!: boolean;
    // 822 obf: bootstrap.bdf._fvr
    field_1623!: number;
    // 822 obf: bootstrap.bdf._fxq
    field_1624: unknown;
    // 822 obf: bootstrap.bdf._fvs
    field_1625!: boolean;
    // 822 obf: bootstrap.bdf._fvt
    field_1626!: boolean;
    // 822 obf: bootstrap.bdf._fvv
    field_1627!: boolean;

    // 822 obf: bootstrap.bfq.<init>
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
        this.field_1857 = -1;
        this.field_2046 = null;
        this.field_1870 = null;

        this.field_2051 = undefined;

        this.centreHeight = -1;
        this.field_2054 = -1;
        this.field_2055 = false;
        this.hidden = false;
        this.field_1874 = false;
        this.field_2056 = undefined;
        this.field_2057 = undefined;
        this.field_2058 = -1;
        this.field_2059 = undefined;
        this.field_819 = mat3_.create();
        this.patchData = undefined;
        this.field_1674 = undefined;
        this.field_1675 = undefined;
        this.field_2060 = 0;
        this.field_701 = new Float32Array(4);
        this.sourceModel = null;
        this.renderModel = null;
        this.field_2061 = undefined;

        this.field_2063 = false;
        this.field_1690 = false;
        this.field_2064 = -1;
        this.field_1683 = undefined;
        this.field_702 = undefined;
        this.animationSeq = undefined;
        this.field_2065 = 0;
        this.lightSources = undefined;
        this.field_2066 = false;
        this.field_2067 = 0;
        if (arg0 !== undefined && arg1 !== undefined && arg2 !== undefined && arg3 !== undefined && arg5 !== undefined && arg6 !== undefined && arg7 !== undefined && arg8 !== undefined && arg4 !== undefined && arg17 !== undefined && arg9 !== undefined && arg10 !== undefined && arg11 !== undefined && arg12 !== undefined) {
            BrowserRuntime.method_16(this, Entity, arg0, arg1, arg2, EntityType.field_1595, arg3);
            this.field_1857 = this.field_2058 = arg4;
            this.field_1872 = arg8;
            this.field_1617 = arg13;
            this.field_1871 = arg5;
            this.angle = arg6;
            this.field_2049 = arg7;
            if (arg14 !== undefined) {
                this.lightSources = new (PointLightList as (new (arg0: typeof arg14) => PointLightList) & typeof PointLightList)(arg14);
            }
            this.field_1869 = new CoordGrid(arg3, arg9, arg10);
            this.field_2053 = arg11;
            this.field_2052 = arg12;
            if (arg15 !== undefined) {
                this.field_2054 = arg15;
            }
            if (arg5 === LocShape.field_1887 && arg16 !== undefined) {
                this.field_2055 = arg16;
            }
            this.renderModel = arg17;
            this.renderModel!.method_169();
            this.renderModel!.method_155();
            if (this.field_1870 !== null && (this.field_1870 as { method_2008: () => unknown }).method_2008() !== null) {
                this.method_1642(AABB((this.field_1870 as { method_2008: () => Float32Array<ArrayBufferLike> }).method_2008()));
            } else {
                this.method_1642(AABB(this.renderModel!.method_939() as Float32Array<ArrayBufferLike>));
            }
            this.field_2060 = Date.now();
            this.field_701[3] = -1;
            this.field_2056 = field_5473;
        } else if (arg0 !== undefined && arg1 !== undefined && arg2 !== undefined && arg3 !== undefined && arg5 !== undefined && arg6 !== undefined && arg7 !== undefined && arg8 !== undefined && arg4 !== undefined && arg9 !== undefined && arg10 !== undefined && arg11 !== undefined && arg12 !== undefined) {
            BrowserRuntime.method_16(this, Entity, arg0, arg1, arg2, EntityType.field_1595, arg3);
            this.field_1857 = this.field_2058 = arg4;
            this.field_1872 = arg8;
            this.field_1617 = arg13;
            this.field_1871 = arg5;
            this.angle = arg6;
            this.field_2049 = arg7;
            if (arg14 !== undefined) {
                this.lightSources = new (PointLightList as (new (arg0: typeof arg14) => PointLightList) & typeof PointLightList)(arg14);
            }
            this.field_1869 = new CoordGrid(arg3, arg9, arg10);
            this.field_2053 = arg11;
            this.field_2052 = arg12;
            if (arg18 !== undefined) {
                this.field_2059 = arg18;
            }
            if (arg19 !== undefined) {
                this.field_2051 = arg19;
            }
            if (arg15 !== undefined) {
                this.field_2054 = arg15;
            }
            if (arg5 === LocShape.field_1887 && arg16 !== undefined) {
                this.field_2055 = arg16;
            }
            this.field_2056 = field_5474;
        } else {
            throw new Error('924 ');
        }
    }

    // 822 obf: bootstrap.bfq._bfm
    getID(): number {
        return this.field_1857;
    }

    // 822 obf: bootstrap.bfq._dwo
    method_1959(): unknown {
        return this.field_1870;
    }

    // 822 obf: bootstrap.bfq._dwq
    method_1960(): unknown {
        return this.field_2046;
    }

    // 822 obf: bootstrap.bfq._fum
    method_1995(): number {
        return this.angle;
    }

    // 822 obf: bootstrap.bfq.getName
    getName(): unknown {
        return this.field_1870!.getName();
    }

    // 822 obf: bootstrap.bfq._fun
    method_1996(): number {
        return this.field_1871;
    }

    // 822 obf: bootstrap.bfq._dwr
    method_1961(): CoordGrid {
        return this.field_1869;
    }

    // 822 obf: bootstrap.bfq._dww
    method_1965(): boolean {
        return true;
    }

    // 822 obf: bootstrap.bfq._bzs
    method_1966(): boolean {
        return this.hidden;
    }

    // 822 obf: bootstrap.bfq._dwy
    method_1967(): boolean {
        return this.field_1874;
    }

    // 822 obf: bootstrap.bfq._fuo
    method_1997(arg0: number): void {
        this.field_2064 = arg0;
    }

    // 822 obf: bootstrap.bfq._fuq
    method_1998(): number {
        return this.field_2064;
    }

    // 822 obf: bootstrap.bfq._fus
    method_1999(): boolean {
        if (this.renderModel === null || this.field_2059 !== undefined) {
            return true;
        }
        return false;
    }

    // 822 obf: bootstrap.bfq.hide
    hide(): void {
        this.hidden = true;
        if (this.field_2068 !== field_5473) {
            this.method_1968(field_5475);
        }
    }

    // 822 obf: bootstrap.bfq._dws
    method_1962(): void {
        this.hidden = false;
        if (this.field_2068 !== field_5473) {
            this.method_1968(field_5474);
        }
    }

    // 822 obf: bootstrap.bfq._dwt
    method_1963(): void {
        this.field_1874 = true;
        if (this.field_2068 !== field_5473) {
            this.method_1968(field_5475);
        }
    }

    // 822 obf: bootstrap.bfq._dwv
    method_1964(): void {
        this.field_1874 = false;
        if (this.field_2068 !== field_5473) {
            this.method_1968(field_5474);
        }
    }

    // 822 obf: bootstrap.bfq._fuu
    method_2000(): void {
        this.field_2061 = undefined;
        this.field_2062!.renderModel.method_156();
        this.field_2062 = undefined;
    }

    // 822 obf: bootstrap.bfq._fux
    method_1550(arg0: unknown, arg1: number): void {
        this.animationSeq = arg0;
        this.field_2065 = arg1;
        this.method_1641(1);
    }

    // 822 obf: bootstrap.bfq._fuz
    method_2001(): boolean {
        if (this.field_1870!.method_1242() !== -1 && (!this.field_1870!.field_2047 || (this.world as ({ method_1672: () => { method_1673: (arg0: number, arg1: number) => boolean }; method_1674: () => { method_1675: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number; }; } | null) & { method_2034: () => { field_1026: { getValue: () => number } } }).method_2034().field_1026.getValue() === AnimationDetailOption.HIGH)) {
            return true;
        }
        if (this.animationSeq !== undefined) {
            return true;
        }
        if (this.renderModel!.method_942() !== undefined) {
            return true;
        }
        if (this.field_1683 !== undefined && this.field_1683.method_1202()) {
            return true;
        }
        return false;
    }

    // 822 obf: bootstrap.bfq._ih
    method_1529(
        arg0: typeof RT7Core | undefined,
        arg1: unknown,
        arg2: typeof ConfigProvider,
        arg3: {
            // 822 obf: bootstrap._hbq
            method_1994: (arg0: BuildSingleLocationMain | undefined) => boolean;
        },
        arg4: unknown,
        arg5: unknown
    ): undefined;
    method_1529(
        this: Location,
        arg0: typeof RT7Core | undefined,
        arg1: unknown,
        arg2: typeof ConfigProvider,
        arg3: {
            // 822 obf: bootstrap._hbq
            method_1994: (arg0: BuildSingleLocationMain | undefined) => boolean;
        },
        arg4: unknown,
        arg5: unknown
    ): undefined {
        if (this.field_2046 === null) {
            this.field_2046 = arg2.method_1505(Js5ConfigGroup_.field_619.field_614, this.field_1857) as {
                method_2004: () => unknown;
                method_2005: () => unknown;
                method_2006: () => unknown;
                method_1970: (arg0: number) => number;
                method_1971: (arg0: number) => number;
                method_2007: (
                    arg0: unknown,
                    arg1: unknown,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: number,
                    arg6: boolean
                ) => number;
                method_1969: (arg0: number, arg1: boolean) => unknown;
            } | null;
            if (this.field_2046 === null) {
                return;
            }
            if (this.field_2046.method_2004()) {
                this.field_1870 = this.field_2046.method_2005() as typeof this.field_1870;
                if (this.field_1870 === null) {
                    this.field_2046 = null;
                    return;
                }
            } else {
                (this.field_1870 as
                    | typeof this.field_1870
                    | {
                          method_2004: () => unknown;
                          method_2005: () => unknown;
                          method_2006: () => unknown;
                          method_1970: (arg0: number) => number;
                          method_1971: (arg0: number) => number;
                          method_2007: (
                              arg0: unknown,
                              arg1: unknown,
                              arg2: number,
                              arg3: number,
                              arg4: number,
                              arg5: number,
                              arg6: boolean
                          ) => number;
                          method_1969: (arg0: number, arg1: boolean) => unknown;
                      }) = this.field_2046;
            }
            if (this.field_2046.method_2006() || this.field_2046.method_2004()) {
                this.method_1645(new Capsule({ empty: true }));
            }
            if (!this.field_2046.method_2006()) {
                this.method_1643(true);
            }
        }
        if (this.field_1870 === undefined) {
            this.method_1637(this.method_1638());
            return;
        }
        const var1 = this.field_1869.x * MapConstants.field_1133;
        const var2 = this.field_1869.field_1519 * MapConstants.field_1133;
        const var3 = this.field_2046.method_1970(this.angle) * MapConstants.field_1133;
        const var4 = this.field_2046.method_1971(this.angle) * MapConstants.field_1133;
        if (this.centreHeight === -1) {
            this.centreHeight = this.field_2046.method_2007(
                this.field_2046,
                (this.method_1634() as { method_1674: () => unknown }).method_1674(),
                this.method_1658(var1, var2),
                this.field_1869.x,
                this.field_1869.field_1519,
                this.angle,
                !this.field_1872
            );
            if (this.centreHeight !== -1) {
                const var5 = this.method_1355();
                const var6 = this.field_1870!.getOffset();
                (
                    LocShape.method_1976 as ((
                        arg0: number,
                        arg1: number,
                        arg2: number,
                        arg3: boolean,
                        arg4: typeof field_5472
                    ) => ReturnType<typeof LocShape.method_1976>) &
                        typeof LocShape.method_1976
                )(this.field_1871, this.angle, this.field_2054, this.field_2055, field_5472);
                const var7 =
                    this.field_2053 * MapConstants.field_1133 +
                    var3 / 2 +
                    (var6 === null ? 0 : var6[0]) +
                    (field_5472 as typeof field_5472 & { field_1876: number }).field_1876;
                const var8 =
                    this.field_2052 * MapConstants.field_1133 +
                    var4 / 2 +
                    (var6 === null ? 0 : var6[2]) +
                    (field_5472 as typeof field_5472 & { field_1877: number }).field_1877;
                (var5 as { method_1878: (arg0: unknown) => void }).method_1878(
                    (field_5472 as typeof field_5472 & { field_1875: unknown }).field_1875
                );
                (var5 as { method_1876: (arg0: number, arg1: number, arg2: number) => void }).method_1876(
                    var7,
                    this.centreHeight + (var6 === null ? 0 : var6[1]),
                    var8
                );
            }
        }
        if (this.centreHeight === -1) {
            return;
        }
        if (this.field_1617 === undefined) {
            this.field_1617 = this.field_1870!.method_2009(
                (this.method_1634() as { method_1672: () => unknown }).method_1672(),
                this.method_1630(),
                this.field_1869.x,
                this.field_1869.field_1519,
                this.angle
            );
        }
        if (this.lightSources === undefined) {
            const var9 = this.method_1634();
            field_5476.level = this.level;
            const var10 = var1 + var3 / 2;
            const var11 = var2 + var4 / 2;
            field_5476.field_1460[0] = var10;
            field_5476.field_1460[1] = this.centreHeight;
            field_5476.field_1460[2] = var11;
            const var12 = new Array<unknown>(PointLightConstants.field_403);
            const var13 = (this.method_1634() as { method_1827: (arg0: CoordFine, arg1: unknown[], arg2: boolean) => number }).method_1827(
                field_5476,
                var12,
                false
            );
            if (var13 === -1) {
                return;
            }
            var12.length = var13;
            this.lightSources = new PointLightList(var12);
        }
        if (this.renderModel === null || this.field_2063) {
            if (this.field_1870!.method_2010() !== null) {
                if (this.field_2061 === undefined) {
                    this.field_2062 = (
                        this.field_1870!.method_2011 as (
                            arg0: typeof arg4,
                            arg1: number,
                            arg2: number,
                            arg3: number,
                            arg4_2: boolean,
                            arg5: unknown,
                            arg6: boolean
                        ) => { renderModel: { method_156: () => void; method_155: () => void }; sourceModel: unknown } | undefined
                    )(arg4, AssetPriority.field_1186, this.field_1871, this.angle, this.field_2049, this.field_2051, true) as
                        { renderModel: { method_156: () => void; method_155: () => void }; sourceModel: unknown } | undefined;
                    if (this.field_2062 === null) {
                        return;
                    }
                    if (this.field_2062 !== undefined) {
                        this.field_2062.renderModel.method_155();
                        this.sourceModel = this.field_2062.sourceModel;
                        const var14 = this.field_1870!.method_1992();
                        if (var14 === HillChange.field_829 || var14 === HillChange.field_830 || var14 === HillChange.field_831) {
                            this.field_2050 = this.field_1870!.method_2012(
                                this.field_2046,
                                this.centreHeight,
                                (this.method_1634() as { method_1674: () => unknown }).method_1674(),
                                this.method_1658(var1, var2),
                                this.field_1869.x,
                                this.field_1869.field_1519,
                                this.angle,
                                !this.field_1872
                            );
                        } else {
                            this.field_2050 = false;
                        }
                        let var15: unknown = null;
                        if (this.field_2050 === false && var14 !== HillChange.field_828) {
                            var15 = this.field_1870!.method_2013(
                                this.field_2046,
                                (this.method_1634() as { method_1674: () => unknown }).method_1674(),
                                this.method_1658(var1, var2),
                                this.field_1869.x,
                                this.field_1869.field_1519,
                                this.angle,
                                !this.field_1872
                            );
                            if (var15 === undefined) {
                                var15 = null;
                            }
                        }
                        this.field_2061 = new (
                            BuildSingleLocationMain as (new (
                                arg0: number,
                                arg1: unknown,
                                arg2: unknown,
                                arg3: { method_156: () => void; method_155: () => void },
                                arg4: number,
                                arg5: number,
                                arg6: typeof var15
                            ) => BuildSingleLocationMain) &
                                typeof BuildSingleLocationMain
                        )(
                            AssetPriority.field_1186,
                            this.field_1870,
                            this.field_2046,
                            this.field_2062.renderModel,
                            this.angle,
                            this.centreHeight,
                            var15
                        );
                        if (!arg3.method_1994(this.field_2061)) {
                            this.method_2000();
                            return;
                        }
                    } else {
                        this.renderModel = undefined;
                    }
                }
                if (this.field_2061 !== undefined) {
                    const var16 = this.field_2061.method_1420();
                    if (!(var16 as { field_2024: unknown }).field_2024) {
                        return;
                    } else if (!(var16 as { field_2026: unknown }).field_2026) {
                        this.method_2000();
                        return;
                    }

                    const var17 = this.field_2061.method_1991();
                    if ((var17 as { hillTransform: unknown }).hillTransform !== undefined) {
                        this.field_1674 = new (Float32Array as (new (arg0: unknown) => Float32Array<ArrayBuffer>) & typeof Float32Array)(
                            (var17 as { hillTransform: unknown }).hillTransform
                        );
                    }
                    if (this.field_2063 && this.renderModel !== null) {
                        this.method_150();
                    }
                    this.field_2063 = false;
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
                    this.renderModel.method_155();
                    this.renderModel.method_169();
                    if (this.field_1870!.method_2008() !== null) {
                        this.method_1642(AABB(this.field_1870!.method_2008() as Float32Array<ArrayBufferLike>));
                    } else {
                        this.method_1642(AABB(this.renderModel.method_939() as Float32Array<ArrayBufferLike>));
                    }
                    this.method_2000();
                }
            } else {
                this.renderModel = undefined;
            }
        }
        let var18 = true;
        if (this.renderModel !== undefined) {
            if (this.patchData === undefined && (this.method_1355() as { method_1823: () => unknown }).method_1823()) {
                this.patchData = (
                    this.method_1145() as {
                        method_2035: (
                            arg0: unknown
                        ) =>
                            | { waterColour: unknown; patchOrigin: number[]; colourEndDistance: number; colourStartDistance: number }
                            | undefined;
                    }
                ).method_2035((this.method_1355() as { method_1671: () => unknown }).method_1671());
            }
            if (this.method_2001()) {
                if (this.field_1683 === undefined) {
                    if (this.sourceModel === null) {
                        const var19 = (
                            this.field_1870!.method_2011 as (
                                arg0: typeof arg4,
                                arg1: number,
                                arg2: number,
                                arg3: number,
                                arg4_2: boolean,
                                arg5: unknown,
                                arg6: boolean
                            ) => unknown
                        )(arg4, AssetPriority.field_135, this.field_1871, this.angle, this.field_2049, this.field_2051, true);
                        if (var19 !== null) {
                            this.sourceModel = (var19 as typeof var19 & { sourceModel: unknown }).sourceModel;
                        } else {
                            var18 = false;
                        }
                    }
                    if (this.sourceModel !== null) {
                        this.field_1683 = new AnimatedModel(
                            arg2,
                            arg3,
                            false,
                            AnimationConstants.field_424,
                            this.method_1504,
                            this,
                            this.field_1870!.field_2048 as boolean | undefined
                        );
                        if (!this.field_1870!.field_2047 || (this.world as ({ method_1672: () => { method_1673: (arg0: number, arg1: number) => boolean }; method_1674: () => { method_1675: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number; }; } | null) & { method_2034: () => { field_1026: { getValue: () => number } } }).method_2034().field_1026.getValue() === AnimationDetailOption.HIGH) {
                            this.field_1683.method_1551(this.field_1870!.method_1242());
                        }
                    }
                }
                if (this.field_1683 !== undefined) {
                    if (this.animationSeq !== undefined) {
                        (this.field_1683.method_1550 as ((arg0: {} | null, arg1: number) => boolean) & typeof this.field_1683.method_1550)(
                            this.animationSeq,
                            this.field_2065
                        );
                        this.animationSeq = undefined;
                    }
                    (
                        this.field_1683.method_1529 as ((
                            arg0_2: typeof arg5,
                            arg1: typeof arg0,
                            arg2: ModelRT7 | null,
                            arg3: unknown,
                            arg4: number
                        ) => boolean) &
                            typeof this.field_1683.method_1529
                    )(arg5, arg0, this.renderModel, this.sourceModel, 0);
                    var18 = !this.field_1683.method_1543() && !this.field_1683.method_1539();
                }
            } else {
                this.field_1683 = undefined;
            }
        }
        if (this.field_2059 !== undefined) {
            (this.method_1145() as { method_2036: (arg0: {} | null, arg1: Location) => void }).method_2036(this.field_2059, this);
            this.field_2059 = undefined;
        }
        if (this.hidden === true || this.method_1968(this.field_2056)) {
            this.field_2068 = this.field_2056;
            this.field_2056 = field_5473;
        } else {
            var18 = false;
        }
        if (var18) {
            this.method_1637(this.method_1638());
        }
    }

    // 822 obf: bootstrap.bfq._jk
    method_150(): void {
        this.method_1968(field_5475);
        if (this.renderModel !== null && this.renderModel !== undefined) {
            this.renderModel.method_156();
            this.renderModel = null;
        }
        this.sourceModel = null;
        if (this.field_1683 !== undefined) {
            this.field_1683.method_150();
            this.field_1683 = undefined;
        }
        this.field_702 = undefined;
        this.method_1667();
    }

    // 822 obf: bootstrap.bfq._jd
    method_334(arg0: DrawableQueueManager, arg1: unknown, arg2: unknown, arg3: unknown, arg4?: number): void {
        const var1 = EffectManager.getEffectState();
        const var2 = var1!.method_285(EffectId.field_384);
        const var3 = var1!.method_212(EffectId.field_383);
        if (this.field_2066) {
            (var3 as { method_522: (arg0: PointLightList | undefined) => void }).method_522(this.lightSources);
        }
        if (this.patchData !== undefined) {
            var1!.method_370(EffectId.field_390);
            const var4 = var1!.method_212(EffectId.field_390);
            (var4 as { method_468: (arg0: unknown) => void }).method_468(this.patchData.waterColour);
            var4.method_469(
                this.patchData.patchOrigin[1] - this.patchData.colourEndDistance,
                this.patchData.patchOrigin[1] - this.patchData.colourStartDistance
            );
        }
        const var5 = this.field_1870!.method_2014(this.field_1871);
        arg0.setDrawGathering(RenderPassType.field_127, var5);
        arg0.setDrawGathering(RenderPassType.field_393, var5);
        const var6 = (this.method_1634() as { method_2037: () => number }).method_2037();
        const var7 = (!this.field_1870!.method_2006() && this.method_1630() >= var6) || this.method_1630() > var6;
        (
            this.renderModel!.method_334 as ((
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
                typeof ModelRT7.prototype.method_334
        )(arg0, arg3, arg1, this.field_1675 ?? arg2, this.field_819, this.field_702, false, arg4, this.field_701, var7);
        if (this.patchData !== undefined) {
            var1!.method_369(EffectId.field_390);
        }
        if (this.field_1683 !== undefined && !var2 && !var1!.method_285(EffectId.field_127) && (arg4 === undefined || arg4 === AlphaMode.field_59)) {
            (this.field_1683.method_1561 as ((arg0_2: typeof arg0, arg1_2: typeof arg1) => void) & typeof this.field_1683.method_1561)(
                arg0,
                arg1
            );
        }
        arg0.decreaseDrawCount(RenderPassType.field_393);
        arg0.decreaseDrawCount(RenderPassType.field_127);
        if (this.field_2066) {
            var3.method_523();
        }
    }

    // 822 obf: bootstrap.bfq._bzy
    method_2002(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): undefined {
        if (this.renderModel === undefined) {
            return;
        }
        if (this.field_1872 || this.hidden) {
            return;
        }
        if (this.field_1870 === undefined) {
            return;
        }
        if (this.renderModel === null || this.field_1870 === null) {
            return;
        }
        if (this.field_1870.method_2015()) {
            return;
        }
        const var1 = false;
        const var2 = true;
        const var3 = false;
        (
            this.renderModel.method_601 as ((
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
                typeof this.renderModel.method_601
        )(0, arg0, this.field_1675 ?? arg1, this.field_819, this.field_702, var2, arg3, undefined, var3);
    }

    // 822 obf: bootstrap.bfq._jf
    mainDraw(arg0: unknown, arg1: unknown, arg2: unknown, arg3?: number): void {
        const var1 = EffectManager.getEffectState();
        const var2 = var1!.method_285(EffectId.field_384);
        const var3 = var1!.method_212(EffectId.field_383);
        if (this.field_2066) {
            (var3 as { method_522: (arg0: PointLightList | undefined) => void }).method_522(this.lightSources);
        }
        if (this.patchData !== undefined) {
            var1!.method_370(EffectId.field_390);
            const var4 = var1!.method_212(EffectId.field_390);
            (var4 as { method_468: (arg0: unknown) => void }).method_468(this.patchData.waterColour);
            var4.method_469(
                this.patchData.patchOrigin[1] - this.patchData.colourEndDistance,
                this.patchData.patchOrigin[1] - this.patchData.colourStartDistance
            );
        }
        const var5 = (this.method_1634() as { method_2037: () => number }).method_2037();
        const var6 = (!this.field_1870!.method_2006() && this.method_1630() >= var5) || this.method_1630() > var5;
        (
            this.renderModel!.method_601 as ((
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
                typeof ModelRT7.prototype.method_601
        )(arg2, arg0, this.field_1675 ?? arg1, this.field_819, this.field_702, false, arg3, this.field_701, var6);
        if (this.patchData !== undefined) {
            var1!.method_369(EffectId.field_390);
        }
        if (this.field_1683 !== undefined && !var2 && !var1!.method_285(EffectId.field_127) && (arg3 === undefined || arg3 === AlphaMode.field_59)) {
            this.field_1683.method_1562(arg0);
        }
        if (this.field_2066) {
            var3.method_523();
        }
    }

    // 822 obf: bootstrap.bfq._fve
    method_2003(arg0: unknown, arg1: Float32Array, arg2: unknown, arg3: unknown, arg4: unknown): void {
        if (this.field_1674 !== undefined) {
            if (this.field_1675 === undefined) {
                this.field_1675 = mat4.create();
            }
            mat4.method_227(arg1, this.field_1674, this.field_1675);
        } else {
            this.field_1675 = undefined;
        }
        const var1 = this.field_1675 ?? arg1;
        mat4.method_246(var1, this.field_819);
        if (this.field_1683 !== undefined) {
            this.field_702 = this.field_1683.method_1557(arg4, 0);
        } else {
            this.field_702 = undefined;
        }
    }

    // 822 obf: bootstrap.bfq._jh
    method_1178(arg0: unknown, arg1: Float32Array, arg2: unknown, arg3: unknown, arg4: unknown): void | undefined;
    method_1178(this: Location, arg0: unknown, arg1: Float32Array, arg2: unknown, arg3: unknown, arg4: unknown): void | undefined {
        if (this.method_1651(arg0)) {
            if (this.field_2046 === null || this.hidden) {
                this.method_1653(false);
                return;
            }
            const var1 = this.field_2046.method_2005();
            if (this.field_2046.method_2004()) {
                if (var1 === undefined) {
                    this.method_150();
                    this.field_1870 = var1;
                    this.field_2058 = -1;
                } else if (var1 !== null && ((this.renderModel === null && (var1 as typeof var1 & { method_2010: () => unknown }).method_2010() !== null) || this.field_2058 !== (var1 as typeof var1 & { method_681: () => number }).method_681())) {
                    this.field_2063 = true;
                    this.field_1870 = var1 as typeof this.field_1870;
                    this.field_2058 = (var1 as typeof var1 & { method_681: () => number }).method_681();
                    this.method_1641(1);
                }
            }
            if (this.field_1870 === null || this.field_1870 === undefined || this.renderModel === null || this.renderModel === undefined) {
                this.method_1653(false);
                return;
            }
            if (this.field_1683 === undefined && this.renderModel.method_949() === 0) {
                this.method_1653(false);
                return;
            }
            if (this.field_1870.method_2015()) {
                this.method_1653(false);
                return;
            }
            if (this.field_1674 !== undefined) {
                if (this.field_1675 === undefined) {
                    this.field_1675 = mat4.create();
                }
                mat4.method_227(arg1, this.field_1674, this.field_1675);
            } else {
                this.field_1675 = undefined;
            }
            const var2 = this.field_1675 ?? arg1;
            mat4.method_246(var2, this.field_819);
            if (this.field_1683 !== undefined) {
                this.field_702 = this.field_1683.method_1557(arg4, 0);
                this.field_1683.method_1560(var2);
            } else {
                this.field_702 = undefined;
            }
            const var3 = this.method_1644();
            if (var3 !== undefined && var1 !== null && (var1 as typeof var1 & { method_2006: () => unknown }).method_2006()) {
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
                    (this.method_1634() as { method_1821: (arg0: Location) => void }).method_1821(this);
                }
            }
            if (this.field_701 !== undefined && this.field_701[3] < 0) {
                this.field_701[3] = (Date.now() - this.field_2060) / 1e3 - 1;
                if (this.field_701[3] >= 0) {
                    this.field_701 = undefined;
                }
            }
            this.method_1650();
            this.method_1653(true);
        } else if (!this.method_1652()) {
            return;
        }

        if (ReflectionManager.method_716()) {
            if (this.field_1872 || this.field_1871 === LocShape.field_1900) {
                this.method_1655(false);
                return;
            }
            if (!this.field_1690) {
                this.field_1690 = (this.method_1634() as { method_1857: (arg0: Location) => boolean }).method_1857(this);
            }
            if (!this.method_1656()) {
                this.method_1655(false);
                return;
            }
        }
        const var6 = EffectManager.getEffectState();
        const var7 = var6!.method_285(EffectId.field_384);
        if (var7) {
            if (!this.field_1870!.method_2014(this.field_1871)) {
                this.method_1655(false);
                return;
            }
            const var8 = var6!.method_212(EffectId.field_384);
            if (var8.method_427() < var8.field_555) {
                this.method_1655(false);
                return;
            }
        }
        const var9 = var6!.method_285(EffectId.field_127);
        if (var9) {
            if (!this.field_1870!.method_2014(this.field_1871)) {
                this.method_1655(false);
                return;
            }
        }
        const var10 = var6!.method_285(EffectId.field_393);
        if (var10) {
            if (!this.field_1870!.method_2014(this.field_1871)) {
                this.method_1655(false);
                return;
            }
        }
        const var11 = var6!.method_212(EffectId.field_383);
        this.field_2066 = this.lightSources !== undefined && var11.isEnabled() && !var7;
        if (this.field_2066) {
            const var12 = this.lightSources!.getRecents();
            for (let var13 = 0; var13 < var12.length; var13++) {
                (var12[var13] as { method_1052: (arg0: unknown, arg1: boolean) => void }).method_1052(arg4, false);
            }
        }
        this.method_1655(true);
    }

    // 822 obf: bootstrap.bfq._dwz
    method_1968(arg0: number | undefined): boolean {
        if (arg0 === field_5473) {
            return true;
        }
        if (this.field_1870 === null || this.renderModel === null) {
            return false;
        }
        if (!this.field_1870!.method_1969(this.field_1871, this.field_1872) || !this.field_2046!.method_1969(this.field_1871, this.field_1872)) {
            return true;
        }
        let var1: ((arg0: number, arg1: number, arg2: number, arg3: unknown, arg4: unknown, arg5: number) => unknown) | undefined =
            undefined;
        if (arg0 === field_5474) {
            var1 = (
                this.method_1634() as {
                    method_1674: () => {
                        method_1972:
                            ((arg0: number, arg1: number, arg2: number, arg3: unknown, arg4: unknown, arg5: number) => unknown) | undefined;
                    };
                }
            ).method_1674().method_1972;
        } else if (arg0 === field_5475) {
            var1 = (
                this.method_1634() as {
                    method_1674: () => {
                        method_1973:
                            ((arg0: number, arg1: number, arg2: number, arg3: unknown, arg4: unknown, arg5: number) => unknown) | undefined;
                    };
                }
            ).method_1674().method_1973;
        }

        const var2 = this.field_1870!.method_2016(this.field_1871);
        var1!(
            this.method_1658(),
            this.field_1869.x,
            this.field_1869.field_1519,
            this.field_1870!.method_1970(this.angle),
            this.field_1870!.method_1971(this.angle),
            var2 === 0 && this.renderModel !== undefined
                ? (this.renderModel.method_939() as { method_620: () => number[] }).method_620()[1]
                : var2
        );
        return true;
    }

    // 822 obf: bootstrap.bfq._ji
    method_1650(): void | undefined {
        if (this.field_701 !== undefined && this.field_701[3] < 0) {
            this.method_1649(DrawableSortFlags.field_1502);
            return;
        }
        let var1 = 0;
        if (this.field_1683 !== undefined) {
            if (this.field_1683.method_739()) {
                this.method_1649(DrawableSortFlags.field_1502);
                return;
            }
            if (this.field_1683.method_1545() !== null) {
                var1 |= DrawableSortFlags.field_1501;
            }
        }
        if (this.renderModel !== null && this.renderModel !== undefined) {
            if (this.renderModel.method_954()) {
                var1 |= DrawableSortFlags.field_1501;
            }
            if (this.renderModel.method_955()) {
                var1 |= DrawableSortFlags.field_1499;
            }
        }
        if (var1 !== 0) {
            this.method_1649(var1);
        }
    }

    // 822 obf: bootstrap.bfq._jr
    method_1666(): undefined;
    method_1666(this: Location): undefined {
        let var1:
            | {
                  // 822 obf: bootstrap._pzj
                  method_1317: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;

                  // 822 obf: bootstrap.start
                  start: () => void;
              }
            | undefined;

        --this.field_2067;
        this.method_1668();
        if (this.field_1870 === null || this.field_1870 === undefined) {
            return;
        }
        const var2 = this.field_1870.method_2017();
        const var3 = this.field_1870.method_2018();
        if (var2 >= 0 && !this.method_1669(var2)) {
            (var1 as
                | {
                      // 822 obf: bootstrap._pzj
                      method_1317: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;

                      // 822 obf: bootstrap.start
                      start: () => void;
                  }
                | { method_1294: () => number }
                | undefined) = (
                SoundSystem.method_1498 as ((
                    arg0: number,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: Location,
                    arg6: number,
                    arg7: { field_1413: number; maxDistance: number },
                    arg8: unknown,
                    arg9: number
                ) => { method_1294: () => number } | undefined) &
                    typeof SoundSystem.method_1498
            )(
                SoundType.field_1449,
                var2,
                -1,
                this.field_1870.method_2019(),
                SubBussType.field_1447,
                this,
                var3,
                {
                    field_1413: 0,
                    maxDistance: this.field_1870.method_2020() + this.field_1870.method_2021()
                },
                this.getWorldPosition(),
                this.method_1630()
            );
            if (var1 !== undefined) {
                var1.method_1317(
                    this.field_1870.method_2022(),
                    this.field_1870.method_2023(),
                    this.field_1870.method_2024(),
                    this.field_1870.method_2025()
                );
                var1.start();
                this.method_1670(var1, var2);
            }
        }
        const var4 = this.field_1870.method_2026();
        if (this.field_2067 <= 0 && var4 !== undefined && var4.length > 0) {
            let var5 = true;
            for (let var6 = 0; var6 < var4.length; var6++) {
                if (this.method_1669(var4[var6])) {
                    var5 = false;
                    break;
                }
            }
            if (var5) {
                const var7 = var4[Math.floor(Math.random() * var4.length)];
                const var8 = this.field_1870.method_2027();
                if (var7 >= 0) {
                    (var1 as
                        | {
                              // 822 obf: bootstrap._pzj
                              method_1317: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;

                              // 822 obf: bootstrap.start
                              start: () => void;
                          }
                        | { method_1294: () => number }
                        | undefined) = (
                        SoundSystem.method_1498 as ((
                            arg0: number,
                            arg1: number,
                            arg2: number,
                            arg3: number,
                            arg4: number,
                            arg5: Location,
                            arg6: number,
                            arg7: { field_1413: number; maxDistance: number },
                            arg8: unknown,
                            arg9: number
                        ) => { method_1294: () => number } | undefined) &
                            typeof SoundSystem.method_1498
                    )(
                        SoundType.field_1450,
                        var7,
                        0,
                        this.field_1870.method_2019(),
                        SubBussType.field_1446,
                        this,
                        var8,
                        {
                            field_1413: 0,
                            maxDistance: this.field_1870.method_2020() + this.field_1870.method_2021()
                        },
                        this.getWorldPosition(),
                        this.method_1630()
                    );
                    if (var1 !== undefined) {
                        var1.method_1317(
                            this.field_1870.method_2028(),
                            this.field_1870.method_2029(),
                            this.field_1870.method_2030(),
                            this.field_1870.method_2031()
                        );
                        var1.start();
                        this.method_1670(var1, var7);
                        const var9 = this.field_1870.method_2032();
                        const var10 = this.field_1870.method_2033();
                        this.field_2067 = Math.floor(var9 + Math.random() * (var10 - var9));
                    }
                }
            }
        }
    }

    // 822 obf: bootstrap.bfq._jb
    method_1504(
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
    method_1504(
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
        if (this.field_1870 === null || this.field_1870 === undefined) {
            return;
        }
        const var1 = (
            SoundSystem.method_1498 as ((
                arg0: number,
                arg1: number,
                arg2: number,
                arg3: number,
                arg4: number,
                arg5: Location,
                arg6: number,
                arg7: { field_1413: number; maxDistance: unknown },
                arg8: number[],
                arg9: number,
                arg10: number
            ) => { method_1294: () => number } | undefined) &
                typeof SoundSystem.method_1498
        )(
            SoundType.field_1452,
            arg0,
            arg1,
            arg3 != -1 ? (arg2 * arg3) / 100 : arg2,
            SubBussType.field_1443,
            this,
            SoundShape.field_1427,
            {
                field_1413: 0,
                maxDistance: arg4
            },
            (this.method_1355() as { method_1671: () => number[] }).method_1671(),
            this.method_1630(),
            arg8
        );
        if (var1 !== undefined) {
            (var1 as typeof var1 & { start: () => void }).start();
            (this.method_1670 as ((arg0: unknown) => void) & typeof this.method_1670)(var1);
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
