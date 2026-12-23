// 858 bootstrap.lo (module 492)
import type { MapSquare } from './entities/MapSquare';
import type { HeightMapData } from './HeightMap';
import { MapConstants } from '../../../constants/MapConstants';
import { LinkMapConstants } from './LinkMapConstants';

export class LinkMap {
    private readonly squares: (MapSquare | undefined)[][] | null;
    private readonly squaresMinX: number;
    private readonly squaresMaxX: number;
    private readonly squaresMinZ: number;
    private readonly squaresMaxZ: number;

    constructor(heightMap: HeightMapData) {
        this.squares = heightMap.squares;
        this.squaresMinX = heightMap.squaresMinX;
        this.squaresMaxX = heightMap.squaresMaxX;
        this.squaresMinZ = heightMap.squaresMinZ;
        this.squaresMaxZ = heightMap.squaresMaxZ;
    }

    isLinkBelow(gridX: number, gridZ: number) {
        const tileLinks = this.getTileLink(1, gridX, gridZ);
        return tileLinks !== -1 && (tileLinks & LinkMapConstants.LINK_BELOW) !== 0;
    }

    isRemoveRoofs(decodedLevel: number, gridX: number, gridZ: number) {
        const tileLinks = this.getTileLink(decodedLevel, gridX, gridZ);
        return tileLinks !== -1 && (tileLinks & LinkMapConstants.REMOVE_ROOFS) !== 0;
    }

    isVisibleFrom(currentLevel: number, level: number, gridX: number, gridZ: number) {
        const tileLinks = this.getTileLink(level, gridX, gridZ);
        if (tileLinks === -1) {
            return true;
        }
        if ((tileLinks & LinkMapConstants.VISIBLE_BELOW) !== 0) {
            return currentLevel === 0;
        } else if (level > 0 && (tileLinks & LinkMapConstants.LINK_BELOW) !== 0) {
            return level - 1 === currentLevel;
        } else {
            return true;
        }
    }

    getTileLink(level: number, gridX: number, gridZ: number) {
        const squareX = Math.floor(gridX / MapConstants.TILES_PER_SQUARE);
        if (squareX < this.squaresMinX || squareX > this.squaresMaxX) {
            return -1;
        }
        const squareZ = Math.floor(gridZ / MapConstants.TILES_PER_SQUARE);
        if (squareZ < this.squaresMinZ || squareZ > this.squaresMaxZ) {
            return -1;
        }
        const square = this.squares[squareX - this.squaresMinX][squareZ - this.squaresMinZ];
        if (square === undefined) {
            return -1;
        } else {
            return square.getTileLink(level, gridX % MapConstants.TILES_PER_SQUARE, gridZ % MapConstants.TILES_PER_SQUARE);
        }
    }
}
