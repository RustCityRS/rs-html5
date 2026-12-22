// 858 bootstrap.bik (module 655)
import { CP1252 } from '../../../../core/stringtools/CP1252';
import { ScriptVarType } from '../vartype/ScriptVarType';
const a = 's'.charCodeAt(0);
export class ParamType {
    myID: number = -1;
    declare myList: any;
    declare defaultInt: number;
    declare defaultStr: string;
    declare autoDisable: boolean;
    declare member9657: any;
    declare type: any;
    constructor(c) {
        if (c.myID !== undefined && c.myList !== undefined) {
            this.myID = c.myID;
            this.myList = c.myList;
        } else {
            throw new Error('878 ');
        }
        this.defaultInt = 0;
        this.defaultStr = '';
        this.autoDisable = true;
    }
    member2776() {
        return this.type;
    }
    member9661() {
        return this.member9657;
    }
    getDefaultInt() {
        return this.defaultInt;
    }
    getDefaultStr() {
        return this.defaultStr;
    }
    shouldAutoDisable() {
        return this.autoDisable;
    }
    decode(packet) {
        while (true) {
            const c = packet.g1();
            if (c === undefined) {
                throw new Error('879 ');
                break;
            }
            if (c === 0) {
                break;
            }
            this.decodeNext(packet, c);
        }
    }
    decodeNext(packet, c) {
        if (c === 1) {
            this.member9657 = CP1252.decodeChar(packet.g1());
        } else if (c === 2) {
            this.defaultInt = packet.g4s();
        } else if (c === 4) {
            this.autoDisable = false;
        } else if (c === 5) {
            this.defaultStr = packet.gjstr();
        } else if (c === 101) {
            this.type = ScriptVarType.getByID(packet.gSmart1or2());
            if (this.type !== null) {
                this.member9657 = this.type.legacyChar.charCodeAt(0);
            }
        }
    }
    isString() {
        return this.member9657 === a;
    }
}
