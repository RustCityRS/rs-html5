// 858 bootstrap.bre (module 533)
import { QuickChatDynamicCommand } from '../../../shared/framework/chat/QuickChatDynamicCommand';
const a = '...';
export class QuickChatPhraseType {
    myID: number = -1;
    declare myList: any;
    declare member8605: boolean;
    declare text: any;
    declare member8604: Uint16Array;
    declare member8602: Uint16Array;
    declare member8603: any[];
    constructor(myID, myList) {
        if (myID !== undefined && myList !== undefined) {
            this.myID = myID;
            this.myList = myList;
        } else {
            throw new Error('1410 ');
        }
        this.member8605 = true;
    }
    getID() {
        return this.myID;
    }
    member8606() {
        return this.member8605;
    }
    member8607() {
        if (this.member8602 === undefined) {
            return 0;
        }
        return this.member8602.length;
    }
    member8608(c) {
        if (this.member8602 === undefined || c < 0 || c >= this.member8602.length) {
            return undefined;
        }
        return QuickChatDynamicCommand.member8601(this.member8602[c]);
    }
    member8609(d, c) {
        if (this.member8602 === undefined || d < 0 || d >= this.member8602.length) {
            return -1;
        }
        if (this.member8603 === undefined || c < 0 || c >= this.member8603.length) {
            return -1;
        }
        return this.member8603[d][c];
    }
    member8610(c) {
        if (this.member8604 === undefined || c < 0 || c >= this.member8604.length) {
            return -1;
        }
        return this.member8604[c];
    }
    member8611() {
        if (this.member8604 === undefined) {
            return 0;
        }
        return this.member8604.length;
    }
    decode(packet) {
        while (true) {
            const c = packet.g1();
            if (c === undefined) {
                throw new Error('1411 ');
                break;
            }
            if (c === 0) {
                break;
            }
            this.decodeNext(packet, c);
        }
    }
    decodeNext(packet, g) {
        if (g === 1) {
            this.text = packet.gjstr().split('<');
        } else if (g === 2) {
            var h = packet.g1();
            this.member8604 = new Uint16Array(h);
            for (var d = 0; d < h; d++) {
                this.member8604[d] = packet.g2();
            }
        } else if (g === 3) {
            var h = packet.g1();
            this.member8602 = new Uint16Array(h);
            this.member8603 = new Array(h);
            for (var d = 0; d < h; d++) {
                const c = packet.g2();
                const i = QuickChatDynamicCommand.member8601(c);
                if (i !== undefined) {
                    this.member8602[d] = c;
                    this.member8603[d] = new Uint16Array(i.member8587);
                    for (let e = 0; e < i.member8587; e++) {
                        this.member8603[d][e] = packet.g2();
                    }
                }
            }
        } else if (g === 4) {
            this.member8605 = false;
        }
    }
    postDecode() {
        if (this.member8604 === undefined) {
            return;
        }
        const d = this.myList.member8612();
        if (this.myID > d) {
            for (let c = 0; c < this.member8604.length; c++) {
                this.member8604[c] += d;
            }
        }
    }
    member3608(e) {
        let d = '';
        if (this.member8602 !== undefined) {
            for (let c = 0; c < this.member8602.length; c++) {
                d += this.text[c];
                d += this.myList.member8613(
                    this.member8608(c),
                    this.member8603[c],
                    e.gVarIntBytes(QuickChatDynamicCommand.member8601(this.member8602[c]).member8586)
                );
            }
        }
        d += this.text[this.text.length - 1];
        return d;
    }
    member8614() {
        if (this.text === undefined) {
            return '';
        }
        let d = this.text[0];
        for (let c = 1; c < this.text.length; c++) {
            d += a;
            d += this.text[c];
        }
        return d;
    }
    member8615(d, e) {
        if (this.member8602 === undefined) {
            return;
        }
        for (let c = 0; c < this.member8602.length && c < e.length; c++) {
            const g = this.member8608(c).member8585;
            if (g > 0) {
                d.pVarIntBytes(e[c], g);
            }
        }
    }
}
