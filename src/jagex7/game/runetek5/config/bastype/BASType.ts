// 858 bootstrap.bme (module 743)
export class BASType {
    myList: any = undefined;
    myID: any = undefined;
    declare ready: number;
    declare randomreadyanim: any[];
    declare randomreadyanim_weight: any[];
    declare randomreadyanim_totalweight: number;
    declare readyanim_l: number;
    declare readyanim_r: number;
    declare walkanim: number;
    declare walkanim_b: number;
    declare walkanim_l: number;
    declare walkanim_r: number;
    declare member10115: number;
    declare member10116: number;
    declare runanim: number;
    declare runanim_b: number;
    declare runanim_l: number;
    declare runanim_r: number;
    declare member10121: number;
    declare member10122: number;
    declare crawlanim: number;
    declare crawlanim_b: number;
    declare crawlanim_l: number;
    declare crawlanim_r: number;
    declare member10127: number;
    declare member10128: number;
    declare xof: number;
    declare yof: number;
    declare member10131: number;
    declare member10132: number;
    declare member10133: number;
    declare member8564: number;
    declare overlayheight: number;
    declare spotshadow: boolean;
    constructor(myID, myList) {
        if (myID !== undefined && myList !== undefined) {
            this.myID = myID;
            this.myList = myList;
        } else {
            throw new Error('1522 ');
        }
        this.ready = -1;
        this.randomreadyanim = null;
        this.randomreadyanim_weight = null;
        this.randomreadyanim_totalweight = 0;
        this.readyanim_l = -1;
        this.readyanim_r = -1;
        this.walkanim = -1;
        this.walkanim_b = -1;
        this.walkanim_l = -1;
        this.walkanim_r = -1;
        this.member10115 = -1;
        this.member10116 = -1;
        this.runanim = -1;
        this.runanim_b = -1;
        this.runanim_l = -1;
        this.runanim_r = -1;
        this.member10121 = -1;
        this.member10122 = -1;
        this.crawlanim = -1;
        this.crawlanim_b = -1;
        this.crawlanim_l = -1;
        this.crawlanim_r = -1;
        this.member10127 = -1;
        this.member10128 = -1;
        ((this.xof = 0), (this.yof = 0));
        ((this.member10131 = 0), (this.member10132 = 0));
        this.member10133 = -1;
        this.member8564 = -1;
        this.overlayheight = -1;
        this.spotshadow = true;
    }
    getReadyAnim() {
        return this.ready;
    }
    getRandomReadyAnims() {
        return this.randomreadyanim;
    }
    getRandomReadyAnimWeights() {
        return this.randomreadyanim_weight;
    }
    getReadyAnimL() {
        return this.readyanim_l;
    }
    getReadyAnimR() {
        return this.readyanim_r;
    }
    getWalkAnim() {
        return this.walkanim;
    }
    getWalkAnimB() {
        return this.walkanim_b;
    }
    getWalkAnimL() {
        return this.walkanim_l;
    }
    getWalkAnimR() {
        return this.walkanim_r;
    }
    member7756() {
        return this.member10115;
    }
    member7757() {
        return this.member10116;
    }
    getRunAnim() {
        return this.runanim;
    }
    getRunAnimB() {
        return this.runanim_b;
    }
    getRunAnimL() {
        return this.runanim_l;
    }
    getRunAnimR() {
        return this.runanim_r;
    }
    member7758() {
        return this.member10121;
    }
    member7759() {
        return this.member10122;
    }
    getCrawlAnim() {
        return this.crawlanim;
    }
    getCrawlAnimB() {
        return this.crawlanim_b;
    }
    getCrawlAnimL() {
        return this.crawlanim_l;
    }
    getCrawlAnimR() {
        return this.crawlanim_r;
    }
    member7760() {
        return this.member10127;
    }
    member7761() {
        return this.member10128;
    }
    getOffsetX() {
        return this.xof;
    }
    getOffsetY() {
        return this.yof;
    }
    member7740() {
        return this.member10131;
    }
    member7741() {
        return this.member10132;
    }
    getOverlayHeight() {
        return this.overlayheight;
    }
    decode(packet) {
        while (true) {
            const b = packet.g1();
            if (b === undefined) {
                throw new Error('1523 ');
                break;
            }
            if (b === 0) {
                break;
            }
            this.decodeNext(packet, b);
        }
    }
    decodeNext(packet, opcode) {
        if (opcode === 1) {
            this.ready = packet.gSmart2or4null();
            this.walkanim = packet.gSmart2or4null();
        } else if (opcode === 2) {
            this.crawlanim = packet.gSmart2or4null();
        } else if (opcode === 3) {
            this.crawlanim_b = packet.gSmart2or4null();
        } else if (opcode === 4) {
            this.crawlanim_l = packet.gSmart2or4null();
        } else if (opcode === 5) {
            this.crawlanim_r = packet.gSmart2or4null();
        } else if (opcode === 6) {
            this.runanim = packet.gSmart2or4null();
        } else if (opcode === 7) {
            this.runanim_b = packet.gSmart2or4null();
        } else if (opcode === 8) {
            this.runanim_l = packet.gSmart2or4null();
        } else if (opcode === 9) {
            this.runanim_r = packet.gSmart2or4null();
        } else if (opcode === 26) {
            this.xof = packet.g1() * 4;
            this.yof = packet.g1() * 4;
        } else if (opcode === 27) {
            var b = packet.g1();
            packet.setPos(packet.getPos() + b * 2);
        } else if (opcode === 28) {
            b = packet.g1();
            packet.setPos(packet.getPos() + b);
        } else if (opcode === 29) {
            packet.g1();
        } else if (opcode === 30) {
            packet.g2();
        } else if (opcode === 31) {
            packet.g1();
        } else if (opcode === 32) {
            packet.g2();
        } else if (opcode === 33) {
            packet.g2s();
        } else if (opcode === 34) {
            packet.g1();
        } else if (opcode === 35) {
            packet.g2();
        } else if (opcode === 36) {
            packet.g2s();
        } else if (opcode === 37) {
            packet.g1();
        } else if (opcode === 38) {
            this.readyanim_l = packet.gSmart2or4null();
        } else if (opcode === 39) {
            this.readyanim_r = packet.gSmart2or4null();
        } else if (opcode === 40) {
            this.walkanim_b = packet.gSmart2or4null();
        } else if (opcode === 41) {
            this.walkanim_l = packet.gSmart2or4null();
        } else if (opcode === 42) {
            this.walkanim_r = packet.gSmart2or4null();
        } else if (opcode === 43) {
            this.member10133 = packet.gSmart2or4null();
        } else if (opcode === 44) {
            this.member8564 = packet.gSmart2or4null();
        } else if (opcode === 45) {
            this.overlayheight = packet.g2();
        } else if (opcode === 46) {
            this.member10127 = packet.gSmart2or4null();
        } else if (opcode === 47) {
            this.member10128 = packet.gSmart2or4null();
        } else if (opcode === 48) {
            this.member10121 = packet.gSmart2or4null();
        } else if (opcode === 49) {
            this.member10122 = packet.gSmart2or4null();
        } else if (opcode === 50) {
            this.member10115 = packet.gSmart2or4null();
        } else if (opcode === 51) {
            this.member10116 = packet.gSmart2or4null();
        } else if (opcode === 52) {
            const g = packet.g1();
            this.randomreadyanim = new Array(g);
            this.randomreadyanim_weight = new Array(g);
            for (let e = 0; e < g; e++) {
                this.randomreadyanim[e] = packet.gSmart2or4null();
                const d = packet.g1();
                this.randomreadyanim_weight[e] = d;
                this.randomreadyanim_totalweight += d;
            }
        } else if (opcode === 53) {
            this.spotshadow = false;
        } else if (opcode === 54) {
            this.member10131 = packet.g1() << 2;
            this.member10132 = packet.g1() << 2;
        } else if (opcode === 55) {
            packet.setPos(packet.getPos() + 3);
        } else if (opcode === 56) {
            packet.setPos(packet.getPos() + 1 + 3 * 2);
        }
    }
    member7711() {
        if (this.ready !== -1) {
            return this.ready;
        }
        if (this.randomreadyanim !== null) {
            let c = Math.floor(Math.random() * this.randomreadyanim_totalweight);
            let b = 0;
            while (c >= this.randomreadyanim_weight[b]) {
                c -= this.randomreadyanim_weight[b];
                b++;
            }
            return this.randomreadyanim[b];
        }
        return -1;
    }
}
