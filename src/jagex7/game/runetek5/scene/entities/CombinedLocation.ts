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

// Candidate method: _dpn = intersectLine
// Candidate method: _ir = gatherDrawCommands
// Candidate method: _jc = destroy

// 789 obf: bootstrap.mj.f
const field_6072 = vec3.create();
// 789 obf: bootstrap.mj.a
const field_6073 = AABB(new Float32Array(3), new Float32Array(3));
// 789 obf: bootstrap.mj.e
const field_6074 = quat4.create();
// 789 obf: bootstrap.mj.d
const field_6075 = [0, 1, 0];
// 789 obf: bootstrap.mj.c
const field_6076 = mat4.create();
// 789 obf: bootstrap.mj.b
const field_6077 = 1;
// 789 obf: bootstrap.mj.h
const field_6078 = 2;
// 789 obf: bootstrap.mj.i
const field_6079 = 4;
// 789 obf: bootstrap.mj
export class CombinedLocation {
    // 789 obf: bootstrap.mj._jkz
    field_3572: unknown;
    // 789 obf: bootstrap.mj._jkx
    field_3573: unknown;
    // 789 obf: bootstrap.mj._hck
    field_1629: unknown;
    // 789 obf: bootstrap.mj._duo
    field_3268: unknown;
    // 789 obf: bootstrap.mj._bqq
    field_1070: Float32Array;
    // 789 obf: bootstrap.mj._bzu
    patchData: unknown;
    // 789 obf: bootstrap.mj._jko
    field_3574:
        | {
              field_3575: unknown;
              field_1411: unknown;
              field_3576: unknown;
              field_1080: number;
              field_3145: unknown;
              field_714: { translate: (arg0: unknown) => void; transform: (arg0: Float32Array) => void };
              field_3577: unknown;
              angle: number;
              level: unknown;
              field_2517: unknown;
              field_2518: unknown;
              field_2010: unknown;
              field_2011: unknown;
              field_3268: unknown;
              field_3269: unknown;
              entity: CombinedLocationSection;
              field_2516: number;
          }[]
        | undefined;
    // 789 obf: bootstrap.mj._jkp
    field_3578!: number[];
    // 789 obf: bootstrap.mj._jkr
    field_3579: boolean;
    // 789 obf: bootstrap.mj._jks
    field_3580: boolean;
    // 789 obf: bootstrap.mj._jkt
    field_3581: boolean;
    // 789 obf: bootstrap.mj._fqj
    field_1744: boolean;
    // 789 obf: bootstrap.mj._jlb
    field_3582: {
        field_3583: unknown;
        field_3584: number;
        field_3585: unknown;
        field_3586: unknown;
        field_3587: unknown;
        field_3588: unknown;
        field_3589: unknown;
        field_3590: unknown;
        field_3591: unknown;
        field_3592: unknown;
    }[];
    // 789 obf: bootstrap.mj._jlc
    field_3593: {
        bgsound_random: number[];
        field_3584: number;
        field_3585: unknown;
        field_3586: unknown;
        field_3587: unknown;
        field_3588: unknown;
        field_3589: unknown;
        field_3590: unknown;
        field_3591: unknown;
        field_3592: unknown;
        bgsound_mindelay: number;
        bgsound_maxdelay: number;
    }[];
    // 789 obf: bootstrap.mj._jle
    field_3594: number[];
    // 789 obf: bootstrap.mj._nj
    renderModel: {
        method_182: () => void;
        method_166: () => void;
        method_1005: () => Float32Array;
        method_1008: () => unknown;
        method_167: () => void;
        method_647: (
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
        method_1032: (arg0: ParticleSystem | undefined, arg1: unknown, arg2: number | undefined, arg3: undefined) => void;
        method_870: (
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
    // 789 obf: bootstrap.mj._bzw
    field_3482: number;
    // 789 obf: bootstrap.mj._bqr
    field_889: Float32Array | undefined;
    // 789 obf: bootstrap.mj._jkv
    field_1651: ParticleSystem | undefined;
    // 789 obf: bootstrap.mj._fqr
    lightSources: PointLightList | undefined;
    // 789 obf: bootstrap.mj._fqs
    field_3595: boolean;
    // 789 obf: bootstrap.mj._jkw
    field_3596: unknown;
    // 789 obf: bootstrap.lc._fsu
    method_165!: typeof Entity.prototype.method_165;
    // 789 obf: bootstrap.lc._frx
    field_235!: number;
    // 789 obf: bootstrap.lc._fvl
    method_1429!: typeof Entity.prototype.method_1429;
    // 789 obf: bootstrap.lc._fsp
    method_1266!: typeof Entity.prototype.method_1266;
    // 789 obf: bootstrap.lc._fsr
    method_435!: typeof Entity.prototype.method_435;
    // 789 obf: bootstrap.lc._fss
    method_1392!: typeof Entity.prototype.method_1392;
    // 789 obf: bootstrap.lc._fsv
    method_1393!: typeof Entity.prototype.method_1393;
    // 789 obf: bootstrap.lc._fsx
    method_1394!: typeof Entity.prototype.method_1394;
    // 789 obf: bootstrap.lc._fsy
    method_1395!: typeof Entity.prototype.method_1395;
    // 789 obf: bootstrap.lc._fsz
    method_1396!: typeof Entity.prototype.method_1396;
    // 789 obf: bootstrap.lc._ftb
    method_1397!: typeof Entity.prototype.method_1397;
    // 789 obf: bootstrap.lc._ftd
    method_1398!: typeof Entity.prototype.method_1398;
    // 789 obf: bootstrap.lc._ftf
    method_1399!: typeof Entity.prototype.method_1399;
    // 789 obf: bootstrap.lc._fth
    method_1400!: typeof Entity.prototype.method_1400;
    // 789 obf: bootstrap.lc._fti
    method_1401!: typeof Entity.prototype.method_1401;
    // 789 obf: bootstrap.lc._ftk
    method_1402!: typeof Entity.prototype.method_1402;
    // 789 obf: bootstrap.lc._ftm
    method_1403!: typeof Entity.prototype.method_1403;
    // 789 obf: bootstrap.lc._fto
    method_1404!: typeof Entity.prototype.method_1404;
    // 789 obf: bootstrap.lc._ftq
    method_1005!: typeof Entity.prototype.method_1005;
    // 789 obf: bootstrap.lc._fts
    method_1405!: typeof Entity.prototype.method_1405;
    // 789 obf: bootstrap.lc._ftt
    method_1391!: typeof Entity.prototype.method_1391;
    // 789 obf: bootstrap.lc._ftu
    method_1406!: typeof Entity.prototype.method_1406;
    // 789 obf: bootstrap.lc._ftw
    method_1407!: typeof Entity.prototype.method_1407;
    // 789 obf: bootstrap.lc._ftx
    method_1408!: typeof Entity.prototype.method_1408;
    // 789 obf: bootstrap.lc._ftz
    method_1409!: typeof Entity.prototype.method_1409;
    // 789 obf: bootstrap.lc._fua
    method_1410!: typeof Entity.prototype.method_1410;
    // 789 obf: bootstrap.lc._bct
    method_573!: typeof Entity.prototype.method_573;
    // 789 obf: bootstrap.lc.getWorldPosition
    getWorldPosition!: typeof Entity.prototype.getWorldPosition;
    // 789 obf: bootstrap.lc._fuc
    method_1411!: typeof Entity.prototype.method_1411;
    // 789 obf: bootstrap.lc._fue
    method_1412!: typeof Entity.prototype.method_1412;
    // 789 obf: bootstrap.lc._fuf
    method_1415!: typeof Entity.prototype.method_1415;
    // 789 obf: bootstrap.lc._fui
    method_1416!: typeof Entity.prototype.method_1416;
    // 789 obf: bootstrap.lc._fuk
    method_1417!: typeof Entity.prototype.method_1417;
    // 789 obf: bootstrap.lc._fum
    method_1418!: typeof Entity.prototype.method_1418;
    // 789 obf: bootstrap.lc._fun
    method_1419!: typeof Entity.prototype.method_1419;
    // 789 obf: bootstrap.lc._fup
    method_1420!: typeof Entity.prototype.method_1420;
    // 789 obf: bootstrap.lc._fut
    method_1421!: typeof Entity.prototype.method_1421;
    // 789 obf: bootstrap.lc._fuu
    method_1422!: typeof Entity.prototype.method_1422;
    // 789 obf: bootstrap.lc._fuw
    method_1423!: typeof Entity.prototype.method_1423;
    // 789 obf: bootstrap.lc._fux
    method_1424!: typeof Entity.prototype.method_1424;
    // 789 obf: bootstrap.lc._fvd
    method_1425!: typeof Entity.prototype.method_1425;
    // 789 obf: bootstrap.lc._fvf
    method_1426!: typeof Entity.prototype.method_1426;
    // 789 obf: bootstrap.lc._fvh
    method_1427!: typeof Entity.prototype.method_1427;
    // 789 obf: bootstrap.lc._fvj
    method_1428!: typeof Entity.prototype.method_1428;
    // 789 obf: bootstrap.lc._fvn
    method_1431!: typeof Entity.prototype.method_1431;
    // 789 obf: bootstrap.lc._fvp
    method_1432!: typeof Entity.prototype.method_1432;
    // 789 obf: bootstrap.lc._fvr
    method_1433!: typeof Entity.prototype.method_1433;
    // 789 obf: bootstrap.lc._fvt
    method_1434!: typeof Entity.prototype.method_1434;
    // 789 obf: bootstrap.lc.node
    node!: {
        method_1005: () => { getHeight: () => number };
        method_1405: (arg0: Float32Array<ArrayBufferLike>) => void;
        method_422: (arg0: unknown) => void;
        method_1435: () => Float32Array<ArrayBufferLike>;
    } | null;
    // 789 obf: bootstrap.lc.parent
    parent!: { method_1404: unknown } | null;
    // 789 obf: bootstrap.lc._fry
    field_1407!: number;
    // 789 obf: bootstrap.lc._frz
    field_1408: { field_1409: unknown; field_1410: unknown }[] | undefined;
    // 789 obf: bootstrap.lc.level
    level!: number;
    // 789 obf: bootstrap.lc._fqy
    field_1411: unknown;
    // 789 obf: bootstrap.lc._ctl
    world!: {
        method_1436: () => { method_1437: (arg0: number, arg1: number) => boolean };
        method_1438: () => { method_1439: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number };
    } | null;
    // 789 obf: bootstrap.lc._fsa
    field_1412!: number;
    // 789 obf: bootstrap.lc._fsb
    field_1413!: number;
    // 789 obf: bootstrap.lc._fsd
    field_1414!: boolean;
    // 789 obf: bootstrap.lc._fse
    field_1415: unknown;
    // 789 obf: bootstrap.lc._fsf
    field_1416!: boolean;
    // 789 obf: bootstrap.lc._fsh
    field_1417!: number;
    // 789 obf: bootstrap.lc._fuh
    field_1418: unknown;
    // 789 obf: bootstrap.lc._fsj
    field_1419!: boolean;
    // 789 obf: bootstrap.lc._fsl
    field_1420!: boolean;
    // 789 obf: bootstrap.lc._fsn
    field_1421!: boolean;

    // 789 obf: bootstrap.mj.<init>
    constructor(
        arg0: unknown,
        arg1: {
            // 789 obf: bootstrap._gtv
            method_437: (arg0: GraphNode) => void;
        },
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: unknown,
        arg6: unknown,
        arg7: unknown,
        arg8: unknown,
        arg9: {
            field_3583: unknown;
            field_3584: number;
            field_3585: unknown;
            field_3586: unknown;
            field_3587: unknown;
            field_3588: unknown;
            field_3589: unknown;
            field_3590: unknown;
            field_3591: unknown;
            field_3592: unknown;
        }[],
        arg10: {
            bgsound_random: number[];
            field_3584: number;
            field_3585: unknown;
            field_3586: unknown;
            field_3587: unknown;
            field_3588: unknown;
            field_3589: unknown;
            field_3590: unknown;
            field_3591: unknown;
            field_3592: unknown;
            bgsound_mindelay: number;
            bgsound_maxdelay: number;
        }[],
        arg11: unknown,
        arg12: unknown,
        arg13: unknown
    );
    // 789 obf: bootstrap.mj.<init>
    constructor(
        arg0: unknown,
        arg1: {
            // 789 obf: bootstrap._gtv
            method_437: (arg0: GraphNode) => void;
        },
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: unknown,
        arg6: unknown,
        arg7: unknown,
        arg8: typeof CombinedLocation.prototype.renderModel,
        arg9: {
            field_3583: unknown;
            field_3584: number;
            field_3585: unknown;
            field_3586: unknown;
            field_3587: unknown;
            field_3588: unknown;
            field_3589: unknown;
            field_3590: unknown;
            field_3591: unknown;
            field_3592: unknown;
        }[],
        arg10: {
            bgsound_random: number[];
            field_3584: number;
            field_3585: unknown;
            field_3586: unknown;
            field_3587: unknown;
            field_3588: unknown;
            field_3589: unknown;
            field_3590: unknown;
            field_3591: unknown;
            field_3592: unknown;
            bgsound_mindelay: number;
            bgsound_maxdelay: number;
        }[],
        arg11: unknown,
        arg12: unknown,
        arg13: typeof CombinedLocation.prototype.field_3574
    ) {
        this.field_1070 = mat3_.create();
        this.patchData = undefined;
        this.field_3574 = undefined;
        (this.field_3578 as number[] | Record<number, number>) = {};
        this.field_3579 = false;
        this.field_3580 = false;
        this.field_3581 = false;
        this.field_1744 = false;

        this.renderModel = null;
        this.field_3482 = 0;
        this.field_889 = new Float32Array(4);
        this.field_1651 = undefined;
        this.lightSources = undefined;
        this.field_3595 = false;
        this.field_3596 = undefined;
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined || arg4 === undefined || arg5 === undefined || arg6 === undefined || arg7 === undefined || arg8 === undefined || arg9 === undefined) {
            throw new Error('752 ');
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
        )(this, Entity, arg1, arg2, arg3, EntityType.field_1669, -1);
        this.field_3573 = arg4;
        this.field_3572 = arg5;
        this.field_1629 = arg6;
        this.field_3268 = arg7;
        if (arg11 !== undefined) {
            this.lightSources = new (PointLightList as (new (arg0: typeof arg11) => PointLightList) & typeof PointLightList)(arg11);
        }
        this.renderModel = arg8;
        this.renderModel!.method_182();
        this.renderModel!.method_166();
        this.patchData = arg12;
        this.field_3574 = arg13;
        this.field_3582 = arg9;
        this.field_3593 = arg10;
        this.field_3594 = new Array<number>(arg10.length);
        for (let var1 = 0; var1 < this.field_3594.length; var1++) {
            this.field_3594[var1] = 0;
        }
        for (let var2 = 0; var2 < this.field_3574!.length; var2++) {
            const var3 = this.field_3574![var2];
            this.field_3578[var3.field_1080] = 0;
            if (!var3.field_3145) {
                var3.field_714.translate((this.method_1266() as { method_1435: () => unknown }).method_1435());
                continue;
            }
            vec3.set(var3.field_3577 as unknown[], field_6072);
            (vec3.method_372 as ((arg0: typeof field_6072) => number[]) & typeof vec3.method_372)(field_6072);
            var3.field_714.translate(field_6072);
            quat4.method_567(field_6075, (-var3.angle * Math.PI) / 2, field_6074);
            quat4.method_413(field_6074, field_6076);
            var3.field_714.transform(field_6076);
            const var4 = new GraphNode();
            arg1.method_437(var4);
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
                var3.field_2517,
                var3.field_2518,
                var3.field_2010,
                var3.field_2011,
                var3.angle,
                var3.field_3268,
                var3.field_3269,
                var3.field_714
            );
            var3.entity = var5;
            var4.method_1956((var3.angle * Math.PI) / 2);
            var4.method_1797(var3.field_3577);
            var4.method_1951(var5);
        }
        this.method_1405(AABB(this.renderModel!.method_1005()));
        this.method_1406(true);
        if (this.renderModel!.method_1008() !== undefined) {
            if (this.field_1651 === undefined) {
                this.field_1651 = new ParticleSystem({ field_259: arg0 });
            }
        } else if (this.field_1651 !== undefined) {
            (this.field_1651 as { method_135: () => void }).method_135();
            this.field_1651 = undefined;
        }

        this.field_3482 = Date.now();
        this.field_889[3] = -1;
    }

    // 789 obf: bootstrap.mj._jc
    method_135(): void {
        this.renderModel!.method_167();
        this.renderModel = null;
        this.method_1431();
        if (this.field_1651 !== undefined) {
            this.field_1651.method_135();
            this.field_1651 = undefined;
        }
    }

    // 789 obf: bootstrap.mj._jlg
    method_3254(
        arg0: {
            // 789 obf: bootstrap._nfr
            field_1080: number;
            // 789 obf: bootstrap._ezs
            entity?: CombinedLocationSection;
        },
        arg1: number
    ): void {
        if ((this.field_3578[arg0.field_1080] & arg1) === 0) {
            this.field_3578[arg0.field_1080] |= arg1;
            if (arg0.entity !== undefined) {
                if ((arg1 & field_6079) !== 0) {
                    arg0.entity.method_2881();
                } else if ((arg1 & ~field_6079) !== 0) {
                    arg0.entity.hide();
                }
            }
        }
    }

    // 789 obf: bootstrap.mj._jlh
    method_3255(
        arg0: {
            // 789 obf: bootstrap._nfr
            field_1080: number;
            // 789 obf: bootstrap._ezs
            entity?: CombinedLocationSection;
        },
        arg1: number
    ): void {
        if ((this.field_3578[arg0.field_1080] & arg1) !== 0) {
            this.field_3578[arg0.field_1080] &= ~arg1;
            if (arg0.entity !== undefined) {
                if ((arg1 & field_6079) !== 0) {
                    arg0.entity.method_2882();
                } else if ((arg1 & ~field_6079) !== 0) {
                    arg0.entity.method_2880();
                }
            }
        }
    }

    // 789 obf: bootstrap.mj._jli
    method_3256(arg0: number, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown): boolean {
        for (let var1 = 0; var1 < this.field_3574!.length; var1++) {
            const var2 = this.field_3574![var1];
            if (!var2.field_3145) {
                continue;
            }
            if (!var2.entity.method_2578() && (arg0 === -1 || var2.field_2516 === arg0) && var2.level === arg1 && var2.field_2517 === arg2 && var2.field_2518 === arg3 && var2.field_2011 === arg4) {
                this.method_3254(var2, field_6077);
                this.field_3579 = true;
                return true;
            }
        }
        return false;
    }

    // 789 obf: bootstrap.mj._jlj
    method_3257(arg0: number, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown): CombinedLocationSection | undefined {
        this.field_3579 = false;
        let var1: CombinedLocationSection | undefined = undefined;
        for (let var2 = 0; var2 < this.field_3574!.length; var2++) {
            const var3 = this.field_3574![var2];
            if (!var3.field_3145) {
                continue;
            }
            if (var3.entity.method_2578() && (arg0 === -1 || var3.field_2516 === arg0) && var3.level === arg1 && var3.field_2517 === arg2 && var3.field_2518 === arg3 && var3.field_2011 === arg4) {
                if ((this.field_3578[var3.field_1080] & field_6077) === field_6077) {
                    this.method_3255(var3, field_6077);
                    var1 = var3.entity;
                }
            } else if ((this.field_3578[var3.field_1080] & field_6077) === field_6077) {
                this.field_3579 = true;
            }
        }
        return var1;
    }

    // 789 obf: bootstrap.mj._jll
    method_3258(
        arg0: CoordFine,
        arg1: {
            // 789 obf: bootstrap._gsz
            field_117: ArrayLike<number>;
        }
    ): void {
        this.field_3579 = false;
        for (let var1 = 0; var1 < this.field_3574!.length; var1++) {
            const var2 = this.field_3574![var1];
            if (!var2.field_3145) {
                continue;
            }
            (var2.entity.method_1266() as { method_422: (arg0: Float32Array<ArrayBufferLike>) => void }).method_422(field_6072);
            if (field_6072[0] >= arg0.field_117[0] && field_6072[0] <= arg1.field_117[0] && field_6072[2] >= arg0.field_117[2] && field_6072[2] <= arg1.field_117[2] && var2.level === arg0.level) {
                this.method_3255(var2, field_6077);
            } else if ((this.field_3578[var2.field_1080] & field_6077) === field_6077) {
                this.field_3579 = true;
            }
        }
    }

    // 789 obf: bootstrap.mj._jlm
    method_3259(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): CombinedLocationSection | undefined {
        for (let var1 = 0; var1 < this.field_3574!.length; var1++) {
            const var2 = this.field_3574![var1];
            if (!var2.field_3145) {
                continue;
            }
            if (var2.level === arg0 && var2.field_2517 === arg1 && var2.field_2518 === arg2 && var2.field_2011 === arg3) {
                return var2.entity;
            }
        }
        return undefined;
    }

    // 789 obf: bootstrap.mj._jlo
    method_3260(): void {
        for (let var1 = 0; var1 < this.field_3574!.length; var1++) {
            if (this.field_3574![var1].field_3575) {
                this.method_3254(this.field_3574![var1], field_6078);
            }
        }
        this.field_3580 = true;
    }

    // 789 obf: bootstrap.mj._jlq
    method_3261(): void {
        for (let var1 = 0; var1 < this.field_3574!.length; var1++) {
            if (this.field_3574![var1].field_3575) {
                this.method_3255(this.field_3574![var1], field_6078);
            }
        }
        this.field_3580 = false;
    }

    // 789 obf: bootstrap.mj._frw
    method_2064(
        arg0: unknown,
        arg1: number[] | Float32Array<ArrayBufferLike>,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: unknown
    ): void {
        mat4.method_417(arg1, this.field_1070);
        const var1 = arg5;
        if (var1 !== MapConstants.field_98 || this.field_3581) {
            for (let var2 = 0; var2 < this.field_3574!.length; var2++) {
                if (this.field_3574![var2].field_1411 !== undefined) {
                    if (LinkMapConstants.method_1678(this.field_3574![var2].field_3576, this.field_3574![var2].field_1411, var1)) {
                        this.method_3254(this.field_3574![var2], field_6079);
                        this.field_3581 = true;
                    } else {
                        this.method_3255(this.field_3574![var2], field_6079);
                    }
                }
            }
            if (var1 === MapConstants.field_98) {
                this.field_3581 = false;
            }
        }
        this.field_3596 = undefined;
        if (this.field_3579 || this.field_3580 || this.field_3581) {
            this.field_3596 = this.field_3578;
        }
    }

    // 789 obf: bootstrap.mj._iv
    method_1414(
        arg0: unknown,
        arg1: number[] | Float32Array<ArrayBufferLike>,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown
    ): void | undefined;
    method_1414(
        this: CombinedLocation,
        arg0: unknown,
        arg1: number[] | Float32Array<ArrayBufferLike>,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown
    ): void | undefined {
        if (this.method_1415(arg0)) {
            for (let var1 = 0; var1 < this.field_3593.length; var1++) {
                --this.field_3594[var1];
            }
            mat4.method_417(arg1, this.field_1070);
            if (this.field_889 !== undefined && this.field_889[3] < 0) {
                this.field_889[3] = (Date.now() - this.field_3482) / 1e3 - 1;
                if (this.field_889[3] >= 0) {
                    this.field_889 = undefined;
                }
            }
            this.method_1413();
            this.method_1417(true);
        } else if (!this.method_1416()) {
            return;
        }

        if (ReflectionManager.method_802()) {
            if (this.field_3268) {
                this.method_1419(false);
                return;
            }
            if (!this.field_1744) {
                this.field_1744 = (this.method_1397() as { method_1827: (arg0: CombinedLocation) => boolean }).method_1827(this);
            }
            if (!this.method_1420()) {
                this.method_1419(false);
                return;
            }
        }
        const var2 = EffectManager.method_715();
        const var3 = var2!.method_459(EffectId.field_542);
        if (var3) {
            const var4 = var2!.method_643(EffectId.field_542);
            if (!this.field_1629 || this.method_1399() > LODLevel.field_213 || var4.method_606() < var4.field_746) {
                this.method_1419(false);
                return;
            }
        }
        const var5 = var2!.method_459(EffectId.field_541);
        if (var5) {
            if (!this.field_1629) {
                this.method_1419(false);
                return;
            }
        }
        const var6 = var2!.method_459(EffectId.field_551);
        if (var6) {
            if (!this.field_1629) {
                this.method_1419(false);
                return;
            }
        }
        const var7 = var2!.method_643(EffectId.field_540);
        this.field_3595 = this.lightSources !== undefined && var7.isEnabled() && !var3;
        if (this.field_3595) {
            const var8 = this.lightSources!.getRecents();
            for (let var9 = 0; var9 < var8.length; var9++) {
                (var8[var9] as { method_1803: (arg0: unknown, arg1: boolean) => void }).method_1803(arg4, false);
            }
        }
        let var10 = MapConstants.field_98;
        if (!var3 && !ReflectionManager.method_802()) {
            var10 = (this.method_1397() as { method_3163: () => number }).method_3163();
        }
        if (var10 !== MapConstants.field_98 || this.field_3581) {
            for (let var11 = 0; var11 < this.field_3574!.length; var11++) {
                if (this.field_3574![var11].field_1411 !== undefined) {
                    if (LinkMapConstants.method_1678(this.field_3574![var11].field_3576, this.field_3574![var11].field_1411, var10)) {
                        this.method_3254(this.field_3574![var11], field_6079);
                        this.field_3581 = true;
                    } else {
                        this.method_3255(this.field_3574![var11], field_6079);
                    }
                }
            }
            if (var10 === MapConstants.field_98) {
                this.field_3581 = false;
            }
        }
        this.field_3596 = undefined;
        if (this.field_3579 || this.field_3580 || this.field_3581) {
            this.field_3596 = this.field_3578;
        }
        this.method_1419(true);
    }

    // 789 obf: bootstrap.mj._ja
    method_1413(): void | undefined {
        if (this.field_889 !== undefined && this.field_889[3] < 0) {
            this.method_1412(DrawableSortFlags.field_1558);
            return;
        }
        let var1 = 0;
        if (this.field_3572) {
            var1 |= DrawableSortFlags.field_1557;
        }
        if (this.field_3573) {
            var1 |= DrawableSortFlags.field_1555;
        }
        if (this.field_1651 !== undefined) {
            var1 |= DrawableSortFlags.field_1557;
        }
        this.method_1412(var1);
    }

    // 789 obf: bootstrap.mj._dpn
    method_533(
        arg0: unknown,
        arg1: unknown,
        arg2: {
            // 789 obf: bootstrap._ljc
            field_3355: unknown;
        }
    ): boolean;

    // 789 obf: bootstrap.mj._dpn
    method_533(
        arg0: unknown,
        arg1: unknown,
        arg2: {
            // 789 obf: bootstrap._ljc
            field_3355: unknown;
        }
    ): unknown {
        const var1 = arg2.field_3355;
        let var2 = (this.method_1266() as { method_1795: () => unknown }).method_1795();
        const var3 = (var2 as { method_533: (arg0: unknown, arg1: unknown) => unknown }).method_533(arg0, arg1);
        if (!var3 || var1 === undefined) {
            return var3;
        }
        for (let var4 = 0; var4 < this.field_3574!.length; var4++) {
            const var5 = this.field_3574![var4];
            if (var5.field_1411 === undefined || var1! > var5.field_1411!) {
                continue;
            }
            if (var5.entity !== undefined) {
                var2 = (var5.entity.method_1266() as { method_1795: () => unknown }).method_1795();
            } else {
                var2 = var5.field_714;
            }
            if ((var2 as { method_533: (arg0: unknown, arg1: unknown) => unknown }).method_533(arg0, arg1)) {
                return true;
            }
        }
        return false;
    }

    // 789 obf: bootstrap.mj._ir
    method_647(arg0: DrawableQueueManager, arg1: unknown, arg2: unknown, arg3: unknown, arg4?: number): void {
        const var1 = EffectManager.method_715();
        const var2 = var1!.method_459(EffectId.field_542);
        const var3 = var1!.method_643(EffectId.field_540);
        const var4 = (this.method_1397() as { method_3164: () => number }).method_3164();
        const var5 = this.method_1399() >= LODLevel.field_213;
        if (this.field_3595) {
            (var3 as { method_631: (arg0: PointLightList | undefined) => void }).method_631(this.lightSources);
        }
        arg0.setDrawGathering(RenderPassType.field_541, this.field_1629);
        arg0.setDrawGathering(RenderPassType.field_551, this.field_1629);
        (
            this.renderModel!.method_647 as (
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
        )(arg0, arg3, arg1, arg2, this.field_1070, null, var5, arg4!, this.field_889, this.method_1393() >= var4, this.field_3596);
        if (this.field_1651 !== undefined && !var2 && !ReflectionManager.method_802() && (arg4 === undefined || arg4 === AlphaMode.field_196)) {
            (this.renderModel!.method_1032 as (arg0: ParticleSystem, arg1: typeof arg2, arg2_2: undefined, arg3: unknown) => void)(
                this.field_1651,
                arg2,
                undefined,
                this.field_3596
            );
            this.field_1651.method_647(arg0, arg1);
        }
        arg0.decreaseDrawCount(RenderPassType.field_551);
        arg0.decreaseDrawCount(RenderPassType.field_541);
        if (this.field_3595) {
            var3.method_632();
        }
    }

    // 789 obf: bootstrap.mj._caa
    method_2048(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): void {
        const var1 = true;
        const var2 = false;
        const var3 = false;
        (
            this.renderModel!.method_870 as (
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
        )(arg2, arg0, arg1, this.field_1070, null, var1, arg3, undefined, var3, this.field_3596);
    }

    // 789 obf: bootstrap.mj._it
    mainDraw(arg0: unknown, arg1: unknown, arg2: unknown, arg3?: number): void {
        const var1 = EffectManager.method_715();
        const var2 = var1!.method_459(EffectId.field_542);
        const var3 = var1!.method_643(EffectId.field_540);
        const var4 = (this.method_1397() as { method_3164: () => number }).method_3164();
        const var5 = this.method_1399() >= LODLevel.field_213;
        if (this.field_3595) {
            (var3 as { method_631: (arg0: PointLightList | undefined) => void }).method_631(this.lightSources);
        }
        (
            this.renderModel!.method_870 as (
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
        )(arg2, arg0, arg1, this.field_1070, null, var5, arg3, this.field_889, this.method_1393() >= var4, this.field_3596);
        if (this.field_1651 !== undefined && !var2 && !ReflectionManager.method_802() && (arg3 === undefined || arg3 === AlphaMode.field_196)) {
            (this.renderModel!.method_1032 as (arg0: ParticleSystem, arg1_2: typeof arg1, arg2: undefined, arg3: unknown) => void)(
                this.field_1651,
                arg1,
                undefined,
                this.field_3596
            );
            (this.field_1651.mainDraw as ((arg0_2: typeof arg0) => void) & typeof this.field_1651.mainDraw)(arg0);
        }
        if (this.field_3595) {
            var3.method_632();
        }
    }

    // 789 obf: bootstrap.mj._jk
    method_1430(): void;
    method_1430(this: CombinedLocation): void {
        let var1:
            | {
                  // 789 obf: bootstrap._pqz
                  method_1229: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;

                  // 789 obf: bootstrap.start
                  start: () => void;
              }
            | undefined;

        this.method_1432();
        for (let var2 = 0; var2 < this.field_3582.length; var2++) {
            const var3 = this.field_3582[var2];
            if (this.method_1433(var3.field_3583)) {
                continue;
            }
            (var1 as
                | {
                      // 789 obf: bootstrap._pqz
                      method_1229: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;

                      // 789 obf: bootstrap.start
                      start: () => void;
                  }
                | { method_1206: () => number }
                | undefined) = (
                SoundSystem.method_1384 as ((
                    arg0: number,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: CombinedLocation,
                    arg6: unknown,
                    arg7: { field_1342: number; maxDistance: number },
                    arg8: unknown,
                    arg9: number
                ) => { method_1206: () => number } | undefined) &
                    typeof SoundSystem.method_1384
            )(
                SoundType.field_1364,
                var3.field_3583 as number,
                -1,
                var3.field_3584,
                SubBussType.field_1338,
                this,
                var3.field_3585,
                {
                    field_1342: 0,
                    maxDistance: (var3.field_3586 as number) + (var3.field_3587 as number)
                },
                var3.field_3588,
                this.method_1393()
            );
            if (var1 !== undefined) {
                var1.method_1229(var3.field_3589, var3.field_3590, var3.field_3591, var3.field_3592);
                var1.start();
                this.method_1434(var1, var3.field_3583);
            }
        }
        for (let var4 = 0; var4 < this.field_3593.length; var4++) {
            const var5 = this.field_3593[var4];
            if (var5 === undefined || this.field_3594[var4] > 0) {
                continue;
            }
            const var6 = this.field_3593[var4].bgsound_random;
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
                                  // 789 obf: bootstrap._pqz
                                  method_1229: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;

                                  // 789 obf: bootstrap.start
                                  start: () => void;
                              }
                            | { method_1206: () => number }
                            | undefined) = (
                            SoundSystem.method_1384 as ((
                                arg0: number,
                                arg1: number,
                                arg2: number,
                                arg3: number,
                                arg4: number,
                                arg5: CombinedLocation,
                                arg6: number,
                                arg7: { field_1342: number; maxDistance: number },
                                arg8: unknown,
                                arg9: number
                            ) => { method_1206: () => number } | undefined) &
                                typeof SoundSystem.method_1384
                        )(
                            SoundType.field_1365,
                            var9,
                            0,
                            var5.field_3584,
                            SubBussType.field_1337,
                            this,
                            var5.field_3585 as number,
                            {
                                field_1342: 0,
                                maxDistance: (var5.field_3586 as number) + (var5.field_3587 as number)
                            },
                            var5.field_3588,
                            this.method_1393()
                        );
                        if (var1 !== undefined) {
                            var1.method_1229(var5.field_3589, var5.field_3590, var5.field_3591, var5.field_3592);
                            var1.start();
                            this.method_1434(var1, var9);
                            const var10 = var5.bgsound_mindelay;
                            const var11 = var5.bgsound_maxdelay;
                            this.field_3594[var4] = Math.floor(var10 + Math.random() * (var11 - var10));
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
        Object.defineProperty(this.prototype, 'field_67', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
