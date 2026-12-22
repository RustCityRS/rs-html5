// 858 bootstrap.td (module 357)
import { LODLevel } from '../lod/LODLevel';
import { EntityBase } from './EntityBase';
import { MapConstants } from '../../../constants/MapConstants';
import { SoundSystem } from '../audio/SoundSystem';
import { SoundInstanceState } from '../../../audio/SoundInstanceState';
const a = new Float32Array(3);
export class Entity extends EntityBase {
    declare node: any;
    declare parent: any;
    declare entityType: number;
    declare member4039: number;
    declare member4040: any;
    declare level: number;
    declare world: any;
    declare member4042: any;
    declare member2493: any;
    declare member4043: boolean;
    declare member4044: any;
    declare member4045: boolean;
    declare member4046: number;
    declare member4048: boolean;
    declare member4049: boolean;
    declare member4050: boolean;
    declare member2511: any;
    declare member4047: any;
    constructor(node?: any, parent?: any, world?: any, entityType?: any, level?: any) {
        super();
        if (arguments.length) {
            this.initEntity(node, parent, world, entityType, level);
        }
    }
    protected initEntity(node, parent, world, entityType, level) {
        this.node = null;
        this.parent = null;
        this.entityType = -1;
        this.member4039 = 0;
        this.member4040 = undefined;
        this.level = -1;
        this.world = null;
        this.member4042 = LODLevel.NONE;
        this.member2493 = LODLevel.NONE;
        this.member4043 = false;
        this.member4044 = undefined;
        this.member4045 = false;
        this.member4046 = 0;
        this.member4048 = false;
        this.member4049 = false;
        this.member4050 = true;
        if (node !== undefined && parent !== undefined && world !== undefined && entityType !== undefined) {
            this.node = node;
            this.parent = parent;
            this.world = world;
            this.entityType = entityType;
            this.level = level;
        } else {
            throw new Error('1052 ');
        }
    }
    getNode() {
        return this.node;
    }
    getParent() {
        return this.parent;
    }
    setParent(parent) {
        this.parent = parent;
    }
    getEntityType() {
        return this.entityType;
    }
    getLevel() {
        return this.level;
    }
    setLevel(level) {
        this.level = level;
    }
    member4054() {
        return this.member2511;
    }
    member4055(c) {
        this.member2511 = c;
    }
    getWorld() {
        return this.world;
    }
    setWorld(world) {
        this.world = world;
    }
    member4058() {
        return this.member4042;
    }
    member4059(c) {
        this.member4042 = c;
    }
    getLOD() {
        return this.member2493;
    }
    member4061(c) {
        this.member2493 = c;
    }
    member4062() {
        return this.member2493 === this.member4042;
    }
    member4063(c) {
        this.member4042 += c;
        if (this.member4042 > LODLevel.NONE) {
            this.member4042 = LODLevel.NONE;
        }
        if (this.parent !== null && this.parent.member4063 !== undefined) {
            this.parent.member4063(c);
        }
    }
    getAABB() {
        return this.node.getAABB();
    }
    setAABB(c) {
        this.node.setAABB(c);
    }
    member3630() {
        return this.member4043;
    }
    member4065(c) {
        this.member4043 = c;
    }
    member4066() {
        return this.member4044;
    }
    member4067(c) {
        this.member4044 = c;
    }
    member4068() {
        return this.member4045;
    }
    member4069(c) {
        this.member4045 = c;
    }
    getPosition(out) {
        this.node.getTranslation(out);
    }
    getWorldPosition() {
        return this.node.getWorldTranslation();
    }
    getDrawSortMode() {
        return this.member4046;
    }
    member4072(c) {
        this.member4046 = c;
    }
    member4073() {}
    member3408(c, e, g, h, d) {}
    member4074(c) {
        if (this.member4047 === c) {
            return false;
        }
        this.member4047 = c;
        return true;
    }
    member4075() {
        return this.member4048;
    }
    member4076(c) {
        this.member4048 = c;
    }
    member4077() {
        return this.member4049;
    }
    member4078(c) {
        this.member4049 = c;
    }
    member4079() {
        return this.member4050;
    }
    member4080(c) {
        this.member4050 = c;
    }
    member4081(x?: any, z?: any) {
        if (x === undefined && z === undefined) {
            const worldTranslation = this.node.getWorldTranslation();
            x = worldTranslation[0];
            z = worldTranslation[2];
        }
        let level = this.level;
        if (
            this.world !== null &&
            this.world.member4082().isLinkBelow(Math.floor(x / MapConstants.FINE_PER_TILE), Math.floor(z / MapConstants.FINE_PER_TILE))
        ) {
            level++;
        }
        return level;
    }
    member4084(e, c) {
        const d = this.member4081(e[0], e[2]);
        if (this.world === null) {
            return -1;
        } else {
            return this.world.getHeightMap().member4086(d, e[0], e[2], true, c);
        }
    }
    member4087(e, d, c) {
        const worldTranslation = this.node.getWorldTranslation();
        a[0] = worldTranslation[0] + e;
        a[1] = worldTranslation[1];
        a[2] = worldTranslation[2] + d;
        return this.member4084(a, c) - a[1];
    }
    member4088(e, d, c) {
        const worldTranslation = this.node.getWorldTranslation();
        a[0] = worldTranslation[0] + e;
        a[2] = worldTranslation[2] + d;
        return this.member4084(a, c);
    }
    member4089(d) {
        const c = this.member4081(d[0], d[2]);
        if (c + 1 < MapConstants.LEVELS) {
            if (this.world === null) {
                return -1;
            } else {
                return this.world.getHeightMap().member4086(c, d[0], d[2], true);
            }
        } else {
            return -1;
        }
    }
    member4090(e, d) {
        const worldTranslation = this.node.getWorldTranslation();
        a[0] = worldTranslation[0] + e;
        a[1] = worldTranslation[1];
        a[2] = worldTranslation[2] + d;
        let c = this.member4089(a);
        if (c !== -1) {
            c -= a[1];
        }
        return c;
    }
    member4091(d, c) {
        const worldTranslation = this.node.getWorldTranslation();
        a[0] = worldTranslation[0] + d;
        a[2] = worldTranslation[2] + c;
        return this.member4089(a);
    }
    getOverlayHeight() {
        const aabb = this.getAABB();
        if (aabb !== undefined) {
            return aabb.getHeight();
        } else {
            return 0;
        }
    }
    member4093() {
        return undefined;
    }
    member4094() {
        if (this.member4039 === 0) {
            return;
        }
        for (let c = 0; c < this.member4040.length; c++) {
            const d = this.member4040[c];
            if (d.member4095 !== undefined) {
                d.member4095.member3299();
                SoundSystem.member4037(d.member4095);
            }
        }
        this.member4040 = undefined;
        this.member4039 = 0;
    }
    member4096() {
        if (this.member4039 === 0) {
            return;
        }
        for (let c = 0; c < this.member4040.length; c++) {
            let g = true;
            const e = this.member4040[c];
            if (e.member4095 !== undefined) {
                g = false;
                e.member4095.updateData();
                const d = e.member4095.member3636();
                if (d === SoundInstanceState.member3283) {
                    g = true;
                    SoundSystem.member4037(e.member4095);
                } else if (d === SoundInstanceState.member3280) {
                    SoundSystem.member4013(e.member4095);
                }
                if (g) {
                    this.member4040[c].member4095 = undefined;
                    this.member4039--;
                }
            }
        }
    }
    member4097(d) {
        if (this.member4039 === 0) {
            return false;
        }
        for (let c = 0; c < this.member4040.length; c++) {
            if (this.member4040[c].member4095 !== undefined && this.member4040[c].member4098 === d) {
                return true;
            }
        }
        return false;
    }
    member4099(e, g?: any) {
        if (this.member4040 === undefined) {
            this.member4040 = [
                {
                    member4095: e,
                    member4098: g
                }
            ];
            this.member4039 = 1;
            return;
        }
        for (let c = 0; c < this.member4040.length; c++) {
            const d = this.member4040[c];
            if (d.member4095 === undefined) {
                d.member4095 = e;
                d.member4098 = g;
                this.member4039++;
                return;
            }
        }
        this.member4040.push({
            member4095: e,
            member4098: g
        });
        this.member4039++;
    }
}
