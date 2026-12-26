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

// Candidate method: _doj = intersectLine
// Candidate method: _il = gatherDrawCommands
// Candidate method: _it = destroy

// 783 obf: bootstrap.vg.f
const field_5417 = vec3.create();
// 783 obf: bootstrap.vg.a
const field_5418 = AABB(new Float32Array(3), new Float32Array(3));
// 783 obf: bootstrap.vg.e
const field_5419 = quat4.create();
// 783 obf: bootstrap.vg.d
const field_5420 = [0, 1, 0];
// 783 obf: bootstrap.vg.c
const field_5421 = mat4.create();
// 783 obf: bootstrap.vg.b
const field_5422 = 1;
// 783 obf: bootstrap.vg.h
const field_5423 = 2;
// 783 obf: bootstrap.vg.i
const field_5424 = 4;
// 783 obf: bootstrap.vg
export class CombinedLocation {
    // 783 obf: bootstrap.vg._jit
    field_2340: unknown;
    // 783 obf: bootstrap.vg._jir
    field_2341: unknown;
    // 783 obf: bootstrap.vg._gzy
    field_2342: unknown;
    // 783 obf: bootstrap.vg._dtd
    field_2309: unknown;
    // 783 obf: bootstrap.vg._bqh
    field_1249: Float32Array;
    // 783 obf: bootstrap.vg._bzf
    patchData: unknown;
    // 783 obf: bootstrap.vg._jig
    field_2343:
        | {
              field_2344: unknown;
              field_1663: unknown;
              field_2345: unknown;
              field_1396: number;
              field_1856: unknown;
              field_1385: { translate: (arg0: unknown) => void; transform: (arg0: Float32Array) => void };
              field_2346: unknown;
              angle: number;
              level: unknown;
              field_2347: unknown;
              field_2348: unknown;
              field_2307: unknown;
              field_2308: unknown;
              field_2309: unknown;
              field_2310: unknown;
              entity: CombinedLocationSection;
              field_2349: number;
          }[]
        | undefined;
    // 783 obf: bootstrap.vg._jii
    field_2350!: number[];
    // 783 obf: bootstrap.vg._jij
    field_2351: boolean;
    // 783 obf: bootstrap.vg._jil
    field_2352: boolean;
    // 783 obf: bootstrap.vg._jim
    field_2353: boolean;
    // 783 obf: bootstrap.vg._fnr
    field_2354: boolean;
    // 783 obf: bootstrap.vg._jiv
    field_2355: {
        field_2356: unknown;
        field_2357: number;
        field_2358: unknown;
        field_2359: unknown;
        field_2360: unknown;
        field_2361: unknown;
        field_2362: unknown;
        field_2363: unknown;
        field_2364: unknown;
        field_2365: unknown;
    }[];
    // 783 obf: bootstrap.vg._jiw
    field_2366: {
        bgsound_random: number[];
        field_2357: number;
        field_2358: unknown;
        field_2359: unknown;
        field_2360: unknown;
        field_2361: unknown;
        field_2362: unknown;
        field_2363: unknown;
        field_2364: unknown;
        field_2365: unknown;
        bgsound_mindelay: number;
        bgsound_maxdelay: number;
    }[];
    // 783 obf: bootstrap.vg._jiy
    field_2367: number[];
    // 783 obf: bootstrap.vg._nj
    renderModel: {
        method_184: () => void;
        method_65: () => void;
        method_1287: () => Float32Array;
        method_1290: () => unknown;
        method_66: () => void;
        method_1009: (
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
        method_1314: (arg0: ParticleSystem | undefined, arg1: unknown, arg2: number | undefined, arg3: undefined) => void;
        method_1120: (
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
    // 783 obf: bootstrap.vg._bzh
    field_2368: number;
    // 783 obf: bootstrap.vg._bqj
    field_1250: Float32Array | undefined;
    // 783 obf: bootstrap.vg._jin
    field_2333: ParticleSystem | undefined;
    // 783 obf: bootstrap.vg._foe
    lightSources: PointLightList | undefined;
    // 783 obf: bootstrap.vg._fog
    field_2369: boolean;
    // 783 obf: bootstrap.vg._jip
    field_2370: unknown;
    // 783 obf: bootstrap.sx._fqh
    method_53!: typeof Entity.prototype.method_53;
    // 783 obf: bootstrap.sx._fpn
    field_83!: number;
    // 783 obf: bootstrap.sx._fqd
    method_1337!: typeof Entity.prototype.method_1337;
    // 783 obf: bootstrap.sx._fqf
    method_1458!: typeof Entity.prototype.method_1458;
    // 783 obf: bootstrap.sx._fqg
    method_1445!: typeof Entity.prototype.method_1445;
    // 783 obf: bootstrap.sx._fqj
    method_1628!: typeof Entity.prototype.method_1628;
    // 783 obf: bootstrap.sx._fqk
    method_1629!: typeof Entity.prototype.method_1629;
    // 783 obf: bootstrap.sx._fql
    method_1630!: typeof Entity.prototype.method_1630;
    // 783 obf: bootstrap.sx._fqn
    method_1631!: typeof Entity.prototype.method_1631;
    // 783 obf: bootstrap.sx._fqo
    method_1632!: typeof Entity.prototype.method_1632;
    // 783 obf: bootstrap.sx._fqq
    method_1633!: typeof Entity.prototype.method_1633;
    // 783 obf: bootstrap.sx._fqs
    method_1634!: typeof Entity.prototype.method_1634;
    // 783 obf: bootstrap.sx._fqt
    method_1635!: typeof Entity.prototype.method_1635;
    // 783 obf: bootstrap.sx._fqv
    method_1636!: typeof Entity.prototype.method_1636;
    // 783 obf: bootstrap.sx._fqw
    method_1637!: typeof Entity.prototype.method_1637;
    // 783 obf: bootstrap.sx._fqx
    method_1638!: typeof Entity.prototype.method_1638;
    // 783 obf: bootstrap.sx._fqz
    method_1639!: typeof Entity.prototype.method_1639;
    // 783 obf: bootstrap.sx._frb
    method_1287!: typeof Entity.prototype.method_1287;
    // 783 obf: bootstrap.sx._frd
    method_1437!: typeof Entity.prototype.method_1437;
    // 783 obf: bootstrap.sx._frf
    method_1434!: typeof Entity.prototype.method_1434;
    // 783 obf: bootstrap.sx._frg
    method_1640!: typeof Entity.prototype.method_1640;
    // 783 obf: bootstrap.sx._frh
    method_1641!: typeof Entity.prototype.method_1641;
    // 783 obf: bootstrap.sx._fri
    method_1642!: typeof Entity.prototype.method_1642;
    // 783 obf: bootstrap.sx._frk
    method_1643!: typeof Entity.prototype.method_1643;
    // 783 obf: bootstrap.sx._frm
    method_1644!: typeof Entity.prototype.method_1644;
    // 783 obf: bootstrap.sx._bda
    method_745!: typeof Entity.prototype.method_745;
    // 783 obf: bootstrap.sx.getWorldPosition
    getWorldPosition!: typeof Entity.prototype.getWorldPosition;
    // 783 obf: bootstrap.sx._frn
    method_1645!: typeof Entity.prototype.method_1645;
    // 783 obf: bootstrap.sx._fro
    method_1646!: typeof Entity.prototype.method_1646;
    // 783 obf: bootstrap.sx._frq
    method_1649!: typeof Entity.prototype.method_1649;
    // 783 obf: bootstrap.sx._frt
    method_1650!: typeof Entity.prototype.method_1650;
    // 783 obf: bootstrap.sx._fru
    method_1651!: typeof Entity.prototype.method_1651;
    // 783 obf: bootstrap.sx._frv
    method_1652!: typeof Entity.prototype.method_1652;
    // 783 obf: bootstrap.sx._frw
    method_1653!: typeof Entity.prototype.method_1653;
    // 783 obf: bootstrap.sx._fry
    method_1654!: typeof Entity.prototype.method_1654;
    // 783 obf: bootstrap.sx._frz
    method_1655!: typeof Entity.prototype.method_1655;
    // 783 obf: bootstrap.sx._fsb
    method_1656!: typeof Entity.prototype.method_1656;
    // 783 obf: bootstrap.sx._fsc
    method_1657!: typeof Entity.prototype.method_1657;
    // 783 obf: bootstrap.sx._fsd
    method_1658!: typeof Entity.prototype.method_1658;
    // 783 obf: bootstrap.sx._fsg
    method_1659!: typeof Entity.prototype.method_1659;
    // 783 obf: bootstrap.sx._fsi
    method_1660!: typeof Entity.prototype.method_1660;
    // 783 obf: bootstrap.sx._fsj
    method_1661!: typeof Entity.prototype.method_1661;
    // 783 obf: bootstrap.sx._fsk
    method_1662!: typeof Entity.prototype.method_1662;
    // 783 obf: bootstrap.sx._fsm
    method_1663!: typeof Entity.prototype.method_1663;
    // 783 obf: bootstrap.sx._fso
    method_1665!: typeof Entity.prototype.method_1665;
    // 783 obf: bootstrap.sx._fsq
    method_1666!: typeof Entity.prototype.method_1666;
    // 783 obf: bootstrap.sx._fss
    method_1667!: typeof Entity.prototype.method_1667;
    // 783 obf: bootstrap.sx._fst
    method_1668!: typeof Entity.prototype.method_1668;
    // 783 obf: bootstrap.sx.node
    node!: {
        method_1287: () => { getHeight: () => number };
        method_1437: (arg0: Float32Array<ArrayBufferLike>) => void;
        method_615: (arg0: unknown) => void;
        method_1432: () => Float32Array<ArrayBufferLike>;
    } | null;
    // 783 obf: bootstrap.sx.parent
    parent!: { method_1639: unknown } | null;
    // 783 obf: bootstrap.sx._fpp
    field_1659!: number;
    // 783 obf: bootstrap.sx._fpq
    field_1660: { field_1661: unknown; field_1662: unknown }[] | undefined;
    // 783 obf: bootstrap.sx.level
    level!: number;
    // 783 obf: bootstrap.sx._fol
    field_1663: unknown;
    // 783 obf: bootstrap.sx._csr
    world!: {
        method_1669: () => { method_1670: (arg0: number, arg1: number) => boolean };
        method_1671: () => { method_1672: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number };
    } | null;
    // 783 obf: bootstrap.sx._fpr
    field_1664!: number;
    // 783 obf: bootstrap.sx._fpt
    field_1665!: number;
    // 783 obf: bootstrap.sx._fpu
    field_1666!: boolean;
    // 783 obf: bootstrap.sx._fpv
    field_1667: unknown;
    // 783 obf: bootstrap.sx._fpx
    field_1668!: boolean;
    // 783 obf: bootstrap.sx._fpy
    field_1669!: number;
    // 783 obf: bootstrap.sx._frr
    field_1670: unknown;
    // 783 obf: bootstrap.sx._fpz
    field_1671!: boolean;
    // 783 obf: bootstrap.sx._fqb
    field_1672!: boolean;
    // 783 obf: bootstrap.sx._fqc
    field_1673!: boolean;

    // 783 obf: bootstrap.vg.<init>
    constructor(
        arg0: unknown,
        arg1: {
            // 783 obf: bootstrap._gri
            method_1444: (arg0: GraphNode) => void;
        },
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: unknown,
        arg6: unknown,
        arg7: unknown,
        arg8: unknown,
        arg9: {
            field_2356: unknown;
            field_2357: number;
            field_2358: unknown;
            field_2359: unknown;
            field_2360: unknown;
            field_2361: unknown;
            field_2362: unknown;
            field_2363: unknown;
            field_2364: unknown;
            field_2365: unknown;
        }[],
        arg10: {
            bgsound_random: number[];
            field_2357: number;
            field_2358: unknown;
            field_2359: unknown;
            field_2360: unknown;
            field_2361: unknown;
            field_2362: unknown;
            field_2363: unknown;
            field_2364: unknown;
            field_2365: unknown;
            bgsound_mindelay: number;
            bgsound_maxdelay: number;
        }[],
        arg11: unknown,
        arg12: unknown,
        arg13: unknown
    );
    // 783 obf: bootstrap.vg.<init>
    constructor(
        arg0: unknown,
        arg1: {
            // 783 obf: bootstrap._gri
            method_1444: (arg0: GraphNode) => void;
        },
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: unknown,
        arg6: unknown,
        arg7: unknown,
        arg8: typeof CombinedLocation.prototype.renderModel,
        arg9: {
            field_2356: unknown;
            field_2357: number;
            field_2358: unknown;
            field_2359: unknown;
            field_2360: unknown;
            field_2361: unknown;
            field_2362: unknown;
            field_2363: unknown;
            field_2364: unknown;
            field_2365: unknown;
        }[],
        arg10: {
            bgsound_random: number[];
            field_2357: number;
            field_2358: unknown;
            field_2359: unknown;
            field_2360: unknown;
            field_2361: unknown;
            field_2362: unknown;
            field_2363: unknown;
            field_2364: unknown;
            field_2365: unknown;
            bgsound_mindelay: number;
            bgsound_maxdelay: number;
        }[],
        arg11: unknown,
        arg12: unknown,
        arg13: typeof CombinedLocation.prototype.field_2343
    ) {
        this.field_1249 = mat3_.create();
        this.patchData = undefined;
        this.field_2343 = undefined;
        (this.field_2350 as number[] | Record<number, number>) = {};
        this.field_2351 = false;
        this.field_2352 = false;
        this.field_2353 = false;
        this.field_2354 = false;

        this.renderModel = null;
        this.field_2368 = 0;
        this.field_1250 = new Float32Array(4);
        this.field_2333 = undefined;
        this.lightSources = undefined;
        this.field_2369 = false;
        this.field_2370 = undefined;
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined || arg4 === undefined || arg5 === undefined || arg6 === undefined || arg7 === undefined || arg8 === undefined || arg9 === undefined) {
            throw new Error('1214 ');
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
        )(this, Entity, arg1, arg2, arg3, EntityType.field_2297, -1);
        this.field_2341 = arg4;
        this.field_2340 = arg5;
        this.field_2342 = arg6;
        this.field_2309 = arg7;
        if (arg11 !== undefined) {
            this.lightSources = new (PointLightList as (new (arg0: typeof arg11) => PointLightList) & typeof PointLightList)(arg11);
        }
        this.renderModel = arg8;
        this.renderModel!.method_184();
        this.renderModel!.method_65();
        this.patchData = arg12;
        this.field_2343 = arg13;
        this.field_2355 = arg9;
        this.field_2366 = arg10;
        this.field_2367 = new Array<number>(arg10.length);
        for (let var1 = 0; var1 < this.field_2367.length; var1++) {
            this.field_2367[var1] = 0;
        }
        for (let var2 = 0; var2 < this.field_2343!.length; var2++) {
            const var3 = this.field_2343![var2];
            this.field_2350[var3.field_1396] = 0;
            if (!var3.field_1856) {
                var3.field_1385.translate((this.method_1337() as { method_1432: () => unknown }).method_1432());
                continue;
            }
            vec3.set(var3.field_2346 as unknown[], field_5417);
            (vec3.method_599 as ((arg0: typeof field_5417) => number[]) & typeof vec3.method_599)(field_5417);
            var3.field_1385.translate(field_5417);
            quat4.method_626(field_5420, (-var3.angle * Math.PI) / 2, field_5419);
            quat4.method_592(field_5419, field_5421);
            var3.field_1385.transform(field_5421);
            const var4 = new GraphNode();
            arg1.method_1444(var4);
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
                var3.field_2347,
                var3.field_2348,
                var3.field_2307,
                var3.field_2308,
                var3.angle,
                var3.field_2309,
                var3.field_2310,
                var3.field_1385
            );
            var3.entity = var5;
            var4.method_1453((var3.angle * Math.PI) / 2);
            var4.method_1448(var3.field_2346);
            var4.method_1440(var5);
        }
        this.method_1437(AABB(this.renderModel!.method_1287()));
        this.method_1640(true);
        if (this.renderModel!.method_1290() !== undefined) {
            if (this.field_2333 === undefined) {
                this.field_2333 = new ParticleSystem({ field_159: arg0 });
            }
        } else if (this.field_2333 !== undefined) {
            (this.field_2333 as { method_68: () => void }).method_68();
            this.field_2333 = undefined;
        }

        this.field_2368 = Date.now();
        this.field_1250[3] = -1;
    }

    // 783 obf: bootstrap.vg._it
    method_68(): void {
        this.renderModel!.method_66();
        this.renderModel = null;
        this.method_1665();
        if (this.field_2333 !== undefined) {
            this.field_2333.method_68();
            this.field_2333 = undefined;
        }
    }

    // 783 obf: bootstrap.vg._jja
    method_2000(
        arg0: {
            // 783 obf: bootstrap._mxu
            field_1396: number;
            // 783 obf: bootstrap._exp
            entity?: CombinedLocationSection;
        },
        arg1: number
    ): void {
        if ((this.field_2350[arg0.field_1396] & arg1) === 0) {
            this.field_2350[arg0.field_1396] |= arg1;
            if (arg0.entity !== undefined) {
                if ((arg1 & field_5424) !== 0) {
                    arg0.entity.method_1959();
                } else if ((arg1 & ~field_5424) !== 0) {
                    arg0.entity.hide();
                }
            }
        }
    }

    // 783 obf: bootstrap.vg._jjb
    method_2001(
        arg0: {
            // 783 obf: bootstrap._mxu
            field_1396: number;
            // 783 obf: bootstrap._exp
            entity?: CombinedLocationSection;
        },
        arg1: number
    ): void {
        if ((this.field_2350[arg0.field_1396] & arg1) !== 0) {
            this.field_2350[arg0.field_1396] &= ~arg1;
            if (arg0.entity !== undefined) {
                if ((arg1 & field_5424) !== 0) {
                    arg0.entity.method_1960();
                } else if ((arg1 & ~field_5424) !== 0) {
                    arg0.entity.method_1958();
                }
            }
        }
    }

    // 783 obf: bootstrap.vg._jjd
    method_2002(arg0: number, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown): boolean {
        for (let var1 = 0; var1 < this.field_2343!.length; var1++) {
            const var2 = this.field_2343![var1];
            if (!var2.field_1856) {
                continue;
            }
            if (!var2.entity.method_219() && (arg0 === -1 || var2.field_2349 === arg0) && var2.level === arg1 && var2.field_2347 === arg2 && var2.field_2348 === arg3 && var2.field_2308 === arg4) {
                this.method_2000(var2, field_5422);
                this.field_2351 = true;
                return true;
            }
        }
        return false;
    }

    // 783 obf: bootstrap.vg._jje
    method_2003(arg0: number, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown): CombinedLocationSection | undefined {
        this.field_2351 = false;
        let var1: CombinedLocationSection | undefined = undefined;
        for (let var2 = 0; var2 < this.field_2343!.length; var2++) {
            const var3 = this.field_2343![var2];
            if (!var3.field_1856) {
                continue;
            }
            if (var3.entity.method_219() && (arg0 === -1 || var3.field_2349 === arg0) && var3.level === arg1 && var3.field_2347 === arg2 && var3.field_2348 === arg3 && var3.field_2308 === arg4) {
                if ((this.field_2350[var3.field_1396] & field_5422) === field_5422) {
                    this.method_2001(var3, field_5422);
                    var1 = var3.entity;
                }
            } else if ((this.field_2350[var3.field_1396] & field_5422) === field_5422) {
                this.field_2351 = true;
            }
        }
        return var1;
    }

    // 783 obf: bootstrap.vg._jjf
    method_2004(
        arg0: CoordFine,
        arg1: {
            // 783 obf: bootstrap._gqk
            field_1452: ArrayLike<number>;
        }
    ): void {
        this.field_2351 = false;
        for (let var1 = 0; var1 < this.field_2343!.length; var1++) {
            const var2 = this.field_2343![var1];
            if (!var2.field_1856) {
                continue;
            }
            (var2.entity.method_1337() as { method_615: (arg0: Float32Array<ArrayBufferLike>) => void }).method_615(field_5417);
            if (field_5417[0] >= arg0.field_1452[0] && field_5417[0] <= arg1.field_1452[0] && field_5417[2] >= arg0.field_1452[2] && field_5417[2] <= arg1.field_1452[2] && var2.level === arg0.level) {
                this.method_2001(var2, field_5422);
            } else if ((this.field_2350[var2.field_1396] & field_5422) === field_5422) {
                this.field_2351 = true;
            }
        }
    }

    // 783 obf: bootstrap.vg._jjh
    method_2005(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): CombinedLocationSection | undefined {
        for (let var1 = 0; var1 < this.field_2343!.length; var1++) {
            const var2 = this.field_2343![var1];
            if (!var2.field_1856) {
                continue;
            }
            if (var2.level === arg0 && var2.field_2347 === arg1 && var2.field_2348 === arg2 && var2.field_2308 === arg3) {
                return var2.entity;
            }
        }
        return undefined;
    }

    // 783 obf: bootstrap.vg._jjj
    method_2006(): void {
        for (let var1 = 0; var1 < this.field_2343!.length; var1++) {
            if (this.field_2343![var1].field_2344) {
                this.method_2000(this.field_2343![var1], field_5423);
            }
        }
        this.field_2352 = true;
    }

    // 783 obf: bootstrap.vg._jjk
    method_2007(): void {
        for (let var1 = 0; var1 < this.field_2343!.length; var1++) {
            if (this.field_2343![var1].field_2344) {
                this.method_2001(this.field_2343![var1], field_5423);
            }
        }
        this.field_2352 = false;
    }

    // 783 obf: bootstrap.vg._fpm
    method_2008(
        arg0: unknown,
        arg1: number[] | Float32Array<ArrayBufferLike>,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: unknown
    ): void {
        mat4.method_610(arg1, this.field_1249);
        const var1 = arg5;
        if (var1 !== MapConstants.field_373 || this.field_2353) {
            for (let var2 = 0; var2 < this.field_2343!.length; var2++) {
                if (this.field_2343![var2].field_1663 !== undefined) {
                    if (LinkMapConstants.method_1943(this.field_2343![var2].field_2345, this.field_2343![var2].field_1663, var1)) {
                        this.method_2000(this.field_2343![var2], field_5424);
                        this.field_2353 = true;
                    } else {
                        this.method_2001(this.field_2343![var2], field_5424);
                    }
                }
            }
            if (var1 === MapConstants.field_373) {
                this.field_2353 = false;
            }
        }
        this.field_2370 = undefined;
        if (this.field_2351 || this.field_2352 || this.field_2353) {
            this.field_2370 = this.field_2350;
        }
    }

    // 783 obf: bootstrap.vg._ir
    method_1648(
        arg0: unknown,
        arg1: number[] | Float32Array<ArrayBufferLike>,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown
    ): void | undefined;
    method_1648(
        this: CombinedLocation,
        arg0: unknown,
        arg1: number[] | Float32Array<ArrayBufferLike>,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown
    ): void | undefined {
        if (this.method_1649(arg0)) {
            for (let var1 = 0; var1 < this.field_2366.length; var1++) {
                --this.field_2367[var1];
            }
            mat4.method_610(arg1, this.field_1249);
            if (this.field_1250 !== undefined && this.field_1250[3] < 0) {
                this.field_1250[3] = (Date.now() - this.field_2368) / 1e3 - 1;
                if (this.field_1250[3] >= 0) {
                    this.field_1250 = undefined;
                }
            }
            this.method_1647();
            this.method_1651(true);
        } else if (!this.method_1650()) {
            return;
        }

        if (ReflectionManager.method_943()) {
            if (this.field_2309) {
                this.method_1653(false);
                return;
            }
            if (!this.field_2354) {
                this.field_2354 = (this.method_1632() as { method_2010: (arg0: CombinedLocation) => boolean }).method_2010(this);
            }
            if (!this.method_1654()) {
                this.method_1653(false);
                return;
            }
        }
        const var2 = EffectManager.method_1055();
        const var3 = var2!.method_707(EffectId.field_370);
        if (var3) {
            const var4 = var2!.method_642(EffectId.field_370);
            if (!this.field_2342 || this.method_1634() > LODLevel.field_960 || var4.method_991() < var4.field_1188) {
                this.method_1653(false);
                return;
            }
        }
        const var5 = var2!.method_707(EffectId.field_369);
        if (var5) {
            if (!this.field_2342) {
                this.method_1653(false);
                return;
            }
        }
        const var6 = var2!.method_707(EffectId.field_380);
        if (var6) {
            if (!this.field_2342) {
                this.method_1653(false);
                return;
            }
        }
        const var7 = var2!.method_642(EffectId.field_368);
        this.field_2369 = this.lightSources !== undefined && var7.isEnabled() && !var3;
        if (this.field_2369) {
            const var8 = this.lightSources!.getRecents();
            for (let var9 = 0; var9 < var8.length; var9++) {
                (var8[var9] as { method_2011: (arg0: unknown, arg1: boolean) => void }).method_2011(arg4, false);
            }
        }
        let var10 = MapConstants.field_373;
        if (!var3 && !ReflectionManager.method_943()) {
            var10 = (this.method_1632() as { method_2012: () => number }).method_2012();
        }
        if (var10 !== MapConstants.field_373 || this.field_2353) {
            for (let var11 = 0; var11 < this.field_2343!.length; var11++) {
                if (this.field_2343![var11].field_1663 !== undefined) {
                    if (LinkMapConstants.method_1943(this.field_2343![var11].field_2345, this.field_2343![var11].field_1663, var10)) {
                        this.method_2000(this.field_2343![var11], field_5424);
                        this.field_2353 = true;
                    } else {
                        this.method_2001(this.field_2343![var11], field_5424);
                    }
                }
            }
            if (var10 === MapConstants.field_373) {
                this.field_2353 = false;
            }
        }
        this.field_2370 = undefined;
        if (this.field_2351 || this.field_2352 || this.field_2353) {
            this.field_2370 = this.field_2350;
        }
        this.method_1653(true);
    }

    // 783 obf: bootstrap.vg._is
    method_1647(): void | undefined {
        if (this.field_1250 !== undefined && this.field_1250[3] < 0) {
            this.method_1646(DrawableSortFlags.field_2290);
            return;
        }
        let var1 = 0;
        if (this.field_2340) {
            var1 |= DrawableSortFlags.field_2289;
        }
        if (this.field_2341) {
            var1 |= DrawableSortFlags.field_2287;
        }
        if (this.field_2333 !== undefined) {
            var1 |= DrawableSortFlags.field_2289;
        }
        this.method_1646(var1);
    }

    // 783 obf: bootstrap.vg._doj
    method_1253(
        arg0: unknown,
        arg1: unknown,
        arg2: {
            // 783 obf: bootstrap._lev
            field_2339: unknown;
        }
    ): boolean;

    // 783 obf: bootstrap.vg._doj
    method_1253(
        arg0: unknown,
        arg1: unknown,
        arg2: {
            // 783 obf: bootstrap._lev
            field_2339: unknown;
        }
    ): unknown {
        const var1 = arg2.field_2339;
        let var2 = (this.method_1337() as { method_1438: () => unknown }).method_1438();
        const var3 = (var2 as { method_1253: (arg0: unknown, arg1: unknown) => unknown }).method_1253(arg0, arg1);
        if (!var3 || var1 === undefined) {
            return var3;
        }
        for (let var4 = 0; var4 < this.field_2343!.length; var4++) {
            const var5 = this.field_2343![var4];
            if (var5.field_1663 === undefined || var1! > var5.field_1663!) {
                continue;
            }
            if (var5.entity !== undefined) {
                var2 = (var5.entity.method_1337() as { method_1438: () => unknown }).method_1438();
            } else {
                var2 = var5.field_1385;
            }
            if ((var2 as { method_1253: (arg0: unknown, arg1: unknown) => unknown }).method_1253(arg0, arg1)) {
                return true;
            }
        }
        return false;
    }

    // 783 obf: bootstrap.vg._il
    method_1009(arg0: DrawableQueueManager, arg1: unknown, arg2: unknown, arg3: unknown, arg4?: number): void {
        const var1 = EffectManager.method_1055();
        const var2 = var1!.method_707(EffectId.field_370);
        const var3 = var1!.method_642(EffectId.field_368);
        const var4 = (this.method_1632() as { method_2013: () => number }).method_2013();
        const var5 = this.method_1634() >= LODLevel.field_960;
        if (this.field_2369) {
            (var3 as { method_1036: (arg0: PointLightList | undefined) => void }).method_1036(this.lightSources);
        }
        arg0.setDrawGathering(RenderPassType.field_369, this.field_2342);
        arg0.setDrawGathering(RenderPassType.field_380, this.field_2342);
        (
            this.renderModel!.method_1009 as (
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
        )(arg0, arg3, arg1, arg2, this.field_1249, null, var5, arg4!, this.field_1250, this.method_1628() >= var4, this.field_2370);
        if (this.field_2333 !== undefined && !var2 && !ReflectionManager.method_943() && (arg4 === undefined || arg4 === AlphaMode.field_937)) {
            (this.renderModel!.method_1314 as (arg0: ParticleSystem, arg1: typeof arg2, arg2_2: undefined, arg3: unknown) => void)(
                this.field_2333,
                arg2,
                undefined,
                this.field_2370
            );
            this.field_2333.method_1009(arg0, arg1);
        }
        arg0.decreaseDrawCount(RenderPassType.field_380);
        arg0.decreaseDrawCount(RenderPassType.field_369);
        if (this.field_2369) {
            var3.method_1037();
        }
    }

    // 783 obf: bootstrap.vg._bzj
    method_2009(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): void {
        const var1 = true;
        const var2 = false;
        const var3 = false;
        (
            this.renderModel!.method_1120 as (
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
        )(arg2, arg0, arg1, this.field_1249, null, var1, arg3, undefined, var3, this.field_2370);
    }

    // 783 obf: bootstrap.vg._io
    mainDraw(arg0: unknown, arg1: unknown, arg2: unknown, arg3?: number): void {
        const var1 = EffectManager.method_1055();
        const var2 = var1!.method_707(EffectId.field_370);
        const var3 = var1!.method_642(EffectId.field_368);
        const var4 = (this.method_1632() as { method_2013: () => number }).method_2013();
        const var5 = this.method_1634() >= LODLevel.field_960;
        if (this.field_2369) {
            (var3 as { method_1036: (arg0: PointLightList | undefined) => void }).method_1036(this.lightSources);
        }
        (
            this.renderModel!.method_1120 as (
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
        )(arg2, arg0, arg1, this.field_1249, null, var5, arg3, this.field_1250, this.method_1628() >= var4, this.field_2370);
        if (this.field_2333 !== undefined && !var2 && !ReflectionManager.method_943() && (arg3 === undefined || arg3 === AlphaMode.field_937)) {
            (this.renderModel!.method_1314 as (arg0: ParticleSystem, arg1_2: typeof arg1, arg2: undefined, arg3: unknown) => void)(
                this.field_2333,
                arg1,
                undefined,
                this.field_2370
            );
            (this.field_2333.mainDraw as ((arg0_2: typeof arg0) => void) & typeof this.field_2333.mainDraw)(arg0);
        }
        if (this.field_2369) {
            var3.method_1037();
        }
    }

    // 783 obf: bootstrap.vg._je
    method_1664(): void;
    method_1664(this: CombinedLocation): void {
        let var1:
            | {
                  // 783 obf: bootstrap._pjm
                  method_1355: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;

                  // 783 obf: bootstrap.start
                  start: () => void;
              }
            | undefined;

        this.method_1666();
        for (let var2 = 0; var2 < this.field_2355.length; var2++) {
            const var3 = this.field_2355[var2];
            if (this.method_1667(var3.field_2356)) {
                continue;
            }
            (var1 as
                | {
                      // 783 obf: bootstrap._pjm
                      method_1355: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;

                      // 783 obf: bootstrap.start
                      start: () => void;
                  }
                | { method_1396: () => number }
                | undefined) = (
                SoundSystem.method_1624 as ((
                    arg0: number,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: CombinedLocation,
                    arg6: unknown,
                    arg7: { field_1489: number; maxDistance: number },
                    arg8: unknown,
                    arg9: number
                ) => { method_1396: () => number } | undefined) &
                    typeof SoundSystem.method_1624
            )(
                SoundType.field_1476,
                var3.field_2356 as number,
                -1,
                var3.field_2357,
                SubBussType.field_1463,
                this,
                var3.field_2358,
                {
                    field_1489: 0,
                    maxDistance: (var3.field_2359 as number) + (var3.field_2360 as number)
                },
                var3.field_2361,
                this.method_1628()
            );
            if (var1 !== undefined) {
                var1.method_1355(var3.field_2362, var3.field_2363, var3.field_2364, var3.field_2365);
                var1.start();
                this.method_1668(var1, var3.field_2356);
            }
        }
        for (let var4 = 0; var4 < this.field_2366.length; var4++) {
            const var5 = this.field_2366[var4];
            if (var5 === undefined || this.field_2367[var4] > 0) {
                continue;
            }
            const var6 = this.field_2366[var4].bgsound_random;
            if (var6 !== undefined && var6.length > 0) {
                let var7 = true;
                for (let var8 = 0; var8 < var6.length; var8++) {
                    if (this.method_1667(var6[var8])) {
                        var7 = false;
                        break;
                    }
                }
                if (var7) {
                    const var9 = var6[Math.floor(Math.random() * var6.length)];
                    if (var9 >= 0) {
                        (var1 as
                            | {
                                  // 783 obf: bootstrap._pjm
                                  method_1355: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;

                                  // 783 obf: bootstrap.start
                                  start: () => void;
                              }
                            | { method_1396: () => number }
                            | undefined) = (
                            SoundSystem.method_1624 as ((
                                arg0: number,
                                arg1: number,
                                arg2: number,
                                arg3: number,
                                arg4: number,
                                arg5: CombinedLocation,
                                arg6: number,
                                arg7: { field_1489: number; maxDistance: number },
                                arg8: unknown,
                                arg9: number
                            ) => { method_1396: () => number } | undefined) &
                                typeof SoundSystem.method_1624
                        )(
                            SoundType.field_1477,
                            var9,
                            0,
                            var5.field_2357,
                            SubBussType.field_1462,
                            this,
                            var5.field_2358 as number,
                            {
                                field_1489: 0,
                                maxDistance: (var5.field_2359 as number) + (var5.field_2360 as number)
                            },
                            var5.field_2361,
                            this.method_1628()
                        );
                        if (var1 !== undefined) {
                            var1.method_1355(var5.field_2362, var5.field_2363, var5.field_2364, var5.field_2365);
                            var1.start();
                            this.method_1668(var1, var9);
                            const var10 = var5.bgsound_mindelay;
                            const var11 = var5.bgsound_maxdelay;
                            this.field_2367[var4] = Math.floor(var10 + Math.random() * (var11 - var10));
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
