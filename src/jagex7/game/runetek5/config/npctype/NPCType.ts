// 858 bootstrap.bmn (module 528)
import { MoveSpeed } from '../../movement/MoveSpeed';
import { vec3 } from '../../../../glMatrix/vec3';
import { AABB } from '../../../../math/primitives/AABB';
import { ModeGame } from '../../../../constants/ModeGame';
import { VarDomainType } from '../vartype/constants/VarDomainType';
import { BuildNPCMain } from '../../assetbuilder/jobs/buildnpc/BuildNPCMain';
import { ModelRT7 } from '../../../../graphics/runetek7/model/ModelRT7';
import { Model } from '../../../../graphics/runetek5/model/Model';
import { Js5Archive } from '../Js5Archive';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { MapConstants } from '../../../../constants/MapConstants';
const b = true;
const a = 6;
export class NPCType {
    op: any = null;
    declare myID: any;
    declare myList: any;
    declare name: string;
    declare member8259: boolean;
    declare cursor: any[];
    declare attackcursor: number;
    declare quest: any[];
    declare headicon_id: any[];
    declare headicon_subid: any[];
    declare icon: number;
    declare overlayheight: number;
    declare reprioritiseattackop: number;
    declare vislevel: number;
    declare params: any;
    declare shadowed: boolean;
    declare spotshadowtexture: number;
    declare spotshadowtexturealpha: number;
    declare models: any[];
    declare headmodel: any[];
    declare modeloffset: any[];
    declare recol_s: any[];
    declare recol_d: any[];
    declare member8500: any[];
    declare recolindex: any[];
    declare retex_s: any[];
    declare retex_d: any[];
    declare retexindex: any[];
    declare tint_strength: number;
    declare resize: any;
    declare ambient: number;
    declare contrast: number;
    declare antimacro: boolean;
    declare member8512: number;
    declare picksizeshift: number;
    declare clickbox: any;
    declare bas: number;
    declare tileUnit: number;
    declare drawabove: boolean;
    declare drawbelow: boolean;
    declare follower: boolean;
    declare turnspeed: number;
    declare active: boolean;
    declare walksmoothing: boolean;
    declare spotshadow: boolean;
    declare member8520: number;
    declare respawndir: any;
    declare defaultmovemode: any;
    declare minimap: boolean;
    declare mapelement: number;
    declare multinpc: any[];
    declare multivar: number;
    declare multivarbit: number;
    declare bgsound_ready: number;
    declare bgsound_crawl: number;
    declare bgsound_walk: number;
    declare bgsound_run: number;
    declare bgsound_range: number;
    declare bgsound_size: number;
    declare bgsound_volume: number;
    declare member8535: boolean;
    declare bgsound_minrate: number;
    declare bgsound_maxrate: number;
    declare member8538: boolean;
    declare headmodel_count: any;
    declare member8564: any;
    declare tint_hue: any;
    declare tint_saturation: any;
    declare tint_lightness: any;
    constructor(myID, myList, op) {
        if (myID !== undefined && myList !== undefined && op !== undefined) {
            this.myID = myID;
            this.myList = myList;
            this.op = op;
        } else {
            throw new Error('1665 ');
        }
        this.name = 'null';
        this.member8259 = false;
        this.cursor = null;
        this.attackcursor = -1;
        this.quest = null;
        this.headicon_id = undefined;
        this.headicon_subid = undefined;
        this.icon = -1;
        this.overlayheight = -1;
        this.reprioritiseattackop = -1;
        this.vislevel = -1;
        this.params = null;
        this.shadowed = true;
        this.spotshadowtexture = -1;
        this.spotshadowtexturealpha = 0;
        this.models = null;
        this.headmodel = null;
        this.modeloffset = undefined;
        this.recol_s = null;
        this.recol_d = null;
        this.member8500 = null;
        this.recolindex = null;
        this.retex_s = null;
        this.retex_d = null;
        this.retexindex = null;
        (this.tint_hue, this.tint_saturation, this.tint_lightness);
        this.tint_strength = 0;
        this.resize = null;
        ((this.ambient = 64), (this.contrast = 0));
        this.antimacro = true;
        this.member8512 = 0;
        this.picksizeshift = 0;
        this.clickbox = null;
        this.bas = -1;
        this.tileUnit = 1;
        this.drawabove = false;
        this.drawbelow = false;
        this.follower = false;
        this.turnspeed = 32;
        this.active = true;
        this.walksmoothing = true;
        this.spotshadow = true;
        this.member8520 = 0;
        this.respawndir = Math.PI;
        this.defaultmovemode = MoveSpeed.WALK;
        this.minimap = true;
        this.mapelement = -1;
        this.multinpc = null;
        this.multivar = -1;
        this.multivarbit = -1;
        this.bgsound_ready = -1;
        this.bgsound_crawl = -1;
        this.bgsound_walk = -1;
        this.bgsound_run = -1;
        this.bgsound_range = 0;
        this.bgsound_size = 0;
        this.bgsound_volume = 255;
        this.member8535 = false;
        ((this.bgsound_minrate = 256), (this.bgsound_maxrate = 256));
        this.member8538 = false;
    }
    member682() {
        return this.myID;
    }
    getOps() {
        return this.op;
    }
    getName() {
        return this.name;
    }
    getCursor(d) {
        if (this.cursor === null) {
            return -1;
        } else {
            return this.cursor[d];
        }
    }
    getReprioritiseAttackOp() {
        return this.reprioritiseattackop;
    }
    getVisLevel() {
        return this.vislevel;
    }
    getQuests() {
        return this.quest;
    }
    getIcon() {
        return this.icon;
    }
    member4383() {
        return this.shadowed;
    }
    getSpotShadowTexture() {
        return this.spotshadowtexture;
    }
    getSpotShadowTextureAlpha() {
        return this.spotshadowtexturealpha;
    }
    getOverlayHeight() {
        return this.overlayheight;
    }
    getModels$1() {
        return this.models;
    }
    getHeadModels() {
        return this.headmodel;
    }
    getHeadIconIDs() {
        return this.headicon_id;
    }
    getHeadIconSubIDs() {
        return this.headicon_subid;
    }
    getRecolS() {
        return this.recol_s;
    }
    getRecolD() {
        return this.recol_d;
    }
    getRecolIndices() {
        return this.recolindex;
    }
    getRetexS() {
        return this.retex_s;
    }
    getRetexD() {
        return this.retex_d;
    }
    getRetexIndices() {
        return this.retexindex;
    }
    getResize() {
        return this.resize;
    }
    getAmbient() {
        return this.ambient;
    }
    getPickSizeShift() {
        return this.picksizeshift;
    }
    getClickbox() {
        return this.clickbox;
    }
    member8548() {
        return this.member8512;
    }
    getBAS() {
        return this.bas;
    }
    member7678() {
        return this.tileUnit;
    }
    getTurnSpeed() {
        return this.turnspeed;
    }
    getActive() {
        return this.active;
    }
    getFollower() {
        return this.follower;
    }
    getDrawAbove() {
        return this.drawabove;
    }
    getDrawBelow() {
        return this.drawbelow;
    }
    getMinimap() {
        return this.minimap;
    }
    getMapElement() {
        return this.mapelement;
    }
    getBackgroundSoundReady() {
        return this.bgsound_ready;
    }
    getBackgroundSoundCrawl() {
        return this.bgsound_crawl;
    }
    getBackgroundSoundWalk() {
        return this.bgsound_walk;
    }
    getBackgroundSoundRun() {
        return this.bgsound_run;
    }
    getBackgroundSoundRange() {
        return this.bgsound_range;
    }
    getBackgroundSoundSize() {
        return this.bgsound_size;
    }
    getBackgroundSoundVolume() {
        return this.bgsound_volume;
    }
    member8560() {
        return this.member8535;
    }
    getBackgroundSoundMinRate() {
        return this.bgsound_minrate;
    }
    getBackgroundSoundMaxRate() {
        return this.bgsound_maxrate;
    }
    decode(packet) {
        let e = -1;
        while (true) {
            const d = packet.g1();
            if (d === 0) {
                break;
            }
            this.decodeNext(packet, d, e);
            if (packet.getPos() > packet.getSize()) {
                throw new Error('1666 ' + this.myID + '1666 ' + d + '1666 ' + e);
            }
            e = d;
        }
    }
    decodeNext(packet, i, F) {
        if (i === 1) {
            var z = packet.g1();
            this.models = new Array(z);
            for (var D = 0; D < z; D++) {
                this.models[D] = packet.gSmart2or4null();
            }
        } else if (i === 2) {
            this.name = packet.gjstr();
        } else if (i === 12) {
            this.tileUnit = packet.g1();
        } else if (i >= 30 && i < 35) {
            this.op[i - 30] = packet.gjstr();
        } else if (i === 39) {
            this.contrast = packet.g1s() * 5;
        } else if (i === 40) {
            const A = packet.g1();
            this.recol_s = new Array(A);
            this.recol_d = new Array(A);
            for (let u = 0; u < A; u++) {
                this.recol_s[u] = packet.g2();
                this.recol_d[u] = packet.g2();
            }
        } else if (i === 41) {
            const M = packet.g1();
            this.retex_s = new Array(M);
            this.retex_d = new Array(M);
            for (let t = 0; t < M; t++) {
                this.retex_s[t] = packet.g2s();
                this.retex_d[t] = packet.g2s();
            }
        } else if (i === 42) {
            const e = packet.g1();
            this.member8500 = new Array(e);
            for (let m = 0; m < e; m++) {
                this.member8500[m] = packet.g1s();
            }
        } else if (i === 44) {
            const J = packet.g2();
            let h = 0;
            for (var B: any = J; B > 0; B = B >> 1) {
                h++;
            }
            this.recolindex = new Array(h);
            var v = 0;
            for (var B: any = 0; B < h; B++) {
                if ((J & (1 << B)) > 0) {
                    this.recolindex[B] = v++;
                } else {
                    this.recolindex[B] = -1;
                }
            }
        } else if (i === 45) {
            const H = packet.g2();
            let I = 0;
            for (var B: any = H; B > 0; B = B >> 1) {
                I++;
            }
            this.retexindex = new Array(I);
            var v = 0;
            for (var B: any = 0; B < I; B++) {
                if ((H & (1 << B)) > 0) {
                    this.retexindex[B] = v++;
                } else {
                    this.retexindex[B] = -1;
                }
            }
        } else if (i === 60) {
            this.headmodel_count = packet.g1();
            this.headmodel = new Array(z);
            for (D = 0; D < this.headmodel_count; D++) {
                this.headmodel[D] = packet.gSmart2or4null();
            }
        } else if (i === 93) {
            this.minimap = false;
        } else if (i === 95) {
            this.vislevel = packet.g2();
        } else if (i === 97 || i === 98) {
            if (this.resize === null) {
                this.resize = vec3.create();
                this.resize[0] = this.resize[1] = this.resize[2] = 128;
            }
            if (i === 97) {
                this.resize[0] = this.resize[2] = packet.g2();
            } else {
                this.resize[1] = packet.g2();
            }
        } else if (i === 99) {
            this.drawabove = true;
        } else if (i === 100) {
            this.ambient = packet.g1s() + 64;
        } else if (i === 101) {
            this.contrast = packet.g1s() * 5;
        } else if (i === 102) {
            const E = packet.g1();
            let L = 0;
            var B: any = E;
            while (B !== 0) {
                L++;
                B >>= 1;
            }
            this.headicon_id = new Array(L);
            this.headicon_subid = new Array(L);
            for (var N = 0; N < L; N++) {
                if ((E & (1 << N)) === 0) {
                    this.headicon_id[N] = -1;
                    this.headicon_subid[N] = -1;
                } else {
                    this.headicon_id[N] = packet.gSmart2or4null();
                    this.headicon_subid[N] = packet.gSmart1or2null();
                }
            }
        } else if (i === 103) {
            this.turnspeed = packet.g2();
        } else if (i === 106 || i === 118) {
            this.multivarbit = packet.g2();
            if (this.multivarbit === 65535) {
                this.multivarbit = -1;
            }
            this.multivar = packet.g2();
            if (this.multivar === 65535) {
                this.multivar = -1;
            }
            let d = -1;
            if (i === 118) {
                d = packet.g2();
                if (d === 65535) {
                    d = -1;
                }
            }
            const k = packet.g1();
            this.multinpc = new Array(k + 2);
            for (let j = 0; j <= k; j++) {
                this.multinpc[j] = packet.g2();
                if (this.multinpc[j] === 65535) {
                    this.multinpc[j] = -1;
                }
            }
            this.multinpc[k + 1] = d;
        } else if (i === 107) {
            this.active = false;
        } else if (i === 109) {
            this.walksmoothing = false;
        } else if (i === 111) {
            this.spotshadow = false;
        } else if (i === 113) {
            packet.g2();
            packet.g2();
        } else if (i === 114) {
            packet.g1s();
            packet.g1s();
        } else if (i === 119) {
            this.member8520 = packet.g1();
        } else if (i === 121) {
            this.modeloffset = new Array(this.models.length);
            const r = packet.g1();
            for (let o = 0; o < r; o++) {
                const s = packet.g1();
                this.modeloffset[s] = vec3.create();
                this.modeloffset[s][0] = packet.g1s();
                this.modeloffset[s][1] = packet.g1s();
                this.modeloffset[s][2] = packet.g1s();
            }
        } else if (i === 123) {
            this.overlayheight = packet.g2();
        } else if (i === 125) {
            this.respawndir = packet.g1s();
        } else if (i === 127) {
            this.bas = packet.g2();
        } else if (i === 128) {
            this.defaultmovemode = packet.g1();
        } else if (i === 134) {
            this.bgsound_ready = packet.g2();
            if (this.bgsound_ready === 65535) {
                this.bgsound_ready = -1;
            }
            this.bgsound_crawl = packet.g2();
            if (this.bgsound_crawl === 65535) {
                this.bgsound_crawl = -1;
            }
            this.bgsound_walk = packet.g2();
            if (this.bgsound_walk === 65535) {
                this.bgsound_walk = -1;
            }
            this.bgsound_run = packet.g2();
            if (this.bgsound_run === 65535) {
                this.bgsound_run = -1;
            }
            this.bgsound_range = packet.g1();
        } else if (i === 137) {
            this.attackcursor = packet.g2();
            if (this.cursor === null) {
                this.cursor = new Array(a);
                for (var N = 0; N < a; N++) {
                    this.cursor[N] = -1;
                }
            }
            this.cursor[1] = this.attackcursor;
        } else if (i === 138) {
            this.icon = packet.gSmart2or4null();
        } else if (i === 139) {
            this.member8564 = packet.gSmart2or4null();
        } else if (i === 140) {
            this.bgsound_volume = packet.g1();
        } else if (i === 141) {
            this.follower = true;
        } else if (i === 142) {
            this.mapelement = packet.g2();
        } else if (i === 143) {
            this.drawbelow = true;
        } else if (i >= 150 && i < 155) {
            this.op[i - 150] = packet.gjstr();
            if (!this.myList.getAllowMembers()) {
                this.op[i - 150] = null;
            }
        } else if (i === 155) {
            this.tint_hue = packet.g1s();
            this.tint_saturation = packet.g1s();
            this.tint_lightness = packet.g1s();
            this.tint_strength = packet.g1s();
        } else if (i === 158) {
            this.reprioritiseattackop = 1;
        } else if (i === 159) {
            this.reprioritiseattackop = 0;
        } else if (i === 160) {
            const G = packet.g1();
            this.quest = new Array(G);
            for (let C = 0; C < G; C++) {
                this.quest[C] = packet.g2();
            }
        } else if (i === 162) {
            this.member8535 = true;
        } else if (i === 163) {
            packet.g1();
        } else if (i === 164) {
            this.bgsound_minrate = packet.g2();
            this.bgsound_maxrate = packet.g2();
        } else if (i === 165) {
            this.picksizeshift = packet.g1();
        } else if (i === 168) {
            this.bgsound_size = packet.g1();
        } else if (i === 169) {
            this.antimacro = false;
        } else if (i >= 170 && i < 176) {
            if (this.cursor === null) {
                this.cursor = new Array(a);
                for (var N = 0; N < a; N++) {
                    this.cursor[N] = -1;
                }
            }
            this.cursor[i - 170] = packet.g2();
        } else if (i === 178) {
            this.shadowed = false;
        } else if (i === 179) {
            this.clickbox = AABB({
                clickboxPacket: packet
            });
        } else if (i === 180) {
            this.member8512 = (packet.g1() * 1000) / 50;
        } else if (i === 181) {
            this.spotshadowtexture = packet.g2();
            this.spotshadowtexturealpha = packet.g1();
        } else if (i === 182) {
            this.member8538 = true;
        } else if (i === 249) {
            const g = packet.g1();
            if (this.params === null) {
                this.params = {};
            }
            for (let q = 0; q < g; q++) {
                const y = packet.g1() === 1;
                const x = packet.g3();
                if (y) {
                    this.params[x] = packet.gjstr();
                } else {
                    this.params[x] = packet.g4s();
                }
            }
        }
    }
    postDecode() {
        if (this.models === null) {
            this.models = new Array(0);
        }
        if (this.reprioritiseattackop === -1) {
            if (this.myList.member8566() === ModeGame.RUNESCAPE) {
                this.reprioritiseattackop = 1;
            } else {
                this.reprioritiseattackop = 0;
            }
        }
    }
    isMultiNPC() {
        return this.multinpc !== null;
    }
    member8568() {
        return this.member8538;
    }
    getMultiNPC() {
        if (this.multinpc === null || this.myList.getVarValueProvider() === null) {
            return this;
        }
        let h = -1;
        if (this.multivarbit !== -1) {
            const varBitType = this.myList.getVarTypeProvider().getVarBitType(this.multivarbit);
            if (varBitType !== null) {
                h = this.myList.getVarValueProvider().getVarBitValue(varBitType);
            }
        } else if (this.multivar !== -1) {
            const varType = this.myList.getVarTypeProvider().getVarType(VarDomainType.PLAYER, this.multivar);
            if (varType !== null) {
                h = this.myList.getVarValueProvider().getVarValue(varType);
            }
        }
        if (h < 0 || h >= this.multinpc.length - 1) {
            const e = this.multinpc[this.multinpc.length - 1];
            if (e !== -1) {
                return this.myList.list(e);
            } else {
                return undefined;
            }
        }
        if (this.multinpc[h] === -1) {
            return undefined;
        }
        return this.myList.list(this.multinpc[h]);
    }
    member8571(e, n, r, j, o) {
        let k = this.myID;
        if (o !== undefined) {
            k += o.member6608() * Math.pow(2, 16);
        }
        const d = this.myList.member8572();
        const s = d.find(k);
        if (s === null) {
            var m: any = this.myList.member8573().find(k);
            if (m === null) {
                if (this.myList.member8573().getRemaining() > 0) {
                    var m: any = new BuildNPCMain(r, this, o);
                    if (n.member2913(m)) {
                        this.myList.member8573().put(m, 1, k);
                    }
                    return null;
                } else {
                    return null;
                }
            } else {
                const status = m.getStatus();
                if (!status.member2834) {
                    return null;
                } else if (!status.member2838) {
                    this.myList.member8573().remove(k);
                    return null;
                } else {
                    const i = m.member2868();
                    let h = undefined;
                    if (i !== null) {
                        const modelRT7 = new ModelRT7(undefined, undefined, e, undefined, undefined, undefined, i.member680);
                        h = {
                            member2375: modelRT7
                        };
                        if (i.member2603 !== undefined) {
                            h.member2603 = new Model(undefined, undefined, i.member2603);
                        }
                        d.put(h, 1, k);
                    }
                    this.myList.member8573().remove(k);
                    m.member2860();
                    if (h !== undefined) {
                        h.member2375.uploadState();
                    }
                    return h;
                }
            }
        } else {
            return s;
        }
    }
    member7429(i, h, d, j) {
        if (this.multinpc !== null) {
            const multiNPC = this.getMultiNPC();
            if (multiNPC === undefined || multiNPC === null) {
                return null;
            }
            return multiNPC.member7429(i, h, d, j);
        }
        const g = this.member8571(i, h, d, this.models, j);
        if (g === undefined) {
            return undefined;
        } else if (g !== null) {
            return g.member2603;
        } else {
            return null;
        }
    }
    member7428(i, h, d, j) {
        if (this.multinpc !== null) {
            const multiNPC = this.getMultiNPC();
            if (multiNPC === undefined || multiNPC === null) {
                return null;
            }
            return multiNPC.member7428(i, h, d, j);
        }
        const g = this.member8571(i, h, d, this.models, j);
        if (g === undefined) {
            return undefined;
        } else if (g !== null) {
            return g.member2375;
        } else {
            return null;
        }
    }
    member7427(e) {
        if (this.multinpc !== null) {
            const multiNPC = this.getMultiNPC();
            if (multiNPC === undefined || multiNPC === null) {
                return null;
            }
            return multiNPC.member7427(e);
        }
        if (this.headmodel === null && (e === undefined || e.getModels$0() === undefined)) {
            return undefined;
        }
        return this.member2008(this.myList.member8574(), this.headmodel, e);
    }
    member7426(e, g) {
        if (this.multinpc !== null) {
            const multiNPC = this.getMultiNPC();
            if (multiNPC === undefined || multiNPC === null) {
                return null;
            }
            return multiNPC.member7426(e, g);
        }
        if (this.headmodel === null && (g === undefined || g.getModels$0() === undefined)) {
            return undefined;
        }
        return this.member6958(e, this.myList.member8575(), this.myList.member8574(), this.headmodel, g);
    }
    member2008(d, e, i) {
        let g = this.myID;
        if (i !== undefined) {
            g += i.member6608() * Math.pow(2, 16);
        }
        let model = d.find(g);
        if (model === null) {
            let j = e;
            if (i !== undefined && i.getModels$0() !== undefined) {
                j = i.getModels$0();
            }
            let m = true;
            for (var k = 0; k < j.length; k++) {
                if (j[k] != -1) {
                    if (!this.myList.getResourceProvider().fileReady(Js5Archive.JS5_MODELS, j[k], 0)) {
                        m = false;
                    }
                }
            }
            if (!m) {
                return null;
            }
            const h = new Array(j.length);
            for (k = 0; k < j.length; k++) {
                if (j[k] != -1) {
                    h[k] = new Model(this.myList.getResourceProvider().getFile(Js5Archive.JS5_MODELS, j[k], 0, Js5FetchPriority.member840));
                    if (h[k].member2197() < 13) {
                        h[k].member2226(MapConstants.TILE_BITS_SCALE);
                    }
                    if (this.modeloffset !== undefined && this.modeloffset[k] !== undefined) {
                        h[k].translate(this.modeloffset[k]);
                    }
                }
            }
            if (j.length === 1) {
                model = h[0];
            } else {
                model = new Model(undefined, h);
            }
            if (this.recol_s !== null) {
                if (i !== undefined && i.getRecolD() !== undefined) {
                    model.member2228(this.recol_s, i.getRecolD());
                } else if (this.member8500 !== null) {
                    throw new Error('1667 ');
                } else if (this.recol_d !== null) {
                    model.member2228(this.recol_s, this.recol_d);
                }
            }
            if (this.retex_s !== null) {
                if (i !== undefined && i.getRetexD() !== undefined) {
                    model.member2230(this.retex_s, i.getRetexD());
                } else if (this.retex_d !== null) {
                    model.member2230(this.retex_s, this.retex_d);
                }
            }
            if (this.ambient !== undefined) {
                model.member2232(this.ambient);
            }
            d.put(model, 1, g);
        }
        return model;
    }
    member6958(j, h, g, m, k) {
        let i = this.myID;
        if (k !== undefined) {
            i += k.member6608() * Math.pow(2, 16);
        }
        let modelRT7 = h.find(i);
        if (modelRT7 === null) {
            const d = this.member2008(g, m, k);
            if (d === null) {
                return null;
            }
            modelRT7 = new ModelRT7(d, undefined, j);
            h.put(modelRT7, 1, i);
        }
        return modelRT7;
    }
    getParam(g, e) {
        if (this.params === null) {
            return e;
        }
        const d = this.params[g];
        if (d === undefined) {
            return e;
        } else {
            return d;
        }
    }
    member2915(g, e) {
        if (this.params === null) {
            return e;
        }
        const d = this.params[g];
        if (d === undefined) {
            return e;
        } else {
            return d;
        }
    }
}
