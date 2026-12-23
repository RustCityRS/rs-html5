// 858 bootstrap.beb (module 495)
import { DrawableList } from './DrawableList';

const DrawableGroup = {
    OPAQUE: 0,
    ALPHA_FIRST: 1,
    ALPHA_LAST: 2,
    ENUM_SIZE: 3
};

export class DrawableQueue {
    static readonly DrawableGroup = DrawableGroup;

    member8193: boolean = false;

    readonly member8194: { state: boolean[]; drawCount: number };
    readonly drawArrays: DrawableList[];
    readonly opaqueDrawList: DrawableList;
    readonly alphaFirstDrawList: DrawableList;
    readonly alphaLastDrawList: DrawableList;
    readonly opaqueSortCalls: number;
    readonly alphaFirstSortCalls: number;
    readonly alphaLastSortCalls: number;

    constructor(maxOpaque: number, maxAlphaFirst: number, maxAlphaLast: number) {
        this.member8194 = {
            state: Array(20),
            drawCount: 0
        };
        this.member8194.state[0] = true;
        this.member8194.drawCount = 1;
        this.drawArrays = Array(DrawableGroup.ENUM_SIZE);
        this.drawArrays[DrawableGroup.OPAQUE] = this.opaqueDrawList = new DrawableList(maxOpaque);
        this.drawArrays[DrawableGroup.ALPHA_FIRST] = this.alphaFirstDrawList = new DrawableList(maxAlphaFirst);
        this.drawArrays[DrawableGroup.ALPHA_LAST] = this.alphaLastDrawList = new DrawableList(maxAlphaLast);
        this.opaqueSortCalls = 0;
        this.alphaFirstSortCalls = 0;
        this.alphaLastSortCalls = 0;
        return this;
    }

    member8201(enabled?: boolean) {
        if (enabled === undefined) {
            this.member8193 = false;
        } else {
            this.member8193 = enabled;
        }
        this.member8194.state[0] = true;
        this.member8194.drawCount = 1;
    }

    member8202(d: boolean) {
        this.member8193 = d;
    }

    isDrawGathering() {
        return this.member8193 && this.member8194.state[this.member8194.drawCount - 1];
    }

    setDrawGathering(d: boolean) {
        this.member8194.state[this.member8194.drawCount] = d && this.member8194.state[this.member8194.drawCount - 1];
        this.member8194.drawCount++;
    }

    decreaseDrawCount() {
        --this.member8194.drawCount;
    }

    clearAllGroups() {
        for (let group = 0; group < DrawableGroup.ENUM_SIZE; ++group) {
            this.drawArrays[group].reset();
        }
    }

    getDrawArrays(group: number) {
        return this.drawArrays[group];
    }

    member8205() {
        let d = '';
        d += 'opaque: ' + this.drawArrays[DrawableGroup.OPAQUE].drawCount + ' ';
        d += 'alpha first: ' + this.drawArrays[DrawableGroup.ALPHA_FIRST].drawCount + ' ';
        d += 'alpha last: ' + this.drawArrays[DrawableGroup.ALPHA_LAST].drawCount + ' ';
        d += '[opaque sort calls: ' + this.opaqueSortCalls + ' ';
        d += 'alpha first sort calls: ' + this.alphaFirstSortCalls + ' ';
        d += 'alpha last sort calls: ' + this.alphaLastSortCalls + '] ';
        return d;
    }
}
