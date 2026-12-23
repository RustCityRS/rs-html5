// 858 bootstrap.bev (module 499)
import type { DrawCommand } from './DrawCommand';
import type { DrawableQueue } from './DrawableQueue';

export class DrawableQueueManager {
    readonly drawableQueues: Record<number, DrawableQueue>;

    drawRenderPassType: number;
    drawSortMode: number;
    drawEyeDepth: number = 0;

    constructor(drawableQueues: Record<number, DrawableQueue>, defaultQueue: number, defaultSortMode: number) {
        this.drawableQueues = drawableQueues;
        this.drawRenderPassType = defaultQueue;
        this.drawSortMode = defaultSortMode;
    }

    member8219(renderPassType: number) {
        this.drawRenderPassType = renderPassType;
        for (const drawableQueueId in this.drawableQueues) {
            const isSame = parseInt(drawableQueueId) === renderPassType;
            this.drawableQueues[Number(drawableQueueId)].member8201(isSame);
        }
    }

    member8201(renderPassType: number, c: boolean) {
        this.drawableQueues[renderPassType].member8201(c);
    }

    member8202(renderPassType: number, c: boolean) {
        this.drawableQueues[renderPassType].member8202(c);
    }

    isDrawGathering(renderPassType: number) {
        return this.drawableQueues[renderPassType].isDrawGathering();
    }

    setDrawGathering(renderPassType: number, c: boolean) {
        this.drawableQueues[renderPassType].setDrawGathering(c);
    }

    decreaseDrawCount(renderPassType: number) {
        this.drawableQueues[renderPassType].decreaseDrawCount();
    }

    member1939() {
        return this.drawableQueues[this.drawRenderPassType].getDrawArrays(this.drawSortMode).drawCount;
    }

    append(drawable: DrawCommand) {
        this.drawableQueues[this.drawRenderPassType].getDrawArrays(this.drawSortMode).append(drawable);
    }

    append2(renderPassType: number, drawable: DrawCommand) {
        this.drawableQueues[renderPassType].getDrawArrays(this.drawSortMode).append(drawable);
    }
}
