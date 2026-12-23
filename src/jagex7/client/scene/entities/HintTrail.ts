// 858 bootstrap.ml (module 758)
import type { DrawableQueueManager } from '../../../graphics/runetek7/renderer/DrawableQueueManager';
import type { ViewTransforms } from '../../../graphics/view/ViewTransforms';
import type { World } from '../../../game/runetek5/scene/World';
import type { GraphNode } from '../../../graphics/runetek7/scenegraph/GraphNode';
import type { Client } from '../../../../Client';
import { mat3 } from '../../../glMatrix/mat3';
import { Entity } from '../../../game/runetek5/scene/Entity';
import { EntityType } from '../../../game/runetek5/scene/EntityType';
import { Js5Archive } from '../../../game/runetek5/config/Js5Archive';
import { Js5FetchPriority } from '../../../constants/Js5FetchPriority';
import { Model } from '../../../graphics/runetek5/model/Model';
import { MapConstants } from '../../../constants/MapConstants';
import { ModelRT7 } from '../../../graphics/runetek7/model/ModelRT7';
import { EffectManager } from '../../../graphics/runetek7/effects/EffectManager';
import { EffectId } from '../../../graphics/runetek7/effects/EffectId';
import { ReflectionManager } from '../../../graphics/runetek7/reflection/ReflectionManager';
import { mat4 } from '../../../glMatrix/mat4';
import { DrawableSortFlags } from '../../../graphics/runetek7/renderer/DrawableSortFlags';
import { CoordGrid } from '../../../game/shared/movement/CoordGrid';

const a = mat3.create();

export class HintTrail extends Entity {
    readonly member10273: number = 0;

    member10276: number[];
    member10277: number[];

    readonly member10278: number[];

    renderModel: ModelRT7 | null = null;
    member10279: number = 0;
    member8460: boolean = false;

    readonly client: typeof Client;

    model$1: number;
    member7638: number;
    member10274: ArrayLike<number>;
    member10275: ArrayLike<number>;

    constructor(client: typeof Client, node: GraphNode, parent: GraphNode, world: World, level: number) {
        super();
        this.member10276 = Array(64);
        this.member10277 = Array(64);
        this.member10278 = Array(64);
        this.initEntity(node, parent, world, EntityType.HINTTRAIL, level);
        this.client = client;
    }

    build(): void {
        if (this.renderModel !== null) {
            return null;
        }
        const file = this.client.js5ResourceProvider.getFile(Js5Archive.JS5_MODELS, this.model$1, 0, Js5FetchPriority.COPY);
        if (file === null) {
            return null;
        }
        const model = new Model(file);
        if (model.getModelVersion() < 13) {
            model.scaleByPowerOfTwo(MapConstants.TILE_BITS_SCALE);
        }
        this.renderModel = new ModelRT7(model, undefined, this.client.rt7Core);
        this.renderModel.incRefCount();
    }

    destroy() {
        if (this.renderModel !== null) {
            this.renderModel.decRefCount();
            this.renderModel = null;
        }
        this.node.removeFromParent();
    }

    member3408(e: number, j: Float32Array, k: Float32Array, m: Float32Array, i: number) {
        if (this.member4074(e)) {
            if (!this.member8460) {
                for (let d = 0; d < this.member10279; d++) {
                    const h = this.member10280(d);
                    if (!h) {
                        this.member4076(false);
                        return;
                    }
                }
                this.member8460 = true;
            }
            this.member4073();
            this.member4076(true);
        } else if (!this.member4075()) {
            return;
        }
        if (this.renderModel === null) {
            this.member4078(false);
            return;
        }
        const effectState = EffectManager.getEffectState();
        if (effectState.isActive(EffectId.SUNLIGHT_SHADOWS)) {
            this.member4078(false);
            return;
        }
        if (ReflectionManager.member1194()) {
            this.member4078(false);
            return;
        }
        this.member4078(true);
    }

    gatherDrawCommands(k: DrawableQueueManager, j: ViewTransforms, i: Float32Array, h: number, g: number) {
        for (let e = 0; e < this.member10279; e++) {
            i[12] = this.member10276[e];
            i[13] = this.member10278[e];
            i[14] = this.member10277[e];
            const d = mat4.create(i);
            this.renderModel.gatherDrawCommands(k, h, j, d, a, undefined, false, g, undefined);
        }
    }

    mainDraw(i: ViewTransforms, h: Float32Array, g: number, e: number) {
        for (let d = 0; d < this.member10279; d++) {
            h[12] = this.member10276[d];
            h[13] = this.member10278[d];
            h[14] = this.member10277[d];
            this.renderModel.member1630(g, i, h, a, undefined, false, e, undefined);
        }
    }

    member4073() {
        this.member4072(DrawableSortFlags.FLAG_OPAQUE);
    }

    member10281(i: number, g: number, k: ArrayLike<number>, j: ArrayLike<number>) {
        this.member10276 = new Array();
        this.member10277 = new Array();
        if (this.model$1 !== i) {
            this.renderModel = null;
        }
        this.model$1 = i;
        this.member7638 = g;
        this.member10274 = k;
        this.member10275 = j;
        let coordGrid = new CoordGrid(this.getLevel(), this.member10274[0], this.member10275[0]);
        this.member10279 = 0;
        this.member8460 = true;
        for (let d = 0; d < this.member7638; d++) {
            const e = new CoordGrid(this.getLevel(), this.member10274[d], this.member10275[d]);
            while (coordGrid.x !== e.x || coordGrid.z !== e.z) {
                if (coordGrid.x < e.x) {
                    coordGrid.x++;
                } else if (coordGrid.x > e.x) {
                    coordGrid.x--;
                }
                if (coordGrid.z < e.z) {
                    coordGrid.z++;
                } else if (coordGrid.z > e.z) {
                    coordGrid.z--;
                }
                this.member10276[this.member10279] = coordGrid.x * MapConstants.FINE_PER_TILE + MapConstants.FINE_PER_TILE / 2;
                this.member10277[this.member10279] = coordGrid.z * MapConstants.FINE_PER_TILE + MapConstants.FINE_PER_TILE / 2;
                this.member10280(this.member10279);
                this.member10279++;
            }
            coordGrid = e;
        }
    }

    member10280(g: number) {
        let level = this.getLevel();
        const e = this.getWorld().getLinkMap();
        if (e.isLinkBelow(this.member10276[g] >> MapConstants.TILE_BITS, this.member10277[g] >> MapConstants.TILE_BITS)) {
            level++;
        }
        const d = this.world.getHeightMap().member4086(level, this.member10276[g], this.member10277[g], true, true);
        if (d === -1) {
            this.member8460 = false;
        } else {
            this.member10278[g] = d;
        }
        return d !== -1;
    }
}
