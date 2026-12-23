// 858 bootstrap.bhx (module 755)
import type { DrawableQueueManager } from '../../../graphics/runetek7/renderer/DrawableQueueManager';
import type { ViewTransforms } from '../../../graphics/view/ViewTransforms';
import type { World } from '../../../game/runetek5/scene/World';
import type { CoordFine } from '../../../game/shared/movement/CoordFine';
import type { Client } from '../../../../Client';
import { mat3 } from '../../../glMatrix/mat3';
import { Entity } from '../../../game/runetek5/scene/Entity';
import type { GraphNode } from '../../../graphics/runetek7/scenegraph/GraphNode';
import { EntityType } from '../../../game/runetek5/scene/EntityType';
import { HintArrowType } from '../HintArrowType';
import { mat4 } from '../../../glMatrix/mat4';
import { EffectManager } from '../../../graphics/runetek7/effects/EffectManager';
import { EffectId } from '../../../graphics/runetek7/effects/EffectId';
import { Js5Archive } from '../../../game/runetek5/config/Js5Archive';
import { Js5FetchPriority } from '../../../constants/Js5FetchPriority';
import { Model } from '../../../graphics/runetek5/model/Model';
import { MapConstants } from '../../../constants/MapConstants';
import { ModelRT7 } from '../../../graphics/runetek7/model/ModelRT7';
import { DrawableSortFlags } from '../../../graphics/runetek7/renderer/DrawableSortFlags';

const b = mat3.create();

export class HintArrowPointer extends Entity<GraphNode> {
    renderModel: ModelRT7 | null = null;

    readonly targetNode: GraphNode | undefined;
    readonly member8460: boolean = false;
    readonly client: typeof Client;
    readonly targetType: number;
    readonly modelId: number;
    readonly targetId: number | undefined;
    readonly fine: CoordFine | undefined;
    readonly range: number | undefined;

    constructor(
        client: typeof Client,
        node: GraphNode,
        parent: GraphNode,
        world: World,
        level: number,
        targetType: number,
        modelId: number,
        targetId: number | undefined,
        fine: CoordFine | undefined,
        range: number | undefined
    ) {
        super();
        this.initEntity(node, parent, world, EntityType.HINTARROW, level);
        this.client = client;
        this.targetType = targetType;
        this.modelId = modelId;
        this.targetId = targetId;
        this.fine = fine;
        this.range = range;
        if (this.targetType === HintArrowType.TARGET_NPC) {
            this.targetNode = this.client.npcList.getNPC(this.targetId).node;
        }
        if (this.targetType === HintArrowType.TARGET_PLAYER) {
            this.targetNode = this.client.playerList.getPlayer(this.targetId).node;
        }
    }

    getModelId() {
        return this.modelId;
    }

    gatherDrawCommands(j: DrawableQueueManager, i: ViewTransforms, h: Float32Array, g: number, e: number) {
        mat4.member334(h, b);
        this.renderModel.gatherDrawCommands(j, g, i, h, b, undefined, false, e, undefined);
    }

    member3408(g: number, j: Float32Array, k: Float32Array, n: Float32Array, i: number) {
        if (this.member4074(g)) {
            if (this.renderModel === null || this.renderModel.member2106() === 0) {
                this.member4076(false);
                return;
            }
            this.getWorld().getHeightMap().member8211(this.member4081(), this.renderModel.getAABB(), j, true, true);
            this.member4073();
            this.member4076(true);
            const effectState = EffectManager.getEffectState();
            if (effectState.isActive(EffectId.SUNLIGHT_SHADOWS)) {
                this.member4078(false);
                return;
            }
        } else if (!this.member4075()) {
            return;
        }
        const worldTranslation = this.getNode().getWorldTranslation();
        if (this.targetType === HintArrowType.TARGET_COORD) {
            if (this.range !== -1) {
                if (
                    (this.range << 9) * (this.range << 9) <
                    (worldTranslation[0] - this.fine.position[0]) * (worldTranslation[0] - this.fine.position[0]) +
                        (worldTranslation[2] - this.fine.position[2]) * (worldTranslation[2] - this.fine.position[2])
                ) {
                    this.member4078(false);
                    return;
                }
            }
        }
        if (this.targetType === HintArrowType.TARGET_NPC || this.targetType === HintArrowType.TARGET_PLAYER) {
            const e = this.targetNode.getWorldTranslation();
            if (
                600 * 600 >
                (worldTranslation[0] - e[0]) * (worldTranslation[0] - e[0]) + (worldTranslation[2] - e[2]) * (worldTranslation[2] - e[2])
            ) {
                this.member4078(false);
                return;
            }
        }
        this.member4078(true);
    }

    mainDraw(i: ViewTransforms, h: Float32Array, g: number, e: number) {
        mat4.member334(h, b);
        this.renderModel.member1630(g, i, h, b, undefined, false, e, undefined);
    }

    member9792() {
        const worldTranslation = this.getNode().getWorldTranslation();
        let yaw = this.getParent().getYaw();
        if (this.targetType === HintArrowType.TARGET_COORD) {
            yaw += Math.atan2(this.fine.position[0] - worldTranslation[0], this.fine.position[2] - worldTranslation[2]);
        } else if (this.targetType === HintArrowType.TARGET_NPC || this.targetType === HintArrowType.TARGET_PLAYER) {
            const e = this.targetNode.getWorldTranslation();
            yaw += Math.atan2(e[0] - worldTranslation[0], e[2] - worldTranslation[2]);
        }
        this.node.setRotationAngle(yaw);
    }

    build(): void {
        if (this.renderModel !== null) {
            return;
        }
        const file = this.client.js5ResourceProvider.getFile(Js5Archive.JS5_MODELS, this.modelId, 0, Js5FetchPriority.COPY);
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
        this.getNode().removeFromParent();
    }

    member4073() {
        let e = 0;
        if (this.renderModel !== null) {
            if (this.renderModel.member2121()) {
                e |= DrawableSortFlags.FLAG_ALPHA_LAST;
            }
            if (this.renderModel.member2122()) {
                e |= DrawableSortFlags.FLAG_OPAQUE;
            }
        }
        this.member4072(e);
    }
}
