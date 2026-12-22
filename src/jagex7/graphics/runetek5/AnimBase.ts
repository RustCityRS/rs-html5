// 858 f.dga, bootstrap.bkg (module 168)
import { AnimTransformType } from './AnimTransformType';
export class AnimBase {
    member1827: number = -1;
    transformCount: number = -1;
    transformType: any = undefined;
    transformLabels: any = undefined;
    member1831: number = -1;
    constructor(d, e, c?: any) {
        if (d !== undefined && e !== undefined) {
            b.call(this, d, e);
        } else if (c !== undefined) {
            this.member1827 = c.member1827;
            this.transformCount = c.transformCount;
            this.transformType = c.transformType;
            this.transformLabels = c.transformLabels;
        } else {
            throw new Error('1564 ');
        }
    }
    serialize() {
        return this;
    }
    getTransformCount() {
        return this.transformCount;
    }
    getTransformType(c) {
        return this.transformType[c];
    }
    getTransformLabels(c) {
        return this.transformLabels[c];
    }
    member1835() {
        return this.member1831;
    }
}
var b = function (e, packet) {
    this.member1827 = e;
    this.transformCount = packet.g2();
    this.transformType = new Uint8Array(this.transformCount);
    this.transformLabels = new Array(this.transformCount);
    for (var d = 0; d < this.transformCount; d++) {
        this.transformType[d] = packet.g1();
        if (this.transformType[d] === AnimTransformType.ROTATE2) {
            this.transformType[d] = AnimTransformType.ROTATE$0;
        }
    }
    packet.setPos(packet.getPos() + this.transformCount);
    packet.setPos(packet.getPos() + this.transformCount * 2);
    for (d = 0; d < this.transformCount; d++) {
        this.transformLabels[d] = new Uint16Array(packet.gSmart1or2());
    }
    for (d = 0; d < this.transformCount; d++) {
        for (let c = 0; c < this.transformLabels[d].length; c++) {
            const g = packet.gSmart1or2();
            this.transformLabels[d][c] = g;
            if (g > this.member1831) {
                this.member1831 = g;
            }
        }
    }
};
