// 858 bootstrap.boc (module 289)
import type { LightSource } from '../../../game/runetek5/scene/entities/LightSource';

export class PointLightList {
    readonly list: LightSource[];

    count: number;

    constructor(lights: LightSource[] | undefined, capacity?: number) {
        if (lights === undefined) {
            this.list = new Array(capacity);
            this.count = 0;
        } else {
            this.list = lights;
            this.count = lights.length;
        }
    }

    getRecents() {
        return this.list;
    }

    member989() {
        return this.count;
    }

    member3617(b: number) {
        this.count = b;
    }

    member3618(b: LightSource) {
        this.list[this.count++] = b;
    }

    member3619() {
        this.count = 0;
    }
}
