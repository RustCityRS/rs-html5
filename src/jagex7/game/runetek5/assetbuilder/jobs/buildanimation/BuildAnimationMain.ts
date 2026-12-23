// 858 bootstrap.blz (module 234)
import type { SerializedModel as SerializedMesh } from '../../../../../graphics/runetek5/model/Model';
import type { SerializedAnimation } from '../../../../../graphics/runetek7/animation/Animation';
import type { SerializedAnimFrame } from '../../../../../graphics/runetek5/AnimFrame';

import { AssetJob } from '../../AssetJob';
import { AssetJobType } from '../../AssetJobType';
import { AssetWorkerMessage } from '../../AssetWorkerMessage';

export interface AnimationRequest {
    member2234: SerializedMesh;
    member2235: SerializedAnimFrame[];
    member2236: number[];
    loop: number;
}

export class BuildAnimationMain extends AssetJob {
    readonly mesh: SerializedMesh;
    readonly meshBuffers: ArrayBuffer[];
    readonly frames: SerializedAnimFrame[];
    readonly frameBuffers: ArrayBuffer[];
    readonly frameDurations: number[];
    readonly loop: number;

    builtAnimation: SerializedAnimation | null = null;

    constructor(
        priority: number,
        mesh: SerializedMesh,
        meshBuffers: ArrayBuffer[],
        frames: SerializedAnimFrame[],
        frameBuffers: ArrayBuffer[],
        frameDurations: number[],
        loop: number
    ) {
        super(AssetJobType.BUILD_ANIMATION, AssetWorkerMessage.BUILD_ANIMATION, priority);
        this.mesh = mesh;
        this.meshBuffers = meshBuffers;
        this.frames = frames;
        this.frameBuffers = frameBuffers;
        this.frameDurations = frameDurations;
        this.loop = loop;
    }

    runFirst(_provider?: object, _configs?: object) {
        const request: AnimationRequest = {
            member2234: this.mesh,
            member2235: this.frames,
            member2236: this.frameDurations,
            loop: this.loop
        };
        return {
            request: request,
            requestTransfers: this.meshBuffers.concat(this.frameBuffers)
        };
    }

    acceptResult(builtAnimation: SerializedAnimation) {
        this.builtAnimation = builtAnimation;
    }

    getResult() {
        return this.builtAnimation;
    }
}
