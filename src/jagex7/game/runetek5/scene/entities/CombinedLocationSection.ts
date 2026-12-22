// 858 bootstrap.bdo (module 360)
import { Entity } from '../Entity';
import { EntityType } from '../EntityType';
import { CoordGrid } from '../../../shared/movement/CoordGrid';
import { Capsule } from '../../../../math/primitives/Capsule';
const b = 0;
const a = 1;
const d = 2;
export class CombinedLocationSection extends Entity {
    declare coord: CoordGrid;
    declare config: any;
    declare shape: any;
    declare angle: number;
    declare member2510: boolean;
    declare member2507: number;
    declare hidden: boolean;
    declare member4121: boolean;
    constructor(node, parent, world, level, tileX, tileZ, type, shape, angle, e, m, aabb) {
        super();
        this.coord = undefined;
        this.config = undefined;
        this.shape = undefined;
        this.angle = 0;
        this.member2510 = false;
        this.member2507 = 0;
        this.hidden = false;
        this.member4121 = false;
        if (
            node !== undefined &&
            parent !== undefined &&
            world !== undefined &&
            level !== undefined &&
            tileX !== undefined &&
            tileZ !== undefined &&
            type !== undefined &&
            aabb !== undefined
        ) {
            this.initEntity(node, parent, world, EntityType.COMBINEDLOCATIONSECTION, level);
            this.config = type;
            this.shape = shape;
            this.angle = angle;
            this.member2510 = e;
            this.member2507 = m;
            this.coord = new CoordGrid(level, tileX, tileZ);
            this.setAABB(aabb);
            this.member4067(
                new Capsule({
                    empty: true
                })
            );
        } else {
            throw new Error('965 ');
        }
    }
    getID() {
        return this.config.member682();
    }
    getConfig() {
        return this.config;
    }
    member4123() {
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
    isDynamic() {
        return false;
    }
    isHidden() {
        return this.hidden;
    }
    member4131() {
        return this.member4121;
    }
    member4125(e) {
        if (e === b) {
            return true;
        }
        if (!this.config.member4132(this.shape, this.member2510)) {
            return true;
        }
        let g = undefined;
        if (e === a) {
            g = this.getWorld().getHeightMap().member4133;
        } else if (e === d) {
            g = this.getWorld().getHeightMap().member4134;
        }
        g(
            this.member4081(),
            this.coord.x,
            this.coord.z,
            this.config.getLocWidth(this.angle),
            this.config.getLocLength(this.angle),
            this.member2507
        );
        return true;
    }
    member3408(e, k, viewMatrix, projectionMatrix, j) {
        if (this.member4074(e)) {
            if (!this.hidden && this.config.getActive()) {
                const i = this.member4066();
                const h = this.getWorld().member4137();
                const g = this.getNode().getWorldBoundingBox().testVisibility(projectionMatrix, viewMatrix, h.width, h.height, i);
                this.member4069(g);
                if (g) {
                    this.getWorld().member4139(this);
                }
            }
        }
    }
    mainDraw() {}
}
