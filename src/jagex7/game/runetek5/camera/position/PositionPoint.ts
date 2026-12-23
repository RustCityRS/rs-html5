// 858 bootstrap.bdb (module 576)
import type { LinkMap } from '../../scene/LinkMap';
import type { HeightMap } from '../../scene/HeightMap';
import type { Packet } from '../../../../bytepacking/Packet';
import type { CoordFine } from '../../../shared/movement/CoordFine';
import type { Vector } from '../Camera';
import { vec3 } from '../../../../glMatrix/vec3';
import { MapConstants } from '../../../../constants/MapConstants';

export class PositionPoint {
    private initialized: boolean = false;

    private readonly position: Float32Array<ArrayBuffer>;
    private readonly targetPosition: Float32Array<ArrayBuffer>;

    private level: number = -1;

    private readonly velocity: Float32Array<ArrayBuffer>;
    private readonly positionScratch: Float32Array<ArrayBuffer>;

    private collideTerrain: boolean = false;

    constructor() {
        this.position = vec3.create();
        this.targetPosition = vec3.create();
        this.velocity = vec3.create();
        this.positionScratch = vec3.create();
    }

    getPositionAnchor(n: Vector) {
        vec3.set(this.position, n);
    }

    getPositionTarget(n: Float32Array) {
        vec3.set(this.targetPosition, n);
    }

    setTerrainCollision(n: boolean) {
        this.collideTerrain = n;
    }

    getPositionMotion() {
        if (!this.ready()) {
            return undefined;
        }
        return {
            position: this.position,
            positionTarget: this.targetPosition,
            velocity: this.velocity
        };
    }

    setDestination(n: CoordFine) {
        this.initialized = true;
        vec3.set(n.position, this.targetPosition);
        if (this.level === -1) {
            vec3.set(n.position, this.position);
            vec3.identity(this.velocity);
        }
        this.level = n.level;
    }

    getPosition(n: Vector) {
        vec3.set(this.position, n);
    }

    getPositionCoord(n: CoordFine) {
        n.level = this.level;
        this.getPosition(n.position);
    }

    stop() {
        vec3.set(this.position, this.targetPosition);
        vec3.identity(this.velocity);
    }

    ready() {
        return this.initialized;
    }

    adjustForTerrain(q: HeightMap | undefined, o: LinkMap | undefined, n: boolean, t: boolean): void {
        if (!this.ready() || !this.collideTerrain) {
            return;
        }
        if (q === undefined) {
            return;
        }
        if (!n) {
            return;
        }
        this.getPositionTarget(this.positionScratch);
        let s = this.level;
        if (o.isLinkBelow(this.positionScratch[0] >> MapConstants.TILE_BITS, this.positionScratch[2] >> MapConstants.TILE_BITS)) {
            s = this.level + 1;
        }
        let r = q.member4086(s, this.positionScratch[0], this.positionScratch[2], true, t);
        if (r === -1) {
            return undefined;
        }
        r += MapConstants.FINE_PER_TILE;
        if (this.positionScratch[1] < r) {
            this.targetPosition[1] = r;
        }
    }

    decode(n: Packet) {
        this.initialized = true;
        n.gFloatArray(this.targetPosition);
    }
}
