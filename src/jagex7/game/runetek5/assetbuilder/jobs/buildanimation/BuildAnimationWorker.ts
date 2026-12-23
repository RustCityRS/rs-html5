// 858 f.dmn (module 193)
import type { AnimationRequest } from './BuildAnimationMain';
import { Model } from '../../../../../graphics/runetek5/model/Model';
import { AnimFrame } from '../../../../../graphics/runetek5/AnimFrame';
import { AnimationManager } from '../../../../../graphics/runetek7/animation/AnimationManager';

export class BuildAnimationWorker {
    readonly name: string;

    private readonly model: Model;
    private readonly frames: AnimFrame[];
    private readonly frameDurations: number[];

    constructor(options: { request: AnimationRequest }) {
        if (
            options.request.member2234 !== undefined &&
            options.request.member2235 !== undefined &&
            options.request.member2236 !== undefined
        ) {
            this.model = new Model(undefined, undefined, options.request.member2234);
            this.frames = new Array(options.request.member2235.length);
            for (let index = 0; index < this.frames.length; index++) {
                this.frames[index] = new AnimFrame(options.request.member2235[index]);
            }
            this.frameDurations = options.request.member2236;
            this.name = '';
        } else {
            throw new Error('1840 ');
        }
    }

    member2237() {}

    member2238() {}

    service() {
        this.model.member2233();
        const animation = AnimationManager.member2144(this.frames, this.frameDurations, this.model);
        const buffers: ArrayBuffer[] = [];
        const serialized = animation.serialize(buffers);
        return {
            result: serialized,
            resultTransfers: buffers
        };
    }
}
