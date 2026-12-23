// 858 bootstrap.cbj (module 535)
import type { QuickChatCatTypeList } from './QuickChatCatTypeList';
import type { Packet } from '../../../../bytepacking/Packet';
import { CP1252 } from '../../../../core/stringtools/CP1252';

export class QuickChatCatType {
    readonly myID: number;
    readonly myList: QuickChatCatTypeList;

    member8624: boolean = false;
    member8619: string;
    member8620: Uint16Array;
    member8621: Uint16Array;
    member8622: Uint16Array;
    member8623: Uint16Array;

    constructor(id: number, list: QuickChatCatTypeList) {
        this.myID = id;
        this.myList = list;
    }

    member8625() {
        return this.member8619;
    }

    member8626(b: number) {
        if (this.member8620 === undefined) {
            return -1;
        }
        return this.member8620[b];
    }

    member8627(c: number) {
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

    member8467(b: number) {
        if (this.member8622 === undefined) {
            return -1;
        }
        return this.member8622[b];
    }

    member8628(c: number) {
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

    member8632(b: number) {
        if (this.member8621 === undefined) {
            return -1;
        }
        return this.member8621[b];
    }

    member8633(b: number) {
        if (this.member8623 === undefined) {
            return -1;
        }
        return this.member8623[b];
    }

    decode(packet: Packet) {
        while (true) {
            const b = packet.g1();
            if (b === undefined) {
                throw new Error('1371 ');
            }
            if (b === 0) {
                break;
            }
            this.decodeNext(packet, b);
        }
    }

    decodeNext(packet: Packet, e: number) {
        let d: number;
        let b: number;

        if (e === 1) {
            this.member8619 = packet.gjstr();
        } else if (e === 2) {
            d = packet.g1();
            this.member8620 = new Uint16Array(d);
            this.member8621 = new Uint16Array(d);
            for (let c = 0; c < d; c++) {
                this.member8620[c] = packet.g2();
                b = packet.g1s();
                this.member8621[c] = b === 0 ? 0 : CP1252.decodeChar(b);
            }
        } else if (e === 3) {
            d = packet.g1();
            this.member8622 = new Uint16Array(d);
            this.member8623 = new Uint16Array(d);
            for (let c = 0; c < d; c++) {
                this.member8622[c] = packet.g2();
                b = packet.g1s();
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
                for (let b = 0; b < this.member8622.length; b++) {
                    this.member8622[b] += c;
                }
            }
            if (this.member8620 !== undefined) {
                for (let b = 0; b < this.member8620.length; b++) {
                    this.member8620[b] += c;
                }
            }
        }
    }
}
