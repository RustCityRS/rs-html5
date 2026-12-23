// 858 f.dga, bootstrap.bkg (module 168)
import type { Packet } from '../../bytepacking/Packet';
import { AnimTransformType } from './AnimTransformType';

export type SerializedAnimBase = Pick<AnimBase, 'member1827' | 'transformCount' | 'transformType' | 'transformLabels'>;

export class AnimBase {
    member1827: number = -1;
    transformCount: number = -1;
    transformType: Uint8Array;
    transformLabels: Uint16Array[];
    member1831: number = -1;

    constructor(...source: [id: number, packet: Packet] | [data: SerializedAnimBase]) {
        if (source.length === 2) {
            this.decode(source[0], source[1]);
        } else {
            const [data] = source;
            this.member1827 = data.member1827;
            this.transformCount = data.transformCount;
            this.transformType = data.transformType;
            this.transformLabels = data.transformLabels;
        }
    }

    serialize() {
        return this;
    }

    getTransformCount() {
        return this.transformCount;
    }

    getTransformType(index: number) {
        return this.transformType[index];
    }

    getTransformLabels(index: number) {
        return this.transformLabels[index];
    }

    member1835() {
        return this.member1831;
    }

    private decode(id: number, packet: Packet) {
        this.member1827 = id;
        this.transformCount = packet.g2();
        this.transformType = new Uint8Array(this.transformCount);
        this.transformLabels = new Array(this.transformCount);
        for (let index = 0; index < this.transformCount; index++) {
            this.transformType[index] = packet.g1();
            if (this.transformType[index] === AnimTransformType.ROTATE2) {
                this.transformType[index] = AnimTransformType.ROTATE$0;
            }
        }
        packet.setPos(packet.getPos() + this.transformCount);
        packet.setPos(packet.getPos() + this.transformCount * 2);
        for (let index = 0; index < this.transformCount; index++) {
            this.transformLabels[index] = new Uint16Array(packet.gSmart1or2());
        }
        for (let index = 0; index < this.transformCount; index++) {
            for (let slot = 0; slot < this.transformLabels[index].length; slot++) {
                const label = packet.gSmart1or2();
                this.transformLabels[index][slot] = label;
                if (label > this.member1831) {
                    this.member1831 = label;
                }
            }
        }
    }
}
