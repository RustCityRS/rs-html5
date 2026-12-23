// 858 bootstrap.ff (module 275)
import type { Packet } from '../../../bytepacking/Packet';
import { MapConstants } from '../../../constants/MapConstants';

interface FinePosition {
    level: number;
    position: ArrayLike<number>;
}

type FineSource = number | FinePosition | { level: number; x: number; y?: number; z: number } | { fine: FinePosition } | { packet: Packet };

/** A position in fine units. X and Z lie on the ground plane. */
export class CoordFine {
    level = -1;

    readonly position = new Float32Array(3);

    // The 858 packet decoder writes three scalar fields independently of position.
    x?: number;
    y?: number;
    z?: number;

    constructor(source?: FineSource, x?: number | Float32Array, yOrZ?: number, z?: number) {
        this.init(source, x, yOrZ, z);
    }

    init(source?: FineSource, x?: number | Float32Array, yOrZ?: number, z?: number): void {
        if (source === undefined) {
            return;
        }
        if (typeof source === 'number') {
            this.level = source;
            if (typeof x === 'number' && typeof yOrZ === 'number') {
                this.position[0] = x;
                this.position[1] = typeof z === 'number' ? yOrZ : 0;
                this.position[2] = typeof z === 'number' ? z : yOrZ;
            } else if (x instanceof Float32Array && x.length === 3) {
                this.position.set(x);
            }
        } else if ('position' in source && source.level !== undefined && source.position !== undefined) {
            this.set(source);
        } else if ('x' in source && source.level !== undefined && source.x !== undefined && source.z !== undefined) {
            this.level = source.level;
            this.position[0] = source.x;
            if (source.y !== undefined) {
                this.position[1] = source.y;
            }
            this.position[2] = source.z;
        } else if ('fine' in source && source.fine !== undefined) {
            this.set(source.fine);
        } else if ('packet' in source && source.packet !== undefined) {
            const { packet } = source;
            this.level = packet.g1();
            this.x = packet.g4s();
            this.y = packet.g4s();
            this.z = packet.g4s();
        }
    }

    set(other: FinePosition): void {
        this.level = other.level;
        this.position[0] = other.position[0];
        this.position[1] = other.position[1];
        this.position[2] = other.position[2];
    }

    distanceTo(other: FinePosition): number {
        const dx = other.position[0] - this.position[0];
        const dz = other.position[2] - this.position[2];
        return Math.sqrt(dx * dx + dz * dz);
    }

    equals(other: FinePosition): boolean {
        return (
            this.level === other.level &&
            this.position[0] === other.position[0] &&
            this.position[1] === other.position[1] &&
            this.position[2] === other.position[2]
        );
    }

    getTile(axis: number): number {
        return Math.floor(this.position[axis] / MapConstants.FINE_PER_TILE);
    }

    toString(mapSquare = false): string {
        const [x, y, z] = this.position;
        if (!mapSquare) {
            return `(${this.level},${x},${y},${z})`;
        }

        const { FINE_PER_SQUARE, FINE_PER_TILE } = MapConstants;
        // The original formatter uses Y for the second square and Z for the local tile.
        const squareX = Math.floor(x / FINE_PER_SQUARE);
        const squareY = Math.floor(y / FINE_PER_SQUARE);
        const tileX = Math.floor((x % FINE_PER_SQUARE) / FINE_PER_TILE);
        const tileZ = Math.floor((z % FINE_PER_SQUARE) / FINE_PER_TILE);
        return `(${this.level},${squareX},${squareY},${tileX},${tileZ})`;
    }

    getConstructor(): typeof CoordFine {
        return CoordFine;
    }
}
