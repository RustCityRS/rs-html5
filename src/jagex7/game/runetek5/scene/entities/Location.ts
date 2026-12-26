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

// Candidate method: _ia = build
// Candidate method: _il = gatherDrawCommands
// Candidate method: _it = destroy

// 783 obf: bootstrap.blo.e
const field_5434 = {};
// 783 obf: bootstrap.blo.d
const field_5435 = 0;
// 783 obf: bootstrap.blo.b
const field_5436 = 1;
// 783 obf: bootstrap.blo.f
const field_5437 = 2;
// 783 obf: bootstrap.blo.c
const field_5438 = CoordFine();
// 783 obf: bootstrap.blo
export class Location {
    // 783 obf: bootstrap.blo._zk
    field_2349: number;
    // 783 obf: bootstrap.blo._fmx
    field_2561: {
        method_2093: () => unknown;
        method_2094: () => unknown;
        method_1864: () => unknown;
        method_1965: (arg0: number) => number;
        method_1966: (arg0: number) => number;
        method_2095: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: number, arg5: number, arg6: boolean) => number;
    } | null;
    // 783 obf: bootstrap.blo._dta
    field_2307:
        | {
              method_1859: () => unknown;
              getName: () => unknown;
              method_1539: () => number;
              field_2562: unknown;
              getOffset: () => number[];
              method_2096: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown;
              method_1779: () => unknown;
              method_2097: (
                  arg0: unknown,
                  arg1: number,
                  arg2: number,
                  arg3: number,
                  arg4: boolean,
                  arg5: undefined,
                  arg6: boolean
              ) => unknown;
              method_2084: () => number;
              method_2098: (
                  arg0: {
                      method_2093: () => unknown;
                      method_2094: () => unknown;
                      method_1864: () => unknown;
                      method_1965: (arg0: number) => number;
                      method_1966: (arg0: number) => number;
                      method_2095: (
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
              method_2099: (
                  arg0: {
                      method_2093: () => unknown;
                      method_2094: () => unknown;
                      method_1864: () => unknown;
                      method_1965: (arg0: number) => number;
                      method_1966: (arg0: number) => number;
                      method_2095: (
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
              field_2563: unknown;
              method_1851: (arg0: number) => unknown;
              method_1864: () => unknown;
              method_2100: () => unknown;
              method_1964: (arg0: number, arg1: boolean) => unknown;
              method_2101: (arg0: number) => number;
              method_1965: (arg0: number) => unknown;
              method_1966: (arg0: number) => unknown;
              method_2102: () => number;
              method_2103: () => number;
              method_1876: () => number;
              method_1874: () => number;
              method_1875: () => number;
              method_2104: () => unknown;
              method_2105: () => unknown;
              method_2106: () => unknown;
              method_2107: () => unknown;
              method_2108: () => number[];
              method_2109: () => number;
              method_2110: () => unknown;
              method_2111: () => unknown;
              method_2112: () => unknown;
              method_2113: () => unknown;
              method_2114: () => number;
              method_2115: () => number;
          }
        | null
        | undefined;
    // 783 obf: bootstrap.blo._dtd
    field_2309: boolean;
    // 783 obf: bootstrap.blo._fol
    field_1663: unknown;
    // 783 obf: bootstrap.blo._dtb
    field_2308: number;
    // 783 obf: bootstrap.blo._dtc
    angle: number;
    // 783 obf: bootstrap.blo._fon
    field_2564: boolean;
    // 783 obf: bootstrap.blo._fpj
    field_2565!: boolean;
    // 783 obf: bootstrap.blo._fmz
    field_2566: unknown;
    // 783 obf: bootstrap.blo._dsy
    field_2306: CoordGrid;
    // 783 obf: bootstrap.blo._fos
    field_2567: number;
    // 783 obf: bootstrap.blo._fop
    field_2568: number;
    // 783 obf: bootstrap.blo._fnb
    centreHeight: number;
    // 783 obf: bootstrap.blo._fnc
    field_2569: number;
    // 783 obf: bootstrap.blo._fnd
    field_2570: boolean;
    // 783 obf: bootstrap.blo._dtg
    hidden: boolean;
    // 783 obf: bootstrap.blo._dth
    field_2311: boolean;
    // 783 obf: bootstrap.blo._fnf
    field_2571: number | undefined;
    // 783 obf: bootstrap.blo._fnh
    field_2572: undefined;
    // 783 obf: bootstrap.blo._fnj
    field_2573: number;
    // 783 obf: bootstrap.blo._fnk
    field_2574: unknown;
    // 783 obf: bootstrap.blo._bqh
    field_1249: Float32Array;
    // 783 obf: bootstrap.blo._bzf
    patchData: { waterColour: unknown; patchOrigin: number[]; colourEndDistance: number; colourStartDistance: number } | undefined;
    // 783 obf: bootstrap.blo._fnl
    field_2575: Float32Array | undefined;
    // 783 obf: bootstrap.blo._fnm
    field_2576: Float32Array | undefined;
    // 783 obf: bootstrap.blo._bzh
    field_2368: number;
    // 783 obf: bootstrap.blo._bqj
    field_1250: Float32Array | undefined;
    // 783 obf: bootstrap.blo._no
    sourceModel: unknown;
    // 783 obf: bootstrap.blo._nj
    renderModel: ModelRT7 | null | undefined;
    // 783 obf: bootstrap.blo._fno
    field_2577: BuildSingleLocationMain | undefined;
    // 783 obf: bootstrap.blo._fpe
    field_2578: { renderModel: { method_66: () => void; method_65: () => void }; sourceModel: unknown } | undefined;
    // 783 obf: bootstrap.blo._fnq
    field_2579: boolean;
    // 783 obf: bootstrap.blo._fnr
    field_2354: boolean;
    // 783 obf: bootstrap.blo._fnt
    field_2580: number;
    // 783 obf: bootstrap.blo._fnv
    field_2581: AnimatedModel | undefined;
    // 783 obf: bootstrap.blo._foa
    field_1252: unknown;
    // 783 obf: bootstrap.blo._fob
    animationSeq: unknown;
    // 783 obf: bootstrap.blo._foc
    field_2582: number;
    // 783 obf: bootstrap.blo._foe
    lightSources: PointLightList | undefined;
    // 783 obf: bootstrap.blo._fog
    field_2369: boolean;
    // 783 obf: bootstrap.blo._foi
    field_2583: number;
    // 783 obf: bootstrap.blo._fpk
    field_2584: number | undefined;
    // 783 obf: bootstrap.sx._fqd
    method_1337!: typeof Entity.prototype.method_1337;
    // 783 obf: bootstrap.sx._fqf
    method_1458!: typeof Entity.prototype.method_1458;
    // 783 obf: bootstrap.sx._fqg
    method_1445!: typeof Entity.prototype.method_1445;
    // 783 obf: bootstrap.sx._fqh
    method_53!: typeof Entity.prototype.method_53;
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
    // 783 obf: bootstrap.sx._fpn
    field_83!: number;
    // 783 obf: bootstrap.sx._fpp
    field_1659!: number;
    // 783 obf: bootstrap.sx._fpq
    field_1660: { field_1661: unknown; field_1662: unknown }[] | undefined;
    // 783 obf: bootstrap.sx.level
    level!: number;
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

    // 783 obf: bootstrap.blo.<init>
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
        this.field_2349 = -1;
        this.field_2561 = null;
        this.field_2307 = null;

        this.field_2566 = undefined;

        this.centreHeight = -1;
        this.field_2569 = -1;
        this.field_2570 = false;
        this.hidden = false;
        this.field_2311 = false;
        this.field_2571 = undefined;
        this.field_2572 = undefined;
        this.field_2573 = -1;
        this.field_2574 = undefined;
        this.field_1249 = mat3_.create();
        this.patchData = undefined;
        this.field_2575 = undefined;
        this.field_2576 = undefined;
        this.field_2368 = 0;
        this.field_1250 = new Float32Array(4);
        this.sourceModel = null;
        this.renderModel = null;
        this.field_2577 = undefined;

        this.field_2579 = false;
        this.field_2354 = false;
        this.field_2580 = -1;
        this.field_2581 = undefined;
        this.field_1252 = undefined;
        this.animationSeq = undefined;
        this.field_2582 = 0;
        this.lightSources = undefined;
        this.field_2369 = false;
        this.field_2583 = 0;
        if (arg0 !== undefined && arg1 !== undefined && arg2 !== undefined && arg3 !== undefined && arg5 !== undefined && arg6 !== undefined && arg7 !== undefined && arg8 !== undefined && arg4 !== undefined && arg17 !== undefined && arg9 !== undefined && arg10 !== undefined && arg11 !== undefined && arg12 !== undefined) {
            BrowserRuntime.method_16(this, Entity, arg0, arg1, arg2, EntityType.field_2293, arg3);
            this.field_2349 = this.field_2573 = arg4;
            this.field_2309 = arg8;
            this.field_1663 = arg13;
            this.field_2308 = arg5;
            this.angle = arg6;
            this.field_2564 = arg7;
            if (arg14 !== undefined) {
                this.lightSources = new (PointLightList as (new (arg0: typeof arg14) => PointLightList) & typeof PointLightList)(arg14);
            }
            this.field_2306 = new CoordGrid(arg3, arg9, arg10);
            this.field_2568 = arg11;
            this.field_2567 = arg12;
            if (arg15 !== undefined) {
                this.field_2569 = arg15;
            }
            if (arg5 === LocShape.field_2545 && arg16 !== undefined) {
                this.field_2570 = arg16;
            }
            this.renderModel = arg17;
            this.renderModel!.method_184();
            this.renderModel!.method_65();
            if (this.field_2307 !== null && (this.field_2307 as { method_1859: () => unknown }).method_1859() !== null) {
                this.method_1437(AABB((this.field_2307 as { method_1859: () => Float32Array<ArrayBufferLike> }).method_1859()));
            } else {
                this.method_1437(AABB(this.renderModel!.method_1287() as Float32Array<ArrayBufferLike>));
            }
            this.field_2368 = Date.now();
            this.field_1250[3] = -1;
            this.field_2571 = field_5435;
        } else if (arg0 !== undefined && arg1 !== undefined && arg2 !== undefined && arg3 !== undefined && arg5 !== undefined && arg6 !== undefined && arg7 !== undefined && arg8 !== undefined && arg4 !== undefined && arg9 !== undefined && arg10 !== undefined && arg11 !== undefined && arg12 !== undefined) {
            BrowserRuntime.method_16(this, Entity, arg0, arg1, arg2, EntityType.field_2293, arg3);
            this.field_2349 = this.field_2573 = arg4;
            this.field_2309 = arg8;
            this.field_1663 = arg13;
            this.field_2308 = arg5;
            this.angle = arg6;
            this.field_2564 = arg7;
            if (arg14 !== undefined) {
                this.lightSources = new (PointLightList as (new (arg0: typeof arg14) => PointLightList) & typeof PointLightList)(arg14);
            }
            this.field_2306 = new CoordGrid(arg3, arg9, arg10);
            this.field_2568 = arg11;
            this.field_2567 = arg12;
            if (arg18 !== undefined) {
                this.field_2574 = arg18;
            }
            if (arg19 !== undefined) {
                this.field_2566 = arg19;
            }
            if (arg15 !== undefined) {
                this.field_2569 = arg15;
            }
            if (arg5 === LocShape.field_2545 && arg16 !== undefined) {
                this.field_2570 = arg16;
            }
            this.field_2571 = field_5436;
        } else {
            throw new Error('1081 ');
        }
    }

    // 783 obf: bootstrap.blo._bev
    getID(): number {
        return this.field_2349;
    }

    // 783 obf: bootstrap.blo._dtj
    method_1955(): unknown {
        return this.field_2307;
    }

    // 783 obf: bootstrap.blo._dtl
    method_1956(): unknown {
        return this.field_2561;
    }

    // 783 obf: bootstrap.blo._fou
    method_2086(): number {
        return this.angle;
    }

    // 783 obf: bootstrap.blo.getName
    getName(): unknown {
        return this.field_2307!.getName();
    }

    // 783 obf: bootstrap.blo._fow
    method_2087(): number {
        return this.field_2308;
    }

    // 783 obf: bootstrap.blo._dtn
    method_1957(): CoordGrid {
        return this.field_2306;
    }

    // 783 obf: bootstrap.blo._dts
    method_1961(): boolean {
        return true;
    }

    // 783 obf: bootstrap.blo._bze
    method_219(): boolean {
        return this.hidden;
    }

    // 783 obf: bootstrap.blo._dtu
    method_1962(): boolean {
        return this.field_2311;
    }

    // 783 obf: bootstrap.blo._foy
    method_2088(arg0: number): void {
        this.field_2580 = arg0;
    }

    // 783 obf: bootstrap.blo._foz
    method_2089(): number {
        return this.field_2580;
    }

    // 783 obf: bootstrap.blo._fpa
    method_2090(): boolean {
        if (this.renderModel === null || this.field_2574 !== undefined) {
            return true;
        }
        return false;
    }

    // 783 obf: bootstrap.blo.hide
    hide(): void {
        this.hidden = true;
        if (this.field_2584 !== field_5435) {
            this.method_1963(field_5437);
        }
    }

    // 783 obf: bootstrap.blo._dto
    method_1958(): void {
        this.hidden = false;
        if (this.field_2584 !== field_5435) {
            this.method_1963(field_5436);
        }
    }

    // 783 obf: bootstrap.blo._dtp
    method_1959(): void {
        this.field_2311 = true;
        if (this.field_2584 !== field_5435) {
            this.method_1963(field_5437);
        }
    }

    // 783 obf: bootstrap.blo._dtr
    method_1960(): void {
        this.field_2311 = false;
        if (this.field_2584 !== field_5435) {
            this.method_1963(field_5436);
        }
    }

    // 783 obf: bootstrap.blo._fpc
    method_2091(): void {
        this.field_2577 = undefined;
        this.field_2578!.renderModel.method_66();
        this.field_2578 = undefined;
    }

    // 783 obf: bootstrap.blo._fpg
    method_2064(arg0: unknown, arg1: number): void {
        this.animationSeq = arg0;
        this.field_2582 = arg1;
        this.method_1639(1);
    }

    // 783 obf: bootstrap.blo._fpi
    method_2092(): boolean {
        if (this.field_2307!.method_1539() !== -1 && (!this.field_2307!.field_2562 || (this.world as ({ method_1669: () => { method_1670: (arg0: number, arg1: number) => boolean }; method_1671: () => { method_1672: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number; }; } | null) & { method_2116: () => { field_1603: { getValue: () => number } } }).method_2116().field_1603.getValue() === AnimationDetailOption.HIGH)) {
            return true;
        }
        if (this.animationSeq !== undefined) {
            return true;
        }
        if (this.renderModel!.method_1290() !== undefined) {
            return true;
        }
        if (this.field_2581 !== undefined && this.field_2581.method_2066()) {
            return true;
        }
        return false;
    }

    // 783 obf: bootstrap.blo._ia
    method_2043(
        arg0: typeof RT7Core | undefined,
        arg1: unknown,
        arg2: typeof ConfigProvider,
        arg3: {
            // 783 obf: bootstrap._gvg
            method_1834: (arg0: BuildSingleLocationMain | undefined) => boolean;
        },
        arg4: unknown,
        arg5: unknown
    ): undefined;
    method_2043(
        this: Location,
        arg0: typeof RT7Core | undefined,
        arg1: unknown,
        arg2: typeof ConfigProvider,
        arg3: {
            // 783 obf: bootstrap._gvg
            method_1834: (arg0: BuildSingleLocationMain | undefined) => boolean;
        },
        arg4: unknown,
        arg5: unknown
    ): undefined {
        if (this.field_2561 === null) {
            this.field_2561 = arg2.method_2019(Js5ConfigGroup_.field_1121.field_634, this.field_2349) as {
                method_2093: () => unknown;
                method_2094: () => unknown;
                method_1864: () => unknown;
                method_1965: (arg0: number) => number;
                method_1966: (arg0: number) => number;
                method_2095: (
                    arg0: unknown,
                    arg1: unknown,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: number,
                    arg6: boolean
                ) => number;
            } | null;
            if (this.field_2561 === null) {
                return;
            }
            if (this.field_2561.method_2093()) {
                this.field_2307 = this.field_2561.method_2094() as typeof this.field_2307;
                if (this.field_2307 === null) {
                    this.field_2561 = null;
                    return;
                }
            } else {
                (this.field_2307 as
                    | typeof this.field_2307
                    | {
                          method_2093: () => unknown;
                          method_2094: () => unknown;
                          method_1864: () => unknown;
                          method_1965: (arg0: number) => number;
                          method_1966: (arg0: number) => number;
                          method_2095: (
                              arg0: unknown,
                              arg1: unknown,
                              arg2: number,
                              arg3: number,
                              arg4: number,
                              arg5: number,
                              arg6: boolean
                          ) => number;
                      }) = this.field_2561;
            }
            if (this.field_2561.method_1864() || this.field_2561.method_2093()) {
                this.method_1642(new Capsule({ empty: true }));
            }
            if (!this.field_2561.method_1864()) {
                this.method_1640(true);
            }
        }
        if (this.field_2307 === undefined) {
            this.method_1635(this.method_1636());
            return;
        }
        const var1 = this.field_2306.x * MapConstants.field_1586;
        const var2 = this.field_2306.field_1784 * MapConstants.field_1586;
        const var3 = this.field_2561.method_1965(this.angle) * MapConstants.field_1586;
        const var4 = this.field_2561.method_1966(this.angle) * MapConstants.field_1586;
        if (this.centreHeight === -1) {
            this.centreHeight = this.field_2561.method_2095(
                this.field_2561,
                (this.method_1632() as { method_1671: () => unknown }).method_1671(),
                this.method_1656(var1, var2),
                this.field_2306.x,
                this.field_2306.field_1784,
                this.angle,
                !this.field_2309
            );
            if (this.centreHeight !== -1) {
                const var5 = this.method_1337();
                const var6 = this.field_2307!.getOffset();
                (
                    LocShape.method_2083 as ((
                        arg0: number,
                        arg1: number,
                        arg2: number,
                        arg3: boolean,
                        arg4: typeof field_5434
                    ) => ReturnType<typeof LocShape.method_2083>) &
                        typeof LocShape.method_2083
                )(this.field_2308, this.angle, this.field_2569, this.field_2570, field_5434);
                const var7 =
                    this.field_2568 * MapConstants.field_1586 +
                    var3 / 2 +
                    (var6 === null ? 0 : var6[0]) +
                    (field_5434 as typeof field_5434 & { field_2534: number }).field_2534;
                const var8 =
                    this.field_2567 * MapConstants.field_1586 +
                    var4 / 2 +
                    (var6 === null ? 0 : var6[2]) +
                    (field_5434 as typeof field_5434 & { field_2535: number }).field_2535;
                (var5 as { method_1453: (arg0: unknown) => void }).method_1453(
                    (field_5434 as typeof field_5434 & { field_2533: unknown }).field_2533
                );
                (var5 as { method_1449: (arg0: number, arg1: number, arg2: number) => void }).method_1449(
                    var7,
                    this.centreHeight + (var6 === null ? 0 : var6[1]),
                    var8
                );
            }
        }
        if (this.centreHeight === -1) {
            return;
        }
        if (this.field_1663 === undefined) {
            this.field_1663 = this.field_2307!.method_2096(
                (this.method_1632() as { method_1669: () => unknown }).method_1669(),
                this.method_1628(),
                this.field_2306.x,
                this.field_2306.field_1784,
                this.angle
            );
        }
        if (this.lightSources === undefined) {
            const var9 = this.method_1632();
            field_5438.level = this.level;
            const var10 = var1 + var3 / 2;
            const var11 = var2 + var4 / 2;
            field_5438.field_1452[0] = var10;
            field_5438.field_1452[1] = this.centreHeight;
            field_5438.field_1452[2] = var11;
            const var12 = new Array<unknown>(PointLightConstants.field_848);
            const var13 = (this.method_1632() as { method_2117: (arg0: CoordFine, arg1: unknown[], arg2: boolean) => number }).method_2117(
                field_5438,
                var12,
                false
            );
            if (var13 === -1) {
                return;
            }
            var12.length = var13;
            this.lightSources = new PointLightList(var12);
        }
        if (this.renderModel === null || this.field_2579) {
            if (this.field_2307!.method_1779() !== null) {
                if (this.field_2577 === undefined) {
                    this.field_2578 = (
                        this.field_2307!.method_2097 as (
                            arg0: typeof arg4,
                            arg1: number,
                            arg2: number,
                            arg3: number,
                            arg4_2: boolean,
                            arg5: unknown,
                            arg6: boolean
                        ) => { renderModel: { method_66: () => void; method_65: () => void }; sourceModel: unknown } | undefined
                    )(arg4, AssetPriority.field_2238, this.field_2308, this.angle, this.field_2564, this.field_2566, true) as
                        { renderModel: { method_66: () => void; method_65: () => void }; sourceModel: unknown } | undefined;
                    if (this.field_2578 === null) {
                        return;
                    }
                    if (this.field_2578 !== undefined) {
                        this.field_2578.renderModel.method_65();
                        this.sourceModel = this.field_2578.sourceModel;
                        const var14 = this.field_2307!.method_2084();
                        if (var14 === HillChange.field_952 || var14 === HillChange.field_953 || var14 === HillChange.field_954) {
                            this.field_2565 = this.field_2307!.method_2098(
                                this.field_2561,
                                this.centreHeight,
                                (this.method_1632() as { method_1671: () => unknown }).method_1671(),
                                this.method_1656(var1, var2),
                                this.field_2306.x,
                                this.field_2306.field_1784,
                                this.angle,
                                !this.field_2309
                            );
                        } else {
                            this.field_2565 = false;
                        }
                        let var15: unknown = null;
                        if (this.field_2565 === false && var14 !== HillChange.field_951) {
                            var15 = this.field_2307!.method_2099(
                                this.field_2561,
                                (this.method_1632() as { method_1671: () => unknown }).method_1671(),
                                this.method_1656(var1, var2),
                                this.field_2306.x,
                                this.field_2306.field_1784,
                                this.angle,
                                !this.field_2309
                            );
                            if (var15 === undefined) {
                                var15 = null;
                            }
                        }
                        this.field_2577 = new (
                            BuildSingleLocationMain as (new (
                                arg0: number,
                                arg1: unknown,
                                arg2: {
                                    method_2093: () => unknown;
                                    method_2094: () => unknown;
                                    method_1864: () => unknown;
                                    method_1965: (arg0: number) => number;
                                    method_1966: (arg0: number) => number;
                                    method_2095: (
                                        arg0: unknown,
                                        arg1: unknown,
                                        arg2: number,
                                        arg3: number,
                                        arg4: number,
                                        arg5: number,
                                        arg6: boolean
                                    ) => number;
                                },
                                arg3: { method_66: () => void; method_65: () => void },
                                arg4: number,
                                arg5: number,
                                arg6: typeof var15
                            ) => BuildSingleLocationMain) &
                                typeof BuildSingleLocationMain
                        )(
                            AssetPriority.field_2238,
                            this.field_2307,
                            this.field_2561,
                            this.field_2578.renderModel,
                            this.angle,
                            this.centreHeight,
                            var15
                        );
                        if (!arg3.method_1834(this.field_2577)) {
                            this.method_2091();
                            return;
                        }
                    } else {
                        this.renderModel = undefined;
                    }
                }
                if (this.field_2577 !== undefined) {
                    const var16 = this.field_2577.method_1769();
                    if (!(var16 as { field_1744: unknown }).field_1744) {
                        return;
                    } else if (!(var16 as { field_1748: unknown }).field_1748) {
                        this.method_2091();
                        return;
                    }

                    const var17 = this.field_2577.method_1787();
                    if ((var17 as { hillTransform: unknown }).hillTransform !== undefined) {
                        this.field_2575 = new (Float32Array as (new (arg0: unknown) => Float32Array<ArrayBuffer>) & typeof Float32Array)(
                            (var17 as { hillTransform: unknown }).hillTransform
                        );
                    }
                    if (this.field_2579 && this.renderModel !== null) {
                        this.method_68();
                    }
                    this.field_2579 = false;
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
                    this.renderModel.method_65();
                    this.renderModel.method_184();
                    if (this.field_2307!.method_1859() !== null) {
                        this.method_1437(AABB(this.field_2307!.method_1859() as Float32Array<ArrayBufferLike>));
                    } else {
                        this.method_1437(AABB(this.renderModel.method_1287() as Float32Array<ArrayBufferLike>));
                    }
                    this.method_2091();
                }
            } else {
                this.renderModel = undefined;
            }
        }
        let var18 = true;
        if (this.renderModel !== undefined) {
            if (this.patchData === undefined && (this.method_1337() as { method_1443: () => unknown }).method_1443()) {
                this.patchData = (
                    this.method_1458() as {
                        method_2118: (
                            arg0: unknown
                        ) =>
                            | { waterColour: unknown; patchOrigin: number[]; colourEndDistance: number; colourStartDistance: number }
                            | undefined;
                    }
                ).method_2118((this.method_1337() as { method_1432: () => unknown }).method_1432());
            }
            if (this.method_2092()) {
                if (this.field_2581 === undefined) {
                    if (this.sourceModel === null) {
                        const var19 = (
                            this.field_2307!.method_2097 as (
                                arg0: typeof arg4,
                                arg1: number,
                                arg2: number,
                                arg3: number,
                                arg4_2: boolean,
                                arg5: unknown,
                                arg6: boolean
                            ) => unknown
                        )(arg4, AssetPriority.field_408, this.field_2308, this.angle, this.field_2564, this.field_2566, true);
                        if (var19 !== null) {
                            this.sourceModel = (var19 as typeof var19 & { sourceModel: unknown }).sourceModel;
                        } else {
                            var18 = false;
                        }
                    }
                    if (this.sourceModel !== null) {
                        this.field_2581 = new AnimatedModel(
                            arg2,
                            arg3,
                            false,
                            AnimationConstants.field_862,
                            this.method_2018,
                            this,
                            this.field_2307!.field_2563 as boolean | undefined
                        );
                        if (!this.field_2307!.field_2562 || (this.world as ({ method_1669: () => { method_1670: (arg0: number, arg1: number) => boolean }; method_1671: () => { method_1672: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number; }; } | null) & { method_2116: () => { field_1603: { getValue: () => number } } }).method_2116().field_1603.getValue() === AnimationDetailOption.HIGH) {
                            this.field_2581.method_2065(this.field_2307!.method_1539());
                        }
                    }
                }
                if (this.field_2581 !== undefined) {
                    if (this.animationSeq !== undefined) {
                        (this.field_2581.method_2064 as ((arg0: {} | null, arg1: number) => boolean) & typeof this.field_2581.method_2064)(
                            this.animationSeq,
                            this.field_2582
                        );
                        this.animationSeq = undefined;
                    }
                    (
                        this.field_2581.method_2043 as ((
                            arg0_2: typeof arg5,
                            arg1: typeof arg0,
                            arg2: ModelRT7 | null,
                            arg3: unknown,
                            arg4: number
                        ) => boolean) &
                            typeof this.field_2581.method_2043
                    )(arg5, arg0, this.renderModel, this.sourceModel, 0);
                    var18 = !this.field_2581.method_2057() && !this.field_2581.method_2053();
                }
            } else {
                this.field_2581 = undefined;
            }
        }
        if (this.field_2574 !== undefined) {
            (this.method_1458() as { method_2119: (arg0: {} | null, arg1: Location) => void }).method_2119(this.field_2574, this);
            this.field_2574 = undefined;
        }
        if (this.hidden === true || this.method_1963(this.field_2571)) {
            this.field_2584 = this.field_2571;
            this.field_2571 = field_5435;
        } else {
            var18 = false;
        }
        if (var18) {
            this.method_1635(this.method_1636());
        }
    }

    // 783 obf: bootstrap.blo._it
    method_68(): void {
        this.method_1963(field_5437);
        if (this.renderModel !== null && this.renderModel !== undefined) {
            this.renderModel.method_66();
            this.renderModel = null;
        }
        this.sourceModel = null;
        if (this.field_2581 !== undefined) {
            this.field_2581.method_68();
            this.field_2581 = undefined;
        }
        this.field_1252 = undefined;
        this.method_1665();
    }

    // 783 obf: bootstrap.blo._il
    method_1009(arg0: DrawableQueueManager, arg1: unknown, arg2: unknown, arg3: unknown, arg4?: number): void {
        const var1 = EffectManager.method_1055();
        const var2 = var1!.method_707(EffectId.field_370);
        const var3 = var1!.method_642(EffectId.field_368);
        if (this.field_2369) {
            (var3 as { method_1036: (arg0: PointLightList | undefined) => void }).method_1036(this.lightSources);
        }
        if (this.patchData !== undefined) {
            var1!.method_641(EffectId.field_376);
            const var4 = var1!.method_642(EffectId.field_376);
            (var4 as { method_1019: (arg0: unknown) => void }).method_1019(this.patchData.waterColour);
            var4.method_1020(
                this.patchData.patchOrigin[1] - this.patchData.colourEndDistance,
                this.patchData.patchOrigin[1] - this.patchData.colourStartDistance
            );
        }
        const var5 = this.field_2307!.method_1851(this.field_2308);
        arg0.setDrawGathering(RenderPassType.field_369, var5);
        arg0.setDrawGathering(RenderPassType.field_380, var5);
        const var6 = (this.method_1632() as { method_2013: () => number }).method_2013();
        const var7 = (!this.field_2307!.method_1864() && this.method_1628() >= var6) || this.method_1628() > var6;
        (
            this.renderModel!.method_1009 as ((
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
                typeof ModelRT7.prototype.method_1009
        )(arg0, arg3, arg1, this.field_2576 ?? arg2, this.field_1249, this.field_1252, false, arg4, this.field_1250, var7);
        if (this.patchData !== undefined) {
            var1!.method_640(EffectId.field_376);
        }
        if (this.field_2581 !== undefined && !var2 && !var1!.method_707(EffectId.field_369) && (arg4 === undefined || arg4 === AlphaMode.field_937)) {
            (this.field_2581.method_2076 as ((arg0_2: typeof arg0, arg1_2: typeof arg1) => void) & typeof this.field_2581.method_2076)(
                arg0,
                arg1
            );
        }
        arg0.decreaseDrawCount(RenderPassType.field_380);
        arg0.decreaseDrawCount(RenderPassType.field_369);
        if (this.field_2369) {
            var3.method_1037();
        }
    }

    // 783 obf: bootstrap.blo._bzj
    method_2009(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): undefined {
        if (this.renderModel === undefined) {
            return;
        }
        if (this.field_2309 || this.hidden) {
            return;
        }
        if (this.field_2307 === undefined) {
            return;
        }
        if (this.renderModel === null || this.field_2307 === null) {
            return;
        }
        if (this.field_2307.method_2100()) {
            return;
        }
        const var1 = false;
        const var2 = true;
        const var3 = false;
        (
            this.renderModel.method_1120 as ((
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
                typeof this.renderModel.method_1120
        )(0, arg0, this.field_2576 ?? arg1, this.field_1249, this.field_1252, var2, arg3, undefined, var3);
    }

    // 783 obf: bootstrap.blo._io
    mainDraw(arg0: unknown, arg1: unknown, arg2: unknown, arg3?: number): void {
        const var1 = EffectManager.method_1055();
        const var2 = var1!.method_707(EffectId.field_370);
        const var3 = var1!.method_642(EffectId.field_368);
        if (this.field_2369) {
            (var3 as { method_1036: (arg0: PointLightList | undefined) => void }).method_1036(this.lightSources);
        }
        if (this.patchData !== undefined) {
            var1!.method_641(EffectId.field_376);
            const var4 = var1!.method_642(EffectId.field_376);
            (var4 as { method_1019: (arg0: unknown) => void }).method_1019(this.patchData.waterColour);
            var4.method_1020(
                this.patchData.patchOrigin[1] - this.patchData.colourEndDistance,
                this.patchData.patchOrigin[1] - this.patchData.colourStartDistance
            );
        }
        const var5 = (this.method_1632() as { method_2013: () => number }).method_2013();
        const var6 = (!this.field_2307!.method_1864() && this.method_1628() >= var5) || this.method_1628() > var5;
        (
            this.renderModel!.method_1120 as ((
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
                typeof ModelRT7.prototype.method_1120
        )(arg2, arg0, this.field_2576 ?? arg1, this.field_1249, this.field_1252, false, arg3, this.field_1250, var6);
        if (this.patchData !== undefined) {
            var1!.method_640(EffectId.field_376);
        }
        if (this.field_2581 !== undefined && !var2 && !var1!.method_707(EffectId.field_369) && (arg3 === undefined || arg3 === AlphaMode.field_937)) {
            this.field_2581.method_2077(arg0);
        }
        if (this.field_2369) {
            var3.method_1037();
        }
    }

    // 783 obf: bootstrap.blo._fpm
    method_2008(arg0: unknown, arg1: Float32Array, arg2: unknown, arg3: unknown, arg4: unknown): void {
        if (this.field_2575 !== undefined) {
            if (this.field_2576 === undefined) {
                this.field_2576 = mat4.create();
            }
            mat4.method_598(arg1, this.field_2575, this.field_2576);
        } else {
            this.field_2576 = undefined;
        }
        const var1 = this.field_2576 ?? arg1;
        mat4.method_610(var1, this.field_1249);
        if (this.field_2581 !== undefined) {
            this.field_1252 = this.field_2581.method_2072(arg4, 0);
        } else {
            this.field_1252 = undefined;
        }
    }

    // 783 obf: bootstrap.blo._ir
    method_1648(arg0: unknown, arg1: Float32Array, arg2: unknown, arg3: unknown, arg4: unknown): void | undefined;
    method_1648(this: Location, arg0: unknown, arg1: Float32Array, arg2: unknown, arg3: unknown, arg4: unknown): void | undefined {
        if (this.method_1649(arg0)) {
            if (this.field_2561 === null || this.hidden) {
                this.method_1651(false);
                return;
            }
            const var1 = this.field_2561.method_2094();
            if (var1 === undefined) {
                this.method_68();
                this.field_2307 = var1;
                this.field_2573 = -1;
            } else if (var1 !== null && ((this.renderModel === null && (var1 as typeof var1 & { method_1779: () => unknown }).method_1779() !== null) || this.field_2573 !== (var1 as typeof var1 & { method_1154: () => number }).method_1154())) {
                this.field_2579 = true;
                this.field_2307 = var1 as typeof this.field_2307;
                this.field_2573 = (var1 as typeof var1 & { method_1154: () => number }).method_1154();
                this.method_1639(1);
            }

            if (this.field_2307 === null || this.field_2307 === undefined || this.renderModel === null || this.renderModel === undefined) {
                this.method_1651(false);
                return;
            }
            if (this.field_2581 === undefined && this.renderModel.method_1297() === 0) {
                this.method_1651(false);
                return;
            }
            if (this.field_2307.method_2100()) {
                this.method_1651(false);
                return;
            }
            if (this.field_2575 !== undefined) {
                if (this.field_2576 === undefined) {
                    this.field_2576 = mat4.create();
                }
                mat4.method_598(arg1, this.field_2575, this.field_2576);
            } else {
                this.field_2576 = undefined;
            }
            const var2 = this.field_2576 ?? arg1;
            mat4.method_610(var2, this.field_1249);
            if (this.field_2581 !== undefined) {
                this.field_1252 = this.field_2581.method_2072(arg4, 0);
                this.field_2581.method_2075(var2);
            } else {
                this.field_1252 = undefined;
            }
            const var3 = this.method_1641();
            if (var3 !== undefined && var1 !== null && (var1 as typeof var1 & { method_1864: () => unknown }).method_1864()) {
                const var4 = (this.method_1632() as { method_1969: () => unknown }).method_1969();
                const var5 = (
                    this.method_1337() as {
                        method_1438: () => {
                            method_1260: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: {} | null) => unknown;
                        };
                    }
                )
                    .method_1438()
                    .method_1260(arg3, arg2, (var4 as { width: unknown }).width, (var4 as { height: unknown }).height, var3);
                (this.method_1644 as ((arg0: typeof var5) => void) & typeof this.method_1644)(var5);
                if (var5) {
                    (this.method_1632() as { method_1970: (arg0: Location) => void }).method_1970(this);
                }
            }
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
            if (this.field_2309 || this.field_2308 === LocShape.field_2558) {
                this.method_1653(false);
                return;
            }
            if (!this.field_2354) {
                this.field_2354 = (this.method_1632() as { method_2010: (arg0: Location) => boolean }).method_2010(this);
            }
            if (!this.method_1654()) {
                this.method_1653(false);
                return;
            }
        }
        const var6 = EffectManager.method_1055();
        const var7 = var6!.method_707(EffectId.field_370);
        if (var7) {
            if (!this.field_2307!.method_1851(this.field_2308)) {
                this.method_1653(false);
                return;
            }
            const var8 = var6!.method_642(EffectId.field_370);
            if (var8.method_991() < var8.field_1188) {
                this.method_1653(false);
                return;
            }
        }
        const var9 = var6!.method_707(EffectId.field_369);
        if (var9) {
            if (!this.field_2307!.method_1851(this.field_2308)) {
                this.method_1653(false);
                return;
            }
        }
        const var10 = var6!.method_707(EffectId.field_380);
        if (var10) {
            if (!this.field_2307!.method_1851(this.field_2308)) {
                this.method_1653(false);
                return;
            }
        }
        const var11 = var6!.method_642(EffectId.field_368);
        this.field_2369 = this.lightSources !== undefined && var11.isEnabled() && !var7;
        if (this.field_2369) {
            const var12 = this.lightSources!.getRecents();
            for (let var13 = 0; var13 < var12.length; var13++) {
                (var12[var13] as { method_2011: (arg0: unknown, arg1: boolean) => void }).method_2011(arg4, false);
            }
        }
        this.method_1653(true);
    }

    // 783 obf: bootstrap.blo._dtw
    method_1963(arg0: number | undefined): boolean {
        if (arg0 === field_5435) {
            return true;
        }
        if (this.field_2307 === null || this.renderModel === null) {
            return false;
        }
        if (!this.field_2307!.method_1964(this.field_2308, this.field_2309)) {
            return true;
        }
        let var1: ((arg0: number, arg1: number, arg2: number, arg3: unknown, arg4: unknown, arg5: number) => unknown) | undefined =
            undefined;
        if (arg0 === field_5436) {
            var1 = (
                this.method_1632() as {
                    method_1671: () => {
                        method_1967:
                            ((arg0: number, arg1: number, arg2: number, arg3: unknown, arg4: unknown, arg5: number) => unknown) | undefined;
                    };
                }
            ).method_1671().method_1967;
        } else if (arg0 === field_5437) {
            var1 = (
                this.method_1632() as {
                    method_1671: () => {
                        method_1968:
                            ((arg0: number, arg1: number, arg2: number, arg3: unknown, arg4: unknown, arg5: number) => unknown) | undefined;
                    };
                }
            ).method_1671().method_1968;
        }

        const var2 = this.field_2307!.method_2101(this.field_2308);
        var1!(
            this.method_1656(),
            this.field_2306.x,
            this.field_2306.field_1784,
            this.field_2307!.method_1965(this.angle),
            this.field_2307!.method_1966(this.angle),
            var2 === 0 && this.renderModel !== undefined
                ? (this.renderModel.method_1287() as { method_1243: () => number[] }).method_1243()[1]
                : var2
        );
        return true;
    }

    // 783 obf: bootstrap.blo._is
    method_1647(): void | undefined {
        if (this.field_1250 !== undefined && this.field_1250[3] < 0) {
            this.method_1646(DrawableSortFlags.field_2290);
            return;
        }
        let var1 = 0;
        if (this.field_2581 !== undefined) {
            if (this.field_2581.method_1094()) {
                this.method_1646(DrawableSortFlags.field_2290);
                return;
            }
            if (this.field_2581.method_2059() !== null) {
                var1 |= DrawableSortFlags.field_2289;
            }
        }
        if (this.renderModel !== null && this.renderModel !== undefined) {
            if (this.renderModel.method_1302()) {
                var1 |= DrawableSortFlags.field_2289;
            }
            if (this.renderModel.method_1303()) {
                var1 |= DrawableSortFlags.field_2287;
            }
        }
        if (var1 !== 0) {
            this.method_1646(var1);
        }
    }

    // 783 obf: bootstrap.blo._je
    method_1664(): undefined;
    method_1664(this: Location): undefined {
        let var1:
            | {
                  // 783 obf: bootstrap._pjm
                  method_1355: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;

                  // 783 obf: bootstrap.start
                  start: () => void;
              }
            | undefined;

        --this.field_2583;
        this.method_1666();
        if (this.field_2307 === null || this.field_2307 === undefined) {
            return;
        }
        const var2 = this.field_2307.method_2102();
        const var3 = this.field_2307.method_2103();
        if (var2 >= 0 && !this.method_1667(var2)) {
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
                    arg5: Location,
                    arg6: number,
                    arg7: { field_1489: number; maxDistance: number },
                    arg8: unknown,
                    arg9: number
                ) => { method_1396: () => number } | undefined) &
                    typeof SoundSystem.method_1624
            )(
                SoundType.field_1476,
                var2,
                -1,
                this.field_2307.method_1876(),
                SubBussType.field_1463,
                this,
                var3,
                {
                    field_1489: 0,
                    maxDistance: this.field_2307.method_1874() + this.field_2307.method_1875()
                },
                this.getWorldPosition(),
                this.method_1628()
            );
            if (var1 !== undefined) {
                var1.method_1355(
                    this.field_2307.method_2104(),
                    this.field_2307.method_2105(),
                    this.field_2307.method_2106(),
                    this.field_2307.method_2107()
                );
                var1.start();
                this.method_1668(var1, var2);
            }
        }
        const var4 = this.field_2307.method_2108();
        if (this.field_2583 <= 0 && var4 !== undefined && var4.length > 0) {
            let var5 = true;
            for (let var6 = 0; var6 < var4.length; var6++) {
                if (this.method_1667(var4[var6])) {
                    var5 = false;
                    break;
                }
            }
            if (var5) {
                const var7 = var4[Math.floor(Math.random() * var4.length)];
                const var8 = this.field_2307.method_2109();
                if (var7 >= 0) {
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
                            arg5: Location,
                            arg6: number,
                            arg7: { field_1489: number; maxDistance: number },
                            arg8: unknown,
                            arg9: number
                        ) => { method_1396: () => number } | undefined) &
                            typeof SoundSystem.method_1624
                    )(
                        SoundType.field_1477,
                        var7,
                        0,
                        this.field_2307.method_1876(),
                        SubBussType.field_1462,
                        this,
                        var8,
                        {
                            field_1489: 0,
                            maxDistance: this.field_2307.method_1874() + this.field_2307.method_1875()
                        },
                        this.getWorldPosition(),
                        this.method_1628()
                    );
                    if (var1 !== undefined) {
                        var1.method_1355(
                            this.field_2307.method_2110(),
                            this.field_2307.method_2111(),
                            this.field_2307.method_2112(),
                            this.field_2307.method_2113()
                        );
                        var1.start();
                        this.method_1668(var1, var7);
                        const var9 = this.field_2307.method_2114();
                        const var10 = this.field_2307.method_2115();
                        this.field_2583 = Math.floor(var9 + Math.random() * (var10 - var9));
                    }
                }
            }
        }
    }

    // 783 obf: bootstrap.blo._ik
    method_2018(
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
    method_2018(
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
        if (this.field_2307 === null || this.field_2307 === undefined) {
            return;
        }
        const var1 = (
            SoundSystem.method_1624 as ((
                arg0: number,
                arg1: number,
                arg2: number,
                arg3: number,
                arg4: number,
                arg5: Location,
                arg6: number,
                arg7: { field_1489: number; maxDistance: unknown },
                arg8: number[],
                arg9: number,
                arg10: number
            ) => { method_1396: () => number } | undefined) &
                typeof SoundSystem.method_1624
        )(
            SoundType.field_1479,
            arg0,
            arg1,
            arg3 != -1 ? (arg2 * arg3) / 100 : arg2,
            SubBussType.field_1459,
            this,
            SoundShape.field_1560,
            {
                field_1489: 0,
                maxDistance: arg4
            },
            (this.method_1337() as { method_1432: () => number[] }).method_1432(),
            this.method_1628(),
            arg8
        );
        if (var1 !== undefined) {
            (var1 as typeof var1 & { start: () => void }).start();
            (this.method_1668 as ((arg0: unknown) => void) & typeof this.method_1668)(var1);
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
