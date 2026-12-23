// 858 bootstrap.bjx (module 386)
import type { WaterPatch } from '../../../../../graphics/runetek7/water/WaterPatch';
import type { SerializedWaterPatch } from '../../../../../graphics/runetek7/water/WaterPatchRenderer';

import { AssetJob } from '../../AssetJob';
import { AssetJobType } from '../../AssetJobType';
import { AssetWorkerMessage } from '../../AssetWorkerMessage';

export interface BuiltWater {
    patchData: SerializedWaterPatch;
}

export class BuildWaterMain extends AssetJob {
    readonly squareX: number;
    readonly squareZ: number;
    readonly requestedLod: number;
    readonly waterPatches: WaterPatch[];
    readonly tileHeights: Float32Array[];
    readonly tilesPerSquare: number;

    builtWater: BuiltWater[] | null = null;

    constructor(
        priority: number,
        squareX: number,
        squareZ: number,
        requestedLod: number,
        waterPatches: WaterPatch[],
        tileHeights: Float32Array[],
        tilesPerSquare: number
    ) {
        super(AssetJobType.BUILD_WATER, AssetWorkerMessage.BUILD_WATER, priority);
        this.squareX = squareX;
        this.squareZ = squareZ;
        this.requestedLod = requestedLod;
        this.waterPatches = waterPatches;
        this.tileHeights = tileHeights;
        this.tilesPerSquare = tilesPerSquare;
    }

    runFirst(_provider?: object, _configs?: object) {
        const request = {
            requestedLod: this.requestedLod,
            waterPatches: this.waterPatches,
            tileHeights: this.tileHeights,
            tilesPerSquare: this.tilesPerSquare
        };
        const buffers: ArrayBuffer[] = [];
        return {
            request: request,
            requestTransfers: buffers
        };
    }

    acceptResult(builtWater: BuiltWater[]) {
        this.builtWater = builtWater;
    }

    getResult() {
        return this.builtWater;
    }
}
