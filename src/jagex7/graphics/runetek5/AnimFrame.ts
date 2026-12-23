// 858 f.deu, bootstrap.bns (module 169)
import { AnimBase, type SerializedAnimBase } from './AnimBase';
import { Packet } from '../../bytepacking/Packet';
import { AnimTransformType } from './AnimTransformType';

export interface SerializedAnimFrame {
    member1841: SerializedAnimBase;
    transformCount: number;
    transformData: Int32Array<ArrayBuffer>;
    member1850?: boolean;
    member1851?: boolean;
    modifiesAlpha?: boolean;
    modifiesColour?: boolean;
    modifiesBillboard: boolean;
}

export class AnimFrame {
    transformCount: number = 0;
    transformData: Int32Array<ArrayBuffer>;
    modifiesAlpha: boolean = false;
    modifiesColour: boolean = false;
    modifiesBillboard: boolean = false;
    base: AnimBase;

    constructor(...source: [base: AnimBase, packet: Packet] | [data: SerializedAnimFrame]) {
        if (source.length === 2) {
            this.decode(source[0], source[1]);
        } else {
            const [data] = source;
            this.base = new AnimBase(data.member1841);
            this.transformCount = data.transformCount;
            this.transformData = data.transformData;
            this.modifiesAlpha = data.modifiesAlpha ?? data.member1850;
            this.modifiesColour = data.modifiesColour ?? data.member1851;
            this.modifiesBillboard = data.modifiesBillboard;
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

    getTransformIndex(c: number) {
        return this.transformData[c * 6 + 0];
    }

    getTransformX(c: number) {
        return this.transformData[c * 6 + 1];
    }

    getTransformY(c: number) {
        return this.transformData[c * 6 + 2];
    }

    getTransformZ(c: number) {
        return this.transformData[c * 6 + 3];
    }

    getTransformTweenFlags(c: number) {
        return this.transformData[c * 6 + 4];
    }

    getTransformParentOrigin(c: number) {
        return this.transformData[c * 6 + 5];
    }

    serialize(transfer: ArrayBuffer[]) {
        const data = new Int32Array(this.transformData.buffer.slice(0));
        transfer.push(data.buffer);
        return {
            member1841: this.base.serialize(),
            transformCount: this.transformCount,
            transformData: data,
            member1850: this.modifiesAlpha,
            member1851: this.modifiesColour,
            modifiesBillboard: this.modifiesBillboard
        };
    }

    private decode(base: AnimBase, packet: Packet) {
        this.base = base;
        const version = packet.g1();
        packet.g2(); // Base ID was resolved by AnimFrameset.
        const transformCount = packet.g2();
        for (let index = 0; index < transformCount; index++) {
            if (packet.g1() > 0) {
                this.transformCount++;
            }
        }
        packet.setPos(5);
        this.transformData = new Int32Array(this.transformCount * 6);
        this.transformCount = 0;
        const values = new Packet(undefined, packet.getData());
        values.setPos(packet.getPos() + transformCount);
        let transformOrigin = -1,
            highestTransformOrigin = -1;
        for (let transformIndex = 0; transformIndex < transformCount; transformIndex++) {
            const transformType = this.base.getTransformType(transformIndex);
            if (transformType === AnimTransformType.ORIGIN) {
                transformOrigin = transformIndex;
            }
            const flags = packet.g1();
            if (flags > 0) {
                if (transformType === AnimTransformType.ORIGIN) {
                    highestTransformOrigin = transformIndex;
                }
                let defaultValue = 0;
                let transformX: number, transformY: number, transformZ: number;
                if (transformType === AnimTransformType.SCALE || transformType === AnimTransformType.BILLBOARD_SCALE) {
                    defaultValue = 128;
                }
                if (version >= 2 && transformType === AnimTransformType.COLOUR) {
                    if ((flags & 1) !== 0) {
                        values.gSmart1or2s();
                        transformX = values.gSmart1or2s();
                    } else {
                        transformX = defaultValue;
                    }
                    if ((flags & 2) !== 0) {
                        values.gSmart1or2s();
                        transformY = values.gSmart1or2s();
                    } else {
                        transformY = defaultValue;
                    }
                    if ((flags & 4) !== 0) {
                        values.gSmart1or2s();
                        transformZ = values.gSmart1or2s();
                    } else {
                        transformZ = defaultValue;
                    }
                } else {
                    if ((flags & 1) !== 0) {
                        transformX = values.gSmart1or2s();
                    } else {
                        transformX = defaultValue;
                    }
                    if ((flags & 2) !== 0) {
                        transformY = values.gSmart1or2s();
                    } else {
                        transformY = defaultValue;
                    }
                    if ((flags & 4) !== 0) {
                        transformZ = values.gSmart1or2s();
                    } else {
                        transformZ = defaultValue;
                    }
                }
                const tweenFlags = (flags >>> 3) & 3;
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
        if (values.getPos() !== packet.getSize()) {
            throw new Error('905 ');
        }
    }
}
