// 858 f.dxs, g.fdh, bootstrap.bra (module 83)
import type { DrawCommand } from './DrawCommand';
import { DrawCommandType } from './DrawCommandType';

export class DrawCommandPool {
    static init() {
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

    static clearPool(type: number) {
        buckets[type].poolSize = 0;
    }

    static allocate<T extends DrawCommand>(type: number, createFunction: () => T): T {
        const bucket = buckets[type] as CommandPool<T>;
        if (bucket.poolSize < bucket.size) {
            return bucket.data[bucket.poolSize++];
        }
        bucket.data[bucket.size++] = createFunction();
        return bucket.data[bucket.poolSize++];
    }
}
interface CommandPool<T extends DrawCommand> {
    data: T[];
    size: number;
    poolSize: number;
}
const buckets = new Array<CommandPool<DrawCommand>>(DrawCommandType.DRAW_COMMAND_TYPE_COUNT);
