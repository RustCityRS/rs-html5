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

// Candidate method: _lfu = getWear
// Candidate method: _lfv = getCountObj
// Candidate method: _zb = decodeNext

// 831 obf: bootstrap.bdt.a
const field_6268 = 6;
// 831 obf: bootstrap.bdt.b
const field_6269 = 5;
// 831 obf: bootstrap.bdt.d
const field_6270 = new ObjWearModels({});

// 831 obf: bootstrap.bdt
export class ObjType {
    // 831 obf: bootstrap.bdt._hf
    readonly myList: ObjTypeList;
    // 831 obf: bootstrap.bdt._he
    readonly myID: number;
    // 831 obf: bootstrap.bdt._lbg
    groundOp: (string | null)[];
    // 831 obf: bootstrap.bdt._lbh
    iop: (string | null | undefined)[];
    // 831 obf: bootstrap.bdt._lbi
    private readonly field_3668: number;
    // 831 obf: bootstrap.bdt.name
    name: string;
    // 831 obf: bootstrap.bdt._bfy
    members: boolean;
    // 831 obf: bootstrap.bdt._lbj
    groundCursors: number[] | null;
    // 831 obf: bootstrap.bdt._lbl
    icursor: number[] | null;
    // 831 obf: bootstrap.bdt._rh
    quest: number[] | null;
    // 831 obf: bootstrap.bdt._lbm
    stackable: number | boolean;
    // 831 obf: bootstrap.bdt._lbn
    private field_3669: number;
    // 831 obf: bootstrap.bdt._lbp
    field_3076: boolean;
    // 831 obf: bootstrap.bdt._lbq
    private field_3670: boolean;
    // 831 obf: bootstrap.bdt._lbs
    cost: number;
    // 831 obf: bootstrap.bdt._lbu
    private count_obj: number[] | null;
    // 831 obf: bootstrap.bdt._lbv
    private count_co: number[] | null;
    // 831 obf: bootstrap.bdt._dyq
    team: number;
    // 831 obf: bootstrap.bdt._lbx
    stockmarket: boolean;
    // 831 obf: bootstrap.bdt._lby
    private field_3671: number;
    // 831 obf: bootstrap.bdt._lbz
    private field_3672: boolean;
    // 831 obf: bootstrap.bdt._lft
    field_3673!: number;
    // 831 obf: bootstrap.bdt._lca
    field_2873: number;
    // 831 obf: bootstrap.bdt.params
    params: Record<number, string | number> | null;
    // 831 obf: bootstrap.bdt._cif
    model$1: number;
    // 831 obf: bootstrap.bdt._jdv
    recol_s: number[] | null;
    // 831 obf: bootstrap.bdt._ghu
    recol_d: number[] | null;
    // 831 obf: bootstrap.bdt._lcc
    recolourPalette: number[] | null;
    // 831 obf: bootstrap.bdt._lce
    recolindex: number[] | null;
    // 831 obf: bootstrap.bdt._lcg
    retex_s: number[] | null;
    // 831 obf: bootstrap.bdt._lch
    retex_d: number[] | null;
    // 831 obf: bootstrap.bdt._lcj
    retexindex: number[] | null;
    // 831 obf: bootstrap.bdt._lck
    field_3088: number;
    // 831 obf: bootstrap.bdt._lcm
    field_3084: number;
    // 831 obf: bootstrap.bdt._lcn
    field_3085: number;
    // 831 obf: bootstrap.bdt.resize
    resize: Float32Array | null;
    // 831 obf: bootstrap.bdt._lcp
    desc: number;
    // 831 obf: bootstrap.bdt._lcq
    an2d: Float32Array;
    // 831 obf: bootstrap.bdt._lcr
    of2d: Float32Array;
    // 831 obf: bootstrap.bdt._lct
    wearpos: number;
    // 831 obf: bootstrap.bdt._lcv
    wearpos2: number;
    // 831 obf: bootstrap.bdt._lcw
    wearpos3: number;
    // 831 obf: bootstrap.bdt._lcx
    manwear: ObjWearModels | undefined;
    // 831 obf: bootstrap.bdt._lcy
    womanwear: ObjWearModels | undefined;
    // 831 obf: bootstrap.bdt._lda
    private field_3674: number;
    // 831 obf: bootstrap.bdt._ldc
    private field_3675: number;
    // 831 obf: bootstrap.bdt._ldd
    private field_3676: number;
    // 831 obf: bootstrap.bdt._lde
    private field_3677: number;
    // 831 obf: bootstrap.bdt._ldf
    private field_3678: number;
    // 831 obf: bootstrap.bdt._ldg
    private field_3679: number;
    // 831 obf: bootstrap.bdt._ldi
    private field_3680: number;
    // 831 obf: bootstrap.bdt._ldj
    private field_3681: number;
    // 831 obf: bootstrap.bdt._ldk
    shardcount: number;
    // 831 obf: bootstrap.bdt._ldl
    private shardname: string;

    // 831 obf: bootstrap.bdt.<init>
    constructor(arg0: number, arg1: ObjTypeList, arg2: (string | null)[], arg3: (string | null | undefined)[], arg4: number) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined) {
            throw new Error('419 ');
        }
        this.groundOp = arg2;
        this.iop = arg3;
        this.field_3668 = arg4;
        this.myID = arg0;
        this.myList = arg1;
        this.name = 'null';
        this.members = false;
        this.groundCursors = null;
        this.icursor = null;
        this.quest = null;
        this.stackable = 0;
        this.field_3669 = -1;
        this.field_3076 = true;
        this.field_3670 = false;
        this.cost = 1;
        this.count_obj = null;
        this.count_co = null;
        this.team = 0;
        this.stockmarket = false;
        this.field_3671 = 0;
        this.field_3672 = false;

        this.field_2873 = -1;
        this.params = null;
        this.model$1 = -1;
        this.recol_s = null;
        this.recol_d = null;
        this.recolourPalette = null;
        this.recolindex = null;
        this.retex_s = null;
        this.retex_d = null;
        this.retexindex = null;
        this.field_3088 = 0;
        this.field_3084 = 0;
        this.field_3085 = 0;
        this.resize = null;
        this.desc = 2e3;
        this.an2d = vec3.create();
        this.of2d = vec3.create();
        this.wearpos = -1;
        this.wearpos2 = -1;
        this.wearpos3 = -1;
        this.manwear = undefined;
        this.womanwear = undefined;
        this.field_3674 = -1;
        this.field_3675 = -1;
        this.field_3676 = -1;
        this.field_3677 = -1;
        this.field_3678 = -1;
        this.field_3679 = -1;
        this.field_3680 = -1;
        this.field_3681 = -1;
        this.shardcount = 0;
        this.shardname = 'null';
    }

    // 831 obf: bootstrap.bdt._bgb
    getID(): number {
        return this.myID;
    }

    // 831 obf: bootstrap.bdt._ldn
    method_3258(): (string | null)[] | null {
        return this.groundOp;
    }

    // 831 obf: bootstrap.bdt._ldo
    method_3259(arg0: (string | null)[]): void {
        this.groundOp = arg0;
    }

    // 831 obf: bootstrap.bdt._ldp
    method_3260(): (string | null | undefined)[] | null {
        return this.iop;
    }

    // 831 obf: bootstrap.bdt._ldr
    method_3261(arg0: (string | null | undefined)[]): void {
        this.iop = arg0;
    }

    // 831 obf: bootstrap.bdt.getName
    getName(): string {
        return this.name;
    }

    // 831 obf: bootstrap.bdt._bbn
    isMembers(): boolean {
        return this.members;
    }

    // 831 obf: bootstrap.bdt._lds
    method_2626(arg0: number): number {
        if (this.groundCursors === null) {
            return -1;
        } else {
            return this.groundCursors[arg0];
        }
    }

    // 831 obf: bootstrap.bdt._ldu
    method_3262(arg0: number): number {
        if (this.icursor === null) {
            return -1;
        } else {
            return this.icursor[arg0];
        }
    }

    // 831 obf: bootstrap.bdt._ldv
    method_2629(): number[] | null {
        return this.quest;
    }

    // 831 obf: bootstrap.bdt._ldw
    method_3263(arg0: number[] | null): void {
        this.quest = arg0;
    }

    // 831 obf: bootstrap.bdt._ldx
    method_2487(): number | boolean {
        return this.stackable;
    }

    // 831 obf: bootstrap.bdt._ldz
    method_3264(): number {
        return this.field_3669;
    }

    // 831 obf: bootstrap.bdt._leb
    method_2486(): number {
        return this.cost;
    }

    // 831 obf: bootstrap.bdt._led
    method_1854(): number {
        return this.team;
    }

    // 831 obf: bootstrap.bdt._lef
    method_3265(arg0: number): void {
        this.team = arg0;
    }

    // 831 obf: bootstrap.bdt._leg
    getStockMarket(): boolean {
        return this.stockmarket;
    }

    // 831 obf: bootstrap.bdt._leh
    method_3266(arg0: boolean): void {
        this.stockmarket = arg0;
    }

    // 831 obf: bootstrap.bdt._lei
    method_3267(): number {
        return this.field_3671;
    }

    // 831 obf: bootstrap.bdt._lej
    method_3268(): boolean {
        return this.field_3672;
    }

    // 831 obf: bootstrap.bdt._lel
    method_3269(): number {
        return this.field_3673;
    }

    // 831 obf: bootstrap.bdt._lep
    method_2405(): number {
        return this.field_2873;
    }

    // 831 obf: bootstrap.bdt._leq
    method_2484(): boolean {
        return this.field_3076;
    }

    // 831 obf: bootstrap.bdt._ler
    method_2482(): boolean {
        return this.field_3670;
    }

    // 831 obf: bootstrap.bdt._bhq
    method_2407(): Record<number, string | number> | null {
        return this.params;
    }

    // 831 obf: bootstrap.bdt._lev
    method_3270(arg0: Record<number, string | number> | null): void {
        this.params = arg0;
    }

    // 831 obf: bootstrap.bdt._bfs
    method_339(): number[] | null {
        return this.recol_d;
    }

    // 831 obf: bootstrap.bdt._klf
    method_1584(): number[] | null {
        return this.retex_s;
    }

    // 831 obf: bootstrap.bdt._bft
    method_340(): number[] | null {
        return this.retex_d;
    }

    // 831 obf: bootstrap.bdt._kju
    method_2423(): Float32Array | null {
        return this.resize;
    }

    // 831 obf: bootstrap.bdt._lex
    method_2564(): number {
        return this.desc;
    }

    // 831 obf: bootstrap.bdt._lez
    method_2565(): Float32Array {
        return this.an2d;
    }

    // 831 obf: bootstrap.bdt._lfb
    method_2566(): Float32Array {
        return this.of2d;
    }

    // 831 obf: bootstrap.bdt._lfd
    method_3271(): number {
        return this.wearpos;
    }

    // 831 obf: bootstrap.bdt._lff
    method_3272(): number {
        return this.wearpos2;
    }

    // 831 obf: bootstrap.bdt._lfh
    method_3273(): number {
        return this.wearpos3;
    }

    // 831 obf: bootstrap.bdt._bfo
    method_337(): ObjWearModels {
        return this.manwear ?? field_6270;
    }

    // 831 obf: bootstrap.bdt._bfq
    method_338(): ObjWearModels {
        return this.womanwear ?? field_6270;
    }

    // 831 obf: bootstrap.bdt._lfi
    method_2554(): number {
        return this.field_3674;
    }

    // 831 obf: bootstrap.bdt._lfj
    method_2553(): number {
        return this.field_3675;
    }

    // 831 obf: bootstrap.bdt._lfk
    method_2558(): number {
        return this.field_3676;
    }

    // 831 obf: bootstrap.bdt._lfl
    method_2557(): number {
        return this.field_3677;
    }

    // 831 obf: bootstrap.bdt._lfm
    method_2560(): number {
        return this.field_3678;
    }

    // 831 obf: bootstrap.bdt._lfo
    method_2559(): number {
        return this.field_3679;
    }

    // 831 obf: bootstrap.bdt._lfp
    method_2556(): number {
        return this.field_3680;
    }

    // 831 obf: bootstrap.bdt._lfr
    method_2555(): number {
        return this.field_3681;
    }

    // 831 obf: bootstrap.bdt._lfs
    method_3274(): number {
        return this.shardcount;
    }

    // 831 obf: bootstrap.bdt.decode
    decode(arg0: Packet): void {
        let var1 = -1;
        while (true) {
            const var2 = arg0.g1();
            if (var2 === undefined) {
                throw new Error('420 ' + var1);
                break;
            }
            if (var2 === 0) {
                break;
            }
            this.method_1983(arg0, var2, var1);
            var1 = var2;
        }
    }

    // 831 obf: bootstrap.bdt._zb
    method_1983(arg0: Packet, arg1: number, arg2?: number): void {
        if (arg1 === 1) {
            this.model$1 = arg0.gSmart2or4null();
        } else if (arg1 === 2) {
            this.name = arg0.method_241();
        } else if (arg1 === 4) {
            this.desc = arg0.method_226();
        } else if (arg1 === 5) {
            this.an2d[0] = arg0.method_226();
        } else if (arg1 === 6) {
            this.an2d[1] = arg0.method_226();
        } else if (arg1 === 7) {
            this.of2d[0] = arg0.method_226();
            if (this.of2d[0] > 32767) {
                this.of2d[0] -= 65536;
            }
        } else if (arg1 === 8) {
            this.of2d[1] = arg0.method_226();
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
            this.field_3669 = arg0.method_226();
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
            this.groundOp[arg1 - 30] = arg0.method_241();
        } else if (arg1 >= 35 && arg1 < 40) {
            this.iop[arg1 - 35] = arg0.method_241();
        } else if (arg1 === 40) {
            const var1 = arg0.g1();
            this.recol_s = new Array<number>(var1);
            this.recol_d = new Array<number>(var1);
            for (let var2 = 0; var2 < var1; var2++) {
                this.recol_s[var2] = arg0.method_226();
                this.recol_d[var2] = arg0.method_226();
            }
        } else if (arg1 === 41) {
            const var3 = arg0.g1();
            this.retex_s = new Array<number>(var3);
            this.retex_d = new Array<number>(var3);
            for (let var4 = 0; var4 < var3; var4++) {
                this.retex_s[var4] = arg0.method_227();
                this.retex_d[var4] = arg0.method_227();
            }
        } else if (arg1 === 42) {
            const var5 = arg0.g1();
            this.recolourPalette = new Array<number>(var5);
            for (let var6 = 0; var6 < var5; var6++) {
                this.recolourPalette[var6] = arg0.method_225();
            }
        } else if (arg1 === 43) {
            this.field_3673 = arg0.g4s();
            this.field_3672 = true;
        } else if (arg1 === 44) {
            const var7 = arg0.method_226();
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
            const var12 = arg0.method_226();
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
            this.field_2873 = arg0.method_226();
        } else if (arg1 === 95) {
            this.an2d[2] = arg0.method_226();
        } else if (arg1 === 96) {
            this.field_3671 = arg0.g1();
        } else if (arg1 === 97) {
            this.field_3674 = arg0.method_226();
        } else if (arg1 === 98) {
            this.field_3675 = arg0.method_226();
        } else if (arg1 >= 100 && arg1 < 110) {
            if (this.count_obj === null) {
                this.count_obj = new Array<number>(10);
                this.count_co = new Array<number>(10);
            }
            this.count_obj[arg1 - 100] = arg0.method_226();
            this.count_co![arg1 - 100] = arg0.method_226();
        } else if (arg1 >= 110 && arg1 <= 112) {
            if (this.resize === null) {
                this.resize = new Float32Array([128, 128, 128]);
            }
            this.resize[arg1 - 110] = arg0.method_226();
        } else if (arg1 === 113) {
            this.field_3084 = arg0.method_225();
        } else if (arg1 === 114) {
            this.field_3085 = arg0.method_225() * 5;
        } else if (arg1 === 115) {
            this.team = arg0.g1();
        } else if (arg1 === 121) {
            this.field_3676 = arg0.method_226();
        } else if (arg1 === 122) {
            this.field_3677 = arg0.method_226();
        } else if (arg1 === 125) {
            if (this.manwear === undefined) {
                this.manwear = new ObjWearModels({});
            }
            this.manwear.getOffset()[0] = arg0.method_225() << MapConstants.field_913;
            this.manwear.getOffset()[1] = arg0.method_225() << MapConstants.field_913;
            this.manwear.getOffset()[2] = arg0.method_225() << MapConstants.field_913;
        } else if (arg1 === 126) {
            if (this.womanwear === undefined) {
                this.womanwear = new ObjWearModels({});
            }
            this.womanwear.getOffset()[0] = arg0.method_225() << MapConstants.field_913;
            this.womanwear.getOffset()[1] = arg0.method_225() << MapConstants.field_913;
            this.womanwear.getOffset()[2] = arg0.method_225() << MapConstants.field_913;
        } else if (arg1 === 132) {
            const var17 = arg0.g1();
            this.quest = new Array<number>(var17);
            for (let var18 = 0; var18 < var17; var18++) {
                this.quest[var18] = arg0.method_226();
            }
        } else if (arg1 === 134) {
            this.field_3088 = arg0.g1();
        } else if (arg1 === 139) {
            this.field_3678 = arg0.method_226();
        } else if (arg1 === 140) {
            this.field_3679 = arg0.method_226();
        } else if (arg1 >= 142 && arg1 < 147) {
            if (this.groundCursors === null) {
                this.groundCursors = new Array<number>(field_6268);
                for (let var19 = 0; var19 < field_6268; var19++) {
                    this.groundCursors[var19] = -1;
                }
            }
            this.groundCursors[arg1 - 142] = arg0.method_226();
        } else if (arg1 >= 150 && arg1 < 155) {
            if (this.icursor === null) {
                this.icursor = new Array<number>(field_6269);
                for (let var20 = 0; var20 < field_6269; var20++) {
                    this.icursor[var20] = -1;
                }
            }
            this.icursor[arg1 - 150] = arg0.method_226();
        } else if (arg1 === 156) {
            this.field_3076 = false;
        } else if (arg1 === 157) {
            this.field_3670 = true;
        } else if (arg1 === 161) {
            this.field_3680 = arg0.method_226();
        } else if (arg1 === 162) {
            this.field_3681 = arg0.method_226();
        } else if (arg1 === 163) {
            this.shardcount = arg0.method_226();
        } else if (arg1 === 164) {
            this.shardname = arg0.method_241();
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
                    this.params[var24] = arg0.method_241();
                } else {
                    this.params[var24] = arg0.g4s();
                }
            }
        }
    }

    // 831 obf: bootstrap.bdt._bjc
    postDecode(): void {}

    // 831 obf: bootstrap.bdt.getParam
    getParam(arg0: number, arg1: string | number): string | number {
        return this.params?.[arg0] ?? arg1;
    }

    // 831 obf: bootstrap.bdt._hcz
    method_2159(arg0: number, arg1: string | number): string | number {
        return this.params?.[arg0] ?? arg1;
    }

    // 831 obf: bootstrap.bdt._lfu
    method_3275(arg0: unknown, arg1?: ObjTypeCustomisation): ObjWearModels | null | undefined {
        let var1: ObjWearModels | null | undefined = null;
        if (arg0) {
            if (arg1 !== undefined && arg1.method_338() !== null) {
                var1 = arg1.method_338();
            } else {
                var1 = this.method_338();
            }
        } else if (arg1 !== undefined && arg1.method_337() !== null) {
            var1 = arg1.method_337();
        } else {
            var1 = this.method_337();
        }

        return var1;
    }

    // 831 obf: bootstrap.bdt._lfv
    method_2551(arg0: number): ObjType | null {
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

    // 831 obf: bootstrap.bdt._klh
    method_1585(arg0: unknown, arg1: ObjTypeCustomisation): boolean {
        const var1 = this.method_3275(arg0, arg1);
        if (var1 === null || var1!.getWear1() === -1) {
            return true;
        }
        let var2 = true;
        const var3 = this.myList.method_1583();
        if (!var3.method_668(Js5Archive.field_1063, var1!.getWear1())) {
            var2 = false;
        }
        if (var1!.getWear2() !== -1 && !var3.method_668(Js5Archive.field_1063, var1!.getWear2())) {
            var2 = false;
        }
        if (var1!.getWear3() !== -1 && !var3.method_668(Js5Archive.field_1063, var1!.getWear3())) {
            var2 = false;
        }
        return var2;
    }

    // 831 obf: bootstrap.bdt._lfw
    method_2917(arg0: number): Model | null {
        const var1 = this.myList.method_1583().getFile(Js5Archive.field_1063, arg0, 0, Js5FetchPriority.field_1050, Priority.HIGH);
        if (var1 === null || var1 === undefined) {
            return null;
        }
        const var2 = new Model(var1);
        if (var2.method_1573() < 13) {
            var2.method_1576(2);
        }
        return var2;
    }

    // 831 obf: bootstrap.bdt._lfy
    method_3276(arg0: Model | null, arg1?: ObjTypeCustomisation): void {
        if (this.recol_s !== null) {
            if (arg1 !== undefined && arg1.method_339() !== null) {
                (arg0!.method_1578 as (arg0: number[], arg1: unknown) => void)(this.recol_s, arg1.method_339());
            } else if (this.recol_d !== null) {
                arg0!.method_1578(this.recol_s, this.recol_d);
            }
        }
        if (this.retex_s !== null) {
            if (arg1 !== undefined && arg1.method_340() !== null) {
                (arg0!.method_1580 as (arg0: number[], arg1: unknown) => void)(this.retex_s, arg1.method_340());
            } else if (this.retex_d !== null) {
                arg0!.method_1580(this.retex_s, this.retex_d);
            }
        }
    }

    // 831 obf: bootstrap.bdt._klj
    method_1586(arg0: unknown, arg1: ObjTypeCustomisation): Model | null {
        const var1 = this.method_3275(arg0, arg1);
        if (var1 === null || var1!.getWear1() === -1) {
            return null;
        }
        let var2: Model | null = null;
        const var3 = this.method_2917(var1!.getWear1());
        if (var3 === null) {
            return null;
        }
        if (var1!.getWear2() !== -1) {
            const var4 = this.method_2917(var1!.getWear2());
            if (var4 === null) {
                return null;
            }
            if (var1!.getWear3() !== -1) {
                const var5 = this.method_2917(var1!.getWear3());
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
        this.method_3276(var2, arg1);
        return var2;
    }

    // 831 obf: bootstrap.bdt._kll
    method_1587(arg0: unknown, arg1: ObjTypeCustomisation): boolean {
        const var1 = this.method_3275(arg0, arg1);
        if (var1 === null || var1!.getHead1() === -1) {
            return true;
        }
        let var2 = true;
        const var3 = this.myList.method_1583();
        if (!var3.method_668(Js5Archive.field_1063, var1!.getHead1())) {
            var2 = false;
        }
        if (var1!.getHead2() !== -1 && !var3.method_668(Js5Archive.field_1063, var1!.getHead2())) {
            var2 = false;
        }
        return var2;
    }

    // 831 obf: bootstrap.bdt._kln
    method_1588(arg0: unknown, arg1: ObjTypeCustomisation): Model | null {
        const var1 = this.method_3275(arg0, arg1);
        if (var1 === null || var1!.getHead1() === -1) {
            return null;
        }
        let var2: Model | null = null;
        const var3 = this.myList.method_1583();
        const var4 = this.method_2917(var1!.getHead1());
        if (var1!.getHead2() !== -1) {
            const var5 = this.method_2917(var1!.getHead2());
            var2 = new Model(undefined, [var4, var5]);
        } else {
            var2 = var4;
        }
        this.method_3276(var2, arg1);
        return var2;
    }

    // 831 obf: bootstrap.bdt._lfz
    method_3277(arg0?: PlayerModel): boolean | undefined {
        if (arg0 !== undefined) {
            if (arg0.method_1845(this.model$1) !== null) {
                return true;
            }
        } else if (this.myList.method_3278().find(this.model$1) !== null) {
            return true;
        }

        if (this.myList.method_3279().find(this.model$1) !== null) {
            return true;
        }
        const var1 = this.myList.method_1583();
        return var1.method_668(Js5Archive.field_1063, this.model$1);
    }

    // 831 obf: bootstrap.bdt._cdx
    method_1056(arg0?: PlayerModel): Model | null {
        let var1 = this.myList.method_3279().find(this.myID);
        if (var1 === null) {
            var1 = this.method_2917(this.model$1);
            if (var1 === null) {
                return null;
            }
            if (this.resize !== null) {
                var1.scale(this.resize[0] / 128, this.resize[1] / 128, this.resize[2] / 128);
            }
            if (this.recol_s !== null) {
                if (this.recolourPalette !== null) {
                    throw new Error('421 ' + this.myID);
                } else if (this.recol_d !== null) {
                    var1.method_1578(this.recol_s, this.recol_d);
                }
            }
            if (this.retex_s !== null && this.retex_d !== null) {
                var1.method_1580(this.retex_s, this.retex_d);
            }
            this.myList.method_3279().put(var1, 1, this.myID);
        }
        if (arg0 !== undefined) {
            const var2 = var1.clone();
            arg0.method_1842(var2);
            return var2;
        }
        return var1;
    }

    // 831 obf: bootstrap.bdt._lga
    method_2552(arg0: typeof RT7Core | undefined, arg1?: PlayerModel): ModelRT7 | null {
        let var1: ModelRT7 | null;

        if (arg1 !== undefined) {
            var1 = arg1.method_1845(this.myID);
            if (var1 !== null) {
                return var1;
            }
        } else {
            var1 = this.myList.method_3278().find(this.myID);
            if (var1 !== null) {
                return var1;
            }
        }
        const var2 = this.method_1056(arg1);
        if (var2 === null) {
            return null;
        }
        var1 = new ModelRT7(var2, undefined, arg0);
        if (arg1 !== undefined) {
            arg1.method_1846(this.myID, var1);
        } else {
            this.myList.method_3278().put(var1, 1, this.myID);
        }
        return var1;
    }

    // 831 obf: bootstrap.bdt._lgb
    method_3280(arg0: number, arg1?: PlayerModel): boolean | null | undefined {
        const var1 = this.method_2551(arg0);
        if (var1 === null) {
            return null;
        }
        return var1.method_3277(arg1);
    }

    // 831 obf: bootstrap.bdt._lgc
    method_2481(arg0: typeof RT7Core | undefined, arg1: number, arg2?: PlayerModel): ModelRT7 | null {
        const var1 = this.method_2551(arg1);
        if (var1 === null) {
            return null;
        }
        return var1.method_2552(arg0, arg2);
    }

    // 831 obf: bootstrap.bdt._lgd
    method_2930(arg0: number, arg1?: PlayerModel): Model | null {
        const var1 = this.method_2551(arg0);
        if (var1 === null) {
            return null;
        }
        return var1.method_1056(arg1);
    }

    // 831 obf: bootstrap.bdt._lge
    method_3281(arg0: number, arg1: ObjType, arg2: ObjType, arg3?: string): undefined {
        this.model$1 = arg1.model$1;
        this.desc = arg1.desc;
        this.an2d = arg1.an2d;
        this.of2d = arg1.of2d;
        this.name = arg2.name;
        this.members = arg2.members;
        const var1 = arg3 === undefined;
        const var2 = arg0 === DerivedObjType.field_3664 ? arg1 : arg2;
        this.recol_s = var2.recol_s;
        this.recol_d = var2.recol_d;
        this.recolourPalette = var2.recolourPalette;
        this.retex_s = var2.retex_s;
        this.retex_d = var2.retex_d;
        if (arg0 === DerivedObjType.field_3664) {
            this.cost = arg2.cost;
            this.stackable = true;
            return;
        } else if (arg0 === DerivedObjType.field_3667) {
            this.name = this.shardname;
            this.cost = Math.floor(arg2.cost / arg2.shardcount);
            this.stackable = true;
            this.stockmarket = arg2.stockmarket;
            this.field_2873 = arg1.field_2873;
            this.groundCursors = arg1.groundCursors;
            this.icursor = arg1.icursor;
            this.iop = arg2.iop.slice(0);
            this.iop[0] = LocalisedText.field_2513[this.field_3668];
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
        this.field_2873 = arg2.field_2873;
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
