// 858 bootstrap.bvz (module 402)
import { MapConstants } from '../../../constants/MapConstants';
import { LODLevel } from './LODLevel';
import { CameraHelpers } from '../camera/CameraHelpers';
export class LODConstants {
    declare static getLODForDistance: typeof getLODForDistance;
    declare static getWorldMapLODForDistance: typeof getWorldMapLODForDistance;
    static getDistanceForMinSq() {
        return distanceForVisible * distanceForVisible;
    }
    static getDistanceForMin(_arg0?: unknown) {
        return distanceForVisible;
    }
    static member4679() {
        return x * x;
    }
    static member4680() {
        return x;
    }
    static getWorldMapDistanceForHigh() {
        return worldMapDistanceForHigh;
    }
    static getWorldMapDistanceForMedium() {
        return worldMapDistanceForMedium;
    }
    static getWorldMapDistanceForLow() {
        return worldMapDistanceForLow;
    }
    static setWorldMapDistanceForHigh(_worldMapDistanceForHigh) {
        return (worldMapDistanceForHigh = _worldMapDistanceForHigh);
    }
    static setWorldMapDistanceForMedium(_worldMapDistanceForMedium) {
        return (worldMapDistanceForMedium = _worldMapDistanceForMedium);
    }
    static setWorldMapDistanceForLow(_worldMapDistanceForLow) {
        return (worldMapDistanceForLow = _worldMapDistanceForLow);
    }
    static member4687() {
        if (u) {
            return LODLevel.WORLDMAP_MIN;
        } else {
            return level;
        }
    }
    static member4688(y) {
        level = y;
    }
    static member4689() {
        return i;
    }
    static member4690(y) {
        i = y;
    }
    static member4691(y) {
        u = y;
    }
    static getDistanceForLOD() {
        if (u) {
            return c() + MapConstants.FINE_PER_TILE * 2;
        } else if (level === LODLevel.MAX) {
            return distanceForMax + MapConstants.FINE_PER_TILE * 2;
        } else if (level === LODLevel.HIGH) {
            return distanceForHigh + MapConstants.FINE_PER_TILE * 2;
        } else if (level === LODLevel.MEDIUM) {
            return distanceForMedium + MapConstants.FINE_PER_TILE * 2;
        } else if (level === LODLevel.LOW) {
            return distanceForLow + MapConstants.FINE_PER_TILE * 2;
        } else {
            return getDistanceForMin() + MapConstants.FINE_PER_TILE * 2;
        }
    }
    static member4692(B, y, A) {
        if (u) {
            return 0;
        }
        let z;
        if (level === LODLevel.MAX) {
            z = 1;
        } else if (level === LODLevel.HIGH) {
            z = 2;
        } else if (level === LODLevel.MEDIUM) {
            z = 3;
        } else if (level === LODLevel.LOW) {
            z = 4;
        } else {
            z = 8;
        }
        return new Float32Array([A - (B * z * y) / CameraHelpers.member4670 - MapConstants.FINE_PER_TILE / 2, A]);
    }
    static getDistanceForMax() {
        return distanceForMax;
    }
    static getDistanceForHigh() {
        return distanceForHigh;
    }
    static getDistanceForMedium() {
        return distanceForMedium;
    }
    static getDistanceForLow() {
        return distanceForLow;
    }
}
var distanceForMax = MapConstants.FINE_PER_ZONE * 4;
var distanceForHigh = MapConstants.FINE_PER_ZONE * 8;
var distanceForMedium = MapConstants.FINE_PER_ZONE * 12;
var distanceForLow = MapConstants.FINE_PER_ZONE * 16;
const j = MapConstants.FINE_PER_SQUARE;
var distanceForVisible = MapConstants.FINE_PER_SQUARE * 4;
var x = MapConstants.FINE_PER_SQUARE * 30;
const getDistanceForMinSq = LODConstants.getDistanceForMinSq;
var getDistanceForMin = LODConstants.getDistanceForMin;
const d = LODConstants.member4679;
var c = LODConstants.member4680;
var worldMapDistanceForHigh = 150000;
var worldMapDistanceForMedium = 325000;
var worldMapDistanceForLow = 450000;
var level = LODLevel.MAX;
var i = -1;
var u = false;
const getLODForDistance = function (distanceSq, y?: any) {
    if (i !== -1) {
        return i;
    } else if (distanceSq < distanceForMax * distanceForMax) {
        return LODLevel.MAX;
    } else if (distanceSq < distanceForHigh * distanceForHigh) {
        return LODLevel.HIGH;
    } else if (distanceSq < distanceForMedium * distanceForMedium) {
        return LODLevel.MEDIUM;
    } else if (distanceSq < distanceForLow * distanceForLow) {
        return LODLevel.LOW;
    } else if (distanceSq < LODConstants.getDistanceForMinSq()) {
        return LODLevel.MIN;
    } else {
        return LODLevel.NONE;
    }
};
LODConstants.getLODForDistance = getLODForDistance;
const getWorldMapLODForDistance = function (distanceSq, z) {
    if (z) {
        return LODLevel.WORLDMAP_MIN;
    } else if (distanceSq < worldMapDistanceForHigh * worldMapDistanceForHigh) {
        return LODLevel.WORLDMAP_HIGH;
    } else if (distanceSq < worldMapDistanceForMedium * worldMapDistanceForMedium) {
        return LODLevel.WORLDMAP_MEDIUM;
    } else {
        return LODLevel.WORLDMAP_MIN;
    }
};
LODConstants.getWorldMapLODForDistance = getWorldMapLODForDistance;
