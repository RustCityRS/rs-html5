// 858 bootstrap.hp (module 494)
import type { DrawCommand } from './DrawCommand';

export class DrawableList {
    readonly data: (DrawCommand | undefined)[];

    drawCount: number = 0;

    constructor(maxSize: number) {
        this.data = Array(maxSize);
    }

    append(b: DrawCommand) {
        this.data[this.drawCount++] = b;
    }

    member8189(c: DrawableList) {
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
