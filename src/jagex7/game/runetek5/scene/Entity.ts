// 858 bootstrap.td (module 357)
import { LODLevel } from '../lod/LODLevel';
import { EntityBase } from './EntityBase';
import { MapConstants } from '../../../constants/MapConstants';
import { SoundSystem } from '../audio/SoundSystem';
import { SoundInstanceState } from '../../../audio/SoundInstanceState';
import type { SoundInstance } from '../../../audio/SoundInstance';
import type { GraphNode } from '../../../graphics/runetek7/scenegraph/GraphNode';
import type { NumericArray } from '../../../glMatrix/NumericArray';
import type { AABB } from '../../../math/primitives/AABB';
import type { Capsule } from '../../../math/primitives/Capsule';
import type { World } from './World';

type EntityWorld = World;
type EntitySound = SoundInstance;
type EntityParent = GraphNode | EntityBase;
interface SoundSlot {
    member4095?: EntitySound;
    member4098?: number;
}

const samplePosition = new Float32Array(3);

export class Entity<Parent extends EntityParent = EntityParent> extends EntityBase {
    node: GraphNode | null;
    parent: Parent | null;
    entityType: number;
    member4039: number;
    member4040?: SoundSlot[];
    level: number;
    world: EntityWorld | null | undefined;

    private builtLOD: number;
    private requestedLOD: number;

    member4043: boolean;
    member4044?: Capsule;
    member4045: boolean;
    member4046: number;
    member4048: boolean;
    member4049: boolean;
    member4050: boolean;
    roofRemovalLevel?: number;
    member4047?: number;

    constructor(node?: GraphNode, parent?: Parent | null, world?: EntityWorld | null, entityType?: number, level?: number) {
        super();
        if (arguments.length) {
            this.initEntity(node, parent, world, entityType, level);
        }
    }

    protected initEntity(node: GraphNode, parent: Parent | null, world: EntityWorld | null, entityType: number, level: number): void {
        this.node = null;
        this.parent = null;
        this.entityType = -1;
        this.member4039 = 0;
        this.member4040 = undefined;
        this.level = -1;
        this.world = null;
        this.builtLOD = LODLevel.NONE;
        this.requestedLOD = LODLevel.NONE;
        this.member4043 = false;
        this.member4044 = undefined;
        this.member4045 = false;
        this.member4046 = 0;
        this.member4048 = false;
        this.member4049 = false;
        this.member4050 = true;
        if (parent !== undefined) {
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

    setParent(parent: Parent | null) {
        this.parent = parent;
    }

    getEntityType() {
        return this.entityType;
    }

    getLevel() {
        return this.level;
    }

    setLevel(level: number) {
        this.level = level;
    }

    getRoofRemovalLevel() {
        return this.roofRemovalLevel;
    }

    setRoofRemovalLevel(roofLevel: number | undefined) {
        this.roofRemovalLevel = roofLevel;
    }

    getWorld() {
        return this.world;
    }

    setWorld(world: EntityWorld | null) {
        this.world = world;
    }

    getBuiltLOD(): number {
        return this.builtLOD;
    }

    setBuiltLOD(lod: number): void {
        this.builtLOD = lod;
    }

    getLOD(): number {
        return this.requestedLOD;
    }

    setLOD(lod: number): void {
        this.requestedLOD = lod;
    }

    isLODCurrent(): boolean {
        return this.requestedLOD === this.builtLOD;
    }

    // A changed location also invalidates its container and map square.
    invalidateLOD(delta: number): void {
        this.builtLOD = Math.min(this.builtLOD + delta, LODLevel.NONE);
        if (this.parent instanceof Entity) {
            this.parent.invalidateLOD(delta);
        }
    }

    getAABB() {
        return this.node.getAABB();
    }

    setAABB(bounds: AABB) {
        this.node.setAABB(bounds);
    }

    member3630() {
        return this.member4043;
    }

    member4065(enabled: boolean) {
        this.member4043 = enabled;
    }

    member4066() {
        return this.member4044;
    }

    member4067(capsule: Capsule) {
        this.member4044 = capsule;
    }

    member4068() {
        return this.member4045;
    }

    member4069(enabled: boolean) {
        this.member4045 = enabled;
    }

    getPosition(out: NumericArray) {
        this.node.getTranslation(out);
    }

    getWorldPosition() {
        return this.node.getWorldTranslation();
    }

    getDrawSortMode() {
        return this.member4046;
    }

    member4072(mode: number) {
        this.member4046 = mode;
    }

    member4073() {}

    member3408(
        _cycle: number,
        _worldTransform: Float32Array,
        _viewMatrix: Float32Array,
        _projectionMatrix: Float32Array,
        _gameCycle: number
    ): void {}

    member4074(cycle: number) {
        if (this.member4047 === cycle) {
            return false;
        }
        this.member4047 = cycle;
        return true;
    }

    member4075() {
        return this.member4048;
    }

    member4076(enabled: boolean) {
        this.member4048 = enabled;
    }

    member4077() {
        return this.member4049;
    }

    member4078(enabled: boolean) {
        this.member4049 = enabled;
    }

    member4079() {
        return this.member4050;
    }

    member4080(enabled: boolean) {
        this.member4050 = enabled;
    }

    member4081(x?: number, z?: number): number {
        if (x === undefined && z === undefined) {
            const worldTranslation = this.node.getWorldTranslation();
            x = worldTranslation[0];
            z = worldTranslation[2];
        }
        let level = this.level;
        if (
            this.world !== null &&
            this.world.getLinkMap().isLinkBelow(Math.floor(x / MapConstants.FINE_PER_TILE), Math.floor(z / MapConstants.FINE_PER_TILE))
        ) {
            level++;
        }
        return level;
    }

    member4084(position: ArrayLike<number>, includeOffsets?: boolean) {
        const d = this.member4081(position[0], position[2]);
        if (this.world === null) {
            return -1;
        } else {
            return this.world.getHeightMap().member4086(d, position[0], position[2], true, includeOffsets);
        }
    }

    member4087(dx: number, dz: number, includeOffsets?: boolean) {
        const worldTranslation = this.node.getWorldTranslation();
        samplePosition[0] = worldTranslation[0] + dx;
        samplePosition[1] = worldTranslation[1];
        samplePosition[2] = worldTranslation[2] + dz;
        return this.member4084(samplePosition, includeOffsets) - samplePosition[1];
    }

    member4088(dx: number, dz: number, includeOffsets?: boolean) {
        const worldTranslation = this.node.getWorldTranslation();
        samplePosition[0] = worldTranslation[0] + dx;
        samplePosition[2] = worldTranslation[2] + dz;
        return this.member4084(samplePosition, includeOffsets);
    }

    member4089(position: ArrayLike<number>) {
        const c = this.member4081(position[0], position[2]);
        if (c + 1 < MapConstants.LEVELS) {
            if (this.world === null) {
                return -1;
            } else {
                return this.world.getHeightMap().member4086(c, position[0], position[2], true);
            }
        } else {
            return -1;
        }
    }

    member4090(dx: number, dz: number) {
        const worldTranslation = this.node.getWorldTranslation();
        samplePosition[0] = worldTranslation[0] + dx;
        samplePosition[1] = worldTranslation[1];
        samplePosition[2] = worldTranslation[2] + dz;
        let c = this.member4089(samplePosition);
        if (c !== -1) {
            c -= samplePosition[1];
        }
        return c;
    }

    member4091(dx: number, dz: number) {
        const worldTranslation = this.node.getWorldTranslation();
        samplePosition[0] = worldTranslation[0] + dx;
        samplePosition[2] = worldTranslation[2] + dz;
        return this.member4089(samplePosition);
    }

    getOverlayHeight() {
        const aabb = this.getAABB();
        if (aabb !== undefined) {
            return aabb.getHeight();
        } else {
            return 0;
        }
    }

    member4093(): void {
        return undefined;
    }

    member4094() {
        if (this.member4039 === 0) {
            return;
        }
        for (let c = 0; c < this.member4040.length; c++) {
            const d = this.member4040[c];
            if (d.member4095 !== undefined) {
                d.member4095.stop();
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
                const d = e.member4095.getState();
                if (d === SoundInstanceState.FINISHED) {
                    g = true;
                    SoundSystem.member4037(e.member4095);
                } else if (d === SoundInstanceState.READY) {
                    SoundSystem.member4013(e.member4095);
                }
                if (g) {
                    this.member4040[c].member4095 = undefined;
                    this.member4039--;
                }
            }
        }
    }

    member4097(d: number) {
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

    member4099(e: EntitySound, g?: number) {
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
