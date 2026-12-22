// 858 f.dlv, bootstrap.bpl (module 158)
import { MapConstants } from '../../../../constants/MapConstants';
export class RegionRotate {
    static regionRotateX(x, y, rotation90) {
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
    static regionRotateZ(x, y, rotation90) {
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
    static regionRotateFineX(x, y, rotation90) {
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
    static regionRotateFineZ(x, y, rotation90) {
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
    static regionRotateLocationX(x, y, rotation, locWidth, locLength, locRotation) {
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
    static regionRotateLocationZ(x, y, rotation, locWidth, locLength, locRotation) {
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
var maxTilesPerZone = MapConstants.TILES_PER_ZONE - 1;
var maxFinePerZone = MapConstants.FINE_PER_ZONE - 1;
