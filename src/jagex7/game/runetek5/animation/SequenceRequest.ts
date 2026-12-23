// 858 bootstrap.bfg (module 368)
export class SequenceRequest {
    readonly member4224: number;

    member2895?: Float32Array;
    member4225: boolean = true;

    constructor(layer: number, weights?: Float32Array) {
        this.member4224 = layer;
        this.member2895 = weights;
    }

    member4226() {
        return this.member4224;
    }

    member2894() {
        if (this.member4225) {
            return this.member2895;
        } else {
            return undefined;
        }
    }

    member4227(weights: Float32Array | undefined) {
        this.member2895 = weights;
    }

    member4228(enabled: boolean) {
        this.member4225 = enabled;
    }
}
