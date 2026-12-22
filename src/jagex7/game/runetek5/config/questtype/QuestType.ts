// 858 bootstrap.cag (module 774)
import { VarDomainType } from '../vartype/constants/VarDomainType';
export class QuestType {
    declare myID: any;
    declare myList: any;
    declare name: string;
    declare member10332: number;
    declare type: number;
    declare member10333: number;
    declare member8259: boolean;
    declare member10334: number;
    declare icon: number;
    declare member10325: any;
    declare member10326: any[];
    declare member10327: any[];
    declare member10328: any[];
    declare member10329: any[];
    declare member10330: any[];
    declare member10331: any[];
    declare member10335: any[];
    declare member10336: any;
    declare member10337: any[];
    declare member10338: any[];
    declare member10339: any[];
    declare member10340: any;
    declare member10341: any[];
    declare member10342: any[];
    declare member10343: any[];
    declare member10344: any[];
    declare member10345: any[];
    declare member10346: any[];
    declare member10347: any[];
    declare member10348: any[];
    declare params: any;
    constructor(myID, myList) {
        if (myID !== undefined && myList !== undefined) {
            this.myID = myID;
            this.myList = myList;
        } else {
            throw new Error('888 ');
        }
        this.name = '';
        this.member10332 = -1;
        this.type = 0;
        this.member10333 = 0;
        this.member8259 = false;
        this.member10334 = 0;
        this.icon = -1;
    }
    getID() {
        return this.myID;
    }
    getName() {
        return this.name;
    }
    member9514() {
        return this.member10325;
    }
    member10349() {
        return this.member10326;
    }
    member10350() {
        return this.member10327;
    }
    member10351() {
        return this.member10328;
    }
    member10352() {
        return this.member10329;
    }
    member10353() {
        return this.member10330;
    }
    member10354() {
        return this.member10331;
    }
    member10355() {
        return this.member10332;
    }
    member2776() {
        return this.type;
    }
    member9515() {
        return this.member10333;
    }
    member8296() {
        return this.member8259;
    }
    member2951() {
        return this.member10334;
    }
    member10356() {
        return this.member10335;
    }
    member10357() {
        return this.member10336;
    }
    member9516() {
        return this.member10337;
    }
    member9520() {
        return this.member10338;
    }
    member9521() {
        return this.member10339;
    }
    member9518() {
        return this.member10340;
    }
    member9523() {
        return this.member10341;
    }
    member10358() {
        return this.member10342;
    }
    member10359() {
        return this.member10343;
    }
    member9524() {
        return this.member10344;
    }
    member9526() {
        return this.member10345;
    }
    member10360() {
        return this.member10346;
    }
    member10361() {
        return this.member10347;
    }
    member9527() {
        return this.member10348;
    }
    getParams() {
        return this.params;
    }
    getIcon() {
        return this.icon;
    }
    decode(packet) {
        let c = -1;
        while (true) {
            const b = packet.g1();
            if (b === undefined) {
                throw new Error('889 ' + this.myID + '889 ' + c);
                break;
            }
            if (b === 0) {
                break;
            }
            this.decodeNext(packet, b, c);
            c = b;
        }
    }
    decodeNext(packet, k, i) {
        switch (k) {
            case 1:
                this.name = packet.gjstr(true);
                return;
            case 2:
                this.member10325 = packet.gjstr(true);
                return;
            case 3:
                var m = packet.g1();
                this.member10326 = new Array(m);
                this.member10327 = new Array(m);
                this.member10328 = new Array(m);
                for (var e = 0; e < m; e++) {
                    this.member10326[e] = packet.g2();
                    this.member10327[e] = packet.g4();
                    this.member10328[e] = packet.g4();
                }
                return;
            case 4:
                var j = packet.g1();
                this.member10329 = new Array(j);
                this.member10330 = new Array(j);
                this.member10331 = new Array(j);
                for (var e = 0; e < j; e++) {
                    this.member10329[e] = packet.g2();
                    this.member10330[e] = packet.g4();
                    this.member10331[e] = packet.g4();
                }
                return;
            case 5:
                this.member10332 = packet.g2();
                return;
            case 6:
                this.type = packet.g1();
                return;
            case 7:
                this.member10333 = packet.g1();
                return;
            case 8:
                this.member8259 = true;
                return;
            case 9:
                this.member10334 = packet.g1();
                return;
            case 10:
                var o = packet.g1();
                this.member10335 = new Array(o);
                for (var h = 0; h < o; h++) {
                    this.member10335[h] = packet.g4();
                }
                return;
            case 12:
                this.member10336 = packet.g4();
                return;
            case 13:
                var o = packet.g1();
                this.member10337 = new Array(o);
                for (var h = 0; h < o; h++) {
                    this.member10337[h] = packet.g2();
                }
                return;
            case 14:
                var o = packet.g1();
                this.member10338 = new Array(o);
                this.member10339 = new Array(o);
                for (var h = 0; h < o; h++) {
                    this.member10338[h] = packet.g1();
                    this.member10339[h] = packet.g1();
                }
                return;
            case 15:
                this.member10340 = packet.g2();
                return;
            case 17:
                this.icon = packet.gSmart2or4null();
                return;
            case 18:
                var o = packet.g1();
                this.member10341 = new Array(o);
                this.member10342 = new Array(o);
                this.member10343 = new Array(o);
                this.member10344 = new Array(o);
                for (var h = 0; h < o; h++) {
                    this.member10341[h] = packet.g4();
                    this.member10342[h] = packet.g4();
                    this.member10343[h] = packet.g4();
                    this.member10344[h] = packet.gjstr();
                }
                return;
            case 19:
                var o = packet.g1();
                this.member10345 = new Array(o);
                this.member10346 = new Array(o);
                this.member10347 = new Array(o);
                this.member10348 = new Array(o);
                for (var h = 0; h < o; h++) {
                    this.member10345[h] = packet.g4();
                    this.member10346[h] = packet.g4();
                    this.member10347[h] = packet.g4();
                    this.member10348[h] = packet.gjstr();
                }
                return;
            case 249:
                var q = packet.g1();
                this.params = [];
                for (let g = 0; g < q; g++) {
                    const c = packet.g1() === 1;
                    const b = packet.g3();
                    if (c) {
                        this.params[b] = packet.gjstr();
                    } else {
                        this.params[b] = packet.g4s();
                    }
                }
                return;
            default:
                return;
        }
    }
    postDecode() {
        if (this.member10325 === undefined) {
            this.member10325 = this.name;
        }
    }
    getParam(d, c) {
        if (this.params === undefined) {
            return c;
        }
        const b = this.params[d];
        if (b === undefined) {
            return c;
        } else {
            return b;
        }
    }
    member9530(e) {
        if (this.member10326 !== undefined) {
            for (var b = 0; b < this.member10326.length; b++) {
                const varType = this.myList.getVarTypeProvider().getVarType(VarDomainType.PLAYER, this.member10326[b]);
                if (varType !== null && e.getVarValue(varType) >= this.member10327[b]) {
                    return true;
                }
            }
        }
        if (this.member10329 !== undefined) {
            for (var b = 0; b < this.member10329.length; b++) {
                const varBitType = this.myList.getVarTypeProvider().getVarBitType(this.member10329[b]);
                if (varBitType !== null && e.getVarBitValue(varBitType) >= this.member10330[b]) {
                    return true;
                }
            }
        }
        return false;
    }
    member2950(e) {
        if (this.member10326 !== undefined) {
            for (var b = 0; b < this.member10326.length; b++) {
                const varType = this.myList.getVarTypeProvider().getVarType(VarDomainType.PLAYER, this.member10326[b]);
                if (varType !== null && e.getVarValue(varType) >= this.member10328[b]) {
                    return true;
                }
            }
        }
        if (this.member10329 !== undefined) {
            for (var b = 0; b < this.member10329.length; b++) {
                const varBitType = this.myList.getVarTypeProvider().getVarBitType(this.member10329[b]);
                if (varBitType !== null && e.getVarBitValue(varBitType) >= this.member10331[b]) {
                    return true;
                }
            }
        }
        return false;
    }
    member9529(h, g) {
        if (h.getTotalQuestPoints() < this.member10340) {
            return false;
        }
        if (this.member10338 !== undefined) {
            for (var b = 0; b < this.member10338.length; b++) {
                if (g.member9532(this.member10338[b]) < this.member10339[b]) {
                    return false;
                }
            }
        }
        if (this.member10337 !== undefined) {
            for (var b = 0; b < this.member10337.length; b++) {
                if (!this.myList.list(this.member10337[b]).member2950(h)) {
                    return false;
                }
            }
        }
        if (this.member10341 !== undefined) {
            for (var b = 0; b < this.member10341.length; b++) {
                const varType = this.myList.getVarTypeProvider().getVarType(VarDomainType.PLAYER, this.member10341[b]);
                var e = h.getVarValue(varType);
                if (e < this.member10342[b] || e > this.member10343[b]) {
                    return false;
                }
            }
        }
        if (this.member10345 !== undefined) {
            for (var b = 0; b < this.member10345.length; b++) {
                const varBitType = this.myList.getVarTypeProvider().getVarBitType(this.member10345[b]);
                var e = h.getVarBitValue(varBitType);
                if (e < this.member10346[b] || e > this.member10347[b]) {
                    return false;
                }
            }
        }
        return true;
    }
    member9519(b) {
        if (b.getTotalQuestPoints() < this.member10340) {
            return false;
        }
        return true;
    }
    member9522(c, b) {
        if (this.member10338 === undefined || b < 0 || b >= this.member10338.length) {
            return false;
        }
        if (c.member9532(this.member10338[b]) < this.member10339[b]) {
            return false;
        }
        return true;
    }
    member9517(b, c) {
        if (this.member10337 === undefined || c < 0 || c >= this.member10337.length) {
            return false;
        }
        if (!this.myList.list(this.member10337[c]).member2950(b)) {
            return false;
        }
        return true;
    }
    member9525(e, c) {
        if (this.member10341 === undefined || c < 0 || c >= this.member10341.length) {
            return false;
        }
        const varType = this.myList.getVarTypeProvider().getVarType(VarDomainType.PLAYER, this.member10341[c]);
        const varValue = e.getVarValue(varType);
        if (varValue < this.member10342[c] || varValue > this.member10343[c]) {
            return false;
        }
        return true;
    }
    member9528(e, d) {
        if (this.member10345 === undefined || d < 0 || d >= this.member10345.length) {
            return false;
        }
        const varBitType = this.myList.getVarTypeProvider().getVarBitType(this.member10345[d]);
        const varBitValue = e.getVarBitValue(varBitType);
        if (varBitValue < this.member10346[d] || varBitValue > this.member10347[d]) {
            return false;
        }
        return true;
    }
}
