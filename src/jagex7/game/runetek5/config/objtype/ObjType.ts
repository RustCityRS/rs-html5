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

// Candidate method: _les = getWear
// Candidate method: _lev = getCountObj
// Candidate method: _yd = decodeNext

// 855 obf: bootstrap.od.a
const field_6164 = 6;
// 855 obf: bootstrap.od.b
const field_6165 = 5;
// 855 obf: bootstrap.od.d
const field_6166 = new ObjWearModels({});

// 855 obf: bootstrap.od
export class ObjType {
    // 855 obf: bootstrap.od._hg
    readonly myList: ObjTypeList;
    // 855 obf: bootstrap.od._he
    readonly myID: number;
    // 855 obf: bootstrap.od._kzz
    groundOp: (string | null)[];
    // 855 obf: bootstrap.od._laa
    iop: (string | null | undefined)[];
    // 855 obf: bootstrap.od._lab
    private readonly field_3544: number;
    // 855 obf: bootstrap.od.name
    name: string;
    // 855 obf: bootstrap.od._bfa
    members: boolean;
    // 855 obf: bootstrap.od._lad
    groundCursors: number[] | null;
    // 855 obf: bootstrap.od._laf
    icursor: number[] | null;
    // 855 obf: bootstrap.od._qv
    quest: number[] | null;
    // 855 obf: bootstrap.od._lah
    stackable: number | boolean;
    // 855 obf: bootstrap.od._laj
    private field_3545: number;
    // 855 obf: bootstrap.od._lak
    field_2271: boolean;
    // 855 obf: bootstrap.od._lal
    private field_3546: boolean;
    // 855 obf: bootstrap.od._lam
    cost: number;
    // 855 obf: bootstrap.od._lan
    private count_obj: number[] | null;
    // 855 obf: bootstrap.od._lao
    private count_co: number[] | null;
    // 855 obf: bootstrap.od._dvg
    team: number;
    // 855 obf: bootstrap.od._lap
    stockmarket: boolean;
    // 855 obf: bootstrap.od._laq
    private field_3547: number;
    // 855 obf: bootstrap.od._las
    private field_3548: boolean;
    // 855 obf: bootstrap.od._leq
    field_3549!: number;
    // 855 obf: bootstrap.od._lat
    field_3550: number;
    // 855 obf: bootstrap.od.params
    params: Record<number, string | number> | null;
    // 855 obf: bootstrap.od._chc
    model$1: number;
    // 855 obf: bootstrap.od._jbp
    recol_s: number[] | null;
    // 855 obf: bootstrap.od._gfo
    recol_d: number[] | null;
    // 855 obf: bootstrap.od._lav
    recolourPalette: number[] | null;
    // 855 obf: bootstrap.od._lax
    recolindex: number[] | null;
    // 855 obf: bootstrap.od._laz
    retex_s: number[] | null;
    // 855 obf: bootstrap.od._lba
    retex_d: number[] | null;
    // 855 obf: bootstrap.od._lbc
    retexindex: number[] | null;
    // 855 obf: bootstrap.od._lbe
    field_3490: number;
    // 855 obf: bootstrap.od._lbf
    field_2267: number;
    // 855 obf: bootstrap.od._lbh
    field_2268: number;
    // 855 obf: bootstrap.od.resize
    resize: Float32Array | null;
    // 855 obf: bootstrap.od._lbi
    desc: number;
    // 855 obf: bootstrap.od._lbj
    an2d: Float32Array;
    // 855 obf: bootstrap.od._lbl
    of2d: Float32Array;
    // 855 obf: bootstrap.od._lbn
    wearpos: number;
    // 855 obf: bootstrap.od._lbp
    wearpos2: number;
    // 855 obf: bootstrap.od._lbr
    wearpos3: number;
    // 855 obf: bootstrap.od._lbs
    manwear: ObjWearModels | undefined;
    // 855 obf: bootstrap.od._lbt
    womanwear: ObjWearModels | undefined;
    // 855 obf: bootstrap.od._lbu
    private field_3551: number;
    // 855 obf: bootstrap.od._lbw
    private field_3552: number;
    // 855 obf: bootstrap.od._lbx
    private field_3553: number;
    // 855 obf: bootstrap.od._lbz
    private field_3554: number;
    // 855 obf: bootstrap.od._lca
    private field_3555: number;
    // 855 obf: bootstrap.od._lcc
    private field_3556: number;
    // 855 obf: bootstrap.od._lcd
    private field_3557: number;
    // 855 obf: bootstrap.od._lcf
    private field_3558: number;
    // 855 obf: bootstrap.od._lcg
    shardcount: number;
    // 855 obf: bootstrap.od._lci
    private shardname: string;

    // 855 obf: bootstrap.od.<init>
    constructor(arg0: number, arg1: ObjTypeList, arg2: (string | null)[], arg3: (string | null | undefined)[], arg4: number) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined) {
            throw new Error('1211 ');
        }
        this.groundOp = arg2;
        this.iop = arg3;
        this.field_3544 = arg4;
        this.myID = arg0;
        this.myList = arg1;
        this.name = 'null';
        this.members = false;
        this.groundCursors = null;
        this.icursor = null;
        this.quest = null;
        this.stackable = 0;
        this.field_3545 = -1;
        this.field_2271 = true;
        this.field_3546 = false;
        this.cost = 1;
        this.count_obj = null;
        this.count_co = null;
        this.team = 0;
        this.stockmarket = false;
        this.field_3547 = 0;
        this.field_3548 = false;

        this.field_3550 = -1;
        this.params = null;
        this.model$1 = -1;
        this.recol_s = null;
        this.recol_d = null;
        this.recolourPalette = null;
        this.recolindex = null;
        this.retex_s = null;
        this.retex_d = null;
        this.retexindex = null;
        this.field_3490 = 0;
        this.field_2267 = 0;
        this.field_2268 = 0;
        this.resize = null;
        this.desc = 2e3;
        this.an2d = vec3.create();
        this.of2d = vec3.create();
        this.wearpos = -1;
        this.wearpos2 = -1;
        this.wearpos3 = -1;
        this.manwear = undefined;
        this.womanwear = undefined;
        this.field_3551 = -1;
        this.field_3552 = -1;
        this.field_3553 = -1;
        this.field_3554 = -1;
        this.field_3555 = -1;
        this.field_3556 = -1;
        this.field_3557 = -1;
        this.field_3558 = -1;
        this.shardcount = 0;
        this.shardname = 'null';
    }

    // 855 obf: bootstrap.od._bfd
    getID(): number {
        return this.myID;
    }

    // 855 obf: bootstrap.od._lcj
    method_1389(): (string | null)[] | null {
        return this.groundOp;
    }

    // 855 obf: bootstrap.od._lcl
    method_3424(arg0: (string | null)[]): void {
        this.groundOp = arg0;
    }

    // 855 obf: bootstrap.od._lcn
    method_3425(): (string | null | undefined)[] | null {
        return this.iop;
    }

    // 855 obf: bootstrap.od._lcp
    method_3426(arg0: (string | null | undefined)[]): void {
        this.iop = arg0;
    }

    // 855 obf: bootstrap.od.getName
    getName(): string {
        return this.name;
    }

    // 855 obf: bootstrap.od._baw
    isMembers(): boolean {
        return this.members;
    }

    // 855 obf: bootstrap.od._lcr
    method_1349(arg0: number): number {
        if (this.groundCursors === null) {
            return -1;
        } else {
            return this.groundCursors[arg0];
        }
    }

    // 855 obf: bootstrap.od._lcs
    method_3427(arg0: number): number {
        if (this.icursor === null) {
            return -1;
        } else {
            return this.icursor[arg0];
        }
    }

    // 855 obf: bootstrap.od._lcu
    method_1333(): number[] | null {
        return this.quest;
    }

    // 855 obf: bootstrap.od._lcw
    method_3428(arg0: number[] | null): void {
        this.quest = arg0;
    }

    // 855 obf: bootstrap.od._lcy
    method_2285(): number | boolean {
        return this.stackable;
    }

    // 855 obf: bootstrap.od._lda
    method_3429(): number {
        return this.field_3545;
    }

    // 855 obf: bootstrap.od._ldc
    method_3430(): number {
        return this.cost;
    }

    // 855 obf: bootstrap.od._lde
    method_1321(): number {
        return this.team;
    }

    // 855 obf: bootstrap.od._ldf
    method_3431(arg0: number): void {
        this.team = arg0;
    }

    // 855 obf: bootstrap.od._ldg
    getStockMarket(): boolean {
        return this.stockmarket;
    }

    // 855 obf: bootstrap.od._ldh
    method_3432(arg0: boolean): void {
        this.stockmarket = arg0;
    }

    // 855 obf: bootstrap.od._ldi
    method_3433(): number {
        return this.field_3547;
    }

    // 855 obf: bootstrap.od._ldk
    method_1387(): boolean {
        return this.field_3548;
    }

    // 855 obf: bootstrap.od._ldm
    method_1388(): number {
        return this.field_3549;
    }

    // 855 obf: bootstrap.od._ldn
    method_1379(): number {
        return this.field_3550;
    }

    // 855 obf: bootstrap.od._ldo
    method_1878(): boolean {
        return this.field_2271;
    }

    // 855 obf: bootstrap.od._ldp
    method_3434(): boolean {
        return this.field_3546;
    }

    // 855 obf: bootstrap.od._bgq
    method_3435(): Record<number, string | number> | null {
        return this.params;
    }

    // 855 obf: bootstrap.od._ldq
    method_3436(arg0: Record<number, string | number> | null): void {
        this.params = arg0;
    }

    // 855 obf: bootstrap.od._beq
    method_1967(): number[] | null {
        return this.recol_d;
    }

    // 855 obf: bootstrap.od._kji
    method_1971(): number[] | null {
        return this.retex_s;
    }

    // 855 obf: bootstrap.od._bes
    method_1968(): number[] | null {
        return this.retex_d;
    }

    // 855 obf: bootstrap.od._khs
    method_1972(): Float32Array | null {
        return this.resize;
    }

    // 855 obf: bootstrap.od._ldr
    method_2282(): number {
        return this.desc;
    }

    // 855 obf: bootstrap.od._lds
    method_2283(): Float32Array {
        return this.an2d;
    }

    // 855 obf: bootstrap.od._ldt
    method_2284(): Float32Array {
        return this.of2d;
    }

    // 855 obf: bootstrap.od._ldu
    method_3437(): number {
        return this.wearpos;
    }

    // 855 obf: bootstrap.od._ldw
    method_3438(): number {
        return this.wearpos2;
    }

    // 855 obf: bootstrap.od._ldx
    method_3439(): number {
        return this.wearpos3;
    }

    // 855 obf: bootstrap.od._ben
    method_3074(): ObjWearModels {
        return this.manwear ?? field_6166;
    }

    // 855 obf: bootstrap.od._bep
    method_3075(): ObjWearModels {
        return this.womanwear ?? field_6166;
    }

    // 855 obf: bootstrap.od._ldz
    method_2272(): number {
        return this.field_3551;
    }

    // 855 obf: bootstrap.od._lea
    method_2271(): number {
        return this.field_3552;
    }

    // 855 obf: bootstrap.od._lec
    method_2276(): number {
        return this.field_3553;
    }

    // 855 obf: bootstrap.od._led
    method_2275(): number {
        return this.field_3554;
    }

    // 855 obf: bootstrap.od._lef
    method_2278(): number {
        return this.field_3555;
    }

    // 855 obf: bootstrap.od._leh
    method_2277(): number {
        return this.field_3556;
    }

    // 855 obf: bootstrap.od._lej
    method_2274(): number {
        return this.field_3557;
    }

    // 855 obf: bootstrap.od._lel
    method_2273(): number {
        return this.field_3558;
    }

    // 855 obf: bootstrap.od._lep
    method_3440(): number {
        return this.shardcount;
    }

    // 855 obf: bootstrap.od.decode
    decode(arg0: Packet): void {
        let var1 = -1;
        while (true) {
            const var2 = arg0.g1();
            if (var2 === undefined) {
                throw new Error('1212 ' + var1);
                break;
            }
            if (var2 === 0) {
                break;
            }
            this.method_1997(arg0, var2, var1);
            var1 = var2;
        }
    }

    // 855 obf: bootstrap.od._yd
    method_1997(arg0: Packet, arg1: number, arg2?: number): void {
        if (arg1 === 1) {
            this.model$1 = arg0.gSmart2or4null();
        } else if (arg1 === 2) {
            this.name = arg0.method_661();
        } else if (arg1 === 4) {
            this.desc = arg0.method_142();
        } else if (arg1 === 5) {
            this.an2d[0] = arg0.method_142();
        } else if (arg1 === 6) {
            this.an2d[1] = arg0.method_142();
        } else if (arg1 === 7) {
            this.of2d[0] = arg0.method_142();
            if (this.of2d[0] > 32767) {
                this.of2d[0] -= 65536;
            }
        } else if (arg1 === 8) {
            this.of2d[1] = arg0.method_142();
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
            this.field_3545 = arg0.method_142();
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
            this.groundOp[arg1 - 30] = arg0.method_661();
        } else if (arg1 >= 35 && arg1 < 40) {
            this.iop[arg1 - 35] = arg0.method_661();
        } else if (arg1 === 40) {
            const var1 = arg0.g1();
            this.recol_s = new Array<number>(var1);
            this.recol_d = new Array<number>(var1);
            for (let var2 = 0; var2 < var1; var2++) {
                this.recol_s[var2] = arg0.method_142();
                this.recol_d[var2] = arg0.method_142();
            }
        } else if (arg1 === 41) {
            const var3 = arg0.g1();
            this.retex_s = new Array<number>(var3);
            this.retex_d = new Array<number>(var3);
            for (let var4 = 0; var4 < var3; var4++) {
                this.retex_s[var4] = arg0.method_647();
                this.retex_d[var4] = arg0.method_647();
            }
        } else if (arg1 === 42) {
            const var5 = arg0.g1();
            this.recolourPalette = new Array<number>(var5);
            for (let var6 = 0; var6 < var5; var6++) {
                this.recolourPalette[var6] = arg0.method_145();
            }
        } else if (arg1 === 43) {
            this.field_3549 = arg0.g4s();
            this.field_3548 = true;
        } else if (arg1 === 44) {
            const var7 = arg0.method_142();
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
            const var12 = arg0.method_142();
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
            this.field_3550 = arg0.method_142();
        } else if (arg1 === 95) {
            this.an2d[2] = arg0.method_142();
        } else if (arg1 === 96) {
            this.field_3547 = arg0.g1();
        } else if (arg1 === 97) {
            this.field_3551 = arg0.method_142();
        } else if (arg1 === 98) {
            this.field_3552 = arg0.method_142();
        } else if (arg1 >= 100 && arg1 < 110) {
            if (this.count_obj === null) {
                this.count_obj = new Array<number>(10);
                this.count_co = new Array<number>(10);
            }
            this.count_obj[arg1 - 100] = arg0.method_142();
            this.count_co![arg1 - 100] = arg0.method_142();
        } else if (arg1 >= 110 && arg1 <= 112) {
            if (this.resize === null) {
                this.resize = new Float32Array([128, 128, 128]);
            }
            this.resize[arg1 - 110] = arg0.method_142();
        } else if (arg1 === 113) {
            this.field_2267 = arg0.method_145();
        } else if (arg1 === 114) {
            this.field_2268 = arg0.method_145() * 5;
        } else if (arg1 === 115) {
            this.team = arg0.g1();
        } else if (arg1 === 121) {
            this.field_3553 = arg0.method_142();
        } else if (arg1 === 122) {
            this.field_3554 = arg0.method_142();
        } else if (arg1 === 125) {
            if (this.manwear === undefined) {
                this.manwear = new ObjWearModels({});
            }
            this.manwear.getOffset()[0] = arg0.method_145() << MapConstants.field_1419;
            this.manwear.getOffset()[1] = arg0.method_145() << MapConstants.field_1419;
            this.manwear.getOffset()[2] = arg0.method_145() << MapConstants.field_1419;
        } else if (arg1 === 126) {
            if (this.womanwear === undefined) {
                this.womanwear = new ObjWearModels({});
            }
            this.womanwear.getOffset()[0] = arg0.method_145() << MapConstants.field_1419;
            this.womanwear.getOffset()[1] = arg0.method_145() << MapConstants.field_1419;
            this.womanwear.getOffset()[2] = arg0.method_145() << MapConstants.field_1419;
        } else if (arg1 === 132) {
            const var17 = arg0.g1();
            this.quest = new Array<number>(var17);
            for (let var18 = 0; var18 < var17; var18++) {
                this.quest[var18] = arg0.method_142();
            }
        } else if (arg1 === 134) {
            this.field_3490 = arg0.g1();
        } else if (arg1 === 139) {
            this.field_3555 = arg0.method_142();
        } else if (arg1 === 140) {
            this.field_3556 = arg0.method_142();
        } else if (arg1 >= 142 && arg1 < 147) {
            if (this.groundCursors === null) {
                this.groundCursors = new Array<number>(field_6164);
                for (let var19 = 0; var19 < field_6164; var19++) {
                    this.groundCursors[var19] = -1;
                }
            }
            this.groundCursors[arg1 - 142] = arg0.method_142();
        } else if (arg1 >= 150 && arg1 < 155) {
            if (this.icursor === null) {
                this.icursor = new Array<number>(field_6165);
                for (let var20 = 0; var20 < field_6165; var20++) {
                    this.icursor[var20] = -1;
                }
            }
            this.icursor[arg1 - 150] = arg0.method_142();
        } else if (arg1 === 156) {
            this.field_2271 = false;
        } else if (arg1 === 157) {
            this.field_3546 = true;
        } else if (arg1 === 161) {
            this.field_3557 = arg0.method_142();
        } else if (arg1 === 162) {
            this.field_3558 = arg0.method_142();
        } else if (arg1 === 163) {
            this.shardcount = arg0.method_142();
        } else if (arg1 === 164) {
            this.shardname = arg0.method_661();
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
                    this.params[var24] = arg0.method_661();
                } else {
                    this.params[var24] = arg0.g4s();
                }
            }
        }
    }

    // 855 obf: bootstrap.od._bhu
    postDecode(): void {}

    // 855 obf: bootstrap.od.getParam
    getParam(arg0: number, arg1: string | number): string | number {
        return this.params?.[arg0] ?? arg1;
    }

    // 855 obf: bootstrap.od._hbh
    method_2003(arg0: number, arg1: string | number): string | number {
        return this.params?.[arg0] ?? arg1;
    }

    // 855 obf: bootstrap.od._les
    method_3441(arg0: unknown, arg1?: ObjTypeCustomisation): ObjWearModels | null | undefined {
        let var1: ObjWearModels | null | undefined = null;
        if (arg0) {
            if (arg1 !== undefined && arg1.method_3075() !== null) {
                var1 = arg1.method_3075();
            } else {
                var1 = this.method_3075();
            }
        } else if (arg1 !== undefined && arg1.method_3074() !== null) {
            var1 = arg1.method_3074();
        } else {
            var1 = this.method_3074();
        }

        return var1;
    }

    // 855 obf: bootstrap.od._lev
    method_2269(arg0: number): ObjType | null {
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

    // 855 obf: bootstrap.od._kjk
    method_2477(arg0: unknown, arg1: ObjTypeCustomisation): boolean {
        const var1 = this.method_3441(arg0, arg1);
        if (var1 === null || var1!.getWear1() === -1) {
            return true;
        }
        let var2 = true;
        const var3 = this.myList.method_247();
        if (!var3.method_154(Js5Archive.field_394, var1!.getWear1())) {
            var2 = false;
        }
        if (var1!.getWear2() !== -1 && !var3.method_154(Js5Archive.field_394, var1!.getWear2())) {
            var2 = false;
        }
        if (var1!.getWear3() !== -1 && !var3.method_154(Js5Archive.field_394, var1!.getWear3())) {
            var2 = false;
        }
        return var2;
    }

    // 855 obf: bootstrap.od._lew
    method_2883(arg0: number): Model | null {
        const var1 = this.myList.method_247().getFile(Js5Archive.field_394, arg0, 0, Js5FetchPriority.field_324, Priority.HIGH);
        if (var1 === null || var1 === undefined) {
            return null;
        }
        const var2 = new Model(var1);
        if (var2.method_1939() < 13) {
            var2.method_1942(2);
        }
        return var2;
    }

    // 855 obf: bootstrap.od._ley
    method_3442(arg0: Model | null, arg1?: ObjTypeCustomisation): void {
        if (this.recol_s !== null) {
            if (arg1 !== undefined && arg1.method_1967() !== null) {
                (arg0!.method_1944 as (arg0: number[], arg1: unknown) => void)(this.recol_s, arg1.method_1967());
            } else if (this.recol_d !== null) {
                arg0!.method_1944(this.recol_s, this.recol_d);
            }
        }
        if (this.retex_s !== null) {
            if (arg1 !== undefined && arg1.method_1968() !== null) {
                (arg0!.method_1946 as (arg0: number[], arg1: unknown) => void)(this.retex_s, arg1.method_1968());
            } else if (this.retex_d !== null) {
                arg0!.method_1946(this.retex_s, this.retex_d);
            }
        }
    }

    // 855 obf: bootstrap.od._kjm
    method_2478(arg0: unknown, arg1: ObjTypeCustomisation): Model | null {
        const var1 = this.method_3441(arg0, arg1);
        if (var1 === null || var1!.getWear1() === -1) {
            return null;
        }
        let var2: Model | null = null;
        const var3 = this.method_2883(var1!.getWear1());
        if (var3 === null) {
            return null;
        }
        if (var1!.getWear2() !== -1) {
            const var4 = this.method_2883(var1!.getWear2());
            if (var4 === null) {
                return null;
            }
            if (var1!.getWear3() !== -1) {
                const var5 = this.method_2883(var1!.getWear3());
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
        this.method_3442(var2, arg1);
        return var2;
    }

    // 855 obf: bootstrap.od._kjn
    method_2479(arg0: unknown, arg1: ObjTypeCustomisation): boolean {
        const var1 = this.method_3441(arg0, arg1);
        if (var1 === null || var1!.getHead1() === -1) {
            return true;
        }
        let var2 = true;
        const var3 = this.myList.method_247();
        if (!var3.method_154(Js5Archive.field_394, var1!.getHead1())) {
            var2 = false;
        }
        if (var1!.getHead2() !== -1 && !var3.method_154(Js5Archive.field_394, var1!.getHead2())) {
            var2 = false;
        }
        return var2;
    }

    // 855 obf: bootstrap.od._kjp
    method_2480(arg0: unknown, arg1: ObjTypeCustomisation): Model | null {
        const var1 = this.method_3441(arg0, arg1);
        if (var1 === null || var1!.getHead1() === -1) {
            return null;
        }
        let var2: Model | null = null;
        const var3 = this.myList.method_247();
        const var4 = this.method_2883(var1!.getHead1());
        if (var1!.getHead2() !== -1) {
            const var5 = this.method_2883(var1!.getHead2());
            var2 = new Model(undefined, [var4, var5]);
        } else {
            var2 = var4;
        }
        this.method_3442(var2, arg1);
        return var2;
    }

    // 855 obf: bootstrap.od._lfa
    method_3443(arg0?: PlayerModel): boolean | undefined {
        if (arg0 !== undefined) {
            if (arg0.method_3068(this.model$1) !== null) {
                return true;
            }
        } else if (this.myList.method_3444().find(this.model$1) !== null) {
            return true;
        }

        if (this.myList.method_3445().find(this.model$1) !== null) {
            return true;
        }
        const var1 = this.myList.method_247();
        return var1.method_154(Js5Archive.field_394, this.model$1);
    }

    // 855 obf: bootstrap.od._ccs
    method_751(arg0?: PlayerModel): Model | null {
        let var1 = this.myList.method_3445().find(this.myID);
        if (var1 === null) {
            var1 = this.method_2883(this.model$1);
            if (var1 === null) {
                return null;
            }
            if (this.resize !== null) {
                var1.scale(this.resize[0] / 128, this.resize[1] / 128, this.resize[2] / 128);
            }
            if (this.recol_s !== null) {
                if (this.recolourPalette !== null) {
                    throw new Error('1213 ' + this.myID);
                } else if (this.recol_d !== null) {
                    var1.method_1944(this.recol_s, this.recol_d);
                }
            }
            if (this.retex_s !== null && this.retex_d !== null) {
                var1.method_1946(this.retex_s, this.retex_d);
            }
            this.myList.method_3445().put(var1, 1, this.myID);
        }
        if (arg0 !== undefined) {
            const var2 = var1.clone();
            arg0.method_3064(var2);
            arg0.method_3065(var2);
            return var2;
        }
        return var1;
    }

    // 855 obf: bootstrap.od._lfc
    method_2270(arg0: typeof RT7Core | undefined, arg1?: PlayerModel): ModelRT7 | null {
        let var1: ModelRT7 | null;

        if (arg1 !== undefined) {
            var1 = arg1.method_3068(this.myID);
            if (var1 !== null) {
                return var1;
            }
        } else {
            var1 = this.myList.method_3444().find(this.myID);
            if (var1 !== null) {
                return var1;
            }
        }
        const var2 = this.method_751(arg1);
        if (var2 === null) {
            return null;
        }
        var1 = new ModelRT7(var2, undefined, arg0);
        if (arg1 !== undefined) {
            arg1.method_3069(this.myID, var1);
        } else {
            this.myList.method_3444().put(var1, 1, this.myID);
        }
        return var1;
    }

    // 855 obf: bootstrap.od._lfd
    method_3446(arg0: number, arg1?: PlayerModel): boolean | null | undefined {
        const var1 = this.method_2269(arg0);
        if (var1 === null) {
            return null;
        }
        return var1.method_3443(arg1);
    }

    // 855 obf: bootstrap.od._lfe
    method_3447(arg0: typeof RT7Core | undefined, arg1: number, arg2?: PlayerModel): ModelRT7 | null {
        const var1 = this.method_2269(arg1);
        if (var1 === null) {
            return null;
        }
        return var1.method_2270(arg0, arg2);
    }

    // 855 obf: bootstrap.od._lfg
    method_2896(arg0: number, arg1?: PlayerModel): Model | null {
        const var1 = this.method_2269(arg0);
        if (var1 === null) {
            return null;
        }
        return var1.method_751(arg1);
    }

    // 855 obf: bootstrap.od._lfi
    method_3448(arg0: number, arg1: ObjType, arg2: ObjType, arg3?: string): undefined {
        this.model$1 = arg1.model$1;
        this.desc = arg1.desc;
        this.an2d = arg1.an2d;
        this.of2d = arg1.of2d;
        this.name = arg2.name;
        this.members = arg2.members;
        const var1 = arg3 === undefined;
        const var2 = arg0 === DerivedObjType.field_3540 ? arg1 : arg2;
        this.recol_s = var2.recol_s;
        this.recol_d = var2.recol_d;
        this.recolourPalette = var2.recolourPalette;
        this.retex_s = var2.retex_s;
        this.retex_d = var2.retex_d;
        if (arg0 === DerivedObjType.field_3540) {
            this.cost = arg2.cost;
            this.stackable = true;
            return;
        } else if (arg0 === DerivedObjType.field_3543) {
            this.name = this.shardname;
            this.cost = Math.floor(arg2.cost / arg2.shardcount);
            this.stackable = true;
            this.stockmarket = arg2.stockmarket;
            this.field_3550 = arg1.field_3550;
            this.groundCursors = arg1.groundCursors;
            this.icursor = arg1.icursor;
            this.iop = arg2.iop.slice(0);
            this.iop[0] = LocalisedText.field_1143[this.field_3544];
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
        this.field_3550 = arg2.field_3550;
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
