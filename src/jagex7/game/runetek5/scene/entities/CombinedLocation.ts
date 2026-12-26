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

// Candidate method: _dpf = intersectLine
// Candidate method: _ih = gatherDrawCommands
// Candidate method: _iq = destroy

// 780 obf: bootstrap.oe.f
const field_6151 = vec3.create();
// 780 obf: bootstrap.oe.a
const field_6152 = AABB(new Float32Array(3), new Float32Array(3));
// 780 obf: bootstrap.oe.e
const field_6153 = quat4.create();
// 780 obf: bootstrap.oe.d
const field_6154 = [0, 1, 0];
// 780 obf: bootstrap.oe.c
const field_6155 = mat4.create();
// 780 obf: bootstrap.oe.b
const field_6156 = 1;
// 780 obf: bootstrap.oe.h
const field_6157 = 2;
// 780 obf: bootstrap.oe.i
const field_6158 = 4;
// 780 obf: bootstrap.oe
export class CombinedLocation {
    // 780 obf: bootstrap.oe._jjd
    field_3704: unknown;
    // 780 obf: bootstrap.oe._jjc
    field_3703: unknown;
    // 780 obf: bootstrap.oe._haf
    field_2742: unknown;
    // 780 obf: bootstrap.oe._dtx
    field_3428: unknown;
    // 780 obf: bootstrap.oe._bql
    field_1110: Float32Array;
    // 780 obf: bootstrap.oe._bzl
    patchData: unknown;
    // 780 obf: bootstrap.oe._jir
    field_3787:
        | {
              field_3717: unknown;
              field_1397: unknown;
              field_3702: unknown;
              field_1139: number;
              field_2207: unknown;
              field_1125: { translate: (arg0: unknown) => void; transform: (arg0: Float32Array) => void };
              field_3718: unknown;
              angle: number;
              level: unknown;
              field_1496: unknown;
              field_1497: unknown;
              field_2585: unknown;
              field_1498: unknown;
              field_3428: unknown;
              field_3712: unknown;
              entity: CombinedLocationSection;
              field_1495: number;
          }[]
        | undefined;
    // 780 obf: bootstrap.oe._jis
    field_3788!: number[];
    // 780 obf: bootstrap.oe._jit
    field_3789: boolean;
    // 780 obf: bootstrap.oe._jiu
    field_3790: boolean;
    // 780 obf: bootstrap.oe._jiw
    field_3791: boolean;
    // 780 obf: bootstrap.oe._fnw
    field_3347: boolean;
    // 780 obf: bootstrap.oe._jjf
    field_3713: {
        field_3692: unknown;
        field_3689: number;
        field_3694: unknown;
        field_3690: unknown;
        field_3691: unknown;
        field_3693: unknown;
        field_3695: unknown;
        field_3696: unknown;
        field_3697: unknown;
        field_3698: unknown;
    }[];
    // 780 obf: bootstrap.oe._jjh
    field_3714: {
        bgsound_random: number[];
        field_3689: number;
        field_3694: unknown;
        field_3690: unknown;
        field_3691: unknown;
        field_3693: unknown;
        field_3695: unknown;
        field_3696: unknown;
        field_3697: unknown;
        field_3698: unknown;
        bgsound_mindelay: number;
        bgsound_maxdelay: number;
    }[];
    // 780 obf: bootstrap.oe._jji
    field_3792: number[];
    // 780 obf: bootstrap.oe._mz
    renderModel: {
        method_617: () => void;
        method_574: () => void;
        method_1058: () => Float32Array;
        method_1061: () => unknown;
        method_582: () => void;
        method_707: (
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
        method_1084: (arg0: ParticleSystem | undefined, arg1: unknown, arg2: number | undefined, arg3: undefined) => void;
        method_768: (
            arg0: unknown,
            arg1: unknown,
            arg2: unknown,
            arg3: Float32Array,
            arg4: null,
            arg5: boolean,
            arg6: number | undefined,
            arg7: number | undefined,
            arg8: boolean,
            arg9: undefined
        ) => void;
    } | null;
    // 780 obf: bootstrap.oe._bzn
    field_3440: number;
    // 780 obf: bootstrap.oe._bqm
    field_1111: Float32Array | undefined;
    // 780 obf: bootstrap.oe._jiy
    field_1353: ParticleSystem | undefined;
    // 780 obf: bootstrap.oe._fog
    lightSources: PointLightList | undefined;
    // 780 obf: bootstrap.oe._foi
    field_3446: boolean;
    // 780 obf: bootstrap.oe._jja
    field_3793: unknown;
    // 780 obf: bootstrap.kf._fql
    method_604!: typeof Entity.prototype.method_604;
    // 780 obf: bootstrap.kf._fpm
    field_855!: number;
    // 780 obf: bootstrap.kf._fsx
    method_1429!: typeof Entity.prototype.method_1429;
    // 780 obf: bootstrap.kf._fqg
    method_1100!: typeof Entity.prototype.method_1100;
    // 780 obf: bootstrap.kf._fqi
    method_1090!: typeof Entity.prototype.method_1090;
    // 780 obf: bootstrap.kf._fqk
    method_1393!: typeof Entity.prototype.method_1393;
    // 780 obf: bootstrap.kf._fqn
    method_1394!: typeof Entity.prototype.method_1394;
    // 780 obf: bootstrap.kf._fqo
    method_1395!: typeof Entity.prototype.method_1395;
    // 780 obf: bootstrap.kf._fqq
    method_1396!: typeof Entity.prototype.method_1396;
    // 780 obf: bootstrap.kf._fqs
    method_1397!: typeof Entity.prototype.method_1397;
    // 780 obf: bootstrap.kf._fqu
    method_1398!: typeof Entity.prototype.method_1398;
    // 780 obf: bootstrap.kf._fqv
    method_1399!: typeof Entity.prototype.method_1399;
    // 780 obf: bootstrap.kf._fqw
    method_1400!: typeof Entity.prototype.method_1400;
    // 780 obf: bootstrap.kf._fqx
    method_1401!: typeof Entity.prototype.method_1401;
    // 780 obf: bootstrap.kf._fqy
    method_1402!: typeof Entity.prototype.method_1402;
    // 780 obf: bootstrap.kf._fqz
    method_1403!: typeof Entity.prototype.method_1403;
    // 780 obf: bootstrap.kf._fra
    method_1404!: typeof Entity.prototype.method_1404;
    // 780 obf: bootstrap.kf._frc
    method_1405!: typeof Entity.prototype.method_1405;
    // 780 obf: bootstrap.kf._frd
    method_1058!: typeof Entity.prototype.method_1058;
    // 780 obf: bootstrap.kf._fre
    method_1406!: typeof Entity.prototype.method_1406;
    // 780 obf: bootstrap.kf._frg
    method_1359!: typeof Entity.prototype.method_1359;
    // 780 obf: bootstrap.kf._frh
    method_1407!: typeof Entity.prototype.method_1407;
    // 780 obf: bootstrap.kf._frj
    method_1408!: typeof Entity.prototype.method_1408;
    // 780 obf: bootstrap.kf._frl
    method_1409!: typeof Entity.prototype.method_1409;
    // 780 obf: bootstrap.kf._frn
    method_1410!: typeof Entity.prototype.method_1410;
    // 780 obf: bootstrap.kf._fro
    method_1411!: typeof Entity.prototype.method_1411;
    // 780 obf: bootstrap.kf._bdj
    method_842!: typeof Entity.prototype.method_842;
    // 780 obf: bootstrap.kf.getWorldPosition
    getWorldPosition!: typeof Entity.prototype.getWorldPosition;
    // 780 obf: bootstrap.kf._frq
    method_1412!: typeof Entity.prototype.method_1412;
    // 780 obf: bootstrap.kf._frs
    method_1413!: typeof Entity.prototype.method_1413;
    // 780 obf: bootstrap.kf._frt
    method_1415!: typeof Entity.prototype.method_1415;
    // 780 obf: bootstrap.kf._frx
    method_1416!: typeof Entity.prototype.method_1416;
    // 780 obf: bootstrap.kf._frz
    method_1417!: typeof Entity.prototype.method_1417;
    // 780 obf: bootstrap.kf._fsb
    method_1418!: typeof Entity.prototype.method_1418;
    // 780 obf: bootstrap.kf._fsd
    method_1419!: typeof Entity.prototype.method_1419;
    // 780 obf: bootstrap.kf._fsf
    method_1420!: typeof Entity.prototype.method_1420;
    // 780 obf: bootstrap.kf._fsh
    method_1421!: typeof Entity.prototype.method_1421;
    // 780 obf: bootstrap.kf._fsj
    method_1422!: typeof Entity.prototype.method_1422;
    // 780 obf: bootstrap.kf._fsk
    method_1423!: typeof Entity.prototype.method_1423;
    // 780 obf: bootstrap.kf._fsm
    method_1424!: typeof Entity.prototype.method_1424;
    // 780 obf: bootstrap.kf._fsr
    method_1425!: typeof Entity.prototype.method_1425;
    // 780 obf: bootstrap.kf._fst
    method_1426!: typeof Entity.prototype.method_1426;
    // 780 obf: bootstrap.kf._fsv
    method_1427!: typeof Entity.prototype.method_1427;
    // 780 obf: bootstrap.kf._fsw
    method_1428!: typeof Entity.prototype.method_1428;
    // 780 obf: bootstrap.kf._fsz
    method_1431!: typeof Entity.prototype.method_1431;
    // 780 obf: bootstrap.kf._ftb
    method_1432!: typeof Entity.prototype.method_1432;
    // 780 obf: bootstrap.kf._fte
    method_1433!: typeof Entity.prototype.method_1433;
    // 780 obf: bootstrap.kf._ftg
    method_1434!: typeof Entity.prototype.method_1434;
    // 780 obf: bootstrap.kf.node
    node!: {
        method_1058: () => { getHeight: () => number };
        method_1406: (arg0: Float32Array<ArrayBufferLike>) => void;
        method_46: (arg0: unknown) => void;
        method_1435: () => Float32Array<ArrayBufferLike>;
    } | null;
    // 780 obf: bootstrap.kf.parent
    parent!: { method_1405: unknown } | null;
    // 780 obf: bootstrap.kf._fpo
    field_1393!: number;
    // 780 obf: bootstrap.kf._fpq
    field_1394: { field_1395: unknown; field_1396: unknown }[] | undefined;
    // 780 obf: bootstrap.kf.level
    level!: number;
    // 780 obf: bootstrap.kf._fon
    field_1397: unknown;
    // 780 obf: bootstrap.kf._csx
    world!: {
        method_1436: () => { method_1437: (arg0: number, arg1: number) => boolean };
        method_1438: () => { method_1439: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number };
    } | null;
    // 780 obf: bootstrap.kf._fpt
    field_1398!: number;
    // 780 obf: bootstrap.kf._fpv
    field_1399!: number;
    // 780 obf: bootstrap.kf._fpx
    field_1400!: boolean;
    // 780 obf: bootstrap.kf._fpz
    field_1401: unknown;
    // 780 obf: bootstrap.kf._fqa
    field_1402!: boolean;
    // 780 obf: bootstrap.kf._fqb
    field_1403!: number;
    // 780 obf: bootstrap.kf._frv
    field_1404: unknown;
    // 780 obf: bootstrap.kf._fqd
    field_1405!: boolean;
    // 780 obf: bootstrap.kf._fqe
    field_1406!: boolean;
    // 780 obf: bootstrap.kf._fqf
    field_1407!: boolean;

    // 780 obf: bootstrap.oe.<init>
    constructor(
        arg0: unknown,
        arg1: {
            // 780 obf: bootstrap._grs
            method_1092: (arg0: GraphNode) => void;
        },
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: unknown,
        arg6: unknown,
        arg7: unknown,
        arg8: unknown,
        arg9: {
            field_3692: unknown;
            field_3689: number;
            field_3694: unknown;
            field_3690: unknown;
            field_3691: unknown;
            field_3693: unknown;
            field_3695: unknown;
            field_3696: unknown;
            field_3697: unknown;
            field_3698: unknown;
        }[],
        arg10: {
            bgsound_random: number[];
            field_3689: number;
            field_3694: unknown;
            field_3690: unknown;
            field_3691: unknown;
            field_3693: unknown;
            field_3695: unknown;
            field_3696: unknown;
            field_3697: unknown;
            field_3698: unknown;
            bgsound_mindelay: number;
            bgsound_maxdelay: number;
        }[],
        arg11: unknown,
        arg12: unknown,
        arg13: unknown
    );
    // 780 obf: bootstrap.oe.<init>
    constructor(
        arg0: unknown,
        arg1: {
            // 780 obf: bootstrap._grs
            method_1092: (arg0: GraphNode) => void;
        },
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: unknown,
        arg6: unknown,
        arg7: unknown,
        arg8: typeof CombinedLocation.prototype.renderModel,
        arg9: {
            field_3692: unknown;
            field_3689: number;
            field_3694: unknown;
            field_3690: unknown;
            field_3691: unknown;
            field_3693: unknown;
            field_3695: unknown;
            field_3696: unknown;
            field_3697: unknown;
            field_3698: unknown;
        }[],
        arg10: {
            bgsound_random: number[];
            field_3689: number;
            field_3694: unknown;
            field_3690: unknown;
            field_3691: unknown;
            field_3693: unknown;
            field_3695: unknown;
            field_3696: unknown;
            field_3697: unknown;
            field_3698: unknown;
            bgsound_mindelay: number;
            bgsound_maxdelay: number;
        }[],
        arg11: unknown,
        arg12: unknown,
        arg13: typeof CombinedLocation.prototype.field_3787
    ) {
        this.field_1110 = mat3_.create();
        this.patchData = undefined;
        this.field_3787 = undefined;
        (this.field_3788 as number[] | Record<number, number>) = {};
        this.field_3789 = false;
        this.field_3790 = false;
        this.field_3791 = false;
        this.field_3347 = false;

        this.renderModel = null;
        this.field_3440 = 0;
        this.field_1111 = new Float32Array(4);
        this.field_1353 = undefined;
        this.lightSources = undefined;
        this.field_3446 = false;
        this.field_3793 = undefined;
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined || arg4 === undefined || arg5 === undefined || arg6 === undefined || arg7 === undefined || arg8 === undefined || arg9 === undefined) {
            throw new Error('938 ');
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
        )(this, Entity, arg1, arg2, arg3, EntityType.field_1444, -1);
        this.field_3703 = arg4;
        this.field_3704 = arg5;
        this.field_2742 = arg6;
        this.field_3428 = arg7;
        if (arg11 !== undefined) {
            this.lightSources = new (PointLightList as (new (arg0: typeof arg11) => PointLightList) & typeof PointLightList)(arg11);
        }
        this.renderModel = arg8;
        this.renderModel!.method_617();
        this.renderModel!.method_574();
        this.patchData = arg12;
        this.field_3787 = arg13;
        this.field_3713 = arg9;
        this.field_3714 = arg10;
        this.field_3792 = new Array<number>(arg10.length);
        for (let var1 = 0; var1 < this.field_3792.length; var1++) {
            this.field_3792[var1] = 0;
        }
        for (let var2 = 0; var2 < this.field_3787!.length; var2++) {
            const var3 = this.field_3787![var2];
            this.field_3788[var3.field_1139] = 0;
            if (!var3.field_2207) {
                var3.field_1125.translate((this.method_1100() as { method_1435: () => unknown }).method_1435());
                continue;
            }
            vec3.set(var3.field_3718 as unknown[], field_6151);
            (vec3.method_25 as ((arg0: typeof field_6151) => number[]) & typeof vec3.method_25)(field_6151);
            var3.field_1125.translate(field_6151);
            quat4.method_957(field_6154, (-var3.angle * Math.PI) / 2, field_6153);
            quat4.method_37(field_6153, field_6155);
            var3.field_1125.transform(field_6155);
            const var4 = new GraphNode();
            arg1.method_1092(var4);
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
                var3.field_1496,
                var3.field_1497,
                var3.field_2585,
                var3.field_1498,
                var3.angle,
                var3.field_3428,
                var3.field_3712,
                var3.field_1125
            );
            var3.entity = var5;
            var4.method_1545((var3.angle * Math.PI) / 2);
            var4.method_1486(var3.field_3718);
            var4.method_1537(var5);
        }
        this.method_1406(AABB(this.renderModel!.method_1058()));
        this.method_1407(true);
        if (this.renderModel!.method_1061() !== undefined) {
            if (this.field_1353 === undefined) {
                this.field_1353 = new ParticleSystem({ field_266: arg0 });
            }
        } else if (this.field_1353 !== undefined) {
            (this.field_1353 as { method_607: () => void }).method_607();
            this.field_1353 = undefined;
        }

        this.field_3440 = Date.now();
        this.field_1111[3] = -1;
    }

    // 780 obf: bootstrap.oe._iq
    method_607(): void {
        this.renderModel!.method_582();
        this.renderModel = null;
        this.method_1431();
        if (this.field_1353 !== undefined) {
            this.field_1353.method_607();
            this.field_1353 = undefined;
        }
    }

    // 780 obf: bootstrap.oe._jjk
    method_3469(
        arg0: {
            // 780 obf: bootstrap._myn
            field_1139: number;
            // 780 obf: bootstrap._eyc
            entity?: CombinedLocationSection;
        },
        arg1: number
    ): void {
        if ((this.field_3788[arg0.field_1139] & arg1) === 0) {
            this.field_3788[arg0.field_1139] |= arg1;
            if (arg0.entity !== undefined) {
                if ((arg1 & field_6158) !== 0) {
                    arg0.entity.method_3102();
                } else if ((arg1 & ~field_6158) !== 0) {
                    arg0.entity.hide();
                }
            }
        }
    }

    // 780 obf: bootstrap.oe._jjm
    method_3470(
        arg0: {
            // 780 obf: bootstrap._myn
            field_1139: number;
            // 780 obf: bootstrap._eyc
            entity?: CombinedLocationSection;
        },
        arg1: number
    ): void {
        if ((this.field_3788[arg0.field_1139] & arg1) !== 0) {
            this.field_3788[arg0.field_1139] &= ~arg1;
            if (arg0.entity !== undefined) {
                if ((arg1 & field_6158) !== 0) {
                    arg0.entity.method_3103();
                } else if ((arg1 & ~field_6158) !== 0) {
                    arg0.entity.method_3101();
                }
            }
        }
    }

    // 780 obf: bootstrap.oe._jjn
    method_3471(arg0: number, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown): boolean {
        for (let var1 = 0; var1 < this.field_3787!.length; var1++) {
            const var2 = this.field_3787![var1];
            if (!var2.field_2207) {
                continue;
            }
            if (!var2.entity.method_1707() && (arg0 === -1 || var2.field_1495 === arg0) && var2.level === arg1 && var2.field_1496 === arg2 && var2.field_1497 === arg3 && var2.field_1498 === arg4) {
                this.method_3469(var2, field_6156);
                this.field_3789 = true;
                return true;
            }
        }
        return false;
    }

    // 780 obf: bootstrap.oe._jjp
    method_3472(arg0: number, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown): CombinedLocationSection | undefined {
        this.field_3789 = false;
        let var1: CombinedLocationSection | undefined = undefined;
        for (let var2 = 0; var2 < this.field_3787!.length; var2++) {
            const var3 = this.field_3787![var2];
            if (!var3.field_2207) {
                continue;
            }
            if (var3.entity.method_1707() && (arg0 === -1 || var3.field_1495 === arg0) && var3.level === arg1 && var3.field_1496 === arg2 && var3.field_1497 === arg3 && var3.field_1498 === arg4) {
                if ((this.field_3788[var3.field_1139] & field_6156) === field_6156) {
                    this.method_3470(var3, field_6156);
                    var1 = var3.entity;
                }
            } else if ((this.field_3788[var3.field_1139] & field_6156) === field_6156) {
                this.field_3789 = true;
            }
        }
        return var1;
    }

    // 780 obf: bootstrap.oe._jjr
    method_3473(
        arg0: CoordFine,
        arg1: {
            // 780 obf: bootstrap._gqs
            field_953: ArrayLike<number>;
        }
    ): void {
        this.field_3789 = false;
        for (let var1 = 0; var1 < this.field_3787!.length; var1++) {
            const var2 = this.field_3787![var1];
            if (!var2.field_2207) {
                continue;
            }
            (var2.entity.method_1100() as { method_46: (arg0: Float32Array<ArrayBufferLike>) => void }).method_46(field_6151);
            if (field_6151[0] >= arg0.field_953[0] && field_6151[0] <= arg1.field_953[0] && field_6151[2] >= arg0.field_953[2] && field_6151[2] <= arg1.field_953[2] && var2.level === arg0.level) {
                this.method_3470(var2, field_6156);
            } else if ((this.field_3788[var2.field_1139] & field_6156) === field_6156) {
                this.field_3789 = true;
            }
        }
    }

    // 780 obf: bootstrap.oe._jjt
    method_3474(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): CombinedLocationSection | undefined {
        for (let var1 = 0; var1 < this.field_3787!.length; var1++) {
            const var2 = this.field_3787![var1];
            if (!var2.field_2207) {
                continue;
            }
            if (var2.level === arg0 && var2.field_1496 === arg1 && var2.field_1497 === arg2 && var2.field_1498 === arg3) {
                return var2.entity;
            }
        }
        return undefined;
    }

    // 780 obf: bootstrap.oe._jjv
    method_3475(): void {
        for (let var1 = 0; var1 < this.field_3787!.length; var1++) {
            if (this.field_3787![var1].field_3717) {
                this.method_3469(this.field_3787![var1], field_6157);
            }
        }
        this.field_3790 = true;
    }

    // 780 obf: bootstrap.oe._jjw
    method_3476(): void {
        for (let var1 = 0; var1 < this.field_3787!.length; var1++) {
            if (this.field_3787![var1].field_3717) {
                this.method_3470(this.field_3787![var1], field_6157);
            }
        }
        this.field_3790 = false;
    }

    // 780 obf: bootstrap.oe._fpk
    method_2622(
        arg0: unknown,
        arg1: number[] | Float32Array<ArrayBufferLike>,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: unknown
    ): void {
        mat4.method_41(arg1, this.field_1110);
        const var1 = arg5;
        if (var1 !== MapConstants.field_389 || this.field_3791) {
            for (let var2 = 0; var2 < this.field_3787!.length; var2++) {
                if (this.field_3787![var2].field_1397 !== undefined) {
                    if (LinkMapConstants.method_2623(this.field_3787![var2].field_3702, this.field_3787![var2].field_1397, var1)) {
                        this.method_3469(this.field_3787![var2], field_6158);
                        this.field_3791 = true;
                    } else {
                        this.method_3470(this.field_3787![var2], field_6158);
                    }
                }
            }
            if (var1 === MapConstants.field_389) {
                this.field_3791 = false;
            }
        }
        this.field_3793 = undefined;
        if (this.field_3789 || this.field_3790 || this.field_3791) {
            this.field_3793 = this.field_3788;
        }
    }

    // 780 obf: bootstrap.oe._il
    method_1348(
        arg0: unknown,
        arg1: number[] | Float32Array<ArrayBufferLike>,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown
    ): void | undefined;
    method_1348(
        this: CombinedLocation,
        arg0: unknown,
        arg1: number[] | Float32Array<ArrayBufferLike>,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown
    ): void | undefined {
        if (this.method_1415(arg0)) {
            for (let var1 = 0; var1 < this.field_3714.length; var1++) {
                --this.field_3792[var1];
            }
            mat4.method_41(arg1, this.field_1110);
            if (this.field_1111 !== undefined && this.field_1111[3] < 0) {
                this.field_1111[3] = (Date.now() - this.field_3440) / 1e3 - 1;
                if (this.field_1111[3] >= 0) {
                    this.field_1111 = undefined;
                }
            }
            this.method_1414();
            this.method_1417(true);
        } else if (!this.method_1416()) {
            return;
        }

        if (ReflectionManager.method_949()) {
            if (this.field_3428) {
                this.method_1419(false);
                return;
            }
            if (!this.field_3347) {
                this.field_3347 = (this.method_1398() as { method_3082: (arg0: CombinedLocation) => boolean }).method_3082(this);
            }
            if (!this.method_1420()) {
                this.method_1419(false);
                return;
            }
        }
        const var2 = EffectManager.method_889();
        const var3 = var2!.method_178(EffectId.field_385);
        if (var3) {
            const var4 = var2!.method_703(EffectId.field_385);
            if (!this.field_2742 || this.method_1400() > LODLevel.field_538 || var4.method_666() < var4.field_868) {
                this.method_1419(false);
                return;
            }
        }
        const var5 = var2!.method_178(EffectId.field_291);
        if (var5) {
            if (!this.field_2742) {
                this.method_1419(false);
                return;
            }
        }
        const var6 = var2!.method_178(EffectId.field_395);
        if (var6) {
            if (!this.field_2742) {
                this.method_1419(false);
                return;
            }
        }
        const var7 = var2!.method_703(EffectId.field_384);
        this.field_3446 = this.lightSources !== undefined && var7.isEnabled() && !var3;
        if (this.field_3446) {
            const var8 = this.lightSources!.getRecents();
            for (let var9 = 0; var9 < var8.length; var9++) {
                (var8[var9] as { method_3054: (arg0: unknown, arg1: boolean) => void }).method_3054(arg4, false);
            }
        }
        let var10 = MapConstants.field_389;
        if (!var3 && !ReflectionManager.method_949()) {
            var10 = (this.method_1398() as { method_3477: () => number }).method_3477();
        }
        if (var10 !== MapConstants.field_389 || this.field_3791) {
            for (let var11 = 0; var11 < this.field_3787!.length; var11++) {
                if (this.field_3787![var11].field_1397 !== undefined) {
                    if (LinkMapConstants.method_2623(this.field_3787![var11].field_3702, this.field_3787![var11].field_1397, var10)) {
                        this.method_3469(this.field_3787![var11], field_6158);
                        this.field_3791 = true;
                    } else {
                        this.method_3470(this.field_3787![var11], field_6158);
                    }
                }
            }
            if (var10 === MapConstants.field_389) {
                this.field_3791 = false;
            }
        }
        this.field_3793 = undefined;
        if (this.field_3789 || this.field_3790 || this.field_3791) {
            this.field_3793 = this.field_3788;
        }
        this.method_1419(true);
    }

    // 780 obf: bootstrap.oe._io
    method_1414(): void | undefined {
        if (this.field_1111 !== undefined && this.field_1111[3] < 0) {
            this.method_1413(DrawableSortFlags.field_1281);
            return;
        }
        let var1 = 0;
        if (this.field_3704) {
            var1 |= DrawableSortFlags.field_1280;
        }
        if (this.field_3703) {
            var1 |= DrawableSortFlags.field_1278;
        }
        if (this.field_1353 !== undefined) {
            var1 |= DrawableSortFlags.field_1280;
        }
        this.method_1413(var1);
    }

    // 780 obf: bootstrap.oe._dpf
    method_1030(
        arg0: unknown,
        arg1: unknown,
        arg2: {
            // 780 obf: bootstrap._lfg
            field_3097: unknown;
        }
    ): boolean;

    // 780 obf: bootstrap.oe._dpf
    method_1030(
        arg0: unknown,
        arg1: unknown,
        arg2: {
            // 780 obf: bootstrap._lfg
            field_3097: unknown;
        }
    ): unknown {
        const var1 = arg2.field_3097;
        let var2 = (this.method_1100() as { method_1535: () => unknown }).method_1535();
        const var3 = (var2 as { method_1030: (arg0: unknown, arg1: unknown) => unknown }).method_1030(arg0, arg1);
        if (!var3 || var1 === undefined) {
            return var3;
        }
        for (let var4 = 0; var4 < this.field_3787!.length; var4++) {
            const var5 = this.field_3787![var4];
            if (var5.field_1397 === undefined || var1! > var5.field_1397!) {
                continue;
            }
            if (var5.entity !== undefined) {
                var2 = (var5.entity.method_1100() as { method_1535: () => unknown }).method_1535();
            } else {
                var2 = var5.field_1125;
            }
            if ((var2 as { method_1030: (arg0: unknown, arg1: unknown) => unknown }).method_1030(arg0, arg1)) {
                return true;
            }
        }
        return false;
    }

    // 780 obf: bootstrap.oe._ih
    method_707(arg0: DrawableQueueManager, arg1: unknown, arg2: unknown, arg3: unknown, arg4?: number): void {
        const var1 = EffectManager.method_889();
        const var2 = var1!.method_178(EffectId.field_385);
        const var3 = var1!.method_703(EffectId.field_384);
        const var4 = (this.method_1398() as { method_3108: () => number }).method_3108();
        const var5 = this.method_1400() >= LODLevel.field_538;
        if (this.field_3446) {
            (var3 as { method_650: (arg0: PointLightList | undefined) => void }).method_650(this.lightSources);
        }
        arg0.setDrawGathering(RenderPassType.field_291, this.field_2742);
        arg0.setDrawGathering(RenderPassType.field_395, this.field_2742);
        (
            this.renderModel!.method_707 as (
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
        )(arg0, arg3, arg1, arg2, this.field_1110, null, var5, arg4!, this.field_1111, this.method_1394() >= var4, this.field_3793);
        if (this.field_1353 !== undefined && !var2 && !ReflectionManager.method_949() && (arg4 === undefined || arg4 === AlphaMode.field_925)) {
            (this.renderModel!.method_1084 as (arg0: ParticleSystem, arg1: typeof arg2, arg2_2: undefined, arg3: unknown) => void)(
                this.field_1353,
                arg2,
                undefined,
                this.field_3793
            );
            this.field_1353.method_707(arg0, arg1);
        }
        arg0.decreaseDrawCount(RenderPassType.field_395);
        arg0.decreaseDrawCount(RenderPassType.field_291);
        if (this.field_3446) {
            var3.method_651();
        }
    }

    // 780 obf: bootstrap.oe._bzq
    method_2607(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): void {
        const var1 = true;
        const var2 = false;
        const var3 = false;
        (
            this.renderModel!.method_768 as (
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
        )(arg2, arg0, arg1, this.field_1110, null, var1, arg3, undefined, var3, this.field_3793);
    }

    // 780 obf: bootstrap.oe._ij
    mainDraw(arg0: unknown, arg1: unknown, arg2: unknown, arg3?: number): void {
        const var1 = EffectManager.method_889();
        const var2 = var1!.method_178(EffectId.field_385);
        const var3 = var1!.method_703(EffectId.field_384);
        const var4 = (this.method_1398() as { method_3108: () => number }).method_3108();
        const var5 = this.method_1400() >= LODLevel.field_538;
        if (this.field_3446) {
            (var3 as { method_650: (arg0: PointLightList | undefined) => void }).method_650(this.lightSources);
        }
        (
            this.renderModel!.method_768 as (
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
        )(arg2, arg0, arg1, this.field_1110, null, var5, arg3, this.field_1111, this.method_1394() >= var4, this.field_3793);
        if (this.field_1353 !== undefined && !var2 && !ReflectionManager.method_949() && (arg3 === undefined || arg3 === AlphaMode.field_925)) {
            (this.renderModel!.method_1084 as (arg0: ParticleSystem, arg1_2: typeof arg1, arg2: undefined, arg3: unknown) => void)(
                this.field_1353,
                arg1,
                undefined,
                this.field_3793
            );
            (this.field_1353.mainDraw as ((arg0_2: typeof arg0) => void) & typeof this.field_1353.mainDraw)(arg0);
        }
        if (this.field_3446) {
            var3.method_651();
        }
    }

    // 780 obf: bootstrap.oe._jb
    method_1430(): void;
    method_1430(this: CombinedLocation): void {
        let var1:
            | {
                  // 780 obf: bootstrap._pju
                  method_1144: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;

                  // 780 obf: bootstrap.start
                  start: () => void;
              }
            | undefined;

        this.method_1432();
        for (let var2 = 0; var2 < this.field_3713.length; var2++) {
            const var3 = this.field_3713[var2];
            if (this.method_1433(var3.field_3692)) {
                continue;
            }
            (var1 as
                | {
                      // 780 obf: bootstrap._pju
                      method_1144: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;

                      // 780 obf: bootstrap.start
                      start: () => void;
                  }
                | { method_1183: () => number }
                | undefined) = (
                SoundSystem.method_1389 as ((
                    arg0: number,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: CombinedLocation,
                    arg6: unknown,
                    arg7: { field_1368: number; maxDistance: number },
                    arg8: unknown,
                    arg9: number
                ) => { method_1183: () => number } | undefined) &
                    typeof SoundSystem.method_1389
            )(
                SoundType.field_1172,
                var3.field_3692 as number,
                -1,
                var3.field_3689,
                SubBussType.field_1277,
                this,
                var3.field_3694,
                {
                    field_1368: 0,
                    maxDistance: (var3.field_3690 as number) + (var3.field_3691 as number)
                },
                var3.field_3693,
                this.method_1394()
            );
            if (var1 !== undefined) {
                var1.method_1144(var3.field_3695, var3.field_3696, var3.field_3697, var3.field_3698);
                var1.start();
                this.method_1434(var1, var3.field_3692);
            }
        }
        for (let var4 = 0; var4 < this.field_3714.length; var4++) {
            const var5 = this.field_3714[var4];
            if (var5 === undefined || this.field_3792[var4] > 0) {
                continue;
            }
            const var6 = this.field_3714[var4].bgsound_random;
            if (var6 !== undefined && var6.length > 0) {
                let var7 = true;
                for (let var8 = 0; var8 < var6.length; var8++) {
                    if (this.method_1433(var6[var8])) {
                        var7 = false;
                        break;
                    }
                }
                if (var7) {
                    const var9 = var6[Math.floor(Math.random() * var6.length)];
                    if (var9 >= 0) {
                        (var1 as
                            | {
                                  // 780 obf: bootstrap._pju
                                  method_1144: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;

                                  // 780 obf: bootstrap.start
                                  start: () => void;
                              }
                            | { method_1183: () => number }
                            | undefined) = (
                            SoundSystem.method_1389 as ((
                                arg0: number,
                                arg1: number,
                                arg2: number,
                                arg3: number,
                                arg4: number,
                                arg5: CombinedLocation,
                                arg6: number,
                                arg7: { field_1368: number; maxDistance: number },
                                arg8: unknown,
                                arg9: number
                            ) => { method_1183: () => number } | undefined) &
                                typeof SoundSystem.method_1389
                        )(
                            SoundType.field_1173,
                            var9,
                            0,
                            var5.field_3689,
                            SubBussType.field_1276,
                            this,
                            var5.field_3694 as number,
                            {
                                field_1368: 0,
                                maxDistance: (var5.field_3690 as number) + (var5.field_3691 as number)
                            },
                            var5.field_3693,
                            this.method_1394()
                        );
                        if (var1 !== undefined) {
                            var1.method_1144(var5.field_3695, var5.field_3696, var5.field_3697, var5.field_3698);
                            var1.start();
                            this.method_1434(var1, var9);
                            const var10 = var5.bgsound_mindelay;
                            const var11 = var5.bgsound_maxdelay;
                            this.field_3792[var4] = Math.floor(var10 + Math.random() * (var11 - var10));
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
        Object.defineProperty(this.prototype, 'field_10', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
