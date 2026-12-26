import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';
import type { GraphNode } from '../../../graphics/runetek7/scenegraph/GraphNode';

import { Js5FetchPriority } from '../../../constants/Js5FetchPriority';
import { MapConstants } from '../../../constants/MapConstants';
import { Js5Archive } from '../../../game/runetek5/config/Js5Archive';
import { Entity } from '../../../game/runetek5/scene/Entity';
import { EntityType } from '../../../game/runetek5/scene/EntityType';
import { CoordGrid } from '../../../game/shared/movement/CoordGrid';
import { mat3_ } from '../../../glMatrix/mat3';
import { mat4 } from '../../../glMatrix/mat4';
import { vec3 } from '../../../glMatrix/vec3';
import { Model } from '../../../graphics/runetek5/model/Model';
import { EffectId } from '../../../graphics/runetek7/effects/EffectId';
import { EffectManager } from '../../../graphics/runetek7/effects/EffectManager';
import { ModelRT7 } from '../../../graphics/runetek7/model/ModelRT7';
import { ReflectionManager } from '../../../graphics/runetek7/reflection/ReflectionManager';
import { DrawableSortFlags } from '../../../graphics/runetek7/renderer/DrawableSortFlags';

// 858 obf: bootstrap.ml.a
const field_5069 = mat3_.create();
// 858 obf: bootstrap.ml.c
const field_5070 = vec3.create();
// 858 obf: bootstrap.ml
export class HintTrail {
    // 858 obf: bootstrap.ml._hf
    field_1686: {
        js5ResourceProvider: { getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown };
        field_33: unknown;
    };
    // 858 obf: bootstrap.ml._feh
    field_2412: number;
    // 858 obf: bootstrap.ml._cip
    model$1: unknown;
    // 858 obf: bootstrap.ml._fer
    field_1700!: number;
    // 858 obf: bootstrap.ml._fet
    field_2413!: number[];
    // 858 obf: bootstrap.ml._fev
    field_2414!: number[];
    // 858 obf: bootstrap.ml._fei
    field_2415: number[];
    // 858 obf: bootstrap.ml._fek
    field_2416: number[];
    // 858 obf: bootstrap.ml._fem
    field_2417: number[];
    // 858 obf: bootstrap.ml._nk
    renderModel: ModelRT7 | null;
    // 858 obf: bootstrap.ml._feo
    field_2418: number;
    // 858 obf: bootstrap.ml._cil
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

    // 858 obf: bootstrap.ml.<init>
    constructor(
        arg0: {
            // 858 obf: bootstrap._bi
            js5ResourceProvider: { getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown };
            // 858 obf: bootstrap._bg
            field_33: unknown;
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: number
    );
    // 858 obf: bootstrap.ml.<init>
    constructor(
        arg0: {
            // 858 obf: bootstrap._bi
            js5ResourceProvider: { getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown };
            // 858 obf: bootstrap._bg
            field_33: unknown;
        },
        arg1?: GraphNode,
        arg2?: unknown,
        arg3?: unknown,
        arg4?: number
    ) {
        if (arg1 === undefined || arg2 === undefined || arg3 === undefined || arg4 === undefined) {
            throw new Error('1048 ');
        }
        this.field_2412 = 0;

        this.field_2415 = Array<number>(64);
        this.field_2416 = Array<number>(64);
        this.field_2417 = Array<number>(64);
        this.renderModel = null;
        this.field_2418 = 0;
        this.field_1842 = false;

        BrowserRuntime.method_15(this, Entity, arg1, arg2, arg3, EntityType.HINTTRAIL, arg4);
        this.field_1686 = arg0;
    }

    // 858 obf: bootstrap.ml._hw
    build(): null | undefined {
        if (this.renderModel !== null) {
            return null;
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

    // 858 obf: bootstrap.ml._iv
    destroy(): void {
        if (this.renderModel !== null) {
            this.renderModel.decRefCount();
            this.renderModel = null;
        }
        (
            this.node as ({
                getAABB: () => { getHeight: () => number };
                setAABB: (arg0: unknown) => void;
                getTranslation: (arg0: unknown) => void;
                getWorldTranslation: () => Float32Array<ArrayBufferLike>;
            } | null) & { removeFromParent: () => void }
        ).removeFromParent();
    }

    // 858 obf: bootstrap.ml._ir
    method_806(arg0: unknown, arg1?: unknown, arg2?: unknown, arg3?: unknown, arg4?: unknown): void | undefined {
        if (this.method_1108(arg0)) {
            if (!this.field_1842) {
                for (let var1 = 0; var1 < this.field_2418; var1++) {
                    const var2 = this.method_2806(var1);
                    if (!var2) {
                        this.method_1110(false);
                        return;
                    }
                }
                this.field_1842 = true;
            }
            this.method_1107();
            this.method_1110(true);
        } else if (!this.method_1109()) {
            return;
        }

        if (this.renderModel === null) {
            this.method_1112(false);
            return;
        }
        const var3 = EffectManager.getEffectState();
        if (var3!.method_185(EffectId.SUNLIGHT_SHADOWS)) {
            this.method_1112(false);
            return;
        }
        if (ReflectionManager.method_276()) {
            this.method_1112(false);
            return;
        }
        this.method_1112(true);
    }

    // 858 obf: bootstrap.ml._ij
    gatherDrawCommands(arg0: unknown, arg1: unknown, arg2: number[], arg3: unknown, arg4: unknown): void {
        for (let var1 = 0; var1 < this.field_2418; var1++) {
            arg2[12] = this.field_2415[var1];
            arg2[13] = this.field_2417[var1];
            arg2[14] = this.field_2416[var1];
            const var2 = mat4.create(arg2);
            (
                this.renderModel!.gatherDrawCommands as ((
                    arg0_2: typeof arg0,
                    arg1_2: typeof arg3,
                    arg2: typeof arg1,
                    arg3_2: typeof var2,
                    arg4_2: typeof field_5069,
                    arg5: undefined,
                    arg6: boolean,
                    arg7: typeof arg4,
                    arg8: undefined
                ) => void) &
                    typeof ModelRT7.prototype.gatherDrawCommands
            )(arg0, arg3, arg1, var2, field_5069, undefined, false, arg4, undefined);
        }
    }

    // 858 obf: bootstrap.ml._il
    mainDraw(arg0: unknown, arg1: number[], arg2: unknown, arg3: unknown): void {
        for (let var1 = 0; var1 < this.field_2418; var1++) {
            arg1[12] = this.field_2415[var1];
            arg1[13] = this.field_2417[var1];
            arg1[14] = this.field_2416[var1];
            (
                this.renderModel!.method_486 as ((
                    arg0_2: typeof arg2,
                    arg1_2: typeof arg0,
                    arg2_2: typeof arg1,
                    arg3_2: typeof field_5069,
                    arg4: undefined,
                    arg5: boolean,
                    arg6: typeof arg3,
                    arg7: undefined
                ) => boolean | undefined) &
                    typeof ModelRT7.prototype.method_486
            )(arg2, arg0, arg1, field_5069, undefined, false, arg3, undefined);
        }
    }

    // 858 obf: bootstrap.ml._it
    method_1107(): void {
        this.method_1106(DrawableSortFlags.FLAG_OPAQUE);
    }

    // 858 obf: bootstrap.ml._fep
    method_2805(arg0: unknown, arg1: number, arg2: number[], arg3: number[]): void {
        this.field_2415 = new Array<number>();
        this.field_2416 = new Array<number>();
        if (this.model$1 !== arg0) {
            this.renderModel = null;
        }
        this.model$1 = arg0;
        this.field_1700 = arg1;
        this.field_2413 = arg2;
        this.field_2414 = arg3;
        let var1 = new CoordGrid(this.getLevel(), this.field_2413[0], this.field_2414[0]);
        this.field_2418 = 0;
        this.field_1842 = true;
        for (let var2 = 0; var2 < this.field_1700; var2++) {
            const var3 = new CoordGrid(this.getLevel(), this.field_2413[var2], this.field_2414[var2]);
            while (var1.x !== var3.x || var1.z !== var3.z) {
                if (var1.x < var3.x) {
                    var1.x++;
                } else if (var1.x > var3.x) {
                    var1.x--;
                }

                if (var1.z < var3.z) {
                    var1.z++;
                } else if (var1.z > var3.z) {
                    var1.z--;
                }

                this.field_2415[this.field_2418] = var1.x * MapConstants.FINE_PER_TILE + MapConstants.FINE_PER_TILE / 2;
                this.field_2416[this.field_2418] = var1.z * MapConstants.FINE_PER_TILE + MapConstants.FINE_PER_TILE / 2;
                this.method_2806(this.field_2418);
                this.field_2418++;
            }
            var1 = var3;
        }
    }

    // 858 obf: bootstrap.ml._fex
    method_2806(arg0: number): boolean {
        let var1 = this.getLevel();
        const var2 = (this.getWorld() as { method_1125: () => unknown }).method_1125();
        if ((var2 as { isLinkBelow: (arg0: number, arg1: number) => unknown }).isLinkBelow(this.field_2415[arg0] >> MapConstants.TILE_BITS, this.field_2416[arg0] >> MapConstants.TILE_BITS)) {
            var1++;
        }
        const var3 = this.world!.getHeightMap().method_1126(var1, this.field_2415[arg0], this.field_2416[arg0], true, true);
        if (var3 === -1) {
            this.field_1842 = false;
        } else {
            this.field_2417[arg0] = var3;
        }
        return var3 !== -1;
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
