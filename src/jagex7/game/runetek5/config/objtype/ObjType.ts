import type { RT7Core } from '../../../../graphics/runetek7/RT7Core';
import type { ObjTypeList } from './ObjTypeList';
import type { Packet } from '../../../../bytepacking/Packet';
import type { PlayerModel } from '../../player/PlayerModel';
import type { ObjTypeCustomisation } from './ObjTypeCustomisation';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { MapConstants } from '../../../../constants/MapConstants';
import { Priority } from '../../../../constants/Priority';
import { LocalisedText } from '../../../../core/stringtools/LocalisedText';
import { vec3 } from '../../../../glMatrix/vec3';
import { Model } from '../../../../graphics/runetek5/model/Model';
import { ModelRT7 } from '../../../../graphics/runetek7/model/ModelRT7';
import { Js5Archive } from '../Js5Archive';
import { DerivedObjType } from './DerivedObjType';
import { ObjWearModels } from './ObjWearModels';

// 858 obf: bootstrap.bov.a
const field_4838 = 6;
// 858 obf: bootstrap.bov.b
const field_4839 = 5;
// 858 obf: bootstrap.bov.d
const field_4840 = new ObjWearModels({});

// 858 obf: bootstrap.bov
export class ObjType {
    // 858 obf: bootstrap.bov._ha
    readonly myList: ObjTypeList;
    // 858 obf: bootstrap.bov._gz
    readonly myID: number;
    // 858 obf: bootstrap.bov._kzm
    groundOp: (string | null)[];
    // 858 obf: bootstrap.bov._kzn
    iop: (string | null | undefined)[];
    // 858 obf: bootstrap.bov._kzp
    private readonly languageId: number;
    // 858 obf: bootstrap.bov.name
    name: string;
    // 858 obf: bootstrap.bov._bfs
    members: boolean;
    // 858 obf: bootstrap.bov._kzq
    groundCursors: number[] | null;
    // 858 obf: bootstrap.bov._kzs
    icursor: number[] | null;
    // 858 obf: bootstrap.bov._qs
    quest: number[] | null;
    // 858 obf: bootstrap.bov._kzt
    stackable: number | boolean;
    // 858 obf: bootstrap.bov._kzv
    private multistack: number;
    // 858 obf: bootstrap.bov._kzx
    shadowed: boolean;
    // 858 obf: bootstrap.bov._kzz
    private randomisepos: boolean;
    // 858 obf: bootstrap.bov._lab
    cost: number;
    // 858 obf: bootstrap.bov._lac
    private count_obj: number[] | null;
    // 858 obf: bootstrap.bov._lad
    private count_co: number[] | null;
    // 858 obf: bootstrap.bov._dvz
    team: number;
    // 858 obf: bootstrap.bov._laf
    stockmarket: boolean;
    // 858 obf: bootstrap.bov._lah
    private dummyitem: number;
    // 858 obf: bootstrap.bov._lai
    private minimenucolour_set: boolean;
    // 858 obf: bootstrap.bov._lec
    minimenucolour!: number;
    // 858 obf: bootstrap.bov._laj
    category: number;
    // 858 obf: bootstrap.bov.params
    params: Record<number, string | number> | null;
    // 858 obf: bootstrap.bov._cip
    model$1: number;
    // 858 obf: bootstrap.bov._jbo
    recol_s: number[] | null;
    // 858 obf: bootstrap.bov._geo
    recol_d: number[] | null;
    // 858 obf: bootstrap.bov._lal
    recolourPalette: number[] | null;
    // 858 obf: bootstrap.bov._lam
    recolindex: number[] | null;
    // 858 obf: bootstrap.bov._lan
    retex_s: number[] | null;
    // 858 obf: bootstrap.bov._lap
    retex_d: number[] | null;
    // 858 obf: bootstrap.bov._lar
    retexindex: number[] | null;
    // 858 obf: bootstrap.bov._lat
    picksizeshift: number;
    // 858 obf: bootstrap.bov._lav
    ambient: number;
    // 858 obf: bootstrap.bov._lax
    contrast: number;
    // 858 obf: bootstrap.bov.resize
    resize: Float32Array | null;
    // 858 obf: bootstrap.bov._lay
    desc: number;
    // 858 obf: bootstrap.bov._laz
    an2d: Float32Array;
    // 858 obf: bootstrap.bov._lbb
    of2d: Float32Array;
    // 858 obf: bootstrap.bov._lbc
    wearpos: number;
    // 858 obf: bootstrap.bov._lbd
    wearpos2: number;
    // 858 obf: bootstrap.bov._lbf
    wearpos3: number;
    // 858 obf: bootstrap.bov._lbg
    manwear: ObjWearModels | undefined;
    // 858 obf: bootstrap.bov._lbi
    womanwear: ObjWearModels | undefined;
    // 858 obf: bootstrap.bov._lbk
    private certlink: number;
    // 858 obf: bootstrap.bov._lbl
    private certtemplate: number;
    // 858 obf: bootstrap.bov._lbn
    private lentlink: number;
    // 858 obf: bootstrap.bov._lbp
    private lenttemplate: number;
    // 858 obf: bootstrap.bov._lbr
    private boughtlink: number;
    // 858 obf: bootstrap.bov._lbt
    private boughttemplate: number;
    // 858 obf: bootstrap.bov._lbv
    private shardlink: number;
    // 858 obf: bootstrap.bov._lbw
    private shardtemplate: number;
    // 858 obf: bootstrap.bov._lby
    shardcount: number;
    // 858 obf: bootstrap.bov._lca
    private shardname: string;

    // 858 obf: bootstrap.bov.<init>
    constructor(arg0: number, arg1: ObjTypeList, arg2: (string | null)[], arg3: (string | null | undefined)[], arg4: number) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined) {
            throw new Error('1284 ');
        }
        this.groundOp = arg2;
        this.iop = arg3;
        this.languageId = arg4;
        this.myID = arg0;
        this.myList = arg1;
        this.name = 'null';
        this.members = false;
        this.groundCursors = null;
        this.icursor = null;
        this.quest = null;
        this.stackable = 0;
        this.multistack = -1;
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
        this.recolourPalette = null;
        this.recolindex = null;
        this.retex_s = null;
        this.retex_d = null;
        this.retexindex = null;
        this.picksizeshift = 0;
        this.ambient = 0;
        this.contrast = 0;
        this.resize = null;
        this.desc = 2e3;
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

    // 858 obf: bootstrap.bov._bfv
    getID(): number {
        return this.myID;
    }

    // 858 obf: bootstrap.bov._lcc
    getGroundOps(): (string | null)[] | null {
        return this.groundOp;
    }

    // 858 obf: bootstrap.bov._lcd
    setGroundOps(arg0: (string | null)[]): void {
        this.groundOp = arg0;
    }

    // 858 obf: bootstrap.bov._lce
    getInventoryOps(): (string | null | undefined)[] | null {
        return this.iop;
    }

    // 858 obf: bootstrap.bov._lcf
    setInventoryOps(arg0: (string | null | undefined)[]): void {
        this.iop = arg0;
    }

    // 858 obf: bootstrap.bov.getName
    getName(): string {
        return this.name;
    }

    // 858 obf: bootstrap.bov._bba
    isMembers(): boolean {
        return this.members;
    }

    // 858 obf: bootstrap.bov._lcg
    getCursor(arg0: number): number {
        if (this.groundCursors === null) {
            return -1;
        } else {
            return this.groundCursors[arg0];
        }
    }

    // 858 obf: bootstrap.bov._lci
    getInventoryCursor(arg0: number): number {
        if (this.icursor === null) {
            return -1;
        } else {
            return this.icursor[arg0];
        }
    }

    // 858 obf: bootstrap.bov._lck
    getQuests(): number[] | null {
        return this.quest;
    }

    // 858 obf: bootstrap.bov._lcl
    setQuests(arg0: number[] | null): void {
        this.quest = arg0;
    }

    // 858 obf: bootstrap.bov._lcm
    getStackable(): number | boolean {
        return this.stackable;
    }

    // 858 obf: bootstrap.bov._lco
    getMultistack(): number {
        return this.multistack;
    }

    // 858 obf: bootstrap.bov._lcp
    getCost(): number {
        return this.cost;
    }

    // 858 obf: bootstrap.bov._lcq
    getTeam(): number {
        return this.team;
    }

    // 858 obf: bootstrap.bov._lcr
    setTeam(arg0: number): void {
        this.team = arg0;
    }

    // 858 obf: bootstrap.bov._lct
    getStockMarket(): boolean {
        return this.stockmarket;
    }

    // 858 obf: bootstrap.bov._lcu
    setStockMarket(arg0: boolean): void {
        this.stockmarket = arg0;
    }

    // 858 obf: bootstrap.bov._lcw
    getDummyItem(): number {
        return this.dummyitem;
    }

    // 858 obf: bootstrap.bov._lcx
    hasMinimenuColourOverride(): boolean {
        return this.minimenucolour_set;
    }

    // 858 obf: bootstrap.bov._lcy
    getMinimenuColour(): number {
        return this.minimenucolour;
    }

    // 858 obf: bootstrap.bov._lda
    getCategory(): number {
        return this.category;
    }

    // 858 obf: bootstrap.bov._ldb
    isShadowed(): boolean {
        return this.shadowed;
    }

    // 858 obf: bootstrap.bov._ldd
    shouldRandomisePos(): boolean {
        return this.randomisepos;
    }

    // 858 obf: bootstrap.bov._bhj
    getParams(): Record<number, string | number> | null {
        return this.params;
    }

    // 858 obf: bootstrap.bov._lde
    setParams(arg0: Record<number, string | number> | null): void {
        this.params = arg0;
    }

    // 858 obf: bootstrap.bov._bfk
    getRecolD(): number[] | null {
        return this.recol_d;
    }

    // 858 obf: bootstrap.bov._kjf
    getRetexS(): number[] | null {
        return this.retex_s;
    }

    // 858 obf: bootstrap.bov._bfm
    getRetexD(): number[] | null {
        return this.retex_d;
    }

    // 858 obf: bootstrap.bov._kht
    getResize(): Float32Array | null {
        return this.resize;
    }

    // 858 obf: bootstrap.bov._ldf
    getDescription(): number {
        return this.desc;
    }

    // 858 obf: bootstrap.bov._ldg
    get2dAngle(): Float32Array {
        return this.an2d;
    }

    // 858 obf: bootstrap.bov._ldi
    get2dOffset(): Float32Array {
        return this.of2d;
    }

    // 858 obf: bootstrap.bov._ldk
    getWearPos(): number {
        return this.wearpos;
    }

    // 858 obf: bootstrap.bov._ldm
    getWearPos2(): number {
        return this.wearpos2;
    }

    // 858 obf: bootstrap.bov._ldn
    getWearPos3(): number {
        return this.wearpos3;
    }

    // 858 obf: bootstrap.bov._bfh
    getManWear(): ObjWearModels {
        return this.manwear ?? field_4840;
    }

    // 858 obf: bootstrap.bov._bfi
    getWomanWear(): ObjWearModels {
        return this.womanwear ?? field_4840;
    }

    // 858 obf: bootstrap.bov._ldp
    getCertLink(): number {
        return this.certlink;
    }

    // 858 obf: bootstrap.bov._ldr
    getCertTemplate(): number {
        return this.certtemplate;
    }

    // 858 obf: bootstrap.bov._ldt
    getLentLink(): number {
        return this.lentlink;
    }

    // 858 obf: bootstrap.bov._ldv
    getLentTemplate(): number {
        return this.lenttemplate;
    }

    // 858 obf: bootstrap.bov._ldw
    getBoughtLink(): number {
        return this.boughtlink;
    }

    // 858 obf: bootstrap.bov._ldx
    getBoughtTemplate(): number {
        return this.boughttemplate;
    }

    // 858 obf: bootstrap.bov._ldy
    getShardLink(): number {
        return this.shardlink;
    }

    // 858 obf: bootstrap.bov._lea
    getShardTemplate(): number {
        return this.shardtemplate;
    }

    // 858 obf: bootstrap.bov._leb
    getShardCount(): number {
        return this.shardcount;
    }

    // 858 obf: bootstrap.bov.decode
    decode(arg0: Packet): void {
        let var1 = -1;
        while (true) {
            const var2 = arg0.g1();
            if (var2 === undefined) {
                throw new Error('1285 ' + var1);
                break;
            }
            if (var2 === 0) {
                break;
            }
            this.decodeNext(arg0, var2, var1);
            var1 = var2;
        }
    }

    // 858 obf: bootstrap.bov._yh
    decodeNext(arg0: Packet, arg1: number, arg2?: number): void {
        if (arg1 === 1) {
            this.model$1 = arg0.gSmart2or4null();
        } else if (arg1 === 2) {
            this.name = arg0.gjstr();
        } else if (arg1 === 4) {
            this.desc = arg0.g2();
        } else if (arg1 === 5) {
            this.an2d[0] = arg0.g2();
        } else if (arg1 === 6) {
            this.an2d[1] = arg0.g2();
        } else if (arg1 === 7) {
            this.of2d[0] = arg0.g2();
            if (this.of2d[0] > 32767) {
                this.of2d[0] -= 65536;
            }
        } else if (arg1 === 8) {
            this.of2d[1] = arg0.g2();
            if (this.of2d[1] > 32767) {
                this.of2d[1] -= 65536;
            }
        } else if (arg1 === 11) {
            this.stackable = 1;
        } else if (arg1 === 12) {
            this.cost = arg0.g4s();
        } else if (arg1 === 13) {
            this.wearpos = arg0.g1();
        } else if (arg1 === 14) {
            this.wearpos2 = arg0.g1();
        } else if (arg1 === 16) {
            this.members = true;
        } else if (arg1 === 18) {
            this.multistack = arg0.g2();
        } else if (arg1 === 23) {
            if (this.manwear === undefined) {
                this.manwear = new ObjWearModels({});
            }
            this.manwear.setWear1(arg0.gSmart2or4null());
        } else if (arg1 === 24) {
            if (this.manwear === undefined) {
                this.manwear = new ObjWearModels({});
            }
            this.manwear.setWear2(arg0.gSmart2or4null());
        } else if (arg1 === 25) {
            if (this.womanwear === undefined) {
                this.womanwear = new ObjWearModels({});
            }
            this.womanwear.setWear1(arg0.gSmart2or4null());
        } else if (arg1 === 26) {
            if (this.womanwear === undefined) {
                this.womanwear = new ObjWearModels({});
            }
            this.womanwear.setWear2(arg0.gSmart2or4null());
        } else if (arg1 === 27) {
            this.wearpos3 = arg0.g1();
        } else if (arg1 >= 30 && arg1 < 35) {
            this.groundOp[arg1 - 30] = arg0.gjstr();
        } else if (arg1 >= 35 && arg1 < 40) {
            this.iop[arg1 - 35] = arg0.gjstr();
        } else if (arg1 === 40) {
            const var1 = arg0.g1();
            this.recol_s = new Array<number>(var1);
            this.recol_d = new Array<number>(var1);
            for (let var2 = 0; var2 < var1; var2++) {
                this.recol_s[var2] = arg0.g2();
                this.recol_d[var2] = arg0.g2();
            }
        } else if (arg1 === 41) {
            const var3 = arg0.g1();
            this.retex_s = new Array<number>(var3);
            this.retex_d = new Array<number>(var3);
            for (let var4 = 0; var4 < var3; var4++) {
                this.retex_s[var4] = arg0.g2s();
                this.retex_d[var4] = arg0.g2s();
            }
        } else if (arg1 === 42) {
            const var5 = arg0.g1();
            this.recolourPalette = new Array<number>(var5);
            for (let var6 = 0; var6 < var5; var6++) {
                this.recolourPalette[var6] = arg0.g1s();
            }
        } else if (arg1 === 43) {
            this.minimenucolour = arg0.g4s();
            this.minimenucolour_set = true;
        } else if (arg1 === 44) {
            const var7 = arg0.g2();
            let var8 = 0;
            for (let var9 = var7; var9 > 0; var9 = var9 >> 1) {
                var8++;
            }
            this.recolindex = new Array<number>(var8);
            let var10 = 0;
            for (let var11 = 0; var11 < var8; var11++) {
                if ((var7 & (1 << var11)) > 0) {
                    this.recolindex[var11] = var10++;
                } else {
                    this.recolindex[var11] = -1;
                }
            }
        } else if (arg1 === 45) {
            const var12 = arg0.g2();
            let var13 = 0;
            for (let var14 = var12; var14 > 0; var14 = var14 >> 1) {
                var13++;
            }
            this.retexindex = new Array<number>(var13);
            let var15 = 0;
            for (let var16 = 0; var16 < var13; var16++) {
                if ((var12 & (1 << var16)) > 0) {
                    this.retexindex[var16] = var15++;
                } else {
                    this.retexindex[var16] = -1;
                }
            }
        } else if (arg1 === 65) {
            this.stockmarket = true;
        } else if (arg1 === 78) {
            if (this.manwear === undefined) {
                this.manwear = new ObjWearModels({});
            }
            this.manwear.setWear3(arg0.gSmart2or4null());
        } else if (arg1 === 79) {
            if (this.womanwear === undefined) {
                this.womanwear = new ObjWearModels({});
            }
            this.womanwear.setWear3(arg0.gSmart2or4null());
        } else if (arg1 === 90) {
            if (this.manwear === undefined) {
                this.manwear = new ObjWearModels({});
            }
            this.manwear.setHead1(arg0.gSmart2or4null());
        } else if (arg1 === 91) {
            if (this.womanwear === undefined) {
                this.womanwear = new ObjWearModels({});
            }
            this.womanwear.setHead1(arg0.gSmart2or4null());
        } else if (arg1 === 92) {
            if (this.manwear === undefined) {
                this.manwear = new ObjWearModels({});
            }
            this.manwear.setHead2(arg0.gSmart2or4null());
        } else if (arg1 === 93) {
            if (this.womanwear === undefined) {
                this.womanwear = new ObjWearModels({});
            }
            this.womanwear.setHead2(arg0.gSmart2or4null());
        } else if (arg1 === 94) {
            this.category = arg0.g2();
        } else if (arg1 === 95) {
            this.an2d[2] = arg0.g2();
        } else if (arg1 === 96) {
            this.dummyitem = arg0.g1();
        } else if (arg1 === 97) {
            this.certlink = arg0.g2();
        } else if (arg1 === 98) {
            this.certtemplate = arg0.g2();
        } else if (arg1 >= 100 && arg1 < 110) {
            if (this.count_obj === null) {
                this.count_obj = new Array<number>(10);
                this.count_co = new Array<number>(10);
            }
            this.count_obj[arg1 - 100] = arg0.g2();
            this.count_co![arg1 - 100] = arg0.g2();
        } else if (arg1 >= 110 && arg1 <= 112) {
            if (this.resize === null) {
                this.resize = new Float32Array([128, 128, 128]);
            }
            this.resize[arg1 - 110] = arg0.g2();
        } else if (arg1 === 113) {
            this.ambient = arg0.g1s();
        } else if (arg1 === 114) {
            this.contrast = arg0.g1s() * 5;
        } else if (arg1 === 115) {
            this.team = arg0.g1();
        } else if (arg1 === 121) {
            this.lentlink = arg0.g2();
        } else if (arg1 === 122) {
            this.lenttemplate = arg0.g2();
        } else if (arg1 === 125) {
            if (this.manwear === undefined) {
                this.manwear = new ObjWearModels({});
            }
            this.manwear.getOffset()[0] = arg0.g1s() << MapConstants.TILE_BITS_SCALE;
            this.manwear.getOffset()[1] = arg0.g1s() << MapConstants.TILE_BITS_SCALE;
            this.manwear.getOffset()[2] = arg0.g1s() << MapConstants.TILE_BITS_SCALE;
        } else if (arg1 === 126) {
            if (this.womanwear === undefined) {
                this.womanwear = new ObjWearModels({});
            }
            this.womanwear.getOffset()[0] = arg0.g1s() << MapConstants.TILE_BITS_SCALE;
            this.womanwear.getOffset()[1] = arg0.g1s() << MapConstants.TILE_BITS_SCALE;
            this.womanwear.getOffset()[2] = arg0.g1s() << MapConstants.TILE_BITS_SCALE;
        } else if (arg1 === 132) {
            const var17 = arg0.g1();
            this.quest = new Array<number>(var17);
            for (let var18 = 0; var18 < var17; var18++) {
                this.quest[var18] = arg0.g2();
            }
        } else if (arg1 === 134) {
            this.picksizeshift = arg0.g1();
        } else if (arg1 === 139) {
            this.boughtlink = arg0.g2();
        } else if (arg1 === 140) {
            this.boughttemplate = arg0.g2();
        } else if (arg1 >= 142 && arg1 < 147) {
            if (this.groundCursors === null) {
                this.groundCursors = new Array<number>(field_4838);
                for (let var19 = 0; var19 < field_4838; var19++) {
                    this.groundCursors[var19] = -1;
                }
            }
            this.groundCursors[arg1 - 142] = arg0.g2();
        } else if (arg1 >= 150 && arg1 < 155) {
            if (this.icursor === null) {
                this.icursor = new Array<number>(field_4839);
                for (let var20 = 0; var20 < field_4839; var20++) {
                    this.icursor[var20] = -1;
                }
            }
            this.icursor[arg1 - 150] = arg0.g2();
        } else if (arg1 === 156) {
            this.shadowed = false;
        } else if (arg1 === 157) {
            this.randomisepos = true;
        } else if (arg1 === 161) {
            this.shardlink = arg0.g2();
        } else if (arg1 === 162) {
            this.shardtemplate = arg0.g2();
        } else if (arg1 === 163) {
            this.shardcount = arg0.g2();
        } else if (arg1 === 164) {
            this.shardname = arg0.gjstr();
        } else if (arg1 === 165) {
            this.stackable = 2;
        } else if (arg1 === 249) {
            const var21 = arg0.g1();
            if (this.params === null) {
                this.params = {};
            }
            for (let var22 = 0; var22 < var21; var22++) {
                const var23 = arg0.g1() === 1;
                const var24 = arg0.g3();
                if (var23) {
                    this.params[var24] = arg0.gjstr();
                } else {
                    this.params[var24] = arg0.g4s();
                }
            }
        }
    }

    // 858 obf: bootstrap.bov._biz
    postDecode(): void {}

    // 858 obf: bootstrap.bov.getParam
    getParam(arg0: number, arg1: string | number): string | number {
        return this.params?.[arg0] ?? arg1;
    }

    // 858 obf: bootstrap.bov._haa
    getConfigParam(arg0: number, arg1: string | number): string | number {
        return this.params?.[arg0] ?? arg1;
    }

    // 858 obf: bootstrap.bov._lee
    getWear(arg0: unknown, arg1?: ObjTypeCustomisation): ObjWearModels | null | undefined {
        let var1: ObjWearModels | null | undefined = null;
        if (arg0) {
            if (arg1 !== undefined && arg1.getWomanWear() !== null) {
                var1 = arg1.getWomanWear();
            } else {
                var1 = this.getWomanWear();
            }
        } else if (arg1 !== undefined && arg1.getManWear() !== null) {
            var1 = arg1.getManWear();
        } else {
            var1 = this.getManWear();
        }

        return var1;
    }

    // 858 obf: bootstrap.bov._lef
    getCountObj(arg0: number): ObjType | null {
        if (this.count_obj !== null && arg0 > 1) {
            let var1 = -1;
            for (let var2 = 0; var2 < 10; var2++) {
                if (arg0 >= this.count_co![var2] && this.count_co![var2] !== 0) {
                    var1 = this.count_obj[var2];
                }
            }
            if (var1 !== -1) {
                return this.myList.list(var1);
            }
        }
        return this;
    }

    // 858 obf: bootstrap.bov._kjg
    areBodyModelsReady(arg0: unknown, arg1: ObjTypeCustomisation): boolean {
        const var1 = this.getWear(arg0, arg1);
        if (var1 === null || var1!.getWear1() === -1) {
            return true;
        }
        let var2 = true;
        const var3 = this.myList.getJs5ResourceProvider();
        if (!var3.groupReady(Js5Archive.JS5_MODELS, var1!.getWear1())) {
            var2 = false;
        }
        if (var1!.getWear2() !== -1 && !var3.groupReady(Js5Archive.JS5_MODELS, var1!.getWear2())) {
            var2 = false;
        }
        if (var1!.getWear3() !== -1 && !var3.groupReady(Js5Archive.JS5_MODELS, var1!.getWear3())) {
            var2 = false;
        }
        return var2;
    }

    // 858 obf: bootstrap.bov._leg
    loadModel(arg0: number): Model | null {
        const var1 = this.myList.getJs5ResourceProvider().getFile(Js5Archive.JS5_MODELS, arg0, 0, Js5FetchPriority.SHARED, Priority.HIGH);
        if (var1 === null || var1 === undefined) {
            return null;
        }
        const var2 = new Model(var1);
        if (var2.getModelVersion() < 13) {
            var2.scaleByPowerOfTwo(2);
        }
        return var2;
    }

    // 858 obf: bootstrap.bov._lei
    applyRecolourAndRetexture(arg0: Model | null, arg1?: ObjTypeCustomisation): void {
        if (this.recol_s !== null) {
            const var1 = arg1 === undefined ? null : arg1.getRecolD();
            if (var1 !== null) {
                arg0!.recolour(this.recol_s, var1);
            } else if (this.recol_d !== null) {
                arg0!.recolour(this.recol_s, this.recol_d);
            }
        }
        if (this.retex_s !== null) {
            const var2 = arg1 === undefined ? null : arg1.getRetexD();
            if (var2 !== null) {
                arg0!.retexture(this.retex_s, var2);
            } else if (this.retex_d !== null) {
                arg0!.retexture(this.retex_s, this.retex_d);
            }
        }
    }

    // 858 obf: bootstrap.bov._kji
    getBodyModel(arg0: unknown, arg1: ObjTypeCustomisation): Model | null {
        const var1 = this.getWear(arg0, arg1);
        if (var1 === null || var1!.getWear1() === -1) {
            return null;
        }
        let var2: Model | null = null;
        const var3 = this.loadModel(var1!.getWear1());
        if (var3 === null) {
            return null;
        }
        if (var1!.getWear2() !== -1) {
            const var4 = this.loadModel(var1!.getWear2());
            if (var4 === null) {
                return null;
            }
            if (var1!.getWear3() !== -1) {
                const var5 = this.loadModel(var1!.getWear3());
                if (var5 === null) {
                    return null;
                }
                var2 = new Model(undefined, [var3, var4, var5]);
            } else {
                var2 = new Model(undefined, [var3, var4]);
            }
        } else {
            var2 = var3;
        }

        var2.translate(var1!.getOffset());
        this.applyRecolourAndRetexture(var2, arg1);
        return var2;
    }

    // 858 obf: bootstrap.bov._kjk
    areHeadModelsReady(arg0: unknown, arg1: ObjTypeCustomisation): boolean {
        const var1 = this.getWear(arg0, arg1);
        if (var1 === null || var1!.getHead1() === -1) {
            return true;
        }
        let var2 = true;
        const var3 = this.myList.getJs5ResourceProvider();
        if (!var3.groupReady(Js5Archive.JS5_MODELS, var1!.getHead1())) {
            var2 = false;
        }
        if (var1!.getHead2() !== -1 && !var3.groupReady(Js5Archive.JS5_MODELS, var1!.getHead2())) {
            var2 = false;
        }
        return var2;
    }

    // 858 obf: bootstrap.bov._kjl
    getHeadModel(arg0: unknown, arg1: ObjTypeCustomisation): Model | null {
        const var1 = this.getWear(arg0, arg1);
        if (var1 === null || var1!.getHead1() === -1) {
            return null;
        }
        let var2: Model | null = null;
        const var3 = this.myList.getJs5ResourceProvider();
        const var4 = this.loadModel(var1!.getHead1());
        if (var1!.getHead2() !== -1) {
            const var5 = this.loadModel(var1!.getHead2());
            var2 = new Model(undefined, [var4, var5]);
        } else {
            var2 = var4;
        }
        this.applyRecolourAndRetexture(var2, arg1);
        return var2;
    }

    // 858 obf: bootstrap.bov._lek
    isModelReady(arg0?: PlayerModel): boolean | undefined {
        if (arg0 !== undefined) {
            if (arg0.getCachedObjModel(this.model$1) !== null) {
                return true;
            }
        } else if (this.myList.getModelCache().find(this.model$1) !== null) {
            return true;
        }

        if (this.myList.getUnlitModelCache().find(this.model$1) !== null) {
            return true;
        }
        const var1 = this.myList.getJs5ResourceProvider();
        return var1.groupReady(Js5Archive.JS5_MODELS, this.model$1);
    }

    // 858 obf: bootstrap.bov._cdz
    method_567(arg0?: PlayerModel): Model | null {
        let var1 = this.myList.getUnlitModelCache().find(this.myID);
        if (var1 === null) {
            var1 = this.loadModel(this.model$1);
            if (var1 === null) {
                return null;
            }
            if (this.resize !== null) {
                var1.scale(this.resize[0] / 128, this.resize[1] / 128, this.resize[2] / 128);
            }
            if (this.recol_s !== null) {
                if (this.recolourPalette !== null) {
                    throw new Error('1286 ' + this.myID);
                } else if (this.recol_d !== null) {
                    var1.recolour(this.recol_s, this.recol_d);
                }
            }
            if (this.retex_s !== null && this.retex_d !== null) {
                var1.retexture(this.retex_s, this.retex_d);
            }
            this.myList.getUnlitModelCache().put(var1, 1, this.myID);
        }
        if (arg0 !== undefined) {
            const var2 = var1.clone();
            arg0.method_1952(var2);
            arg0.method_1953(var2);
            return var2;
        }
        return var1;
    }

    // 858 obf: bootstrap.bov._lel
    method_1600(arg0: typeof RT7Core | undefined, arg1?: PlayerModel): ModelRT7 | null {
        let var1: ModelRT7 | null;

        if (arg1 !== undefined) {
            var1 = arg1.getCachedObjModel(this.myID);
            if (var1 !== null) {
                return var1;
            }
        } else {
            var1 = this.myList.getModelCache().find(this.myID);
            if (var1 !== null) {
                return var1;
            }
        }
        const var2 = this.method_567(arg1);
        if (var2 === null) {
            return null;
        }
        var1 = new ModelRT7(var2, undefined, arg0);
        if (arg1 !== undefined) {
            arg1.cacheObjModel(this.myID, var1);
        } else {
            this.myList.getModelCache().put(var1, 1, this.myID);
        }
        return var1;
    }

    // 858 obf: bootstrap.bov._lep
    isStackModelReady(arg0: number, arg1?: PlayerModel): boolean | null | undefined {
        const var1 = this.getCountObj(arg0);
        if (var1 === null) {
            return null;
        }
        return var1.isModelReady(arg1);
    }

    // 858 obf: bootstrap.bov._leq
    getStackModel(arg0: typeof RT7Core | undefined, arg1: number, arg2?: PlayerModel): ModelRT7 | null {
        const var1 = this.getCountObj(arg1);
        if (var1 === null) {
            return null;
        }
        return var1.method_1600(arg0, arg2);
    }

    // 858 obf: bootstrap.bov._ler
    getUnlitStackModel(arg0: number, arg1?: PlayerModel): Model | null {
        const var1 = this.getCountObj(arg0);
        if (var1 === null) {
            return null;
        }
        return var1.method_567(arg1);
    }

    // 858 obf: bootstrap.bov._leu
    setupDerivedObject(arg0: number, arg1: ObjType, arg2: ObjType, arg3?: string): undefined {
        this.model$1 = arg1.model$1;
        this.desc = arg1.desc;
        this.an2d = arg1.an2d;
        this.of2d = arg1.of2d;
        this.name = arg2.name;
        this.members = arg2.members;
        const var1 = arg3 === undefined;
        const var2 = arg0 === DerivedObjType.CERT ? arg1 : arg2;
        this.recol_s = var2.recol_s;
        this.recol_d = var2.recol_d;
        this.recolourPalette = var2.recolourPalette;
        this.retex_s = var2.retex_s;
        this.retex_d = var2.retex_d;
        if (arg0 === DerivedObjType.CERT) {
            this.cost = arg2.cost;
            this.stackable = true;
            return;
        } else if (arg0 === DerivedObjType.SHARD) {
            this.name = this.shardname;
            this.cost = Math.floor(arg2.cost / arg2.shardcount);
            this.stackable = true;
            this.stockmarket = arg2.stockmarket;
            this.category = arg1.category;
            this.groundCursors = arg1.groundCursors;
            this.icursor = arg1.icursor;
            this.iop = arg2.iop.slice(0);
            this.iop[0] = LocalisedText.COMBINE[this.languageId];
            this.iop[4] = arg3;
            return;
        } else {
            this.cost = 0;
            this.stackable = arg2.stackable;
        }

        this.wearpos = arg2.wearpos;
        this.wearpos2 = arg2.wearpos2;
        this.wearpos3 = arg2.wearpos3;
        this.manwear = arg2.manwear;
        this.womanwear = arg2.womanwear;
        this.category = arg2.category;
        this.team = arg2.team;
        this.groundOp = arg2.groundOp.slice(0);
        this.iop = arg2.iop.slice(0);
        this.iop[4] = arg3;
        this.params = arg2.params;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
