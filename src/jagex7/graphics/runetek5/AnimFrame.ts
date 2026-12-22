// 858 f.deu, bootstrap.bns (module 169)
import { AnimBase } from './AnimBase';
import { Packet } from '../../bytepacking/Packet';
import { AnimTransformType } from './AnimTransformType';
export class AnimFrame {
    transformCount: number = 0;
    transformData: any = undefined;
    modifiesAlpha: boolean = false;
    modifiesColour: boolean = false;
    modifiesBillboard: boolean = false;
    declare base: AnimBase;
    constructor(d, e, c?: any) {
        if (d !== undefined && e !== undefined) {
            a.call(this, d, e);
        } else if (c !== undefined) {
            this.base = new AnimBase(undefined, undefined, c.member1841);
            this.transformCount = c.transformCount;
            this.transformData = c.transformData;
            this.modifiesAlpha = c.modifiesAlpha;
            this.modifiesColour = c.modifiesColour;
            this.modifiesBillboard = c.modifiesBillboard;
        } else {
            throw new Error('904 ');
        }
    }
    getBase() {
        return this.base;
    }
    isModifiesAlpha() {
        return this.modifiesAlpha;
    }
    getTransformCount() {
        return this.transformData.length / 6;
    }
    getTransformIndex(c) {
        return this.transformData[c * 6 + 0];
    }
    getTransformX(c) {
        return this.transformData[c * 6 + 1];
    }
    getTransformY(c) {
        return this.transformData[c * 6 + 2];
    }
    getTransformZ(c) {
        return this.transformData[c * 6 + 3];
    }
    getTransformTweenFlags(c) {
        return this.transformData[c * 6 + 4];
    }
    getTransformParentOrigin(c) {
        return this.transformData[c * 6 + 5];
    }
    serialize(d) {
        const c = new Int32Array(this.transformData.buffer.slice(0));
        d.push(c.buffer);
        return {
            member1841: this.base.serialize(),
            transformCount: this.transformCount,
            transformData: c,
            member1850: this.modifiesAlpha,
            member1851: this.modifiesColour,
            modifiesBillboard: this.modifiesBillboard
        };
    }
}
var a = function (base, packet) {
    this.base = base;
    const j = packet.g1();
    const v = packet.g2();
    const transformCount = packet.g2();
    for (let d = 0; d < transformCount; d++) {
        if (packet.g1() > 0) {
            this.transformCount++;
        }
    }
    packet.setPos(5);
    this.transformData = new Int32Array(this.transformCount * 6);
    this.transformCount = 0;
    const g = new Packet(undefined, packet.getData());
    g.setPos(packet.getPos() + transformCount);
    let transformOrigin = -1,
        highestTransformOrigin = -1;
    for (let transformIndex = 0; transformIndex < transformCount; transformIndex++) {
        const transformType = this.base.getTransformType(transformIndex);
        if (transformType === AnimTransformType.ORIGIN) {
            transformOrigin = transformIndex;
        }
        const k = packet.g1();
        if (k > 0) {
            if (transformType === AnimTransformType.ORIGIN) {
                highestTransformOrigin = transformIndex;
            }
            let o = 0;
            var transformX, transformY, transformZ;
            if (transformType === AnimTransformType.SCALE || transformType === AnimTransformType.BILLBOARD_SCALE) {
                o = 128;
            }
            if (j >= 2 && transformType === AnimTransformType.COLOUR) {
                if ((k & 1) !== 0) {
                    g.gSmart1or2s();
                    transformX = g.gSmart1or2s();
                } else {
                    transformX = o;
                }
                if ((k & 2) !== 0) {
                    g.gSmart1or2s();
                    transformY = g.gSmart1or2s();
                } else {
                    transformY = o;
                }
                if ((k & 4) !== 0) {
                    g.gSmart1or2s();
                    transformZ = g.gSmart1or2s();
                } else {
                    transformZ = o;
                }
            } else {
                if ((k & 1) !== 0) {
                    transformX = g.gSmart1or2s();
                } else {
                    transformX = o;
                }
                if ((k & 2) !== 0) {
                    transformY = g.gSmart1or2s();
                } else {
                    transformY = o;
                }
                if ((k & 4) !== 0) {
                    transformZ = g.gSmart1or2s();
                } else {
                    transformZ = o;
                }
            }
            const tweenFlags = (k >>> 3) & 3;
            if (transformType === AnimTransformType.ROTATE$0) {
                transformX = (-transformX << 2) & 16383;
                transformY = (transformY << 2) & 16383;
                transformZ = (transformZ << 2) & 16383;
            } else if (transformType === AnimTransformType.BILLBOARD_ROTATE) {
                transformX = -transformX / 8;
                transformY = transformY / 8;
                transformZ = transformZ / 8;
            } else if (transformType === AnimTransformType.TRANSLATE || transformType === AnimTransformType.ORIGIN) {
                transformY = -transformY;
            }
            let parentOrigin = -1;
            if (
                transformType === AnimTransformType.TRANSLATE ||
                transformType === AnimTransformType.ROTATE$0 ||
                transformType === AnimTransformType.SCALE
            ) {
                if (transformOrigin > highestTransformOrigin) {
                    parentOrigin = transformOrigin;
                    highestTransformOrigin = transformOrigin;
                }
            } else if (transformType === AnimTransformType.TRANSPARENCY) {
                this.modifiesAlpha = true;
            } else if (transformType === AnimTransformType.COLOUR) {
                this.modifiesColour = true;
            } else if (
                transformType === AnimTransformType.BILLBOARD_ROTATE ||
                transformType === AnimTransformType.BILLBOARD_SCALE ||
                transformType === AnimTransformType.BILLBOARD_TRANSLATE
            ) {
                this.modifiesBillboard = true;
            }
            this.transformData[this.transformCount * 6 + 0] = transformIndex;
            this.transformData[this.transformCount * 6 + 1] = transformX;
            this.transformData[this.transformCount * 6 + 2] = transformY;
            this.transformData[this.transformCount * 6 + 3] = transformZ;
            this.transformData[this.transformCount * 6 + 4] = tweenFlags;
            this.transformData[this.transformCount * 6 + 5] = parentOrigin;
            this.transformCount++;
        }
    }
    if (g.getPos() !== packet.getSize()) {
        throw new Error('905 ');
    }
};
