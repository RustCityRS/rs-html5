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

// Candidate method: _drc = intersectLine
// Candidate method: _jd = gatherDrawCommands
// Candidate method: _jk = destroy

// 822 obf: bootstrap.qs.g
const field_5493 = vec3.create();
// 822 obf: bootstrap.qs.a
const field_5494 = AABB(new Float32Array(3), new Float32Array(3));
// 822 obf: bootstrap.qs.e
const field_5495 = quat4.create();
// 822 obf: bootstrap.qs.d
const field_5496 = [0, 1, 0];
// 822 obf: bootstrap.qs.c
const field_5497 = mat4.create();
// 822 obf: bootstrap.qs.b
const field_5498 = 1;
// 822 obf: bootstrap.qs.i
const field_5499 = 2;
// 822 obf: bootstrap.qs.j
const field_5500 = 4;
// 822 obf: bootstrap.qs
export class CombinedLocation {
    // 822 obf: bootstrap.qs._jpu
    field_2101: unknown;
    // 822 obf: bootstrap.qs._jps
    field_2102: unknown;
    // 822 obf: bootstrap.qs._hgd
    field_1087: unknown;
    // 822 obf: bootstrap.qs._dwh
    field_1872: unknown;
    // 822 obf: bootstrap.qs._bqs
    field_819: Float32Array;
    // 822 obf: bootstrap.qs._bzu
    patchData: unknown;
    // 822 obf: bootstrap.qs._jpj
    field_2103:
        | {
              field_2104: unknown;
              field_1617: unknown;
              field_2105: unknown;
              field_988: number;
              field_2106: unknown;
              field_709: { translate: (arg0: unknown) => void; transform: (arg0: Float32Array) => void };
              field_2107: unknown;
              angle: number;
              level: unknown;
              field_2108: unknown;
              field_2109: unknown;
              field_1870: unknown;
              field_1871: unknown;
              field_1872: unknown;
              field_1873: unknown;
              entity: CombinedLocationSection;
              field_1857: number;
          }[]
        | undefined;
    // 822 obf: bootstrap.qs._jpk
    field_2110!: number[];
    // 822 obf: bootstrap.qs._jpl
    field_2111: boolean;
    // 822 obf: bootstrap.qs._jpn
    field_2112: boolean;
    // 822 obf: bootstrap.qs._jpo
    field_2113: boolean;
    // 822 obf: bootstrap.qs._ftr
    field_1690: boolean;
    // 822 obf: bootstrap.qs._jpw
    field_2114: {
        field_2115: unknown;
        field_2116: number;
        field_2117: unknown;
        field_2118: unknown;
        field_2119: unknown;
        field_2120: unknown;
        field_2121: unknown;
        field_2122: unknown;
        field_2123: unknown;
        field_2124: unknown;
    }[];
    // 822 obf: bootstrap.qs._jpy
    field_2125: {
        bgsound_random: number[];
        field_2116: number;
        field_2117: unknown;
        field_2118: unknown;
        field_2119: unknown;
        field_2120: unknown;
        field_2121: unknown;
        field_2122: unknown;
        field_2123: unknown;
        field_2124: unknown;
        bgsound_mindelay: number;
        bgsound_maxdelay: number;
    }[];
    // 822 obf: bootstrap.qs._jpz
    field_2126: number[];
    // 822 obf: bootstrap.qs._nk
    renderModel: {
        method_169: () => void;
        method_155: () => void;
        method_939: () => Float32Array;
        method_942: () => unknown;
        method_156: () => void;
        method_334: (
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
        method_966: (arg0: ParticleSystem | undefined, arg1: unknown, arg2: number | undefined, arg3: undefined) => void;
        method_601: (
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
    // 822 obf: bootstrap.qs._bzv
    field_2060: number;
    // 822 obf: bootstrap.qs._bqu
    field_701: Float32Array | undefined;
    // 822 obf: bootstrap.qs._jpp
    field_1179: ParticleSystem | undefined;
    // 822 obf: bootstrap.qs._ftz
    lightSources: PointLightList | undefined;
    // 822 obf: bootstrap.qs._fub
    field_2066: boolean;
    // 822 obf: bootstrap.qs._jpr
    field_2127: unknown;
    // 822 obf: bootstrap.bdf._fwc
    method_129!: typeof Entity.prototype.method_129;
    // 822 obf: bootstrap.bdf._fvf
    field_234!: number;
    // 822 obf: bootstrap.bdf._fyl
    method_1665!: typeof Entity.prototype.method_1665;
    // 822 obf: bootstrap.bdf._fvx
    method_1355!: typeof Entity.prototype.method_1355;
    // 822 obf: bootstrap.bdf._fvy
    method_1145!: typeof Entity.prototype.method_1145;
    // 822 obf: bootstrap.bdf._fwa
    method_1629!: typeof Entity.prototype.method_1629;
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
    // 822 obf: bootstrap.bdf._fvg
    field_1613!: number;
    // 822 obf: bootstrap.bdf._fvi
    field_1614: { field_1615: unknown; field_1616: unknown }[] | undefined;
    // 822 obf: bootstrap.bdf.level
    level!: number;
    // 822 obf: bootstrap.bdf._fuf
    field_1617: unknown;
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

    // 822 obf: bootstrap.qs.<init>
    constructor(
        arg0: unknown,
        arg1: {
            // 822 obf: bootstrap._gyc
            method_1237: (arg0: GraphNode) => void;
        },
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: unknown,
        arg6: unknown,
        arg7: unknown,
        arg8: unknown,
        arg9: {
            field_2115: unknown;
            field_2116: number;
            field_2117: unknown;
            field_2118: unknown;
            field_2119: unknown;
            field_2120: unknown;
            field_2121: unknown;
            field_2122: unknown;
            field_2123: unknown;
            field_2124: unknown;
        }[],
        arg10: {
            bgsound_random: number[];
            field_2116: number;
            field_2117: unknown;
            field_2118: unknown;
            field_2119: unknown;
            field_2120: unknown;
            field_2121: unknown;
            field_2122: unknown;
            field_2123: unknown;
            field_2124: unknown;
            bgsound_mindelay: number;
            bgsound_maxdelay: number;
        }[],
        arg11: unknown,
        arg12: unknown,
        arg13: unknown
    );
    // 822 obf: bootstrap.qs.<init>
    constructor(
        arg0: unknown,
        arg1: {
            // 822 obf: bootstrap._gyc
            method_1237: (arg0: GraphNode) => void;
        },
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: unknown,
        arg6: unknown,
        arg7: unknown,
        arg8: typeof CombinedLocation.prototype.renderModel,
        arg9: {
            field_2115: unknown;
            field_2116: number;
            field_2117: unknown;
            field_2118: unknown;
            field_2119: unknown;
            field_2120: unknown;
            field_2121: unknown;
            field_2122: unknown;
            field_2123: unknown;
            field_2124: unknown;
        }[],
        arg10: {
            bgsound_random: number[];
            field_2116: number;
            field_2117: unknown;
            field_2118: unknown;
            field_2119: unknown;
            field_2120: unknown;
            field_2121: unknown;
            field_2122: unknown;
            field_2123: unknown;
            field_2124: unknown;
            bgsound_mindelay: number;
            bgsound_maxdelay: number;
        }[],
        arg11: unknown,
        arg12: unknown,
        arg13: typeof CombinedLocation.prototype.field_2103
    ) {
        this.field_819 = mat3_.create();
        this.patchData = undefined;
        this.field_2103 = undefined;
        (this.field_2110 as number[] | Record<number, number>) = {};
        this.field_2111 = false;
        this.field_2112 = false;
        this.field_2113 = false;
        this.field_1690 = false;

        this.renderModel = null;
        this.field_2060 = 0;
        this.field_701 = new Float32Array(4);
        this.field_1179 = undefined;
        this.lightSources = undefined;
        this.field_2066 = false;
        this.field_2127 = undefined;
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined || arg4 === undefined || arg5 === undefined || arg6 === undefined || arg7 === undefined || arg8 === undefined || arg9 === undefined) {
            throw new Error('1060 ');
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
        )(this, Entity, arg1, arg2, arg3, EntityType.field_1599, -1);
        this.field_2102 = arg4;
        this.field_2101 = arg5;
        this.field_1087 = arg6;
        this.field_1872 = arg7;
        if (arg11 !== undefined) {
            this.lightSources = new (PointLightList as (new (arg0: typeof arg11) => PointLightList) & typeof PointLightList)(arg11);
        }
        this.renderModel = arg8;
        this.renderModel!.method_169();
        this.renderModel!.method_155();
        this.patchData = arg12;
        this.field_2103 = arg13;
        this.field_2114 = arg9;
        this.field_2125 = arg10;
        this.field_2126 = new Array<number>(arg10.length);
        for (let var1 = 0; var1 < this.field_2126.length; var1++) {
            this.field_2126[var1] = 0;
        }
        for (let var2 = 0; var2 < this.field_2103!.length; var2++) {
            const var3 = this.field_2103![var2];
            this.field_2110[var3.field_988] = 0;
            if (!var3.field_2106) {
                var3.field_709.translate((this.method_1355() as { method_1671: () => unknown }).method_1671());
                continue;
            }
            vec3.set(var3.field_2107 as unknown[], field_5493);
            (vec3.method_228 as ((arg0: typeof field_5493) => number[]) & typeof vec3.method_228)(field_5493);
            var3.field_709.translate(field_5493);
            quat4.method_546(field_5496, (-var3.angle * Math.PI) / 2, field_5495);
            quat4.method_241(field_5495, field_5497);
            var3.field_709.transform(field_5497);
            const var4 = new GraphNode();
            arg1.method_1237(var4);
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
                var3.field_2108,
                var3.field_2109,
                var3.field_1870,
                var3.field_1871,
                var3.angle,
                var3.field_1872,
                var3.field_1873,
                var3.field_709
            );
            var3.entity = var5;
            var4.method_1878((var3.angle * Math.PI) / 2);
            var4.method_1822(var3.field_2107);
            var4.method_1872(var5);
        }
        this.method_1642(AABB(this.renderModel!.method_939()));
        this.method_1643(true);
        if (this.renderModel!.method_942() !== undefined) {
            if (this.field_1179 === undefined) {
                this.field_1179 = new ParticleSystem({ field_236: arg0 });
            }
        } else if (this.field_1179 !== undefined) {
            (this.field_1179 as { method_150: () => void }).method_150();
            this.field_1179 = undefined;
        }

        this.field_2060 = Date.now();
        this.field_701[3] = -1;
    }

    // 822 obf: bootstrap.qs._jk
    method_150(): void {
        this.renderModel!.method_156();
        this.renderModel = null;
        this.method_1667();
        if (this.field_1179 !== undefined) {
            this.field_1179.method_150();
            this.field_1179 = undefined;
        }
    }

    // 822 obf: bootstrap.qs._jqb
    method_2055(
        arg0: {
            // 822 obf: bootstrap._nnd
            field_988: number;
            // 822 obf: bootstrap._fdl
            entity?: CombinedLocationSection;
        },
        arg1: number
    ): void {
        if ((this.field_2110[arg0.field_988] & arg1) === 0) {
            this.field_2110[arg0.field_988] |= arg1;
            if (arg0.entity !== undefined) {
                if ((arg1 & field_5500) !== 0) {
                    arg0.entity.method_1963();
                } else if ((arg1 & ~field_5500) !== 0) {
                    arg0.entity.hide();
                }
            }
        }
    }

    // 822 obf: bootstrap.qs._jqc
    method_2056(
        arg0: {
            // 822 obf: bootstrap._nnd
            field_988: number;
            // 822 obf: bootstrap._fdl
            entity?: CombinedLocationSection;
        },
        arg1: number
    ): void {
        if ((this.field_2110[arg0.field_988] & arg1) !== 0) {
            this.field_2110[arg0.field_988] &= ~arg1;
            if (arg0.entity !== undefined) {
                if ((arg1 & field_5500) !== 0) {
                    arg0.entity.method_1964();
                } else if ((arg1 & ~field_5500) !== 0) {
                    arg0.entity.method_1962();
                }
            }
        }
    }

    // 822 obf: bootstrap.qs._jqd
    method_2057(arg0: number, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown): boolean {
        for (let var1 = 0; var1 < this.field_2103!.length; var1++) {
            const var2 = this.field_2103![var1];
            if (!var2.field_2106) {
                continue;
            }
            if (!var2.entity.method_1966() && (arg0 === -1 || var2.field_1857 === arg0) && var2.level === arg1 && var2.field_2108 === arg2 && var2.field_2109 === arg3 && var2.field_1871 === arg4) {
                this.method_2055(var2, field_5498);
                this.field_2111 = true;
                return true;
            }
        }
        return false;
    }

    // 822 obf: bootstrap.qs._jqe
    method_2058(arg0: number, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown): CombinedLocationSection | undefined {
        this.field_2111 = false;
        let var1: CombinedLocationSection | undefined = undefined;
        for (let var2 = 0; var2 < this.field_2103!.length; var2++) {
            const var3 = this.field_2103![var2];
            if (!var3.field_2106) {
                continue;
            }
            if (var3.entity.method_1966() && (arg0 === -1 || var3.field_1857 === arg0) && var3.level === arg1 && var3.field_2108 === arg2 && var3.field_2109 === arg3 && var3.field_1871 === arg4) {
                if ((this.field_2110[var3.field_988] & field_5498) === field_5498) {
                    this.method_2056(var3, field_5498);
                    var1 = var3.entity;
                }
            } else if ((this.field_2110[var3.field_988] & field_5498) === field_5498) {
                this.field_2111 = true;
            }
        }
        return var1;
    }

    // 822 obf: bootstrap.qs._jqg
    method_2059(
        arg0: CoordFine,
        arg1: {
            // 822 obf: bootstrap._gxd
            field_1460: ArrayLike<number>;
        }
    ): void {
        this.field_2111 = false;
        for (let var1 = 0; var1 < this.field_2103!.length; var1++) {
            const var2 = this.field_2103![var1];
            if (!var2.field_2106) {
                continue;
            }
            (var2.entity.method_1355() as { method_251: (arg0: Float32Array<ArrayBufferLike>) => void }).method_251(field_5493);
            if (field_5493[0] >= arg0.field_1460[0] && field_5493[0] <= arg1.field_1460[0] && field_5493[2] >= arg0.field_1460[2] && field_5493[2] <= arg1.field_1460[2] && var2.level === arg0.level) {
                this.method_2056(var2, field_5498);
            } else if ((this.field_2110[var2.field_988] & field_5498) === field_5498) {
                this.field_2111 = true;
            }
        }
    }

    // 822 obf: bootstrap.qs._jqi
    method_2060(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): CombinedLocationSection | undefined {
        for (let var1 = 0; var1 < this.field_2103!.length; var1++) {
            const var2 = this.field_2103![var1];
            if (!var2.field_2106) {
                continue;
            }
            if (var2.level === arg0 && var2.field_2108 === arg1 && var2.field_2109 === arg2 && var2.field_1871 === arg3) {
                return var2.entity;
            }
        }
        return undefined;
    }

    // 822 obf: bootstrap.qs._jqj
    method_2061(): void {
        for (let var1 = 0; var1 < this.field_2103!.length; var1++) {
            if (this.field_2103![var1].field_2104) {
                this.method_2055(this.field_2103![var1], field_5499);
            }
        }
        this.field_2112 = true;
    }

    // 822 obf: bootstrap.qs._jqk
    method_2062(): void {
        for (let var1 = 0; var1 < this.field_2103!.length; var1++) {
            if (this.field_2103![var1].field_2104) {
                this.method_2056(this.field_2103![var1], field_5499);
            }
        }
        this.field_2112 = false;
    }

    // 822 obf: bootstrap.qs._fve
    method_2003(
        arg0: unknown,
        arg1: number[] | Float32Array<ArrayBufferLike>,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: unknown
    ): void {
        mat4.method_246(arg1, this.field_819);
        const var1 = arg5;
        if (var1 !== MapConstants.field_387 || this.field_2113) {
            for (let var2 = 0; var2 < this.field_2103!.length; var2++) {
                if (this.field_2103![var2].field_1617 !== undefined) {
                    if (LinkMapConstants.method_1600(this.field_2103![var2].field_2105, this.field_2103![var2].field_1617, var1)) {
                        this.method_2055(this.field_2103![var2], field_5500);
                        this.field_2113 = true;
                    } else {
                        this.method_2056(this.field_2103![var2], field_5500);
                    }
                }
            }
            if (var1 === MapConstants.field_387) {
                this.field_2113 = false;
            }
        }
        this.field_2127 = undefined;
        if (this.field_2111 || this.field_2112 || this.field_2113) {
            this.field_2127 = this.field_2110;
        }
    }

    // 822 obf: bootstrap.qs._jh
    method_1178(
        arg0: unknown,
        arg1: number[] | Float32Array<ArrayBufferLike>,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown
    ): void | undefined;
    method_1178(
        this: CombinedLocation,
        arg0: unknown,
        arg1: number[] | Float32Array<ArrayBufferLike>,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown
    ): void | undefined {
        if (this.method_1651(arg0)) {
            for (let var1 = 0; var1 < this.field_2125.length; var1++) {
                --this.field_2126[var1];
            }
            mat4.method_246(arg1, this.field_819);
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
            if (this.field_1872) {
                this.method_1655(false);
                return;
            }
            if (!this.field_1690) {
                this.field_1690 = (this.method_1634() as { method_1857: (arg0: CombinedLocation) => boolean }).method_1857(this);
            }
            if (!this.method_1656()) {
                this.method_1655(false);
                return;
            }
        }
        const var2 = EffectManager.getEffectState();
        const var3 = var2!.method_285(EffectId.field_384);
        if (var3) {
            const var4 = var2!.method_212(EffectId.field_384);
            if (!this.field_1087 || this.method_1636() > LODLevel.field_206 || var4.method_427() < var4.field_555) {
                this.method_1655(false);
                return;
            }
        }
        const var5 = var2!.method_285(EffectId.field_127);
        if (var5) {
            if (!this.field_1087) {
                this.method_1655(false);
                return;
            }
        }
        const var6 = var2!.method_285(EffectId.field_393);
        if (var6) {
            if (!this.field_1087) {
                this.method_1655(false);
                return;
            }
        }
        const var7 = var2!.method_212(EffectId.field_383);
        this.field_2066 = this.lightSources !== undefined && var7.isEnabled() && !var3;
        if (this.field_2066) {
            const var8 = this.lightSources!.getRecents();
            for (let var9 = 0; var9 < var8.length; var9++) {
                (var8[var9] as { method_1052: (arg0: unknown, arg1: boolean) => void }).method_1052(arg4, false);
            }
        }
        let var10 = MapConstants.field_387;
        if (!var3 && !ReflectionManager.method_716()) {
            var10 = (this.method_1634() as { method_2063: () => number }).method_2063();
        }
        if (var10 !== MapConstants.field_387 || this.field_2113) {
            for (let var11 = 0; var11 < this.field_2103!.length; var11++) {
                if (this.field_2103![var11].field_1617 !== undefined) {
                    if (LinkMapConstants.method_1600(this.field_2103![var11].field_2105, this.field_2103![var11].field_1617, var10)) {
                        this.method_2055(this.field_2103![var11], field_5500);
                        this.field_2113 = true;
                    } else {
                        this.method_2056(this.field_2103![var11], field_5500);
                    }
                }
            }
            if (var10 === MapConstants.field_387) {
                this.field_2113 = false;
            }
        }
        this.field_2127 = undefined;
        if (this.field_2111 || this.field_2112 || this.field_2113) {
            this.field_2127 = this.field_2110;
        }
        this.method_1655(true);
    }

    // 822 obf: bootstrap.qs._ji
    method_1650(): void | undefined {
        if (this.field_701 !== undefined && this.field_701[3] < 0) {
            this.method_1649(DrawableSortFlags.field_1502);
            return;
        }
        let var1 = 0;
        if (this.field_2101) {
            var1 |= DrawableSortFlags.field_1501;
        }
        if (this.field_2102) {
            var1 |= DrawableSortFlags.field_1499;
        }
        if (this.field_1179 !== undefined) {
            var1 |= DrawableSortFlags.field_1501;
        }
        this.method_1649(var1);
    }

    // 822 obf: bootstrap.qs._drc
    method_631(
        arg0: unknown,
        arg1: unknown,
        arg2: {
            // 822 obf: bootstrap._lnn
            field_2100: unknown;
        }
    ): boolean;

    // 822 obf: bootstrap.qs._drc
    method_631(
        arg0: unknown,
        arg1: unknown,
        arg2: {
            // 822 obf: bootstrap._lnn
            field_2100: unknown;
        }
    ): unknown {
        const var1 = arg2.field_2100;
        let var2 = (this.method_1355() as { method_1820: () => unknown }).method_1820();
        const var3 = (var2 as { method_631: (arg0: unknown, arg1: unknown) => unknown }).method_631(arg0, arg1);
        if (!var3 || var1 === undefined) {
            return var3;
        }
        for (let var4 = 0; var4 < this.field_2103!.length; var4++) {
            const var5 = this.field_2103![var4];
            if (var5.field_1617 === undefined || var1! > var5.field_1617!) {
                continue;
            }
            if (var5.entity !== undefined) {
                var2 = (var5.entity.method_1355() as { method_1820: () => unknown }).method_1820();
            } else {
                var2 = var5.field_709;
            }
            if ((var2 as { method_631: (arg0: unknown, arg1: unknown) => unknown }).method_631(arg0, arg1)) {
                return true;
            }
        }
        return false;
    }

    // 822 obf: bootstrap.qs._jd
    method_334(arg0: DrawableQueueManager, arg1: unknown, arg2: unknown, arg3: unknown, arg4?: number): void {
        const var1 = EffectManager.getEffectState();
        const var2 = var1!.method_285(EffectId.field_384);
        const var3 = var1!.method_212(EffectId.field_383);
        const var4 = (this.method_1634() as { method_2037: () => number }).method_2037();
        const var5 = this.method_1636() >= LODLevel.field_206;
        if (this.field_2066) {
            (var3 as { method_522: (arg0: PointLightList | undefined) => void }).method_522(this.lightSources);
        }
        arg0.setDrawGathering(RenderPassType.field_127, this.field_1087);
        arg0.setDrawGathering(RenderPassType.field_393, this.field_1087);
        (
            this.renderModel!.method_334 as (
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
        )(arg0, arg3, arg1, arg2, this.field_819, null, var5, arg4!, this.field_701, this.method_1630() >= var4, this.field_2127);
        if (this.field_1179 !== undefined && !var2 && !ReflectionManager.method_716() && (arg4 === undefined || arg4 === AlphaMode.field_59)) {
            (this.renderModel!.method_966 as (arg0: ParticleSystem, arg1: typeof arg2, arg2_2: undefined, arg3: unknown) => void)(
                this.field_1179,
                arg2,
                undefined,
                this.field_2127
            );
            this.field_1179.method_334(arg0, arg1);
        }
        arg0.decreaseDrawCount(RenderPassType.field_393);
        arg0.decreaseDrawCount(RenderPassType.field_127);
        if (this.field_2066) {
            var3.method_523();
        }
    }

    // 822 obf: bootstrap.qs._bzy
    method_2002(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): void {
        const var1 = true;
        const var2 = false;
        const var3 = false;
        (
            this.renderModel!.method_601 as (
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
        )(arg2, arg0, arg1, this.field_819, null, var1, arg3, undefined, var3, this.field_2127);
    }

    // 822 obf: bootstrap.qs._jf
    mainDraw(arg0: unknown, arg1: unknown, arg2: unknown, arg3?: number): void {
        const var1 = EffectManager.getEffectState();
        const var2 = var1!.method_285(EffectId.field_384);
        const var3 = var1!.method_212(EffectId.field_383);
        const var4 = (this.method_1634() as { method_2037: () => number }).method_2037();
        const var5 = this.method_1636() >= LODLevel.field_206;
        if (this.field_2066) {
            (var3 as { method_522: (arg0: PointLightList | undefined) => void }).method_522(this.lightSources);
        }
        (
            this.renderModel!.method_601 as (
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
        )(arg2, arg0, arg1, this.field_819, null, var5, arg3, this.field_701, this.method_1630() >= var4, this.field_2127);
        if (this.field_1179 !== undefined && !var2 && !ReflectionManager.method_716() && (arg3 === undefined || arg3 === AlphaMode.field_59)) {
            (this.renderModel!.method_966 as (arg0: ParticleSystem, arg1_2: typeof arg1, arg2: undefined, arg3: unknown) => void)(
                this.field_1179,
                arg1,
                undefined,
                this.field_2127
            );
            (this.field_1179.mainDraw as ((arg0_2: typeof arg0) => void) & typeof this.field_1179.mainDraw)(arg0);
        }
        if (this.field_2066) {
            var3.method_523();
        }
    }

    // 822 obf: bootstrap.qs._jr
    method_1666(): void;
    method_1666(this: CombinedLocation): void {
        let var1:
            | {
                  // 822 obf: bootstrap._pzj
                  method_1317: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;

                  // 822 obf: bootstrap.start
                  start: () => void;
              }
            | undefined;

        this.method_1668();
        for (let var2 = 0; var2 < this.field_2114.length; var2++) {
            const var3 = this.field_2114[var2];
            if (this.method_1669(var3.field_2115)) {
                continue;
            }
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
                    arg5: CombinedLocation,
                    arg6: unknown,
                    arg7: { field_1413: number; maxDistance: number },
                    arg8: unknown,
                    arg9: number
                ) => { method_1294: () => number } | undefined) &
                    typeof SoundSystem.method_1498
            )(
                SoundType.field_1449,
                var3.field_2115 as number,
                -1,
                var3.field_2116,
                SubBussType.field_1447,
                this,
                var3.field_2117,
                {
                    field_1413: 0,
                    maxDistance: (var3.field_2118 as number) + (var3.field_2119 as number)
                },
                var3.field_2120,
                this.method_1630()
            );
            if (var1 !== undefined) {
                var1.method_1317(var3.field_2121, var3.field_2122, var3.field_2123, var3.field_2124);
                var1.start();
                this.method_1670(var1, var3.field_2115);
            }
        }
        for (let var4 = 0; var4 < this.field_2125.length; var4++) {
            const var5 = this.field_2125[var4];
            if (var5 === undefined || this.field_2126[var4] > 0) {
                continue;
            }
            const var6 = this.field_2125[var4].bgsound_random;
            if (var6 !== undefined && var6.length > 0) {
                let var7 = true;
                for (let var8 = 0; var8 < var6.length; var8++) {
                    if (this.method_1669(var6[var8])) {
                        var7 = false;
                        break;
                    }
                }
                if (var7) {
                    const var9 = var6[Math.floor(Math.random() * var6.length)];
                    if (var9 >= 0) {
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
                                arg5: CombinedLocation,
                                arg6: number,
                                arg7: { field_1413: number; maxDistance: number },
                                arg8: unknown,
                                arg9: number
                            ) => { method_1294: () => number } | undefined) &
                                typeof SoundSystem.method_1498
                        )(
                            SoundType.field_1450,
                            var9,
                            0,
                            var5.field_2116,
                            SubBussType.field_1446,
                            this,
                            var5.field_2117 as number,
                            {
                                field_1413: 0,
                                maxDistance: (var5.field_2118 as number) + (var5.field_2119 as number)
                            },
                            var5.field_2120,
                            this.method_1630()
                        );
                        if (var1 !== undefined) {
                            var1.method_1317(var5.field_2121, var5.field_2122, var5.field_2123, var5.field_2124);
                            var1.start();
                            this.method_1670(var1, var9);
                            const var10 = var5.bgsound_mindelay;
                            const var11 = var5.bgsound_maxdelay;
                            this.field_2126[var4] = Math.floor(var10 + Math.random() * (var11 - var10));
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
