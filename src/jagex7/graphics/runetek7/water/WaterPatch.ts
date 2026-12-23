// 858 f.doc, bootstrap.bkq (module 195)
import type { WaterType } from '../../../game/runetek5/config/watertype/WaterType';

export interface WaterGeometry {
    origin: Float32Array;
    width: number;
    length: number;
    rotation: Float32Array;
    depth: number;
    flowX: number;
    flowZ: number;
    flowRotation: Float32Array;
}

// The worker receives plain data through structured cloning.
export class WaterPatch implements WaterGeometry {
    readonly gridSize = 150;
    readonly origin: Float32Array;
    readonly width: number;
    readonly length: number;
    readonly rotation: Float32Array;
    readonly depth: number;
    readonly flowX: number;
    readonly flowZ: number;
    readonly flowRotation: Float32Array;
    readonly material: Omit<WaterType, 'decode'>;

    constructor(geometry: WaterGeometry, type: WaterType) {
        this.origin = geometry.origin;
        this.width = geometry.width;
        this.length = geometry.length;
        this.rotation = geometry.rotation;
        this.depth = geometry.depth;
        this.flowX = geometry.flowX;
        this.flowZ = geometry.flowZ;
        this.flowRotation = geometry.flowRotation;
        this.material = { ...type };
    }
}
