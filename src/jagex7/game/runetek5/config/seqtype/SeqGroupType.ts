// 858 bootstrap.bsl (module 692)
import type { SeqGroupTypeList } from './SeqGroupTypeList';
import type { Packet } from '../../../../bytepacking/Packet';
import { AnimationConstants } from '../../../../graphics/runetek7/animation/AnimationConstants';

export class SeqGroupType {
    readonly myID: number;
    readonly myList: SeqGroupTypeList;

    member2895: Float32Array | undefined;

    constructor(id: number, list: SeqGroupTypeList) {
        this.myID = id;
        this.myList = list;
    }

    getID() {
        return this.myID;
    }

    member2894() {
        return this.member2895;
    }

    decode(packet: Packet) {
        while (true) {
            const b = packet.g1();
            if (b === undefined) {
                throw new Error('1381 ');
            }
            if (b === 0) {
                break;
            }
            this.decodeNext(packet, b);
        }
    }

    decodeNext(packet: Packet, e: number) {
        let b: number;

        if (e === 2) {
            b = packet.gSmart1or2();
            for (let g = 0; g < b; g++) {
                packet.gSmart1or2();
            }
        } else if (e === 3) {
            this.member2895 = new Float32Array(AnimationConstants.member358);
            const d = packet.g1() / 255;
            if (d !== 0) {
                for (let g = 0; g < AnimationConstants.member358; g++) {
                    this.member2895[g] = d;
                }
            }
            b = packet.gSmart1or2();
            for (let g = 0; g < b; g++) {
                const c = packet.gSmart1or2();
                this.member2895[c] = packet.g1() / 255;
            }
        }
    }
}
