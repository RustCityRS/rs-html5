// 858 bootstrap.bsl (module 692)
import { AnimationConstants } from '../../../../graphics/runetek7/animation/AnimationConstants';
export class SeqGroupType {
    declare myID: any;
    declare myList: any;
    declare member2895: Float32Array;
    constructor(myID, myList) {
        if (myID !== undefined && myList !== undefined) {
            this.myID = myID;
            this.myList = myList;
        } else {
            throw new Error('1380 ');
        }
        this.member2895 = undefined;
    }
    getID() {
        return this.myID;
    }
    member2894() {
        return this.member2895;
    }
    decode(packet) {
        while (true) {
            const b = packet.g1();
            if (b === undefined) {
                throw new Error('1381 ');
                break;
            }
            if (b === 0) {
                break;
            }
            this.decodeNext(packet, b);
        }
    }
    decodeNext(packet, e) {
        if (e === 2) {
            var b = packet.gSmart1or2();
            for (var g = 0; g < b; g++) {
                packet.gSmart1or2();
            }
        } else if (e === 3) {
            this.member2895 = new Float32Array(AnimationConstants.member358);
            const d = packet.g1() / 255;
            if (d !== 0) {
                for (var g = 0; g < AnimationConstants.member358; g++) {
                    this.member2895[g] = d;
                }
            }
            var b = packet.gSmart1or2();
            for (var g = 0; g < b; g++) {
                const c = packet.gSmart1or2();
                this.member2895[c] = packet.g1() / 255;
            }
        }
    }
}
