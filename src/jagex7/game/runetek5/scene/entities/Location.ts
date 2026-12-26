import { BrowserRuntime } from '../../../../core/platform/BrowserRuntime';
import type { AnimationBlender } from '../../animation/AnimationBlender';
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

// 858 obf: bootstrap.ct.e
const field_3682 = {};
// 858 obf: bootstrap.ct.d
const field_3683 = 0;
// 858 obf: bootstrap.ct.b
const field_3684 = 1;
// 858 obf: bootstrap.ct.g
const field_3685 = 2;
// 858 obf: bootstrap.ct.c
const field_3686 = CoordFine();
// 858 obf: bootstrap.ct
export class Location {
    // 858 obf: bootstrap.ct._zw
    field_1126: number;
    // 858 obf: bootstrap.ct._fqq
    field_1213: {
        method_1264: () => unknown;
        method_1265: () => unknown;
        getActive: () => unknown;
        getLocWidth: (arg0: number) => number;
        getLocLength: (arg0: number) => number;
        method_1266: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: number, arg5: number, arg6: boolean) => number;
        method_1134: (arg0: number, arg1: boolean) => unknown;
    } | null;
    // 858 obf: bootstrap.ct._dtt
    config:
        | {
              getClickbox: () => unknown;
              getName: () => unknown;
              method_610: () => number;
              field_1214: unknown;
              getOffset: () => number[];
              method_1267: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown;
              getModels$0: () => unknown;
              method_1268: (
                  arg0: unknown,
                  arg1: number,
                  arg2: number,
                  arg3: number,
                  arg4: boolean,
                  arg5: undefined,
                  arg6: boolean
              ) => unknown;
              getHillChangeMode: () => number;
              method_1269: (
                  arg0: {
                      method_1264: () => unknown;
                      method_1265: () => unknown;
                      getActive: () => unknown;
                      getLocWidth: (arg0: number) => number;
                      getLocLength: (arg0: number) => number;
                      method_1266: (
                          arg0: unknown,
                          arg1: unknown,
                          arg2: number,
                          arg3: number,
                          arg4: number,
                          arg5: number,
                          arg6: boolean
                      ) => number;
                      method_1134: (arg0: number, arg1: boolean) => unknown;
                  } | null,
                  arg1: number,
                  arg2: unknown,
                  arg3: number,
                  arg4: number,
                  arg5: number,
                  arg6: number,
                  arg7: boolean
              ) => boolean;
              method_1270: (
                  arg0: {
                      method_1264: () => unknown;
                      method_1265: () => unknown;
                      getActive: () => unknown;
                      getLocWidth: (arg0: number) => number;
                      getLocLength: (arg0: number) => number;
                      method_1266: (
                          arg0: unknown,
                          arg1: unknown,
                          arg2: number,
                          arg3: number,
                          arg4: number,
                          arg5: number,
                          arg6: boolean
                      ) => number;
                      method_1134: (arg0: number, arg1: boolean) => unknown;
                  } | null,
                  arg1: unknown,
                  arg2: number,
                  arg3: number,
                  arg4: number,
                  arg5: number,
                  arg6: boolean
              ) => unknown;
              randomanimframe: unknown;
              isShadowed: (arg0: number) => unknown;
              getActive: () => unknown;
              method_1271: () => unknown;
              method_1134: (arg0: number, arg1: boolean) => unknown;
              method_1272: (arg0: number) => number;
              getLocWidth: (arg0: number) => unknown;
              getLocLength: (arg0: number) => unknown;
          }
        | null
        | undefined;
    // 858 obf: bootstrap.ct._dtw
    field_1114: boolean;
    // 858 obf: bootstrap.ct._fsd
    field_1103: unknown;
    // 858 obf: bootstrap.ct._dtu
    shape: number;
    // 858 obf: bootstrap.ct._dtv
    angle: number;
    // 858 obf: bootstrap.ct._fse
    field_1215: boolean;
    // 858 obf: bootstrap.ct._fsw
    field_1216!: boolean;
    // 858 obf: bootstrap.ct._fqs
    customisation: unknown;
    // 858 obf: bootstrap.ct._dts
    coord: CoordGrid;
    // 858 obf: bootstrap.ct._fsh
    field_1217: number;
    // 858 obf: bootstrap.ct._fsg
    field_1218: number;
    // 858 obf: bootstrap.ct._fqt
    centreHeight: number;
    // 858 obf: bootstrap.ct._fqu
    field_1219: number;
    // 858 obf: bootstrap.ct._fqw
    field_1220: boolean;
    // 858 obf: bootstrap.ct._dtz
    hidden: boolean;
    // 858 obf: bootstrap.ct._dub
    field_1116: boolean;
    // 858 obf: bootstrap.ct._fqx
    field_1221: number | undefined;
    // 858 obf: bootstrap.ct._fqy
    field_1222: undefined;
    // 858 obf: bootstrap.ct._fra
    field_1223: number;
    // 858 obf: bootstrap.ct._frc
    field_1224: unknown;
    // 858 obf: bootstrap.ct._brk
    field_524: Float32Array;
    // 858 obf: bootstrap.ct._can
    patchData: { waterColour: unknown; patchOrigin: number[]; colourEndDistance: number; colourStartDistance: number } | undefined;
    // 858 obf: bootstrap.ct._fre
    field_1225: Float32Array | undefined;
    // 858 obf: bootstrap.ct._frg
    field_1226: Float32Array | undefined;
    // 858 obf: bootstrap.ct._cao
    field_1132: number;
    // 858 obf: bootstrap.ct._brl
    field_525: Float32Array | undefined;
    // 858 obf: bootstrap.ct._no
    sourceModel: unknown;
    // 858 obf: bootstrap.ct._nk
    renderModel: ModelRT7 | null | undefined;
    // 858 obf: bootstrap.ct._frh
    field_1227: BuildSingleLocationMain | undefined;
    // 858 obf: bootstrap.ct._fst
    field_1228: { renderModel: { decRefCount: () => void; incRefCount: () => void }; sourceModel: unknown } | undefined;
    // 858 obf: bootstrap.ct._frj
    field_1229: boolean;
    // 858 obf: bootstrap.ct._frl
    field_1131: boolean;
    // 858 obf: bootstrap.ct._frn
    field_1230: number;
    // 858 obf: bootstrap.ct._fro
    field_1231: AnimatedModel | undefined;
    // 858 obf: bootstrap.ct._frq
    field_527: AnimationBlender | null | undefined;
    // 858 obf: bootstrap.ct._frs
    animationSeq: unknown;
    // 858 obf: bootstrap.ct._fru
    animationDelay: number;
    // 858 obf: bootstrap.ct._frw
    lightSources: PointLightList | undefined;
    // 858 obf: bootstrap.ct._fry
    field_1133: boolean;
    locationSound: { config: unknown; position: unknown; update: (arg0: Location, arg1: number, arg2: unknown) => void } | undefined;
    // 858 obf: bootstrap.ct._fsy
    field_1232: number | undefined;
    // 858 obf: bootstrap.td._fts
    getNode!: typeof Entity.prototype.getNode;
    // 858 obf: bootstrap.td._ftt
    getParent!: typeof Entity.prototype.getParent;
    // 858 obf: bootstrap.td._ftv
    setParent!: typeof Entity.prototype.setParent;
    // 858 obf: bootstrap.td._ftx
    getEntityType!: typeof Entity.prototype.getEntityType;
    // 858 obf: bootstrap.td._ftz
    getLevel!: typeof Entity.prototype.getLevel;
    // 858 obf: bootstrap.td._fub
    setLevel!: typeof Entity.prototype.setLevel;
    // 858 obf: bootstrap.td._fuc
    method_1094!: typeof Entity.prototype.method_1094;
    // 858 obf: bootstrap.td._fud
    method_1095!: typeof Entity.prototype.method_1095;
    // 858 obf: bootstrap.td._fuf
    getWorld!: typeof Entity.prototype.getWorld;
    // 858 obf: bootstrap.td._fug
    setWorld!: typeof Entity.prototype.setWorld;
    // 858 obf: bootstrap.td._fuh
    method_1096!: typeof Entity.prototype.method_1096;
    // 858 obf: bootstrap.td._fui
    method_1097!: typeof Entity.prototype.method_1097;
    // 858 obf: bootstrap.td._fuj
    getLOD!: typeof Entity.prototype.getLOD;
    // 858 obf: bootstrap.td._fuk
    method_1098!: typeof Entity.prototype.method_1098;
    // 858 obf: bootstrap.td._ful
    method_1099!: typeof Entity.prototype.method_1099;
    // 858 obf: bootstrap.td._fun
    method_1100!: typeof Entity.prototype.method_1100;
    // 858 obf: bootstrap.td._fup
    getAABB!: typeof Entity.prototype.getAABB;
    // 858 obf: bootstrap.td._fuq
    setAABB!: typeof Entity.prototype.setAABB;
    // 858 obf: bootstrap.td._fus
    method_920!: typeof Entity.prototype.method_920;
    // 858 obf: bootstrap.td._fuu
    method_1101!: typeof Entity.prototype.method_1101;
    // 858 obf: bootstrap.td._fuw
    method_1102!: typeof Entity.prototype.method_1102;
    // 858 obf: bootstrap.td._fux
    method_1103!: typeof Entity.prototype.method_1103;
    // 858 obf: bootstrap.td._fuz
    method_1104!: typeof Entity.prototype.method_1104;
    // 858 obf: bootstrap.td._fva
    method_1105!: typeof Entity.prototype.method_1105;
    // 858 obf: bootstrap.td._bdo
    getPosition!: typeof Entity.prototype.getPosition;
    // 858 obf: bootstrap.td.getWorldPosition
    getWorldPosition!: typeof Entity.prototype.getWorldPosition;
    // 858 obf: bootstrap.td._fvc
    getDrawSortMode!: typeof Entity.prototype.getDrawSortMode;
    // 858 obf: bootstrap.td._fve
    method_1106!: typeof Entity.prototype.method_1106;
    // 858 obf: bootstrap.td._fvf
    method_1108!: typeof Entity.prototype.method_1108;
    // 858 obf: bootstrap.td._fvh
    method_1109!: typeof Entity.prototype.method_1109;
    // 858 obf: bootstrap.td._fvj
    method_1110!: typeof Entity.prototype.method_1110;
    // 858 obf: bootstrap.td._fvk
    method_1111!: typeof Entity.prototype.method_1111;
    // 858 obf: bootstrap.td._fvm
    method_1112!: typeof Entity.prototype.method_1112;
    // 858 obf: bootstrap.td._fvo
    method_1113!: typeof Entity.prototype.method_1113;
    // 858 obf: bootstrap.td._fvp
    method_1114!: typeof Entity.prototype.method_1114;
    // 858 obf: bootstrap.td._fvq
    method_1115!: typeof Entity.prototype.method_1115;
    // 858 obf: bootstrap.td._fvr
    method_1116!: typeof Entity.prototype.method_1116;
    // 858 obf: bootstrap.td._fvt
    method_1117!: typeof Entity.prototype.method_1117;
    // 858 obf: bootstrap.td._fvx
    method_1118!: typeof Entity.prototype.method_1118;
    // 858 obf: bootstrap.td._fvy
    method_1119!: typeof Entity.prototype.method_1119;
    // 858 obf: bootstrap.td._fvz
    method_1120!: typeof Entity.prototype.method_1120;
    // 858 obf: bootstrap.td._fwb
    method_1121!: typeof Entity.prototype.method_1121;
    // 858 obf: bootstrap.td._fwc
    getOverlayHeight!: typeof Entity.prototype.getOverlayHeight;
    // 858 obf: bootstrap.td._fwd
    method_1123!: typeof Entity.prototype.method_1123;
    // 858 obf: bootstrap.td._fwf
    method_1124!: typeof Entity.prototype.method_1124;
    // 858 obf: bootstrap.td._fwh
    method_1093!: typeof Entity.prototype.method_1093;
    // 858 obf: bootstrap.td._fwi
    method_1092!: typeof Entity.prototype.method_1092;
    // 858 obf: bootstrap.td.node
    node!: {
        getAABB: () => { getHeight: () => number };
        setAABB: (arg0: Float32Array<ArrayBufferLike>) => void;
        getTranslation: (arg0: unknown) => void;
        getWorldTranslation: () => Float32Array<ArrayBufferLike>;
    } | null;
    // 858 obf: bootstrap.td.parent
    parent!: { method_1100: unknown } | null;
    // 858 obf: bootstrap.td._fta
    entityType!: number;
    // 858 obf: bootstrap.td._ftb
    field_1099!: number;
    // 858 obf: bootstrap.td._ftd
    field_1100: { field_1101: unknown; field_1102: unknown }[] | undefined;
    // 858 obf: bootstrap.td.level
    level!: number;
    // 858 obf: bootstrap.td._clq
    world!: {
        method_1125: () => { isLinkBelow: (arg0: number, arg1: number) => boolean };
        getHeightMap: () => { method_1126: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number };
    } | null;
    // 858 obf: bootstrap.td._fte
    field_1104!: number;
    // 858 obf: bootstrap.td._ftf
    field_1105!: number;
    // 858 obf: bootstrap.td._ftg
    field_1106!: boolean;
    // 858 obf: bootstrap.td._fti
    field_1107: unknown;
    // 858 obf: bootstrap.td._ftk
    field_1108!: boolean;
    // 858 obf: bootstrap.td._ftm
    field_1109!: number;
    // 858 obf: bootstrap.td._fvg
    field_1110: unknown;
    // 858 obf: bootstrap.td._fto
    field_1111!: boolean;
    // 858 obf: bootstrap.td._ftq
    field_1112!: boolean;
    // 858 obf: bootstrap.td._ftr
    field_1113!: boolean;

    // 858 obf: bootstrap.ct.<init>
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
        this.field_1126 = -1;
        this.field_1213 = null;
        this.config = null;

        this.customisation = undefined;

        this.centreHeight = -1;
        this.field_1219 = -1;
        this.field_1220 = false;
        this.hidden = false;
        this.field_1116 = false;
        this.field_1221 = undefined;
        this.field_1222 = undefined;
        this.field_1223 = -1;
        this.field_1224 = undefined;
        this.field_524 = mat3_.create();
        this.patchData = undefined;
        this.field_1225 = undefined;
        this.field_1226 = undefined;
        this.field_1132 = 0;
        this.field_525 = new Float32Array(4);
        this.sourceModel = null;
        this.renderModel = null;
        this.field_1227 = undefined;

        this.field_1229 = false;
        this.field_1131 = false;
        this.field_1230 = -1;
        this.field_1231 = undefined;
        this.field_527 = undefined;
        this.animationSeq = undefined;
        this.animationDelay = 0;
        this.lightSources = undefined;
        this.field_1133 = false;
        this.locationSound = undefined;
        if (arg0 !== undefined && arg1 !== undefined && arg2 !== undefined && arg3 !== undefined && arg5 !== undefined && arg6 !== undefined && arg7 !== undefined && arg8 !== undefined && arg4 !== undefined && arg17 !== undefined && arg9 !== undefined && arg10 !== undefined && arg11 !== undefined && arg12 !== undefined) {
            BrowserRuntime.method_15(this, Entity, arg0, arg1, arg2, EntityType.LOCATION, arg3);
            this.field_1126 = this.field_1223 = arg4;
            this.field_1114 = arg8;
            this.field_1103 = arg13;
            this.shape = arg5;
            this.angle = arg6;
            this.field_1215 = arg7;
            if (arg14 !== undefined) {
                this.lightSources = new (PointLightList as (new (arg0: typeof arg14) => PointLightList) & typeof PointLightList)(arg14);
            }
            this.coord = new CoordGrid(arg3, arg9, arg10);
            this.field_1218 = arg11;
            this.field_1217 = arg12;
            if (arg15 !== undefined) {
                this.field_1219 = arg15;
            }
            if (arg5 === LocShape.WALLDECOR_DIAGONAL_BOTH && arg16 !== undefined) {
                this.field_1220 = arg16;
            }
            this.renderModel = arg17;
            this.renderModel!.uploadState();
            this.renderModel!.incRefCount();
            if (this.config !== null && (this.config as { getClickbox: () => unknown }).getClickbox() !== null) {
                this.setAABB(AABB((this.config as { getClickbox: () => Float32Array<ArrayBufferLike> }).getClickbox()));
            } else {
                this.setAABB(AABB(this.renderModel!.getAABB() as Float32Array<ArrayBufferLike>));
            }
            this.field_1132 = Date.now();
            this.field_525[3] = -1;
            this.field_1221 = field_3683;
        } else if (arg0 !== undefined && arg1 !== undefined && arg2 !== undefined && arg3 !== undefined && arg5 !== undefined && arg6 !== undefined && arg7 !== undefined && arg8 !== undefined && arg4 !== undefined && arg9 !== undefined && arg10 !== undefined && arg11 !== undefined && arg12 !== undefined) {
            BrowserRuntime.method_15(this, Entity, arg0, arg1, arg2, EntityType.LOCATION, arg3);
            this.field_1126 = this.field_1223 = arg4;
            this.field_1114 = arg8;
            this.field_1103 = arg13;
            this.shape = arg5;
            this.angle = arg6;
            this.field_1215 = arg7;
            if (arg14 !== undefined) {
                this.lightSources = new (PointLightList as (new (arg0: typeof arg14) => PointLightList) & typeof PointLightList)(arg14);
            }
            this.coord = new CoordGrid(arg3, arg9, arg10);
            this.field_1218 = arg11;
            this.field_1217 = arg12;
            if (arg18 !== undefined) {
                this.field_1224 = arg18;
            }
            if (arg19 !== undefined) {
                this.customisation = arg19;
            }
            if (arg15 !== undefined) {
                this.field_1219 = arg15;
            }
            if (arg5 === LocShape.WALLDECOR_DIAGONAL_BOTH && arg16 !== undefined) {
                this.field_1220 = arg16;
            }
            this.field_1221 = field_3684;
        } else {
            throw new Error('1051 ');
        }
    }

    // 858 obf: bootstrap.ct._bfv
    getID(): number {
        return this.field_1126;
    }

    // 858 obf: bootstrap.ct._duc
    getConfig(): unknown {
        return this.config;
    }

    // 858 obf: bootstrap.ct._dud
    method_1129(): unknown {
        return this.field_1213;
    }

    // 858 obf: bootstrap.ct._fsj
    getAngle(): number {
        return this.angle;
    }

    // 858 obf: bootstrap.ct.getName
    getName(): unknown {
        return this.config!.getName();
    }

    // 858 obf: bootstrap.ct._fsl
    getShape(): number {
        return this.shape;
    }

    // 858 obf: bootstrap.ct._due
    getCoord(): CoordGrid {
        return this.coord;
    }

    // 858 obf: bootstrap.ct._duj
    isDynamic(): boolean {
        return true;
    }

    // 858 obf: bootstrap.ct._cal
    isHidden(): boolean {
        return this.hidden;
    }

    // 858 obf: bootstrap.ct._dul
    method_1132(): boolean {
        return this.field_1116;
    }

    // 858 obf: bootstrap.ct._fsm
    method_1259(arg0: number): void {
        this.field_1230 = arg0;
    }

    // 858 obf: bootstrap.ct._fsn
    method_1260(): number {
        return this.field_1230;
    }

    // 858 obf: bootstrap.ct._fsp
    method_1261(): boolean {
        if (this.renderModel === null || this.field_1224 !== undefined) {
            return true;
        }
        return false;
    }

    // 858 obf: bootstrap.ct.hide
    hide(): void {
        this.hidden = true;
        if (this.field_1232 !== field_3683) {
            this.method_1133(field_3685);
        }
    }

    // 858 obf: bootstrap.ct._dug
    unhide(): void {
        this.hidden = false;
        if (this.field_1232 !== field_3683) {
            this.method_1133(field_3684);
        }
    }

    // 858 obf: bootstrap.ct._duh
    method_1130(): void {
        this.field_1116 = true;
        if (this.field_1232 !== field_3683) {
            this.method_1133(field_3685);
        }
    }

    // 858 obf: bootstrap.ct._dui
    method_1131(): void {
        this.field_1116 = false;
        if (this.field_1232 !== field_3683) {
            this.method_1133(field_3684);
        }
    }

    // 858 obf: bootstrap.ct._fsr
    method_1262(): void {
        this.field_1227 = undefined;
        this.field_1228!.renderModel.decRefCount();
        this.field_1228 = undefined;
    }

    // 858 obf: bootstrap.ct._fsu
    setAnimation(arg0: unknown, arg1: number): void {
        this.animationSeq = arg0;
        this.animationDelay = arg1;
        this.method_1100(1);
    }

    // 858 obf: bootstrap.ct._fsv
    method_1263(): boolean {
        if (this.config!.method_610() !== -1 && (!this.config!.field_1214 || (this.world as ({ method_1125: () => { isLinkBelow: (arg0: number, arg1: number) => boolean }; getHeightMap: () => { method_1126: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number; }; } | null) & { getOptions: () => { animDetail: { getValue: () => number } } }).getOptions().animDetail.getValue() === AnimationDetailOption.HIGH)) {
            return true;
        }
        if (this.animationSeq !== undefined) {
            return true;
        }
        if (this.renderModel!.method_536() !== undefined) {
            return true;
        }
        if (this.field_1231 !== undefined && this.field_1231.method_993()) {
            return true;
        }
        return false;
    }

    // 858 obf: bootstrap.ct._hw
    build(
        arg0: typeof RT7Core | undefined,
        arg1: unknown,
        arg2: typeof ConfigProvider,
        arg3: {
            // 858 obf: bootstrap._hav
            method_636: (arg0: BuildSingleLocationMain | undefined) => boolean;
        },
        arg4: unknown,
        arg5: unknown
    ): undefined;
    build(
        this: Location,
        arg0: typeof RT7Core | undefined,
        arg1: unknown,
        arg2: typeof ConfigProvider,
        arg3: {
            // 858 obf: bootstrap._hav
            method_636: (arg0: BuildSingleLocationMain | undefined) => boolean;
        },
        arg4: unknown,
        arg5: unknown
    ): undefined {
        if (this.field_1213 === null) {
            this.field_1213 = arg2.getConfigType(Js5ConfigGroup_.LOCTYPE.groupId, this.field_1126) as {
                method_1264: () => unknown;
                method_1265: () => unknown;
                getActive: () => unknown;
                getLocWidth: (arg0: number) => number;
                getLocLength: (arg0: number) => number;
                method_1266: (
                    arg0: unknown,
                    arg1: unknown,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: number,
                    arg6: boolean
                ) => number;
                method_1134: (arg0: number, arg1: boolean) => unknown;
            } | null;
            if (this.field_1213 === null) {
                return;
            }
            if (this.field_1213.method_1264()) {
                this.config = this.field_1213.method_1265() as typeof this.config;
                if (this.config === null) {
                    this.field_1213 = null;
                    return;
                }
            } else {
                (this.config as
                    | typeof this.config
                    | {
                          method_1264: () => unknown;
                          method_1265: () => unknown;
                          getActive: () => unknown;
                          getLocWidth: (arg0: number) => number;
                          getLocLength: (arg0: number) => number;
                          method_1266: (
                              arg0: unknown,
                              arg1: unknown,
                              arg2: number,
                              arg3: number,
                              arg4: number,
                              arg5: number,
                              arg6: boolean
                          ) => number;
                          method_1134: (arg0: number, arg1: boolean) => unknown;
                      }) = this.field_1213;
            }
            if (this.field_1213.getActive() || this.field_1213.method_1264()) {
                this.method_1103(new Capsule({ empty: true }));
            }
            if (!this.field_1213.getActive()) {
                this.method_1101(true);
            }
        }
        if (this.config === undefined) {
            this.method_1097(this.getLOD());
            return;
        }
        const var1 = this.coord.x * MapConstants.FINE_PER_TILE;
        const var2 = this.coord.z * MapConstants.FINE_PER_TILE;
        const var3 = this.field_1213.getLocWidth(this.angle) * MapConstants.FINE_PER_TILE;
        const var4 = this.field_1213.getLocLength(this.angle) * MapConstants.FINE_PER_TILE;
        if (this.centreHeight === -1) {
            this.centreHeight = this.field_1213.method_1266(
                this.field_1213,
                (this.getWorld() as { getHeightMap: () => unknown }).getHeightMap(),
                this.method_1115(var1, var2),
                this.coord.x,
                this.coord.z,
                this.angle,
                !this.field_1114
            );
            if (this.centreHeight !== -1) {
                const var5 = this.getNode();
                const var6 = this.config!.getOffset();
                (
                    LocShape.method_1258 as ((
                        arg0: number,
                        arg1: number,
                        arg2: number,
                        arg3: boolean,
                        arg4: typeof field_3682
                    ) => ReturnType<typeof LocShape.method_1258>) &
                        typeof LocShape.method_1258
                )(this.shape, this.angle, this.field_1219, this.field_1220, field_3682);
                const var7 =
                    this.field_1218 * MapConstants.FINE_PER_TILE +
                    var3 / 2 +
                    (var6 === null ? 0 : var6[0]) +
                    (field_3682 as typeof field_3682 & { field_1211: number }).field_1211;
                const var8 =
                    this.field_1217 * MapConstants.FINE_PER_TILE +
                    var4 / 2 +
                    (var6 === null ? 0 : var6[2]) +
                    (field_3682 as typeof field_3682 & { field_1212: number }).field_1212;
                (var5 as { setRotationAngle: (arg0: unknown) => void }).setRotationAngle(
                    (field_3682 as typeof field_3682 & { field_1210: unknown }).field_1210
                );
                (var5 as { setPositionXYZ: (arg0: number, arg1: number, arg2: number) => void }).setPositionXYZ(
                    var7,
                    this.centreHeight + (var6 === null ? 0 : var6[1]),
                    var8
                );
            }
        }
        if (this.centreHeight === -1) {
            return;
        }
        if (this.field_1103 === undefined) {
            this.field_1103 = this.config!.method_1267(
                (this.getWorld() as { method_1125: () => unknown }).method_1125(),
                this.getLevel(),
                this.coord.x,
                this.coord.z,
                this.angle
            );
        }
        if (this.lightSources === undefined) {
            const var9 = this.getWorld();
            field_3686.level = this.level;
            const var10 = var1 + var3 / 2;
            const var11 = var2 + var4 / 2;
            field_3686.field_851[0] = var10;
            field_3686.field_851[1] = this.centreHeight;
            field_3686.field_851[2] = var11;
            const var12 = new Array<unknown>(PointLightConstants.MAX_MODEL_POINTLIGHTS);
            const var13 = (this.getWorld() as { method_1273: (arg0: CoordFine, arg1: unknown[], arg2: boolean) => number }).method_1273(
                field_3686,
                var12,
                false
            );
            if (var13 === -1) {
                return;
            }
            var12.length = var13;
            this.lightSources = new PointLightList(var12);
        }
        if (this.renderModel === null || this.field_1229) {
            if (this.config!.getModels$0() !== null) {
                if (this.field_1227 === undefined) {
                    this.field_1228 = (
                        this.config!.method_1268 as (
                            arg0: typeof arg4,
                            arg1: number,
                            arg2: number,
                            arg3: number,
                            arg4_2: boolean,
                            arg5: unknown,
                            arg6: boolean
                        ) => { renderModel: { decRefCount: () => void; incRefCount: () => void }; sourceModel: unknown } | undefined
                    )(arg4, AssetPriority.field_1183, this.shape, this.angle, this.field_1215, this.customisation, true) as
                        { renderModel: { decRefCount: () => void; incRefCount: () => void }; sourceModel: unknown } | undefined;
                    if (this.field_1228 === null) {
                        return;
                    }
                    if (this.field_1228 !== undefined) {
                        this.field_1228.renderModel.incRefCount();
                        this.sourceModel = this.field_1228.sourceModel;
                        const var14 = this.config!.getHillChangeMode();
                        if (var14 === HillChange.FLOOR_SKEW || var14 === HillChange.TREE_SKEW || var14 === HillChange.ROTATE$1) {
                            this.field_1216 = this.config!.method_1269(
                                this.field_1213,
                                this.centreHeight,
                                (this.getWorld() as { getHeightMap: () => unknown }).getHeightMap(),
                                this.method_1115(var1, var2),
                                this.coord.x,
                                this.coord.z,
                                this.angle,
                                !this.field_1114
                            );
                        } else {
                            this.field_1216 = false;
                        }
                        let var15: unknown = null;
                        if (this.field_1216 === false && var14 !== HillChange.field_396) {
                            var15 = this.config!.method_1270(
                                this.field_1213,
                                (this.getWorld() as { getHeightMap: () => unknown }).getHeightMap(),
                                this.method_1115(var1, var2),
                                this.coord.x,
                                this.coord.z,
                                this.angle,
                                !this.field_1114
                            );
                            if (var15 === undefined) {
                                var15 = null;
                            }
                        }
                        this.field_1227 = new (
                            BuildSingleLocationMain as (new (
                                arg0: number,
                                arg1: unknown,
                                arg2: unknown,
                                arg3: { decRefCount: () => void; incRefCount: () => void },
                                arg4: number,
                                arg5: number,
                                arg6: typeof var15
                            ) => BuildSingleLocationMain) &
                                typeof BuildSingleLocationMain
                        )(
                            AssetPriority.field_1183,
                            this.config,
                            this.field_1213,
                            this.field_1228.renderModel,
                            this.angle,
                            this.centreHeight,
                            var15
                        );
                        if (!arg3.method_636(this.field_1227)) {
                            this.method_1262();
                            return;
                        }
                    } else {
                        this.renderModel = undefined;
                    }
                }
                if (this.field_1227 !== undefined) {
                    const var16 = this.field_1227.getStatus();
                    if (!(var16 as { completed: unknown }).completed) {
                        return;
                    } else if (!(var16 as { successful: unknown }).successful) {
                        this.method_1262();
                        return;
                    }

                    const var17 = this.field_1227.method_614();
                    if ((var17 as { hillTransform: unknown }).hillTransform !== undefined) {
                        this.field_1225 = new (Float32Array as (new (arg0: unknown) => Float32Array<ArrayBuffer>) & typeof Float32Array)(
                            (var17 as { hillTransform: unknown }).hillTransform
                        );
                    }
                    if (this.field_1229 && this.renderModel !== null) {
                        this.destroy();
                    }
                    this.field_1229 = false;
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
                    this.renderModel.incRefCount();
                    this.renderModel.uploadState();
                    if (this.config!.getClickbox() !== null) {
                        this.setAABB(AABB(this.config!.getClickbox() as Float32Array<ArrayBufferLike>));
                    } else {
                        this.setAABB(AABB(this.renderModel.getAABB() as Float32Array<ArrayBufferLike>));
                    }
                    this.method_1262();
                }
            } else {
                this.renderModel = undefined;
            }
        }
        let var18 = true;
        if (this.renderModel !== undefined) {
            if (this.patchData === undefined && (this.getNode() as { hasParent: () => unknown }).hasParent()) {
                this.patchData = (
                    this.getParent() as {
                        method_1274: (
                            arg0: unknown
                        ) =>
                            | { waterColour: unknown; patchOrigin: number[]; colourEndDistance: number; colourStartDistance: number }
                            | undefined;
                    }
                ).method_1274((this.getNode() as { getWorldTranslation: () => unknown }).getWorldTranslation());
            }
            if (this.method_1263()) {
                if (this.field_1231 === undefined) {
                    if (this.sourceModel === null) {
                        const var19 = (
                            this.config!.method_1268 as (
                                arg0: typeof arg4,
                                arg1: number,
                                arg2: number,
                                arg3: number,
                                arg4_2: boolean,
                                arg5: unknown,
                                arg6: boolean
                            ) => unknown
                        )(arg4, AssetPriority.field_212, this.shape, this.angle, this.field_1215, this.customisation, true);
                        if (var19 !== null) {
                            this.sourceModel = (var19 as typeof var19 & { sourceModel: unknown }).sourceModel;
                        } else {
                            var18 = false;
                        }
                    }
                    if (this.sourceModel !== null) {
                        this.field_1231 = new AnimatedModel(
                            arg2,
                            arg3,
                            false,
                            AnimationConstants.field_276,
                            this.method_1209,
                            this,
                            this.config!.randomanimframe as boolean | undefined
                        );
                        if (!this.config!.field_1214 || (this.world as ({ method_1125: () => { isLinkBelow: (arg0: number, arg1: number) => boolean }; getHeightMap: () => { method_1126: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number; }; } | null) & { getOptions: () => { animDetail: { getValue: () => number } } }).getOptions().animDetail.getValue() === AnimationDetailOption.HIGH) {
                            this.field_1231.method_1243(this.config!.method_610());
                        }
                    }
                }
                if (this.field_1231 !== undefined) {
                    if (this.animationSeq !== undefined) {
                        (
                            this.field_1231.setAnimation as ((arg0: {} | null, arg1: number) => boolean) &
                                typeof this.field_1231.setAnimation
                        )(this.animationSeq, this.animationDelay);
                        this.animationSeq = undefined;
                    }
                    (
                        this.field_1231.build as ((
                            arg0_2: typeof arg5,
                            arg1: typeof arg0,
                            arg2: ModelRT7 | null,
                            arg3: unknown,
                            arg4: number
                        ) => boolean) &
                            typeof this.field_1231.build
                    )(arg5, arg0, this.renderModel, this.sourceModel, 0);
                    var18 = !this.field_1231.method_1236() && !this.field_1231.method_1232();
                }
            } else {
                this.field_1231 = undefined;
            }
        }
        if (this.field_1224 !== undefined) {
            (this.getParent() as { applyRemoveLocation: (arg0: {} | null, arg1: Location) => void }).applyRemoveLocation(
                this.field_1224,
                this
            );
            this.field_1224 = undefined;
        }
        if (this.hidden === true || this.method_1133(this.field_1221)) {
            this.field_1232 = this.field_1221;
            this.field_1221 = field_3683;
        } else {
            var18 = false;
        }
        if (var18) {
            this.method_1097(this.getLOD());
        }
    }

    // 858 obf: bootstrap.ct._iv
    destroy(): void {
        this.method_1133(field_3685);
        if (this.renderModel !== null && this.renderModel !== undefined) {
            this.renderModel.decRefCount();
            this.renderModel = null;
        }
        this.sourceModel = null;
        if (this.field_1231 !== undefined) {
            this.field_1231.destroy();
            this.field_1231 = undefined;
        }
        this.field_527 = undefined;
        this.method_1123();
    }

    // 858 obf: bootstrap.ct._ij
    gatherDrawCommands(arg0: DrawableQueueManager, arg1: unknown, arg2: unknown, arg3: unknown, arg4?: number): void {
        const var1 = EffectManager.getEffectState();
        const var2 = var1!.method_185(EffectId.SUNLIGHT_SHADOWS);
        const var3 = var1!.getEffect(EffectId.POINTLIGHT);
        if (this.field_1133) {
            (var3 as { method_371: (arg0: PointLightList | undefined) => void }).method_371(this.lightSources);
        }
        if (this.patchData !== undefined) {
            var1!.enableEffect(EffectId.field_347);
            const var4 = var1!.getEffect(EffectId.field_347);
            (var4 as { method_385: (arg0: unknown) => void }).method_385(this.patchData.waterColour);
            var4.method_386(
                this.patchData.patchOrigin[1] - this.patchData.colourEndDistance,
                this.patchData.patchOrigin[1] - this.patchData.colourStartDistance
            );
        }
        const var5 = this.config!.isShadowed(this.shape);
        arg0.setDrawGathering(RenderPassType.field_209, var5);
        arg0.setDrawGathering(RenderPassType.field_249, var5);
        const var6 = (this.getWorld() as { method_1153: () => number }).method_1153();
        const var7 = (!this.config!.getActive() && this.getLevel() >= var6) || this.getLevel() > var6;
        (
            this.renderModel!.gatherDrawCommands as ((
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
                typeof ModelRT7.prototype.gatherDrawCommands
        )(arg0, arg3, arg1, this.field_1226 ?? arg2, this.field_524, this.field_527, false, arg4, this.field_525, var7);
        if (this.patchData !== undefined) {
            var1!.disableEffect(EffectId.field_347);
        }
        if (this.field_1231 !== undefined && !var2 && !var1!.method_185(EffectId.field_209) && (arg4 === undefined || arg4 === AlphaMode.BLENDED)) {
            (this.field_1231.method_1253 as ((arg0_2: typeof arg0, arg1_2: typeof arg1) => void) & typeof this.field_1231.method_1253)(
                arg0,
                arg1
            );
        }
        arg0.decreaseDrawCount(RenderPassType.field_249);
        arg0.decreaseDrawCount(RenderPassType.field_209);
        if (this.field_1133) {
            var3.method_372();
        }
    }

    // 858 obf: bootstrap.ct._car
    method_1150(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): undefined {
        if (this.renderModel === undefined) {
            return;
        }
        if (this.field_1114 || this.hidden) {
            return;
        }
        if (this.config === undefined) {
            return;
        }
        if (this.renderModel === null || this.config === null) {
            return;
        }
        if (this.config.method_1271()) {
            return;
        }
        const var1 = false;
        const var2 = true;
        const var3 = false;
        (
            this.renderModel.method_486 as ((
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
                typeof this.renderModel.method_486
        )(0, arg0, this.field_1226 ?? arg1, this.field_524, this.field_527, var2, arg3, undefined, var3);
    }

    // 858 obf: bootstrap.ct._il
    mainDraw(arg0: unknown, arg1: unknown, arg2: unknown, arg3?: number): void {
        const var1 = EffectManager.getEffectState();
        const var2 = var1!.method_185(EffectId.SUNLIGHT_SHADOWS);
        const var3 = var1!.getEffect(EffectId.POINTLIGHT);
        if (this.field_1133) {
            (var3 as { method_371: (arg0: PointLightList | undefined) => void }).method_371(this.lightSources);
        }
        if (this.patchData !== undefined) {
            var1!.enableEffect(EffectId.field_347);
            const var4 = var1!.getEffect(EffectId.field_347);
            (var4 as { method_385: (arg0: unknown) => void }).method_385(this.patchData.waterColour);
            var4.method_386(
                this.patchData.patchOrigin[1] - this.patchData.colourEndDistance,
                this.patchData.patchOrigin[1] - this.patchData.colourStartDistance
            );
        }
        const var5 = (this.getWorld() as { method_1153: () => number }).method_1153();
        const var6 = (!this.config!.getActive() && this.getLevel() >= var5) || this.getLevel() > var5;
        (
            this.renderModel!.method_486 as ((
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
                typeof ModelRT7.prototype.method_486
        )(arg2, arg0, this.field_1226 ?? arg1, this.field_524, this.field_527, false, arg3, this.field_525, var6);
        if (this.patchData !== undefined) {
            var1!.disableEffect(EffectId.field_347);
        }
        if (this.field_1231 !== undefined && !var2 && !var1!.method_185(EffectId.field_209) && (arg3 === undefined || arg3 === AlphaMode.BLENDED)) {
            this.field_1231.method_1254(arg0);
        }
        if (this.field_1133) {
            var3.method_372();
        }
    }

    // 858 obf: bootstrap.ct._fsz
    method_1149(arg0: unknown, arg1: Float32Array, arg2: unknown, arg3: unknown, arg4: unknown): void {
        if (this.field_1225 !== undefined) {
            if (this.field_1226 === undefined) {
                this.field_1226 = mat4.create();
            }
            mat4.multiply(arg1, this.field_1225, this.field_1226);
        } else {
            this.field_1226 = undefined;
        }
        const var1 = this.field_1226 ?? arg1;
        mat4.method_142(var1, this.field_524);
        if (this.field_1231 !== undefined) {
            this.field_527 = this.field_1231.method_1249(arg4, 0);
        } else {
            this.field_527 = undefined;
        }
    }

    // 858 obf: bootstrap.ct._ir
    method_806(arg0: unknown, arg1: Float32Array, arg2: unknown, arg3: unknown, arg4: unknown): void | undefined;
    method_806(this: Location, arg0: unknown, arg1: Float32Array, arg2: unknown, arg3: unknown, arg4: unknown): void | undefined {
        if (this.method_1108(arg0)) {
            if (this.field_1213 === null || this.hidden) {
                this.method_1110(false);
                return;
            }
            const var1 = this.field_1213.method_1265();
            if (this.field_1213.method_1264()) {
                if (var1 === undefined) {
                    this.destroy();
                    this.config = var1;
                    this.field_1223 = -1;
                } else if (var1 !== null && ((this.renderModel === null && (var1 as typeof var1 & { getModels$0: () => unknown }).getModels$0() !== null) || this.field_1223 !== (var1 as typeof var1 & { method_87: () => number }).method_87())) {
                    this.field_1229 = true;
                    this.config = var1 as typeof this.config;
                    this.field_1223 = (var1 as typeof var1 & { method_87: () => number }).method_87();
                    this.method_1100(1);
                }
            }
            if (this.config === null || this.config === undefined || this.renderModel === null || this.renderModel === undefined) {
                this.method_1110(false);
                return;
            }
            if (this.field_1231 === undefined && this.renderModel.method_541() === 0) {
                this.method_1110(false);
                return;
            }
            if (this.config.method_1271()) {
                this.method_1110(false);
                return;
            }
            if (this.field_1225 !== undefined) {
                if (this.field_1226 === undefined) {
                    this.field_1226 = mat4.create();
                }
                mat4.multiply(arg1, this.field_1225, this.field_1226);
            } else {
                this.field_1226 = undefined;
            }
            const var2 = this.field_1226 ?? arg1;
            mat4.method_142(var2, this.field_524);
            if (this.field_1231 !== undefined) {
                this.field_527 = this.field_1231.method_1249(arg4, 0);
                this.field_1231.method_1252(var2);
            } else {
                this.field_527 = undefined;
            }
            const var3 = this.method_1102();
            if (var3 !== undefined && var1 !== null && (var1 as typeof var1 & { getActive: () => unknown }).getActive()) {
                const var4 = (this.getWorld() as { method_1137: () => unknown }).method_1137();
                const var5 = (
                    this.getNode() as {
                        getWorldBoundingBox: () => {
                            testVisibility: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: {} | null) => unknown;
                        };
                    }
                )
                    .getWorldBoundingBox()
                    .testVisibility(arg3, arg2, (var4 as { width: unknown }).width, (var4 as { height: unknown }).height, var3);
                (this.method_1105 as ((arg0: typeof var5) => void) & typeof this.method_1105)(var5);
                if (var5) {
                    (this.getWorld() as { method_1138: (arg0: Location) => void }).method_1138(this);
                }
            }
            if (this.field_525 !== undefined && this.field_525[3] < 0) {
                this.field_525[3] = (Date.now() - this.field_1132) / 1e3 - 1;
                if (this.field_525[3] >= 0) {
                    this.field_525 = undefined;
                }
            }
            this.method_1107();
            this.method_1110(true);
        } else if (!this.method_1109()) {
            return;
        }

        if (ReflectionManager.method_276()) {
            if (this.field_1114 || this.shape === LocShape.GROUNDDECOR) {
                this.method_1112(false);
                return;
            }
            if (!this.field_1131) {
                this.field_1131 = (this.getWorld() as { method_1151: (arg0: Location) => boolean }).method_1151(this);
            }
            if (!this.method_1113()) {
                this.method_1112(false);
                return;
            }
        }
        const var6 = EffectManager.getEffectState();
        const var7 = var6!.method_185(EffectId.SUNLIGHT_SHADOWS);
        if (var7) {
            if (!this.config!.isShadowed(this.shape)) {
                this.method_1112(false);
                return;
            }
            const var8 = var6!.getEffect(EffectId.SUNLIGHT_SHADOWS);
            if (var8.method_218() < var8.field_352) {
                this.method_1112(false);
                return;
            }
        }
        const var9 = var6!.method_185(EffectId.field_209);
        if (var9) {
            if (!this.config!.isShadowed(this.shape)) {
                this.method_1112(false);
                return;
            }
        }
        const var10 = var6!.method_185(EffectId.field_249);
        if (var10) {
            if (!this.config!.isShadowed(this.shape)) {
                this.method_1112(false);
                return;
            }
        }
        const var11 = var6!.getEffect(EffectId.POINTLIGHT);
        this.field_1133 = this.lightSources !== undefined && var11.isEnabled() && !var7;
        if (this.field_1133) {
            const var12 = this.lightSources!.getRecents();
            for (let var13 = 0; var13 < var12.length; var13++) {
                (var12[var13] as { update: (arg0: unknown, arg1: boolean) => void }).update(arg4, false);
            }
        }
        this.method_1112(true);
    }

    // 858 obf: bootstrap.ct._dum
    method_1133(arg0: number | undefined): boolean {
        if (arg0 === field_3683) {
            return true;
        }
        if (this.config === null || this.renderModel === null) {
            return false;
        }
        if (!this.config!.method_1134(this.shape, this.field_1114) || !this.field_1213!.method_1134(this.shape, this.field_1114)) {
            return true;
        }
        let var1: ((arg0: number, arg1: number, arg2: number, arg3: unknown, arg4: unknown, arg5: number) => unknown) | undefined =
            undefined;
        if (arg0 === field_3684) {
            var1 = (
                this.getWorld() as {
                    getHeightMap: () => {
                        method_1135:
                            ((arg0: number, arg1: number, arg2: number, arg3: unknown, arg4: unknown, arg5: number) => unknown) | undefined;
                    };
                }
            ).getHeightMap().method_1135;
        } else if (arg0 === field_3685) {
            var1 = (
                this.getWorld() as {
                    getHeightMap: () => {
                        method_1136:
                            ((arg0: number, arg1: number, arg2: number, arg3: unknown, arg4: unknown, arg5: number) => unknown) | undefined;
                    };
                }
            ).getHeightMap().method_1136;
        }

        const var2 = this.config!.method_1272(this.shape);
        var1!(
            this.method_1115(),
            this.coord.x,
            this.coord.z,
            this.config!.getLocWidth(this.angle),
            this.config!.getLocLength(this.angle),
            var2 === 0 && this.renderModel !== undefined
                ? (this.renderModel.getAABB() as { getMaxPoint: () => number[] }).getMaxPoint()[1]
                : var2
        );
        return true;
    }

    // 858 obf: bootstrap.ct._it
    method_1107(): void | undefined {
        if (this.field_525 !== undefined && this.field_525[3] < 0) {
            this.method_1106(DrawableSortFlags.field_1117);
            return;
        }
        let var1 = 0;
        if (this.field_1231 !== undefined) {
            if (this.field_1231.isModifiesAlpha()) {
                this.method_1106(DrawableSortFlags.field_1117);
                return;
            }
            if (this.field_1231.method_1238() !== null) {
                var1 |= DrawableSortFlags.FLAG_ALPHA_LAST;
            }
        }
        if (this.renderModel !== null && this.renderModel !== undefined) {
            if (this.renderModel.method_546()) {
                var1 |= DrawableSortFlags.FLAG_ALPHA_LAST;
            }
            if (this.renderModel.method_547()) {
                var1 |= DrawableSortFlags.FLAG_OPAQUE;
            }
        }
        if (var1 !== 0) {
            this.method_1106(var1);
        }
    }

    // 858 obf: bootstrap.ct._jf
    method_1122(): undefined;
    method_1122(this: Location): undefined {
        if (this.locationSound && this.locationSound.config !== this.config) {
            this.method_1123();
            this.locationSound = undefined;
        }
        this.method_1124();
        if (!this.config) {
            return;
        }
        this.locationSound ??= (
            SoundSystem.locationSound as ((arg0: unknown, arg1: number) => ReturnType<typeof SoundSystem.locationSound>) &
                typeof SoundSystem.locationSound
        )(this.config, this.getLevel()) as
            { config: unknown; position: unknown; update: (arg0: Location, arg1: number, arg2: unknown) => void } | undefined;
        if (this.locationSound) {
            this.locationSound.position = this.getWorldPosition();
            this.locationSound.update(this, 0, performance.now());
        }
    }

    // 858 obf: bootstrap.ct._ig
    method_1209(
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
    method_1209(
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
        if (this.config === null || this.config === undefined) {
            return;
        }
        const var1 = (
            SoundSystem.createSound as ((
                arg0: number,
                arg1: number,
                arg2: number,
                arg3: number,
                arg4: number,
                arg5: Location,
                arg6: number,
                arg7: { field_1088: number; maxDistance: unknown },
                arg8: number[],
                arg9: number,
                arg10: number
            ) => { method_921: () => number } | undefined) &
                typeof SoundSystem.createSound
        )(
            SoundType.field_965,
            arg0,
            arg1,
            arg3 != -1 ? (arg2 * arg3) / 100 : arg2,
            SubBussType.LOCATION_ANIMATION_SUB,
            this,
            SoundShape.field_1036,
            {
                field_1088: 0,
                maxDistance: arg4
            },
            (this.getNode() as { getWorldTranslation: () => number[] }).getWorldTranslation(),
            this.getLevel(),
            arg8
        );
        if (var1 !== undefined) {
            (var1 as typeof var1 & { start: () => void }).start();
            (this.method_1092 as ((arg0: unknown) => void) & typeof this.method_1092)(var1);
        }
    }
    static {
        Object.setPrototypeOf(this.prototype, Entity.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_9', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
