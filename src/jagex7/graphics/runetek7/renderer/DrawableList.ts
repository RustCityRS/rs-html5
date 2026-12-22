// 858 bootstrap.hp (module 494)
export class DrawableList {
    declare data: any;
    declare drawCount: number;
    constructor(maxSize) {
        this.data = Array(maxSize);
        this.drawCount = 0;
    }
    append(b) {
        this.data[this.drawCount++] = b;
    }
    member8189(c) {
        for (let b = 0; b < c.drawCount; ++b) {
            this.data[this.drawCount++] = c.data[b];
        }
    }
    reset() {
        for (let b = 0; b < this.drawCount; ++b) {
            this.data[b] = undefined;
        }
        this.drawCount = 0;
    }
    member8190() {
        for (let c = 0; c < this.drawCount; ++c) {
            for (let b = 0; b < c; ++b) {}
        }
    }
}
