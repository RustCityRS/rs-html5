// 858 f.dlv, bootstrap.bpl (module 158)
import { MapConstants } from '../../../../constants/MapConstants';

export class RegionRotate {
    static regionRotateX(x: number, y: number, rotation90: number) {
        rotation90 &= 3;
        if (rotation90 === 0) {
            return x;
        } else if (rotation90 === 1) {
            return y;
        } else if (rotation90 === 2) {
            return maxTilesPerZone - x;
        } else {
            return maxTilesPerZone - y;
        }
    }

    static regionRotateZ(x: number, y: number, rotation90: number) {
        rotation90 &= 3;
        if (rotation90 === 0) {
            return y;
        } else if (rotation90 === 1) {
            return maxTilesPerZone - x;
        } else if (rotation90 === 2) {
            return maxTilesPerZone - y;
        } else {
            return x;
        }
    }

    static regionRotateFineX(x: number, y: number, rotation90: number) {
        rotation90 &= 3;
        if (rotation90 === 0) {
            return x;
        } else if (rotation90 === 1) {
            return y;
        } else if (rotation90 === 2) {
            return maxFinePerZone - x;
        } else {
            return maxFinePerZone - y;
        }
    }

    static regionRotateFineZ(x: number, y: number, rotation90: number) {
        rotation90 &= 3;
        if (rotation90 === 0) {
            return y;
        } else if (rotation90 === 1) {
            return maxFinePerZone - x;
        } else if (rotation90 === 2) {
            return maxFinePerZone - y;
        } else {
            return x;
        }
    }

    static regionRotateLocationX(x: number, y: number, rotation: number, locWidth: number, locLength: number, locRotation: number) {
        if ((locRotation & 1) === 1) {
            const tmp = locWidth;
            locWidth = locLength;
            locLength = tmp;
        }
        rotation &= 3;
        if (rotation === 0) {
            return x;
        } else if (rotation === 1) {
            return y;
        } else if (rotation === 2) {
            return maxTilesPerZone - x - (locWidth - 1);
        } else {
            return maxTilesPerZone - y - (locLength - 1);
        }
    }

    static regionRotateLocationZ(x: number, y: number, rotation: number, locWidth: number, locLength: number, locRotation: number) {
        if ((locRotation & 1) === 1) {
            const tmp = locWidth;
            locWidth = locLength;
            locLength = tmp;
        }
        rotation &= 3;
        if (rotation === 0) {
            return y;
        } else if (rotation === 1) {
            return maxTilesPerZone - x - (locWidth - 1);
        } else if (rotation === 2) {
            return maxTilesPerZone - y - (locLength - 1);
        } else {
            return x;
        }
    }
}
const maxTilesPerZone = MapConstants.TILES_PER_ZONE - 1;
const maxFinePerZone = MapConstants.FINE_PER_ZONE - 1;
