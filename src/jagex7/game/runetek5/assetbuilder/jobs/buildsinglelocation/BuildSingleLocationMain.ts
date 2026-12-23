// 858 bootstrap.xk (module 367)
import type { SerializedModel as SerializedRenderModel, ModelRT7 } from '../../../../../graphics/runetek7/model/ModelRT7';

import type { LocType, ContourHeights } from '../../../config/loctype/LocType';
import { AssetJob } from '../../AssetJob';
import { AssetJobType } from '../../AssetJobType';
import { AssetWorkerMessage } from '../../AssetWorkerMessage';
import { MapConstants } from '../../../../../constants/MapConstants';

export interface BuiltSingleLocation {
    member2374?: Float32Array;
    member4379?: Float32Array;
    member2375: SerializedRenderModel;
}

export class BuildSingleLocationMain extends AssetJob {
    readonly config: LocType;
    readonly baseConfig: LocType;
    readonly model: ModelRT7;
    readonly angle: number;
    readonly centreHeight: number;
    readonly contourHeights: ContourHeights | null;

    builtLocation: BuiltSingleLocation | null = null;

    constructor(
        priority: number,
        config: LocType,
        baseConfig: LocType,
        model: ModelRT7,
        angle: number,
        centreHeight: number,
        contourHeights: ContourHeights | null
    ) {
        super(AssetJobType.BUILD_SINGLE_LOCATION, AssetWorkerMessage.BUILD_SINGLE_LOCATION, priority);
        this.config = config;
        this.baseConfig = baseConfig;
        this.model = model;
        this.angle = angle;
        this.centreHeight = centreHeight;
        this.contourHeights = contourHeights;
    }

    runFirst(_provider?: object, _configs?: object) {
        const buffers: ArrayBuffer[] = [];
        const model = this.model.serialize(true, buffers);
        const request = {
            member2366: model,
            angle: this.angle,
            member2242: this.baseConfig.getLocWidth(this.angle) * MapConstants.FINE_PER_TILE,
            member2243: this.baseConfig.getLocLength(this.angle) * MapConstants.FINE_PER_TILE,
            hillchange_mode: this.config.getHillChangeMode(),
            hillchange_value: this.config.getHillChangeValue(),
            member2370: this.centreHeight,
            member2371: this.contourHeights
        };
        return {
            request: request,
            requestTransfers: buffers
        };
    }

    acceptResult(builtLocation: BuiltSingleLocation) {
        this.builtLocation = builtLocation;
    }

    getResult() {
        return this.builtLocation;
    }
}
