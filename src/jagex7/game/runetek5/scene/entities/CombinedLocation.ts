import { BrowserRuntime } from '../../../../core/platform/BrowserRuntime';
import type { CoordFine } from '../../../shared/movement/CoordFine';

import type { DrawableQueueManager } from '../../../../graphics/runetek7/renderer/DrawableQueueManager';
import { MapConstants } from '../../../../constants/MapConstants';
import { mat3_ } from '../../../../glMatrix/mat3';
import { mat4 } from '../../../../glMatrix/mat4';
import { quat4 } from '../../../../glMatrix/quat4';
import { vec3 } from '../../../../glMatrix/vec3';
import { AlphaMode } from '../../../../graphics/runetek7/constants/AlphaMode';
import { RenderPassType } from '../../../../graphics/runetek7/constants/RenderPassType';
import { EffectId } from '../../../../graphics/runetek7/effects/EffectId';
import { EffectManager } from '../../../../graphics/runetek7/effects/EffectManager';
import { PointLightList } from '../../../../graphics/runetek7/lighting/PointLightList';
import { ParticleSystem } from '../../../../graphics/runetek7/particles/ParticleSystem';
import { ReflectionManager } from '../../../../graphics/runetek7/reflection/ReflectionManager';
import { DrawableSortFlags } from '../../../../graphics/runetek7/renderer/DrawableSortFlags';
import { GraphNode } from '../../../../graphics/runetek7/scenegraph/GraphNode';
import { AABB } from '../../../../math/primitives/AABB';
import { SoundSystem } from '../../audio/SoundSystem';
import { SoundType } from '../../audio/SoundType';
import { SubBussType } from '../../audio/SubBussType';
import { LODLevel } from '../../lod/LODLevel';
import { Entity } from '../Entity';
import { EntityType } from '../EntityType';
import { LinkMapConstants } from '../LinkMapConstants';
import { CombinedLocationSection } from './CombinedLocationSection';

// Candidate method: _doe = intersectLine
// Candidate method: _it = gatherDrawCommands
// Candidate method: _jd = destroy

// 855 obf: bootstrap.bkz.g
const field_5887 = vec3.create();
// 855 obf: bootstrap.bkz.a
const field_5888 = AABB(new Float32Array(3), new Float32Array(3));
// 855 obf: bootstrap.bkz.e
const field_5889 = quat4.create();
// 855 obf: bootstrap.bkz.d
const field_5890 = [0, 1, 0];
// 855 obf: bootstrap.bkz.c
const field_5891 = mat4.create();
// 855 obf: bootstrap.bkz.b
const field_5892 = 1;
// 855 obf: bootstrap.bkz.i
const field_5893 = 2;
// 855 obf: bootstrap.bkz.j
const field_5894 = 4;
// 855 obf: bootstrap.bkz
export class CombinedLocation {
    // 855 obf: bootstrap.bkz._jtk
    field_2889: unknown;
    // 855 obf: bootstrap.bkz._jtj
    field_2890: unknown;
    // 855 obf: bootstrap.bkz._hgv
    field_2766: unknown;
    // 855 obf: bootstrap.bkz._dtc
    field_2115: unknown;
    // 855 obf: bootstrap.bkz._bqs
    field_1026: Float32Array;
    // 855 obf: bootstrap.bkz._bze
    patchData: unknown;
    // 855 obf: bootstrap.bkz._jsz
    field_2891:
        | {
              field_2892: unknown;
              field_2101: unknown;
              field_2893: unknown;
              field_1036: number;
              field_2278: unknown;
              field_1000: { translate: (arg0: unknown) => void; transform: (arg0: Float32Array) => void };
              field_2894: unknown;
              angle: number;
              level: unknown;
              field_2895: unknown;
              field_2896: unknown;
              field_2094: unknown;
              field_2116: unknown;
              field_2115: unknown;
              field_2888: unknown;
              entity: CombinedLocationSection;
              field_2112: number;
          }[]
        | undefined;
    // 855 obf: bootstrap.bkz._jta
    field_2897!: number[];
    // 855 obf: bootstrap.bkz._jtb
    field_2898: boolean;
    // 855 obf: bootstrap.bkz._jtd
    field_2899: boolean;
    // 855 obf: bootstrap.bkz._jtf
    field_2900: boolean;
    // 855 obf: bootstrap.bkz._frt
    field_2136: boolean;
    // 855 obf: bootstrap.bkz._jtm
    field_2901: {
        field_2902: unknown;
        field_2903: number;
        field_2904: unknown;
        field_2905: unknown;
        field_2906: unknown;
        field_2907: unknown;
        field_2908: unknown;
        field_2909: unknown;
        field_2910: unknown;
        field_2911: unknown;
    }[];
    // 855 obf: bootstrap.bkz._jto
    field_2912: {
        bgsound_random: number[];
        field_2903: number;
        field_2904: unknown;
        field_2905: unknown;
        field_2906: unknown;
        field_2907: unknown;
        field_2908: unknown;
        field_2909: unknown;
        field_2910: unknown;
        field_2911: unknown;
        bgsound_mindelay: number;
        bgsound_maxdelay: number;
    }[];
    // 855 obf: bootstrap.bkz._jtp
    field_2913: number[];
    // 855 obf: bootstrap.bkz._ob
    renderModel: {
        method_105: () => void;
        method_90: () => void;
        method_976: () => Float32Array;
        method_979: () => unknown;
        method_91: () => void;
        method_561: (
            arg0: DrawableQueueManager,
            arg1: unknown,
            arg2: unknown,
            arg3: unknown,
            arg4: Float32Array,
            arg5: null,
            arg6: boolean,
            arg7: number,
            arg8: Float32Array | undefined,
            arg9: boolean,
            arg10: undefined
        ) => void;
        method_1003: (arg0: ParticleSystem | undefined, arg1: unknown, arg2: number | undefined, arg3: undefined) => void;
        method_485: (
            arg0: unknown,
            arg1: unknown,
            arg2: unknown,
            arg3: Float32Array,
            arg4: null,
            arg5: boolean,
            arg6: unknown,
            arg7: number | undefined,
            arg8: boolean,
            arg9: undefined
        ) => void;
    } | null;
    // 855 obf: bootstrap.bkz._bzf
    field_2132: number;
    // 855 obf: bootstrap.bkz._bqu
    field_892: Float32Array | undefined;
    // 855 obf: bootstrap.bkz._jtg
    field_1990: ParticleSystem | undefined;
    // 855 obf: bootstrap.bkz._fse
    lightSources: PointLightList | undefined;
    // 855 obf: bootstrap.bkz._fsf
    field_2140: boolean;
    // 855 obf: bootstrap.bkz._jti
    field_2914: unknown;
    // 855 obf: bootstrap.qa._fuk
    method_89!: typeof Entity.prototype.method_89;
    // 855 obf: bootstrap.qa._ftj
    field_127!: number;
    // 855 obf: bootstrap.qa._fue
    method_1336!: typeof Entity.prototype.method_1336;
    // 855 obf: bootstrap.qa._fug
    method_1020!: typeof Entity.prototype.method_1020;
    // 855 obf: bootstrap.qa._fui
    method_1810!: typeof Entity.prototype.method_1810;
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
    // 855 obf: bootstrap.qa._ckf
    world!: {
        method_1328: () => { method_1329: (arg0: number, arg1: number) => boolean };
        method_1330: () => { method_1331: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number };
    } | null;
    // 855 obf: bootstrap.qa.node
    node!: {
        method_976: () => { getHeight: () => number };
        method_1822: (arg0: Float32Array<ArrayBufferLike>) => void;
        method_343: (arg0: unknown) => void;
        method_1335: () => Float32Array<ArrayBufferLike>;
    } | null;
    // 855 obf: bootstrap.qa.parent
    parent!: { method_1821: unknown } | null;
    // 855 obf: bootstrap.qa._ftk
    field_2097!: number;
    // 855 obf: bootstrap.qa._ftl
    field_2098: { field_2099: unknown; field_2100: unknown }[] | undefined;
    // 855 obf: bootstrap.qa.level
    level!: number;
    // 855 obf: bootstrap.qa._fsk
    field_2101: unknown;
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

    // 855 obf: bootstrap.bkz.<init>
    constructor(
        arg0: unknown,
        arg1: {
            // 855 obf: bootstrap._gyl
            method_1022: (arg0: GraphNode) => void;
        },
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: unknown,
        arg6: unknown,
        arg7: unknown,
        arg8: unknown,
        arg9: {
            field_2902: unknown;
            field_2903: number;
            field_2904: unknown;
            field_2905: unknown;
            field_2906: unknown;
            field_2907: unknown;
            field_2908: unknown;
            field_2909: unknown;
            field_2910: unknown;
            field_2911: unknown;
        }[],
        arg10: {
            bgsound_random: number[];
            field_2903: number;
            field_2904: unknown;
            field_2905: unknown;
            field_2906: unknown;
            field_2907: unknown;
            field_2908: unknown;
            field_2909: unknown;
            field_2910: unknown;
            field_2911: unknown;
            bgsound_mindelay: number;
            bgsound_maxdelay: number;
        }[],
        arg11: unknown,
        arg12: unknown,
        arg13: unknown
    );
    // 855 obf: bootstrap.bkz.<init>
    constructor(
        arg0: unknown,
        arg1: {
            // 855 obf: bootstrap._gyl
            method_1022: (arg0: GraphNode) => void;
        },
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: unknown,
        arg6: unknown,
        arg7: unknown,
        arg8: typeof CombinedLocation.prototype.renderModel,
        arg9: {
            field_2902: unknown;
            field_2903: number;
            field_2904: unknown;
            field_2905: unknown;
            field_2906: unknown;
            field_2907: unknown;
            field_2908: unknown;
            field_2909: unknown;
            field_2910: unknown;
            field_2911: unknown;
        }[],
        arg10: {
            bgsound_random: number[];
            field_2903: number;
            field_2904: unknown;
            field_2905: unknown;
            field_2906: unknown;
            field_2907: unknown;
            field_2908: unknown;
            field_2909: unknown;
            field_2910: unknown;
            field_2911: unknown;
            bgsound_mindelay: number;
            bgsound_maxdelay: number;
        }[],
        arg11: unknown,
        arg12: unknown,
        arg13: typeof CombinedLocation.prototype.field_2891
    ) {
        this.field_1026 = mat3_.create();
        this.patchData = undefined;
        this.field_2891 = undefined;
        (this.field_2897 as number[] | Record<number, number>) = {};
        this.field_2898 = false;
        this.field_2899 = false;
        this.field_2900 = false;
        this.field_2136 = false;

        this.renderModel = null;
        this.field_2132 = 0;
        this.field_892 = new Float32Array(4);
        this.field_1990 = undefined;
        this.lightSources = undefined;
        this.field_2140 = false;
        this.field_2914 = undefined;
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined || arg4 === undefined || arg5 === undefined || arg6 === undefined || arg7 === undefined || arg8 === undefined || arg9 === undefined) {
            throw new Error('1115 ');
        }

        (
            BrowserRuntime.method_16 as (
                arg0: CombinedLocation,
                arg1_2: typeof Entity,
                arg2_2: typeof arg1,
                arg3_2: typeof arg2,
                arg4: typeof arg3,
                arg5: number,
                arg6: number
            ) => void
        )(this, Entity, arg1, arg2, arg3, EntityType.field_1624, -1);
        this.field_2890 = arg4;
        this.field_2889 = arg5;
        this.field_2766 = arg6;
        this.field_2115 = arg7;
        if (arg11 !== undefined) {
            this.lightSources = new (PointLightList as (new (arg0: typeof arg11) => PointLightList) & typeof PointLightList)(arg11);
        }
        this.renderModel = arg8;
        this.renderModel!.method_105();
        this.renderModel!.method_90();
        this.patchData = arg12;
        this.field_2891 = arg13;
        this.field_2901 = arg9;
        this.field_2912 = arg10;
        this.field_2913 = new Array<number>(arg10.length);
        for (let var1 = 0; var1 < this.field_2913.length; var1++) {
            this.field_2913[var1] = 0;
        }
        for (let var2 = 0; var2 < this.field_2891!.length; var2++) {
            const var3 = this.field_2891![var2];
            this.field_2897[var3.field_1036] = 0;
            if (!var3.field_2278) {
                var3.field_1000.translate((this.method_1336() as { method_1335: () => unknown }).method_1335());
                continue;
            }
            vec3.set(var3.field_2894 as unknown[], field_5887);
            (vec3.method_327 as ((arg0: typeof field_5887) => number[]) & typeof vec3.method_327)(field_5887);
            var3.field_1000.translate(field_5887);
            quat4.method_781(field_5890, (-var3.angle * Math.PI) / 2, field_5889);
            quat4.method_319(field_5889, field_5891);
            var3.field_1000.transform(field_5891);
            const var4 = new GraphNode();
            arg1.method_1022(var4);
            const var5 = new (
                CombinedLocationSection as (new (
                    arg0: typeof var4,
                    arg1: CombinedLocation,
                    arg2: typeof arg3,
                    arg3_2: number,
                    arg4: unknown,
                    arg5: unknown,
                    arg6: unknown,
                    arg7: unknown,
                    arg8: number,
                    arg9: unknown,
                    arg10: unknown,
                    arg11: { translate: (arg0: unknown) => void; transform: (arg0: Float32Array) => void }
                ) => CombinedLocationSection) &
                    typeof CombinedLocationSection
            )(
                var4,
                this,
                arg3,
                var3.level as number,
                var3.field_2895,
                var3.field_2896,
                var3.field_2094,
                var3.field_2116,
                var3.angle,
                var3.field_2115,
                var3.field_2888,
                var3.field_1000
            );
            var3.entity = var5;
            var4.method_1898((var3.angle * Math.PI) / 2);
            var4.method_2194(var3.field_2894);
            var4.method_2190(var5);
        }
        this.method_1822(AABB(this.renderModel!.method_976()));
        this.method_1823(true);
        if (this.renderModel!.method_979() !== undefined) {
            if (this.field_1990 === undefined) {
                this.field_1990 = new ParticleSystem({ field_129: arg0 });
            }
        } else if (this.field_1990 !== undefined) {
            (this.field_1990 as { method_93: () => void }).method_93();
            this.field_1990 = undefined;
        }

        this.field_2132 = Date.now();
        this.field_892[3] = -1;
    }

    // 855 obf: bootstrap.bkz._jd
    method_93(): void {
        this.renderModel!.method_91();
        this.renderModel = null;
        this.method_1847();
        if (this.field_1990 !== undefined) {
            this.field_1990.method_93();
            this.field_1990 = undefined;
        }
    }

    // 855 obf: bootstrap.bkz._jtr
    method_2586(
        arg0: {
            // 855 obf: bootstrap._nsc
            field_1036: number;
            // 855 obf: bootstrap._ezx
            entity?: CombinedLocationSection;
        },
        arg1: number
    ): void {
        if ((this.field_2897[arg0.field_1036] & arg1) === 0) {
            this.field_2897[arg0.field_1036] |= arg1;
            if (arg0.entity !== undefined) {
                if ((arg1 & field_5894) !== 0) {
                    arg0.entity.method_1861();
                } else if ((arg1 & ~field_5894) !== 0) {
                    arg0.entity.hide();
                }
            }
        }
    }

    // 855 obf: bootstrap.bkz._jts
    method_2587(
        arg0: {
            // 855 obf: bootstrap._nsc
            field_1036: number;
            // 855 obf: bootstrap._ezx
            entity?: CombinedLocationSection;
        },
        arg1: number
    ): void {
        if ((this.field_2897[arg0.field_1036] & arg1) !== 0) {
            this.field_2897[arg0.field_1036] &= ~arg1;
            if (arg0.entity !== undefined) {
                if ((arg1 & field_5894) !== 0) {
                    arg0.entity.method_1862();
                } else if ((arg1 & ~field_5894) !== 0) {
                    arg0.entity.method_1860();
                }
            }
        }
    }

    // 855 obf: bootstrap.bkz._jtt
    method_2588(arg0: number, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown): boolean {
        for (let var1 = 0; var1 < this.field_2891!.length; var1++) {
            const var2 = this.field_2891![var1];
            if (!var2.field_2278) {
                continue;
            }
            if (!var2.entity.method_1855() && (arg0 === -1 || var2.field_2112 === arg0) && var2.level === arg1 && var2.field_2895 === arg2 && var2.field_2896 === arg3 && var2.field_2116 === arg4) {
                this.method_2586(var2, field_5892);
                this.field_2898 = true;
                return true;
            }
        }
        return false;
    }

    // 855 obf: bootstrap.bkz._jtv
    method_2589(arg0: number, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown): CombinedLocationSection | undefined {
        this.field_2898 = false;
        let var1: CombinedLocationSection | undefined = undefined;
        for (let var2 = 0; var2 < this.field_2891!.length; var2++) {
            const var3 = this.field_2891![var2];
            if (!var3.field_2278) {
                continue;
            }
            if (var3.entity.method_1855() && (arg0 === -1 || var3.field_2112 === arg0) && var3.level === arg1 && var3.field_2895 === arg2 && var3.field_2896 === arg3 && var3.field_2116 === arg4) {
                if ((this.field_2897[var3.field_1036] & field_5892) === field_5892) {
                    this.method_2587(var3, field_5892);
                    var1 = var3.entity;
                }
            } else if ((this.field_2897[var3.field_1036] & field_5892) === field_5892) {
                this.field_2898 = true;
            }
        }
        return var1;
    }

    // 855 obf: bootstrap.bkz._jtx
    method_2590(
        arg0: CoordFine,
        arg1: {
            // 855 obf: bootstrap._gxm
            field_1638: ArrayLike<number>;
        }
    ): void {
        this.field_2898 = false;
        for (let var1 = 0; var1 < this.field_2891!.length; var1++) {
            const var2 = this.field_2891![var1];
            if (!var2.field_2278) {
                continue;
            }
            (var2.entity.method_1336() as { method_343: (arg0: Float32Array<ArrayBufferLike>) => void }).method_343(field_5887);
            if (field_5887[0] >= arg0.field_1638[0] && field_5887[0] <= arg1.field_1638[0] && field_5887[2] >= arg0.field_1638[2] && field_5887[2] <= arg1.field_1638[2] && var2.level === arg0.level) {
                this.method_2587(var2, field_5892);
            } else if ((this.field_2897[var2.field_1036] & field_5892) === field_5892) {
                this.field_2898 = true;
            }
        }
    }

    // 855 obf: bootstrap.bkz._jtz
    method_2591(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): CombinedLocationSection | undefined {
        for (let var1 = 0; var1 < this.field_2891!.length; var1++) {
            const var2 = this.field_2891![var1];
            if (!var2.field_2278) {
                continue;
            }
            if (var2.level === arg0 && var2.field_2895 === arg1 && var2.field_2896 === arg2 && var2.field_2116 === arg3) {
                return var2.entity;
            }
        }
        return undefined;
    }

    // 855 obf: bootstrap.bkz._jua
    method_2592(): void {
        for (let var1 = 0; var1 < this.field_2891!.length; var1++) {
            if (this.field_2891![var1].field_2892) {
                this.method_2586(this.field_2891![var1], field_5893);
            }
        }
        this.field_2899 = true;
    }

    // 855 obf: bootstrap.bkz._juc
    method_2593(): void {
        for (let var1 = 0; var1 < this.field_2891!.length; var1++) {
            if (this.field_2891![var1].field_2892) {
                this.method_2587(this.field_2891![var1], field_5893);
            }
        }
        this.field_2899 = false;
    }

    // 855 obf: bootstrap.bkz._fth
    method_1866(
        arg0: unknown,
        arg1: number[] | Float32Array<ArrayBufferLike>,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: unknown
    ): void {
        mat4.method_338(arg1, this.field_1026);
        const var1 = arg5;
        if (var1 !== MapConstants.field_722 || this.field_2900) {
            for (let var2 = 0; var2 < this.field_2891!.length; var2++) {
                if (this.field_2891![var2].field_2101 !== undefined) {
                    if (LinkMapConstants.method_1176(this.field_2891![var2].field_2893, this.field_2891![var2].field_2101, var1)) {
                        this.method_2586(this.field_2891![var2], field_5894);
                        this.field_2900 = true;
                    } else {
                        this.method_2587(this.field_2891![var2], field_5894);
                    }
                }
            }
            if (var1 === MapConstants.field_722) {
                this.field_2900 = false;
            }
        }
        this.field_2914 = undefined;
        if (this.field_2898 || this.field_2899 || this.field_2900) {
            this.field_2914 = this.field_2897;
        }
    }

    // 855 obf: bootstrap.bkz._ja
    method_1736(
        arg0: unknown,
        arg1: number[] | Float32Array<ArrayBufferLike>,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown
    ): void | undefined;
    method_1736(
        this: CombinedLocation,
        arg0: unknown,
        arg1: number[] | Float32Array<ArrayBufferLike>,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown
    ): void | undefined {
        if (this.method_1831(arg0)) {
            for (let var1 = 0; var1 < this.field_2912.length; var1++) {
                --this.field_2913[var1];
            }
            mat4.method_338(arg1, this.field_1026);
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
            if (this.field_2115) {
                this.method_1835(false);
                return;
            }
            if (!this.field_2136) {
                this.field_2136 = (this.method_1814() as { method_1907: (arg0: CombinedLocation) => boolean }).method_1907(this);
            }
            if (!this.method_1836()) {
                this.method_1835(false);
                return;
            }
        }
        const var2 = EffectManager.method_753();
        const var3 = var2!.method_379(EffectId.field_742);
        if (var3) {
            const var4 = var2!.method_557(EffectId.field_742);
            if (!this.field_2766 || this.method_1816() > LODLevel.field_84 || var4.method_526() < var4.field_826) {
                this.method_1835(false);
                return;
            }
        }
        const var5 = var2!.method_379(EffectId.field_628);
        if (var5) {
            if (!this.field_2766) {
                this.method_1835(false);
                return;
            }
        }
        const var6 = var2!.method_379(EffectId.field_724);
        if (var6) {
            if (!this.field_2766) {
                this.method_1835(false);
                return;
            }
        }
        const var7 = var2!.method_557(EffectId.field_741);
        this.field_2140 = this.lightSources !== undefined && var7.isEnabled() && !var3;
        if (this.field_2140) {
            const var8 = this.lightSources!.getRecents();
            for (let var9 = 0; var9 < var8.length; var9++) {
                (var8[var9] as { method_356: (arg0: unknown, arg1: boolean) => void }).method_356(arg4, false);
            }
        }
        let var10 = MapConstants.field_722;
        if (!var3 && !ReflectionManager.method_910()) {
            var10 = (this.method_1814() as { method_2584: () => number }).method_2584();
        }
        if (var10 !== MapConstants.field_722 || this.field_2900) {
            for (let var11 = 0; var11 < this.field_2891!.length; var11++) {
                if (this.field_2891![var11].field_2101 !== undefined) {
                    if (LinkMapConstants.method_1176(this.field_2891![var11].field_2893, this.field_2891![var11].field_2101, var10)) {
                        this.method_2586(this.field_2891![var11], field_5894);
                        this.field_2900 = true;
                    } else {
                        this.method_2587(this.field_2891![var11], field_5894);
                    }
                }
            }
            if (var10 === MapConstants.field_722) {
                this.field_2900 = false;
            }
        }
        this.field_2914 = undefined;
        if (this.field_2898 || this.field_2899 || this.field_2900) {
            this.field_2914 = this.field_2897;
        }
        this.method_1835(true);
    }

    // 855 obf: bootstrap.bkz._jc
    method_1830(): void | undefined {
        if (this.field_892 !== undefined && this.field_892[3] < 0) {
            this.method_1829(DrawableSortFlags.field_1999);
            return;
        }
        let var1 = 0;
        if (this.field_2889) {
            var1 |= DrawableSortFlags.field_1998;
        }
        if (this.field_2890) {
            var1 |= DrawableSortFlags.field_1996;
        }
        if (this.field_1990 !== undefined) {
            var1 |= DrawableSortFlags.field_1998;
        }
        this.method_1829(var1);
    }

    // 855 obf: bootstrap.bkz._doe
    method_934(
        arg0: unknown,
        arg1: unknown,
        arg2: {
            // 855 obf: bootstrap._ltb
            field_2493: unknown;
        }
    ): boolean;

    // 855 obf: bootstrap.bkz._doe
    method_934(
        arg0: unknown,
        arg1: unknown,
        arg2: {
            // 855 obf: bootstrap._ltb
            field_2493: unknown;
        }
    ): unknown {
        const var1 = arg2.field_2493;
        let var2 = (this.method_1336() as { method_1338: () => unknown }).method_1338();
        const var3 = (var2 as { method_934: (arg0: unknown, arg1: unknown) => unknown }).method_934(arg0, arg1);
        if (!var3 || var1 === undefined) {
            return var3;
        }
        for (let var4 = 0; var4 < this.field_2891!.length; var4++) {
            const var5 = this.field_2891![var4];
            if (var5.field_2101 === undefined || var1! > var5.field_2101!) {
                continue;
            }
            if (var5.entity !== undefined) {
                var2 = (var5.entity.method_1336() as { method_1338: () => unknown }).method_1338();
            } else {
                var2 = var5.field_1000;
            }
            if ((var2 as { method_934: (arg0: unknown, arg1: unknown) => unknown }).method_934(arg0, arg1)) {
                return true;
            }
        }
        return false;
    }

    // 855 obf: bootstrap.bkz._it
    method_561(arg0: DrawableQueueManager, arg1: unknown, arg2: unknown, arg3: unknown, arg4?: number): void {
        const var1 = EffectManager.method_753();
        const var2 = var1!.method_379(EffectId.field_742);
        const var3 = var1!.method_557(EffectId.field_741);
        const var4 = (this.method_1814() as { method_1904: () => number }).method_1904();
        const var5 = this.method_1816() >= LODLevel.field_84;
        if (this.field_2140) {
            (var3 as { method_600: (arg0: PointLightList | undefined) => void }).method_600(this.lightSources);
        }
        arg0.setDrawGathering(RenderPassType.field_628, this.field_2766);
        arg0.setDrawGathering(RenderPassType.field_724, this.field_2766);
        (
            this.renderModel!.method_561 as (
                arg0_2: typeof arg0,
                arg1_2: typeof arg3,
                arg2_2: typeof arg1,
                arg3_2: typeof arg2,
                arg4: Float32Array<ArrayBufferLike>,
                arg5: null,
                arg6: boolean,
                arg7: number,
                arg8: Float32Array<ArrayBufferLike> | undefined,
                arg9: boolean,
                arg10: unknown
            ) => void
        )(arg0, arg3, arg1, arg2, this.field_1026, null, var5, arg4!, this.field_892, this.method_1151() >= var4, this.field_2914);
        if (this.field_1990 !== undefined && !var2 && !ReflectionManager.method_910() && (arg4 === undefined || arg4 === AlphaMode.field_47)) {
            (this.renderModel!.method_1003 as (arg0: ParticleSystem, arg1: typeof arg2, arg2_2: undefined, arg3: unknown) => void)(
                this.field_1990,
                arg2,
                undefined,
                this.field_2914
            );
            this.field_1990.method_561(arg0, arg1);
        }
        arg0.decreaseDrawCount(RenderPassType.field_724);
        arg0.decreaseDrawCount(RenderPassType.field_628);
        if (this.field_2140) {
            var3.method_601();
        }
    }

    // 855 obf: bootstrap.bkz._bzi
    method_1865(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): void {
        const var1 = true;
        const var2 = false;
        const var3 = false;
        (
            this.renderModel!.method_485 as (
                arg0_2: typeof arg2,
                arg1_2: typeof arg0,
                arg2_2: typeof arg1,
                arg3_2: Float32Array<ArrayBufferLike>,
                arg4: null,
                arg5: boolean,
                arg6: typeof arg3,
                arg7: undefined,
                arg8: boolean,
                arg9: unknown
            ) => void
        )(arg2, arg0, arg1, this.field_1026, null, var1, arg3, undefined, var3, this.field_2914);
    }

    // 855 obf: bootstrap.bkz._iu
    mainDraw(arg0: unknown, arg1: unknown, arg2: unknown, arg3?: number): void {
        const var1 = EffectManager.method_753();
        const var2 = var1!.method_379(EffectId.field_742);
        const var3 = var1!.method_557(EffectId.field_741);
        const var4 = (this.method_1814() as { method_1904: () => number }).method_1904();
        const var5 = this.method_1816() >= LODLevel.field_84;
        if (this.field_2140) {
            (var3 as { method_600: (arg0: PointLightList | undefined) => void }).method_600(this.lightSources);
        }
        (
            this.renderModel!.method_485 as (
                arg0_2: typeof arg2,
                arg1_2: typeof arg0,
                arg2_2: typeof arg1,
                arg3_2: Float32Array<ArrayBufferLike>,
                arg4: null,
                arg5: boolean,
                arg6: typeof arg3,
                arg7: Float32Array<ArrayBufferLike> | undefined,
                arg8: boolean,
                arg9: unknown
            ) => void
        )(arg2, arg0, arg1, this.field_1026, null, var5, arg3, this.field_892, this.method_1151() >= var4, this.field_2914);
        if (this.field_1990 !== undefined && !var2 && !ReflectionManager.method_910() && (arg3 === undefined || arg3 === AlphaMode.field_47)) {
            (this.renderModel!.method_1003 as (arg0: ParticleSystem, arg1_2: typeof arg1, arg2: undefined, arg3: unknown) => void)(
                this.field_1990,
                arg1,
                undefined,
                this.field_2914
            );
            (this.field_1990.mainDraw as ((arg0_2: typeof arg0) => void) & typeof this.field_1990.mainDraw)(arg0);
        }
        if (this.field_2140) {
            var3.method_601();
        }
    }

    // 855 obf: bootstrap.bkz._jl
    method_1846(): void;
    method_1846(this: CombinedLocation): void {
        let var1:
            | {
                  // 855 obf: bootstrap._qiw
                  method_1428: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;

                  // 855 obf: bootstrap.start
                  start: () => void;
              }
            | undefined;

        this.method_1848();
        for (let var2 = 0; var2 < this.field_2901.length; var2++) {
            const var3 = this.field_2901[var2];
            if (this.method_1849(var3.field_2902)) {
                continue;
            }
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
                    arg5: CombinedLocation,
                    arg6: unknown,
                    arg7: { field_1941: number; maxDistance: number },
                    arg8: unknown,
                    arg9: number
                ) => { method_1471: () => number } | undefined) &
                    typeof SoundSystem.method_1684
            )(
                SoundType.field_1677,
                var3.field_2902 as number,
                -1,
                var3.field_2903,
                SubBussType.field_1720,
                this,
                var3.field_2904,
                {
                    field_1941: 0,
                    maxDistance: (var3.field_2905 as number) + (var3.field_2906 as number)
                },
                var3.field_2907,
                this.method_1151()
            );
            if (var1 !== undefined) {
                var1.method_1428(var3.field_2908, var3.field_2909, var3.field_2910, var3.field_2911);
                var1.start();
                this.method_1850(var1, var3.field_2902);
            }
        }
        for (let var4 = 0; var4 < this.field_2912.length; var4++) {
            const var5 = this.field_2912[var4];
            if (var5 === undefined || this.field_2913[var4] > 0) {
                continue;
            }
            const var6 = this.field_2912[var4].bgsound_random;
            if (var6 !== undefined && var6.length > 0) {
                let var7 = true;
                for (let var8 = 0; var8 < var6.length; var8++) {
                    if (this.method_1849(var6[var8])) {
                        var7 = false;
                        break;
                    }
                }
                if (var7) {
                    const var9 = var6[Math.floor(Math.random() * var6.length)];
                    if (var9 >= 0) {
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
                                arg5: CombinedLocation,
                                arg6: number,
                                arg7: { field_1941: number; maxDistance: number },
                                arg8: unknown,
                                arg9: number
                            ) => { method_1471: () => number } | undefined) &
                                typeof SoundSystem.method_1684
                        )(
                            SoundType.field_1678,
                            var9,
                            0,
                            var5.field_2903,
                            SubBussType.field_1719,
                            this,
                            var5.field_2904 as number,
                            {
                                field_1941: 0,
                                maxDistance: (var5.field_2905 as number) + (var5.field_2906 as number)
                            },
                            var5.field_2907,
                            this.method_1151()
                        );
                        if (var1 !== undefined) {
                            var1.method_1428(var5.field_2908, var5.field_2909, var5.field_2910, var5.field_2911);
                            var1.start();
                            this.method_1850(var1, var9);
                            const var10 = var5.bgsound_mindelay;
                            const var11 = var5.bgsound_maxdelay;
                            this.field_2913[var4] = Math.floor(var10 + Math.random() * (var11 - var10));
                        }
                    }
                }
            }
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
