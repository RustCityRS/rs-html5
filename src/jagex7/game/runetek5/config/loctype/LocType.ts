// 858 bootstrap.lt (module 775)
import { HillChange } from '../../../../graphics/runetek7/model/HillChange';
import { LocIndoorsOverride } from './LocIndoorsOverride';
import { LocFindability } from './LocFindability';
import { LocShape } from './LocShape';
import { vec3 } from '../../../../glMatrix/vec3';
import { AABB } from '../../../../math/primitives/AABB';
import { MapConstants } from '../../../../constants/MapConstants';
import { VarDomainType } from '../vartype/constants/VarDomainType';
import { BuildModelMain } from '../../assetbuilder/jobs/buildmodel/BuildModelMain';
import { AssetJobResult } from '../../assetbuilder/AssetJobResult';
const a = 6;
const b = 'null';
export class LocType {
    op: any = null;
    declare myID: any;
    declare myList: any;
    declare name: any;
    declare member8259: boolean;
    declare member10362: boolean;
    declare cursor: Int32Array;
    declare quest: Int32Array;
    declare params: any;
    declare model_shape: Int32Array;
    declare model$0: any[];
    declare resize: Int32Array;
    declare offset: Int32Array;
    declare member10364: any;
    declare mirror: boolean;
    declare recol_s: Uint32Array;
    declare recol_d: Uint32Array;
    declare member8500: Int32Array;
    declare recolindex: Int32Array;
    declare retex_s: Int32Array;
    declare retex_d: Int32Array;
    declare retexindex: Int32Array;
    declare tint_strength: number;
    declare antimacro: boolean;
    declare hillchange_mode: any;
    declare hillchange_value: number;
    declare ambient: number;
    declare contrast: number;
    declare member10365: boolean;
    declare hardshadow: boolean;
    declare shadowed: boolean;
    declare minimumLODLevelOverride: number;
    declare indoorsOverride: any;
    declare clickbox: any;
    declare anim: Int32Array;
    declare anim_weight: Int32Array;
    declare randomanimframe: boolean;
    declare member4368: boolean;
    declare width: number;
    declare length: number;
    declare blockwalk: number;
    declare blockrange: boolean;
    declare active: number;
    declare wallwidth: number;
    declare breakroutefinding: boolean;
    declare raiseobject: number;
    declare member10377: number;
    declare findable: boolean;
    declare findability: any;
    declare mapelement: number;
    declare msi: number;
    declare msirotate: boolean;
    declare msiangle: number;
    declare msimirror: boolean;
    declare multiloc: Int32Array;
    declare multivar: number;
    declare multivarbit: number;
    declare bgsound: number;
    declare bgsound_range: number;
    declare bgsound_size: number;
    declare bgsound_volume: number;
    declare member10385: boolean;
    declare bgsound_minrate: number;
    declare bgsound_maxrate: number;
    declare member2525: number;
    declare member2529: boolean;
    declare member2530: number;
    declare member2531: number;
    declare member2532: number;
    declare bgsound_mindelay: number;
    declare bgsound_maxdelay: number;
    declare bgsound_random: Int32Array;
    declare member2536: number;
    declare member2537: boolean;
    declare member2538: number;
    declare member2539: number;
    declare member2540: number;
    declare member10374: any;
    declare tint_hue: any;
    declare tint_saturation: any;
    declare tint_lightness: any;
    constructor(myID, myList, op) {
        if (myID !== undefined && myList !== undefined && op !== undefined) {
            this.myID = myID;
            this.myList = myList;
            this.op = op;
        } else {
            throw new Error('1812 ');
        }
        this.name = b;
        this.member8259 = false;
        this.member10362 = false;
        this.cursor = null;
        this.quest = null;
        this.params = null;
        this.model_shape = null;
        this.model$0 = null;
        this.resize = null;
        this.offset = null;
        this.member10364 = null;
        this.mirror = false;
        this.recol_s = null;
        this.recol_d = null;
        this.member8500 = null;
        this.recolindex = null;
        this.retex_s = null;
        this.retex_d = null;
        this.retexindex = null;
        (this.tint_hue, this.tint_saturation, this.tint_lightness);
        this.tint_strength = 0;
        this.antimacro = false;
        this.hillchange_mode = HillChange.member1852;
        this.hillchange_value = -1;
        this.ambient = 64;
        this.contrast = 0;
        this.member10365 = false;
        this.hardshadow = true;
        this.shadowed = true;
        this.minimumLODLevelOverride = -1;
        this.indoorsOverride = LocIndoorsOverride.NONE;
        this.clickbox = null;
        this.anim = null;
        this.anim_weight = null;
        this.randomanimframe = true;
        this.member4368 = false;
        this.width = 1;
        this.length = 1;
        this.blockwalk = 2;
        this.blockrange = true;
        this.active = -1;
        this.wallwidth = 64;
        this.breakroutefinding = false;
        this.raiseobject = -1;
        this.member10377 = 0;
        this.findable = false;
        this.findability = LocFindability.member9780;
        this.mapelement = -1;
        this.msi = -1;
        this.msirotate = false;
        this.msiangle = 0;
        this.msimirror = false;
        this.multiloc = null;
        ((this.multivar = -1), (this.multivarbit = -1));
        this.bgsound = -1;
        this.bgsound_range = 0;
        this.bgsound_size = 0;
        this.bgsound_volume = 255;
        this.member10385 = false;
        this.bgsound_minrate = 256;
        this.bgsound_maxrate = 256;
        this.member2525 = 0;
        this.member2529 = false;
        this.member2530 = 3000;
        this.member2531 = 0;
        this.member2532 = 1;
        this.bgsound_mindelay = 0;
        this.bgsound_maxdelay = 0;
        this.bgsound_random = undefined;
        this.member2536 = 0;
        this.member2537 = false;
        this.member2538 = 3000;
        this.member2539 = 0;
        this.member2540 = 1;
    }
    member682() {
        return this.myID;
    }
    getOps() {
        if (!this.myList.getAllowMembers() && this.member8259) {
            return null;
        }
        return this.op;
    }
    getName() {
        return this.name;
    }
    member4384() {
        return this.member10362;
    }
    getCursor(d) {
        if (this.cursor === null) {
            return -1;
        } else {
            return this.cursor[d];
        }
    }
    getQuests() {
        return this.quest;
    }
    getModelShapes() {
        return this.model_shape;
    }
    getModels$0() {
        return this.model$0;
    }
    getResize() {
        return this.resize;
    }
    getOffset() {
        return this.offset;
    }
    getMirror() {
        return this.mirror;
    }
    getRecolS() {
        return this.recol_s;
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
    getHillChangeMode() {
        return this.hillchange_mode;
    }
    getHillChangeValue() {
        return this.hillchange_value;
    }
    getAmbient() {
        return this.ambient;
    }
    getMinimumLODLevelOverride() {
        return this.minimumLODLevelOverride;
    }
    getIndoorsOverride() {
        return this.indoorsOverride;
    }
    member4383(d) {
        if (!this.shadowed) {
            return false;
        }
        if (d === LocShape.GROUNDDECOR && !this.hardshadow) {
            return false;
        }
        return true;
    }
    getClickbox() {
        return this.clickbox;
    }
    getAnim() {
        return this.anim;
    }
    member10386() {
        return this.member4368;
    }
    getLocWidth(d) {
        if (d === 0 || d === 2) {
            return this.width;
        } else {
            return this.length;
        }
    }
    getLocLength(d) {
        if (d === 0 || d === 2) {
            return this.length;
        } else {
            return this.width;
        }
    }
    getActive() {
        return this.active === 1;
    }
    getWallWidth() {
        return this.wallwidth;
    }
    member4385(d) {
        return d === LocShape.GROUNDDECOR ? this.member10377 : 0;
    }
    member4132(shape, e) {
        if (e) {
            return false;
        }
        return (LocShape.isCentrepiece(shape) && this.raiseobject === 1) || (shape === LocShape.GROUNDDECOR && this.member10377 !== 0);
    }
    isFindable() {
        return this.findable;
    }
    getFindability() {
        return this.findability;
    }
    getMapElement() {
        return this.mapelement;
    }
    getMSI() {
        return this.msi;
    }
    getMSIRotate() {
        return this.msirotate;
    }
    getMSIAngle() {
        return this.msiangle;
    }
    getMSIMirror() {
        return this.msimirror;
    }
    getBackgroundSound() {
        return this.bgsound;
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
        return true;
    }
    member10388() {
        return this.member10385;
    }
    getBackgroundSoundMinRate() {
        return this.bgsound_minrate;
    }
    getBackgroundSoundMaxRate() {
        return this.bgsound_maxrate;
    }
    member4387() {
        return this.member2525;
    }
    member4391() {
        return this.member2529;
    }
    member4392() {
        return this.member2530;
    }
    member4393() {
        return this.member2531;
    }
    member4394() {
        return this.member2532;
    }
    getBackgroundSoundMinDelay() {
        return this.bgsound_mindelay;
    }
    getBackgroundSoundMaxDelay() {
        return this.bgsound_maxdelay;
    }
    getBackgroundSoundRandom() {
        return this.bgsound_random;
    }
    member4396() {
        return this.member2536;
    }
    member4397() {
        return this.member2537;
    }
    member4398() {
        return this.member2538;
    }
    member4399() {
        return this.member2539;
    }
    member4400() {
        return this.member2540;
    }
    decode(packet) {
        let e = -1;
        while (true) {
            const d = packet.g1();
            if (d === undefined) {
                throw new Error('1813 ' + e);
                break;
            }
            if (d === 0) {
                break;
            }
            this.decodeNext(packet, d, e);
            e = d;
        }
    }
    decodeNext(packet, i, I) {
        if (i === 1) {
            const h = packet.g1();
            this.model_shape = new Int32Array(h);
            this.model$0 = new Array(h);
            for (let t = 0; t < h; t++) {
                this.model_shape[t] = packet.g1s();
                const x = packet.g1();
                this.model$0[t] = new Int32Array(x);
                for (let G = 0; G < x; G++) {
                    this.model$0[t][G] = packet.gSmart2or4null();
                }
            }
        } else if (i === 2) {
            this.name = packet.gjstr();
        } else if (i === 14) {
            this.width = packet.g1();
        } else if (i === 15) {
            this.length = packet.g1();
        } else if (i === 17) {
            this.blockwalk = 0;
            this.blockrange = false;
        } else if (i === 18) {
            this.blockrange = false;
        } else if (i === 19) {
            this.active = packet.g1();
        } else if (i === 21) {
            this.hillchange_mode = HillChange.FLOOR_SKEW;
        } else if (i === 22) {
        } else if (i === 23) {
        } else if (i === 24) {
            var D: any = packet.gSmart2or4null();
            if (D !== -1) {
                this.anim = Int32Array.of(D);
            }
        } else if (i === 27) {
            this.blockwalk = 1;
        } else if (i === 28) {
            this.wallwidth = packet.g1() << 2;
        } else if (i === 29) {
            this.ambient = packet.g1s() + 64;
        } else if (i >= 30 && i < 35) {
            this.op[i - 30] = packet.gjstr();
        } else if (i === 39) {
            this.contrast = packet.g1s() * 5;
        } else if (i === 40) {
            const y = packet.g1();
            this.recol_s = new Uint32Array(y);
            this.recol_d = new Uint32Array(y);
            for (let r = 0; r < y; r++) {
                this.recol_s[r] = packet.g2();
                this.recol_d[r] = packet.g2();
            }
        } else if (i === 41) {
            const O = packet.g1();
            this.retex_s = new Int32Array(O);
            this.retex_d = new Int32Array(O);
            for (let q = 0; q < O; q++) {
                this.retex_s[q] = packet.g2s();
                this.retex_d[q] = packet.g2s();
            }
        } else if (i === 42) {
            const d = packet.g1();
            this.member8500 = new Int32Array(d);
            for (let m = 0; m < d; m++) {
                this.member8500[m] = packet.g1s();
            }
        } else if (i === 44) {
            const M = packet.g2();
            let g = 0;
            for (var C: any = M; C > 0; C = C >> 1) {
                g++;
            }
            this.recolindex = new Int32Array(g);
            var s = 0;
            for (var C: any = 0; C < g; C++) {
                if ((M & (1 << C)) > 0) {
                    this.recolindex[C] = s++;
                } else {
                    this.recolindex[C] = -1;
                }
            }
        } else if (i === 45) {
            const K = packet.g2();
            let L = 0;
            for (var C: any = K; C > 0; C = C >> 1) {
                L++;
            }
            this.retexindex = new Int32Array(L);
            var s = 0;
            for (var C: any = 0; C < L; C++) {
                if ((K & (1 << C)) > 0) {
                    this.retexindex[C] = s++;
                } else {
                    this.retexindex[C] = -1;
                }
            }
        } else if (i === 62) {
            this.mirror = true;
        } else if (i === 64) {
        } else if (i === 65 || i === 66 || i === 67) {
            if (this.resize === null) {
                this.resize = new Int32Array(3);
                this.resize[0] = this.resize[1] = this.resize[2] = 128;
            }
            this.resize[i - 65] = packet.g2();
        } else if (i === 69) {
            this.member10374 = packet.g1();
        } else if (i === 70 || i === 71 || i === 72) {
            if (this.offset === null) {
                this.offset = new Int32Array(3);
            }
            if (i === 71) {
                this.offset[i - 70] = -(packet.g2s() << 2);
            } else {
                this.offset[i - 70] = packet.g2s() << 2;
            }
        } else if (i === 73) {
        } else if (i === 74) {
            this.breakroutefinding = true;
        } else if (i === 75) {
            this.raiseobject = packet.g1();
        } else if (i === 77 || i === 92) {
            this.multivarbit = packet.g2();
            if (this.multivarbit == 65535) {
                this.multivarbit = -1;
            }
            this.multivar = packet.g2();
            if (this.multivar === 65535) {
                this.multivar = -1;
            }
            let B = -1;
            if (i === 92) {
                B = packet.gSmart2or4null();
            }
            const k = packet.g1();
            this.multiloc = new Int32Array(k + 2);
            for (let j = 0; j <= k; j++) {
                this.multiloc[j] = packet.gSmart2or4null();
            }
            this.multiloc[k + 1] = B;
        } else if (i === 78) {
            this.bgsound = packet.g2();
            this.bgsound_range = packet.g1();
        } else if (i === 79) {
            this.bgsound_mindelay = packet.g2() * 10;
            this.bgsound_maxdelay = packet.g2() * 10;
            this.bgsound_range = packet.g1();
            const A = packet.g1();
            this.bgsound_random = new Int32Array(A);
            for (let z = 0; z < A; z++) {
                this.bgsound_random[z] = packet.g2();
            }
        } else if (i === 81) {
            this.hillchange_mode = HillChange.TREE_SKEW;
            this.hillchange_value = packet.g1() * 256;
        } else if (i === 82) {
            this.member10365 = true;
        } else if (i === 88) {
            this.hardshadow = false;
        } else if (i === 89) {
            this.randomanimframe = false;
        } else if (i === 91) {
            this.member8259 = true;
        } else if (i === 93) {
            this.hillchange_mode = HillChange.ROTATE$1;
            this.hillchange_value = packet.g2();
        } else if (i === 94) {
            this.hillchange_mode = HillChange.CEILING_SKEW;
        } else if (i === 95) {
            this.hillchange_mode = HillChange.SKEW_TO_FIT;
            this.hillchange_value = packet.g2s();
        } else if (i === 97) {
            this.msirotate = true;
        } else if (i === 98) {
        } else if (i === 101) {
            this.msiangle = packet.g1();
        } else if (i === 102) {
            this.msi = packet.g2();
        } else if (i === 103) {
        } else if (i === 104) {
            this.bgsound_volume = packet.g1();
        } else if (i === 105) {
            this.msimirror = true;
        } else if (i === 106) {
            const H = packet.g1();
            let F = 0;
            this.anim = new Int32Array(H);
            this.anim_weight = new Int32Array(H);
            for (D = 0; D < H; D++) {
                this.anim[D] = packet.gSmart2or4null();
                F += this.anim_weight[D] = packet.g1();
            }
            for (var D: any = 0; D < H; D++) {
                this.anim_weight[D] = (this.anim_weight[D] * 65535) / F;
            }
        } else if (i === 107) {
            this.mapelement = packet.g2();
        } else if (i >= 150 && i < 155) {
            this.op[i - 150] = packet.gjstr();
        } else if (i === 160) {
            const J = packet.g1();
            this.quest = new Int32Array(J);
            for (let E = 0; E < J; E++) {
                this.quest[E] = packet.g2();
            }
        } else if (i === 162) {
            this.hillchange_mode = HillChange.ROTATE$1;
            this.hillchange_value = packet.g4s();
        } else if (i === 163) {
            this.tint_hue = packet.g1s();
            this.tint_saturation = packet.g1s();
            this.tint_lightness = packet.g1s();
            this.tint_strength = packet.g1s();
        } else if (i === 164 || i === 165 || i === 166) {
            if (this.member10364 === null) {
                this.member10364 = vec3.create();
            }
            this.member10364[i - 164] = packet.g2s();
        } else if (i === 167) {
            this.member10377 = packet.g2();
        } else if (i === 168) {
        } else if (i === 169) {
        } else if (i === 170) {
            packet.gSmart1or2s();
        } else if (i === 171) {
            packet.gSmart1or2s();
        } else if (i === 173) {
            this.bgsound_minrate = packet.g2();
            this.bgsound_maxrate = packet.g2();
        } else if (i === 177) {
        } else if (i === 178) {
            this.bgsound_size = packet.g1();
        } else if (i === 179) {
            this.member10385 = true;
        } else if (i === 186) {
            this.findability = packet.g1();
        } else if (i === 188) {
            this.findable = true;
        } else if (i === 189) {
            this.antimacro = true;
        } else if (i >= 190 && i < 196) {
            if (this.cursor === null) {
                this.cursor = new Int32Array(a);
                for (let P = 0; P < a; P++) {
                    this.cursor[P] = -1;
                }
            }
            this.cursor[i - 190] = packet.g2();
        } else if (i === 196) {
            this.minimumLODLevelOverride = packet.g1();
        } else if (i === 197) {
            this.indoorsOverride = packet.g1();
        } else if (i === 198) {
            this.member10362 = true;
        } else if (i === 199) {
            this.shadowed = false;
        } else if (i === 200) {
            this.member4368 = true;
        } else if (i === 201) {
            this.clickbox = AABB({
                clickboxPacket: packet
            });
        } else if (i === 249) {
            const e = packet.g1();
            if (this.params === null) {
                this.params = {};
            }
            for (let o = 0; o < e; o++) {
                const v = packet.g1() === 1;
                const u = packet.g3();
                if (v) {
                    this.params[u] = packet.gjstr();
                } else {
                    this.params[u] = packet.g4s();
                }
            }
        } else if (i === 250) {
            this.member2525 = packet.g1();
        } else if (i === 251) {
            this.member2529 = packet.g1();
        } else if (i === 252) {
            this.member2530 = packet.g2();
            this.member2531 = packet.g2();
            this.member2532 = packet.g2() / 1000;
        } else if (i === 253) {
            this.member2536 = packet.g1();
        } else if (i === 254) {
            this.member2537 = packet.g1();
        } else if (i === 255) {
            this.member2538 = packet.g2();
            this.member2539 = packet.g2();
            this.member2540 = packet.g2() / 1000;
        }
    }
    postDecode() {
        if (this.active === -1) {
            this.active = 0;
            if (this.model_shape !== null && this.model_shape.length === 1 && this.model_shape[0] === LocShape.CENTREPIECE_STRAIGHT) {
                this.active = 1;
            }
            for (let d = 0; d < 5; d++) {
                if (this.op[d] !== null) {
                    this.active = 1;
                    break;
                }
            }
        }
        if (this.active > 0 || this.findability === LocFindability.member9779) {
            this.findable = true;
        }
        if (this.raiseobject === -1) {
            this.raiseobject = this.blockwalk !== 0 ? 1 : 0;
        }
    }
    member4377(s, u, g, e, r, o, m, d) {
        const q = r;
        const i = r + s.getLocWidth(m);
        const j = o;
        const n = o + s.getLocLength(m);
        const v = g.member4646(e, q, j, d);
        if (v === -1 || u !== v) {
            return false;
        }
        const k = g.member4646(e, i, j, d);
        if (k === -1 || u !== k) {
            return false;
        }
        const h = g.member4646(e, i, n, d);
        if (h === -1 || u !== h) {
            return false;
        }
        const t = g.member4646(e, q, n, d);
        if (t === -1 || u !== t) {
            return false;
        }
        return true;
    }
    member4372(s, g, e, q, o, m, d) {
        let r = q + s.getLocWidth(m) / 2;
        const i = Math.ceil(r);
        r = Math.floor(r);
        let j = o + s.getLocLength(m) / 2;
        const n = Math.ceil(j);
        j = Math.floor(j);
        const u = g.member4646(e, r, j, d);
        if (u === -1) {
            return -1;
        }
        const k = g.member4646(e, i, j, d);
        if (k === -1) {
            return -1;
        }
        const h = g.member4646(e, i, n, d);
        if (h === -1) {
            return -1;
        }
        const t = g.member4646(e, r, n, d);
        if (t === -1) {
            return -1;
        }
        return (u + k + h + t) / 4;
    }
    member4378(r, g, e, n, m, k, d) {
        const o = {} as { member2372: any[]; member2373: any[] };
        const locWidth = r.getLocWidth(k);
        const locLength = r.getLocLength(k);
        if (
            this.hillchange_mode === HillChange.ROTATE$1 ||
            this.hillchange_mode === HillChange.FLOOR_SKEW ||
            this.hillchange_mode === HillChange.TREE_SKEW ||
            this.hillchange_mode === HillChange.SKEW_TO_FIT
        ) {
            o.member2372 = new Array(locWidth + 1);
            for (var q = 0; q < locWidth + 1; q++) {
                o.member2372[q] = new Int32Array(locLength + 1);
                for (var h = 0; h < locLength + 1; h++) {
                    o.member2372[q][h] = g.member4646(e, n + q, m + h, d);
                    if (o.member2372[q][h] === -1) {
                        return undefined;
                    }
                }
            }
        }
        if (
            e < MapConstants.LEVELS - 1 &&
            (this.hillchange_mode === HillChange.CEILING_SKEW || this.hillchange_mode === HillChange.SKEW_TO_FIT)
        ) {
            o.member2373 = new Array(locWidth + 1);
            for (var q = 0; q < locWidth + 1; q++) {
                o.member2373[q] = new Int32Array(locLength + 1);
                for (var h = 0; h < locLength + 1; h++) {
                    if (d) {
                        o.member2373[q][h] = g.member4646(e + 1, n + q, m + h, d);
                    } else {
                        o.member2373[q][h] = g.member4646(e, n + q, m + h, true);
                    }
                    if (o.member2373[q][h] === -1) {
                        return undefined;
                    }
                }
            }
        }
        return o;
    }
    member4373(o, d, m, k, i) {
        for (let j = d - 1; j >= 0; j--) {
            const locWidth = this.getLocWidth(i);
            const locLength = this.getLocLength(i);
            for (let n = m - 1; n < m + locWidth + 1; n++) {
                for (let e = k - 1; e < k + locLength + 1; e++) {
                    if (o.isRemoveRoofs(j, n, e)) {
                        if (o.isLinkBelow(n, e)) {
                            return j + 1;
                        } else {
                            return j;
                        }
                    }
                }
            }
        }
        return undefined;
    }
    member4370() {
        return this.multiloc !== null;
    }
    member4371() {
        if (this.multiloc === null || this.myList.getVarValueProvider() === null) {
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
        if (h < 0 || h >= this.multiloc.length - 1) {
            const e = this.multiloc[this.multiloc.length - 1];
            if (e !== -1) {
                return this.myList.list(e);
            } else {
                return undefined;
            }
        }
        if (this.multiloc[h] === -1) {
            return undefined;
        }
        return this.myList.list(this.multiloc[h]);
    }
    member4376(j, o, k, h, r, n, d) {
        if (this.model_shape === null) {
            return undefined;
        }
        if (k === LocShape.CENTREPIECE_DIAGONAL) {
            k = LocShape.CENTREPIECE_STRAIGHT;
        }
        if (LocShape.isWallDecor(k)) {
            k = LocShape.WALLDECOR_STRAIGHT_NOOFFSET;
        }
        let g = this.myID + (r ? 1 : 0) * Math.pow(2, 20) + k * Math.pow(2, 21) + h * Math.pow(2, 26);
        if (n !== undefined) {
            g += n.member6608() * Math.pow(2, 29);
        }
        let e = this.myList.member10389().find(g);
        if (e === null || (d && e.member2603 === undefined)) {
            const m = g + (d ? 1 : 0) * Math.pow(2, 28);
            var i: any = this.myList.member10390().find(m);
            if (i === null) {
                if (j.member4477(o) && this.myList.member10390().getRemaining() > 0) {
                    var i: any = new BuildModelMain(o, this, k, h, r, n, d);
                    j.member4478(i);
                    if (!i.member1999()) {
                        this.myList.member10390().put(i, 1, m);
                    }
                    return null;
                } else {
                    return null;
                }
            } else {
                if (!i.member1999()) {
                    return null;
                }
                if (!i.member4213()) {
                    this.myList.member10390().remove(m);
                    const q = i.member2868();
                    if (q === AssetJobResult.member4203) {
                        return undefined;
                    } else {
                        return null;
                    }
                }
                e = i.member4212();
                this.myList.member10389().put(e, 1, g);
                this.myList.member10390().remove(m);
                i.member2860();
                return e;
            }
        } else {
            return e;
        }
    }
    member10391(e) {
        if (e === LocShape.CENTREPIECE_DIAGONAL) {
            e = LocShape.CENTREPIECE_STRAIGHT;
        }
        if (LocShape.isWallDecor(e)) {
            e = LocShape.WALLDECOR_STRAIGHT_NOOFFSET;
        }
        let j = -1;
        for (let d = 0; d < this.model_shape.length; d++) {
            if (this.model_shape[d] === e) {
                j = d;
                break;
            }
        }
        if (j === -1) {
            return -1;
        }
        const g = this.model$0[j];
        let i = 0;
        for (let h = 0; h < g.length; h++) {
            i += g[h] * Math.pow(2, h * 20);
        }
        return i;
    }
    member2142() {
        if (this.anim !== null) {
            if (this.anim.length > 1) {
                let e = Math.floor(Math.random() * 65535);
                for (let d = 0; d < this.anim.length; d++) {
                    if (e <= this.anim_weight[d]) {
                        return this.anim[d];
                    }
                    e -= this.anim_weight[d];
                }
            } else {
                return this.anim[0];
            }
        }
        return -1;
    }
    member4314() {
        return this.anim !== null && this.anim.length === 1 ? this.anim[0] : -1;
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
