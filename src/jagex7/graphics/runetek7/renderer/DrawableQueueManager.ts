// 858 bootstrap.bev (module 499)
export class DrawableQueueManager {
    declare drawableQueues: any;
    declare drawRenderPassType: any;
    declare drawSortMode: any;
    declare drawEyeDepth: number;
    constructor(drawableQueues, defaultQueue, defaultSortMode) {
        this.drawableQueues = drawableQueues;
        this.drawRenderPassType = defaultQueue;
        this.drawSortMode = defaultSortMode;
        this.drawEyeDepth = 0;
    }
    member8219(renderPassType) {
        this.drawRenderPassType = renderPassType;
        for (let drawableQueueId in this.drawableQueues) {
            const isSame = parseInt(drawableQueueId) === renderPassType;
            this.drawableQueues[drawableQueueId].member8201(isSame);
        }
    }
    member8201(renderPassType, c) {
        this.drawableQueues[renderPassType].member8201(c);
    }
    member8202(renderPassType, c) {
        this.drawableQueues[renderPassType].member8202(c);
    }
    isDrawGathering(renderPassType) {
        return this.drawableQueues[renderPassType].isDrawGathering();
    }
    setDrawGathering(renderPassType, c) {
        this.drawableQueues[renderPassType].setDrawGathering(c);
    }
    decreaseDrawCount(renderPassType) {
        this.drawableQueues[renderPassType].decreaseDrawCount();
    }
    member1939() {
        return this.drawableQueues[this.drawRenderPassType].getDrawArrays(this.drawSortMode).drawCount;
    }
    append(drawable) {
        this.drawableQueues[this.drawRenderPassType].getDrawArrays(this.drawSortMode).append(drawable);
    }
    append2(renderPassType, drawable) {
        this.drawableQueues[renderPassType].getDrawArrays(this.drawSortMode).append(drawable);
    }
}
