// 858 bootstrap.yt (module 503)
import type { Packet } from '../../../bytepacking/Packet';

export class StockmarketListing {
    private status: number;
    private type: number;

    private readonly objectId: number;
    private readonly price: number;
    private readonly count: number;
    private readonly completedCount: number;
    private readonly completedGold: number;

    constructor(options: { member8288?: boolean; data?: Packet }) {
        if (options.member8288 === true) {
            this.status = 0;
            this.type = 0;
            this.objectId = 0;
            this.price = 0;
            this.count = 0;
            this.completedCount = 0;
            this.completedGold = 0;
        } else if (options.data !== undefined) {
            const m = options.data.g1s();
            this.status = m & 7;
            this.type = m >> 3;
            this.objectId = options.data.g2();
            this.price = options.data.g4();
            this.count = options.data.g4();
            this.completedCount = options.data.g4();
            this.completedGold = options.data.g4();
        } else {
            throw new Error('1407 ');
        }
    }

    member8279() {
        return this.status;
    }

    member8280(n: number) {
        this.status = n;
    }

    member8281() {
        return this.type;
    }

    member8282(n: number) {
        this.type = n;
    }

    member8283() {
        return this.objectId;
    }

    member8284() {
        return this.price;
    }

    member8285() {
        return this.count;
    }

    member8286() {
        return this.completedCount;
    }

    member8287() {
        return this.completedGold;
    }
}
