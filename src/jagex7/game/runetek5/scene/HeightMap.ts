// 858 bootstrap.bpz (module 497)
import { MapConstants } from '../../../constants/MapConstants';
import { mat4 } from '../../../glMatrix/mat4';
import { vec3 } from '../../../glMatrix/vec3';
import type { AABB } from '../../../math/primitives/AABB';
import type { MapSquare } from './entities/MapSquare';

export interface HeightMapData {
    squares: (MapSquare | undefined)[][];
    squaresMinX: number;
    squaresMaxX: number;
    squaresMinZ: number;
    squaresMaxZ: number;
}

export class HeightMap {
    private readonly squares: (MapSquare | undefined)[][];
    private readonly squaresMinX: number;
    private readonly squaresMaxX: number;
    private readonly squaresMinZ: number;
    private readonly squaresMaxZ: number;

    private localFineX = 0;
    private localFineZ = 0;

    private readonly axisX = new Float32Array(3);
    private readonly normal = new Float32Array(3);
    private readonly axisZ = new Float32Array(3);

    constructor(data: HeightMapData) {
        this.squares = data.squares;
        this.squaresMinX = data.squaresMinX;
        this.squaresMaxX = data.squaresMaxX;
        this.squaresMinZ = data.squaresMinZ;
        this.squaresMaxZ = data.squaresMaxZ;
        if (
            this.squares === undefined ||
            this.squaresMinX === undefined ||
            this.squaresMaxX === undefined ||
            this.squaresMinZ === undefined ||
            this.squaresMaxZ === undefined
        ) {
            throw new Error('1335 ');
        }
    }

    member4646(level: number, tileX: number, tileZ: number, underwater: boolean, includeOffsets?: boolean) {
        return this.member4086(level, tileX * MapConstants.FINE_PER_TILE, tileZ * MapConstants.FINE_PER_TILE, underwater, includeOffsets);
    }

    getFineWaterDepth(level: number, fineX: number, fineZ: number): number {
        const square = this.findSquare(fineX, fineZ);
        return square === undefined ? -1 : square.getFineWaterDepth(level, this.localFineX, this.localFineZ);
    }

    getHeightMap(level: number, tileX: number, tileZ: number) {
        const squareX = Math.floor((tileX * MapConstants.FINE_PER_TILE) / MapConstants.FINE_PER_SQUARE);
        const squareZ = Math.floor((tileZ * MapConstants.FINE_PER_TILE) / MapConstants.FINE_PER_SQUARE);
        if (squareX < this.squaresMinX || squareX > this.squaresMaxX || squareZ < this.squaresMinZ || squareZ > this.squaresMaxZ) {
            return null;
        }
        const square = this.squares[squareX - this.squaresMinX][squareZ - this.squaresMinZ];
        return square === undefined ? null : square.getHeightMap(level);
    }

    member8211(level: number, bounds: AABB, transform: Float32Array, underwater: boolean, _unused?: boolean) {
        const max = bounds.getMaxPoint();
        const min = bounds.getMinPoint();
        vec3.set(min, this.normal);
        if (!this.samplePoint(this.normal, transform, level, underwater)) {
            return false;
        }
        this.axisZ[0] = min[0];
        this.axisZ[1] = min[1];
        this.axisZ[2] = max[2];
        if (!this.samplePoint(this.axisZ, transform, level, underwater)) {
            return false;
        }
        this.axisX[0] = max[0];
        this.axisX[1] = min[1];
        this.axisX[2] = min[2];
        if (!this.samplePoint(this.axisX, transform, level, underwater)) {
            return false;
        }

        vec3.subtract(this.axisX, this.normal, this.axisX);
        vec3.subtract(this.axisZ, this.normal, this.axisZ);
        vec3.cross(this.axisZ, this.axisX, this.normal);
        vec3.normalize(this.axisX);
        vec3.normalize(this.normal);
        vec3.normalize(this.axisZ);
        transform[0] = this.axisX[0];
        transform[1] = this.axisX[1];
        transform[2] = this.axisX[2];
        transform[3] = 0;
        transform[4] = this.normal[0];
        transform[5] = this.normal[1];
        transform[6] = this.normal[2];
        transform[7] = 0;
        transform[8] = this.axisZ[0];
        transform[9] = this.axisZ[1];
        transform[10] = this.axisZ[2];
        transform[11] = 0;
        return true;
    }

    member4133(level: number, x: number, z: number, width: number, length: number, height: number) {
        this.updateOffsets('member4133', level, x, z, width, length, height);
    }

    member4134(level: number, x: number, z: number, width: number, length: number, height: number) {
        this.updateOffsets('member4134', level, x, z, width, length, height);
    }

    member4086(level: number, fineX: number, fineZ: number, underwater: boolean, includeOffsets?: boolean): number {
        const square = this.findSquare(fineX, fineZ);
        return square === undefined ? -1 : square.member4086(level, this.localFineX, this.localFineZ, underwater, includeOffsets);
    }

    private findSquare(fineX: number, fineZ: number): MapSquare | undefined {
        const size = MapConstants.FINE_PER_SQUARE;
        let squareX = Math.floor(fineX / size);
        let squareZ = Math.floor(fineZ / size);
        this.localFineX = fineX % size;
        this.localFineZ = fineZ % size;
        let outside = false;
        if (squareX > this.squaresMaxX) {
            outside = true;
            squareX--;
            this.localFineX = size;
        } else if (squareX < this.squaresMinX) {
            outside = true;
            squareX++;
            this.localFineX = -1;
        }
        if (squareZ > this.squaresMaxZ) {
            outside = true;
            squareZ--;
            this.localFineZ = size;
        } else if (squareZ < this.squaresMinZ) {
            outside = true;
            squareZ++;
            this.localFineZ = -1;
        }
        if (!outside) {
            const terrain = this.squares[squareX - this.squaresMinX][squareZ - this.squaresMinZ]?.getTerrain();
            if (terrain === undefined || (terrain !== null && terrain.member4650())) {
                if (this.localFineX === 0) {
                    squareX--;
                    this.localFineX = size;
                } else if (this.localFineX === size - 1) {
                    squareX++;
                    this.localFineX = -1;
                }
                if (this.localFineZ === 0) {
                    squareZ--;
                    this.localFineZ = size;
                } else if (this.localFineZ === size - 1) {
                    squareZ++;
                    this.localFineZ = -1;
                }
            }
        }
        return this.squares[squareX - this.squaresMinX]?.[squareZ - this.squaresMinZ];
    }

    private samplePoint(point: Float32Array, transform: Float32Array, level: number, underwater: boolean): boolean {
        mat4.multiplyVec3(transform, point);
        point[1] = this.member4086(level, point[0], point[2], underwater);
        return point[1] !== -1;
    }

    private updateOffsets(
        method: 'member4133' | 'member4134',
        level: number,
        x: number,
        z: number,
        width: number,
        length: number,
        height: number
    ): void {
        const squareX = Math.floor((x * MapConstants.FINE_PER_TILE) / MapConstants.FINE_PER_SQUARE);
        const squareZ = Math.floor((z * MapConstants.FINE_PER_TILE) / MapConstants.FINE_PER_SQUARE);
        if (squareX < this.squaresMinX || squareX > this.squaresMaxX || squareZ < this.squaresMinZ || squareZ > this.squaresMaxZ) {
            return;
        }

        const size = MapConstants.TILES_PER_SQUARE;
        const localX = x - squareX * size;
        const localZ = z - squareZ * size;
        const endX = x + width - squareX * size;
        const endZ = z + length - squareZ * size;
        const ix = squareX - this.squaresMinX;
        const iz = squareZ - this.squaresMinZ;

        this.squares[ix][iz]?.[method](level, localX, localZ, width, length, height);
        const east = endX >= size && squareX + 1 <= this.squaresMaxX ? this.squares[ix + 1][iz] : undefined;
        east?.[method](level, 0, z % size, endX - size, length, height);
        const north = endZ >= size && squareZ + 1 <= this.squaresMaxZ ? this.squares[ix][iz + 1] : undefined;
        north?.[method](level, x % size, 0, width, endZ - size, height);
        if (east !== undefined && north !== undefined) {
            this.squares[ix + 1][iz + 1]?.[method](level, 0, 0, endX - size, endZ - size, height);
        }
    }
}
