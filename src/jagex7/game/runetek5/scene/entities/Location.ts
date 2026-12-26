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

// Candidate method: _ie = build
// Candidate method: _it = gatherDrawCommands
// Candidate method: _jd = destroy

// 855 obf: bootstrap.cbp.e
const field_5620 = {};
// 855 obf: bootstrap.cbp.d
const field_5621 = 0;
// 855 obf: bootstrap.cbp.b
const field_5622 = 1;
// 855 obf: bootstrap.cbp.g
const field_5623 = 2;
// 855 obf: bootstrap.cbp.c
const field_5624 = CoordFine();
// 855 obf: bootstrap.cbp
export class Location {
    // 855 obf: bootstrap.cbp._zt
    field_2112: number;
    // 855 obf: bootstrap.cbp._fqx
    field_2113: {
        method_1868: () => unknown;
        method_1869: () => unknown;
        method_1347: () => unknown;
        method_1802: (arg0: number) => number;
        method_1803: (arg0: number) => number;
        method_1870: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: number, arg5: number, arg6: boolean) => number;
        method_1871: (arg0: number, arg1: boolean) => unknown;
    } | null;
    // 855 obf: bootstrap.cbp._dsz
    field_2094:
        | {
              method_1872: () => unknown;
              getName: () => unknown;
              method_1066: () => number;
              field_2114: unknown;
              getOffset: () => number[];
              method_1873: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown;
              method_1874: () => unknown;
              method_1875: (
                  arg0: unknown,
                  arg1: number,
                  arg2: number,
                  arg3: number,
                  arg4: boolean,
                  arg5: undefined,
                  arg6: boolean
              ) => unknown;
              method_1807: () => number;
              method_1876: (
                  arg0: {
                      method_1868: () => unknown;
                      method_1869: () => unknown;
                      method_1347: () => unknown;
                      method_1802: (arg0: number) => number;
                      method_1803: (arg0: number) => number;
                      method_1870: (
                          arg0: unknown,
                          arg1: unknown,
                          arg2: number,
                          arg3: number,
                          arg4: number,
                          arg5: number,
                          arg6: boolean
                      ) => number;
                      method_1871: (arg0: number, arg1: boolean) => unknown;
                  } | null,
                  arg1: number,
                  arg2: unknown,
                  arg3: number,
                  arg4: number,
                  arg5: number,
                  arg6: number,
                  arg7: boolean
              ) => boolean;
              method_1877: (
                  arg0: {
                      method_1868: () => unknown;
                      method_1869: () => unknown;
                      method_1347: () => unknown;
                      method_1802: (arg0: number) => number;
                      method_1803: (arg0: number) => number;
                      method_1870: (
                          arg0: unknown,
                          arg1: unknown,
                          arg2: number,
                          arg3: number,
                          arg4: number,
                          arg5: number,
                          arg6: boolean
                      ) => number;
                      method_1871: (arg0: number, arg1: boolean) => unknown;
                  } | null,
                  arg1: unknown,
                  arg2: number,
                  arg3: number,
                  arg4: number,
                  arg5: number,
                  arg6: boolean
              ) => unknown;
              randomanimframe: unknown;
              method_1878: (arg0: number) => unknown;
              method_1347: () => unknown;
              method_1879: () => unknown;
              method_1871: (arg0: number, arg1: boolean) => unknown;
              method_1880: (arg0: number) => number;
              method_1802: (arg0: number) => unknown;
              method_1803: (arg0: number) => unknown;
              method_1881: () => number;
              method_1882: () => number;
              method_1883: () => number;
              method_1884: () => number;
              method_1885: () => number;
              method_1886: () => unknown;
              method_1887: () => unknown;
              method_1888: () => unknown;
              method_1889: () => unknown;
              method_1890: () => number[];
              method_1891: () => number;
              method_1892: () => unknown;
              method_1893: () => unknown;
              method_1894: () => unknown;
              method_1895: () => unknown;
              method_1896: () => number;
              method_1897: () => number;
          }
        | null
        | undefined;
    // 855 obf: bootstrap.cbp._dtc
    field_2115: boolean;
    // 855 obf: bootstrap.cbp._fsk
    field_2101: unknown;
    // 855 obf: bootstrap.cbp._dta
    field_2116: number;
    // 855 obf: bootstrap.cbp._dtb
    angle: number;
    // 855 obf: bootstrap.cbp._fsl
    field_2117: boolean;
    // 855 obf: bootstrap.cbp._fte
    field_2118!: boolean;
    // 855 obf: bootstrap.cbp._fqz
    field_2119: unknown;
    // 855 obf: bootstrap.cbp._dsy
    field_2120: CoordGrid;
    // 855 obf: bootstrap.cbp._fso
    field_2121: number;
    // 855 obf: bootstrap.cbp._fsn
    field_2122: number;
    // 855 obf: bootstrap.cbp._frb
    centreHeight: number;
    // 855 obf: bootstrap.cbp._frc
    field_2123: number;
    // 855 obf: bootstrap.cbp._frd
    field_2124: boolean;
    // 855 obf: bootstrap.cbp._dtg
    hidden: boolean;
    // 855 obf: bootstrap.cbp._dti
    field_2125: boolean;
    // 855 obf: bootstrap.cbp._frf
    field_2126: number | undefined;
    // 855 obf: bootstrap.cbp._frh
    field_2127: undefined;
    // 855 obf: bootstrap.cbp._fri
    field_2128: number;
    // 855 obf: bootstrap.cbp._frk
    field_2129: unknown;
    // 855 obf: bootstrap.cbp._bqs
    field_1026: Float32Array;
    // 855 obf: bootstrap.cbp._bze
    patchData: { waterColour: unknown; patchOrigin: number[]; colourEndDistance: number; colourStartDistance: number } | undefined;
    // 855 obf: bootstrap.cbp._frl
    field_2130: Float32Array | undefined;
    // 855 obf: bootstrap.cbp._frn
    field_2131: Float32Array | undefined;
    // 855 obf: bootstrap.cbp._bzf
    field_2132: number;
    // 855 obf: bootstrap.cbp._bqu
    field_892: Float32Array | undefined;
    // 855 obf: bootstrap.cbp._od
    sourceModel: unknown;
    // 855 obf: bootstrap.cbp._ob
    renderModel: ModelRT7 | null | undefined;
    // 855 obf: bootstrap.cbp._frp
    field_2133: BuildSingleLocationMain | undefined;
    // 855 obf: bootstrap.cbp._fsy
    field_2134: { renderModel: { method_91: () => void; method_90: () => void }; sourceModel: unknown } | undefined;
    // 855 obf: bootstrap.cbp._frr
    field_2135: boolean;
    // 855 obf: bootstrap.cbp._frt
    field_2136: boolean;
    // 855 obf: bootstrap.cbp._fru
    field_2137: number;
    // 855 obf: bootstrap.cbp._frw
    field_2138: AnimatedModel | undefined;
    // 855 obf: bootstrap.cbp._fry
    field_893: unknown;
    // 855 obf: bootstrap.cbp._fsa
    animationSeq: unknown;
    // 855 obf: bootstrap.cbp._fsc
    field_2139: number;
    // 855 obf: bootstrap.cbp._fse
    lightSources: PointLightList | undefined;
    // 855 obf: bootstrap.cbp._fsf
    field_2140: boolean;
    // 855 obf: bootstrap.cbp._fsh
    field_2141: number;
    // 855 obf: bootstrap.cbp._ftf
    field_2142: number | undefined;
    // 855 obf: bootstrap.qa._fue
    method_1336!: typeof Entity.prototype.method_1336;
    // 855 obf: bootstrap.qa._fug
    method_1020!: typeof Entity.prototype.method_1020;
    // 855 obf: bootstrap.qa._fui
    method_1810!: typeof Entity.prototype.method_1810;
    // 855 obf: bootstrap.qa._fuk
    method_89!: typeof Entity.prototype.method_89;
    // 855 obf: bootstrap.qa._ful
    method_1151!: typeof Entity.prototype.method_1151;
    // 855 obf: bootstrap.qa._fum
    method_1811!: typeof Entity.prototype.method_1811;
    // 855 obf: bootstrap.qa._fuo
    method_1812!: typeof Entity.prototype.method_1812;
    // 855 obf: bootstrap.qa._fup
    method_1813!: typeof Entity.prototype.method_1813;
    // 855 obf: bootstrap.qa._fut
    method_1814!: typeof Entity.prototype.method_1814;
    // 855 obf: bootstrap.qa._fuu
    method_1815!: typeof Entity.prototype.method_1815;
    // 855 obf: bootstrap.qa._fuv
    method_1816!: typeof Entity.prototype.method_1816;
    // 855 obf: bootstrap.qa._fuw
    method_1817!: typeof Entity.prototype.method_1817;
    // 855 obf: bootstrap.qa._fuy
    method_1818!: typeof Entity.prototype.method_1818;
    // 855 obf: bootstrap.qa._fva
    method_1819!: typeof Entity.prototype.method_1819;
    // 855 obf: bootstrap.qa._fvb
    method_1820!: typeof Entity.prototype.method_1820;
    // 855 obf: bootstrap.qa._fvc
    method_1821!: typeof Entity.prototype.method_1821;
    // 855 obf: bootstrap.qa._fve
    method_976!: typeof Entity.prototype.method_976;
    // 855 obf: bootstrap.qa._fvf
    method_1822!: typeof Entity.prototype.method_1822;
    // 855 obf: bootstrap.qa._fvg
    method_1809!: typeof Entity.prototype.method_1809;
    // 855 obf: bootstrap.qa._fvh
    method_1823!: typeof Entity.prototype.method_1823;
    // 855 obf: bootstrap.qa._fvj
    method_1824!: typeof Entity.prototype.method_1824;
    // 855 obf: bootstrap.qa._fvl
    method_1825!: typeof Entity.prototype.method_1825;
    // 855 obf: bootstrap.qa._fvm
    method_1826!: typeof Entity.prototype.method_1826;
    // 855 obf: bootstrap.qa._fvn
    method_1827!: typeof Entity.prototype.method_1827;
    // 855 obf: bootstrap.qa._bda
    method_229!: typeof Entity.prototype.method_229;
    // 855 obf: bootstrap.qa.getWorldPosition
    getWorldPosition!: typeof Entity.prototype.getWorldPosition;
    // 855 obf: bootstrap.qa._fvp
    method_1828!: typeof Entity.prototype.method_1828;
    // 855 obf: bootstrap.qa._fvq
    method_1829!: typeof Entity.prototype.method_1829;
    // 855 obf: bootstrap.qa._fvs
    method_1831!: typeof Entity.prototype.method_1831;
    // 855 obf: bootstrap.qa._fvw
    method_1832!: typeof Entity.prototype.method_1832;
    // 855 obf: bootstrap.qa._fvx
    method_1833!: typeof Entity.prototype.method_1833;
    // 855 obf: bootstrap.qa._fvz
    method_1834!: typeof Entity.prototype.method_1834;
    // 855 obf: bootstrap.qa._fwb
    method_1835!: typeof Entity.prototype.method_1835;
    // 855 obf: bootstrap.qa._fwd
    method_1836!: typeof Entity.prototype.method_1836;
    // 855 obf: bootstrap.qa._fwf
    method_1837!: typeof Entity.prototype.method_1837;
    // 855 obf: bootstrap.qa._fwg
    method_1838!: typeof Entity.prototype.method_1838;
    // 855 obf: bootstrap.qa._fwi
    method_1839!: typeof Entity.prototype.method_1839;
    // 855 obf: bootstrap.qa._fwk
    method_1840!: typeof Entity.prototype.method_1840;
    // 855 obf: bootstrap.qa._fwo
    method_1841!: typeof Entity.prototype.method_1841;
    // 855 obf: bootstrap.qa._fwq
    method_1842!: typeof Entity.prototype.method_1842;
    // 855 obf: bootstrap.qa._fwr
    method_1843!: typeof Entity.prototype.method_1843;
    // 855 obf: bootstrap.qa._fwt
    method_1844!: typeof Entity.prototype.method_1844;
    // 855 obf: bootstrap.qa._fwv
    method_1845!: typeof Entity.prototype.method_1845;
    // 855 obf: bootstrap.qa._fwx
    method_1847!: typeof Entity.prototype.method_1847;
    // 855 obf: bootstrap.qa._fwy
    method_1848!: typeof Entity.prototype.method_1848;
    // 855 obf: bootstrap.qa._fxb
    method_1849!: typeof Entity.prototype.method_1849;
    // 855 obf: bootstrap.qa._fxc
    method_1850!: typeof Entity.prototype.method_1850;
    // 855 obf: bootstrap.qa.node
    node!: {
        method_976: () => { getHeight: () => number };
        method_1822: (arg0: Float32Array<ArrayBufferLike>) => void;
        method_343: (arg0: unknown) => void;
        method_1335: () => Float32Array<ArrayBufferLike>;
    } | null;
    // 855 obf: bootstrap.qa.parent
    parent!: { method_1821: unknown } | null;
    // 855 obf: bootstrap.qa._ftj
    field_127!: number;
    // 855 obf: bootstrap.qa._ftk
    field_2097!: number;
    // 855 obf: bootstrap.qa._ftl
    field_2098: { field_2099: unknown; field_2100: unknown }[] | undefined;
    // 855 obf: bootstrap.qa.level
    level!: number;
    // 855 obf: bootstrap.qa._ckf
    world!: {
        method_1328: () => { method_1329: (arg0: number, arg1: number) => boolean };
        method_1330: () => { method_1331: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number };
    } | null;
    // 855 obf: bootstrap.qa._ftn
    field_2102!: number;
    // 855 obf: bootstrap.qa._ftp
    field_2103!: number;
    // 855 obf: bootstrap.qa._ftr
    field_2104!: boolean;
    // 855 obf: bootstrap.qa._fts
    field_2105: unknown;
    // 855 obf: bootstrap.qa._ftu
    field_2106!: boolean;
    // 855 obf: bootstrap.qa._ftw
    field_2107!: number;
    // 855 obf: bootstrap.qa._fvu
    field_2108: unknown;
    // 855 obf: bootstrap.qa._fty
    field_2109!: boolean;
    // 855 obf: bootstrap.qa._fua
    field_2110!: boolean;
    // 855 obf: bootstrap.qa._fuc
    field_2111!: boolean;

    // 855 obf: bootstrap.cbp.<init>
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
        this.field_2112 = -1;
        this.field_2113 = null;
        this.field_2094 = null;

        this.field_2119 = undefined;

        this.centreHeight = -1;
        this.field_2123 = -1;
        this.field_2124 = false;
        this.hidden = false;
        this.field_2125 = false;
        this.field_2126 = undefined;
        this.field_2127 = undefined;
        this.field_2128 = -1;
        this.field_2129 = undefined;
        this.field_1026 = mat3_.create();
        this.patchData = undefined;
        this.field_2130 = undefined;
        this.field_2131 = undefined;
        this.field_2132 = 0;
        this.field_892 = new Float32Array(4);
        this.sourceModel = null;
        this.renderModel = null;
        this.field_2133 = undefined;

        this.field_2135 = false;
        this.field_2136 = false;
        this.field_2137 = -1;
        this.field_2138 = undefined;
        this.field_893 = undefined;
        this.animationSeq = undefined;
        this.field_2139 = 0;
        this.lightSources = undefined;
        this.field_2140 = false;
        this.field_2141 = 0;
        if (arg0 !== undefined && arg1 !== undefined && arg2 !== undefined && arg3 !== undefined && arg5 !== undefined && arg6 !== undefined && arg7 !== undefined && arg8 !== undefined && arg4 !== undefined && arg17 !== undefined && arg9 !== undefined && arg10 !== undefined && arg11 !== undefined && arg12 !== undefined) {
            BrowserRuntime.method_16(this, Entity, arg0, arg1, arg2, EntityType.field_1110, arg3);
            this.field_2112 = this.field_2128 = arg4;
            this.field_2115 = arg8;
            this.field_2101 = arg13;
            this.field_2116 = arg5;
            this.angle = arg6;
            this.field_2117 = arg7;
            if (arg14 !== undefined) {
                this.lightSources = new (PointLightList as (new (arg0: typeof arg14) => PointLightList) & typeof PointLightList)(arg14);
            }
            this.field_2120 = new CoordGrid(arg3, arg9, arg10);
            this.field_2122 = arg11;
            this.field_2121 = arg12;
            if (arg15 !== undefined) {
                this.field_2123 = arg15;
            }
            if (arg5 === LocShape.field_2048 && arg16 !== undefined) {
                this.field_2124 = arg16;
            }
            this.renderModel = arg17;
            this.renderModel!.method_105();
            this.renderModel!.method_90();
            if (this.field_2094 !== null && (this.field_2094 as { method_1872: () => unknown }).method_1872() !== null) {
                this.method_1822(AABB((this.field_2094 as { method_1872: () => Float32Array<ArrayBufferLike> }).method_1872()));
            } else {
                this.method_1822(AABB(this.renderModel!.method_976() as Float32Array<ArrayBufferLike>));
            }
            this.field_2132 = Date.now();
            this.field_892[3] = -1;
            this.field_2126 = field_5621;
        } else if (arg0 !== undefined && arg1 !== undefined && arg2 !== undefined && arg3 !== undefined && arg5 !== undefined && arg6 !== undefined && arg7 !== undefined && arg8 !== undefined && arg4 !== undefined && arg9 !== undefined && arg10 !== undefined && arg11 !== undefined && arg12 !== undefined) {
            BrowserRuntime.method_16(this, Entity, arg0, arg1, arg2, EntityType.field_1110, arg3);
            this.field_2112 = this.field_2128 = arg4;
            this.field_2115 = arg8;
            this.field_2101 = arg13;
            this.field_2116 = arg5;
            this.angle = arg6;
            this.field_2117 = arg7;
            if (arg14 !== undefined) {
                this.lightSources = new (PointLightList as (new (arg0: typeof arg14) => PointLightList) & typeof PointLightList)(arg14);
            }
            this.field_2120 = new CoordGrid(arg3, arg9, arg10);
            this.field_2122 = arg11;
            this.field_2121 = arg12;
            if (arg18 !== undefined) {
                this.field_2129 = arg18;
            }
            if (arg19 !== undefined) {
                this.field_2119 = arg19;
            }
            if (arg15 !== undefined) {
                this.field_2123 = arg15;
            }
            if (arg5 === LocShape.field_2048 && arg16 !== undefined) {
                this.field_2124 = arg16;
            }
            this.field_2126 = field_5622;
        } else {
            throw new Error('978 ');
        }
    }

    // 855 obf: bootstrap.cbp._bfd
    getID(): number {
        return this.field_2112;
    }

    // 855 obf: bootstrap.cbp._dtk
    method_1352(): unknown {
        return this.field_2094;
    }

    // 855 obf: bootstrap.cbp._dtl
    method_1353(): unknown {
        return this.field_2113;
    }

    // 855 obf: bootstrap.cbp._fsp
    method_1852(): number {
        return this.angle;
    }

    // 855 obf: bootstrap.cbp.getName
    getName(): unknown {
        return this.field_2094!.getName();
    }

    // 855 obf: bootstrap.cbp._fsq
    method_1853(): number {
        return this.field_2116;
    }

    // 855 obf: bootstrap.cbp._dtm
    method_1354(): CoordGrid {
        return this.field_2120;
    }

    // 855 obf: bootstrap.cbp._dts
    method_1854(): boolean {
        return true;
    }

    // 855 obf: bootstrap.cbp._bzc
    method_1855(): boolean {
        return this.hidden;
    }

    // 855 obf: bootstrap.cbp._dtt
    method_1856(): boolean {
        return this.field_2125;
    }

    // 855 obf: bootstrap.cbp._fss
    method_1857(arg0: number): void {
        this.field_2137 = arg0;
    }

    // 855 obf: bootstrap.cbp._fst
    method_1858(): number {
        return this.field_2137;
    }

    // 855 obf: bootstrap.cbp._fsv
    method_1859(): boolean {
        if (this.renderModel === null || this.field_2129 !== undefined) {
            return true;
        }
        return false;
    }

    // 855 obf: bootstrap.cbp.hide
    hide(): void {
        this.hidden = true;
        if (this.field_2142 !== field_5621) {
            this.method_1867(field_5623);
        }
    }

    // 855 obf: bootstrap.cbp._dtn
    method_1860(): void {
        this.hidden = false;
        if (this.field_2142 !== field_5621) {
            this.method_1867(field_5622);
        }
    }

    // 855 obf: bootstrap.cbp._dto
    method_1861(): void {
        this.field_2125 = true;
        if (this.field_2142 !== field_5621) {
            this.method_1867(field_5623);
        }
    }

    // 855 obf: bootstrap.cbp._dtq
    method_1862(): void {
        this.field_2125 = false;
        if (this.field_2142 !== field_5621) {
            this.method_1867(field_5622);
        }
    }

    // 855 obf: bootstrap.cbp._fsx
    method_1863(): void {
        this.field_2133 = undefined;
        this.field_2134!.renderModel.method_91();
        this.field_2134 = undefined;
    }

    // 855 obf: bootstrap.cbp._fta
    method_1762(arg0: unknown, arg1: number): void {
        this.animationSeq = arg0;
        this.field_2139 = arg1;
        this.method_1821(1);
    }

    // 855 obf: bootstrap.cbp._ftc
    method_1864(): boolean {
        if (this.field_2094!.method_1066() !== -1 && (!this.field_2094!.field_2114 || (this.world as ({ method_1328: () => { method_1329: (arg0: number, arg1: number) => boolean }; method_1330: () => { method_1331: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number; }; } | null) & { method_1315: () => { field_1902: { getValue: () => number } } }).method_1315().field_1902.getValue() === AnimationDetailOption.HIGH)) {
            return true;
        }
        if (this.animationSeq !== undefined) {
            return true;
        }
        if (this.renderModel!.method_979() !== undefined) {
            return true;
        }
        if (this.field_2138 !== undefined && this.field_2138.method_1549()) {
            return true;
        }
        return false;
    }

    // 855 obf: bootstrap.cbp._ie
    method_1712(
        arg0: typeof RT7Core | undefined,
        arg1: unknown,
        arg2: typeof ConfigProvider,
        arg3: {
            // 855 obf: bootstrap._hce
            method_1851: (arg0: BuildSingleLocationMain | undefined) => boolean;
        },
        arg4: unknown,
        arg5: unknown
    ): undefined;
    method_1712(
        this: Location,
        arg0: typeof RT7Core | undefined,
        arg1: unknown,
        arg2: typeof ConfigProvider,
        arg3: {
            // 855 obf: bootstrap._hce
            method_1851: (arg0: BuildSingleLocationMain | undefined) => boolean;
        },
        arg4: unknown,
        arg5: unknown
    ): undefined {
        if (this.field_2113 === null) {
            this.field_2113 = arg2.method_1317(Js5ConfigGroup_.field_335.field_330, this.field_2112) as {
                method_1868: () => unknown;
                method_1869: () => unknown;
                method_1347: () => unknown;
                method_1802: (arg0: number) => number;
                method_1803: (arg0: number) => number;
                method_1870: (
                    arg0: unknown,
                    arg1: unknown,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: number,
                    arg6: boolean
                ) => number;
                method_1871: (arg0: number, arg1: boolean) => unknown;
            } | null;
            if (this.field_2113 === null) {
                return;
            }
            if (this.field_2113.method_1868()) {
                this.field_2094 = this.field_2113.method_1869() as typeof this.field_2094;
                if (this.field_2094 === null) {
                    this.field_2113 = null;
                    return;
                }
            } else {
                (this.field_2094 as
                    | typeof this.field_2094
                    | {
                          method_1868: () => unknown;
                          method_1869: () => unknown;
                          method_1347: () => unknown;
                          method_1802: (arg0: number) => number;
                          method_1803: (arg0: number) => number;
                          method_1870: (
                              arg0: unknown,
                              arg1: unknown,
                              arg2: number,
                              arg3: number,
                              arg4: number,
                              arg5: number,
                              arg6: boolean
                          ) => number;
                          method_1871: (arg0: number, arg1: boolean) => unknown;
                      }) = this.field_2113;
            }
            if (this.field_2113.method_1347() || this.field_2113.method_1868()) {
                this.method_1825(new Capsule({ empty: true }));
            }
            if (!this.field_2113.method_1347()) {
                this.method_1823(true);
            }
        }
        if (this.field_2094 === undefined) {
            this.method_1817(this.method_1818());
            return;
        }
        const var1 = this.field_2120.x * MapConstants.field_1418;
        const var2 = this.field_2120.field_1636 * MapConstants.field_1418;
        const var3 = this.field_2113.method_1802(this.angle) * MapConstants.field_1418;
        const var4 = this.field_2113.method_1803(this.angle) * MapConstants.field_1418;
        if (this.centreHeight === -1) {
            this.centreHeight = this.field_2113.method_1870(
                this.field_2113,
                (this.method_1814() as { method_1330: () => unknown }).method_1330(),
                this.method_1838(var1, var2),
                this.field_2120.x,
                this.field_2120.field_1636,
                this.angle,
                !this.field_2115
            );
            if (this.centreHeight !== -1) {
                const var5 = this.method_1336();
                const var6 = this.field_2094!.getOffset();
                (
                    LocShape.method_1779 as ((
                        arg0: number,
                        arg1: number,
                        arg2: number,
                        arg3: boolean,
                        arg4: typeof field_5620
                    ) => ReturnType<typeof LocShape.method_1779>) &
                        typeof LocShape.method_1779
                )(this.field_2116, this.angle, this.field_2123, this.field_2124, field_5620);
                const var7 =
                    this.field_2122 * MapConstants.field_1418 +
                    var3 / 2 +
                    (var6 === null ? 0 : var6[0]) +
                    (field_5620 as typeof field_5620 & { field_2037: number }).field_2037;
                const var8 =
                    this.field_2121 * MapConstants.field_1418 +
                    var4 / 2 +
                    (var6 === null ? 0 : var6[2]) +
                    (field_5620 as typeof field_5620 & { field_2038: number }).field_2038;
                (var5 as { method_1898: (arg0: unknown) => void }).method_1898(
                    (field_5620 as typeof field_5620 & { field_2036: unknown }).field_2036
                );
                (var5 as { method_1899: (arg0: number, arg1: number, arg2: number) => void }).method_1899(
                    var7,
                    this.centreHeight + (var6 === null ? 0 : var6[1]),
                    var8
                );
            }
        }
        if (this.centreHeight === -1) {
            return;
        }
        if (this.field_2101 === undefined) {
            this.field_2101 = this.field_2094!.method_1873(
                (this.method_1814() as { method_1328: () => unknown }).method_1328(),
                this.method_1151(),
                this.field_2120.x,
                this.field_2120.field_1636,
                this.angle
            );
        }
        if (this.lightSources === undefined) {
            const var9 = this.method_1814();
            field_5624.level = this.level;
            const var10 = var1 + var3 / 2;
            const var11 = var2 + var4 / 2;
            field_5624.field_1638[0] = var10;
            field_5624.field_1638[1] = this.centreHeight;
            field_5624.field_1638[2] = var11;
            const var12 = new Array<unknown>(PointLightConstants.field_658);
            const var13 = (this.method_1814() as { method_1900: (arg0: CoordFine, arg1: unknown[], arg2: boolean) => number }).method_1900(
                field_5624,
                var12,
                false
            );
            if (var13 === -1) {
                return;
            }
            var12.length = var13;
            this.lightSources = new PointLightList(var12);
        }
        if (this.renderModel === null || this.field_2135) {
            if (this.field_2094!.method_1874() !== null) {
                if (this.field_2133 === undefined) {
                    this.field_2134 = (
                        this.field_2094!.method_1875 as (
                            arg0: typeof arg4,
                            arg1: number,
                            arg2: number,
                            arg3: number,
                            arg4_2: boolean,
                            arg5: unknown,
                            arg6: boolean
                        ) => { renderModel: { method_91: () => void; method_90: () => void }; sourceModel: unknown } | undefined
                    )(arg4, AssetPriority.field_2001, this.field_2116, this.angle, this.field_2117, this.field_2119, true) as
                        { renderModel: { method_91: () => void; method_90: () => void }; sourceModel: unknown } | undefined;
                    if (this.field_2134 === null) {
                        return;
                    }
                    if (this.field_2134 !== undefined) {
                        this.field_2134.renderModel.method_90();
                        this.sourceModel = this.field_2134.sourceModel;
                        const var14 = this.field_2094!.method_1807();
                        if (var14 === HillChange.field_844 || var14 === HillChange.field_845 || var14 === HillChange.field_846) {
                            this.field_2118 = this.field_2094!.method_1876(
                                this.field_2113,
                                this.centreHeight,
                                (this.method_1814() as { method_1330: () => unknown }).method_1330(),
                                this.method_1838(var1, var2),
                                this.field_2120.x,
                                this.field_2120.field_1636,
                                this.angle,
                                !this.field_2115
                            );
                        } else {
                            this.field_2118 = false;
                        }
                        let var15: unknown = null;
                        if (this.field_2118 === false && var14 !== HillChange.field_843) {
                            var15 = this.field_2094!.method_1877(
                                this.field_2113,
                                (this.method_1814() as { method_1330: () => unknown }).method_1330(),
                                this.method_1838(var1, var2),
                                this.field_2120.x,
                                this.field_2120.field_1636,
                                this.angle,
                                !this.field_2115
                            );
                            if (var15 === undefined) {
                                var15 = null;
                            }
                        }
                        this.field_2133 = new (
                            BuildSingleLocationMain as (new (
                                arg0: number,
                                arg1: unknown,
                                arg2: unknown,
                                arg3: { method_91: () => void; method_90: () => void },
                                arg4: number,
                                arg5: number,
                                arg6: typeof var15
                            ) => BuildSingleLocationMain) &
                                typeof BuildSingleLocationMain
                        )(
                            AssetPriority.field_2001,
                            this.field_2094,
                            this.field_2113,
                            this.field_2134.renderModel,
                            this.angle,
                            this.centreHeight,
                            var15
                        );
                        if (!arg3.method_1851(this.field_2133)) {
                            this.method_1863();
                            return;
                        }
                    } else {
                        this.renderModel = undefined;
                    }
                }
                if (this.field_2133 !== undefined) {
                    const var16 = this.field_2133.method_1507();
                    if (!(var16 as { field_2071: unknown }).field_2071) {
                        return;
                    } else if (!(var16 as { field_2075: unknown }).field_2075) {
                        this.method_1863();
                        return;
                    }

                    const var17 = this.field_2133.method_1806();
                    if ((var17 as { hillTransform: unknown }).hillTransform !== undefined) {
                        this.field_2130 = new (Float32Array as (new (arg0: unknown) => Float32Array<ArrayBuffer>) & typeof Float32Array)(
                            (var17 as { hillTransform: unknown }).hillTransform
                        );
                    }
                    if (this.field_2135 && this.renderModel !== null) {
                        this.method_93();
                    }
                    this.field_2135 = false;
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
                    this.renderModel.method_90();
                    this.renderModel.method_105();
                    if (this.field_2094!.method_1872() !== null) {
                        this.method_1822(AABB(this.field_2094!.method_1872() as Float32Array<ArrayBufferLike>));
                    } else {
                        this.method_1822(AABB(this.renderModel.method_976() as Float32Array<ArrayBufferLike>));
                    }
                    this.method_1863();
                }
            } else {
                this.renderModel = undefined;
            }
        }
        let var18 = true;
        if (this.renderModel !== undefined) {
            if (this.patchData === undefined && (this.method_1336() as { method_1901: () => unknown }).method_1901()) {
                this.patchData = (
                    this.method_1020() as {
                        method_1902: (
                            arg0: unknown
                        ) =>
                            | { waterColour: unknown; patchOrigin: number[]; colourEndDistance: number; colourStartDistance: number }
                            | undefined;
                    }
                ).method_1902((this.method_1336() as { method_1335: () => unknown }).method_1335());
            }
            if (this.method_1864()) {
                if (this.field_2138 === undefined) {
                    if (this.sourceModel === null) {
                        const var19 = (
                            this.field_2094!.method_1875 as (
                                arg0: typeof arg4,
                                arg1: number,
                                arg2: number,
                                arg3: number,
                                arg4_2: boolean,
                                arg5: unknown,
                                arg6: boolean
                            ) => unknown
                        )(arg4, AssetPriority.field_636, this.field_2116, this.angle, this.field_2117, this.field_2119, true);
                        if (var19 !== null) {
                            this.sourceModel = (var19 as typeof var19 & { sourceModel: unknown }).sourceModel;
                        } else {
                            var18 = false;
                        }
                    }
                    if (this.sourceModel !== null) {
                        this.field_2138 = new AnimatedModel(
                            arg2,
                            arg3,
                            false,
                            AnimationConstants.field_677,
                            this.method_1688,
                            this,
                            this.field_2094!.randomanimframe as boolean | undefined
                        );
                        if (!this.field_2094!.field_2114 || (this.world as ({ method_1328: () => { method_1329: (arg0: number, arg1: number) => boolean }; method_1330: () => { method_1331: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number; }; } | null) & { method_1315: () => { field_1902: { getValue: () => number } } }).method_1315().field_1902.getValue() === AnimationDetailOption.HIGH) {
                            this.field_2138.method_1763(this.field_2094!.method_1066());
                        }
                    }
                }
                if (this.field_2138 !== undefined) {
                    if (this.animationSeq !== undefined) {
                        (this.field_2138.method_1762 as ((arg0: {} | null, arg1: number) => boolean) & typeof this.field_2138.method_1762)(
                            this.animationSeq,
                            this.field_2139
                        );
                        this.animationSeq = undefined;
                    }
                    (
                        this.field_2138.method_1712 as ((
                            arg0_2: typeof arg5,
                            arg1: typeof arg0,
                            arg2: ModelRT7 | null,
                            arg3: unknown,
                            arg4: number
                        ) => boolean) &
                            typeof this.field_2138.method_1712
                    )(arg5, arg0, this.renderModel, this.sourceModel, 0);
                    var18 = !this.field_2138.method_1755() && !this.field_2138.method_1751();
                }
            } else {
                this.field_2138 = undefined;
            }
        }
        if (this.field_2129 !== undefined) {
            (this.method_1020() as { method_1903: (arg0: {} | null, arg1: Location) => void }).method_1903(this.field_2129, this);
            this.field_2129 = undefined;
        }
        if (this.hidden === true || this.method_1867(this.field_2126)) {
            this.field_2142 = this.field_2126;
            this.field_2126 = field_5621;
        } else {
            var18 = false;
        }
        if (var18) {
            this.method_1817(this.method_1818());
        }
    }

    // 855 obf: bootstrap.cbp._jd
    method_93(): void {
        this.method_1867(field_5623);
        if (this.renderModel !== null && this.renderModel !== undefined) {
            this.renderModel.method_91();
            this.renderModel = null;
        }
        this.sourceModel = null;
        if (this.field_2138 !== undefined) {
            this.field_2138.method_93();
            this.field_2138 = undefined;
        }
        this.field_893 = undefined;
        this.method_1847();
    }

    // 855 obf: bootstrap.cbp._it
    method_561(arg0: DrawableQueueManager, arg1: unknown, arg2: unknown, arg3: unknown, arg4?: number): void {
        const var1 = EffectManager.method_753();
        const var2 = var1!.method_379(EffectId.field_742);
        const var3 = var1!.method_557(EffectId.field_741);
        if (this.field_2140) {
            (var3 as { method_600: (arg0: PointLightList | undefined) => void }).method_600(this.lightSources);
        }
        if (this.patchData !== undefined) {
            var1!.method_616(EffectId.field_746);
            const var4 = var1!.method_557(EffectId.field_746);
            (var4 as { method_574: (arg0: unknown) => void }).method_574(this.patchData.waterColour);
            var4.method_575(
                this.patchData.patchOrigin[1] - this.patchData.colourEndDistance,
                this.patchData.patchOrigin[1] - this.patchData.colourStartDistance
            );
        }
        const var5 = this.field_2094!.method_1878(this.field_2116);
        arg0.setDrawGathering(RenderPassType.field_628, var5);
        arg0.setDrawGathering(RenderPassType.field_724, var5);
        const var6 = (this.method_1814() as { method_1904: () => number }).method_1904();
        const var7 = (!this.field_2094!.method_1347() && this.method_1151() >= var6) || this.method_1151() > var6;
        (
            this.renderModel!.method_561 as ((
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
                typeof ModelRT7.prototype.method_561
        )(arg0, arg3, arg1, this.field_2131 ?? arg2, this.field_1026, this.field_893, false, arg4, this.field_892, var7);
        if (this.patchData !== undefined) {
            var1!.method_617(EffectId.field_746);
        }
        if (this.field_2138 !== undefined && !var2 && !var1!.method_379(EffectId.field_628) && (arg4 === undefined || arg4 === AlphaMode.field_47)) {
            (this.field_2138.method_1773 as ((arg0_2: typeof arg0, arg1_2: typeof arg1) => void) & typeof this.field_2138.method_1773)(
                arg0,
                arg1
            );
        }
        arg0.decreaseDrawCount(RenderPassType.field_724);
        arg0.decreaseDrawCount(RenderPassType.field_628);
        if (this.field_2140) {
            var3.method_601();
        }
    }

    // 855 obf: bootstrap.cbp._bzi
    method_1865(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): undefined {
        if (this.renderModel === undefined) {
            return;
        }
        if (this.field_2115 || this.hidden) {
            return;
        }
        if (this.field_2094 === undefined) {
            return;
        }
        if (this.renderModel === null || this.field_2094 === null) {
            return;
        }
        if (this.field_2094.method_1879()) {
            return;
        }
        const var1 = false;
        const var2 = true;
        const var3 = false;
        (
            this.renderModel.method_485 as ((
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
                typeof this.renderModel.method_485
        )(0, arg0, this.field_2131 ?? arg1, this.field_1026, this.field_893, var2, arg3, undefined, var3);
    }

    // 855 obf: bootstrap.cbp._iu
    mainDraw(arg0: unknown, arg1: unknown, arg2: unknown, arg3?: number): void {
        const var1 = EffectManager.method_753();
        const var2 = var1!.method_379(EffectId.field_742);
        const var3 = var1!.method_557(EffectId.field_741);
        if (this.field_2140) {
            (var3 as { method_600: (arg0: PointLightList | undefined) => void }).method_600(this.lightSources);
        }
        if (this.patchData !== undefined) {
            var1!.method_616(EffectId.field_746);
            const var4 = var1!.method_557(EffectId.field_746);
            (var4 as { method_574: (arg0: unknown) => void }).method_574(this.patchData.waterColour);
            var4.method_575(
                this.patchData.patchOrigin[1] - this.patchData.colourEndDistance,
                this.patchData.patchOrigin[1] - this.patchData.colourStartDistance
            );
        }
        const var5 = (this.method_1814() as { method_1904: () => number }).method_1904();
        const var6 = (!this.field_2094!.method_1347() && this.method_1151() >= var5) || this.method_1151() > var5;
        (
            this.renderModel!.method_485 as ((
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
                typeof ModelRT7.prototype.method_485
        )(arg2, arg0, this.field_2131 ?? arg1, this.field_1026, this.field_893, false, arg3, this.field_892, var6);
        if (this.patchData !== undefined) {
            var1!.method_617(EffectId.field_746);
        }
        if (this.field_2138 !== undefined && !var2 && !var1!.method_379(EffectId.field_628) && (arg3 === undefined || arg3 === AlphaMode.field_47)) {
            this.field_2138.method_1774(arg0);
        }
        if (this.field_2140) {
            var3.method_601();
        }
    }

    // 855 obf: bootstrap.cbp._fth
    method_1866(arg0: unknown, arg1: Float32Array, arg2: unknown, arg3: unknown, arg4: unknown): void {
        if (this.field_2130 !== undefined) {
            if (this.field_2131 === undefined) {
                this.field_2131 = mat4.create();
            }
            mat4.method_326(arg1, this.field_2130, this.field_2131);
        } else {
            this.field_2131 = undefined;
        }
        const var1 = this.field_2131 ?? arg1;
        mat4.method_338(var1, this.field_1026);
        if (this.field_2138 !== undefined) {
            this.field_893 = this.field_2138.method_1769(arg4, 0);
        } else {
            this.field_893 = undefined;
        }
    }

    // 855 obf: bootstrap.cbp._ja
    method_1736(arg0: unknown, arg1: Float32Array, arg2: unknown, arg3: unknown, arg4: unknown): void | undefined;
    method_1736(this: Location, arg0: unknown, arg1: Float32Array, arg2: unknown, arg3: unknown, arg4: unknown): void | undefined {
        if (this.method_1831(arg0)) {
            if (this.field_2113 === null || this.hidden) {
                this.method_1833(false);
                return;
            }
            const var1 = this.field_2113.method_1869();
            if (this.field_2113.method_1868()) {
                if (var1 === undefined) {
                    this.method_93();
                    this.field_2094 = var1;
                    this.field_2128 = -1;
                } else if (var1 !== null && ((this.renderModel === null && (var1 as typeof var1 & { method_1874: () => unknown }).method_1874() !== null) || this.field_2128 !== (var1 as typeof var1 & { method_358: () => number }).method_358())) {
                    this.field_2135 = true;
                    this.field_2094 = var1 as typeof this.field_2094;
                    this.field_2128 = (var1 as typeof var1 & { method_358: () => number }).method_358();
                    this.method_1821(1);
                }
            }
            if (this.field_2094 === null || this.field_2094 === undefined || this.renderModel === null || this.renderModel === undefined) {
                this.method_1833(false);
                return;
            }
            if (this.field_2138 === undefined && this.renderModel.method_986() === 0) {
                this.method_1833(false);
                return;
            }
            if (this.field_2094.method_1879()) {
                this.method_1833(false);
                return;
            }
            if (this.field_2130 !== undefined) {
                if (this.field_2131 === undefined) {
                    this.field_2131 = mat4.create();
                }
                mat4.method_326(arg1, this.field_2130, this.field_2131);
            } else {
                this.field_2131 = undefined;
            }
            const var2 = this.field_2131 ?? arg1;
            mat4.method_338(var2, this.field_1026);
            if (this.field_2138 !== undefined) {
                this.field_893 = this.field_2138.method_1769(arg4, 0);
                this.field_2138.method_1772(var2);
            } else {
                this.field_893 = undefined;
            }
            const var3 = this.method_1824();
            if (var3 !== undefined && var1 !== null && (var1 as typeof var1 & { method_1347: () => unknown }).method_1347()) {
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
                    (this.method_1814() as { method_1906: (arg0: Location) => void }).method_1906(this);
                }
            }
            if (this.field_892 !== undefined && this.field_892[3] < 0) {
                this.field_892[3] = (Date.now() - this.field_2132) / 1e3 - 1;
                if (this.field_892[3] >= 0) {
                    this.field_892 = undefined;
                }
            }
            this.method_1830();
            this.method_1833(true);
        } else if (!this.method_1832()) {
            return;
        }

        if (ReflectionManager.method_910()) {
            if (this.field_2115 || this.field_2116 === LocShape.field_2061) {
                this.method_1835(false);
                return;
            }
            if (!this.field_2136) {
                this.field_2136 = (this.method_1814() as { method_1907: (arg0: Location) => boolean }).method_1907(this);
            }
            if (!this.method_1836()) {
                this.method_1835(false);
                return;
            }
        }
        const var6 = EffectManager.method_753();
        const var7 = var6!.method_379(EffectId.field_742);
        if (var7) {
            if (!this.field_2094!.method_1878(this.field_2116)) {
                this.method_1835(false);
                return;
            }
            const var8 = var6!.method_557(EffectId.field_742);
            if (var8.method_526() < var8.field_826) {
                this.method_1835(false);
                return;
            }
        }
        const var9 = var6!.method_379(EffectId.field_628);
        if (var9) {
            if (!this.field_2094!.method_1878(this.field_2116)) {
                this.method_1835(false);
                return;
            }
        }
        const var10 = var6!.method_379(EffectId.field_724);
        if (var10) {
            if (!this.field_2094!.method_1878(this.field_2116)) {
                this.method_1835(false);
                return;
            }
        }
        const var11 = var6!.method_557(EffectId.field_741);
        this.field_2140 = this.lightSources !== undefined && var11.isEnabled() && !var7;
        if (this.field_2140) {
            const var12 = this.lightSources!.getRecents();
            for (let var13 = 0; var13 < var12.length; var13++) {
                (var12[var13] as { method_356: (arg0: unknown, arg1: boolean) => void }).method_356(arg4, false);
            }
        }
        this.method_1835(true);
    }

    // 855 obf: bootstrap.cbp._dtu
    method_1867(arg0: number | undefined): boolean {
        if (arg0 === field_5621) {
            return true;
        }
        if (this.field_2094 === null || this.renderModel === null) {
            return false;
        }
        if (!this.field_2094!.method_1871(this.field_2116, this.field_2115) || !this.field_2113!.method_1871(this.field_2116, this.field_2115)) {
            return true;
        }
        let var1: ((arg0: number, arg1: number, arg2: number, arg3: unknown, arg4: unknown, arg5: number) => unknown) | undefined =
            undefined;
        if (arg0 === field_5622) {
            var1 = (
                this.method_1814() as {
                    method_1330: () => {
                        method_1908:
                            ((arg0: number, arg1: number, arg2: number, arg3: unknown, arg4: unknown, arg5: number) => unknown) | undefined;
                    };
                }
            ).method_1330().method_1908;
        } else if (arg0 === field_5623) {
            var1 = (
                this.method_1814() as {
                    method_1330: () => {
                        method_1909:
                            ((arg0: number, arg1: number, arg2: number, arg3: unknown, arg4: unknown, arg5: number) => unknown) | undefined;
                    };
                }
            ).method_1330().method_1909;
        }

        const var2 = this.field_2094!.method_1880(this.field_2116);
        var1!(
            this.method_1838(),
            this.field_2120.x,
            this.field_2120.field_1636,
            this.field_2094!.method_1802(this.angle),
            this.field_2094!.method_1803(this.angle),
            var2 === 0 && this.renderModel !== undefined
                ? (this.renderModel.method_976() as { method_924: () => number[] }).method_924()[1]
                : var2
        );
        return true;
    }

    // 855 obf: bootstrap.cbp._jc
    method_1830(): void | undefined {
        if (this.field_892 !== undefined && this.field_892[3] < 0) {
            this.method_1829(DrawableSortFlags.field_1999);
            return;
        }
        let var1 = 0;
        if (this.field_2138 !== undefined) {
            if (this.field_2138.method_948()) {
                this.method_1829(DrawableSortFlags.field_1999);
                return;
            }
            if (this.field_2138.method_1757() !== null) {
                var1 |= DrawableSortFlags.field_1998;
            }
        }
        if (this.renderModel !== null && this.renderModel !== undefined) {
            if (this.renderModel.method_991()) {
                var1 |= DrawableSortFlags.field_1998;
            }
            if (this.renderModel.method_992()) {
                var1 |= DrawableSortFlags.field_1996;
            }
        }
        if (var1 !== 0) {
            this.method_1829(var1);
        }
    }

    // 855 obf: bootstrap.cbp._jl
    method_1846(): undefined;
    method_1846(this: Location): undefined {
        let var1:
            | {
                  // 855 obf: bootstrap._qiw
                  method_1428: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;

                  // 855 obf: bootstrap.start
                  start: () => void;
              }
            | undefined;

        --this.field_2141;
        this.method_1848();
        if (this.field_2094 === null || this.field_2094 === undefined) {
            return;
        }
        const var2 = this.field_2094.method_1881();
        const var3 = this.field_2094.method_1882();
        if (var2 >= 0 && !this.method_1849(var2)) {
            (var1 as
                | {
                      // 855 obf: bootstrap._qiw
                      method_1428: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;

                      // 855 obf: bootstrap.start
                      start: () => void;
                  }
                | { method_1471: () => number }
                | undefined) = (
                SoundSystem.method_1684 as ((
                    arg0: number,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: Location,
                    arg6: number,
                    arg7: { field_1941: number; maxDistance: number },
                    arg8: unknown,
                    arg9: number
                ) => { method_1471: () => number } | undefined) &
                    typeof SoundSystem.method_1684
            )(
                SoundType.field_1677,
                var2,
                -1,
                this.field_2094.method_1883(),
                SubBussType.field_1720,
                this,
                var3,
                {
                    field_1941: 0,
                    maxDistance: this.field_2094.method_1884() + this.field_2094.method_1885()
                },
                this.getWorldPosition(),
                this.method_1151()
            );
            if (var1 !== undefined) {
                var1.method_1428(
                    this.field_2094.method_1886(),
                    this.field_2094.method_1887(),
                    this.field_2094.method_1888(),
                    this.field_2094.method_1889()
                );
                var1.start();
                this.method_1850(var1, var2);
            }
        }
        const var4 = this.field_2094.method_1890();
        if (this.field_2141 <= 0 && var4 !== undefined && var4.length > 0) {
            let var5 = true;
            for (let var6 = 0; var6 < var4.length; var6++) {
                if (this.method_1849(var4[var6])) {
                    var5 = false;
                    break;
                }
            }
            if (var5) {
                const var7 = var4[Math.floor(Math.random() * var4.length)];
                const var8 = this.field_2094.method_1891();
                if (var7 >= 0) {
                    (var1 as
                        | {
                              // 855 obf: bootstrap._qiw
                              method_1428: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;

                              // 855 obf: bootstrap.start
                              start: () => void;
                          }
                        | { method_1471: () => number }
                        | undefined) = (
                        SoundSystem.method_1684 as ((
                            arg0: number,
                            arg1: number,
                            arg2: number,
                            arg3: number,
                            arg4: number,
                            arg5: Location,
                            arg6: number,
                            arg7: { field_1941: number; maxDistance: number },
                            arg8: unknown,
                            arg9: number
                        ) => { method_1471: () => number } | undefined) &
                            typeof SoundSystem.method_1684
                    )(
                        SoundType.field_1678,
                        var7,
                        0,
                        this.field_2094.method_1883(),
                        SubBussType.field_1719,
                        this,
                        var8,
                        {
                            field_1941: 0,
                            maxDistance: this.field_2094.method_1884() + this.field_2094.method_1885()
                        },
                        this.getWorldPosition(),
                        this.method_1151()
                    );
                    if (var1 !== undefined) {
                        var1.method_1428(
                            this.field_2094.method_1892(),
                            this.field_2094.method_1893(),
                            this.field_2094.method_1894(),
                            this.field_2094.method_1895()
                        );
                        var1.start();
                        this.method_1850(var1, var7);
                        const var9 = this.field_2094.method_1896();
                        const var10 = this.field_2094.method_1897();
                        this.field_2141 = Math.floor(var9 + Math.random() * (var10 - var9));
                    }
                }
            }
        }
    }

    // 855 obf: bootstrap.cbp._is
    method_1688(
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
    method_1688(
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
        if (this.field_2094 === null || this.field_2094 === undefined) {
            return;
        }
        const var1 = (
            SoundSystem.method_1684 as ((
                arg0: number,
                arg1: number,
                arg2: number,
                arg3: number,
                arg4: number,
                arg5: Location,
                arg6: number,
                arg7: { field_1941: number; maxDistance: unknown },
                arg8: number[],
                arg9: number,
                arg10: number
            ) => { method_1471: () => number } | undefined) &
                typeof SoundSystem.method_1684
        )(
            SoundType.field_1680,
            arg0,
            arg1,
            arg3 != -1 ? (arg2 * arg3) / 100 : arg2,
            SubBussType.field_1716,
            this,
            SoundShape.field_1696,
            {
                field_1941: 0,
                maxDistance: arg4
            },
            (this.method_1336() as { method_1335: () => number[] }).method_1335(),
            this.method_1151(),
            arg8
        );
        if (var1 !== undefined) {
            (var1 as typeof var1 & { start: () => void }).start();
            (this.method_1850 as ((arg0: unknown) => void) & typeof this.method_1850)(var1);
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
