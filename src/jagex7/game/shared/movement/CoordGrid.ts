// 858 bootstrap.bnz (module 276)
import { MapConstants } from '../../../constants/MapConstants';
import { CoordFine } from './CoordFine';

interface GridPosition {
    level: number;
    x: number;
    z: number;
}

type GridSource = number | GridPosition | CoordFine | { bitPacked: number } | { fine: CoordFine } | { grid: GridPosition };

/** World tile coordinates, packed as 2 level bits and two 14-bit coordinates. */
export class CoordGrid {
    level = -1;
    x = 0;
    z = 0;

    private fine?: CoordFine;

    constructor(source?: GridSource, x?: number, z?: number) {
        this.init(source, x, z);
    }

    init(source?: GridSource, x?: number, z?: number): void {
        if (source === undefined) {
            return;
        }
        if (typeof source === 'number') {
            if (typeof x === 'number' && typeof z === 'number') {
                this.level = source;
                this.x = x;
                this.z = z;
            } else {
                this.unpack(source);
            }
        } else if (source instanceof CoordFine) {
            this.setFromFine(source);
        } else if ('x' in source && source.level !== undefined && source.x !== undefined && source.z !== undefined) {
            this.level = source.level;
            this.x = source.x;
            this.z = source.z;
        } else if ('bitPacked' in source && source.bitPacked !== undefined) {
            this.unpack(source.bitPacked);
        } else if ('fine' in source && source.fine !== undefined) {
            this.setFromFine(source.fine);
        } else if ('grid' in source && source.grid !== undefined) {
            this.level = source.grid.level;
            this.x = source.grid.x;
            this.z = source.grid.z;
        }
    }

    private unpack(packed: number): void {
        if (packed === -1) {
            this.level = -1;
            return;
        }
        this.level = (packed >>> 28) & 3;
        this.x = (packed >>> 14) & 0x3fff;
        this.z = packed & 0x3fff;
    }

    private setFromFine(source: CoordFine): void {
        this.level = source.level;
        this.x = Math.floor(source.position[0] / MapConstants.FINE_PER_TILE);
        this.z = Math.floor(source.position[2] / MapConstants.FINE_PER_TILE);
    }

    /** Reuses the same coordinate on each call. Copy it to retain an earlier result. */
    toFine(center = false): CoordFine {
        const fine = (this.fine ??= new CoordFine());
        const offset = center ? MapConstants.FINE_HALF_TILE : 0;
        fine.level = this.level;
        fine.position[0] = this.x * MapConstants.FINE_PER_TILE + offset;
        fine.position[1] = 0;
        fine.position[2] = this.z * MapConstants.FINE_PER_TILE + offset;
        return fine;
    }

    pack(): number {
        return (this.level << 28) | (this.x << 14) | this.z;
    }

    toString(): string {
        return `(x: ${this.x}, z: ${this.z}, level: ${this.level})`;
    }
}
