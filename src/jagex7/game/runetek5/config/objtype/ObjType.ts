// 858 bootstrap.bov (module 690)
import { ObjWearModels } from './ObjWearModels';
import { vec3 } from '../../../../glMatrix/vec3';
import { MapConstants } from '../../../../constants/MapConstants';
import { Js5Archive } from '../Js5Archive';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { Priority } from '../../../../constants/Priority';
import { Model } from '../../../../graphics/runetek5/model/Model';
import { ModelRT7 } from '../../../../graphics/runetek7/model/ModelRT7';
import { DerivedObjType } from './DerivedObjType';
import { LocalisedText } from '../../../../core/stringtools/LocalisedText';
const a = 6;
const b = 5;
const objWearModels = new ObjWearModels({});
export class ObjType {
    groundOp: any = null;
    iop: any = null;
    declare member9820: any;
    declare myID: any;
    declare myList: any;
    declare name: string;
    declare member8259: boolean;
    declare cursor: any[];
    declare icursor: any[];
    declare quest: any[];
    declare stackable: number;
    declare member9823: number;
    declare shadowed: boolean;
    declare randomisepos: boolean;
    declare cost: number;
    declare count_obj: any[];
    declare count_co: any[];
    declare team: number;
    declare stockmarket: boolean;
    declare dummyitem: number;
    declare minimenucolour_set: boolean;
    declare category: number;
    declare params: any;
    declare model$1: number;
    declare recol_s: any[];
    declare recol_d: any[];
    declare member8500: any[];
    declare recolindex: any[];
    declare retex_s: any[];
    declare retex_d: any[];
    declare retexindex: any[];
    declare picksizeshift: number;
    declare ambient: number;
    declare contrast: number;
    declare resize: Float32Array;
    declare desc: number;
    declare an2d: any;
    declare of2d: any;
    declare wearpos: number;
    declare wearpos2: number;
    declare wearpos3: number;
    declare manwear: ObjWearModels;
    declare womanwear: ObjWearModels;
    declare certlink: number;
    declare certtemplate: number;
    declare lentlink: number;
    declare lenttemplate: number;
    declare boughtlink: number;
    declare boughttemplate: number;
    declare shardlink: number;
    declare shardtemplate: number;
    declare shardcount: number;
    declare shardname: string;
    declare minimenucolour: any;
    constructor(myID, myList, groundOp, iop, g) {
        this.member9820 = g;
        if (myID !== undefined && myList !== undefined && groundOp !== undefined && iop !== undefined) {
            this.myID = myID;
            this.myList = myList;
            this.groundOp = groundOp;
            this.iop = iop;
        } else {
            throw new Error('1284 ');
        }
        this.name = 'null';
        this.member8259 = false;
        this.cursor = null;
        this.icursor = null;
        this.quest = null;
        this.stackable = 0;
        this.member9823 = -1;
        this.shadowed = true;
        this.randomisepos = false;
        this.cost = 1;
        this.count_obj = null;
        this.count_co = null;
        this.team = 0;
        this.stockmarket = false;
        this.dummyitem = 0;
        this.minimenucolour_set = false;
        this.category = -1;
        this.params = null;
        this.model$1 = -1;
        this.recol_s = null;
        this.recol_d = null;
        this.member8500 = null;
        this.recolindex = null;
        this.retex_s = null;
        this.retex_d = null;
        this.retexindex = null;
        this.picksizeshift = 0;
        ((this.ambient = 0), (this.contrast = 0));
        this.resize = null;
        this.desc = 2000;
        this.an2d = vec3.create();
        this.of2d = vec3.create();
        this.wearpos = -1;
        this.wearpos2 = -1;
        this.wearpos3 = -1;
        this.manwear = undefined;
        this.womanwear = undefined;
        this.certlink = -1;
        this.certtemplate = -1;
        this.lentlink = -1;
        this.lenttemplate = -1;
        this.boughtlink = -1;
        this.boughttemplate = -1;
        this.shardlink = -1;
        this.shardtemplate = -1;
        this.shardcount = 0;
        this.shardname = 'null';
    }
    getID() {
        return this.myID;
    }
    member9460() {
        return this.groundOp;
    }
    member9851(groundOp) {
        this.groundOp = groundOp;
    }
    member9461() {
        return this.iop;
    }
    member9852(iop) {
        this.iop = iop;
    }
    getName() {
        return this.name;
    }
    isMembers() {
        return this.member8259;
    }
    getCursor(e) {
        if (this.cursor === null) {
            return -1;
        } else {
            return this.cursor[e];
        }
    }
    member9468(e) {
        if (this.icursor === null) {
            return -1;
        } else {
            return this.icursor[e];
        }
    }
    getQuests() {
        return this.quest;
    }
    setQuests(quest) {
        this.quest = quest;
    }
    getStackable() {
        return this.stackable;
    }
    member9469() {
        return this.member9823;
    }
    getCost() {
        return this.cost;
    }
    getTeam() {
        return this.team;
    }
    setTeam(team) {
        this.team = team;
    }
    getStockMarket() {
        return this.stockmarket;
    }
    setStockMarket(stockmarket) {
        this.stockmarket = stockmarket;
    }
    getDummyItem() {
        return this.dummyitem;
    }
    hasMinimenuColourOverride() {
        return this.minimenucolour_set;
    }
    getMinimenuColour() {
        return this.minimenucolour;
    }
    getCategory() {
        return this.category;
    }
    member4383() {
        return this.shadowed;
    }
    shouldRandomisePos() {
        return this.randomisepos;
    }
    getParams() {
        return this.params;
    }
    setParams(params) {
        this.params = params;
    }
    getRecolD() {
        return this.recol_d;
    }
    getRetexS() {
        return this.retex_s;
    }
    getRetexD() {
        return this.retex_d;
    }
    getResize() {
        return this.resize;
    }
    getDescription() {
        return this.desc;
    }
    get2dAngle() {
        return this.an2d;
    }
    get2dOffset() {
        return this.of2d;
    }
    getWearPos() {
        return this.wearpos;
    }
    getWearPos2() {
        return this.wearpos2;
    }
    getWearPos3() {
        return this.wearpos3;
    }
    getManWear() {
        if (this.manwear === undefined) {
            return objWearModels;
        } else {
            return this.manwear;
        }
    }
    getWomanWear() {
        if (this.womanwear === undefined) {
            return objWearModels;
        }
        return this.womanwear;
    }
    getCertLink() {
        return this.certlink;
    }
    getCertTemplate() {
        return this.certtemplate;
    }
    getLentLink() {
        return this.lentlink;
    }
    getLentTemplate() {
        return this.lenttemplate;
    }
    getBoughtLink() {
        return this.boughtlink;
    }
    getBoughtTemplate() {
        return this.boughttemplate;
    }
    getShardLink() {
        return this.shardlink;
    }
    getShardTemplate() {
        return this.shardtemplate;
    }
    getShardCount() {
        return this.shardcount;
    }
    decode(packet) {
        let g = -1;
        while (true) {
            const e = packet.g1();
            if (e === undefined) {
                throw new Error('1285 ' + g);
                break;
            }
            if (e === 0) {
                break;
            }
            this.decodeNext(packet, e, g);
            g = e;
        }
    }
    decodeNext(packet, i, x) {
        if (i === 1) {
            this.model$1 = packet.gSmart2or4null();
        } else if (i === 2) {
            this.name = packet.gjstr();
        } else if (i === 4) {
            this.desc = packet.g2();
        } else if (i === 5) {
            this.an2d[0] = packet.g2();
        } else if (i === 6) {
            this.an2d[1] = packet.g2();
        } else if (i === 7) {
            this.of2d[0] = packet.g2();
            if (this.of2d[0] > 32767) {
                this.of2d[0] -= 65536;
            }
        } else if (i === 8) {
            this.of2d[1] = packet.g2();
            if (this.of2d[1] > 32767) {
                this.of2d[1] -= 65536;
            }
        } else if (i === 11) {
            this.stackable = 1;
        } else if (i === 12) {
            this.cost = packet.g4s();
        } else if (i === 13) {
            this.wearpos = packet.g1();
        } else if (i === 14) {
            this.wearpos2 = packet.g1();
        } else if (i === 16) {
            this.member8259 = true;
        } else if (i === 18) {
            this.member9823 = packet.g2();
        } else if (i === 23) {
            if (this.manwear === undefined) {
                this.manwear = new ObjWearModels({});
            }
            this.manwear.setWear1(packet.gSmart2or4null());
        } else if (i === 24) {
            if (this.manwear === undefined) {
                this.manwear = new ObjWearModels({});
            }
            this.manwear.setWear2(packet.gSmart2or4null());
        } else if (i === 25) {
            if (this.womanwear === undefined) {
                this.womanwear = new ObjWearModels({});
            }
            this.womanwear.setWear1(packet.gSmart2or4null());
        } else if (i === 26) {
            if (this.womanwear === undefined) {
                this.womanwear = new ObjWearModels({});
            }
            this.womanwear.setWear2(packet.gSmart2or4null());
        } else if (i === 27) {
            this.wearpos3 = packet.g1();
        } else if (i >= 30 && i < 35) {
            this.groundOp[i - 30] = packet.gjstr();
        } else if (i >= 35 && i < 40) {
            this.iop[i - 35] = packet.gjstr();
        } else if (i === 40) {
            const t = packet.g1();
            this.recol_s = new Array(t);
            this.recol_d = new Array(t);
            for (let o = 0; o < t; o++) {
                this.recol_s[o] = packet.g2();
                this.recol_d[o] = packet.g2();
            }
        } else if (i === 41) {
            const D = packet.g1();
            this.retex_s = new Array(D);
            this.retex_d = new Array(D);
            for (let m = 0; m < D; m++) {
                this.retex_s[m] = packet.g2s();
                this.retex_d[m] = packet.g2s();
            }
        } else if (i === 42) {
            const e = packet.g1();
            this.member8500 = new Array(e);
            for (let j = 0; j < e; j++) {
                this.member8500[j] = packet.g1s();
            }
        } else if (i === 43) {
            this.minimenucolour = packet.g4s();
            this.minimenucolour_set = true;
        } else if (i === 44) {
            const B = packet.g2();
            let h = 0;
            for (var u: any = B; u > 0; u = u >> 1) {
                h++;
            }
            this.recolindex = new Array(h);
            var q = 0;
            for (var u: any = 0; u < h; u++) {
                if ((B & (1 << u)) > 0) {
                    this.recolindex[u] = q++;
                } else {
                    this.recolindex[u] = -1;
                }
            }
        } else if (i === 45) {
            const y = packet.g2();
            let A = 0;
            for (var u: any = y; u > 0; u = u >> 1) {
                A++;
            }
            this.retexindex = new Array(A);
            var q = 0;
            for (var u: any = 0; u < A; u++) {
                if ((y & (1 << u)) > 0) {
                    this.retexindex[u] = q++;
                } else {
                    this.retexindex[u] = -1;
                }
            }
        } else if (i === 65) {
            this.stockmarket = true;
        } else if (i === 78) {
            if (this.manwear === undefined) {
                this.manwear = new ObjWearModels({});
            }
            this.manwear.setWear3(packet.gSmart2or4null());
        } else if (i === 79) {
            if (this.womanwear === undefined) {
                this.womanwear = new ObjWearModels({});
            }
            this.womanwear.setWear3(packet.gSmart2or4null());
        } else if (i === 90) {
            if (this.manwear === undefined) {
                this.manwear = new ObjWearModels({});
            }
            this.manwear.setHead1(packet.gSmart2or4null());
        } else if (i === 91) {
            if (this.womanwear === undefined) {
                this.womanwear = new ObjWearModels({});
            }
            this.womanwear.setHead1(packet.gSmart2or4null());
        } else if (i === 92) {
            if (this.manwear === undefined) {
                this.manwear = new ObjWearModels({});
            }
            this.manwear.setHead2(packet.gSmart2or4null());
        } else if (i === 93) {
            if (this.womanwear === undefined) {
                this.womanwear = new ObjWearModels({});
            }
            this.womanwear.setHead2(packet.gSmart2or4null());
        } else if (i === 94) {
            this.category = packet.g2();
        } else if (i === 95) {
            this.an2d[2] = packet.g2();
        } else if (i === 96) {
            this.dummyitem = packet.g1();
        } else if (i === 97) {
            this.certlink = packet.g2();
        } else if (i === 98) {
            this.certtemplate = packet.g2();
        } else if (i >= 100 && i < 110) {
            if (this.count_obj === null) {
                this.count_obj = new Array(10);
                this.count_co = new Array(10);
            }
            this.count_obj[i - 100] = packet.g2();
            this.count_co[i - 100] = packet.g2();
        } else if (i >= 110 && i <= 112) {
            if (this.resize === null) {
                this.resize = new Float32Array([128, 128, 128]);
            }
            this.resize[i - 110] = packet.g2();
        } else if (i === 113) {
            this.ambient = packet.g1s();
        } else if (i === 114) {
            this.contrast = packet.g1s() * 5;
        } else if (i === 115) {
            this.team = packet.g1();
        } else if (i === 121) {
            this.lentlink = packet.g2();
        } else if (i === 122) {
            this.lenttemplate = packet.g2();
        } else if (i === 125) {
            if (this.manwear === undefined) {
                this.manwear = new ObjWearModels({});
            }
            this.manwear.getOffset()[0] = packet.g1s() << MapConstants.TILE_BITS_SCALE;
            this.manwear.getOffset()[1] = packet.g1s() << MapConstants.TILE_BITS_SCALE;
            this.manwear.getOffset()[2] = packet.g1s() << MapConstants.TILE_BITS_SCALE;
        } else if (i === 126) {
            if (this.womanwear === undefined) {
                this.womanwear = new ObjWearModels({});
            }
            this.womanwear.getOffset()[0] = packet.g1s() << MapConstants.TILE_BITS_SCALE;
            this.womanwear.getOffset()[1] = packet.g1s() << MapConstants.TILE_BITS_SCALE;
            this.womanwear.getOffset()[2] = packet.g1s() << MapConstants.TILE_BITS_SCALE;
        } else if (i === 132) {
            const z = packet.g1();
            this.quest = new Array(z);
            for (let v = 0; v < z; v++) {
                this.quest[v] = packet.g2();
            }
        } else if (i === 134) {
            this.picksizeshift = packet.g1();
        } else if (i === 139) {
            this.boughtlink = packet.g2();
        } else if (i === 140) {
            this.boughttemplate = packet.g2();
        } else if (i >= 142 && i < 147) {
            if (this.cursor === null) {
                this.cursor = new Array(a);
                for (var E = 0; E < a; E++) {
                    this.cursor[E] = -1;
                }
            }
            this.cursor[i - 142] = packet.g2();
        } else if (i >= 150 && i < 155) {
            if (this.icursor === null) {
                this.icursor = new Array(b);
                for (var E = 0; E < b; E++) {
                    this.icursor[E] = -1;
                }
            }
            this.icursor[i - 150] = packet.g2();
        } else if (i === 156) {
            this.shadowed = false;
        } else if (i === 157) {
            this.randomisepos = true;
        } else if (i === 161) {
            this.shardlink = packet.g2();
        } else if (i === 162) {
            this.shardtemplate = packet.g2();
        } else if (i === 163) {
            this.shardcount = packet.g2();
        } else if (i === 164) {
            this.shardname = packet.gjstr();
        } else if (i === 165) {
            this.stackable = 2;
        } else if (i === 249) {
            const g = packet.g1();
            if (this.params === null) {
                this.params = {};
            }
            for (let k = 0; k < g; k++) {
                const s = packet.g1() === 1;
                const r = packet.g3();
                if (s) {
                    this.params[r] = packet.gjstr();
                } else {
                    this.params[r] = packet.g4s();
                }
            }
        }
    }
    postDecode() {}
    getParam(h, g) {
        if (this.params === null) {
            return g;
        }
        const e = this.params[h];
        if (e === undefined) {
            return g;
        } else {
            return e;
        }
    }
    member2915(h, g) {
        if (this.params === null) {
            return g;
        }
        const e = this.params[h];
        if (e === undefined) {
            return g;
        } else {
            return e;
        }
    }
    getWear(e, h) {
        let g = null;
        if (e) {
            if (h !== undefined && h.getWomanWear() !== null) {
                g = h.getWomanWear();
            } else {
                g = this.getWomanWear();
            }
        } else if (h !== undefined && h.getManWear() !== null) {
            g = h.getManWear();
        } else {
            g = this.getManWear();
        }
        return g;
    }
    getCountObj(e) {
        if (this.count_obj !== null && e > 1) {
            let g = -1;
            for (let h = 0; h < 10; h++) {
                if (e >= this.count_co[h] && this.count_co[h] !== 0) {
                    g = this.count_obj[h];
                }
            }
            if (g !== -1) {
                return this.myList.list(g);
            }
        }
        return this;
    }
    member7545(e, j) {
        const wear = this.getWear(e, j);
        if (wear === null || wear.getWear1() === -1) {
            return true;
        }
        let i = true;
        const h = this.myList.getResourceProvider();
        if (!h.groupReady(Js5Archive.JS5_MODELS, wear.getWear1())) {
            i = false;
        }
        if (wear.getWear2() !== -1 && !h.groupReady(Js5Archive.JS5_MODELS, wear.getWear2())) {
            i = false;
        }
        if (wear.getWear3() !== -1 && !h.groupReady(Js5Archive.JS5_MODELS, wear.getWear3())) {
            i = false;
        }
        return i;
    }
    member7417(h) {
        const file = this.myList.getResourceProvider().getFile(Js5Archive.JS5_MODELS, h, 0, Js5FetchPriority.member840, Priority.HIGH);
        if (file === null || file === undefined) {
            return null;
        }
        const model = new Model(file);
        if (model.member2197() < 13) {
            model.member2226(2);
        }
        return model;
    }
    member9859(e, g) {
        if (this.recol_s !== null) {
            if (g !== undefined && g.getRecolD() !== null) {
                e.member2228(this.recol_s, g.getRecolD());
            } else if (this.recol_d !== null) {
                e.member2228(this.recol_s, this.recol_d);
            }
        }
        if (this.retex_s !== null) {
            if (g !== undefined && g.getRetexD() !== null) {
                e.member2230(this.retex_s, g.getRetexD());
            } else if (this.retex_d !== null) {
                e.member2230(this.retex_s, this.retex_d);
            }
        }
    }
    member7429(g, m) {
        const wear = this.getWear(g, m);
        if (wear === null || wear.getWear1() === -1) {
            return null;
        }
        let model = null;
        const j = this.member7417(wear.getWear1());
        if (j === null) {
            return null;
        }
        if (wear.getWear2() !== -1) {
            const h = this.member7417(wear.getWear2());
            if (h === null) {
                return null;
            }
            if (wear.getWear3() !== -1) {
                const e = this.member7417(wear.getWear3());
                if (e === null) {
                    return null;
                }
                model = new Model(undefined, [j, h, e]);
            } else {
                model = new Model(undefined, [j, h]);
            }
        } else {
            model = j;
        }
        model.translate(wear.getOffset());
        this.member9859(model, m);
        return model;
    }
    member7546(e, j) {
        const wear = this.getWear(e, j);
        if (wear === null || wear.getHead1() === -1) {
            return true;
        }
        let i = true;
        const h = this.myList.getResourceProvider();
        if (!h.groupReady(Js5Archive.JS5_MODELS, wear.getHead1())) {
            i = false;
        }
        if (wear.getHead2() !== -1 && !h.groupReady(Js5Archive.JS5_MODELS, wear.getHead2())) {
            i = false;
        }
        return i;
    }
    member7427(e, m) {
        const wear = this.getWear(e, m);
        if (wear === null || wear.getHead1() === -1) {
            return null;
        }
        let model = null;
        const j = this.myList.getResourceProvider();
        const i = this.member7417(wear.getHead1());
        if (wear.getHead2() !== -1) {
            const g = this.member7417(wear.getHead2());
            model = new Model(undefined, [i, g]);
        } else {
            model = i;
        }
        this.member9859(model, m);
        return model;
    }
    member9860(e) {
        if (e !== undefined) {
            if (e.member7812(this.model$1) !== null) {
                return true;
            }
        } else if (this.myList.member9861().find(this.model$1) !== null) {
            return true;
        }
        if (this.myList.member9862().find(this.model$1) !== null) {
            return true;
        }
        const g = this.myList.getResourceProvider();
        return g.groupReady(Js5Archive.JS5_MODELS, this.model$1);
    }
    member2008(h) {
        let g = this.myList.member9862().find(this.myID);
        if (g === null) {
            g = this.member7417(this.model$1);
            if (g === null) {
                return null;
            }
            if (this.resize !== null) {
                g.scale(this.resize[0] / 128, this.resize[1] / 128, this.resize[2] / 128);
            }
            if (this.recol_s !== null) {
                if (this.member8500 !== null) {
                    throw new Error('1286 ' + this.myID);
                } else {
                    g.member2228(this.recol_s, this.recol_d);
                }
            }
            if (this.retex_s !== null) {
                g.member2230(this.retex_s, this.retex_d);
            }
            this.myList.member9862().put(g, 1, this.myID);
        }
        if (h !== undefined) {
            const e = g.clone();
            h.member7802(e);
            h.member7805(e);
            return e;
        }
        return g;
    }
    member6958(i, g) {
        if (g !== undefined) {
            var e: any = g.member7812(this.myID);
            if (e !== null) {
                return e;
            }
        } else {
            var e: any = this.myList.member9861().find(this.myID);
            if (e !== null) {
                return e;
            }
        }
        const h = this.member2008(g);
        if (h === null) {
            return null;
        }
        var e: any = new ModelRT7(h, undefined, i);
        if (g !== undefined) {
            g.member7813(this.myID, e);
        } else {
            this.myList.member9861().put(e, 1, this.myID);
        }
        return e;
    }
    member9863(e, g) {
        const countObj = this.getCountObj(e);
        if (countObj === null) {
            return null;
        }
        return countObj.member9860(g);
    }
    member9864(i, e, g) {
        const countObj = this.getCountObj(e);
        if (countObj === null) {
            return null;
        }
        return countObj.member6958(i, g);
    }
    member7423(e, g) {
        const countObj = this.getCountObj(e);
        if (countObj === null) {
            return null;
        }
        return countObj.member2008(g);
    }
    member9865(j, i, e, g) {
        this.model$1 = i.model$1;
        this.desc = i.desc;
        this.an2d = i.an2d;
        this.of2d = i.of2d;
        this.name = e.name;
        this.member8259 = e.member8259;
        const h = g === undefined;
        const k = j === DerivedObjType.member9814 ? i : e;
        this.recol_s = k.recol_s;
        this.recol_d = k.recol_d;
        this.member8500 = k.member8500;
        this.retex_s = k.retex_s;
        this.retex_d = k.retex_d;
        if (j === DerivedObjType.member9814) {
            this.cost = e.cost;
            this.stackable = 1;
            return;
        } else if (j === DerivedObjType.member9817) {
            this.name = this.shardname;
            this.cost = Math.floor(e.cost / e.shardcount);
            this.stackable = 1;
            this.stockmarket = e.stockmarket;
            this.category = i.category;
            this.cursor = i.cursor;
            this.icursor = i.icursor;
            this.iop = e.iop.slice(0);
            this.iop[0] = LocalisedText.member6708[this.member9820];
            this.iop[4] = g;
            return;
        } else {
            this.cost = 0;
            this.stackable = e.stackable;
        }
        this.wearpos = e.wearpos;
        this.wearpos2 = e.wearpos2;
        this.wearpos3 = e.wearpos3;
        this.manwear = e.manwear;
        this.womanwear = e.womanwear;
        this.category = e.category;
        this.team = e.team;
        this.groundOp = e.groundOp.slice(0);
        this.iop = e.iop.slice(0);
        this.iop[4] = g;
        this.params = e.params;
    }
}
