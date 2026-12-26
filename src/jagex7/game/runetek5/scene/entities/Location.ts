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

// Candidate method: _hw = build
// Candidate method: _ih = gatherDrawCommands
// Candidate method: _iq = destroy

// 780 obf: bootstrap.oj.e
const field_5837 = {};
// 780 obf: bootstrap.oj.d
const field_5838 = 0;
// 780 obf: bootstrap.oj.b
const field_5839 = 1;
// 780 obf: bootstrap.oj.f
const field_5840 = 2;
// 780 obf: bootstrap.oj.c
const field_5841 = CoordFine();
// 780 obf: bootstrap.oj
export class Location {
    // 780 obf: bootstrap.oj._zs
    field_1495: number;
    // 780 obf: bootstrap.oj._fna
    field_3427: {
        method_1972: () => unknown;
        method_1973: () => unknown;
        method_1936: () => unknown;
        method_1916: (arg0: number) => number;
        method_1917: (arg0: number) => number;
        method_1968: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: number, arg5: number, arg6: boolean) => number;
    } | null;
    // 780 obf: bootstrap.oj._dts
    field_2585:
        | {
              method_1933: () => unknown;
              getName: () => unknown;
              method_1263: () => number;
              field_2616: unknown;
              getOffset: () => number[];
              method_1970: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown;
              method_1490: () => unknown;
              method_1977: (
                  arg0: unknown,
                  arg1: number,
                  arg2: number,
                  arg3: number,
                  arg4: boolean,
                  arg5: undefined,
                  arg6: boolean
              ) => unknown;
              method_1928: () => number;
              method_1967: (
                  arg0: {
                      method_1972: () => unknown;
                      method_1973: () => unknown;
                      method_1936: () => unknown;
                      method_1916: (arg0: number) => number;
                      method_1917: (arg0: number) => number;
                      method_1968: (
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
              method_1969: (
                  arg0: {
                      method_1972: () => unknown;
                      method_1973: () => unknown;
                      method_1936: () => unknown;
                      method_1916: (arg0: number) => number;
                      method_1917: (arg0: number) => number;
                      method_1968: (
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
              field_2615: unknown;
              method_1932: (arg0: number) => unknown;
              method_1936: () => unknown;
              method_1925: () => unknown;
              method_1939: (arg0: number, arg1: boolean) => unknown;
              method_1938: (arg0: number) => number;
              method_1916: (arg0: number) => unknown;
              method_1917: (arg0: number) => unknown;
              method_1946: () => number;
              method_1954: () => number;
              method_1949: () => number;
              method_1947: () => number;
              method_1948: () => number;
              method_1955: () => unknown;
              method_1956: () => unknown;
              method_1957: () => unknown;
              method_1958: () => unknown;
              method_1961: () => number[];
              method_1962: () => number;
              method_1963: () => unknown;
              method_1964: () => unknown;
              method_1965: () => unknown;
              method_1966: () => unknown;
              method_1959: () => number;
              method_1960: () => number;
          }
        | null
        | undefined;
    // 780 obf: bootstrap.oj._dtx
    field_3428: boolean;
    // 780 obf: bootstrap.oj._fon
    field_1397: unknown;
    // 780 obf: bootstrap.oj._dtu
    field_1498: number;
    // 780 obf: bootstrap.oj._dtv
    angle: number;
    // 780 obf: bootstrap.oj._fop
    field_2586: boolean;
    // 780 obf: bootstrap.oj._fph
    field_3429!: boolean;
    // 780 obf: bootstrap.oj._fnc
    field_1500: unknown;
    // 780 obf: bootstrap.oj._dtq
    field_3430: CoordGrid;
    // 780 obf: bootstrap.oj._fou
    field_3431: number;
    // 780 obf: bootstrap.oj._fos
    field_3432: number;
    // 780 obf: bootstrap.oj._fne
    centreHeight: number;
    // 780 obf: bootstrap.oj._fng
    field_3433: number;
    // 780 obf: bootstrap.oj._fnh
    field_3434: boolean;
    // 780 obf: bootstrap.oj._dua
    hidden: boolean;
    // 780 obf: bootstrap.oj._dub
    field_3435: boolean;
    // 780 obf: bootstrap.oj._fni
    field_3436: number | undefined;
    // 780 obf: bootstrap.oj._fnj
    field_3437: undefined;
    // 780 obf: bootstrap.oj._fnl
    field_3438: number;
    // 780 obf: bootstrap.oj._fnn
    field_3439: unknown;
    // 780 obf: bootstrap.oj._bql
    field_1110: Float32Array;
    // 780 obf: bootstrap.oj._bzl
    patchData: { waterColour: unknown; patchOrigin: number[]; colourEndDistance: number; colourStartDistance: number } | undefined;
    // 780 obf: bootstrap.oj._fnp
    field_3326: Float32Array | undefined;
    // 780 obf: bootstrap.oj._fnq
    field_3327: Float32Array | undefined;
    // 780 obf: bootstrap.oj._bzn
    field_3440: number;
    // 780 obf: bootstrap.oj._bqm
    field_1111: Float32Array | undefined;
    // 780 obf: bootstrap.oj._nc
    sourceModel: unknown;
    // 780 obf: bootstrap.oj._mz
    renderModel: ModelRT7 | null | undefined;
    // 780 obf: bootstrap.oj._fns
    field_3441: BuildSingleLocationMain | undefined;
    // 780 obf: bootstrap.oj._fpd
    field_3442: { renderModel: { method_582: () => void; method_574: () => void }; sourceModel: unknown } | undefined;
    // 780 obf: bootstrap.oj._fnu
    field_3443: boolean;
    // 780 obf: bootstrap.oj._fnw
    field_3347: boolean;
    // 780 obf: bootstrap.oj._fny
    field_3444: number;
    // 780 obf: bootstrap.oj._fob
    field_3340: AnimatedModel | undefined;
    // 780 obf: bootstrap.oj._foc
    field_1113: unknown;
    // 780 obf: bootstrap.oj._foe
    animationSeq: unknown;
    // 780 obf: bootstrap.oj._fof
    field_3445: number;
    // 780 obf: bootstrap.oj._fog
    lightSources: PointLightList | undefined;
    // 780 obf: bootstrap.oj._foi
    field_3446: boolean;
    // 780 obf: bootstrap.oj._fok
    field_3447: number;
    // 780 obf: bootstrap.oj._fpj
    field_3448: number | undefined;
    // 780 obf: bootstrap.kf._fqg
    method_1100!: typeof Entity.prototype.method_1100;
    // 780 obf: bootstrap.kf._fqi
    method_1090!: typeof Entity.prototype.method_1090;
    // 780 obf: bootstrap.kf._fqk
    method_1393!: typeof Entity.prototype.method_1393;
    // 780 obf: bootstrap.kf._fql
    method_604!: typeof Entity.prototype.method_604;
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
    // 780 obf: bootstrap.kf._fsx
    method_1429!: typeof Entity.prototype.method_1429;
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
    // 780 obf: bootstrap.kf._fpm
    field_855!: number;
    // 780 obf: bootstrap.kf._fpo
    field_1393!: number;
    // 780 obf: bootstrap.kf._fpq
    field_1394: { field_1395: unknown; field_1396: unknown }[] | undefined;
    // 780 obf: bootstrap.kf.level
    level!: number;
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

    // 780 obf: bootstrap.oj.<init>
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
        this.field_1495 = -1;
        this.field_3427 = null;
        this.field_2585 = null;

        this.field_1500 = undefined;

        this.centreHeight = -1;
        this.field_3433 = -1;
        this.field_3434 = false;
        this.hidden = false;
        this.field_3435 = false;
        this.field_3436 = undefined;
        this.field_3437 = undefined;
        this.field_3438 = -1;
        this.field_3439 = undefined;
        this.field_1110 = mat3_.create();
        this.patchData = undefined;
        this.field_3326 = undefined;
        this.field_3327 = undefined;
        this.field_3440 = 0;
        this.field_1111 = new Float32Array(4);
        this.sourceModel = null;
        this.renderModel = null;
        this.field_3441 = undefined;

        this.field_3443 = false;
        this.field_3347 = false;
        this.field_3444 = -1;
        this.field_3340 = undefined;
        this.field_1113 = undefined;
        this.animationSeq = undefined;
        this.field_3445 = 0;
        this.lightSources = undefined;
        this.field_3446 = false;
        this.field_3447 = 0;
        if (arg0 !== undefined && arg1 !== undefined && arg2 !== undefined && arg3 !== undefined && arg5 !== undefined && arg6 !== undefined && arg7 !== undefined && arg8 !== undefined && arg4 !== undefined && arg17 !== undefined && arg9 !== undefined && arg10 !== undefined && arg11 !== undefined && arg12 !== undefined) {
            BrowserRuntime.method_16(this, Entity, arg0, arg1, arg2, EntityType.field_1438, arg3);
            this.field_1495 = this.field_3438 = arg4;
            this.field_3428 = arg8;
            this.field_1397 = arg13;
            this.field_1498 = arg5;
            this.angle = arg6;
            this.field_2586 = arg7;
            if (arg14 !== undefined) {
                this.lightSources = new (PointLightList as (new (arg0: typeof arg14) => PointLightList) & typeof PointLightList)(arg14);
            }
            this.field_3430 = new CoordGrid(arg3, arg9, arg10);
            this.field_3432 = arg11;
            this.field_3431 = arg12;
            if (arg15 !== undefined) {
                this.field_3433 = arg15;
            }
            if (arg5 === LocShape.field_1520 && arg16 !== undefined) {
                this.field_3434 = arg16;
            }
            this.renderModel = arg17;
            this.renderModel!.method_617();
            this.renderModel!.method_574();
            if (this.field_2585 !== null && (this.field_2585 as { method_1933: () => unknown }).method_1933() !== null) {
                this.method_1406(AABB((this.field_2585 as { method_1933: () => Float32Array<ArrayBufferLike> }).method_1933()));
            } else {
                this.method_1406(AABB(this.renderModel!.method_1058() as Float32Array<ArrayBufferLike>));
            }
            this.field_3440 = Date.now();
            this.field_1111[3] = -1;
            this.field_3436 = field_5838;
        } else if (arg0 !== undefined && arg1 !== undefined && arg2 !== undefined && arg3 !== undefined && arg5 !== undefined && arg6 !== undefined && arg7 !== undefined && arg8 !== undefined && arg4 !== undefined && arg9 !== undefined && arg10 !== undefined && arg11 !== undefined && arg12 !== undefined) {
            BrowserRuntime.method_16(this, Entity, arg0, arg1, arg2, EntityType.field_1438, arg3);
            this.field_1495 = this.field_3438 = arg4;
            this.field_3428 = arg8;
            this.field_1397 = arg13;
            this.field_1498 = arg5;
            this.angle = arg6;
            this.field_2586 = arg7;
            if (arg14 !== undefined) {
                this.lightSources = new (PointLightList as (new (arg0: typeof arg14) => PointLightList) & typeof PointLightList)(arg14);
            }
            this.field_3430 = new CoordGrid(arg3, arg9, arg10);
            this.field_3432 = arg11;
            this.field_3431 = arg12;
            if (arg18 !== undefined) {
                this.field_3439 = arg18;
            }
            if (arg19 !== undefined) {
                this.field_1500 = arg19;
            }
            if (arg15 !== undefined) {
                this.field_3433 = arg15;
            }
            if (arg5 === LocShape.field_1520 && arg16 !== undefined) {
                this.field_3434 = arg16;
            }
            this.field_3436 = field_5839;
        } else {
            throw new Error('805 ');
        }
    }

    // 780 obf: bootstrap.oj._bfj
    getID(): number {
        return this.field_1495;
    }

    // 780 obf: bootstrap.oj._duc
    method_3093(): unknown {
        return this.field_2585;
    }

    // 780 obf: bootstrap.oj._dud
    method_3094(): unknown {
        return this.field_3427;
    }

    // 780 obf: bootstrap.oj._fow
    method_1496(): number {
        return this.angle;
    }

    // 780 obf: bootstrap.oj.getName
    getName(): unknown {
        return this.field_2585!.getName();
    }

    // 780 obf: bootstrap.oj._fox
    method_1497(): number {
        return this.field_1498;
    }

    // 780 obf: bootstrap.oj._duf
    method_3095(): CoordGrid {
        return this.field_3430;
    }

    // 780 obf: bootstrap.oj._duk
    method_3096(): boolean {
        return true;
    }

    // 780 obf: bootstrap.oj._bzj
    method_1707(): boolean {
        return this.hidden;
    }

    // 780 obf: bootstrap.oj._dul
    method_3097(): boolean {
        return this.field_3435;
    }

    // 780 obf: bootstrap.oj._foy
    method_3098(arg0: number): void {
        this.field_3444 = arg0;
    }

    // 780 obf: bootstrap.oj._foz
    method_3099(): number {
        return this.field_3444;
    }

    // 780 obf: bootstrap.oj._fpa
    method_3100(): boolean {
        if (this.renderModel === null || this.field_3439 !== undefined) {
            return true;
        }
        return false;
    }

    // 780 obf: bootstrap.oj.hide
    hide(): void {
        this.hidden = true;
        if (this.field_3448 !== field_5838) {
            this.method_3106(field_5840);
        }
    }

    // 780 obf: bootstrap.oj._dug
    method_3101(): void {
        this.hidden = false;
        if (this.field_3448 !== field_5838) {
            this.method_3106(field_5839);
        }
    }

    // 780 obf: bootstrap.oj._dui
    method_3102(): void {
        this.field_3435 = true;
        if (this.field_3448 !== field_5838) {
            this.method_3106(field_5840);
        }
    }

    // 780 obf: bootstrap.oj._duj
    method_3103(): void {
        this.field_3435 = false;
        if (this.field_3448 !== field_5838) {
            this.method_3106(field_5839);
        }
    }

    // 780 obf: bootstrap.oj._fpc
    method_3104(): void {
        this.field_3441 = undefined;
        this.field_3442!.renderModel.method_582();
        this.field_3442 = undefined;
    }

    // 780 obf: bootstrap.oj._fpf
    method_2948(arg0: unknown, arg1: number): void {
        this.animationSeq = arg0;
        this.field_3445 = arg1;
        this.method_1405(1);
    }

    // 780 obf: bootstrap.oj._fpg
    method_3105(): boolean {
        if (this.field_2585!.method_1263() !== -1 && (!this.field_2585!.field_2616 || (this.world as ({ method_1436: () => { method_1437: (arg0: number, arg1: number) => boolean }; method_1438: () => { method_1439: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number; }; } | null) & { method_2625: () => { field_1303: { getValue: () => number } } }).method_2625().field_1303.getValue() === AnimationDetailOption.HIGH)) {
            return true;
        }
        if (this.animationSeq !== undefined) {
            return true;
        }
        if (this.renderModel!.method_1061() !== undefined) {
            return true;
        }
        if (this.field_3340 !== undefined && this.field_3340.method_2950()) {
            return true;
        }
        return false;
    }

    // 780 obf: bootstrap.oj._hw
    method_1470(
        arg0: typeof RT7Core | undefined,
        arg1: unknown,
        arg2: typeof ConfigProvider,
        arg3: {
            // 780 obf: bootstrap._gvr
            method_1778: (arg0: BuildSingleLocationMain | undefined) => boolean;
        },
        arg4: unknown,
        arg5: unknown
    ): undefined;
    method_1470(
        this: Location,
        arg0: typeof RT7Core | undefined,
        arg1: unknown,
        arg2: typeof ConfigProvider,
        arg3: {
            // 780 obf: bootstrap._gvr
            method_1778: (arg0: BuildSingleLocationMain | undefined) => boolean;
        },
        arg4: unknown,
        arg5: unknown
    ): undefined {
        if (this.field_3427 === null) {
            this.field_3427 = arg2.method_1446(Js5ConfigGroup_.field_332.field_327, this.field_1495) as {
                method_1972: () => unknown;
                method_1973: () => unknown;
                method_1936: () => unknown;
                method_1916: (arg0: number) => number;
                method_1917: (arg0: number) => number;
                method_1968: (
                    arg0: unknown,
                    arg1: unknown,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: number,
                    arg6: boolean
                ) => number;
            } | null;
            if (this.field_3427 === null) {
                return;
            }
            if (this.field_3427.method_1972()) {
                this.field_2585 = this.field_3427.method_1973() as typeof this.field_2585;
                if (this.field_2585 === null) {
                    this.field_3427 = null;
                    return;
                }
            } else {
                (this.field_2585 as
                    | typeof this.field_2585
                    | {
                          method_1972: () => unknown;
                          method_1973: () => unknown;
                          method_1936: () => unknown;
                          method_1916: (arg0: number) => number;
                          method_1917: (arg0: number) => number;
                          method_1968: (
                              arg0: unknown,
                              arg1: unknown,
                              arg2: number,
                              arg3: number,
                              arg4: number,
                              arg5: number,
                              arg6: boolean
                          ) => number;
                      }) = this.field_3427;
            }
            if (this.field_3427.method_1936() || this.field_3427.method_1972()) {
                this.method_1409(new Capsule({ empty: true }));
            }
            if (!this.field_3427.method_1936()) {
                this.method_1407(true);
            }
        }
        if (this.field_2585 === undefined) {
            this.method_1401(this.method_1402());
            return;
        }
        const var1 = this.field_3430.x * MapConstants.field_937;
        const var2 = this.field_3430.field_954 * MapConstants.field_937;
        const var3 = this.field_3427.method_1916(this.angle) * MapConstants.field_937;
        const var4 = this.field_3427.method_1917(this.angle) * MapConstants.field_937;
        if (this.centreHeight === -1) {
            this.centreHeight = this.field_3427.method_1968(
                this.field_3427,
                (this.method_1398() as { method_1438: () => unknown }).method_1438(),
                this.method_1422(var1, var2),
                this.field_3430.x,
                this.field_3430.field_954,
                this.angle,
                !this.field_3428
            );
            if (this.centreHeight !== -1) {
                const var5 = this.method_1100();
                const var6 = this.field_2585!.getOffset();
                (
                    LocShape.method_1509 as ((
                        arg0: number,
                        arg1: number,
                        arg2: number,
                        arg3: boolean,
                        arg4: typeof field_5837
                    ) => ReturnType<typeof LocShape.method_1509>) &
                        typeof LocShape.method_1509
                )(this.field_1498, this.angle, this.field_3433, this.field_3434, field_5837);
                const var7 =
                    this.field_3432 * MapConstants.field_937 +
                    var3 / 2 +
                    (var6 === null ? 0 : var6[0]) +
                    (field_5837 as typeof field_5837 & { field_1509: number }).field_1509;
                const var8 =
                    this.field_3431 * MapConstants.field_937 +
                    var4 / 2 +
                    (var6 === null ? 0 : var6[2]) +
                    (field_5837 as typeof field_5837 & { field_1510: number }).field_1510;
                (var5 as { method_1545: (arg0: unknown) => void }).method_1545(
                    (field_5837 as typeof field_5837 & { field_1508: unknown }).field_1508
                );
                (var5 as { method_1542: (arg0: number, arg1: number, arg2: number) => void }).method_1542(
                    var7,
                    this.centreHeight + (var6 === null ? 0 : var6[1]),
                    var8
                );
            }
        }
        if (this.centreHeight === -1) {
            return;
        }
        if (this.field_1397 === undefined) {
            this.field_1397 = this.field_2585!.method_1970(
                (this.method_1398() as { method_1436: () => unknown }).method_1436(),
                this.method_1394(),
                this.field_3430.x,
                this.field_3430.field_954,
                this.angle
            );
        }
        if (this.lightSources === undefined) {
            const var9 = this.method_1398();
            field_5841.level = this.level;
            const var10 = var1 + var3 / 2;
            const var11 = var2 + var4 / 2;
            field_5841.field_953[0] = var10;
            field_5841.field_953[1] = this.centreHeight;
            field_5841.field_953[2] = var11;
            const var12 = new Array<unknown>(PointLightConstants.field_545);
            const var13 = (this.method_1398() as { method_3053: (arg0: CoordFine, arg1: unknown[], arg2: boolean) => number }).method_3053(
                field_5841,
                var12,
                false
            );
            if (var13 === -1) {
                return;
            }
            var12.length = var13;
            this.lightSources = new PointLightList(var12);
        }
        if (this.renderModel === null || this.field_3443) {
            if (this.field_2585!.method_1490() !== null) {
                if (this.field_3441 === undefined) {
                    this.field_3442 = (
                        this.field_2585!.method_1977 as (
                            arg0: typeof arg4,
                            arg1: number,
                            arg2: number,
                            arg3: number,
                            arg4_2: boolean,
                            arg5: unknown,
                            arg6: boolean
                        ) => { renderModel: { method_582: () => void; method_574: () => void }; sourceModel: unknown } | undefined
                    )(arg4, AssetPriority.field_515, this.field_1498, this.angle, this.field_2586, this.field_1500, true) as
                        { renderModel: { method_582: () => void; method_574: () => void }; sourceModel: unknown } | undefined;
                    if (this.field_3442 === null) {
                        return;
                    }
                    if (this.field_3442 !== undefined) {
                        this.field_3442.renderModel.method_574();
                        this.sourceModel = this.field_3442.sourceModel;
                        const var14 = this.field_2585!.method_1928();
                        if (var14 === HillChange.field_1023 || var14 === HillChange.field_1024 || var14 === HillChange.field_1025) {
                            this.field_3429 = this.field_2585!.method_1967(
                                this.field_3427,
                                this.centreHeight,
                                (this.method_1398() as { method_1438: () => unknown }).method_1438(),
                                this.method_1422(var1, var2),
                                this.field_3430.x,
                                this.field_3430.field_954,
                                this.angle,
                                !this.field_3428
                            );
                        } else {
                            this.field_3429 = false;
                        }
                        let var15: unknown = null;
                        if (this.field_3429 === false && var14 !== HillChange.field_1022) {
                            var15 = this.field_2585!.method_1969(
                                this.field_3427,
                                (this.method_1398() as { method_1438: () => unknown }).method_1438(),
                                this.method_1422(var1, var2),
                                this.field_3430.x,
                                this.field_3430.field_954,
                                this.angle,
                                !this.field_3428
                            );
                            if (var15 === undefined) {
                                var15 = null;
                            }
                        }
                        this.field_3441 = new (
                            BuildSingleLocationMain as (new (
                                arg0: number,
                                arg1: unknown,
                                arg2: {
                                    method_1972: () => unknown;
                                    method_1973: () => unknown;
                                    method_1936: () => unknown;
                                    method_1916: (arg0: number) => number;
                                    method_1917: (arg0: number) => number;
                                    method_1968: (
                                        arg0: unknown,
                                        arg1: unknown,
                                        arg2: number,
                                        arg3: number,
                                        arg4: number,
                                        arg5: number,
                                        arg6: boolean
                                    ) => number;
                                },
                                arg3: { method_582: () => void; method_574: () => void },
                                arg4: number,
                                arg5: number,
                                arg6: typeof var15
                            ) => BuildSingleLocationMain) &
                                typeof BuildSingleLocationMain
                        )(
                            AssetPriority.field_515,
                            this.field_2585,
                            this.field_3427,
                            this.field_3442.renderModel,
                            this.angle,
                            this.centreHeight,
                            var15
                        );
                        if (!arg3.method_1778(this.field_3441)) {
                            this.method_3104();
                            return;
                        }
                    } else {
                        this.renderModel = undefined;
                    }
                }
                if (this.field_3441 !== undefined) {
                    const var16 = this.field_3441.method_1771();
                    if (!(var16 as { field_2181: unknown }).field_2181) {
                        return;
                    } else if (!(var16 as { field_2185: unknown }).field_2185) {
                        this.method_3104();
                        return;
                    }

                    const var17 = this.field_3441.method_1792();
                    if ((var17 as { hillTransform: unknown }).hillTransform !== undefined) {
                        this.field_3326 = new (Float32Array as (new (arg0: unknown) => Float32Array<ArrayBuffer>) & typeof Float32Array)(
                            (var17 as { hillTransform: unknown }).hillTransform
                        );
                    }
                    if (this.field_3443 && this.renderModel !== null) {
                        this.method_607();
                    }
                    this.field_3443 = false;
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
                    this.renderModel.method_574();
                    this.renderModel.method_617();
                    if (this.field_2585!.method_1933() !== null) {
                        this.method_1406(AABB(this.field_2585!.method_1933() as Float32Array<ArrayBufferLike>));
                    } else {
                        this.method_1406(AABB(this.renderModel.method_1058() as Float32Array<ArrayBufferLike>));
                    }
                    this.method_3104();
                }
            } else {
                this.renderModel = undefined;
            }
        }
        let var18 = true;
        if (this.renderModel !== undefined) {
            if (this.patchData === undefined && (this.method_1100() as { method_1540: () => unknown }).method_1540()) {
                this.patchData = (
                    this.method_1090() as {
                        method_3107: (
                            arg0: unknown
                        ) =>
                            | { waterColour: unknown; patchOrigin: number[]; colourEndDistance: number; colourStartDistance: number }
                            | undefined;
                    }
                ).method_3107((this.method_1100() as { method_1435: () => unknown }).method_1435());
            }
            if (this.method_3105()) {
                if (this.field_3340 === undefined) {
                    if (this.sourceModel === null) {
                        const var19 = (
                            this.field_2585!.method_1977 as (
                                arg0: typeof arg4,
                                arg1: number,
                                arg2: number,
                                arg3: number,
                                arg4_2: boolean,
                                arg5: unknown,
                                arg6: boolean
                            ) => unknown
                        )(arg4, AssetPriority.field_299, this.field_1498, this.angle, this.field_2586, this.field_1500, true);
                        if (var19 !== null) {
                            this.sourceModel = (var19 as typeof var19 & { sourceModel: unknown }).sourceModel;
                        } else {
                            var18 = false;
                        }
                    }
                    if (this.sourceModel !== null) {
                        this.field_3340 = new AnimatedModel(
                            arg2,
                            arg3,
                            false,
                            AnimationConstants.field_486,
                            this.method_1445,
                            this,
                            this.field_2585!.field_2615 as boolean | undefined
                        );
                        if (!this.field_2585!.field_2616 || (this.world as ({ method_1436: () => { method_1437: (arg0: number, arg1: number) => boolean }; method_1438: () => { method_1439: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number; }; } | null) & { method_2625: () => { field_1303: { getValue: () => number } } }).method_2625().field_1303.getValue() === AnimationDetailOption.HIGH) {
                            this.field_3340.method_2949(this.field_2585!.method_1263());
                        }
                    }
                }
                if (this.field_3340 !== undefined) {
                    if (this.animationSeq !== undefined) {
                        (this.field_3340.method_2948 as ((arg0: {} | null, arg1: number) => boolean) & typeof this.field_3340.method_2948)(
                            this.animationSeq,
                            this.field_3445
                        );
                        this.animationSeq = undefined;
                    }
                    (
                        this.field_3340.method_1470 as ((
                            arg0_2: typeof arg5,
                            arg1: typeof arg0,
                            arg2: ModelRT7 | null,
                            arg3: unknown,
                            arg4: number
                        ) => boolean) &
                            typeof this.field_3340.method_1470
                    )(arg5, arg0, this.renderModel, this.sourceModel, 0);
                    var18 = !this.field_3340.method_2941() && !this.field_3340.method_2937();
                }
            } else {
                this.field_3340 = undefined;
            }
        }
        if (this.field_3439 !== undefined) {
            (this.method_1090() as { method_1503: (arg0: {} | null, arg1: Location) => void }).method_1503(this.field_3439, this);
            this.field_3439 = undefined;
        }
        if (this.hidden === true || this.method_3106(this.field_3436)) {
            this.field_3448 = this.field_3436;
            this.field_3436 = field_5838;
        } else {
            var18 = false;
        }
        if (var18) {
            this.method_1401(this.method_1402());
        }
    }

    // 780 obf: bootstrap.oj._iq
    method_607(): void {
        this.method_3106(field_5840);
        if (this.renderModel !== null && this.renderModel !== undefined) {
            this.renderModel.method_582();
            this.renderModel = null;
        }
        this.sourceModel = null;
        if (this.field_3340 !== undefined) {
            this.field_3340.method_607();
            this.field_3340 = undefined;
        }
        this.field_1113 = undefined;
        this.method_1431();
    }

    // 780 obf: bootstrap.oj._ih
    method_707(arg0: DrawableQueueManager, arg1: unknown, arg2: unknown, arg3: unknown, arg4?: number): void {
        const var1 = EffectManager.method_889();
        const var2 = var1!.method_178(EffectId.field_385);
        const var3 = var1!.method_703(EffectId.field_384);
        if (this.field_3446) {
            (var3 as { method_650: (arg0: PointLightList | undefined) => void }).method_650(this.lightSources);
        }
        if (this.patchData !== undefined) {
            var1!.method_169(EffectId.field_392);
            const var4 = var1!.method_703(EffectId.field_392);
            (var4 as { method_589: (arg0: unknown) => void }).method_589(this.patchData.waterColour);
            var4.method_590(
                this.patchData.patchOrigin[1] - this.patchData.colourEndDistance,
                this.patchData.patchOrigin[1] - this.patchData.colourStartDistance
            );
        }
        const var5 = this.field_2585!.method_1932(this.field_1498);
        arg0.setDrawGathering(RenderPassType.field_291, var5);
        arg0.setDrawGathering(RenderPassType.field_395, var5);
        const var6 = (this.method_1398() as { method_3108: () => number }).method_3108();
        const var7 = (!this.field_2585!.method_1936() && this.method_1394() >= var6) || this.method_1394() > var6;
        (
            this.renderModel!.method_707 as ((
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
                typeof ModelRT7.prototype.method_707
        )(arg0, arg3, arg1, this.field_3327 ?? arg2, this.field_1110, this.field_1113, false, arg4, this.field_1111, var7);
        if (this.patchData !== undefined) {
            var1!.method_168(EffectId.field_392);
        }
        if (this.field_3340 !== undefined && !var2 && !var1!.method_178(EffectId.field_291) && (arg4 === undefined || arg4 === AlphaMode.field_925)) {
            (this.field_3340.method_2958 as ((arg0_2: typeof arg0, arg1_2: typeof arg1) => void) & typeof this.field_3340.method_2958)(
                arg0,
                arg1
            );
        }
        arg0.decreaseDrawCount(RenderPassType.field_395);
        arg0.decreaseDrawCount(RenderPassType.field_291);
        if (this.field_3446) {
            var3.method_651();
        }
    }

    // 780 obf: bootstrap.oj._bzq
    method_2607(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): undefined {
        if (this.renderModel === undefined) {
            return;
        }
        if (this.field_3428 || this.hidden) {
            return;
        }
        if (this.field_2585 === undefined) {
            return;
        }
        if (this.renderModel === null || this.field_2585 === null) {
            return;
        }
        if (this.field_2585.method_1925()) {
            return;
        }
        const var1 = false;
        const var2 = true;
        const var3 = false;
        (
            this.renderModel.method_768 as ((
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
                typeof this.renderModel.method_768
        )(0, arg0, this.field_3327 ?? arg1, this.field_1110, this.field_1113, var2, arg3, undefined, var3);
    }

    // 780 obf: bootstrap.oj._ij
    mainDraw(arg0: unknown, arg1: unknown, arg2: unknown, arg3?: number): void {
        const var1 = EffectManager.method_889();
        const var2 = var1!.method_178(EffectId.field_385);
        const var3 = var1!.method_703(EffectId.field_384);
        if (this.field_3446) {
            (var3 as { method_650: (arg0: PointLightList | undefined) => void }).method_650(this.lightSources);
        }
        if (this.patchData !== undefined) {
            var1!.method_169(EffectId.field_392);
            const var4 = var1!.method_703(EffectId.field_392);
            (var4 as { method_589: (arg0: unknown) => void }).method_589(this.patchData.waterColour);
            var4.method_590(
                this.patchData.patchOrigin[1] - this.patchData.colourEndDistance,
                this.patchData.patchOrigin[1] - this.patchData.colourStartDistance
            );
        }
        const var5 = (this.method_1398() as { method_3108: () => number }).method_3108();
        const var6 = (!this.field_2585!.method_1936() && this.method_1394() >= var5) || this.method_1394() > var5;
        (
            this.renderModel!.method_768 as ((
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
                typeof ModelRT7.prototype.method_768
        )(arg2, arg0, this.field_3327 ?? arg1, this.field_1110, this.field_1113, false, arg3, this.field_1111, var6);
        if (this.patchData !== undefined) {
            var1!.method_168(EffectId.field_392);
        }
        if (this.field_3340 !== undefined && !var2 && !var1!.method_178(EffectId.field_291) && (arg3 === undefined || arg3 === AlphaMode.field_925)) {
            this.field_3340.method_2959(arg0);
        }
        if (this.field_3446) {
            var3.method_651();
        }
    }

    // 780 obf: bootstrap.oj._fpk
    method_2622(arg0: unknown, arg1: Float32Array, arg2: unknown, arg3: unknown, arg4: unknown): void {
        if (this.field_3326 !== undefined) {
            if (this.field_3327 === undefined) {
                this.field_3327 = mat4.create();
            }
            mat4.method_24(arg1, this.field_3326, this.field_3327);
        } else {
            this.field_3327 = undefined;
        }
        const var1 = this.field_3327 ?? arg1;
        mat4.method_41(var1, this.field_1110);
        if (this.field_3340 !== undefined) {
            this.field_1113 = this.field_3340.method_2956(arg4, 0);
        } else {
            this.field_1113 = undefined;
        }
    }

    // 780 obf: bootstrap.oj._il
    method_1348(arg0: unknown, arg1: Float32Array, arg2: unknown, arg3: unknown, arg4: unknown): void | undefined;
    method_1348(this: Location, arg0: unknown, arg1: Float32Array, arg2: unknown, arg3: unknown, arg4: unknown): void | undefined {
        if (this.method_1415(arg0)) {
            if (this.field_3427 === null || this.hidden) {
                this.method_1417(false);
                return;
            }
            const var1 = this.field_3427.method_1973();
            if (var1 === undefined) {
                this.method_607();
                this.field_2585 = var1;
                this.field_3438 = -1;
            } else if (var1 !== null && ((this.renderModel === null && (var1 as typeof var1 & { method_1490: () => unknown }).method_1490() !== null) || this.field_3438 !== (var1 as typeof var1 & { method_181: () => number }).method_181())) {
                this.field_3443 = true;
                this.field_2585 = var1 as typeof this.field_2585;
                this.field_3438 = (var1 as typeof var1 & { method_181: () => number }).method_181();
                this.method_1405(1);
            }

            if (this.field_2585 === null || this.field_2585 === undefined || this.renderModel === null || this.renderModel === undefined) {
                this.method_1417(false);
                return;
            }
            if (this.field_3340 === undefined && this.renderModel.method_1067() === 0) {
                this.method_1417(false);
                return;
            }
            if (this.field_2585.method_1925()) {
                this.method_1417(false);
                return;
            }
            if (this.field_3326 !== undefined) {
                if (this.field_3327 === undefined) {
                    this.field_3327 = mat4.create();
                }
                mat4.method_24(arg1, this.field_3326, this.field_3327);
            } else {
                this.field_3327 = undefined;
            }
            const var2 = this.field_3327 ?? arg1;
            mat4.method_41(var2, this.field_1110);
            if (this.field_3340 !== undefined) {
                this.field_1113 = this.field_3340.method_2956(arg4, 0);
                this.field_3340.method_2957(var2);
            } else {
                this.field_1113 = undefined;
            }
            const var3 = this.method_1408();
            if (var3 !== undefined && var1 !== null && (var1 as typeof var1 & { method_1936: () => unknown }).method_1936()) {
                const var4 = (this.method_1398() as { method_3049: () => unknown }).method_3049();
                const var5 = (
                    this.method_1100() as {
                        method_1535: () => {
                            method_1037: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: {} | null) => unknown;
                        };
                    }
                )
                    .method_1535()
                    .method_1037(arg3, arg2, (var4 as { width: unknown }).width, (var4 as { height: unknown }).height, var3);
                (this.method_1411 as ((arg0: typeof var5) => void) & typeof this.method_1411)(var5);
                if (var5) {
                    (this.method_1398() as { method_3050: (arg0: Location) => void }).method_3050(this);
                }
            }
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
            if (this.field_3428 || this.field_1498 === LocShape.field_1533) {
                this.method_1419(false);
                return;
            }
            if (!this.field_3347) {
                this.field_3347 = (this.method_1398() as { method_3082: (arg0: Location) => boolean }).method_3082(this);
            }
            if (!this.method_1420()) {
                this.method_1419(false);
                return;
            }
        }
        const var6 = EffectManager.method_889();
        const var7 = var6!.method_178(EffectId.field_385);
        if (var7) {
            if (!this.field_2585!.method_1932(this.field_1498)) {
                this.method_1419(false);
                return;
            }
            const var8 = var6!.method_703(EffectId.field_385);
            if (var8.method_666() < var8.field_868) {
                this.method_1419(false);
                return;
            }
        }
        const var9 = var6!.method_178(EffectId.field_291);
        if (var9) {
            if (!this.field_2585!.method_1932(this.field_1498)) {
                this.method_1419(false);
                return;
            }
        }
        const var10 = var6!.method_178(EffectId.field_395);
        if (var10) {
            if (!this.field_2585!.method_1932(this.field_1498)) {
                this.method_1419(false);
                return;
            }
        }
        const var11 = var6!.method_703(EffectId.field_384);
        this.field_3446 = this.lightSources !== undefined && var11.isEnabled() && !var7;
        if (this.field_3446) {
            const var12 = this.lightSources!.getRecents();
            for (let var13 = 0; var13 < var12.length; var13++) {
                (var12[var13] as { method_3054: (arg0: unknown, arg1: boolean) => void }).method_3054(arg4, false);
            }
        }
        this.method_1419(true);
    }

    // 780 obf: bootstrap.oj._dun
    method_3106(arg0: number | undefined): boolean {
        if (arg0 === field_5838) {
            return true;
        }
        if (this.field_2585 === null || this.renderModel === null) {
            return false;
        }
        if (!this.field_2585!.method_1939(this.field_1498, this.field_3428)) {
            return true;
        }
        let var1: ((arg0: number, arg1: number, arg2: number, arg3: unknown, arg4: unknown, arg5: number) => unknown) | undefined =
            undefined;
        if (arg0 === field_5839) {
            var1 = (
                this.method_1398() as {
                    method_1438: () => {
                        method_3109:
                            ((arg0: number, arg1: number, arg2: number, arg3: unknown, arg4: unknown, arg5: number) => unknown) | undefined;
                    };
                }
            ).method_1438().method_3109;
        } else if (arg0 === field_5840) {
            var1 = (
                this.method_1398() as {
                    method_1438: () => {
                        method_3110:
                            ((arg0: number, arg1: number, arg2: number, arg3: unknown, arg4: unknown, arg5: number) => unknown) | undefined;
                    };
                }
            ).method_1438().method_3110;
        }

        const var2 = this.field_2585!.method_1938(this.field_1498);
        var1!(
            this.method_1422(),
            this.field_3430.x,
            this.field_3430.field_954,
            this.field_2585!.method_1916(this.angle),
            this.field_2585!.method_1917(this.angle),
            var2 === 0 && this.renderModel !== undefined
                ? (this.renderModel.method_1058() as { method_1020: () => number[] }).method_1020()[1]
                : var2
        );
        return true;
    }

    // 780 obf: bootstrap.oj._io
    method_1414(): void | undefined {
        if (this.field_1111 !== undefined && this.field_1111[3] < 0) {
            this.method_1413(DrawableSortFlags.field_1281);
            return;
        }
        let var1 = 0;
        if (this.field_3340 !== undefined) {
            if (this.field_3340.method_263()) {
                this.method_1413(DrawableSortFlags.field_1281);
                return;
            }
            if (this.field_3340.method_2943() !== null) {
                var1 |= DrawableSortFlags.field_1280;
            }
        }
        if (this.renderModel !== null && this.renderModel !== undefined) {
            if (this.renderModel.method_1072()) {
                var1 |= DrawableSortFlags.field_1280;
            }
            if (this.renderModel.method_1073()) {
                var1 |= DrawableSortFlags.field_1278;
            }
        }
        if (var1 !== 0) {
            this.method_1413(var1);
        }
    }

    // 780 obf: bootstrap.oj._jb
    method_1430(): undefined;
    method_1430(this: Location): undefined {
        let var1:
            | {
                  // 780 obf: bootstrap._pju
                  method_1144: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;

                  // 780 obf: bootstrap.start
                  start: () => void;
              }
            | undefined;

        --this.field_3447;
        this.method_1432();
        if (this.field_2585 === null || this.field_2585 === undefined) {
            return;
        }
        const var2 = this.field_2585.method_1946();
        const var3 = this.field_2585.method_1954();
        if (var2 >= 0 && !this.method_1433(var2)) {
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
                    arg5: Location,
                    arg6: number,
                    arg7: { field_1368: number; maxDistance: number },
                    arg8: unknown,
                    arg9: number
                ) => { method_1183: () => number } | undefined) &
                    typeof SoundSystem.method_1389
            )(
                SoundType.field_1172,
                var2,
                -1,
                this.field_2585.method_1949(),
                SubBussType.field_1277,
                this,
                var3,
                {
                    field_1368: 0,
                    maxDistance: this.field_2585.method_1947() + this.field_2585.method_1948()
                },
                this.getWorldPosition(),
                this.method_1394()
            );
            if (var1 !== undefined) {
                var1.method_1144(
                    this.field_2585.method_1955(),
                    this.field_2585.method_1956(),
                    this.field_2585.method_1957(),
                    this.field_2585.method_1958()
                );
                var1.start();
                this.method_1434(var1, var2);
            }
        }
        const var4 = this.field_2585.method_1961();
        if (this.field_3447 <= 0 && var4 !== undefined && var4.length > 0) {
            let var5 = true;
            for (let var6 = 0; var6 < var4.length; var6++) {
                if (this.method_1433(var4[var6])) {
                    var5 = false;
                    break;
                }
            }
            if (var5) {
                const var7 = var4[Math.floor(Math.random() * var4.length)];
                const var8 = this.field_2585.method_1962();
                if (var7 >= 0) {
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
                            arg5: Location,
                            arg6: number,
                            arg7: { field_1368: number; maxDistance: number },
                            arg8: unknown,
                            arg9: number
                        ) => { method_1183: () => number } | undefined) &
                            typeof SoundSystem.method_1389
                    )(
                        SoundType.field_1173,
                        var7,
                        0,
                        this.field_2585.method_1949(),
                        SubBussType.field_1276,
                        this,
                        var8,
                        {
                            field_1368: 0,
                            maxDistance: this.field_2585.method_1947() + this.field_2585.method_1948()
                        },
                        this.getWorldPosition(),
                        this.method_1394()
                    );
                    if (var1 !== undefined) {
                        var1.method_1144(
                            this.field_2585.method_1963(),
                            this.field_2585.method_1964(),
                            this.field_2585.method_1965(),
                            this.field_2585.method_1966()
                        );
                        var1.start();
                        this.method_1434(var1, var7);
                        const var9 = this.field_2585.method_1959();
                        const var10 = this.field_2585.method_1960();
                        this.field_3447 = Math.floor(var9 + Math.random() * (var10 - var9));
                    }
                }
            }
        }
    }

    // 780 obf: bootstrap.oj._ig
    method_1445(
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
    method_1445(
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
        if (this.field_2585 === null || this.field_2585 === undefined) {
            return;
        }
        const var1 = (
            SoundSystem.method_1389 as ((
                arg0: number,
                arg1: number,
                arg2: number,
                arg3: number,
                arg4: number,
                arg5: Location,
                arg6: number,
                arg7: { field_1368: number; maxDistance: unknown },
                arg8: number[],
                arg9: number,
                arg10: number
            ) => { method_1183: () => number } | undefined) &
                typeof SoundSystem.method_1389
        )(
            SoundType.field_1175,
            arg0,
            arg1,
            arg3 != -1 ? (arg2 * arg3) / 100 : arg2,
            SubBussType.field_1273,
            this,
            SoundShape.field_1369,
            {
                field_1368: 0,
                maxDistance: arg4
            },
            (this.method_1100() as { method_1435: () => number[] }).method_1435(),
            this.method_1394(),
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
        Object.defineProperty(this.prototype, 'field_10', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
