// 858 f.dxs, g.fdh, bootstrap.bra (module 83)
import { DrawCommandType } from './DrawCommandType';
export class DrawCommandPool {
    static init(d?: any) {
        for (let c = 0; c < buckets.length; c++) {
            buckets[c] = {
                data: new Array(),
                size: 0,
                poolSize: 0
            };
        }
    }
    static resetPool() {}
    static member617() {
        for (let type = 0; type < buckets.length; type++) {
            buckets[type].poolSize = 0;
        }
    }
    static clearPool(type) {
        buckets[type].poolSize = 0;
    }
    static allocate(type, createFunction) {
        const bucket = buckets[type];
        if (bucket.poolSize < bucket.size) {
            return bucket.data[bucket.poolSize++];
        }
        bucket.data[bucket.size++] = createFunction();
        return bucket.data[bucket.poolSize++];
    }
}
var buckets = new Array(DrawCommandType.DRAW_COMMAND_TYPE_COUNT);
