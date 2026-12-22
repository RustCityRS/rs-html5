// 858 bootstrap.lo (module 492)
import { MapConstants } from '../../../constants/MapConstants';
import { LinkMapConstants } from './LinkMapConstants';
export function LinkMap(e) {
    const LinkMap = {} as {
        getTileLink: typeof getTileLink;
        isLinkBelow: (gridX?: any, gridZ?: any) => boolean;
        isRemoveRoofs: (decodedLevel?: any, gridX?: any, gridZ?: any) => boolean;
        isVisibleFrom: (currentLevel?: any, level?: any, gridX?: any, gridZ?: any) => boolean;
    };
    let squares = null;
    let squaresMinX, squaresMaxX;
    let squaresMinZ, squaresMaxZ;
    if (
        e.squares !== undefined &&
        e.squaresMinX !== undefined &&
        e.squaresMaxX !== undefined &&
        e.squaresMinZ !== undefined &&
        e.squaresMaxZ !== undefined
    ) {
        squares = e.squares;
        squaresMinX = e.squaresMinX;
        squaresMaxX = e.squaresMaxX;
        squaresMinZ = e.squaresMinZ;
        squaresMaxZ = e.squaresMaxZ;
    } else {
        throw new Error('1279 ');
    }
    const getTileLink = function (level, gridX, gridZ) {
        const squareX = Math.floor(gridX / MapConstants.TILES_PER_SQUARE);
        if (squareX < squaresMinX || squareX > squaresMaxX) {
            return -1;
        }
        const squareZ = Math.floor(gridZ / MapConstants.TILES_PER_SQUARE);
        if (squareZ < squaresMinZ || squareZ > squaresMaxZ) {
            return -1;
        }
        const square = squares[squareX - squaresMinX][squareZ - squaresMinZ];
        if (square === undefined) {
            return -1;
        } else {
            return square.getTileLink(level, gridX % MapConstants.TILES_PER_SQUARE, gridZ % MapConstants.TILES_PER_SQUARE);
        }
    };
    LinkMap.getTileLink = getTileLink;
    LinkMap.isLinkBelow = function (gridX, gridZ) {
        const tileLinks = getTileLink(1, gridX, gridZ);
        return tileLinks !== -1 && (tileLinks & LinkMapConstants.LINK_BELOW) !== 0;
    };
    LinkMap.isRemoveRoofs = function (decodedLevel, gridX, gridZ) {
        const tileLinks = getTileLink(decodedLevel, gridX, gridZ);
        return tileLinks !== -1 && (tileLinks & LinkMapConstants.REMOVE_ROOFS) !== 0;
    };
    LinkMap.isVisibleFrom = function (currentLevel, level, gridX, gridZ) {
        const tileLinks = getTileLink(level, gridX, gridZ);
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
    };
    e = undefined;
    return LinkMap;
}
