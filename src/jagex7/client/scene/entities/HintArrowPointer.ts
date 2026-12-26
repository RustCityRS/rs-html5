import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';
import type { GraphNode } from '../../../graphics/runetek7/scenegraph/GraphNode';

import { Js5FetchPriority } from '../../../constants/Js5FetchPriority';
import { MapConstants } from '../../../constants/MapConstants';
import { Js5Archive } from '../../../game/runetek5/config/Js5Archive';
import { Entity } from '../../../game/runetek5/scene/Entity';
import { EntityType } from '../../../game/runetek5/scene/EntityType';
import { mat3_ } from '../../../glMatrix/mat3';
import { mat4 } from '../../../glMatrix/mat4';
import { vec3 } from '../../../glMatrix/vec3';
import { Model } from '../../../graphics/runetek5/model/Model';
import { EffectId } from '../../../graphics/runetek7/effects/EffectId';
import { EffectManager } from '../../../graphics/runetek7/effects/EffectManager';
import { ModelRT7 } from '../../../graphics/runetek7/model/ModelRT7';
import { DrawableSortFlags } from '../../../graphics/runetek7/renderer/DrawableSortFlags';
import { HintArrowType } from '../HintArrowType';

// 858 obf: bootstrap.bhx.b
const field_5052 = mat3_.create();
// 858 obf: bootstrap.bhx.d
const field_5053 = vec3.create();
// 858 obf: bootstrap.bhx.c
const field_5054 = vec3.create();
// 858 obf: bootstrap.bhx
export class HintArrowPointer {
    // 858 obf: bootstrap.bhx._hf
    field_1686: {
        npcList: { getNPC: (arg0: unknown) => { node: unknown } };
        playerList: { getPlayer: (arg0: unknown) => { node: unknown } };
        js5ResourceProvider: { getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown };
        field_33: unknown;
    };
    // 858 obf: bootstrap.bhx._cin
    field_938: number;
    // 858 obf: bootstrap.bhx._cip
    model$1: number;
    // 858 obf: bootstrap.bhx._cir
    field_1841: unknown;
    // 858 obf: bootstrap.bhx._cis
    field_852: { field_851: number[] };
    // 858 obf: bootstrap.bhx._cit
    field_801: number;
    // 858 obf: bootstrap.bhx._nk
    renderModel: ModelRT7 | null;
    // 858 obf: bootstrap.bhx._cik
    field_2411: { getWorldTranslation: () => number[] } | undefined;
    // 858 obf: bootstrap.bhx._cil
    field_1842: boolean;
    // 858 obf: bootstrap.td._fts
    getNode!: () => GraphNode;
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

    // 858 obf: bootstrap.bhx.<init>
    constructor(
        arg0: {
            // 858 obf: bootstrap._od
            npcList: { getNPC: (arg0: unknown) => { node: unknown } };
            // 858 obf: bootstrap._cod
            playerList: { getPlayer: (arg0: unknown) => { node: unknown } };
            // 858 obf: bootstrap._bi
            js5ResourceProvider: { getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown };
            // 858 obf: bootstrap._bg
            field_33: unknown;
        },
        arg1: GraphNode,
        arg2: unknown,
        arg3: unknown,
        arg4: number,
        arg5: number,
        arg6: number,
        arg7: unknown,
        arg8: {
            // 858 obf: bootstrap._gwe
            field_851: number[];
        },
        arg9: number
    ) {
        if (arg1 === undefined || arg2 === undefined || arg3 === undefined || arg4 === undefined) {
            throw new Error('903 ');
        }
        this.renderModel = null;
        this.field_2411 = undefined;
        this.field_1842 = false;
        BrowserRuntime.method_15(this, Entity, arg1, arg2, arg3, EntityType.HINTARROW, arg4);
        this.field_1686 = arg0;
        this.field_938 = arg5;
        this.model$1 = arg6;
        this.field_1841 = arg7;
        this.field_852 = arg8;
        this.field_801 = arg9;
        if (this.field_938 === HintArrowType.TARGET_NPC) {
            this.field_2411 = this.field_1686.npcList.getNPC(this.field_1841).node as { getWorldTranslation: () => number[] } | undefined;
        }
        if (this.field_938 === HintArrowType.TARGET_PLAYER) {
            this.field_2411 = this.field_1686.playerList.getPlayer(this.field_1841).node as
                { getWorldTranslation: () => number[] } | undefined;
        }
    }

    // 858 obf: bootstrap.bhx._civ
    method_2803(): number {
        return this.model$1;
    }

    // 858 obf: bootstrap.bhx._ij
    gatherDrawCommands(arg0: unknown, arg1: unknown, arg2: number[] | Float32Array<ArrayBufferLike>, arg3: unknown, arg4: unknown): void {
        mat4.method_142(arg2, field_5052);
        (
            this.renderModel!.gatherDrawCommands as ((
                arg0_2: typeof arg0,
                arg1_2: typeof arg3,
                arg2_2: typeof arg1,
                arg3_2: typeof arg2,
                arg4_2: typeof field_5052,
                arg5: undefined,
                arg6: boolean,
                arg7: typeof arg4,
                arg8: undefined
            ) => void) &
                typeof ModelRT7.prototype.gatherDrawCommands
        )(arg0, arg3, arg1, arg2, field_5052, undefined, false, arg4, undefined);
    }

    // 858 obf: bootstrap.bhx._ir
    method_806(arg0: unknown, arg1: unknown, arg2?: unknown, arg3?: unknown, arg4?: unknown): void | undefined {
        if (this.method_1108(arg0)) {
            if (this.renderModel === null || this.renderModel.method_541() === 0) {
                this.method_1110(false);
                return;
            }
            (
                this.getWorld() as {
                    getHeightMap: () => { method_2030: (arg0: number, arg1: unknown, arg2: unknown, arg3: boolean, arg4: boolean) => void };
                }
            )
                .getHeightMap()
                .method_2030(this.method_1115(), this.renderModel.getAABB(), arg1, true, true);
            this.method_1107();
            this.method_1110(true);
            const var1 = EffectManager.getEffectState();
            if (var1!.method_185(EffectId.SUNLIGHT_SHADOWS)) {
                this.method_1112(false);
                return;
            }
        } else if (!this.method_1109()) {
            return;
        }

        const var2 = this.getNode().getWorldTranslation();
        if (this.field_938 === HintArrowType.TARGET_COORD) {
            if (this.field_801 !== -1) {
                if ((this.field_801 << 9) * (this.field_801 << 9) < (var2[0] - this.field_852.field_851[0]) * (var2[0] - this.field_852.field_851[0]) + (var2[2] - this.field_852.field_851[2]) * (var2[2] - this.field_852.field_851[2])) {
                    this.method_1112(false);
                    return;
                }
            }
        }
        if (this.field_938 === HintArrowType.TARGET_NPC || this.field_938 === HintArrowType.TARGET_PLAYER) {
            const var3 = this.field_2411!.getWorldTranslation();
            if (36e4 > (var2[0] - var3[0]) * (var2[0] - var3[0]) + (var2[2] - var3[2]) * (var2[2] - var3[2])) {
                this.method_1112(false);
                return;
            }
        }
        this.method_1112(true);
    }

    // 858 obf: bootstrap.bhx._il
    mainDraw(arg0: unknown, arg1: number[] | Float32Array<ArrayBufferLike>, arg2: unknown, arg3: unknown): void {
        mat4.method_142(arg1, field_5052);
        (
            this.renderModel!.method_486 as ((
                arg0_2: typeof arg2,
                arg1_2: typeof arg0,
                arg2_2: typeof arg1,
                arg3_2: typeof field_5052,
                arg4: undefined,
                arg5: boolean,
                arg6: typeof arg3,
                arg7: undefined
            ) => boolean | undefined) &
                typeof ModelRT7.prototype.method_486
        )(arg2, arg0, arg1, field_5052, undefined, false, arg3, undefined);
    }

    // 858 obf: bootstrap.bhx._cix
    method_2683(): void {
        const var1 = this.getNode().getWorldTranslation();
        let var2 = (this.getParent() as { getYaw: () => number }).getYaw();
        if (this.field_938 === HintArrowType.TARGET_COORD) {
            var2 += Math.atan2(this.field_852.field_851[0] - var1[0], this.field_852.field_851[2] - var1[2]);
        } else if (this.field_938 === HintArrowType.TARGET_NPC || this.field_938 === HintArrowType.TARGET_PLAYER) {
            const var3 = this.field_2411!.getWorldTranslation();
            var2 += Math.atan2(var3[0] - var1[0], var3[2] - var1[2]);
        }

        (
            this.node as ({
                getAABB: () => { getHeight: () => number };
                setAABB: (arg0: unknown) => void;
                getTranslation: (arg0: unknown) => void;
                getWorldTranslation: () => Float32Array<ArrayBufferLike>;
            } | null) & { setRotationAngle: (arg0: unknown) => void }
        ).setRotationAngle(var2);
    }

    // 858 obf: bootstrap.bhx._hw
    build(): null | undefined {
        if (this.renderModel !== null) {
            return;
        }
        const var1 = this.field_1686.js5ResourceProvider.getFile(Js5Archive.JS5_MODELS, this.model$1, 0, Js5FetchPriority.COPY);
        if (var1 === null) {
            return null;
        }
        const var2 = new (Model as (new (arg0: typeof var1) => Model) & typeof Model)(var1);
        if (var2.getModelVersion() < 13) {
            var2.scaleByPowerOfTwo(MapConstants.TILE_BITS_SCALE);
        }
        this.renderModel = new ModelRT7(var2, undefined, this.field_1686.field_33);
        this.renderModel.incRefCount();
    }

    // 858 obf: bootstrap.bhx._iv
    destroy(): void {
        if (this.renderModel !== null) {
            this.renderModel.decRefCount();
            this.renderModel = null;
        }
        this.getNode().removeFromParent();
    }

    // 858 obf: bootstrap.bhx._it
    method_1107(): void {
        let var1: number | undefined;
        if (this.renderModel !== null) {
            if (this.renderModel.method_546()) {
                var1! |= DrawableSortFlags.FLAG_ALPHA_LAST;
            }
            if (this.renderModel.method_547()) {
                var1! |= DrawableSortFlags.FLAG_OPAQUE;
            }
        }
        (this.method_1106 as ((arg0: typeof var1) => void) & typeof this.method_1106)(var1);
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
