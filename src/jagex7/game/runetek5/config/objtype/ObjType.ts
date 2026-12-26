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

// Candidate method: _kzt = getWear
// Candidate method: _kzv = getCountObj
// Candidate method: _ye = decodeNext

// 822 obf: bootstrap.yu.a
const field_6806 = 6;
// 822 obf: bootstrap.yu.b
const field_6807 = 5;
// 822 obf: bootstrap.yu.d
const field_6808 = new ObjWearModels({});

// 822 obf: bootstrap.yu
export class ObjType {
    // 822 obf: bootstrap.yu._hg
    readonly myList: ObjTypeList;
    // 822 obf: bootstrap.yu._he
    readonly myID: number;
    // 822 obf: bootstrap.yu._kve
    groundOp: (string | null)[];
    // 822 obf: bootstrap.yu._kvg
    iop: (string | null | undefined)[];
    // 822 obf: bootstrap.yu._kvh
    private readonly field_4174: number;
    // 822 obf: bootstrap.yu.name
    name: string;
    // 822 obf: bootstrap.yu._bfi
    members: boolean;
    // 822 obf: bootstrap.yu._kvi
    groundCursors: number[] | null;
    // 822 obf: bootstrap.yu._kvj
    icursor: number[] | null;
    // 822 obf: bootstrap.yu._qt
    quest: number[] | null;
    // 822 obf: bootstrap.yu._kvk
    stackable: number | boolean;
    // 822 obf: bootstrap.yu._kvl
    private field_4175: number;
    // 822 obf: bootstrap.yu._kvm
    field_2934: boolean;
    // 822 obf: bootstrap.yu._kvn
    private field_4176: boolean;
    // 822 obf: bootstrap.yu._kvp
    cost: number;
    // 822 obf: bootstrap.yu._kvq
    private count_obj: number[] | null;
    // 822 obf: bootstrap.yu._kvr
    private count_co: number[] | null;
    // 822 obf: bootstrap.yu._dyk
    team: number;
    // 822 obf: bootstrap.yu._kvs
    stockmarket: boolean;
    // 822 obf: bootstrap.yu._kvt
    private field_4177: number;
    // 822 obf: bootstrap.yu._kvv
    private field_4178: boolean;
    // 822 obf: bootstrap.yu._kzr
    field_4179!: number;
    // 822 obf: bootstrap.yu._kvx
    field_4005: number;
    // 822 obf: bootstrap.yu.params
    params: Record<number, string | number> | null;
    // 822 obf: bootstrap.yu._chh
    model$1: number;
    // 822 obf: bootstrap.yu._ixy
    recol_s: number[] | null;
    // 822 obf: bootstrap.yu._ggu
    recol_d: number[] | null;
    // 822 obf: bootstrap.yu._kvz
    recolourPalette: number[] | null;
    // 822 obf: bootstrap.yu._kwa
    recolindex: number[] | null;
    // 822 obf: bootstrap.yu._kwb
    retex_s: number[] | null;
    // 822 obf: bootstrap.yu._kwc
    retex_d: number[] | null;
    // 822 obf: bootstrap.yu._kwe
    retexindex: number[] | null;
    // 822 obf: bootstrap.yu._kwg
    field_2946: number;
    // 822 obf: bootstrap.yu._kwi
    field_2942: number;
    // 822 obf: bootstrap.yu._kwk
    field_2943: number;
    // 822 obf: bootstrap.yu.resize
    resize: Float32Array | null;
    // 822 obf: bootstrap.yu._kwm
    desc: number;
    // 822 obf: bootstrap.yu._kwo
    an2d: Float32Array;
    // 822 obf: bootstrap.yu._kwp
    of2d: Float32Array;
    // 822 obf: bootstrap.yu._kwq
    wearpos: number;
    // 822 obf: bootstrap.yu._kwr
    wearpos2: number;
    // 822 obf: bootstrap.yu._kwt
    wearpos3: number;
    // 822 obf: bootstrap.yu._kwv
    manwear: ObjWearModels | undefined;
    // 822 obf: bootstrap.yu._kww
    womanwear: ObjWearModels | undefined;
    // 822 obf: bootstrap.yu._kwx
    private field_4180: number;
    // 822 obf: bootstrap.yu._kwz
    private field_4181: number;
    // 822 obf: bootstrap.yu._kxb
    private field_4182: number;
    // 822 obf: bootstrap.yu._kxd
    private field_4183: number;
    // 822 obf: bootstrap.yu._kxf
    private field_4184: number;
    // 822 obf: bootstrap.yu._kxg
    private field_4185: number;
    // 822 obf: bootstrap.yu._kxi
    private field_4186: number;
    // 822 obf: bootstrap.yu._kxk
    private field_4187: number;
    // 822 obf: bootstrap.yu._kxl
    shardcount: number;
    // 822 obf: bootstrap.yu._kxn
    private shardname: string;

    // 822 obf: bootstrap.yu.<init>
    constructor(arg0: number, arg1: ObjTypeList, arg2: (string | null)[], arg3: (string | null | undefined)[], arg4: number) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined) {
            throw new Error('1156 ');
        }
        this.groundOp = arg2;
        this.iop = arg3;
        this.field_4174 = arg4;
        this.myID = arg0;
        this.myList = arg1;
        this.name = 'null';
        this.members = false;
        this.groundCursors = null;
        this.icursor = null;
        this.quest = null;
        this.stackable = 0;
        this.field_4175 = -1;
        this.field_2934 = true;
        this.field_4176 = false;
        this.cost = 1;
        this.count_obj = null;
        this.count_co = null;
        this.team = 0;
        this.stockmarket = false;
        this.field_4177 = 0;
        this.field_4178 = false;

        this.field_4005 = -1;
        this.params = null;
        this.model$1 = -1;
        this.recol_s = null;
        this.recol_d = null;
        this.recolourPalette = null;
        this.recolindex = null;
        this.retex_s = null;
        this.retex_d = null;
        this.retexindex = null;
        this.field_2946 = 0;
        this.field_2942 = 0;
        this.field_2943 = 0;
        this.resize = null;
        this.desc = 2e3;
        this.an2d = vec3.create();
        this.of2d = vec3.create();
        this.wearpos = -1;
        this.wearpos2 = -1;
        this.wearpos3 = -1;
        this.manwear = undefined;
        this.womanwear = undefined;
        this.field_4180 = -1;
        this.field_4181 = -1;
        this.field_4182 = -1;
        this.field_4183 = -1;
        this.field_4184 = -1;
        this.field_4185 = -1;
        this.field_4186 = -1;
        this.field_4187 = -1;
        this.shardcount = 0;
        this.shardname = 'null';
    }

    // 822 obf: bootstrap.yu._bfm
    getID(): number {
        return this.myID;
    }

    // 822 obf: bootstrap.yu._kxo
    method_3707(): (string | null)[] | null {
        return this.groundOp;
    }

    // 822 obf: bootstrap.yu._kxq
    method_4013(arg0: (string | null)[]): void {
        this.groundOp = arg0;
    }

    // 822 obf: bootstrap.yu._kxr
    method_3887(): (string | null | undefined)[] | null {
        return this.iop;
    }

    // 822 obf: bootstrap.yu._kxs
    method_4014(arg0: (string | null | undefined)[]): void {
        this.iop = arg0;
    }

    // 822 obf: bootstrap.yu.getName
    getName(): string {
        return this.name;
    }

    // 822 obf: bootstrap.yu._bba
    isMembers(): boolean {
        return this.members;
    }

    // 822 obf: bootstrap.yu._kxt
    method_2423(arg0: number): number {
        if (this.groundCursors === null) {
            return -1;
        } else {
            return this.groundCursors[arg0];
        }
    }

    // 822 obf: bootstrap.yu._kxv
    method_3888(arg0: number): number {
        if (this.icursor === null) {
            return -1;
        } else {
            return this.icursor[arg0];
        }
    }

    // 822 obf: bootstrap.yu._kxw
    method_2426(): number[] | null {
        return this.quest;
    }

    // 822 obf: bootstrap.yu._kxy
    method_4015(arg0: number[] | null): void {
        this.quest = arg0;
    }

    // 822 obf: bootstrap.yu._kya
    method_3198(): number | boolean {
        return this.stackable;
    }

    // 822 obf: bootstrap.yu._kyc
    method_3886(): number {
        return this.field_4175;
    }

    // 822 obf: bootstrap.yu._kye
    method_3854(): number {
        return this.cost;
    }

    // 822 obf: bootstrap.yu._kyg
    method_1839(): number {
        return this.team;
    }

    // 822 obf: bootstrap.yu._kyh
    method_2946(arg0: number): void {
        this.team = arg0;
    }

    // 822 obf: bootstrap.yu._kyi
    getStockMarket(): boolean {
        return this.stockmarket;
    }

    // 822 obf: bootstrap.yu._kyj
    method_4016(arg0: boolean): void {
        this.stockmarket = arg0;
    }

    // 822 obf: bootstrap.yu._kyk
    method_4017(): number {
        return this.field_4177;
    }

    // 822 obf: bootstrap.yu._kym
    method_3705(): boolean {
        return this.field_4178;
    }

    // 822 obf: bootstrap.yu._kyn
    method_3706(): number {
        return this.field_4179;
    }

    // 822 obf: bootstrap.yu._kyp
    method_2460(): number {
        return this.field_4005;
    }

    // 822 obf: bootstrap.yu._kyr
    method_2014(): boolean {
        return this.field_2934;
    }

    // 822 obf: bootstrap.yu._kys
    method_3852(): boolean {
        return this.field_4176;
    }

    // 822 obf: bootstrap.yu._bgx
    method_3621(): Record<number, string | number> | null {
        return this.params;
    }

    // 822 obf: bootstrap.yu._kyt
    method_4018(arg0: Record<number, string | number> | null): void {
        this.params = arg0;
    }

    // 822 obf: bootstrap.yu._bfa
    method_1833(): number[] | null {
        return this.recol_d;
    }

    // 822 obf: bootstrap.yu._kfe
    method_1108(): number[] | null {
        return this.retex_s;
    }

    // 822 obf: bootstrap.yu._bfc
    method_1109(): number[] | null {
        return this.retex_d;
    }

    // 822 obf: bootstrap.yu._kds
    method_2410(): Float32Array | null {
        return this.resize;
    }

    // 822 obf: bootstrap.yu._kyu
    method_3195(): number {
        return this.desc;
    }

    // 822 obf: bootstrap.yu._kyv
    method_3196(): Float32Array {
        return this.an2d;
    }

    // 822 obf: bootstrap.yu._kyw
    method_3197(): Float32Array {
        return this.of2d;
    }

    // 822 obf: bootstrap.yu._kyx
    method_3883(): number {
        return this.wearpos;
    }

    // 822 obf: bootstrap.yu._kyz
    method_3884(): number {
        return this.wearpos2;
    }

    // 822 obf: bootstrap.yu._kzb
    method_3885(): number {
        return this.wearpos3;
    }

    // 822 obf: bootstrap.yu._bex
    method_1831(): ObjWearModels {
        return this.manwear ?? field_6808;
    }

    // 822 obf: bootstrap.yu._bey
    method_1832(): ObjWearModels {
        return this.womanwear ?? field_6808;
    }

    // 822 obf: bootstrap.yu._kzd
    method_3188(): number {
        return this.field_4180;
    }

    // 822 obf: bootstrap.yu._kze
    method_3187(): number {
        return this.field_4181;
    }

    // 822 obf: bootstrap.yu._kzg
    method_3192(): number {
        return this.field_4182;
    }

    // 822 obf: bootstrap.yu._kzi
    method_3191(): number {
        return this.field_4183;
    }

    // 822 obf: bootstrap.yu._kzk
    method_3194(): number {
        return this.field_4184;
    }

    // 822 obf: bootstrap.yu._kzl
    method_3193(): number {
        return this.field_4185;
    }

    // 822 obf: bootstrap.yu._kzm
    method_3190(): number {
        return this.field_4186;
    }

    // 822 obf: bootstrap.yu._kzo
    method_3189(): number {
        return this.field_4187;
    }

    // 822 obf: bootstrap.yu._kzp
    method_3882(): number {
        return this.shardcount;
    }

    // 822 obf: bootstrap.yu.decode
    decode(arg0: Packet): void {
        let var1 = -1;
        while (true) {
            const var2 = arg0.g1();
            if (var2 === undefined) {
                throw new Error('1157 ' + var1);
                break;
            }
            if (var2 === 0) {
                break;
            }
            this.method_2447(arg0, var2, var1);
            var1 = var2;
        }
    }

    // 822 obf: bootstrap.yu._ye
    method_2447(arg0: Packet, arg1: number, arg2?: number): void {
        if (arg1 === 1) {
            this.model$1 = arg0.gSmart2or4null();
        } else if (arg1 === 2) {
            this.name = arg0.method_841();
        } else if (arg1 === 4) {
            this.desc = arg0.method_116();
        } else if (arg1 === 5) {
            this.an2d[0] = arg0.method_116();
        } else if (arg1 === 6) {
            this.an2d[1] = arg0.method_116();
        } else if (arg1 === 7) {
            this.of2d[0] = arg0.method_116();
            if (this.of2d[0] > 32767) {
                this.of2d[0] -= 65536;
            }
        } else if (arg1 === 8) {
            this.of2d[1] = arg0.method_116();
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
            this.field_4175 = arg0.method_116();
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
            this.groundOp[arg1 - 30] = arg0.method_841();
        } else if (arg1 >= 35 && arg1 < 40) {
            this.iop[arg1 - 35] = arg0.method_841();
        } else if (arg1 === 40) {
            const var1 = arg0.g1();
            this.recol_s = new Array<number>(var1);
            this.recol_d = new Array<number>(var1);
            for (let var2 = 0; var2 < var1; var2++) {
                this.recol_s[var2] = arg0.method_116();
                this.recol_d[var2] = arg0.method_116();
            }
        } else if (arg1 === 41) {
            const var3 = arg0.g1();
            this.retex_s = new Array<number>(var3);
            this.retex_d = new Array<number>(var3);
            for (let var4 = 0; var4 < var3; var4++) {
                this.retex_s[var4] = arg0.method_572();
                this.retex_d[var4] = arg0.method_572();
            }
        } else if (arg1 === 42) {
            const var5 = arg0.g1();
            this.recolourPalette = new Array<number>(var5);
            for (let var6 = 0; var6 < var5; var6++) {
                this.recolourPalette[var6] = arg0.method_131();
            }
        } else if (arg1 === 43) {
            this.field_4179 = arg0.g4s();
            this.field_4178 = true;
        } else if (arg1 === 44) {
            const var7 = arg0.method_116();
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
            const var12 = arg0.method_116();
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
            this.field_4005 = arg0.method_116();
        } else if (arg1 === 95) {
            this.an2d[2] = arg0.method_116();
        } else if (arg1 === 96) {
            this.field_4177 = arg0.g1();
        } else if (arg1 === 97) {
            this.field_4180 = arg0.method_116();
        } else if (arg1 === 98) {
            this.field_4181 = arg0.method_116();
        } else if (arg1 >= 100 && arg1 < 110) {
            if (this.count_obj === null) {
                this.count_obj = new Array<number>(10);
                this.count_co = new Array<number>(10);
            }
            this.count_obj[arg1 - 100] = arg0.method_116();
            this.count_co![arg1 - 100] = arg0.method_116();
        } else if (arg1 >= 110 && arg1 <= 112) {
            if (this.resize === null) {
                this.resize = new Float32Array([128, 128, 128]);
            }
            this.resize[arg1 - 110] = arg0.method_116();
        } else if (arg1 === 113) {
            this.field_2942 = arg0.method_131();
        } else if (arg1 === 114) {
            this.field_2943 = arg0.method_131() * 5;
        } else if (arg1 === 115) {
            this.team = arg0.g1();
        } else if (arg1 === 121) {
            this.field_4182 = arg0.method_116();
        } else if (arg1 === 122) {
            this.field_4183 = arg0.method_116();
        } else if (arg1 === 125) {
            if (this.manwear === undefined) {
                this.manwear = new ObjWearModels({});
            }
            this.manwear.getOffset()[0] = arg0.method_131() << MapConstants.field_1134;
            this.manwear.getOffset()[1] = arg0.method_131() << MapConstants.field_1134;
            this.manwear.getOffset()[2] = arg0.method_131() << MapConstants.field_1134;
        } else if (arg1 === 126) {
            if (this.womanwear === undefined) {
                this.womanwear = new ObjWearModels({});
            }
            this.womanwear.getOffset()[0] = arg0.method_131() << MapConstants.field_1134;
            this.womanwear.getOffset()[1] = arg0.method_131() << MapConstants.field_1134;
            this.womanwear.getOffset()[2] = arg0.method_131() << MapConstants.field_1134;
        } else if (arg1 === 132) {
            const var17 = arg0.g1();
            this.quest = new Array<number>(var17);
            for (let var18 = 0; var18 < var17; var18++) {
                this.quest[var18] = arg0.method_116();
            }
        } else if (arg1 === 134) {
            this.field_2946 = arg0.g1();
        } else if (arg1 === 139) {
            this.field_4184 = arg0.method_116();
        } else if (arg1 === 140) {
            this.field_4185 = arg0.method_116();
        } else if (arg1 >= 142 && arg1 < 147) {
            if (this.groundCursors === null) {
                this.groundCursors = new Array<number>(field_6806);
                for (let var19 = 0; var19 < field_6806; var19++) {
                    this.groundCursors[var19] = -1;
                }
            }
            this.groundCursors[arg1 - 142] = arg0.method_116();
        } else if (arg1 >= 150 && arg1 < 155) {
            if (this.icursor === null) {
                this.icursor = new Array<number>(field_6807);
                for (let var20 = 0; var20 < field_6807; var20++) {
                    this.icursor[var20] = -1;
                }
            }
            this.icursor[arg1 - 150] = arg0.method_116();
        } else if (arg1 === 156) {
            this.field_2934 = false;
        } else if (arg1 === 157) {
            this.field_4176 = true;
        } else if (arg1 === 161) {
            this.field_4186 = arg0.method_116();
        } else if (arg1 === 162) {
            this.field_4187 = arg0.method_116();
        } else if (arg1 === 163) {
            this.shardcount = arg0.method_116();
        } else if (arg1 === 164) {
            this.shardname = arg0.method_841();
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
                    this.params[var24] = arg0.method_841();
                } else {
                    this.params[var24] = arg0.g4s();
                }
            }
        }
    }

    // 822 obf: bootstrap.yu._bif
    postDecode(): void {}

    // 822 obf: bootstrap.yu.getParam
    getParam(arg0: number, arg1: string | number): string | number {
        return this.params?.[arg0] ?? arg1;
    }

    // 822 obf: bootstrap.yu._haw
    method_2453(arg0: number, arg1: string | number): string | number {
        return this.params?.[arg0] ?? arg1;
    }

    // 822 obf: bootstrap.yu._kzt
    method_4019(arg0: unknown, arg1?: ObjTypeCustomisation): ObjWearModels | null | undefined {
        let var1: ObjWearModels | null | undefined = null;
        if (arg0) {
            if (arg1 !== undefined && arg1.method_1832() !== null) {
                var1 = arg1.method_1832();
            } else {
                var1 = this.method_1832();
            }
        } else if (arg1 !== undefined && arg1.method_1831() !== null) {
            var1 = arg1.method_1831();
        } else {
            var1 = this.method_1831();
        }

        return var1;
    }

    // 822 obf: bootstrap.yu._kzv
    method_2919(arg0: number): ObjType | null {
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

    // 822 obf: bootstrap.yu._kfg
    method_1110(arg0: unknown, arg1: ObjTypeCustomisation): boolean {
        const var1 = this.method_4019(arg0, arg1);
        if (var1 === null || var1!.getWear1() === -1) {
            return true;
        }
        let var2 = true;
        const var3 = this.myList.method_1107();
        if (!var3.method_145(Js5Archive.field_568, var1!.getWear1())) {
            var2 = false;
        }
        if (var1!.getWear2() !== -1 && !var3.method_145(Js5Archive.field_568, var1!.getWear2())) {
            var2 = false;
        }
        if (var1!.getWear3() !== -1 && !var3.method_145(Js5Archive.field_568, var1!.getWear3())) {
            var2 = false;
        }
        return var2;
    }

    // 822 obf: bootstrap.yu._kzw
    method_2905(arg0: number): Model | null {
        const var1 = this.myList.method_1107().getFile(Js5Archive.field_568, arg0, 0, Js5FetchPriority.field_191, Priority.HIGH);
        if (var1 === null || var1 === undefined) {
            return null;
        }
        const var2 = new Model(var1);
        if (var2.method_1093() < 13) {
            var2.method_1100(2);
        }
        return var2;
    }

    // 822 obf: bootstrap.yu._kzx
    method_4020(arg0: Model | null, arg1?: ObjTypeCustomisation): void {
        if (this.recol_s !== null) {
            if (arg1 !== undefined && arg1.method_1833() !== null) {
                (arg0!.method_1102 as (arg0: number[], arg1: unknown) => void)(this.recol_s, arg1.method_1833());
            } else if (this.recol_d !== null) {
                arg0!.method_1102(this.recol_s, this.recol_d);
            }
        }
        if (this.retex_s !== null) {
            if (arg1 !== undefined && arg1.method_1109() !== null) {
                (arg0!.method_1104 as (arg0: number[], arg1: unknown) => void)(this.retex_s, arg1.method_1109());
            } else if (this.retex_d !== null) {
                arg0!.method_1104(this.retex_s, this.retex_d);
            }
        }
    }

    // 822 obf: bootstrap.yu._kfh
    method_1111(arg0: unknown, arg1: ObjTypeCustomisation): Model | null {
        const var1 = this.method_4019(arg0, arg1);
        if (var1 === null || var1!.getWear1() === -1) {
            return null;
        }
        let var2: Model | null = null;
        const var3 = this.method_2905(var1!.getWear1());
        if (var3 === null) {
            return null;
        }
        if (var1!.getWear2() !== -1) {
            const var4 = this.method_2905(var1!.getWear2());
            if (var4 === null) {
                return null;
            }
            if (var1!.getWear3() !== -1) {
                const var5 = this.method_2905(var1!.getWear3());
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
        this.method_4020(var2, arg1);
        return var2;
    }

    // 822 obf: bootstrap.yu._kfj
    method_1112(arg0: unknown, arg1: ObjTypeCustomisation): boolean {
        const var1 = this.method_4019(arg0, arg1);
        if (var1 === null || var1!.getHead1() === -1) {
            return true;
        }
        let var2 = true;
        const var3 = this.myList.method_1107();
        if (!var3.method_145(Js5Archive.field_568, var1!.getHead1())) {
            var2 = false;
        }
        if (var1!.getHead2() !== -1 && !var3.method_145(Js5Archive.field_568, var1!.getHead2())) {
            var2 = false;
        }
        return var2;
    }

    // 822 obf: bootstrap.yu._kfk
    method_1113(arg0: unknown, arg1: ObjTypeCustomisation): Model | null {
        const var1 = this.method_4019(arg0, arg1);
        if (var1 === null || var1!.getHead1() === -1) {
            return null;
        }
        let var2: Model | null = null;
        const var3 = this.myList.method_1107();
        const var4 = this.method_2905(var1!.getHead1());
        if (var1!.getHead2() !== -1) {
            const var5 = this.method_2905(var1!.getHead2());
            var2 = new Model(undefined, [var4, var5]);
        } else {
            var2 = var4;
        }
        this.method_4020(var2, arg1);
        return var2;
    }

    // 822 obf: bootstrap.yu._kzy
    method_4021(arg0?: PlayerModel): boolean | undefined {
        if (arg0 !== undefined) {
            if (arg0.method_1586(this.model$1) !== null) {
                return true;
            }
        } else if (this.myList.method_3894().find(this.model$1) !== null) {
            return true;
        }

        if (this.myList.method_3895().find(this.model$1) !== null) {
            return true;
        }
        const var1 = this.myList.method_1107();
        return var1.method_145(Js5Archive.field_568, this.model$1);
    }

    // 822 obf: bootstrap.yu._ccr
    method_916(arg0?: PlayerModel): Model | null {
        let var1 = this.myList.method_3895().find(this.myID);
        if (var1 === null) {
            var1 = this.method_2905(this.model$1);
            if (var1 === null) {
                return null;
            }
            if (this.resize !== null) {
                var1.scale(this.resize[0] / 128, this.resize[1] / 128, this.resize[2] / 128);
            }
            if (this.recol_s !== null) {
                if (this.recolourPalette !== null) {
                    throw new Error('1158 ' + this.myID);
                } else if (this.recol_d !== null) {
                    var1.method_1102(this.recol_s, this.recol_d);
                }
            }
            if (this.retex_s !== null && this.retex_d !== null) {
                var1.method_1104(this.retex_s, this.retex_d);
            }
            this.myList.method_3895().put(var1, 1, this.myID);
        }
        if (arg0 !== undefined) {
            const var2 = var1.clone();
            arg0.method_1581(var2);
            return var2;
        }
        return var1;
    }

    // 822 obf: bootstrap.yu._laa
    method_2452(arg0: typeof RT7Core | undefined, arg1?: PlayerModel): ModelRT7 | null {
        let var1: ModelRT7 | null;

        if (arg1 !== undefined) {
            var1 = arg1.method_1586(this.myID);
            if (var1 !== null) {
                return var1;
            }
        } else {
            var1 = this.myList.method_3894().find(this.myID);
            if (var1 !== null) {
                return var1;
            }
        }
        const var2 = this.method_916(arg1);
        if (var2 === null) {
            return null;
        }
        var1 = new ModelRT7(var2, undefined, arg0);
        if (arg1 !== undefined) {
            arg1.method_1587(this.myID, var1);
        } else {
            this.myList.method_3894().put(var1, 1, this.myID);
        }
        return var1;
    }

    // 822 obf: bootstrap.yu._lac
    method_4022(arg0: number, arg1?: PlayerModel): boolean | null | undefined {
        const var1 = this.method_2919(arg0);
        if (var1 === null) {
            return null;
        }
        return var1.method_4021(arg1);
    }

    // 822 obf: bootstrap.yu._lae
    method_3851(arg0: typeof RT7Core | undefined, arg1: number, arg2?: PlayerModel): ModelRT7 | null {
        const var1 = this.method_2919(arg1);
        if (var1 === null) {
            return null;
        }
        return var1.method_2452(arg0, arg2);
    }

    // 822 obf: bootstrap.yu._lag
    method_2918(arg0: number, arg1?: PlayerModel): Model | null {
        const var1 = this.method_2919(arg0);
        if (var1 === null) {
            return null;
        }
        return var1.method_916(arg1);
    }

    // 822 obf: bootstrap.yu._lai
    method_4023(arg0: number, arg1: ObjType, arg2: ObjType, arg3?: string): undefined {
        this.model$1 = arg1.model$1;
        this.desc = arg1.desc;
        this.an2d = arg1.an2d;
        this.of2d = arg1.of2d;
        this.name = arg2.name;
        this.members = arg2.members;
        const var1 = arg3 === undefined;
        const var2 = arg0 === DerivedObjType.field_2872 ? arg1 : arg2;
        this.recol_s = var2.recol_s;
        this.recol_d = var2.recol_d;
        this.recolourPalette = var2.recolourPalette;
        this.retex_s = var2.retex_s;
        this.retex_d = var2.retex_d;
        if (arg0 === DerivedObjType.field_2872) {
            this.cost = arg2.cost;
            this.stackable = true;
            return;
        } else if (arg0 === DerivedObjType.field_2875) {
            this.name = this.shardname;
            this.cost = Math.floor(arg2.cost / arg2.shardcount);
            this.stackable = true;
            this.stockmarket = arg2.stockmarket;
            this.field_4005 = arg1.field_4005;
            this.groundCursors = arg1.groundCursors;
            this.icursor = arg1.icursor;
            this.iop = arg2.iop.slice(0);
            this.iop[0] = LocalisedText.field_2369[this.field_4174];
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
        this.field_4005 = arg2.field_4005;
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
