// 858 bootstrap.bdo (module 360)
import type { CombinedLocation } from './CombinedLocation';
import type { World } from '../World';
import type { GraphNode } from '../../../../graphics/runetek7/scenegraph/GraphNode';
import type { AABB } from '../../../../math/primitives/AABB';
import type { LocType } from '../../config/loctype/LocType';
import { Entity } from '../Entity';
import { EntityType } from '../EntityType';
import { CoordGrid } from '../../../shared/movement/CoordGrid';
import { Capsule } from '../../../../math/primitives/Capsule';

const b = 0;
const a = 1;
const d = 2;

export class CombinedLocationSection extends Entity {
    readonly coord: CoordGrid | undefined;
    readonly config: LocType | undefined;
    readonly shape: number | undefined;
    readonly angle: number;
    readonly underwater: boolean;
    readonly raiseHeight: number;

    hidden: boolean = false;
    member4121: boolean = false;

    constructor(
        node: GraphNode,
        parent: CombinedLocation,
        world: World,
        level: number,
        tileX: number,
        tileZ: number,
        config: LocType,
        shape: number,
        angle: number,
        underwater: boolean,
        raiseHeight: number,
        aabb: AABB
    ) {
        super();
        this.initEntity(node, parent, world, EntityType.COMBINEDLOCATIONSECTION, level);
        this.config = config;
        this.shape = shape;
        this.angle = angle;
        this.underwater = underwater;
        this.raiseHeight = raiseHeight;
        this.coord = new CoordGrid(level, tileX, tileZ);
        this.setAABB(aabb);
        this.member4067(
            new Capsule({
                empty: true
            })
        );
    }

    getID() {
        return this.config.getID();
    }

    getConfig() {
        return this.config;
    }

    getBaseConfig() {
        return this.config;
    }

    getCoord() {
        return this.coord;
    }

    hide() {
        this.hidden = true;
        this.member4125(d);
    }

    unhide() {
        this.hidden = false;
        this.member4125(a);
    }

    member4127() {
        this.member4121 = true;
        this.member4125(d);
    }

    member4128() {
        this.member4121 = false;
        this.member4125(a);
    }

    isDynamic(): this is never {
        return false;
    }

    isHidden() {
        return this.hidden;
    }

    member4131() {
        return this.member4121;
    }

    member4125(e: number) {
        if (e === b) {
            return true;
        }
        if (!this.config.raisesObjects(this.shape, this.underwater)) {
            return true;
        }
        const heightMap = this.getWorld().getHeightMap();
        const g = e === a ? heightMap.member4133 : e === d ? heightMap.member4134 : undefined;
        g.call(
            heightMap,
            this.member4081(),
            this.coord.x,
            this.coord.z,
            this.config.getLocWidth(this.angle),
            this.config.getLocLength(this.angle),
            this.raiseHeight
        );
        return true;
    }

    member3408(e: number, k: Float32Array, viewMatrix: Float32Array, projectionMatrix: Float32Array, j: number) {
        if (this.member4074(e)) {
            if (!this.hidden && this.config.getActive()) {
                const i = this.member4066();
                const h = this.getWorld().getViewportSize();
                const g = this.getNode().getWorldBoundingBox().testVisibility(projectionMatrix, viewMatrix, h.width, h.height, i);
                this.member4069(g);
                if (g) {
                    this.getWorld().registerPickableEntity(this);
                }
            }
        }
    }

    mainDraw() {}
}
