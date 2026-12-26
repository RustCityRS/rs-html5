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
import { LODLevel } from '../../lod/LODLevel';
import { Entity } from '../Entity';
import { EntityType } from '../EntityType';
import { LinkMapConstants } from '../LinkMapConstants';
import { CombinedLocationSection } from './CombinedLocationSection';

// 858 obf: bootstrap.bhv.g
const field_3634 = vec3.create();
// 858 obf: bootstrap.bhv.a
const field_3635 = AABB(new Float32Array(3), new Float32Array(3));
// 858 obf: bootstrap.bhv.e
const field_3636 = quat4.create();
// 858 obf: bootstrap.bhv.d
const field_3637 = [0, 1, 0];
// 858 obf: bootstrap.bhv.c
const field_3638 = mat4.create();
// 858 obf: bootstrap.bhv.b
const field_3639 = 1;
// 858 obf: bootstrap.bhv.i
const field_3640 = 2;
// 858 obf: bootstrap.bhv.j
const field_3641 = 4;
// 858 obf: bootstrap.bhv
export class CombinedLocation {
    // 858 obf: bootstrap.bhv._jtr
    field_1119: unknown;
    // 858 obf: bootstrap.bhv._jtp
    field_1120: unknown;
    // 858 obf: bootstrap.bhv._hfw
    field_1121: unknown;
    // 858 obf: bootstrap.bhv._dtw
    field_1114: unknown;
    // 858 obf: bootstrap.bhv._brk
    field_524: Float32Array;
    // 858 obf: bootstrap.bhv._can
    patchData: unknown;
    // 858 obf: bootstrap.bhv._jtf
    field_1122:
        | {
              field_1123: unknown;
              field_1103: unknown;
              field_1124: unknown;
              field_557: number;
              active: unknown;
              aabb: { translate: (arg0: unknown) => void; transform: (arg0: Float32Array) => void };
              field_1125: Float32Array | Float64Array | number[];
              angle: number;
              level: unknown;
              tileX$0: unknown;
              tileZ$0: unknown;
              config: unknown;
              shape: unknown;
              field_1114: unknown;
              field_1115: unknown;
              entity: CombinedLocationSection;
              field_1126: number;
          }[]
        | undefined;
    // 858 obf: bootstrap.bhv._jtg
    field_1127!: number[];
    // 858 obf: bootstrap.bhv._jti
    field_1128: boolean;
    // 858 obf: bootstrap.bhv._jtj
    field_1129: boolean;
    // 858 obf: bootstrap.bhv._jtl
    field_1130: boolean;
    // 858 obf: bootstrap.bhv._frl
    field_1131: boolean;
    // 858 obf: bootstrap.bhv._nk
    renderModel: {
        uploadState: () => void;
        incRefCount: () => void;
        getAABB: () => Float32Array;
        method_536: () => unknown;
        decRefCount: () => void;
        gatherDrawCommands: (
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
        method_558: (arg0: ParticleSystem | undefined, arg1: unknown, arg2: number | undefined, arg3: undefined) => void;
        method_486: (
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
    // 858 obf: bootstrap.bhv._cao
    field_1132: number;
    // 858 obf: bootstrap.bhv._brl
    field_525: Float32Array | undefined;
    // 858 obf: bootstrap.bhv._jtm
    field_840: ParticleSystem | undefined;
    // 858 obf: bootstrap.bhv._frw
    lightSources: PointLightList | undefined;
    // 858 obf: bootstrap.bhv._fry
    field_1133: boolean;
    // 858 obf: bootstrap.bhv._jtn
    field_1134: unknown;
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
    // 858 obf: bootstrap.td._jf
    method_1122!: typeof Entity.prototype.method_1122;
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
    // 858 obf: bootstrap.td._fsd
    field_1103: unknown;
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

    // 858 obf: bootstrap.bhv.<init>
    constructor(
        arg0: unknown,
        arg1: {
            // 858 obf: bootstrap._gxh
            addChild: (arg0: GraphNode) => void;
        },
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: unknown,
        arg6: unknown,
        arg7: unknown,
        arg8: unknown,
        arg9: unknown,
        arg10: unknown,
        arg11: unknown,
        arg12: unknown,
        arg13: unknown
    );
    // 858 obf: bootstrap.bhv.<init>
    constructor(
        arg0: unknown,
        arg1: {
            // 858 obf: bootstrap._gxh
            addChild: (arg0: GraphNode) => void;
        },
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: unknown,
        arg6: unknown,
        arg7: unknown,
        arg8: typeof CombinedLocation.prototype.renderModel,
        arg9: unknown,
        arg10: unknown,
        arg11: unknown,
        arg12: unknown,
        arg13: typeof CombinedLocation.prototype.field_1122
    ) {
        this.field_524 = mat3_.create();
        this.patchData = undefined;
        this.field_1122 = undefined;
        (this.field_1127 as number[] | Record<number, number>) = {};
        this.field_1128 = false;
        this.field_1129 = false;
        this.field_1130 = false;
        this.field_1131 = false;
        this.renderModel = null;
        this.field_1132 = 0;
        this.field_525 = new Float32Array(4);
        this.field_840 = undefined;
        this.lightSources = undefined;
        this.field_1133 = false;
        this.field_1134 = undefined;
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined || arg4 === undefined || arg5 === undefined || arg6 === undefined || arg7 === undefined || arg8 === undefined || arg9 === undefined) {
            throw new Error('1188 ');
        }

        BrowserRuntime.method_15(this, Entity, arg1, arg2, arg3, EntityType.COMBINEDLOCATION, -1);
        this.field_1120 = arg4;
        this.field_1119 = arg5;
        this.field_1121 = arg6;
        this.field_1114 = arg7;
        if (arg11 !== undefined) {
            this.lightSources = new (PointLightList as (new (arg0: typeof arg11) => PointLightList) & typeof PointLightList)(arg11);
        }
        this.renderModel = arg8;
        this.renderModel!.uploadState();
        this.renderModel!.incRefCount();
        this.patchData = arg12;
        this.field_1122 = arg13;
        for (let var1 = 0; var1 < this.field_1122!.length; var1++) {
            const var2 = this.field_1122![var1];
            this.field_1127[var2.field_557] = 0;
            if (!var2.active) {
                var2.aabb.translate((this.getNode() as { getWorldTranslation: () => unknown }).getWorldTranslation());
                continue;
            }
            vec3.set(var2.field_1125, field_3634);
            vec3.negate(field_3634);
            var2.aabb.translate(field_3634);
            quat4.fromAngleAxis(field_3637, (-var2.angle * Math.PI) / 2, field_3636);
            quat4.toMat4(field_3636, field_3638);
            var2.aabb.transform(field_3638);
            const var3 = new GraphNode();
            arg1.addChild(var3);
            const var4 = new (
                CombinedLocationSection as (new (
                    arg0: typeof var3,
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
                var3,
                this,
                arg3,
                var2.level as number,
                var2.tileX$0,
                var2.tileZ$0,
                var2.config,
                var2.shape,
                var2.angle,
                var2.field_1114,
                var2.field_1115,
                var2.aabb
            );
            var2.entity = var4;
            var3.setRotationAngle((var2.angle * Math.PI) / 2);
            var3.method_1139(var2.field_1125);
            var3.setEntity(var4);
        }
        this.setAABB(AABB(this.renderModel!.getAABB()));
        this.method_1101(true);
        if (this.renderModel!.method_536() !== undefined) {
            if (this.field_840 === undefined) {
                this.field_840 = new ParticleSystem({ field_33: arg0 });
            }
        } else if (this.field_840 !== undefined) {
            (this.field_840 as { destroy: () => void }).destroy();
            this.field_840 = undefined;
        }

        this.field_1132 = Date.now();
        this.field_525[3] = -1;
    }

    // 858 obf: bootstrap.bhv._iv
    destroy(): void {
        this.renderModel!.decRefCount();
        this.renderModel = null;
        this.method_1123();
        if (this.field_840 !== undefined) {
            this.field_840.destroy();
            this.field_840 = undefined;
        }
    }

    // 858 obf: bootstrap.bhv._jty
    method_1141(
        arg0: {
            // 858 obf: bootstrap._nry
            field_557: number;
            // 858 obf: bootstrap._ezz
            entity?: CombinedLocationSection;
        },
        arg1: number
    ): void {
        if ((this.field_1127[arg0.field_557] & arg1) === 0) {
            this.field_1127[arg0.field_557] |= arg1;
            if (arg0.entity !== undefined) {
                if ((arg1 & field_3641) !== 0) {
                    arg0.entity.method_1130();
                } else if ((arg1 & ~field_3641) !== 0) {
                    arg0.entity.hide();
                }
            }
        }
    }

    // 858 obf: bootstrap.bhv._jua
    method_1142(
        arg0: {
            // 858 obf: bootstrap._nry
            field_557: number;
            // 858 obf: bootstrap._ezz
            entity?: CombinedLocationSection;
        },
        arg1: number
    ): void {
        if ((this.field_1127[arg0.field_557] & arg1) !== 0) {
            this.field_1127[arg0.field_557] &= ~arg1;
            if (arg0.entity !== undefined) {
                if ((arg1 & field_3641) !== 0) {
                    arg0.entity.method_1131();
                } else if ((arg1 & ~field_3641) !== 0) {
                    arg0.entity.unhide();
                }
            }
        }
    }

    // 858 obf: bootstrap.bhv._juc
    method_1143(arg0: number, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown): boolean {
        for (let var1 = 0; var1 < this.field_1122!.length; var1++) {
            const var2 = this.field_1122![var1];
            if (!var2.active) {
                continue;
            }
            if (!var2.entity.isHidden() && (arg0 === -1 || var2.field_1126 === arg0) && var2.level === arg1 && var2.tileX$0 === arg2 && var2.tileZ$0 === arg3 && var2.shape === arg4) {
                this.method_1141(var2, field_3639);
                this.field_1128 = true;
                return true;
            }
        }
        return false;
    }

    // 858 obf: bootstrap.bhv._jue
    method_1144(arg0: number, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown): CombinedLocationSection | undefined {
        this.field_1128 = false;
        let var1: CombinedLocationSection | undefined = undefined;
        for (let var2 = 0; var2 < this.field_1122!.length; var2++) {
            const var3 = this.field_1122![var2];
            if (!var3.active) {
                continue;
            }
            if (var3.entity.isHidden() && (arg0 === -1 || var3.field_1126 === arg0) && var3.level === arg1 && var3.tileX$0 === arg2 && var3.tileZ$0 === arg3 && var3.shape === arg4) {
                if ((this.field_1127[var3.field_557] & field_3639) === field_3639) {
                    this.method_1142(var3, field_3639);
                    var1 = var3.entity;
                }
            } else if ((this.field_1127[var3.field_557] & field_3639) === field_3639) {
                this.field_1128 = true;
            }
        }
        return var1;
    }

    // 858 obf: bootstrap.bhv._jug
    method_1145(
        arg0: CoordFine,
        arg1: {
            // 858 obf: bootstrap._gwe
            field_851: ArrayLike<number>;
        }
    ): void {
        this.field_1128 = false;
        for (let var1 = 0; var1 < this.field_1122!.length; var1++) {
            const var2 = this.field_1122![var1];
            if (!var2.active) {
                continue;
            }
            (var2.entity.getNode() as { getTranslation: (arg0: Float32Array<ArrayBuffer>) => void }).getTranslation(field_3634);
            if (field_3634[0] >= arg0.field_851[0] && field_3634[0] <= arg1.field_851[0] && field_3634[2] >= arg0.field_851[2] && field_3634[2] <= arg1.field_851[2] && var2.level === arg0.level) {
                this.method_1142(var2, field_3639);
            } else if ((this.field_1127[var2.field_557] & field_3639) === field_3639) {
                this.field_1128 = true;
            }
        }
    }

    // 858 obf: bootstrap.bhv._juh
    method_1146(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): CombinedLocationSection | undefined {
        for (let var1 = 0; var1 < this.field_1122!.length; var1++) {
            const var2 = this.field_1122![var1];
            if (!var2.active) {
                continue;
            }
            if (var2.level === arg0 && var2.tileX$0 === arg1 && var2.tileZ$0 === arg2 && var2.shape === arg3) {
                return var2.entity;
            }
        }
        return undefined;
    }

    // 858 obf: bootstrap.bhv._jui
    method_1147(): void {
        for (let var1 = 0; var1 < this.field_1122!.length; var1++) {
            if (this.field_1122![var1].field_1123) {
                this.method_1141(this.field_1122![var1], field_3640);
            }
        }
        this.field_1129 = true;
    }

    // 858 obf: bootstrap.bhv._juk
    method_1148(): void {
        for (let var1 = 0; var1 < this.field_1122!.length; var1++) {
            if (this.field_1122![var1].field_1123) {
                this.method_1142(this.field_1122![var1], field_3640);
            }
        }
        this.field_1129 = false;
    }

    // 858 obf: bootstrap.bhv._fsz
    method_1149(
        arg0: unknown,
        arg1: number[] | Float32Array<ArrayBufferLike>,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: unknown
    ): void {
        mat4.method_142(arg1, this.field_524);
        const var1 = arg5;
        if (var1 !== MapConstants.LEVELS || this.field_1130) {
            for (let var2 = 0; var2 < this.field_1122!.length; var2++) {
                if (this.field_1122![var2].field_1103 !== undefined) {
                    if (LinkMapConstants.method_1140(this.field_1122![var2].field_1124, this.field_1122![var2].field_1103, var1)) {
                        this.method_1141(this.field_1122![var2], field_3641);
                        this.field_1130 = true;
                    } else {
                        this.method_1142(this.field_1122![var2], field_3641);
                    }
                }
            }
            if (var1 === MapConstants.LEVELS) {
                this.field_1130 = false;
            }
        }
        this.field_1134 = undefined;
        if (this.field_1128 || this.field_1129 || this.field_1130) {
            this.field_1134 = this.field_1127;
        }
    }

    // 858 obf: bootstrap.bhv._ir
    method_806(
        arg0: unknown,
        arg1: number[] | Float32Array<ArrayBufferLike>,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown
    ): void | undefined;
    method_806(
        this: CombinedLocation,
        arg0: unknown,
        arg1: number[] | Float32Array<ArrayBufferLike>,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown
    ): void | undefined {
        if (this.method_1108(arg0)) {
            mat4.method_142(arg1, this.field_524);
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
            if (this.field_1114) {
                this.method_1112(false);
                return;
            }
            if (!this.field_1131) {
                this.field_1131 = (this.getWorld() as { method_1151: (arg0: CombinedLocation) => boolean }).method_1151(this);
            }
            if (!this.method_1113()) {
                this.method_1112(false);
                return;
            }
        }
        const var1 = EffectManager.getEffectState();
        const var2 = var1!.method_185(EffectId.SUNLIGHT_SHADOWS);
        if (var2) {
            const var3 = var1!.getEffect(EffectId.SUNLIGHT_SHADOWS);
            if (!this.field_1121 || this.method_1096() > LODLevel.MEDIUM || var3.method_218() < var3.field_352) {
                this.method_1112(false);
                return;
            }
        }
        const var4 = var1!.method_185(EffectId.field_209);
        if (var4) {
            if (!this.field_1121) {
                this.method_1112(false);
                return;
            }
        }
        const var5 = var1!.method_185(EffectId.field_249);
        if (var5) {
            if (!this.field_1121) {
                this.method_1112(false);
                return;
            }
        }
        const var6 = var1!.getEffect(EffectId.POINTLIGHT);
        this.field_1133 = this.lightSources !== undefined && var6.isEnabled() && !var2;
        if (this.field_1133) {
            const var7 = this.lightSources!.getRecents();
            for (let var8 = 0; var8 < var7.length; var8++) {
                (var7[var8] as { update: (arg0: unknown, arg1: boolean) => void }).update(arg4, false);
            }
        }
        let var9 = MapConstants.LEVELS;
        if (!var2 && !ReflectionManager.method_276()) {
            var9 = (this.getWorld() as { method_1152: () => number }).method_1152();
        }
        if (var9 !== MapConstants.LEVELS || this.field_1130) {
            for (let var10 = 0; var10 < this.field_1122!.length; var10++) {
                if (this.field_1122![var10].field_1103 !== undefined) {
                    if (LinkMapConstants.method_1140(this.field_1122![var10].field_1124, this.field_1122![var10].field_1103, var9)) {
                        this.method_1141(this.field_1122![var10], field_3641);
                        this.field_1130 = true;
                    } else {
                        this.method_1142(this.field_1122![var10], field_3641);
                    }
                }
            }
            if (var9 === MapConstants.LEVELS) {
                this.field_1130 = false;
            }
        }
        this.field_1134 = undefined;
        if (this.field_1128 || this.field_1129 || this.field_1130) {
            this.field_1134 = this.field_1127;
        }
        this.method_1112(true);
    }

    // 858 obf: bootstrap.bhv._it
    method_1107(): void | undefined {
        if (this.field_525 !== undefined && this.field_525[3] < 0) {
            this.method_1106(DrawableSortFlags.field_1117);
            return;
        }
        let var1 = 0;
        if (this.field_1119) {
            var1 |= DrawableSortFlags.FLAG_ALPHA_LAST;
        }
        if (this.field_1120) {
            var1 |= DrawableSortFlags.FLAG_OPAQUE;
        }
        if (this.field_840 !== undefined) {
            var1 |= DrawableSortFlags.FLAG_ALPHA_LAST;
        }
        this.method_1106(var1);
    }

    // 858 obf: bootstrap.bhv._dpb
    intersectLine(
        arg0: unknown,
        arg1: unknown,
        arg2: {
            // 858 obf: bootstrap._lsq
            field_1118: unknown;
        }
    ): boolean;

    // 858 obf: bootstrap.bhv._dpb
    intersectLine(
        arg0: unknown,
        arg1: unknown,
        arg2: {
            // 858 obf: bootstrap._lsq
            field_1118: unknown;
        }
    ): unknown {
        const var1 = arg2.field_1118;
        let var2 = (this.getNode() as { getWorldBoundingBox: () => unknown }).getWorldBoundingBox();
        const var3 = (var2 as { intersectLine: (arg0: unknown, arg1: unknown) => unknown }).intersectLine(arg0, arg1);
        if (!var3 || var1 === undefined) {
            return var3;
        }
        for (let var4 = 0; var4 < this.field_1122!.length; var4++) {
            const var5 = this.field_1122![var4];
            if (var5.field_1103 === undefined || var1! > var5.field_1103!) {
                continue;
            }
            if (var5.entity !== undefined) {
                var2 = (var5.entity.getNode() as { getWorldBoundingBox: () => unknown }).getWorldBoundingBox();
            } else {
                var2 = var5.aabb;
            }
            if ((var2 as { intersectLine: (arg0: unknown, arg1: unknown) => unknown }).intersectLine(arg0, arg1)) {
                return true;
            }
        }
        return false;
    }

    // 858 obf: bootstrap.bhv._ij
    gatherDrawCommands(arg0: DrawableQueueManager, arg1: unknown, arg2: unknown, arg3: unknown, arg4?: number): void {
        const var1 = EffectManager.getEffectState();
        const var2 = var1!.method_185(EffectId.SUNLIGHT_SHADOWS);
        const var3 = var1!.getEffect(EffectId.POINTLIGHT);
        const var4 = (this.getWorld() as { method_1153: () => number }).method_1153();
        const var5 = this.method_1096() >= LODLevel.MEDIUM;
        if (this.field_1133) {
            (var3 as { method_371: (arg0: PointLightList | undefined) => void }).method_371(this.lightSources);
        }
        arg0.setDrawGathering(RenderPassType.field_209, this.field_1121);
        arg0.setDrawGathering(RenderPassType.field_249, this.field_1121);
        (
            this.renderModel!.gatherDrawCommands as (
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
        )(arg0, arg3, arg1, arg2, this.field_524, null, var5, arg4!, this.field_525, this.getLevel() >= var4, this.field_1134);
        if (this.field_840 !== undefined && !var2 && !ReflectionManager.method_276() && (arg4 === undefined || arg4 === AlphaMode.BLENDED)) {
            (this.renderModel!.method_558 as (arg0: ParticleSystem, arg1: typeof arg2, arg2_2: undefined, arg3: unknown) => void)(
                this.field_840,
                arg2,
                undefined,
                this.field_1134
            );
            this.field_840.gatherDrawCommands(arg0, arg1);
        }
        arg0.decreaseDrawCount(RenderPassType.field_249);
        arg0.decreaseDrawCount(RenderPassType.field_209);
        if (this.field_1133) {
            var3.method_372();
        }
    }

    // 858 obf: bootstrap.bhv._car
    method_1150(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): void {
        const var1 = true;
        const var2 = false;
        const var3 = false;
        (
            this.renderModel!.method_486 as (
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
        )(arg2, arg0, arg1, this.field_524, null, var1, arg3, undefined, var3, this.field_1134);
    }

    // 858 obf: bootstrap.bhv._il
    mainDraw(arg0: unknown, arg1: unknown, arg2: unknown, arg3?: number): void {
        const var1 = EffectManager.getEffectState();
        const var2 = var1!.method_185(EffectId.SUNLIGHT_SHADOWS);
        const var3 = var1!.getEffect(EffectId.POINTLIGHT);
        const var4 = (this.getWorld() as { method_1153: () => number }).method_1153();
        const var5 = this.method_1096() >= LODLevel.MEDIUM;
        if (this.field_1133) {
            (var3 as { method_371: (arg0: PointLightList | undefined) => void }).method_371(this.lightSources);
        }
        (
            this.renderModel!.method_486 as (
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
        )(arg2, arg0, arg1, this.field_524, null, var5, arg3, this.field_525, this.getLevel() >= var4, this.field_1134);
        if (this.field_840 !== undefined && !var2 && !ReflectionManager.method_276() && (arg3 === undefined || arg3 === AlphaMode.BLENDED)) {
            (this.renderModel!.method_558 as (arg0: ParticleSystem, arg1_2: typeof arg1, arg2: undefined, arg3: unknown) => void)(
                this.field_840,
                arg1,
                undefined,
                this.field_1134
            );
            (this.field_840.mainDraw as ((arg0_2: typeof arg0) => void) & typeof this.field_840.mainDraw)(arg0);
        }
        if (this.field_1133) {
            var3.method_372();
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
