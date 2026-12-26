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

// Candidate method: _it = gatherDrawCommands
// Candidate method: _je = destroy

// 831 obf: bootstrap.nf.g
const field_6295 = vec3.create();
// 831 obf: bootstrap.nf.a
const field_6296 = AABB(new Float32Array(3), new Float32Array(3));
// 831 obf: bootstrap.nf.e
const field_6297 = quat4.create();
// 831 obf: bootstrap.nf.d
const field_6298 = [0, 1, 0];
// 831 obf: bootstrap.nf.c
const field_6299 = mat4.create();
// 831 obf: bootstrap.nf.b
const field_6300 = 1;
// 831 obf: bootstrap.nf.i
const field_6301 = 2;
// 831 obf: bootstrap.nf.j
const field_6302 = 4;
// 831 obf: bootstrap.nf
export class CombinedLocation {
    // 831 obf: bootstrap.nf._jvq
    field_3736: unknown;
    // 831 obf: bootstrap.nf._jvp
    field_3737: unknown;
    // 831 obf: bootstrap.nf._hig
    field_2114: unknown;
    // 831 obf: bootstrap.nf._dwl
    field_3543: unknown;
    // 831 obf: bootstrap.nf._bro
    field_1433: Float32Array;
    // 831 obf: bootstrap.nf._cal
    patchData: unknown;
    // 831 obf: bootstrap.nf._jve
    field_3738:
        | {
              field_3739: unknown;
              field_2160: unknown;
              field_3740: unknown;
              field_1504: number;
              field_2456: unknown;
              field_1497: { translate: (arg0: unknown) => void; transform: (arg0: Float32Array) => void };
              field_3741: unknown;
              angle: number;
              level: unknown;
              field_2379: unknown;
              field_2380: unknown;
              field_2934: unknown;
              field_2381: unknown;
              field_3543: unknown;
              field_3735: unknown;
              entity: CombinedLocationSection;
              field_2378: number;
          }[]
        | undefined;
    // 831 obf: bootstrap.nf._jvg
    field_3742!: number[];
    // 831 obf: bootstrap.nf._jvh
    field_3743: boolean;
    // 831 obf: bootstrap.nf._jvi
    field_3744: boolean;
    // 831 obf: bootstrap.nf._jvk
    field_3745: boolean;
    // 831 obf: bootstrap.nf._fun
    field_2292: boolean;
    // 831 obf: bootstrap.nf._jvr
    field_3746: {
        field_3747: unknown;
        field_3748: number;
        field_3749: unknown;
        field_3750: unknown;
        field_3751: unknown;
        field_3752: unknown;
        field_3753: unknown;
        field_3754: unknown;
        field_3755: unknown;
        field_3756: unknown;
    }[];
    // 831 obf: bootstrap.nf._jvs
    field_3757: {
        bgsound_random: number[];
        field_3748: number;
        field_3749: unknown;
        field_3750: unknown;
        field_3751: unknown;
        field_3752: unknown;
        field_3753: unknown;
        field_3754: unknown;
        field_3755: unknown;
        field_3756: unknown;
        bgsound_mindelay: number;
        bgsound_maxdelay: number;
    }[];
    // 831 obf: bootstrap.nf._jvu
    field_3758: number[];
    // 831 obf: bootstrap.nf._oe
    renderModel: {
        method_446: () => void;
        method_417: () => void;
        method_1024: () => Float32Array;
        method_1027: () => unknown;
        method_418: () => void;
        method_569: (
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
        method_1051: (arg0: ParticleSystem | undefined, arg1: unknown, arg2: number | undefined, arg3: undefined) => void;
        method_844: (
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
    // 831 obf: bootstrap.nf._cam
    field_3057: number;
    // 831 obf: bootstrap.nf._brp
    field_1353: Float32Array | undefined;
    // 831 obf: bootstrap.nf._jvm
    field_1825: ParticleSystem | undefined;
    // 831 obf: bootstrap.nf._fux
    lightSources: PointLightList | undefined;
    // 831 obf: bootstrap.nf._fuz
    field_3558: boolean;
    // 831 obf: bootstrap.nf._jvn
    field_3759: unknown;
    // 831 obf: bootstrap.on._fxa
    method_181!: typeof Entity.prototype.method_181;
    // 831 obf: bootstrap.on._fwc
    field_1020!: number;
    // 831 obf: bootstrap.on._fzj
    method_1672!: typeof Entity.prototype.method_1672;
    // 831 obf: bootstrap.on._fwu
    method_1290!: typeof Entity.prototype.method_1290;
    // 831 obf: bootstrap.on._fww
    method_645!: typeof Entity.prototype.method_645;
    // 831 obf: bootstrap.on._fwy
    method_1636!: typeof Entity.prototype.method_1636;
    // 831 obf: bootstrap.on._fxc
    method_1637!: typeof Entity.prototype.method_1637;
    // 831 obf: bootstrap.on._fxd
    method_1638!: typeof Entity.prototype.method_1638;
    // 831 obf: bootstrap.on._fxf
    method_1639!: typeof Entity.prototype.method_1639;
    // 831 obf: bootstrap.on._fxg
    method_1640!: typeof Entity.prototype.method_1640;
    // 831 obf: bootstrap.on._fxh
    method_1641!: typeof Entity.prototype.method_1641;
    // 831 obf: bootstrap.on._fxi
    method_1642!: typeof Entity.prototype.method_1642;
    // 831 obf: bootstrap.on._fxk
    method_1643!: typeof Entity.prototype.method_1643;
    // 831 obf: bootstrap.on._fxm
    method_1644!: typeof Entity.prototype.method_1644;
    // 831 obf: bootstrap.on._fxo
    method_1645!: typeof Entity.prototype.method_1645;
    // 831 obf: bootstrap.on._fxp
    method_1646!: typeof Entity.prototype.method_1646;
    // 831 obf: bootstrap.on._fxr
    method_1647!: typeof Entity.prototype.method_1647;
    // 831 obf: bootstrap.on._fxt
    method_1648!: typeof Entity.prototype.method_1648;
    // 831 obf: bootstrap.on._fxu
    method_1024!: typeof Entity.prototype.method_1024;
    // 831 obf: bootstrap.on._fxv
    method_1649!: typeof Entity.prototype.method_1649;
    // 831 obf: bootstrap.on._fxx
    method_1635!: typeof Entity.prototype.method_1635;
    // 831 obf: bootstrap.on._fxy
    method_1650!: typeof Entity.prototype.method_1650;
    // 831 obf: bootstrap.on._fxz
    method_1651!: typeof Entity.prototype.method_1651;
    // 831 obf: bootstrap.on._fya
    method_1652!: typeof Entity.prototype.method_1652;
    // 831 obf: bootstrap.on._fyb
    method_1653!: typeof Entity.prototype.method_1653;
    // 831 obf: bootstrap.on._fyd
    method_1654!: typeof Entity.prototype.method_1654;
    // 831 obf: bootstrap.on._bdx
    method_942!: typeof Entity.prototype.method_942;
    // 831 obf: bootstrap.on.getWorldPosition
    getWorldPosition!: typeof Entity.prototype.getWorldPosition;
    // 831 obf: bootstrap.on._fyf
    method_1655!: typeof Entity.prototype.method_1655;
    // 831 obf: bootstrap.on._fyh
    method_1656!: typeof Entity.prototype.method_1656;
    // 831 obf: bootstrap.on._fyi
    method_1658!: typeof Entity.prototype.method_1658;
    // 831 obf: bootstrap.on._fyl
    method_1659!: typeof Entity.prototype.method_1659;
    // 831 obf: bootstrap.on._fym
    method_1660!: typeof Entity.prototype.method_1660;
    // 831 obf: bootstrap.on._fyo
    method_1661!: typeof Entity.prototype.method_1661;
    // 831 obf: bootstrap.on._fyq
    method_1662!: typeof Entity.prototype.method_1662;
    // 831 obf: bootstrap.on._fys
    method_1663!: typeof Entity.prototype.method_1663;
    // 831 obf: bootstrap.on._fyu
    method_1664!: typeof Entity.prototype.method_1664;
    // 831 obf: bootstrap.on._fyw
    method_1665!: typeof Entity.prototype.method_1665;
    // 831 obf: bootstrap.on._fyy
    method_1666!: typeof Entity.prototype.method_1666;
    // 831 obf: bootstrap.on._fza
    method_1667!: typeof Entity.prototype.method_1667;
    // 831 obf: bootstrap.on._fzd
    method_1668!: typeof Entity.prototype.method_1668;
    // 831 obf: bootstrap.on._fze
    method_1669!: typeof Entity.prototype.method_1669;
    // 831 obf: bootstrap.on._fzf
    method_1670!: typeof Entity.prototype.method_1670;
    // 831 obf: bootstrap.on._fzh
    method_1671!: typeof Entity.prototype.method_1671;
    // 831 obf: bootstrap.on._fzl
    method_1674!: typeof Entity.prototype.method_1674;
    // 831 obf: bootstrap.on._fzn
    method_1675!: typeof Entity.prototype.method_1675;
    // 831 obf: bootstrap.on._fzq
    method_1676!: typeof Entity.prototype.method_1676;
    // 831 obf: bootstrap.on._fzs
    method_1677!: typeof Entity.prototype.method_1677;
    // 831 obf: bootstrap.on.node
    node!: {
        method_1024: () => { getHeight: () => number };
        method_1649: (arg0: Float32Array<ArrayBufferLike>) => void;
        method_375: (arg0: unknown) => void;
        method_1678: () => Float32Array<ArrayBufferLike>;
    } | null;
    // 831 obf: bootstrap.on.parent
    parent!: { method_1648: unknown } | null;
    // 831 obf: bootstrap.on._fwd
    field_2156!: number;
    // 831 obf: bootstrap.on._fwe
    field_2157: { field_2158: unknown; field_2159: unknown }[] | undefined;
    // 831 obf: bootstrap.on.level
    level!: number;
    // 831 obf: bootstrap.on._fve
    field_2160: unknown;
    // 831 obf: bootstrap.on._cut
    world!: {
        method_1679: () => { method_1680: (arg0: number, arg1: number) => boolean };
        method_1681: () => { method_1682: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number };
    } | null;
    // 831 obf: bootstrap.on._fwg
    field_2161!: number;
    // 831 obf: bootstrap.on._fwi
    field_2162!: number;
    // 831 obf: bootstrap.on._fwj
    field_2163!: boolean;
    // 831 obf: bootstrap.on._fwk
    field_2164: unknown;
    // 831 obf: bootstrap.on._fwl
    field_2165!: boolean;
    // 831 obf: bootstrap.on._fwn
    field_2166!: number;
    // 831 obf: bootstrap.on._fyk
    field_2167: unknown;
    // 831 obf: bootstrap.on._fwp
    field_2168!: boolean;
    // 831 obf: bootstrap.on._fwq
    field_2169!: boolean;
    // 831 obf: bootstrap.on._fws
    field_2170!: boolean;

    // 831 obf: bootstrap.nf.<init>
    constructor(
        arg0: unknown,
        arg1: {
            // 831 obf: bootstrap._had
            method_1059: (arg0: GraphNode) => void;
        },
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: unknown,
        arg6: unknown,
        arg7: unknown,
        arg8: unknown,
        arg9: {
            field_3747: unknown;
            field_3748: number;
            field_3749: unknown;
            field_3750: unknown;
            field_3751: unknown;
            field_3752: unknown;
            field_3753: unknown;
            field_3754: unknown;
            field_3755: unknown;
            field_3756: unknown;
        }[],
        arg10: {
            bgsound_random: number[];
            field_3748: number;
            field_3749: unknown;
            field_3750: unknown;
            field_3751: unknown;
            field_3752: unknown;
            field_3753: unknown;
            field_3754: unknown;
            field_3755: unknown;
            field_3756: unknown;
            bgsound_mindelay: number;
            bgsound_maxdelay: number;
        }[],
        arg11: unknown,
        arg12: unknown,
        arg13: unknown
    );
    // 831 obf: bootstrap.nf.<init>
    constructor(
        arg0: unknown,
        arg1: {
            // 831 obf: bootstrap._had
            method_1059: (arg0: GraphNode) => void;
        },
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: unknown,
        arg6: unknown,
        arg7: unknown,
        arg8: typeof CombinedLocation.prototype.renderModel,
        arg9: {
            field_3747: unknown;
            field_3748: number;
            field_3749: unknown;
            field_3750: unknown;
            field_3751: unknown;
            field_3752: unknown;
            field_3753: unknown;
            field_3754: unknown;
            field_3755: unknown;
            field_3756: unknown;
        }[],
        arg10: {
            bgsound_random: number[];
            field_3748: number;
            field_3749: unknown;
            field_3750: unknown;
            field_3751: unknown;
            field_3752: unknown;
            field_3753: unknown;
            field_3754: unknown;
            field_3755: unknown;
            field_3756: unknown;
            bgsound_mindelay: number;
            bgsound_maxdelay: number;
        }[],
        arg11: unknown,
        arg12: unknown,
        arg13: typeof CombinedLocation.prototype.field_3738
    ) {
        this.field_1433 = mat3_.create();
        this.patchData = undefined;
        this.field_3738 = undefined;
        (this.field_3742 as number[] | Record<number, number>) = {};
        this.field_3743 = false;
        this.field_3744 = false;
        this.field_3745 = false;
        this.field_2292 = false;

        this.renderModel = null;
        this.field_3057 = 0;
        this.field_1353 = new Float32Array(4);
        this.field_1825 = undefined;
        this.lightSources = undefined;
        this.field_3558 = false;
        this.field_3759 = undefined;
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined || arg4 === undefined || arg5 === undefined || arg6 === undefined || arg7 === undefined || arg8 === undefined || arg9 === undefined) {
            throw new Error('323 ');
        }

        (
            BrowserRuntime.method_36 as (
                arg0: CombinedLocation,
                arg1_2: typeof Entity,
                arg2_2: typeof arg1,
                arg3_2: typeof arg2,
                arg4: typeof arg3,
                arg5: number,
                arg6: number
            ) => void
        )(this, Entity, arg1, arg2, arg3, EntityType.field_2083, -1);
        this.field_3737 = arg4;
        this.field_3736 = arg5;
        this.field_2114 = arg6;
        this.field_3543 = arg7;
        if (arg11 !== undefined) {
            this.lightSources = new (PointLightList as (new (arg0: typeof arg11) => PointLightList) & typeof PointLightList)(arg11);
        }
        this.renderModel = arg8;
        this.renderModel!.method_446();
        this.renderModel!.method_417();
        this.patchData = arg12;
        this.field_3738 = arg13;
        this.field_3746 = arg9;
        this.field_3757 = arg10;
        this.field_3758 = new Array<number>(arg10.length);
        for (let var1 = 0; var1 < this.field_3758.length; var1++) {
            this.field_3758[var1] = 0;
        }
        for (let var2 = 0; var2 < this.field_3738!.length; var2++) {
            const var3 = this.field_3738![var2];
            this.field_3742[var3.field_1504] = 0;
            if (!var3.field_2456) {
                var3.field_1497.translate((this.method_1290() as { method_1678: () => unknown }).method_1678());
                continue;
            }
            vec3.set(var3.field_3741 as unknown[], field_6295);
            (vec3.method_186 as ((arg0: typeof field_6295) => number[]) & typeof vec3.method_186)(field_6295);
            var3.field_1497.translate(field_6295);
            quat4.method_605(field_6298, (-var3.angle * Math.PI) / 2, field_6297);
            quat4.method_366(field_6297, field_6299);
            var3.field_1497.transform(field_6299);
            const var4 = new GraphNode();
            arg1.method_1059(var4);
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
                var3.field_2379,
                var3.field_2380,
                var3.field_2934,
                var3.field_2381,
                var3.angle,
                var3.field_3543,
                var3.field_3735,
                var3.field_1497
            );
            var3.entity = var5;
            var4.method_1892((var3.angle * Math.PI) / 2);
            var4.method_1823(var3.field_3741);
            var4.method_1886(var5);
        }
        this.method_1649(AABB(this.renderModel!.method_1024()));
        this.method_1650(true);
        if (this.renderModel!.method_1027() !== undefined) {
            if (this.field_1825 === undefined) {
                this.field_1825 = new ParticleSystem({ field_936: arg0 });
            }
        } else if (this.field_1825 !== undefined) {
            (this.field_1825 as { method_420: () => void }).method_420();
            this.field_1825 = undefined;
        }

        this.field_3057 = Date.now();
        this.field_1353[3] = -1;
    }

    // 831 obf: bootstrap.nf._je
    method_420(): void {
        this.renderModel!.method_418();
        this.renderModel = null;
        this.method_1674();
        if (this.field_1825 !== undefined) {
            this.field_1825.method_420();
            this.field_1825 = undefined;
        }
    }

    // 831 obf: bootstrap.nf._jvw
    method_3372(
        arg0: {
            // 831 obf: bootstrap._nte
            field_1504: number;
            // 831 obf: bootstrap._fdt
            entity?: CombinedLocationSection;
        },
        arg1: number
    ): void {
        if ((this.field_3742[arg0.field_1504] & arg1) === 0) {
            this.field_3742[arg0.field_1504] |= arg1;
            if (arg0.entity !== undefined) {
                if ((arg1 & field_6302) !== 0) {
                    arg0.entity.method_3094();
                } else if ((arg1 & ~field_6302) !== 0) {
                    arg0.entity.hide();
                }
            }
        }
    }

    // 831 obf: bootstrap.nf._jvx
    method_3373(
        arg0: {
            // 831 obf: bootstrap._nte
            field_1504: number;
            // 831 obf: bootstrap._fdt
            entity?: CombinedLocationSection;
        },
        arg1: number
    ): void {
        if ((this.field_3742[arg0.field_1504] & arg1) !== 0) {
            this.field_3742[arg0.field_1504] &= ~arg1;
            if (arg0.entity !== undefined) {
                if ((arg1 & field_6302) !== 0) {
                    arg0.entity.method_3095();
                } else if ((arg1 & ~field_6302) !== 0) {
                    arg0.entity.method_3093();
                }
            }
        }
    }

    // 831 obf: bootstrap.nf._jvy
    method_3374(arg0: number, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown): boolean {
        for (let var1 = 0; var1 < this.field_3738!.length; var1++) {
            const var2 = this.field_3738![var1];
            if (!var2.field_2456) {
                continue;
            }
            if (!var2.entity.method_2252() && (arg0 === -1 || var2.field_2378 === arg0) && var2.level === arg1 && var2.field_2379 === arg2 && var2.field_2380 === arg3 && var2.field_2381 === arg4) {
                this.method_3372(var2, field_6300);
                this.field_3743 = true;
                return true;
            }
        }
        return false;
    }

    // 831 obf: bootstrap.nf._jwa
    method_3375(arg0: number, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown): CombinedLocationSection | undefined {
        this.field_3743 = false;
        let var1: CombinedLocationSection | undefined = undefined;
        for (let var2 = 0; var2 < this.field_3738!.length; var2++) {
            const var3 = this.field_3738![var2];
            if (!var3.field_2456) {
                continue;
            }
            if (var3.entity.method_2252() && (arg0 === -1 || var3.field_2378 === arg0) && var3.level === arg1 && var3.field_2379 === arg2 && var3.field_2380 === arg3 && var3.field_2381 === arg4) {
                if ((this.field_3742[var3.field_1504] & field_6300) === field_6300) {
                    this.method_3373(var3, field_6300);
                    var1 = var3.entity;
                }
            } else if ((this.field_3742[var3.field_1504] & field_6300) === field_6300) {
                this.field_3743 = true;
            }
        }
        return var1;
    }

    // 831 obf: bootstrap.nf._jwc
    method_3376(
        arg0: CoordFine,
        arg1: {
            // 831 obf: bootstrap._gzb
            field_1920: ArrayLike<number>;
        }
    ): void {
        this.field_3743 = false;
        for (let var1 = 0; var1 < this.field_3738!.length; var1++) {
            const var2 = this.field_3738![var1];
            if (!var2.field_2456) {
                continue;
            }
            (var2.entity.method_1290() as { method_375: (arg0: Float32Array<ArrayBufferLike>) => void }).method_375(field_6295);
            if (field_6295[0] >= arg0.field_1920[0] && field_6295[0] <= arg1.field_1920[0] && field_6295[2] >= arg0.field_1920[2] && field_6295[2] <= arg1.field_1920[2] && var2.level === arg0.level) {
                this.method_3373(var2, field_6300);
            } else if ((this.field_3742[var2.field_1504] & field_6300) === field_6300) {
                this.field_3743 = true;
            }
        }
    }

    // 831 obf: bootstrap.nf._jwe
    method_3377(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): CombinedLocationSection | undefined {
        for (let var1 = 0; var1 < this.field_3738!.length; var1++) {
            const var2 = this.field_3738![var1];
            if (!var2.field_2456) {
                continue;
            }
            if (var2.level === arg0 && var2.field_2379 === arg1 && var2.field_2380 === arg2 && var2.field_2381 === arg3) {
                return var2.entity;
            }
        }
        return undefined;
    }

    // 831 obf: bootstrap.nf._jwg
    method_3378(): void {
        for (let var1 = 0; var1 < this.field_3738!.length; var1++) {
            if (this.field_3738![var1].field_3739) {
                this.method_3372(this.field_3738![var1], field_6301);
            }
        }
        this.field_3744 = true;
    }

    // 831 obf: bootstrap.nf._jwh
    method_3379(): void {
        for (let var1 = 0; var1 < this.field_3738!.length; var1++) {
            if (this.field_3738![var1].field_3739) {
                this.method_3373(this.field_3738![var1], field_6301);
            }
        }
        this.field_3744 = false;
    }

    // 831 obf: bootstrap.nf._fwb
    method_2874(
        arg0: unknown,
        arg1: number[] | Float32Array<ArrayBufferLike>,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: unknown
    ): void {
        mat4.method_370(arg1, this.field_1433);
        const var1 = arg5;
        if (var1 !== MapConstants.field_649 || this.field_3745) {
            for (let var2 = 0; var2 < this.field_3738!.length; var2++) {
                if (this.field_3738![var2].field_2160 !== undefined) {
                    if (LinkMapConstants.method_1181(this.field_3738![var2].field_3740, this.field_3738![var2].field_2160, var1)) {
                        this.method_3372(this.field_3738![var2], field_6302);
                        this.field_3745 = true;
                    } else {
                        this.method_3373(this.field_3738![var2], field_6302);
                    }
                }
            }
            if (var1 === MapConstants.field_649) {
                this.field_3745 = false;
            }
        }
        this.field_3759 = undefined;
        if (this.field_3743 || this.field_3744 || this.field_3745) {
            this.field_3759 = this.field_3742;
        }
    }

    // 831 obf: bootstrap.nf._ja
    method_1369(
        arg0: unknown,
        arg1: number[] | Float32Array<ArrayBufferLike>,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown
    ): void | undefined;
    method_1369(
        this: CombinedLocation,
        arg0: unknown,
        arg1: number[] | Float32Array<ArrayBufferLike>,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown
    ): void | undefined {
        if (this.method_1658(arg0)) {
            for (let var1 = 0; var1 < this.field_3757.length; var1++) {
                --this.field_3758[var1];
            }
            mat4.method_370(arg1, this.field_1433);
            if (this.field_1353 !== undefined && this.field_1353[3] < 0) {
                this.field_1353[3] = (Date.now() - this.field_3057) / 1e3 - 1;
                if (this.field_1353[3] >= 0) {
                    this.field_1353 = undefined;
                }
            }
            this.method_1657();
            this.method_1660(true);
        } else if (!this.method_1659()) {
            return;
        }

        if (ReflectionManager.method_914()) {
            if (this.field_3543) {
                this.method_1662(false);
                return;
            }
            if (!this.field_2292) {
                this.field_2292 = (this.method_1641() as { method_1872: (arg0: CombinedLocation) => boolean }).method_1872(this);
            }
            if (!this.method_1663()) {
                this.method_1662(false);
                return;
            }
        }
        const var2 = EffectManager.method_758();
        const var3 = var2!.method_356(EffectId.field_645);
        if (var3) {
            const var4 = var2!.method_144(EffectId.field_645);
            if (!this.field_2114 || this.method_1643() > LODLevel.field_891 || var4.method_534() < var4.field_1112) {
                this.method_1662(false);
                return;
            }
        }
        const var5 = var2!.method_356(EffectId.field_644);
        if (var5) {
            if (!this.field_2114) {
                this.method_1662(false);
                return;
            }
        }
        const var6 = var2!.method_356(EffectId.field_656);
        if (var6) {
            if (!this.field_2114) {
                this.method_1662(false);
                return;
            }
        }
        const var7 = var2!.method_144(EffectId.field_643);
        this.field_3558 = this.lightSources !== undefined && var7.isEnabled() && !var3;
        if (this.field_3558) {
            const var8 = this.lightSources!.getRecents();
            for (let var9 = 0; var9 < var8.length; var9++) {
                (var8[var9] as { method_1367: (arg0: unknown, arg1: boolean) => void }).method_1367(arg4, false);
            }
        }
        let var10 = MapConstants.field_649;
        if (!var3 && !ReflectionManager.method_914()) {
            var10 = (this.method_1641() as { method_2834: () => number }).method_2834();
        }
        if (var10 !== MapConstants.field_649 || this.field_3745) {
            for (let var11 = 0; var11 < this.field_3738!.length; var11++) {
                if (this.field_3738![var11].field_2160 !== undefined) {
                    if (LinkMapConstants.method_1181(this.field_3738![var11].field_3740, this.field_3738![var11].field_2160, var10)) {
                        this.method_3372(this.field_3738![var11], field_6302);
                        this.field_3745 = true;
                    } else {
                        this.method_3373(this.field_3738![var11], field_6302);
                    }
                }
            }
            if (var10 === MapConstants.field_649) {
                this.field_3745 = false;
            }
        }
        this.field_3759 = undefined;
        if (this.field_3743 || this.field_3744 || this.field_3745) {
            this.field_3759 = this.field_3742;
        }
        this.method_1662(true);
    }

    // 831 obf: bootstrap.nf._jc
    method_1657(): void | undefined {
        if (this.field_1353 !== undefined && this.field_1353[3] < 0) {
            this.method_1656(DrawableSortFlags.field_1834);
            return;
        }
        let var1 = 0;
        if (this.field_3736) {
            var1 |= DrawableSortFlags.field_1833;
        }
        if (this.field_3737) {
            var1 |= DrawableSortFlags.field_1831;
        }
        if (this.field_1825 !== undefined) {
            var1 |= DrawableSortFlags.field_1833;
        }
        this.method_1656(var1);
    }

    // 831 obf: bootstrap.nf._drd
    intersectLine(
        arg0: unknown,
        arg1: unknown,
        arg2: {
            // 831 obf: bootstrap._ltw
            field_3536: unknown;
        }
    ): boolean;

    // 831 obf: bootstrap.nf._drd
    intersectLine(
        arg0: unknown,
        arg1: unknown,
        arg2: {
            // 831 obf: bootstrap._ltw
            field_3536: unknown;
        }
    ): unknown {
        const var1 = arg2.field_3536;
        let var2 = (this.method_1290() as { method_1821: () => unknown }).method_1821();
        const var3 = (var2 as { intersectLine: (arg0: unknown, arg1: unknown) => unknown }).intersectLine(arg0, arg1);
        if (!var3 || var1 === undefined) {
            return var3;
        }
        for (let var4 = 0; var4 < this.field_3738!.length; var4++) {
            const var5 = this.field_3738![var4];
            if (var5.field_2160 === undefined || var1! > var5.field_2160!) {
                continue;
            }
            if (var5.entity !== undefined) {
                var2 = (var5.entity.method_1290() as { method_1821: () => unknown }).method_1821();
            } else {
                var2 = var5.field_1497;
            }
            if ((var2 as { intersectLine: (arg0: unknown, arg1: unknown) => unknown }).intersectLine(arg0, arg1)) {
                return true;
            }
        }
        return false;
    }

    // 831 obf: bootstrap.nf._it
    method_569(arg0: DrawableQueueManager, arg1: unknown, arg2: unknown, arg3: unknown, arg4?: number): void {
        const var1 = EffectManager.method_758();
        const var2 = var1!.method_356(EffectId.field_645);
        const var3 = var1!.method_144(EffectId.field_643);
        const var4 = (this.method_1641() as { method_2835: () => number }).method_2835();
        const var5 = this.method_1643() >= LODLevel.field_891;
        if (this.field_3558) {
            (var3 as { method_505: (arg0: PointLightList | undefined) => void }).method_505(this.lightSources);
        }
        arg0.setDrawGathering(RenderPassType.field_644, this.field_2114);
        arg0.setDrawGathering(RenderPassType.field_656, this.field_2114);
        (
            this.renderModel!.method_569 as (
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
        )(arg0, arg3, arg1, arg2, this.field_1433, null, var5, arg4!, this.field_1353, this.method_1637() >= var4, this.field_3759);
        if (this.field_1825 !== undefined && !var2 && !ReflectionManager.method_914() && (arg4 === undefined || arg4 === AlphaMode.field_1161)) {
            (this.renderModel!.method_1051 as (arg0: ParticleSystem, arg1: typeof arg2, arg2_2: undefined, arg3: unknown) => void)(
                this.field_1825,
                arg2,
                undefined,
                this.field_3759
            );
            this.field_1825.method_569(arg0, arg1);
        }
        arg0.decreaseDrawCount(RenderPassType.field_656);
        arg0.decreaseDrawCount(RenderPassType.field_644);
        if (this.field_3558) {
            var3.method_506();
        }
    }

    // 831 obf: bootstrap.nf._cap
    method_2590(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): void {
        const var1 = true;
        const var2 = false;
        const var3 = false;
        (
            this.renderModel!.method_844 as (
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
        )(arg2, arg0, arg1, this.field_1433, null, var1, arg3, undefined, var3, this.field_3759);
    }

    // 831 obf: bootstrap.nf._iv
    mainDraw(arg0: unknown, arg1: unknown, arg2: unknown, arg3?: number): void {
        const var1 = EffectManager.method_758();
        const var2 = var1!.method_356(EffectId.field_645);
        const var3 = var1!.method_144(EffectId.field_643);
        const var4 = (this.method_1641() as { method_2835: () => number }).method_2835();
        const var5 = this.method_1643() >= LODLevel.field_891;
        if (this.field_3558) {
            (var3 as { method_505: (arg0: PointLightList | undefined) => void }).method_505(this.lightSources);
        }
        (
            this.renderModel!.method_844 as (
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
        )(arg2, arg0, arg1, this.field_1433, null, var5, arg3, this.field_1353, this.method_1637() >= var4, this.field_3759);
        if (this.field_1825 !== undefined && !var2 && !ReflectionManager.method_914() && (arg3 === undefined || arg3 === AlphaMode.field_1161)) {
            (this.renderModel!.method_1051 as (arg0: ParticleSystem, arg1_2: typeof arg1, arg2: undefined, arg3: unknown) => void)(
                this.field_1825,
                arg1,
                undefined,
                this.field_3759
            );
            (this.field_1825.mainDraw as ((arg0_2: typeof arg0) => void) & typeof this.field_1825.mainDraw)(arg0);
        }
        if (this.field_3558) {
            var3.method_506();
        }
    }

    // 831 obf: bootstrap.nf._jm
    method_1673(): void;
    method_1673(this: CombinedLocation): void {
        let var1:
            | {
                  // 831 obf: bootstrap._qgw
                  method_1233: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;

                  // 831 obf: bootstrap.start
                  start: () => void;
              }
            | undefined;

        this.method_1675();
        for (let var2 = 0; var2 < this.field_3746.length; var2++) {
            const var3 = this.field_3746[var2];
            if (this.method_1676(var3.field_3747)) {
                continue;
            }
            (var1 as
                | {
                      // 831 obf: bootstrap._qgw
                      method_1233: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;

                      // 831 obf: bootstrap.start
                      start: () => void;
                  }
                | { method_1210: () => number }
                | undefined) = (
                SoundSystem.method_1478 as ((
                    arg0: number,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: CombinedLocation,
                    arg6: unknown,
                    arg7: { field_1759: number; maxDistance: number },
                    arg8: unknown,
                    arg9: number
                ) => { method_1210: () => number } | undefined) &
                    typeof SoundSystem.method_1478
            )(
                SoundType.field_1694,
                var3.field_3747 as number,
                -1,
                var3.field_3748,
                SubBussType.field_1918,
                this,
                var3.field_3749,
                {
                    field_1759: 0,
                    maxDistance: (var3.field_3750 as number) + (var3.field_3751 as number)
                },
                var3.field_3752,
                this.method_1637()
            );
            if (var1 !== undefined) {
                var1.method_1233(var3.field_3753, var3.field_3754, var3.field_3755, var3.field_3756);
                var1.start();
                this.method_1677(var1, var3.field_3747);
            }
        }
        for (let var4 = 0; var4 < this.field_3757.length; var4++) {
            const var5 = this.field_3757[var4];
            if (var5 === undefined || this.field_3758[var4] > 0) {
                continue;
            }
            const var6 = this.field_3757[var4].bgsound_random;
            if (var6 !== undefined && var6.length > 0) {
                let var7 = true;
                for (let var8 = 0; var8 < var6.length; var8++) {
                    if (this.method_1676(var6[var8])) {
                        var7 = false;
                        break;
                    }
                }
                if (var7) {
                    const var9 = var6[Math.floor(Math.random() * var6.length)];
                    if (var9 >= 0) {
                        (var1 as
                            | {
                                  // 831 obf: bootstrap._qgw
                                  method_1233: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;

                                  // 831 obf: bootstrap.start
                                  start: () => void;
                              }
                            | { method_1210: () => number }
                            | undefined) = (
                            SoundSystem.method_1478 as ((
                                arg0: number,
                                arg1: number,
                                arg2: number,
                                arg3: number,
                                arg4: number,
                                arg5: CombinedLocation,
                                arg6: number,
                                arg7: { field_1759: number; maxDistance: number },
                                arg8: unknown,
                                arg9: number
                            ) => { method_1210: () => number } | undefined) &
                                typeof SoundSystem.method_1478
                        )(
                            SoundType.field_1695,
                            var9,
                            0,
                            var5.field_3748,
                            SubBussType.field_1917,
                            this,
                            var5.field_3749 as number,
                            {
                                field_1759: 0,
                                maxDistance: (var5.field_3750 as number) + (var5.field_3751 as number)
                            },
                            var5.field_3752,
                            this.method_1637()
                        );
                        if (var1 !== undefined) {
                            var1.method_1233(var5.field_3753, var5.field_3754, var5.field_3755, var5.field_3756);
                            var1.start();
                            this.method_1677(var1, var9);
                            const var10 = var5.bgsound_mindelay;
                            const var11 = var5.bgsound_maxdelay;
                            this.field_3758[var4] = Math.floor(var10 + Math.random() * (var11 - var10));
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
        Object.defineProperty(this.prototype, 'field_62', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
