// 858 bootstrap.bvz (module 402)
import { MapConstants } from '../../../constants/MapConstants';
import { LODLevel } from './LODLevel';
import { CameraHelpers } from '../camera/CameraHelpers';

export class LODConstants {
    static getLODForDistance(distanceSq: number, _height?: number) {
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
    }

    static getWorldMapLODForDistance(distanceSq: number, z: boolean) {
        if (z) {
            return LODLevel.WORLDMAP_MIN;
        } else if (distanceSq < worldMapDistanceForHigh * worldMapDistanceForHigh) {
            return LODLevel.WORLDMAP_HIGH;
        } else if (distanceSq < worldMapDistanceForMedium * worldMapDistanceForMedium) {
            return LODLevel.WORLDMAP_MEDIUM;
        } else {
            return LODLevel.WORLDMAP_MIN;
        }
    }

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

    static setWorldMapDistanceForHigh(_worldMapDistanceForHigh: number) {
        return (worldMapDistanceForHigh = _worldMapDistanceForHigh);
    }

    static setWorldMapDistanceForMedium(_worldMapDistanceForMedium: number) {
        return (worldMapDistanceForMedium = _worldMapDistanceForMedium);
    }

    static setWorldMapDistanceForLow(_worldMapDistanceForLow: number) {
        return (worldMapDistanceForLow = _worldMapDistanceForLow);
    }

    static member4687() {
        if (u) {
            return LODLevel.WORLDMAP_MIN;
        } else {
            return level;
        }
    }

    static member4688(y: number) {
        level = y;
    }

    static member4689() {
        return i;
    }

    static member4690(y: number) {
        i = y;
    }

    static member4691(y: boolean) {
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

    static member4692(B: number, y: number, A: number) {
        if (u) {
            return 0;
        }
        let z: number;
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
        return new Float32Array([A - (B * z * y) / CameraHelpers.DEFAULT_NEAR - MapConstants.FINE_PER_TILE / 2, A]);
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
const distanceForMax = MapConstants.FINE_PER_ZONE * 4;
const distanceForHigh = MapConstants.FINE_PER_ZONE * 8;
const distanceForMedium = MapConstants.FINE_PER_ZONE * 12;
const distanceForLow = MapConstants.FINE_PER_ZONE * 16;

const distanceForVisible = MapConstants.FINE_PER_SQUARE * 4;
const x = MapConstants.FINE_PER_SQUARE * 30;

const getDistanceForMin = LODConstants.getDistanceForMin;

const c = LODConstants.member4680;
let worldMapDistanceForHigh = 150000;
let worldMapDistanceForMedium = 325000;
let worldMapDistanceForLow = 450000;
let level = LODLevel.MAX;
let i = -1;
let u = false;
