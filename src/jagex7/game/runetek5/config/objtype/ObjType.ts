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

// Candidate method: _leh = getWear
// Candidate method: _lei = getCountObj
// Candidate method: _yk = decodeNext

// 854 obf: bootstrap.blq.a
const field_6531 = 6;
// 854 obf: bootstrap.blq.b
const field_6532 = 5;
// 854 obf: bootstrap.blq.d
const field_6533 = new ObjWearModels({});

// 854 obf: bootstrap.blq
export class ObjType {
    // 854 obf: bootstrap.blq._hj
    readonly myList: ObjTypeList;
    // 854 obf: bootstrap.blq._hh
    readonly myID: number;
    // 854 obf: bootstrap.blq._kzq
    groundOp: (string | null)[];
    // 854 obf: bootstrap.blq._kzr
    iop: (string | null | undefined)[];
    // 854 obf: bootstrap.blq._kzs
    private readonly field_3860: number;
    // 854 obf: bootstrap.blq.name
    name: string;
    // 854 obf: bootstrap.blq._bfb
    members: boolean;
    // 854 obf: bootstrap.blq._kzt
    groundCursors: number[] | null;
    // 854 obf: bootstrap.blq._kzv
    icursor: number[] | null;
    // 854 obf: bootstrap.blq._re
    quest: number[] | null;
    // 854 obf: bootstrap.blq._kzw
    stackable: number | boolean;
    // 854 obf: bootstrap.blq._kzy
    private field_3861: number;
    // 854 obf: bootstrap.blq._kzz
    field_2211: boolean;
    // 854 obf: bootstrap.blq._lab
    private field_3862: boolean;
    // 854 obf: bootstrap.blq._lac
    cost: number;
    // 854 obf: bootstrap.blq._lae
    private count_obj: number[] | null;
    // 854 obf: bootstrap.blq._lag
    private count_co: number[] | null;
    // 854 obf: bootstrap.blq._dvy
    team: number;
    // 854 obf: bootstrap.blq._lah
    stockmarket: boolean;
    // 854 obf: bootstrap.blq._laj
    private field_3863: number;
    // 854 obf: bootstrap.blq._lak
    private field_3864: boolean;
    // 854 obf: bootstrap.blq._leg
    field_3865!: number;
    // 854 obf: bootstrap.blq._lam
    field_3096: number;
    // 854 obf: bootstrap.blq.params
    params: Record<number, string | number> | null;
    // 854 obf: bootstrap.blq._chq
    model$1: number;
    // 854 obf: bootstrap.blq._jbq
    recol_s: number[] | null;
    // 854 obf: bootstrap.blq._gfu
    recol_d: number[] | null;
    // 854 obf: bootstrap.blq._lan
    recolourPalette: number[] | null;
    // 854 obf: bootstrap.blq._lap
    recolindex: number[] | null;
    // 854 obf: bootstrap.blq._laq
    retex_s: number[] | null;
    // 854 obf: bootstrap.blq._las
    retex_d: number[] | null;
    // 854 obf: bootstrap.blq._lat
    retexindex: number[] | null;
    // 854 obf: bootstrap.blq._lau
    field_2223: number;
    // 854 obf: bootstrap.blq._law
    field_2219: number;
    // 854 obf: bootstrap.blq._lay
    field_2220: number;
    // 854 obf: bootstrap.blq.resize
    resize: Float32Array | null;
    // 854 obf: bootstrap.blq._lba
    desc: number;
    // 854 obf: bootstrap.blq._lbc
    an2d: Float32Array;
    // 854 obf: bootstrap.blq._lbe
    of2d: Float32Array;
    // 854 obf: bootstrap.blq._lbg
    wearpos: number;
    // 854 obf: bootstrap.blq._lbi
    wearpos2: number;
    // 854 obf: bootstrap.blq._lbj
    wearpos3: number;
    // 854 obf: bootstrap.blq._lbk
    manwear: ObjWearModels | undefined;
    // 854 obf: bootstrap.blq._lbm
    womanwear: ObjWearModels | undefined;
    // 854 obf: bootstrap.blq._lbo
    private field_3866: number;
    // 854 obf: bootstrap.blq._lbp
    private field_3867: number;
    // 854 obf: bootstrap.blq._lbq
    private field_3868: number;
    // 854 obf: bootstrap.blq._lbs
    private field_3869: number;
    // 854 obf: bootstrap.blq._lbt
    private field_3870: number;
    // 854 obf: bootstrap.blq._lbv
    private field_3871: number;
    // 854 obf: bootstrap.blq._lbw
    private field_3872: number;
    // 854 obf: bootstrap.blq._lbx
    private field_3873: number;
    // 854 obf: bootstrap.blq._lby
    shardcount: number;
    // 854 obf: bootstrap.blq._lbz
    private shardname: string;

    // 854 obf: bootstrap.blq.<init>
    constructor(arg0: number, arg1: ObjTypeList, arg2: (string | null)[], arg3: (string | null | undefined)[], arg4: number) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined) {
            throw new Error('1420 ');
        }
        this.groundOp = arg2;
        this.iop = arg3;
        this.field_3860 = arg4;
        this.myID = arg0;
        this.myList = arg1;
        this.name = 'null';
        this.members = false;
        this.groundCursors = null;
        this.icursor = null;
        this.quest = null;
        this.stackable = 0;
        this.field_3861 = -1;
        this.field_2211 = true;
        this.field_3862 = false;
        this.cost = 1;
        this.count_obj = null;
        this.count_co = null;
        this.team = 0;
        this.stockmarket = false;
        this.field_3863 = 0;
        this.field_3864 = false;

        this.field_3096 = -1;
        this.params = null;
        this.model$1 = -1;
        this.recol_s = null;
        this.recol_d = null;
        this.recolourPalette = null;
        this.recolindex = null;
        this.retex_s = null;
        this.retex_d = null;
        this.retexindex = null;
        this.field_2223 = 0;
        this.field_2219 = 0;
        this.field_2220 = 0;
        this.resize = null;
        this.desc = 2e3;
        this.an2d = vec3.create();
        this.of2d = vec3.create();
        this.wearpos = -1;
        this.wearpos2 = -1;
        this.wearpos3 = -1;
        this.manwear = undefined;
        this.womanwear = undefined;
        this.field_3866 = -1;
        this.field_3867 = -1;
        this.field_3868 = -1;
        this.field_3869 = -1;
        this.field_3870 = -1;
        this.field_3871 = -1;
        this.field_3872 = -1;
        this.field_3873 = -1;
        this.shardcount = 0;
        this.shardname = 'null';
    }

    // 854 obf: bootstrap.blq._bfe
    getID(): number {
        return this.myID;
    }

    // 854 obf: bootstrap.blq._lca
    method_3618(): (string | null)[] | null {
        return this.groundOp;
    }

    // 854 obf: bootstrap.blq._lcc
    method_3719(arg0: (string | null)[]): void {
        this.groundOp = arg0;
    }

    // 854 obf: bootstrap.blq._lce
    method_3619(): (string | null | undefined)[] | null {
        return this.iop;
    }

    // 854 obf: bootstrap.blq._lcg
    method_3720(arg0: (string | null | undefined)[]): void {
        this.iop = arg0;
    }

    // 854 obf: bootstrap.blq.getName
    getName(): string {
        return this.name;
    }

    // 854 obf: bootstrap.blq._bbe
    isMembers(): boolean {
        return this.members;
    }

    // 854 obf: bootstrap.blq._lch
    method_2028(arg0: number): number {
        if (this.groundCursors === null) {
            return -1;
        } else {
            return this.groundCursors[arg0];
        }
    }

    // 854 obf: bootstrap.blq._lcj
    method_3620(arg0: number): number {
        if (this.icursor === null) {
            return -1;
        } else {
            return this.icursor[arg0];
        }
    }

    // 854 obf: bootstrap.blq._lck
    method_2031(): number[] | null {
        return this.quest;
    }

    // 854 obf: bootstrap.blq._lcm
    method_3721(arg0: number[] | null): void {
        this.quest = arg0;
    }

    // 854 obf: bootstrap.blq._lco
    method_3072(): number | boolean {
        return this.stackable;
    }

    // 854 obf: bootstrap.blq._lcq
    method_3615(): number {
        return this.field_3861;
    }

    // 854 obf: bootstrap.blq._lcs
    method_3610(): number {
        return this.cost;
    }

    // 854 obf: bootstrap.blq._lcu
    method_2547(): number {
        return this.team;
    }

    // 854 obf: bootstrap.blq._lcv
    method_2823(arg0: number): void {
        this.team = arg0;
    }

    // 854 obf: bootstrap.blq._lcx
    getStockMarket(): boolean {
        return this.stockmarket;
    }

    // 854 obf: bootstrap.blq._lcz
    method_3722(arg0: boolean): void {
        this.stockmarket = arg0;
    }

    // 854 obf: bootstrap.blq._lda
    method_3723(): number {
        return this.field_3863;
    }

    // 854 obf: bootstrap.blq._ldb
    method_3616(): boolean {
        return this.field_3864;
    }

    // 854 obf: bootstrap.blq._ldd
    method_3617(): number {
        return this.field_3865;
    }

    // 854 obf: bootstrap.blq._ldf
    method_2236(): number {
        return this.field_3096;
    }

    // 854 obf: bootstrap.blq._ldg
    method_1684(): boolean {
        return this.field_2211;
    }

    // 854 obf: bootstrap.blq._ldi
    method_3724(): boolean {
        return this.field_3862;
    }

    // 854 obf: bootstrap.blq._bgu
    method_2452(): Record<number, string | number> | null {
        return this.params;
    }

    // 854 obf: bootstrap.blq._ldj
    method_3725(arg0: Record<number, string | number> | null): void {
        this.params = arg0;
    }

    // 854 obf: bootstrap.blq._beu
    method_2008(): number[] | null {
        return this.recol_d;
    }

    // 854 obf: bootstrap.blq._kip
    method_2012(): number[] | null {
        return this.retex_s;
    }

    // 854 obf: bootstrap.blq._bev
    method_2009(): number[] | null {
        return this.retex_d;
    }

    // 854 obf: bootstrap.blq._khf
    method_2013(): Float32Array | null {
        return this.resize;
    }

    // 854 obf: bootstrap.blq._ldl
    method_3069(): number {
        return this.desc;
    }

    // 854 obf: bootstrap.blq._ldm
    method_3070(): Float32Array {
        return this.an2d;
    }

    // 854 obf: bootstrap.blq._ldo
    method_3071(): Float32Array {
        return this.of2d;
    }

    // 854 obf: bootstrap.blq._ldp
    method_3612(): number {
        return this.wearpos;
    }

    // 854 obf: bootstrap.blq._ldr
    method_3613(): number {
        return this.wearpos2;
    }

    // 854 obf: bootstrap.blq._lds
    method_3614(): number {
        return this.wearpos3;
    }

    // 854 obf: bootstrap.blq._bes
    method_3726(): ObjWearModels {
        return this.manwear ?? field_6533;
    }

    // 854 obf: bootstrap.blq._bet
    method_3727(): ObjWearModels {
        return this.womanwear ?? field_6533;
    }

    // 854 obf: bootstrap.blq._ldu
    method_3062(): number {
        return this.field_3866;
    }

    // 854 obf: bootstrap.blq._ldw
    method_3061(): number {
        return this.field_3867;
    }

    // 854 obf: bootstrap.blq._ldx
    method_3066(): number {
        return this.field_3868;
    }

    // 854 obf: bootstrap.blq._ldy
    method_3065(): number {
        return this.field_3869;
    }

    // 854 obf: bootstrap.blq._ldz
    method_3068(): number {
        return this.field_3870;
    }

    // 854 obf: bootstrap.blq._lea
    method_3067(): number {
        return this.field_3871;
    }

    // 854 obf: bootstrap.blq._leb
    method_3064(): number {
        return this.field_3872;
    }

    // 854 obf: bootstrap.blq._led
    method_3063(): number {
        return this.field_3873;
    }

    // 854 obf: bootstrap.blq._lee
    method_3611(): number {
        return this.shardcount;
    }

    // 854 obf: bootstrap.blq.decode
    decode(arg0: Packet): void {
        let var1 = -1;
        while (true) {
            const var2 = arg0.g1();
            if (var2 === undefined) {
                throw new Error('1421 ' + var1);
                break;
            }
            if (var2 === 0) {
                break;
            }
            this.method_2057(arg0, var2, var1);
            var1 = var2;
        }
    }

    // 854 obf: bootstrap.blq._yk
    method_2057(arg0: Packet, arg1: number, arg2?: number): void {
        if (arg1 === 1) {
            this.model$1 = arg0.gSmart2or4null();
        } else if (arg1 === 2) {
            this.name = arg0.method_111();
        } else if (arg1 === 4) {
            this.desc = arg0.method_112();
        } else if (arg1 === 5) {
            this.an2d[0] = arg0.method_112();
        } else if (arg1 === 6) {
            this.an2d[1] = arg0.method_112();
        } else if (arg1 === 7) {
            this.of2d[0] = arg0.method_112();
            if (this.of2d[0] > 32767) {
                this.of2d[0] -= 65536;
            }
        } else if (arg1 === 8) {
            this.of2d[1] = arg0.method_112();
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
            this.field_3861 = arg0.method_112();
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
            this.groundOp[arg1 - 30] = arg0.method_111();
        } else if (arg1 >= 35 && arg1 < 40) {
            this.iop[arg1 - 35] = arg0.method_111();
        } else if (arg1 === 40) {
            const var1 = arg0.g1();
            this.recol_s = new Array<number>(var1);
            this.recol_d = new Array<number>(var1);
            for (let var2 = 0; var2 < var1; var2++) {
                this.recol_s[var2] = arg0.method_112();
                this.recol_d[var2] = arg0.method_112();
            }
        } else if (arg1 === 41) {
            const var3 = arg0.g1();
            this.retex_s = new Array<number>(var3);
            this.retex_d = new Array<number>(var3);
            for (let var4 = 0; var4 < var3; var4++) {
                this.retex_s[var4] = arg0.method_163();
                this.retex_d[var4] = arg0.method_163();
            }
        } else if (arg1 === 42) {
            const var5 = arg0.g1();
            this.recolourPalette = new Array<number>(var5);
            for (let var6 = 0; var6 < var5; var6++) {
                this.recolourPalette[var6] = arg0.method_113();
            }
        } else if (arg1 === 43) {
            this.field_3865 = arg0.g4s();
            this.field_3864 = true;
        } else if (arg1 === 44) {
            const var7 = arg0.method_112();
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
            const var12 = arg0.method_112();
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
            this.field_3096 = arg0.method_112();
        } else if (arg1 === 95) {
            this.an2d[2] = arg0.method_112();
        } else if (arg1 === 96) {
            this.field_3863 = arg0.g1();
        } else if (arg1 === 97) {
            this.field_3866 = arg0.method_112();
        } else if (arg1 === 98) {
            this.field_3867 = arg0.method_112();
        } else if (arg1 >= 100 && arg1 < 110) {
            if (this.count_obj === null) {
                this.count_obj = new Array<number>(10);
                this.count_co = new Array<number>(10);
            }
            this.count_obj[arg1 - 100] = arg0.method_112();
            this.count_co![arg1 - 100] = arg0.method_112();
        } else if (arg1 >= 110 && arg1 <= 112) {
            if (this.resize === null) {
                this.resize = new Float32Array([128, 128, 128]);
            }
            this.resize[arg1 - 110] = arg0.method_112();
        } else if (arg1 === 113) {
            this.field_2219 = arg0.method_113();
        } else if (arg1 === 114) {
            this.field_2220 = arg0.method_113() * 5;
        } else if (arg1 === 115) {
            this.team = arg0.g1();
        } else if (arg1 === 121) {
            this.field_3868 = arg0.method_112();
        } else if (arg1 === 122) {
            this.field_3869 = arg0.method_112();
        } else if (arg1 === 125) {
            if (this.manwear === undefined) {
                this.manwear = new ObjWearModels({});
            }
            this.manwear.getOffset()[0] = arg0.method_113() << MapConstants.field_983;
            this.manwear.getOffset()[1] = arg0.method_113() << MapConstants.field_983;
            this.manwear.getOffset()[2] = arg0.method_113() << MapConstants.field_983;
        } else if (arg1 === 126) {
            if (this.womanwear === undefined) {
                this.womanwear = new ObjWearModels({});
            }
            this.womanwear.getOffset()[0] = arg0.method_113() << MapConstants.field_983;
            this.womanwear.getOffset()[1] = arg0.method_113() << MapConstants.field_983;
            this.womanwear.getOffset()[2] = arg0.method_113() << MapConstants.field_983;
        } else if (arg1 === 132) {
            const var17 = arg0.g1();
            this.quest = new Array<number>(var17);
            for (let var18 = 0; var18 < var17; var18++) {
                this.quest[var18] = arg0.method_112();
            }
        } else if (arg1 === 134) {
            this.field_2223 = arg0.g1();
        } else if (arg1 === 139) {
            this.field_3870 = arg0.method_112();
        } else if (arg1 === 140) {
            this.field_3871 = arg0.method_112();
        } else if (arg1 >= 142 && arg1 < 147) {
            if (this.groundCursors === null) {
                this.groundCursors = new Array<number>(field_6531);
                for (let var19 = 0; var19 < field_6531; var19++) {
                    this.groundCursors[var19] = -1;
                }
            }
            this.groundCursors[arg1 - 142] = arg0.method_112();
        } else if (arg1 >= 150 && arg1 < 155) {
            if (this.icursor === null) {
                this.icursor = new Array<number>(field_6532);
                for (let var20 = 0; var20 < field_6532; var20++) {
                    this.icursor[var20] = -1;
                }
            }
            this.icursor[arg1 - 150] = arg0.method_112();
        } else if (arg1 === 156) {
            this.field_2211 = false;
        } else if (arg1 === 157) {
            this.field_3862 = true;
        } else if (arg1 === 161) {
            this.field_3872 = arg0.method_112();
        } else if (arg1 === 162) {
            this.field_3873 = arg0.method_112();
        } else if (arg1 === 163) {
            this.shardcount = arg0.method_112();
        } else if (arg1 === 164) {
            this.shardname = arg0.method_111();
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
                    this.params[var24] = arg0.method_111();
                } else {
                    this.params[var24] = arg0.g4s();
                }
            }
        }
    }

    // 854 obf: bootstrap.blq._bif
    postDecode(): void {}

    // 854 obf: bootstrap.blq.getParam
    getParam(arg0: number, arg1: string | number): string | number {
        return this.params?.[arg0] ?? arg1;
    }

    // 854 obf: bootstrap.blq._hax
    method_2068(arg0: number, arg1: string | number): string | number {
        return this.params?.[arg0] ?? arg1;
    }

    // 854 obf: bootstrap.blq._leh
    method_3728(arg0: unknown, arg1?: ObjTypeCustomisation): ObjWearModels | null | undefined {
        let var1: ObjWearModels | null | undefined = null;
        if (arg0) {
            if (arg1 !== undefined && arg1.method_3727() !== null) {
                var1 = arg1.method_3727();
            } else {
                var1 = this.method_3727();
            }
        } else if (arg1 !== undefined && arg1.method_3726() !== null) {
            var1 = arg1.method_3726();
        } else {
            var1 = this.method_3726();
        }

        return var1;
    }

    // 854 obf: bootstrap.blq._lei
    method_3060(arg0: number): ObjType | null {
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

    // 854 obf: bootstrap.blq._kir
    method_2235(arg0: unknown, arg1: ObjTypeCustomisation): boolean {
        const var1 = this.method_3728(arg0, arg1);
        if (var1 === null || var1!.getWear1() === -1) {
            return true;
        }
        let var2 = true;
        const var3 = this.myList.method_2026();
        if (!var3.method_402(Js5Archive.field_655, var1!.getWear1())) {
            var2 = false;
        }
        if (var1!.getWear2() !== -1 && !var3.method_402(Js5Archive.field_655, var1!.getWear2())) {
            var2 = false;
        }
        if (var1!.getWear3() !== -1 && !var3.method_402(Js5Archive.field_655, var1!.getWear3())) {
            var2 = false;
        }
        return var2;
    }

    // 854 obf: bootstrap.blq._lej
    method_3136(arg0: number): Model | null {
        const var1 = this.myList.method_2026().getFile(Js5Archive.field_655, arg0, 0, Js5FetchPriority.field_463, Priority.HIGH);
        if (var1 === null || var1 === undefined) {
            return null;
        }
        const var2 = new Model(var1);
        if (var2.method_1742() < 13) {
            var2.method_1745(2);
        }
        return var2;
    }

    // 854 obf: bootstrap.blq._lek
    method_3729(arg0: Model | null, arg1?: ObjTypeCustomisation): void {
        if (this.recol_s !== null) {
            if (arg1 !== undefined && arg1.method_2008() !== null) {
                (arg0!.method_1747 as (arg0: number[], arg1: unknown) => void)(this.recol_s, arg1.method_2008());
            } else if (this.recol_d !== null) {
                arg0!.method_1747(this.recol_s, this.recol_d);
            }
        }
        if (this.retex_s !== null) {
            if (arg1 !== undefined && arg1.method_2009() !== null) {
                (arg0!.method_1749 as (arg0: number[], arg1: unknown) => void)(this.retex_s, arg1.method_2009());
            } else if (this.retex_d !== null) {
                arg0!.method_1749(this.retex_s, this.retex_d);
            }
        }
    }

    // 854 obf: bootstrap.blq._kis
    method_2063(arg0: unknown, arg1: ObjTypeCustomisation): Model | null {
        const var1 = this.method_3728(arg0, arg1);
        if (var1 === null || var1!.getWear1() === -1) {
            return null;
        }
        let var2: Model | null = null;
        const var3 = this.method_3136(var1!.getWear1());
        if (var3 === null) {
            return null;
        }
        if (var1!.getWear2() !== -1) {
            const var4 = this.method_3136(var1!.getWear2());
            if (var4 === null) {
                return null;
            }
            if (var1!.getWear3() !== -1) {
                const var5 = this.method_3136(var1!.getWear3());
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
        this.method_3729(var2, arg1);
        return var2;
    }

    // 854 obf: bootstrap.blq._kiu
    method_3305(arg0: unknown, arg1: ObjTypeCustomisation): boolean {
        const var1 = this.method_3728(arg0, arg1);
        if (var1 === null || var1!.getHead1() === -1) {
            return true;
        }
        let var2 = true;
        const var3 = this.myList.method_2026();
        if (!var3.method_402(Js5Archive.field_655, var1!.getHead1())) {
            var2 = false;
        }
        if (var1!.getHead2() !== -1 && !var3.method_402(Js5Archive.field_655, var1!.getHead2())) {
            var2 = false;
        }
        return var2;
    }

    // 854 obf: bootstrap.blq._kiw
    method_2065(arg0: unknown, arg1: ObjTypeCustomisation): Model | null {
        const var1 = this.method_3728(arg0, arg1);
        if (var1 === null || var1!.getHead1() === -1) {
            return null;
        }
        let var2: Model | null = null;
        const var3 = this.myList.method_2026();
        const var4 = this.method_3136(var1!.getHead1());
        if (var1!.getHead2() !== -1) {
            const var5 = this.method_3136(var1!.getHead2());
            var2 = new Model(undefined, [var4, var5]);
        } else {
            var2 = var4;
        }
        this.method_3729(var2, arg1);
        return var2;
    }

    // 854 obf: bootstrap.blq._lel
    method_3730(arg0?: PlayerModel): boolean | undefined {
        if (arg0 !== undefined) {
            if (arg0.method_3731(this.model$1) !== null) {
                return true;
            }
        } else if (this.myList.method_2431().find(this.model$1) !== null) {
            return true;
        }

        if (this.myList.method_2432().find(this.model$1) !== null) {
            return true;
        }
        const var1 = this.myList.method_2026();
        return var1.method_402(Js5Archive.field_655, this.model$1);
    }

    // 854 obf: bootstrap.blq._cde
    method_875(arg0?: PlayerModel): Model | null {
        let var1 = this.myList.method_2432().find(this.myID);
        if (var1 === null) {
            var1 = this.method_3136(this.model$1);
            if (var1 === null) {
                return null;
            }
            if (this.resize !== null) {
                var1.scale(this.resize[0] / 128, this.resize[1] / 128, this.resize[2] / 128);
            }
            if (this.recol_s !== null) {
                if (this.recolourPalette !== null) {
                    throw new Error('1422 ' + this.myID);
                } else if (this.recol_d !== null) {
                    var1.method_1747(this.recol_s, this.recol_d);
                }
            }
            if (this.retex_s !== null && this.retex_d !== null) {
                var1.method_1749(this.retex_s, this.retex_d);
            }
            this.myList.method_2432().put(var1, 1, this.myID);
        }
        if (arg0 !== undefined) {
            const var2 = var1.clone();
            arg0.method_2233(var2);
            arg0.method_2234(var2);
            return var2;
        }
        return var1;
    }

    // 854 obf: bootstrap.blq._lem
    method_2067(arg0: typeof RT7Core | undefined, arg1?: PlayerModel): ModelRT7 | null {
        let var1: ModelRT7 | null;

        if (arg1 !== undefined) {
            var1 = arg1.method_3731(this.myID);
            if (var1 !== null) {
                return var1;
            }
        } else {
            var1 = this.myList.method_2431().find(this.myID);
            if (var1 !== null) {
                return var1;
            }
        }
        const var2 = this.method_875(arg1);
        if (var2 === null) {
            return null;
        }
        var1 = new ModelRT7(var2, undefined, arg0);
        if (arg1 !== undefined) {
            arg1.method_3732(this.myID, var1);
        } else {
            this.myList.method_2431().put(var1, 1, this.myID);
        }
        return var1;
    }

    // 854 obf: bootstrap.blq._leo
    method_3733(arg0: number, arg1?: PlayerModel): boolean | null | undefined {
        const var1 = this.method_3060(arg0);
        if (var1 === null) {
            return null;
        }
        return var1.method_3730(arg1);
    }

    // 854 obf: bootstrap.blq._leq
    method_3734(arg0: typeof RT7Core | undefined, arg1: number, arg2?: PlayerModel): ModelRT7 | null {
        const var1 = this.method_3060(arg1);
        if (var1 === null) {
            return null;
        }
        return var1.method_2067(arg0, arg2);
    }

    // 854 obf: bootstrap.blq._ler
    method_3149(arg0: number, arg1?: PlayerModel): Model | null {
        const var1 = this.method_3060(arg0);
        if (var1 === null) {
            return null;
        }
        return var1.method_875(arg1);
    }

    // 854 obf: bootstrap.blq._lev
    method_3735(arg0: number, arg1: ObjType, arg2: ObjType, arg3?: string): undefined {
        this.model$1 = arg1.model$1;
        this.desc = arg1.desc;
        this.an2d = arg1.an2d;
        this.of2d = arg1.of2d;
        this.name = arg2.name;
        this.members = arg2.members;
        const var1 = arg3 === undefined;
        const var2 = arg0 === DerivedObjType.field_3313 ? arg1 : arg2;
        this.recol_s = var2.recol_s;
        this.recol_d = var2.recol_d;
        this.recolourPalette = var2.recolourPalette;
        this.retex_s = var2.retex_s;
        this.retex_d = var2.retex_d;
        if (arg0 === DerivedObjType.field_3313) {
            this.cost = arg2.cost;
            this.stackable = true;
            return;
        } else if (arg0 === DerivedObjType.field_3316) {
            this.name = this.shardname;
            this.cost = Math.floor(arg2.cost / arg2.shardcount);
            this.stackable = true;
            this.stockmarket = arg2.stockmarket;
            this.field_3096 = arg1.field_3096;
            this.groundCursors = arg1.groundCursors;
            this.icursor = arg1.icursor;
            this.iop = arg2.iop.slice(0);
            this.iop[0] = LocalisedText.field_2024[this.field_3860];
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
        this.field_3096 = arg2.field_3096;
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
