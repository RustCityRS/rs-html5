// 858 bootstrap.cbj (module 535)
import { CP1252 } from '../../../../core/stringtools/CP1252';
export class QuickChatCatType {
    myID: number = -1;
    declare myList: any;
    declare member8624: boolean;
    declare member8619: any;
    declare member8620: Uint16Array;
    declare member8621: Uint16Array;
    declare member8622: Uint16Array;
    declare member8623: Uint16Array;
    constructor(myID, myList) {
        if (myID !== undefined && myList !== undefined) {
            this.myID = myID;
            this.myList = myList;
        } else {
            throw new Error('1370 ');
        }
        this.member8624 = false;
    }
    member8625() {
        return this.member8619;
    }
    member8626(b) {
        if (this.member8620 === undefined) {
            return -1;
        }
        return this.member8620[b];
    }
    member8627(c) {
        if (this.member8620 === undefined) {
            return -1;
        }
        for (let b = 0; b < this.member8620.length; b++) {
            if (this.member8621[b] === c) {
                return this.member8620[b];
            }
        }
        return -1;
    }
    member8467(b) {
        if (this.member8622 === undefined) {
            return -1;
        }
        return this.member8622[b];
    }
    member8628(c) {
        if (this.member8622 === undefined) {
            return -1;
        }
        for (let b = 0; b < this.member8622.length; b++) {
            if (this.member8623[b] === c) {
                return this.member8622[b];
            }
        }
        return -1;
    }
    member8629() {
        return this.member8624;
    }
    member8630() {
        if (this.member8622 === undefined) {
            return 0;
        }
        return this.member8622.length;
    }
    member8631() {
        if (this.member8620 === undefined) {
            return 0;
        }
        return this.member8620.length;
    }
    member8632(b) {
        if (this.member8621 === undefined) {
            return -1;
        }
        return this.member8621[b];
    }
    member8633(b) {
        if (this.member8623 === undefined) {
            return -1;
        }
        return this.member8623[b];
    }
    decode(packet) {
        while (true) {
            const b = packet.g1();
            if (b === undefined) {
                throw new Error('1371 ');
                break;
            }
            if (b === 0) {
                break;
            }
            this.decodeNext(packet, b);
        }
    }
    decodeNext(packet, e) {
        if (e === 1) {
            this.member8619 = packet.gjstr();
        } else if (e === 2) {
            var d = packet.g1();
            this.member8620 = new Uint16Array(d);
            this.member8621 = new Uint16Array(d);
            for (var c = 0; c < d; c++) {
                this.member8620[c] = packet.g2();
                var b = packet.g1s();
                this.member8621[c] = b === 0 ? 0 : CP1252.decodeChar(b);
            }
        } else if (e === 3) {
            var d = packet.g1();
            this.member8622 = new Uint16Array(d);
            this.member8623 = new Uint16Array(d);
            for (var c = 0; c < d; c++) {
                this.member8622[c] = packet.g2();
                var b = packet.g1s();
                this.member8623[c] = b === 0 ? 0 : CP1252.decodeChar(b);
            }
        } else if (e === 4) {
            this.member8624 = true;
        }
    }
    postDecode() {
        const c = this.myList.member8612();
        if (this.myID > c) {
            if (this.member8622 !== undefined) {
                for (var b = 0; b < this.member8622.length; b++) {
                    this.member8622[b] += c;
                }
            }
            if (this.member8620 !== undefined) {
                for (var b = 0; b < this.member8620.length; b++) {
                    this.member8620[b] += c;
                }
            }
        }
    }
}
