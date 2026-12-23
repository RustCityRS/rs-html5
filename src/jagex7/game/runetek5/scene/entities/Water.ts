// 858 bootstrap.bdf (module 385)
import type { DrawableQueueManager } from '../../../../graphics/runetek7/renderer/DrawableQueueManager';
import type { ViewTransforms } from '../../../../graphics/view/ViewTransforms';
import type { WaterContainer } from './WaterContainer';
import type { World } from '../World';
import type { GraphNode } from '../../../../graphics/runetek7/scenegraph/GraphNode';
import type { WaterPatchRenderer } from '../../../../graphics/runetek7/water/WaterPatchRenderer';
import { mat3 } from '../../../../glMatrix/mat3';
import { Entity } from '../Entity';
import { EntityType } from '../EntityType';
import { AABB } from '../../../../math/primitives/AABB';
import { mat4 } from '../../../../glMatrix/mat4';
import { EffectManager } from '../../../../graphics/runetek7/effects/EffectManager';
import { EffectId } from '../../../../graphics/runetek7/effects/EffectId';
import { ReflectionManager } from '../../../../graphics/runetek7/reflection/ReflectionManager';
import { DrawableSortFlags } from '../../../../graphics/runetek7/renderer/DrawableSortFlags';

const c = [0, 0, 0];

export class Water extends Entity {
    member2286: WaterPatchRenderer | undefined;

    readonly member1611: Float32Array;
    readonly member4181: number;

    member1612: Float32Array | undefined;

    constructor(node: GraphNode, parent: WaterContainer, world: World, renderer: WaterPatchRenderer) {
        super();
        this.member1611 = mat3.create();
        this.member1612 = new Float32Array(4);
        this.initEntity(node, parent, world, EntityType.WATER, -1);
        this.member2286 = renderer;
        this.member2286.incRefCount();
        this.member4181 = Date.now();
        this.member1612[3] = -1;
        const i = this.member2286.getPatch();
        const e = AABB.acquire(
            new Float32Array([-i.width / 2, i.origin[1], -i.length / 2]),
            new Float32Array([i.width / 2, i.origin[1] + 1, i.length / 2])
        );
        e.transform(mat4.fromRotationTranslation(i.rotation, c));
        this.setAABB(e);
    }

    member4510() {
        return this.member2286;
    }

    destroy() {
        if (this.member2286 !== undefined) {
            this.member2286.decRefCount();
            this.member2286 = undefined;
        }
    }

    member3408(e: number, i: Float32Array, j: Float32Array, k: Float32Array, h: number) {
        if (this.member4074(e)) {
            if (this.member2286 == null) {
                this.member4076(false);
                return;
            }
            if (this.member1612 !== undefined && this.member1612[3] < 0) {
                this.member1612[3] = (Date.now() - this.member4181) / 1000 - 1;
                if (this.member1612[3] >= 0) {
                    this.member1612 = undefined;
                }
            }
            mat4.member334(i, this.member1611);
            this.member4073();
            this.member4076(true);
        } else if (!this.member4075()) {
            return;
        }
        const effectState = EffectManager.getEffectState();
        if (effectState.member522(EffectId.SUNLIGHT_SHADOWS)) {
            this.member4078(false);
            return;
        }
        if (ReflectionManager.member1194()) {
            this.member4078(false);
            return;
        }
        this.member4078(true);
    }

    gatherDrawCommands(j: DrawableQueueManager, i: ViewTransforms, h: Float32Array, g: number, e: number) {
        this.member2286.gatherDrawCommands(j, g, i, h, this.member1611, this.member1612);
    }

    mainDraw(i: ViewTransforms, h: Float32Array, g: number, e: number) {
        this.member2286.member1630(g, i, h, this.member1611, this.member1612);
    }

    member4073() {
        this.member4072(DrawableSortFlags.FLAG_ALPHA_FIRST);
    }

    member4201(i: ViewTransforms, h: Float32Array) {
        const g = this.member2286.getPatch();
        const e = mat4.create();
        mat4.set(h, e);
        e[12] += g.origin[0];
        e[14] += g.origin[2];
        this.member2286.member1630(1, i, e, this.member1611, undefined);
    }
}
