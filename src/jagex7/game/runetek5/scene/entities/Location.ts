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

// Candidate method: _ic = build
// Candidate method: _ir = gatherDrawCommands
// Candidate method: _jc = destroy

// 789 obf: bootstrap.bdb.e
const field_6096 = {};
// 789 obf: bootstrap.bdb.d
const field_6097 = 0;
// 789 obf: bootstrap.bdb.b
const field_6098 = 1;
// 789 obf: bootstrap.bdb.f
const field_6099 = 2;
// 789 obf: bootstrap.bdb.c
const field_6100 = CoordFine();
// 789 obf: bootstrap.bdb
export class Location {
    // 789 obf: bootstrap.bdb._zg
    field_2516: number;
    // 789 obf: bootstrap.bdb._fpp
    field_3664: {
        method_2739: () => unknown;
        method_2740: () => unknown;
        method_1942: () => unknown;
        method_1940: (arg0: number) => number;
        method_1941: (arg0: number) => number;
        method_2735: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: number, arg5: number, arg6: boolean) => number;
    } | null;
    // 789 obf: bootstrap.bdb._dui
    field_2010:
        | {
              method_2706: () => unknown;
              getName: () => unknown;
              method_1262: () => number;
              field_3140: unknown;
              getOffset: () => number[];
              method_2737: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown;
              method_2286: () => unknown;
              method_2741: (
                  arg0: unknown,
                  arg1: number,
                  arg2: number,
                  arg3: number,
                  arg4: boolean,
                  arg5: undefined,
                  arg6: boolean
              ) => unknown;
              method_2701: () => number;
              method_2734: (
                  arg0: {
                      method_2739: () => unknown;
                      method_2740: () => unknown;
                      method_1942: () => unknown;
                      method_1940: (arg0: number) => number;
                      method_1941: (arg0: number) => number;
                      method_2735: (
                          arg0: unknown,
                          arg1: unknown,
                          arg2: number,
                          arg3: number,
                          arg4: number,
                          arg5: number,
                          arg6: boolean
                      ) => number;
                  } | null,
                  arg1: number,
                  arg2: unknown,
                  arg3: number,
                  arg4: number,
                  arg5: number,
                  arg6: number,
                  arg7: boolean
              ) => boolean;
              method_2736: (
                  arg0: {
                      method_2739: () => unknown;
                      method_2740: () => unknown;
                      method_1942: () => unknown;
                      method_1940: (arg0: number) => number;
                      method_1941: (arg0: number) => number;
                      method_2735: (
                          arg0: unknown,
                          arg1: unknown,
                          arg2: number,
                          arg3: number,
                          arg4: number,
                          arg5: number,
                          arg6: boolean
                      ) => number;
                  } | null,
                  arg1: unknown,
                  arg2: number,
                  arg3: number,
                  arg4: number,
                  arg5: number,
                  arg6: boolean
              ) => unknown;
              field_3139: unknown;
              method_2705: (arg0: number) => unknown;
              method_1942: () => unknown;
              method_2698: () => unknown;
              method_2711: (arg0: number, arg1: boolean) => unknown;
              method_2710: (arg0: number) => number;
              method_1940: (arg0: number) => unknown;
              method_1941: (arg0: number) => unknown;
              method_2713: () => number;
              method_2721: () => number;
              method_2716: () => number;
              method_2714: () => number;
              method_2715: () => number;
              method_2722: () => unknown;
              method_2723: () => unknown;
              method_2724: () => unknown;
              method_2725: () => unknown;
              method_2728: () => number[];
              method_2729: () => number;
              method_2730: () => unknown;
              method_2731: () => unknown;
              method_2732: () => unknown;
              method_2733: () => unknown;
              method_2726: () => number;
              method_2727: () => number;
          }
        | null
        | undefined;
    // 789 obf: bootstrap.bdb._duo
    field_3268: boolean;
    // 789 obf: bootstrap.bdb._fqy
    field_1411: unknown;
    // 789 obf: bootstrap.bdb._duk
    field_2011: number;
    // 789 obf: bootstrap.bdb._dum
    angle: number;
    // 789 obf: bootstrap.bdb._fqz
    field_3115: boolean;
    // 789 obf: bootstrap.bdb._frt
    field_3655!: boolean;
    // 789 obf: bootstrap.bdb._fpr
    customisation: unknown;
    // 789 obf: bootstrap.bdb._duh
    field_2218: CoordGrid;
    // 789 obf: bootstrap.bdb._frd
    field_2220: number;
    // 789 obf: bootstrap.bdb._frb
    field_2219: number;
    // 789 obf: bootstrap.bdb._fpt
    centreHeight: number;
    // 789 obf: bootstrap.bdb._fpv
    field_3563: number;
    // 789 obf: bootstrap.bdb._fpx
    field_3562: boolean;
    // 789 obf: bootstrap.bdb._dus
    hidden: boolean;
    // 789 obf: bootstrap.bdb._dut
    field_3270: boolean;
    // 789 obf: bootstrap.bdb._fpy
    field_3665: number | undefined;
    // 789 obf: bootstrap.bdb._fpz
    field_3666: undefined;
    // 789 obf: bootstrap.bdb._fqb
    field_3667: number;
    // 789 obf: bootstrap.bdb._fqc
    field_3668: unknown;
    // 789 obf: bootstrap.bdb._bqq
    field_1070: Float32Array;
    // 789 obf: bootstrap.bdb._bzu
    patchData: { waterColour: unknown; patchOrigin: number[]; colourEndDistance: number; colourStartDistance: number } | undefined;
    // 789 obf: bootstrap.bdb._fqe
    field_1727: Float32Array | undefined;
    // 789 obf: bootstrap.bdb._fqf
    field_1728: Float32Array | undefined;
    // 789 obf: bootstrap.bdb._bzw
    field_3482: number;
    // 789 obf: bootstrap.bdb._bqr
    field_889: Float32Array | undefined;
    // 789 obf: bootstrap.bdb._no
    sourceModel: unknown;
    // 789 obf: bootstrap.bdb._nj
    renderModel: ModelRT7 | null | undefined;
    // 789 obf: bootstrap.bdb._fqg
    field_3669: BuildSingleLocationMain | undefined;
    // 789 obf: bootstrap.bdb._frp
    field_3670: { renderModel: { method_167: () => void; method_166: () => void }; sourceModel: unknown } | undefined;
    // 789 obf: bootstrap.bdb._fqh
    field_3671: boolean;
    // 789 obf: bootstrap.bdb._fqj
    field_1744: boolean;
    // 789 obf: bootstrap.bdb._fqk
    field_3661: number;
    // 789 obf: bootstrap.bdb._fql
    field_1737: AnimatedModel | undefined;
    // 789 obf: bootstrap.bdb._fqn
    field_890: unknown;
    // 789 obf: bootstrap.bdb._fqo
    animationSeq: unknown;
    // 789 obf: bootstrap.bdb._fqq
    field_3672: number;
    // 789 obf: bootstrap.bdb._fqr
    lightSources: PointLightList | undefined;
    // 789 obf: bootstrap.bdb._fqs
    field_3595: boolean;
    // 789 obf: bootstrap.bdb._fqu
    field_3673: number;
    // 789 obf: bootstrap.bdb._frv
    field_3674: number | undefined;
    // 789 obf: bootstrap.lc._fsp
    method_1266!: typeof Entity.prototype.method_1266;
    // 789 obf: bootstrap.lc._fsr
    method_435!: typeof Entity.prototype.method_435;
    // 789 obf: bootstrap.lc._fss
    method_1392!: typeof Entity.prototype.method_1392;
    // 789 obf: bootstrap.lc._fsu
    method_165!: typeof Entity.prototype.method_165;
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
    // 789 obf: bootstrap.lc._fvl
    method_1429!: typeof Entity.prototype.method_1429;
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
    // 789 obf: bootstrap.lc._frx
    field_235!: number;
    // 789 obf: bootstrap.lc._fry
    field_1407!: number;
    // 789 obf: bootstrap.lc._frz
    field_1408: { field_1409: unknown; field_1410: unknown }[] | undefined;
    // 789 obf: bootstrap.lc.level
    level!: number;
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

    // 789 obf: bootstrap.bdb.<init>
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
        this.field_2516 = -1;
        this.field_3664 = null;
        this.field_2010 = null;

        this.customisation = undefined;

        this.centreHeight = -1;
        this.field_3563 = -1;
        this.field_3562 = false;
        this.hidden = false;
        this.field_3270 = false;
        this.field_3665 = undefined;
        this.field_3666 = undefined;
        this.field_3667 = -1;
        this.field_3668 = undefined;
        this.field_1070 = mat3_.create();
        this.patchData = undefined;
        this.field_1727 = undefined;
        this.field_1728 = undefined;
        this.field_3482 = 0;
        this.field_889 = new Float32Array(4);
        this.sourceModel = null;
        this.renderModel = null;
        this.field_3669 = undefined;

        this.field_3671 = false;
        this.field_1744 = false;
        this.field_3661 = -1;
        this.field_1737 = undefined;
        this.field_890 = undefined;
        this.animationSeq = undefined;
        this.field_3672 = 0;
        this.lightSources = undefined;
        this.field_3595 = false;
        this.field_3673 = 0;
        if (arg0 !== undefined && arg1 !== undefined && arg2 !== undefined && arg3 !== undefined && arg5 !== undefined && arg6 !== undefined && arg7 !== undefined && arg8 !== undefined && arg4 !== undefined && arg17 !== undefined && arg9 !== undefined && arg10 !== undefined && arg11 !== undefined && arg12 !== undefined) {
            BrowserRuntime.method_36(this, Entity, arg0, arg1, arg2, EntityType.field_1664, arg3);
            this.field_2516 = this.field_3667 = arg4;
            this.field_3268 = arg8;
            this.field_1411 = arg13;
            this.field_2011 = arg5;
            this.angle = arg6;
            this.field_3115 = arg7;
            if (arg14 !== undefined) {
                this.lightSources = new (PointLightList as (new (arg0: typeof arg14) => PointLightList) & typeof PointLightList)(arg14);
            }
            this.field_2218 = new CoordGrid(arg3, arg9, arg10);
            this.field_2219 = arg11;
            this.field_2220 = arg12;
            if (arg15 !== undefined) {
                this.field_3563 = arg15;
            }
            if (arg5 === LocShape.field_1950 && arg16 !== undefined) {
                this.field_3562 = arg16;
            }
            this.renderModel = arg17;
            this.renderModel!.method_182();
            this.renderModel!.method_166();
            if (this.field_2010 !== null && (this.field_2010 as { method_2706: () => unknown }).method_2706() !== null) {
                this.method_1405(AABB((this.field_2010 as { method_2706: () => Float32Array<ArrayBufferLike> }).method_2706()));
            } else {
                this.method_1405(AABB(this.renderModel!.method_1005() as Float32Array<ArrayBufferLike>));
            }
            this.field_3482 = Date.now();
            this.field_889[3] = -1;
            this.field_3665 = field_6097;
        } else if (arg0 !== undefined && arg1 !== undefined && arg2 !== undefined && arg3 !== undefined && arg5 !== undefined && arg6 !== undefined && arg7 !== undefined && arg8 !== undefined && arg4 !== undefined && arg9 !== undefined && arg10 !== undefined && arg11 !== undefined && arg12 !== undefined) {
            BrowserRuntime.method_36(this, Entity, arg0, arg1, arg2, EntityType.field_1664, arg3);
            this.field_2516 = this.field_3667 = arg4;
            this.field_3268 = arg8;
            this.field_1411 = arg13;
            this.field_2011 = arg5;
            this.angle = arg6;
            this.field_3115 = arg7;
            if (arg14 !== undefined) {
                this.lightSources = new (PointLightList as (new (arg0: typeof arg14) => PointLightList) & typeof PointLightList)(arg14);
            }
            this.field_2218 = new CoordGrid(arg3, arg9, arg10);
            this.field_2219 = arg11;
            this.field_2220 = arg12;
            if (arg18 !== undefined) {
                this.field_3668 = arg18;
            }
            if (arg19 !== undefined) {
                this.customisation = arg19;
            }
            if (arg15 !== undefined) {
                this.field_3563 = arg15;
            }
            if (arg5 === LocShape.field_1950 && arg16 !== undefined) {
                this.field_3562 = arg16;
            }
            this.field_3665 = field_6098;
        } else {
            throw new Error('619 ');
        }
    }

    // 789 obf: bootstrap.bdb._ber
    getID(): number {
        return this.field_2516;
    }

    // 789 obf: bootstrap.bdb._duu
    method_2878(): unknown {
        return this.field_2010;
    }

    // 789 obf: bootstrap.bdb._duw
    method_2063(): unknown {
        return this.field_3664;
    }

    // 789 obf: bootstrap.bdb._frf
    method_2287(): number {
        return this.angle;
    }

    // 789 obf: bootstrap.bdb.getName
    getName(): unknown {
        return this.field_2010!.getName();
    }

    // 789 obf: bootstrap.bdb._frh
    method_2288(): number {
        return this.field_2011;
    }

    // 789 obf: bootstrap.bdb._dux
    method_2879(): CoordGrid {
        return this.field_2218;
    }

    // 789 obf: bootstrap.bdb._dvc
    method_2883(): boolean {
        return true;
    }

    // 789 obf: bootstrap.bdb._bzs
    method_2578(): boolean {
        return this.hidden;
    }

    // 789 obf: bootstrap.bdb._dve
    method_2884(): boolean {
        return this.field_3270;
    }

    // 789 obf: bootstrap.bdb._frj
    method_3299(arg0: number): void {
        this.field_3661 = arg0;
    }

    // 789 obf: bootstrap.bdb._frk
    method_3300(): number {
        return this.field_3661;
    }

    // 789 obf: bootstrap.bdb._frl
    method_3301(): boolean {
        if (this.renderModel === null || this.field_3668 !== undefined) {
            return true;
        }
        return false;
    }

    // 789 obf: bootstrap.bdb.hide
    hide(): void {
        this.hidden = true;
        if (this.field_3674 !== field_6097) {
            this.method_2885(field_6099);
        }
    }

    // 789 obf: bootstrap.bdb._duy
    method_2880(): void {
        this.hidden = false;
        if (this.field_3674 !== field_6097) {
            this.method_2885(field_6098);
        }
    }

    // 789 obf: bootstrap.bdb._duz
    method_2881(): void {
        this.field_3270 = true;
        if (this.field_3674 !== field_6097) {
            this.method_2885(field_6099);
        }
    }

    // 789 obf: bootstrap.bdb._dvb
    method_2882(): void {
        this.field_3270 = false;
        if (this.field_3674 !== field_6097) {
            this.method_2885(field_6098);
        }
    }

    // 789 obf: bootstrap.bdb._frn
    method_3302(): void {
        this.field_3669 = undefined;
        this.field_3670!.renderModel.method_167();
        this.field_3670 = undefined;
    }

    // 789 obf: bootstrap.bdb._frq
    method_1662(arg0: unknown, arg1: number): void {
        this.animationSeq = arg0;
        this.field_3672 = arg1;
        this.method_1404(1);
    }

    // 789 obf: bootstrap.bdb._frs
    method_3303(): boolean {
        if (this.field_2010!.method_1262() !== -1 && (!this.field_2010!.field_3140 || (this.world as ({ method_1436: () => { method_1437: (arg0: number, arg1: number) => boolean }; method_1438: () => { method_1439: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number; }; } | null) & { method_2233: () => { field_1110: { getValue: () => number } } }).method_2233().field_1110.getValue() === AnimationDetailOption.HIGH)) {
            return true;
        }
        if (this.animationSeq !== undefined) {
            return true;
        }
        if (this.renderModel!.method_1008() !== undefined) {
            return true;
        }
        if (this.field_1737 !== undefined && this.field_1737.method_1664()) {
            return true;
        }
        return false;
    }

    // 789 obf: bootstrap.bdb._ic
    method_1537(
        arg0: typeof RT7Core | undefined,
        arg1: unknown,
        arg2: typeof ConfigProvider,
        arg3: {
            // 789 obf: bootstrap._gxi
            method_3157: (arg0: BuildSingleLocationMain | undefined) => boolean;
        },
        arg4: unknown,
        arg5: unknown
    ): undefined;
    method_1537(
        this: Location,
        arg0: typeof RT7Core | undefined,
        arg1: unknown,
        arg2: typeof ConfigProvider,
        arg3: {
            // 789 obf: bootstrap._gxi
            method_3157: (arg0: BuildSingleLocationMain | undefined) => boolean;
        },
        arg4: unknown,
        arg5: unknown
    ): undefined {
        if (this.field_3664 === null) {
            this.field_3664 = arg2.method_1493(Js5ConfigGroup_.field_485.field_480, this.field_2516) as {
                method_2739: () => unknown;
                method_2740: () => unknown;
                method_1942: () => unknown;
                method_1940: (arg0: number) => number;
                method_1941: (arg0: number) => number;
                method_2735: (
                    arg0: unknown,
                    arg1: unknown,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: number,
                    arg6: boolean
                ) => number;
            } | null;
            if (this.field_3664 === null) {
                return;
            }
            if (this.field_3664.method_2739()) {
                this.field_2010 = this.field_3664.method_2740() as typeof this.field_2010;
                if (this.field_2010 === null) {
                    this.field_3664 = null;
                    return;
                }
            } else {
                (this.field_2010 as
                    | typeof this.field_2010
                    | {
                          method_2739: () => unknown;
                          method_2740: () => unknown;
                          method_1942: () => unknown;
                          method_1940: (arg0: number) => number;
                          method_1941: (arg0: number) => number;
                          method_2735: (
                              arg0: unknown,
                              arg1: unknown,
                              arg2: number,
                              arg3: number,
                              arg4: number,
                              arg5: number,
                              arg6: boolean
                          ) => number;
                      }) = this.field_3664;
            }
            if (this.field_3664.method_1942() || this.field_3664.method_2739()) {
                this.method_1408(new Capsule({ empty: true }));
            }
            if (!this.field_3664.method_1942()) {
                this.method_1406(true);
            }
        }
        if (this.field_2010 === undefined) {
            this.method_1400(this.method_1401());
            return;
        }
        const var1 = this.field_2218.x * MapConstants.field_101;
        const var2 = this.field_2218.field_118 * MapConstants.field_101;
        const var3 = this.field_3664.method_1940(this.angle) * MapConstants.field_101;
        const var4 = this.field_3664.method_1941(this.angle) * MapConstants.field_101;
        if (this.centreHeight === -1) {
            this.centreHeight = this.field_3664.method_2735(
                this.field_3664,
                (this.method_1397() as { method_1438: () => unknown }).method_1438(),
                this.method_1422(var1, var2),
                this.field_2218.x,
                this.field_2218.field_118,
                this.angle,
                !this.field_3268
            );
            if (this.centreHeight !== -1) {
                const var5 = this.method_1266();
                const var6 = this.field_2010!.getOffset();
                (
                    LocShape.method_1894 as ((
                        arg0: number,
                        arg1: number,
                        arg2: number,
                        arg3: boolean,
                        arg4: typeof field_6096
                    ) => ReturnType<typeof LocShape.method_1894>) &
                        typeof LocShape.method_1894
                )(this.field_2011, this.angle, this.field_3563, this.field_3562, field_6096);
                const var7 =
                    this.field_2219 * MapConstants.field_101 +
                    var3 / 2 +
                    (var6 === null ? 0 : var6[0]) +
                    (field_6096 as typeof field_6096 & { field_1939: number }).field_1939;
                const var8 =
                    this.field_2220 * MapConstants.field_101 +
                    var4 / 2 +
                    (var6 === null ? 0 : var6[2]) +
                    (field_6096 as typeof field_6096 & { field_1940: number }).field_1940;
                (var5 as { method_1956: (arg0: unknown) => void }).method_1956(
                    (field_6096 as typeof field_6096 & { field_1938: unknown }).field_1938
                );
                (var5 as { method_1954: (arg0: number, arg1: number, arg2: number) => void }).method_1954(
                    var7,
                    this.centreHeight + (var6 === null ? 0 : var6[1]),
                    var8
                );
            }
        }
        if (this.centreHeight === -1) {
            return;
        }
        if (this.field_1411 === undefined) {
            this.field_1411 = this.field_2010!.method_2737(
                (this.method_1397() as { method_1436: () => unknown }).method_1436(),
                this.method_1393(),
                this.field_2218.x,
                this.field_2218.field_118,
                this.angle
            );
        }
        if (this.lightSources === undefined) {
            const var9 = this.method_1397();
            field_6100.level = this.level;
            const var10 = var1 + var3 / 2;
            const var11 = var2 + var4 / 2;
            field_6100.field_117[0] = var10;
            field_6100.field_117[1] = this.centreHeight;
            field_6100.field_117[2] = var11;
            const var12 = new Array<unknown>(PointLightConstants.field_631);
            const var13 = (this.method_1397() as { method_1802: (arg0: CoordFine, arg1: unknown[], arg2: boolean) => number }).method_1802(
                field_6100,
                var12,
                false
            );
            if (var13 === -1) {
                return;
            }
            var12.length = var13;
            this.lightSources = new PointLightList(var12);
        }
        if (this.renderModel === null || this.field_3671) {
            if (this.field_2010!.method_2286() !== null) {
                if (this.field_3669 === undefined) {
                    this.field_3670 = (
                        this.field_2010!.method_2741 as (
                            arg0: typeof arg4,
                            arg1: number,
                            arg2: number,
                            arg3: number,
                            arg4_2: boolean,
                            arg5: unknown,
                            arg6: boolean
                        ) => { renderModel: { method_167: () => void; method_166: () => void }; sourceModel: unknown } | undefined
                    )(arg4, AssetPriority.field_1566, this.field_2011, this.angle, this.field_3115, this.customisation, true) as
                        { renderModel: { method_167: () => void; method_166: () => void }; sourceModel: unknown } | undefined;
                    if (this.field_3670 === null) {
                        return;
                    }
                    if (this.field_3670 !== undefined) {
                        this.field_3670.renderModel.method_166();
                        this.sourceModel = this.field_3670.sourceModel;
                        const var14 = this.field_2010!.method_2701();
                        if (var14 === HillChange.field_559 || var14 === HillChange.field_560 || var14 === HillChange.field_561) {
                            this.field_3655 = this.field_2010!.method_2734(
                                this.field_3664,
                                this.centreHeight,
                                (this.method_1397() as { method_1438: () => unknown }).method_1438(),
                                this.method_1422(var1, var2),
                                this.field_2218.x,
                                this.field_2218.field_118,
                                this.angle,
                                !this.field_3268
                            );
                        } else {
                            this.field_3655 = false;
                        }
                        let var15: unknown = null;
                        if (this.field_3655 === false && var14 !== HillChange.field_558) {
                            var15 = this.field_2010!.method_2736(
                                this.field_3664,
                                (this.method_1397() as { method_1438: () => unknown }).method_1438(),
                                this.method_1422(var1, var2),
                                this.field_2218.x,
                                this.field_2218.field_118,
                                this.angle,
                                !this.field_3268
                            );
                            if (var15 === undefined) {
                                var15 = null;
                            }
                        }
                        this.field_3669 = new (
                            BuildSingleLocationMain as (new (
                                arg0: number,
                                arg1: unknown,
                                arg2: {
                                    method_2739: () => unknown;
                                    method_2740: () => unknown;
                                    method_1942: () => unknown;
                                    method_1940: (arg0: number) => number;
                                    method_1941: (arg0: number) => number;
                                    method_2735: (
                                        arg0: unknown,
                                        arg1: unknown,
                                        arg2: number,
                                        arg3: number,
                                        arg4: number,
                                        arg5: number,
                                        arg6: boolean
                                    ) => number;
                                },
                                arg3: { method_167: () => void; method_166: () => void },
                                arg4: number,
                                arg5: number,
                                arg6: typeof var15
                            ) => BuildSingleLocationMain) &
                                typeof BuildSingleLocationMain
                        )(
                            AssetPriority.field_1566,
                            this.field_2010,
                            this.field_3664,
                            this.field_3670.renderModel,
                            this.angle,
                            this.centreHeight,
                            var15
                        );
                        if (!arg3.method_3157(this.field_3669)) {
                            this.method_3302();
                            return;
                        }
                    } else {
                        this.renderModel = undefined;
                    }
                }
                if (this.field_3669 !== undefined) {
                    const var16 = this.field_3669.method_2213();
                    if (!(var16 as { field_3280: unknown }).field_3280) {
                        return;
                    } else if (!(var16 as { field_3282: unknown }).field_3282) {
                        this.method_3302();
                        return;
                    }

                    const var17 = this.field_3669.method_2674();
                    if ((var17 as { hillTransform: unknown }).hillTransform !== undefined) {
                        this.field_1727 = new (Float32Array as (new (arg0: unknown) => Float32Array<ArrayBuffer>) & typeof Float32Array)(
                            (var17 as { hillTransform: unknown }).hillTransform
                        );
                    }
                    if (this.field_3671 && this.renderModel !== null) {
                        this.method_135();
                    }
                    this.field_3671 = false;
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
                    this.renderModel.method_166();
                    this.renderModel.method_182();
                    if (this.field_2010!.method_2706() !== null) {
                        this.method_1405(AABB(this.field_2010!.method_2706() as Float32Array<ArrayBufferLike>));
                    } else {
                        this.method_1405(AABB(this.renderModel.method_1005() as Float32Array<ArrayBufferLike>));
                    }
                    this.method_3302();
                }
            } else {
                this.renderModel = undefined;
            }
        }
        let var18 = true;
        if (this.renderModel !== undefined) {
            if (this.patchData === undefined && (this.method_1266() as { method_1798: () => unknown }).method_1798()) {
                this.patchData = (
                    this.method_435() as {
                        method_3304: (
                            arg0: unknown
                        ) =>
                            | { waterColour: unknown; patchOrigin: number[]; colourEndDistance: number; colourStartDistance: number }
                            | undefined;
                    }
                ).method_3304((this.method_1266() as { method_1435: () => unknown }).method_1435());
            }
            if (this.method_3303()) {
                if (this.field_1737 === undefined) {
                    if (this.sourceModel === null) {
                        const var19 = (
                            this.field_2010!.method_2741 as (
                                arg0: typeof arg4,
                                arg1: number,
                                arg2: number,
                                arg3: number,
                                arg4_2: boolean,
                                arg5: unknown,
                                arg6: boolean
                            ) => unknown
                        )(arg4, AssetPriority.field_605, this.field_2011, this.angle, this.field_3115, this.customisation, true);
                        if (var19 !== null) {
                            this.sourceModel = (var19 as typeof var19 & { sourceModel: unknown }).sourceModel;
                        } else {
                            var18 = false;
                        }
                    }
                    if (this.sourceModel !== null) {
                        this.field_1737 = new AnimatedModel(
                            arg2,
                            arg3,
                            false,
                            AnimationConstants.field_645,
                            this.method_1513,
                            this,
                            this.field_2010!.field_3139 as boolean | undefined
                        );
                        if (!this.field_2010!.field_3140 || (this.world as ({ method_1436: () => { method_1437: (arg0: number, arg1: number) => boolean }; method_1438: () => { method_1439: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number; }; } | null) & { method_2233: () => { field_1110: { getValue: () => number } } }).method_2233().field_1110.getValue() === AnimationDetailOption.HIGH) {
                            this.field_1737.method_1663(this.field_2010!.method_1262());
                        }
                    }
                }
                if (this.field_1737 !== undefined) {
                    if (this.animationSeq !== undefined) {
                        (this.field_1737.method_1662 as ((arg0: {} | null, arg1: number) => boolean) & typeof this.field_1737.method_1662)(
                            this.animationSeq,
                            this.field_3672
                        );
                        this.animationSeq = undefined;
                    }
                    (
                        this.field_1737.method_1537 as ((
                            arg0_2: typeof arg5,
                            arg1: typeof arg0,
                            arg2: ModelRT7 | null,
                            arg3: unknown,
                            arg4: number
                        ) => boolean) &
                            typeof this.field_1737.method_1537
                    )(arg5, arg0, this.renderModel, this.sourceModel, 0);
                    var18 = !this.field_1737.method_1655() && !this.field_1737.method_1651();
                }
            } else {
                this.field_1737 = undefined;
            }
        }
        if (this.field_3668 !== undefined) {
            (this.method_435() as { method_2295: (arg0: {} | null, arg1: Location) => void }).method_2295(this.field_3668, this);
            this.field_3668 = undefined;
        }
        if (this.hidden === true || this.method_2885(this.field_3665)) {
            this.field_3674 = this.field_3665;
            this.field_3665 = field_6097;
        } else {
            var18 = false;
        }
        if (var18) {
            this.method_1400(this.method_1401());
        }
    }

    // 789 obf: bootstrap.bdb._jc
    method_135(): void {
        this.method_2885(field_6099);
        if (this.renderModel !== null && this.renderModel !== undefined) {
            this.renderModel.method_167();
            this.renderModel = null;
        }
        this.sourceModel = null;
        if (this.field_1737 !== undefined) {
            this.field_1737.method_135();
            this.field_1737 = undefined;
        }
        this.field_890 = undefined;
        this.method_1431();
    }

    // 789 obf: bootstrap.bdb._ir
    method_647(arg0: DrawableQueueManager, arg1: unknown, arg2: unknown, arg3: unknown, arg4?: number): void {
        const var1 = EffectManager.method_715();
        const var2 = var1!.method_459(EffectId.field_542);
        const var3 = var1!.method_643(EffectId.field_540);
        if (this.field_3595) {
            (var3 as { method_631: (arg0: PointLightList | undefined) => void }).method_631(this.lightSources);
        }
        if (this.patchData !== undefined) {
            var1!.method_546(EffectId.field_547);
            const var4 = var1!.method_643(EffectId.field_547);
            (var4 as { method_639: (arg0: unknown) => void }).method_639(this.patchData.waterColour);
            var4.method_640(
                this.patchData.patchOrigin[1] - this.patchData.colourEndDistance,
                this.patchData.patchOrigin[1] - this.patchData.colourStartDistance
            );
        }
        const var5 = this.field_2010!.method_2705(this.field_2011);
        arg0.setDrawGathering(RenderPassType.field_541, var5);
        arg0.setDrawGathering(RenderPassType.field_551, var5);
        const var6 = (this.method_1397() as { method_3164: () => number }).method_3164();
        const var7 = (!this.field_2010!.method_1942() && this.method_1393() >= var6) || this.method_1393() > var6;
        (
            this.renderModel!.method_647 as ((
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
                typeof ModelRT7.prototype.method_647
        )(arg0, arg3, arg1, this.field_1728 ?? arg2, this.field_1070, this.field_890, false, arg4, this.field_889, var7);
        if (this.patchData !== undefined) {
            var1!.method_545(EffectId.field_547);
        }
        if (this.field_1737 !== undefined && !var2 && !var1!.method_459(EffectId.field_541) && (arg4 === undefined || arg4 === AlphaMode.field_196)) {
            (this.field_1737.method_1674 as ((arg0_2: typeof arg0, arg1_2: typeof arg1) => void) & typeof this.field_1737.method_1674)(
                arg0,
                arg1
            );
        }
        arg0.decreaseDrawCount(RenderPassType.field_551);
        arg0.decreaseDrawCount(RenderPassType.field_541);
        if (this.field_3595) {
            var3.method_632();
        }
    }

    // 789 obf: bootstrap.bdb._caa
    method_2048(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): undefined {
        if (this.renderModel === undefined) {
            return;
        }
        if (this.field_3268 || this.hidden) {
            return;
        }
        if (this.field_2010 === undefined) {
            return;
        }
        if (this.renderModel === null || this.field_2010 === null) {
            return;
        }
        if (this.field_2010.method_2698()) {
            return;
        }
        const var1 = false;
        const var2 = true;
        const var3 = false;
        (
            this.renderModel.method_870 as ((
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
                typeof this.renderModel.method_870
        )(0, arg0, this.field_1728 ?? arg1, this.field_1070, this.field_890, var2, arg3, undefined, var3);
    }

    // 789 obf: bootstrap.bdb._it
    mainDraw(arg0: unknown, arg1: unknown, arg2: unknown, arg3?: number): void {
        const var1 = EffectManager.method_715();
        const var2 = var1!.method_459(EffectId.field_542);
        const var3 = var1!.method_643(EffectId.field_540);
        if (this.field_3595) {
            (var3 as { method_631: (arg0: PointLightList | undefined) => void }).method_631(this.lightSources);
        }
        if (this.patchData !== undefined) {
            var1!.method_546(EffectId.field_547);
            const var4 = var1!.method_643(EffectId.field_547);
            (var4 as { method_639: (arg0: unknown) => void }).method_639(this.patchData.waterColour);
            var4.method_640(
                this.patchData.patchOrigin[1] - this.patchData.colourEndDistance,
                this.patchData.patchOrigin[1] - this.patchData.colourStartDistance
            );
        }
        const var5 = (this.method_1397() as { method_3164: () => number }).method_3164();
        const var6 = (!this.field_2010!.method_1942() && this.method_1393() >= var5) || this.method_1393() > var5;
        (
            this.renderModel!.method_870 as ((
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
                typeof ModelRT7.prototype.method_870
        )(arg2, arg0, this.field_1728 ?? arg1, this.field_1070, this.field_890, false, arg3, this.field_889, var6);
        if (this.patchData !== undefined) {
            var1!.method_545(EffectId.field_547);
        }
        if (this.field_1737 !== undefined && !var2 && !var1!.method_459(EffectId.field_541) && (arg3 === undefined || arg3 === AlphaMode.field_196)) {
            this.field_1737.method_1675(arg0);
        }
        if (this.field_3595) {
            var3.method_632();
        }
    }

    // 789 obf: bootstrap.bdb._frw
    method_2064(arg0: unknown, arg1: Float32Array, arg2: unknown, arg3: unknown, arg4: unknown): void {
        if (this.field_1727 !== undefined) {
            if (this.field_1728 === undefined) {
                this.field_1728 = mat4.create();
            }
            mat4.method_371(arg1, this.field_1727, this.field_1728);
        } else {
            this.field_1728 = undefined;
        }
        const var1 = this.field_1728 ?? arg1;
        mat4.method_417(var1, this.field_1070);
        if (this.field_1737 !== undefined) {
            this.field_890 = this.field_1737.method_1670(arg4, 0);
        } else {
            this.field_890 = undefined;
        }
    }

    // 789 obf: bootstrap.bdb._iv
    method_1414(arg0: unknown, arg1: Float32Array, arg2: unknown, arg3: unknown, arg4: unknown): void | undefined;
    method_1414(this: Location, arg0: unknown, arg1: Float32Array, arg2: unknown, arg3: unknown, arg4: unknown): void | undefined {
        if (this.method_1415(arg0)) {
            if (this.field_3664 === null || this.hidden) {
                this.method_1417(false);
                return;
            }
            const var1 = this.field_3664.method_2740();
            if (var1 === undefined) {
                this.method_135();
                this.field_2010 = var1;
                this.field_3667 = -1;
            } else if (var1 !== null && ((this.renderModel === null && (var1 as typeof var1 & { method_2286: () => unknown }).method_2286() !== null) || this.field_3667 !== (var1 as typeof var1 & { method_741: () => number }).method_741())) {
                this.field_3671 = true;
                this.field_2010 = var1 as typeof this.field_2010;
                this.field_3667 = (var1 as typeof var1 & { method_741: () => number }).method_741();
                this.method_1404(1);
            }

            if (this.field_2010 === null || this.field_2010 === undefined || this.renderModel === null || this.renderModel === undefined) {
                this.method_1417(false);
                return;
            }
            if (this.field_1737 === undefined && this.renderModel.method_1015() === 0) {
                this.method_1417(false);
                return;
            }
            if (this.field_2010.method_2698()) {
                this.method_1417(false);
                return;
            }
            if (this.field_1727 !== undefined) {
                if (this.field_1728 === undefined) {
                    this.field_1728 = mat4.create();
                }
                mat4.method_371(arg1, this.field_1727, this.field_1728);
            } else {
                this.field_1728 = undefined;
            }
            const var2 = this.field_1728 ?? arg1;
            mat4.method_417(var2, this.field_1070);
            if (this.field_1737 !== undefined) {
                this.field_890 = this.field_1737.method_1670(arg4, 0);
                this.field_1737.method_1673(var2);
            } else {
                this.field_890 = undefined;
            }
            const var3 = this.method_1407();
            if (var3 !== undefined && var1 !== null && (var1 as typeof var1 & { method_1942: () => unknown }).method_1942()) {
                const var4 = (this.method_1397() as { method_1794: () => unknown }).method_1794();
                const var5 = (
                    this.method_1266() as {
                        method_1795: () => {
                            method_540: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: {} | null) => unknown;
                        };
                    }
                )
                    .method_1795()
                    .method_540(arg3, arg2, (var4 as { width: unknown }).width, (var4 as { height: unknown }).height, var3);
                (this.method_1410 as ((arg0: typeof var5) => void) & typeof this.method_1410)(var5);
                if (var5) {
                    (this.method_1397() as { method_1796: (arg0: Location) => void }).method_1796(this);
                }
            }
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
            if (this.field_3268 || this.field_2011 === LocShape.field_1963) {
                this.method_1419(false);
                return;
            }
            if (!this.field_1744) {
                this.field_1744 = (this.method_1397() as { method_1827: (arg0: Location) => boolean }).method_1827(this);
            }
            if (!this.method_1420()) {
                this.method_1419(false);
                return;
            }
        }
        const var6 = EffectManager.method_715();
        const var7 = var6!.method_459(EffectId.field_542);
        if (var7) {
            if (!this.field_2010!.method_2705(this.field_2011)) {
                this.method_1419(false);
                return;
            }
            const var8 = var6!.method_643(EffectId.field_542);
            if (var8.method_606() < var8.field_746) {
                this.method_1419(false);
                return;
            }
        }
        const var9 = var6!.method_459(EffectId.field_541);
        if (var9) {
            if (!this.field_2010!.method_2705(this.field_2011)) {
                this.method_1419(false);
                return;
            }
        }
        const var10 = var6!.method_459(EffectId.field_551);
        if (var10) {
            if (!this.field_2010!.method_2705(this.field_2011)) {
                this.method_1419(false);
                return;
            }
        }
        const var11 = var6!.method_643(EffectId.field_540);
        this.field_3595 = this.lightSources !== undefined && var11.isEnabled() && !var7;
        if (this.field_3595) {
            const var12 = this.lightSources!.getRecents();
            for (let var13 = 0; var13 < var12.length; var13++) {
                (var12[var13] as { method_1803: (arg0: unknown, arg1: boolean) => void }).method_1803(arg4, false);
            }
        }
        this.method_1419(true);
    }

    // 789 obf: bootstrap.bdb._dvf
    method_2885(arg0: number | undefined): boolean {
        if (arg0 === field_6097) {
            return true;
        }
        if (this.field_2010 === null || this.renderModel === null) {
            return false;
        }
        if (!this.field_2010!.method_2711(this.field_2011, this.field_3268)) {
            return true;
        }
        let var1: ((arg0: number, arg1: number, arg2: number, arg3: unknown, arg4: unknown, arg5: number) => unknown) | undefined =
            undefined;
        if (arg0 === field_6098) {
            var1 = (
                this.method_1397() as {
                    method_1438: () => {
                        method_2886:
                            ((arg0: number, arg1: number, arg2: number, arg3: unknown, arg4: unknown, arg5: number) => unknown) | undefined;
                    };
                }
            ).method_1438().method_2886;
        } else if (arg0 === field_6099) {
            var1 = (
                this.method_1397() as {
                    method_1438: () => {
                        method_2887:
                            ((arg0: number, arg1: number, arg2: number, arg3: unknown, arg4: unknown, arg5: number) => unknown) | undefined;
                    };
                }
            ).method_1438().method_2887;
        }

        const var2 = this.field_2010!.method_2710(this.field_2011);
        var1!(
            this.method_1422(),
            this.field_2218.x,
            this.field_2218.field_118,
            this.field_2010!.method_1940(this.angle),
            this.field_2010!.method_1941(this.angle),
            var2 === 0 && this.renderModel !== undefined
                ? (this.renderModel.method_1005() as { method_522: () => number[] }).method_522()[1]
                : var2
        );
        return true;
    }

    // 789 obf: bootstrap.bdb._ja
    method_1413(): void | undefined {
        if (this.field_889 !== undefined && this.field_889[3] < 0) {
            this.method_1412(DrawableSortFlags.field_1558);
            return;
        }
        let var1 = 0;
        if (this.field_1737 !== undefined) {
            if (this.field_1737.method_977()) {
                this.method_1412(DrawableSortFlags.field_1558);
                return;
            }
            if (this.field_1737.method_1657() !== null) {
                var1 |= DrawableSortFlags.field_1557;
            }
        }
        if (this.renderModel !== null && this.renderModel !== undefined) {
            if (this.renderModel.method_1020()) {
                var1 |= DrawableSortFlags.field_1557;
            }
            if (this.renderModel.method_1021()) {
                var1 |= DrawableSortFlags.field_1555;
            }
        }
        if (var1 !== 0) {
            this.method_1412(var1);
        }
    }

    // 789 obf: bootstrap.bdb._jk
    method_1430(): undefined;
    method_1430(this: Location): undefined {
        let var1:
            | {
                  // 789 obf: bootstrap._pqz
                  method_1229: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;

                  // 789 obf: bootstrap.start
                  start: () => void;
              }
            | undefined;

        --this.field_3673;
        this.method_1432();
        if (this.field_2010 === null || this.field_2010 === undefined) {
            return;
        }
        const var2 = this.field_2010.method_2713();
        const var3 = this.field_2010.method_2721();
        if (var2 >= 0 && !this.method_1433(var2)) {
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
                    arg5: Location,
                    arg6: number,
                    arg7: { field_1342: number; maxDistance: number },
                    arg8: unknown,
                    arg9: number
                ) => { method_1206: () => number } | undefined) &
                    typeof SoundSystem.method_1384
            )(
                SoundType.field_1364,
                var2,
                -1,
                this.field_2010.method_2716(),
                SubBussType.field_1338,
                this,
                var3,
                {
                    field_1342: 0,
                    maxDistance: this.field_2010.method_2714() + this.field_2010.method_2715()
                },
                this.getWorldPosition(),
                this.method_1393()
            );
            if (var1 !== undefined) {
                var1.method_1229(
                    this.field_2010.method_2722(),
                    this.field_2010.method_2723(),
                    this.field_2010.method_2724(),
                    this.field_2010.method_2725()
                );
                var1.start();
                this.method_1434(var1, var2);
            }
        }
        const var4 = this.field_2010.method_2728();
        if (this.field_3673 <= 0 && var4 !== undefined && var4.length > 0) {
            let var5 = true;
            for (let var6 = 0; var6 < var4.length; var6++) {
                if (this.method_1433(var4[var6])) {
                    var5 = false;
                    break;
                }
            }
            if (var5) {
                const var7 = var4[Math.floor(Math.random() * var4.length)];
                const var8 = this.field_2010.method_2729();
                if (var7 >= 0) {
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
                            arg5: Location,
                            arg6: number,
                            arg7: { field_1342: number; maxDistance: number },
                            arg8: unknown,
                            arg9: number
                        ) => { method_1206: () => number } | undefined) &
                            typeof SoundSystem.method_1384
                    )(
                        SoundType.field_1365,
                        var7,
                        0,
                        this.field_2010.method_2716(),
                        SubBussType.field_1337,
                        this,
                        var8,
                        {
                            field_1342: 0,
                            maxDistance: this.field_2010.method_2714() + this.field_2010.method_2715()
                        },
                        this.getWorldPosition(),
                        this.method_1393()
                    );
                    if (var1 !== undefined) {
                        var1.method_1229(
                            this.field_2010.method_2730(),
                            this.field_2010.method_2731(),
                            this.field_2010.method_2732(),
                            this.field_2010.method_2733()
                        );
                        var1.start();
                        this.method_1434(var1, var7);
                        const var9 = this.field_2010.method_2726();
                        const var10 = this.field_2010.method_2727();
                        this.field_3673 = Math.floor(var9 + Math.random() * (var10 - var9));
                    }
                }
            }
        }
    }

    // 789 obf: bootstrap.bdb._io
    method_1513(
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
    method_1513(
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
        if (this.field_2010 === null || this.field_2010 === undefined) {
            return;
        }
        const var1 = (
            SoundSystem.method_1384 as ((
                arg0: number,
                arg1: number,
                arg2: number,
                arg3: number,
                arg4: number,
                arg5: Location,
                arg6: number,
                arg7: { field_1342: number; maxDistance: unknown },
                arg8: number[],
                arg9: number,
                arg10: number
            ) => { method_1206: () => number } | undefined) &
                typeof SoundSystem.method_1384
        )(
            SoundType.field_1367,
            arg0,
            arg1,
            arg3 != -1 ? (arg2 * arg3) / 100 : arg2,
            SubBussType.field_1334,
            this,
            SoundShape.field_1162,
            {
                field_1342: 0,
                maxDistance: arg4
            },
            (this.method_1266() as { method_1435: () => number[] }).method_1435(),
            this.method_1393(),
            arg8
        );
        if (var1 !== undefined) {
            (var1 as typeof var1 & { start: () => void }).start();
            (this.method_1434 as ((arg0: unknown) => void) & typeof this.method_1434)(var1);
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
