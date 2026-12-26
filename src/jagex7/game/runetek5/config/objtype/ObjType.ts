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

// Candidate method: _kvi = getWear
// Candidate method: _kvk = getCountObj

// 789 obf: bootstrap.bax.a
const field_6124 = 6;
// 789 obf: bootstrap.bax.b
const field_6125 = 5;
// 789 obf: bootstrap.bax.d
const field_6126 = new ObjWearModels({});

// 789 obf: bootstrap.bax
export class ObjType {
    // 789 obf: bootstrap.bax._he
    readonly field_1624: ObjTypeList;
    // 789 obf: bootstrap.bax._hc
    readonly myID: number;
    // 789 obf: bootstrap.bax._kqt
    groundOp: (string | null)[];
    // 789 obf: bootstrap.bax._kqu
    iop: (string | null | undefined)[];
    // 789 obf: bootstrap.bax._kqw
    private readonly field_3718: number;
    // 789 obf: bootstrap.bax.name
    name: string;
    // 789 obf: bootstrap.bax._bep
    members: boolean;
    // 789 obf: bootstrap.bax._kqy
    groundCursors: number[] | null;
    // 789 obf: bootstrap.bax._kra
    icursor: number[] | null;
    // 789 obf: bootstrap.bax._qo
    field_3119: number[] | null;
    // 789 obf: bootstrap.bax._krb
    stackable: number | boolean;
    // 789 obf: bootstrap.bax._krc
    private field_3719: number;
    // 789 obf: bootstrap.bax._kre
    field_3133: boolean;
    // 789 obf: bootstrap.bax._krf
    private field_3720: boolean;
    // 789 obf: bootstrap.bax._krh
    cost: number;
    // 789 obf: bootstrap.bax._kri
    private field_3721: number[] | null;
    // 789 obf: bootstrap.bax._krj
    private field_3722: number[] | null;
    // 789 obf: bootstrap.bax._krl
    team: number;
    // 789 obf: bootstrap.bax._krm
    stockmarket: boolean;
    // 789 obf: bootstrap.bax._krn
    private field_3723: number;
    // 789 obf: bootstrap.bax._krp
    private field_3724: boolean;
    // 789 obf: bootstrap.bax._kvh
    field_3725!: number;
    // 789 obf: bootstrap.bax._krq
    field_1936: number;
    // 789 obf: bootstrap.bax.params
    params: Record<number, string | number> | null;
    // 789 obf: bootstrap.bax._chq
    model$1: number;
    // 789 obf: bootstrap.bax._isw
    recol_s: number[] | null;
    // 789 obf: bootstrap.bax._gec
    recol_d: number[] | null;
    // 789 obf: bootstrap.bax._krs
    recolourPalette: number[] | null;
    // 789 obf: bootstrap.bax._krt
    field_3122: number[] | null;
    // 789 obf: bootstrap.bax._kru
    retex_s: number[] | null;
    // 789 obf: bootstrap.bax._krw
    retex_d: number[] | null;
    // 789 obf: bootstrap.bax._kry
    field_3123: number[] | null;
    // 789 obf: bootstrap.bax._krz
    field_3726: number;
    // 789 obf: bootstrap.bax._ksb
    field_3129: number;
    // 789 obf: bootstrap.bax._ksc
    field_3130: number;
    // 789 obf: bootstrap.bax.resize
    resize: Float32Array | null;
    // 789 obf: bootstrap.bax._kse
    desc: number;
    // 789 obf: bootstrap.bax._ksf
    an2d: Float32Array;
    // 789 obf: bootstrap.bax._ksh
    of2d: Float32Array;
    // 789 obf: bootstrap.bax._ksi
    wearpos: number;
    // 789 obf: bootstrap.bax._ksj
    wearpos2: number;
    // 789 obf: bootstrap.bax._ksl
    wearpos3: number;
    // 789 obf: bootstrap.bax._ksn
    manwear: ObjWearModels | undefined;
    // 789 obf: bootstrap.bax._ksp
    womanwear: ObjWearModels | undefined;
    // 789 obf: bootstrap.bax._ksr
    private field_3727: number;
    // 789 obf: bootstrap.bax._kss
    private field_3728: number;
    // 789 obf: bootstrap.bax._kst
    private field_3729: number;
    // 789 obf: bootstrap.bax._ksu
    private field_3730: number;
    // 789 obf: bootstrap.bax._ksw
    private field_3731: number;
    // 789 obf: bootstrap.bax._ksx
    private field_3732: number;
    // 789 obf: bootstrap.bax._ksy
    private field_3733: number;
    // 789 obf: bootstrap.bax._ksz
    private field_3734: number;
    // 789 obf: bootstrap.bax._ktb
    field_3735: number;
    // 789 obf: bootstrap.bax._ktd
    private field_3736: string;

    // 789 obf: bootstrap.bax.<init>
    constructor(arg0: number, arg1: ObjTypeList, arg2: (string | null)[], arg3: (string | null | undefined)[], arg4: number) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined) {
            throw new Error('848 ');
        }
        this.groundOp = arg2;
        this.iop = arg3;
        this.field_3718 = arg4;
        this.myID = arg0;
        this.field_1624 = arg1;
        this.name = 'null';
        this.members = false;
        this.groundCursors = null;
        this.icursor = null;
        this.field_3119 = null;
        this.stackable = 0;
        this.field_3719 = -1;
        this.field_3133 = true;
        this.field_3720 = false;
        this.cost = 1;
        this.field_3721 = null;
        this.field_3722 = null;
        this.team = 0;
        this.stockmarket = false;
        this.field_3723 = 0;
        this.field_3724 = false;

        this.field_1936 = -1;
        this.params = null;
        this.model$1 = -1;
        this.recol_s = null;
        this.recol_d = null;
        this.recolourPalette = null;
        this.field_3122 = null;
        this.retex_s = null;
        this.retex_d = null;
        this.field_3123 = null;
        this.field_3726 = 0;
        this.field_3129 = 0;
        this.field_3130 = 0;
        this.resize = null;
        this.desc = 2e3;
        this.an2d = vec3.create();
        this.of2d = vec3.create();
        this.wearpos = -1;
        this.wearpos2 = -1;
        this.wearpos3 = -1;
        this.manwear = undefined;
        this.womanwear = undefined;
        this.field_3727 = -1;
        this.field_3728 = -1;
        this.field_3729 = -1;
        this.field_3730 = -1;
        this.field_3731 = -1;
        this.field_3732 = -1;
        this.field_3733 = -1;
        this.field_3734 = -1;
        this.field_3735 = 0;
        this.field_3736 = 'null';
    }

    // 789 obf: bootstrap.bax._ber
    getID(): number {
        return this.myID;
    }

    // 789 obf: bootstrap.bax._kte
    method_2388(): (string | null)[] | null {
        return this.groundOp;
    }

    // 789 obf: bootstrap.bax._ktg
    method_3376(arg0: (string | null)[]): void {
        this.groundOp = arg0;
    }

    // 789 obf: bootstrap.bax._kti
    method_2389(): (string | null | undefined)[] | null {
        return this.iop;
    }

    // 789 obf: bootstrap.bax._ktk
    method_3377(arg0: (string | null | undefined)[]): void {
        this.iop = arg0;
    }

    // 789 obf: bootstrap.bax.getName
    getName(): string {
        return this.name;
    }

    // 789 obf: bootstrap.bax._baj
    isMembers(): boolean {
        return this.members;
    }

    // 789 obf: bootstrap.bax._ktl
    method_2699(arg0: number): number {
        if (this.groundCursors === null) {
            return -1;
        } else {
            return this.groundCursors[arg0];
        }
    }

    // 789 obf: bootstrap.bax._ktm
    method_2394(arg0: number): number {
        if (this.icursor === null) {
            return -1;
        } else {
            return this.icursor[arg0];
        }
    }

    // 789 obf: bootstrap.bax._kto
    method_2700(): number[] | null {
        return this.field_3119;
    }

    // 789 obf: bootstrap.bax._ktp
    method_3378(arg0: number[] | null): void {
        this.field_3119 = arg0;
    }

    // 789 obf: bootstrap.bax._ktq
    method_2376(): number | boolean {
        return this.stackable;
    }

    // 789 obf: bootstrap.bax._kts
    method_2385(): number {
        return this.field_3719;
    }

    // 789 obf: bootstrap.bax._ktt
    method_2375(): number {
        return this.cost;
    }

    // 789 obf: bootstrap.bax._ktu
    method_1810(): number {
        return this.team;
    }

    // 789 obf: bootstrap.bax._ktw
    method_3379(arg0: number): void {
        this.team = arg0;
    }

    // 789 obf: bootstrap.bax._kty
    getStockMarket(): boolean {
        return this.stockmarket;
    }

    // 789 obf: bootstrap.bax._kua
    method_3380(arg0: boolean): void {
        this.stockmarket = arg0;
    }

    // 789 obf: bootstrap.bax._kub
    method_3381(): number {
        return this.field_3723;
    }

    // 789 obf: bootstrap.bax._kuc
    method_2386(): boolean {
        return this.field_3724;
    }

    // 789 obf: bootstrap.bax._kud
    method_2387(): number {
        return this.field_3725;
    }

    // 789 obf: bootstrap.bax._kuf
    method_1882(): number {
        return this.field_1936;
    }

    // 789 obf: bootstrap.bax._kug
    method_2705(): boolean {
        return this.field_3133;
    }

    // 789 obf: bootstrap.bax._kuh
    method_3373(): boolean {
        return this.field_3720;
    }

    // 789 obf: bootstrap.bax._bgk
    method_1884(): Record<number, string | number> | null {
        return this.params;
    }

    // 789 obf: bootstrap.bax._kui
    method_3382(arg0: Record<number, string | number> | null): void {
        this.params = arg0;
    }

    // 789 obf: bootstrap.bax._beh
    method_1589(): number[] | null {
        return this.recol_d;
    }

    // 789 obf: bootstrap.bax._kap
    method_1592(): number[] | null {
        return this.retex_s;
    }

    // 789 obf: bootstrap.bax._bej
    method_1590(): number[] | null {
        return this.retex_d;
    }

    // 789 obf: bootstrap.bax._jzd
    method_1897(): Float32Array | null {
        return this.resize;
    }

    // 789 obf: bootstrap.bax._kuk
    method_3104(): number {
        return this.desc;
    }

    // 789 obf: bootstrap.bax._kum
    method_3105(): Float32Array {
        return this.an2d;
    }

    // 789 obf: bootstrap.bax._kuo
    method_3106(): Float32Array {
        return this.of2d;
    }

    // 789 obf: bootstrap.bax._kup
    method_2382(): number {
        return this.wearpos;
    }

    // 789 obf: bootstrap.bax._kur
    method_2383(): number {
        return this.wearpos2;
    }

    // 789 obf: bootstrap.bax._kut
    method_2384(): number {
        return this.wearpos3;
    }

    // 789 obf: bootstrap.bax._bee
    method_1587(): ObjWearModels {
        return this.manwear ?? field_6126;
    }

    // 789 obf: bootstrap.bax._beg
    method_1588(): ObjWearModels {
        return this.womanwear ?? field_6126;
    }

    // 789 obf: bootstrap.bax._kuv
    method_2378(): number {
        return this.field_3727;
    }

    // 789 obf: bootstrap.bax._kux
    method_2377(): number {
        return this.field_3728;
    }

    // 789 obf: bootstrap.bax._kuz
    method_3101(): number {
        return this.field_3729;
    }

    // 789 obf: bootstrap.bax._kva
    method_3100(): number {
        return this.field_3730;
    }

    // 789 obf: bootstrap.bax._kvb
    method_3103(): number {
        return this.field_3731;
    }

    // 789 obf: bootstrap.bax._kvc
    method_3102(): number {
        return this.field_3732;
    }

    // 789 obf: bootstrap.bax._kve
    method_2380(): number {
        return this.field_3733;
    }

    // 789 obf: bootstrap.bax._kvf
    method_2379(): number {
        return this.field_3734;
    }

    // 789 obf: bootstrap.bax._kvg
    method_2381(): number {
        return this.field_3735;
    }

    // 789 obf: bootstrap.bax.decode
    decode(arg0: Packet): void {
        let var1 = -1;
        while (true) {
            const var2 = arg0.g1();
            if (var2 === undefined) {
                throw new Error('849 ' + var1);
                break;
            }
            if (var2 === 0) {
                break;
            }
            this.method_1887(arg0, var2, var1);
            var1 = var2;
        }
    }

    // 789 obf: bootstrap.bax._xl
    method_1887(arg0: Packet, arg1: number, arg2?: number): void {
        if (arg1 === 1) {
            this.model$1 = arg0.gSmart2or4null();
        } else if (arg1 === 2) {
            this.name = arg0.method_305();
        } else if (arg1 === 4) {
            this.desc = arg0.method_46();
        } else if (arg1 === 5) {
            this.an2d[0] = arg0.method_46();
        } else if (arg1 === 6) {
            this.an2d[1] = arg0.method_46();
        } else if (arg1 === 7) {
            this.of2d[0] = arg0.method_46();
            if (this.of2d[0] > 32767) {
                this.of2d[0] -= 65536;
            }
        } else if (arg1 === 8) {
            this.of2d[1] = arg0.method_46();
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
            this.field_3719 = arg0.method_46();
        } else if (arg1 === 23) {
            if (this.manwear === undefined) {
                this.manwear = new ObjWearModels({});
            }
            this.manwear.method_1582(arg0.gSmart2or4null());
        } else if (arg1 === 24) {
            if (this.manwear === undefined) {
                this.manwear = new ObjWearModels({});
            }
            this.manwear.method_1583(arg0.gSmart2or4null());
        } else if (arg1 === 25) {
            if (this.womanwear === undefined) {
                this.womanwear = new ObjWearModels({});
            }
            this.womanwear.method_1582(arg0.gSmart2or4null());
        } else if (arg1 === 26) {
            if (this.womanwear === undefined) {
                this.womanwear = new ObjWearModels({});
            }
            this.womanwear.method_1583(arg0.gSmart2or4null());
        } else if (arg1 === 27) {
            this.wearpos3 = arg0.g1();
        } else if (arg1 >= 30 && arg1 < 35) {
            this.groundOp[arg1 - 30] = arg0.method_305();
        } else if (arg1 >= 35 && arg1 < 40) {
            this.iop[arg1 - 35] = arg0.method_305();
        } else if (arg1 === 40) {
            const var1 = arg0.g1();
            this.recol_s = new Array<number>(var1);
            this.recol_d = new Array<number>(var1);
            for (let var2 = 0; var2 < var1; var2++) {
                this.recol_s[var2] = arg0.method_46();
                this.recol_d[var2] = arg0.method_46();
            }
        } else if (arg1 === 41) {
            const var3 = arg0.g1();
            this.retex_s = new Array<number>(var3);
            this.retex_d = new Array<number>(var3);
            for (let var4 = 0; var4 < var3; var4++) {
                this.retex_s[var4] = arg0.method_292();
                this.retex_d[var4] = arg0.method_292();
            }
        } else if (arg1 === 42) {
            const var5 = arg0.g1();
            this.recolourPalette = new Array<number>(var5);
            for (let var6 = 0; var6 < var5; var6++) {
                this.recolourPalette[var6] = arg0.method_48();
            }
        } else if (arg1 === 43) {
            this.field_3725 = arg0.g4s();
            this.field_3724 = true;
        } else if (arg1 === 44) {
            const var7 = arg0.method_46();
            let var8 = 0;
            for (let var9 = var7; var9 > 0; var9 = var9 >> 1) {
                var8++;
            }
            this.field_3122 = new Array<number>(var8);
            let var10 = 0;
            for (let var11 = 0; var11 < var8; var11++) {
                if ((var7 & (1 << var11)) > 0) {
                    this.field_3122[var11] = var10++;
                } else {
                    this.field_3122[var11] = -1;
                }
            }
        } else if (arg1 === 45) {
            const var12 = arg0.method_46();
            let var13 = 0;
            for (let var14 = var12; var14 > 0; var14 = var14 >> 1) {
                var13++;
            }
            this.field_3123 = new Array<number>(var13);
            let var15 = 0;
            for (let var16 = 0; var16 < var13; var16++) {
                if ((var12 & (1 << var16)) > 0) {
                    this.field_3123[var16] = var15++;
                } else {
                    this.field_3123[var16] = -1;
                }
            }
        } else if (arg1 === 65) {
            this.stockmarket = true;
        } else if (arg1 === 78) {
            if (this.manwear === undefined) {
                this.manwear = new ObjWearModels({});
            }
            this.manwear.method_1584(arg0.gSmart2or4null());
        } else if (arg1 === 79) {
            if (this.womanwear === undefined) {
                this.womanwear = new ObjWearModels({});
            }
            this.womanwear.method_1584(arg0.gSmart2or4null());
        } else if (arg1 === 90) {
            if (this.manwear === undefined) {
                this.manwear = new ObjWearModels({});
            }
            this.manwear.method_1585(arg0.gSmart2or4null());
        } else if (arg1 === 91) {
            if (this.womanwear === undefined) {
                this.womanwear = new ObjWearModels({});
            }
            this.womanwear.method_1585(arg0.gSmart2or4null());
        } else if (arg1 === 92) {
            if (this.manwear === undefined) {
                this.manwear = new ObjWearModels({});
            }
            this.manwear.method_1586(arg0.gSmart2or4null());
        } else if (arg1 === 93) {
            if (this.womanwear === undefined) {
                this.womanwear = new ObjWearModels({});
            }
            this.womanwear.method_1586(arg0.gSmart2or4null());
        } else if (arg1 === 94) {
            this.field_1936 = arg0.method_46();
        } else if (arg1 === 95) {
            this.an2d[2] = arg0.method_46();
        } else if (arg1 === 96) {
            this.field_3723 = arg0.g1();
        } else if (arg1 === 97) {
            this.field_3727 = arg0.method_46();
        } else if (arg1 === 98) {
            this.field_3728 = arg0.method_46();
        } else if (arg1 >= 100 && arg1 < 110) {
            if (this.field_3721 === null) {
                this.field_3721 = new Array<number>(10);
                this.field_3722 = new Array<number>(10);
            }
            this.field_3721[arg1 - 100] = arg0.method_46();
            this.field_3722![arg1 - 100] = arg0.method_46();
        } else if (arg1 >= 110 && arg1 <= 112) {
            if (this.resize === null) {
                this.resize = new Float32Array([128, 128, 128]);
            }
            this.resize[arg1 - 110] = arg0.method_46();
        } else if (arg1 === 113) {
            this.field_3129 = arg0.method_48();
        } else if (arg1 === 114) {
            this.field_3130 = arg0.method_48() * 5;
        } else if (arg1 === 115) {
            this.team = arg0.g1();
        } else if (arg1 === 121) {
            this.field_3729 = arg0.method_46();
        } else if (arg1 === 122) {
            this.field_3730 = arg0.method_46();
        } else if (arg1 === 125) {
            if (this.manwear === undefined) {
                this.manwear = new ObjWearModels({});
            }
            this.manwear.getOffset()[0] = arg0.method_48() << MapConstants.field_102;
            this.manwear.getOffset()[1] = arg0.method_48() << MapConstants.field_102;
            this.manwear.getOffset()[2] = arg0.method_48() << MapConstants.field_102;
        } else if (arg1 === 126) {
            if (this.womanwear === undefined) {
                this.womanwear = new ObjWearModels({});
            }
            this.womanwear.getOffset()[0] = arg0.method_48() << MapConstants.field_102;
            this.womanwear.getOffset()[1] = arg0.method_48() << MapConstants.field_102;
            this.womanwear.getOffset()[2] = arg0.method_48() << MapConstants.field_102;
        } else if (arg1 === 132) {
            const var17 = arg0.g1();
            this.field_3119 = new Array<number>(var17);
            for (let var18 = 0; var18 < var17; var18++) {
                this.field_3119[var18] = arg0.method_46();
            }
        } else if (arg1 === 134) {
            this.field_3726 = arg0.g1();
        } else if (arg1 === 139) {
            this.field_3731 = arg0.method_46();
        } else if (arg1 === 140) {
            this.field_3732 = arg0.method_46();
        } else if (arg1 >= 142 && arg1 < 147) {
            if (this.groundCursors === null) {
                this.groundCursors = new Array<number>(field_6124);
                for (let var19 = 0; var19 < field_6124; var19++) {
                    this.groundCursors[var19] = -1;
                }
            }
            this.groundCursors[arg1 - 142] = arg0.method_46();
        } else if (arg1 >= 150 && arg1 < 155) {
            if (this.icursor === null) {
                this.icursor = new Array<number>(field_6125);
                for (let var20 = 0; var20 < field_6125; var20++) {
                    this.icursor[var20] = -1;
                }
            }
            this.icursor[arg1 - 150] = arg0.method_46();
        } else if (arg1 === 156) {
            this.field_3133 = false;
        } else if (arg1 === 157) {
            this.field_3720 = true;
        } else if (arg1 === 161) {
            this.field_3733 = arg0.method_46();
        } else if (arg1 === 162) {
            this.field_3734 = arg0.method_46();
        } else if (arg1 === 163) {
            this.field_3735 = arg0.method_46();
        } else if (arg1 === 164) {
            this.field_3736 = arg0.method_305();
        } else if (arg1 === 249) {
            const var21 = arg0.g1();
            if (this.params === null) {
                this.params = {};
            }
            for (let var22 = 0; var22 < var21; var22++) {
                const var23 = arg0.g1() === 1;
                const var24 = arg0.g3();
                if (var23) {
                    this.params[var24] = arg0.method_305();
                } else {
                    this.params[var24] = arg0.g4s();
                }
            }
        }
    }

    // 789 obf: bootstrap.bax._bhq
    postDecode(): void {}

    // 789 obf: bootstrap.bax.getParam
    getParam(arg0: number, arg1: string | number): string | number {
        return this.params?.[arg0] ?? arg1;
    }

    // 789 obf: bootstrap.bax._gwq
    method_2390(arg0: number, arg1: string | number): string | number {
        return this.params?.[arg0] ?? arg1;
    }

    // 789 obf: bootstrap.bax._kvi
    method_3383(arg0: unknown, arg1?: ObjTypeCustomisation): ObjWearModels | null | undefined {
        let var1: ObjWearModels | null | undefined = null;
        if (arg0) {
            if (arg1 !== undefined && arg1.method_1588() !== null) {
                var1 = arg1.method_1588();
            } else {
                var1 = this.method_1588();
            }
        } else if (arg1 !== undefined && arg1.method_1587() !== null) {
            var1 = arg1.method_1587();
        } else {
            var1 = this.method_1587();
        }

        return var1;
    }

    // 789 obf: bootstrap.bax._kvk
    method_3099(arg0: number): ObjType | null {
        if (this.field_3721 !== null && arg0 > 1) {
            let var1 = -1;
            for (let var2 = 0; var2 < 10; var2++) {
                if (arg0 >= this.field_3722![var2] && this.field_3722![var2] !== 0) {
                    var1 = this.field_3721[var2];
                }
            }
            if (var1 !== -1) {
                return this.field_1624.list(var1);
            }
        }
        return this;
    }

    // 789 obf: bootstrap.bax._kaq
    method_1569(arg0: unknown, arg1: ObjTypeCustomisation): boolean {
        const var1 = this.method_3383(arg0, arg1);
        if (var1 === null || var1!.getWear1() === -1) {
            return true;
        }
        let var2 = true;
        const var3 = this.field_1624.method_1591();
        if (!var3.method_130(Js5Archive.field_277, var1!.getWear1())) {
            var2 = false;
        }
        if (var1!.getWear2() !== -1 && !var3.method_130(Js5Archive.field_277, var1!.getWear2())) {
            var2 = false;
        }
        if (var1!.getWear3() !== -1 && !var3.method_130(Js5Archive.field_277, var1!.getWear3())) {
            var2 = false;
        }
        return var2;
    }

    // 789 obf: bootstrap.bax._kvl
    method_3384(arg0: number): Model | null {
        const var1 = this.field_1624.method_1591().getFile(Js5Archive.field_277, arg0, 0, Js5FetchPriority.field_210, Priority.HIGH);
        if (var1 === null || var1 === undefined) {
            return null;
        }
        const var2 = new Model(var1);
        if (var2.method_1470() < 13) {
            var2.method_1474(2);
        }
        return var2;
    }

    // 789 obf: bootstrap.bax._kvm
    method_3385(arg0: Model | null, arg1?: ObjTypeCustomisation): void {
        if (this.recol_s !== null) {
            if (arg1 !== undefined && arg1.method_1589() !== null) {
                (arg0!.method_1476 as (arg0: number[], arg1: unknown) => void)(this.recol_s, arg1.method_1589());
            } else if (this.recol_d !== null) {
                arg0!.method_1476(this.recol_s, this.recol_d);
            }
        }
        if (this.retex_s !== null) {
            if (arg1 !== undefined && arg1.method_1590() !== null) {
                (arg0!.method_1478 as (arg0: number[], arg1: unknown) => void)(this.retex_s, arg1.method_1590());
            } else if (this.retex_d !== null) {
                arg0!.method_1478(this.retex_s, this.retex_d);
            }
        }
    }

    // 789 obf: bootstrap.bax._kas
    method_1558(arg0: unknown, arg1: ObjTypeCustomisation): Model | null {
        const var1 = this.method_3383(arg0, arg1);
        if (var1 === null || var1!.getWear1() === -1) {
            return null;
        }
        let var2: Model | null = null;
        const var3 = this.method_3384(var1!.getWear1());
        if (var3 === null) {
            return null;
        }
        if (var1!.getWear2() !== -1) {
            const var4 = this.method_3384(var1!.getWear2());
            if (var4 === null) {
                return null;
            }
            if (var1!.getWear3() !== -1) {
                const var5 = this.method_3384(var1!.getWear3());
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
        this.method_3385(var2, arg1);
        return var2;
    }

    // 789 obf: bootstrap.bax._kau
    method_1570(arg0: unknown, arg1: ObjTypeCustomisation): boolean {
        const var1 = this.method_3383(arg0, arg1);
        if (var1 === null || var1!.getHead1() === -1) {
            return true;
        }
        let var2 = true;
        const var3 = this.field_1624.method_1591();
        if (!var3.method_130(Js5Archive.field_277, var1!.getHead1())) {
            var2 = false;
        }
        if (var1!.getHead2() !== -1 && !var3.method_130(Js5Archive.field_277, var1!.getHead2())) {
            var2 = false;
        }
        return var2;
    }

    // 789 obf: bootstrap.bax._kaw
    method_1560(arg0: unknown, arg1: ObjTypeCustomisation): Model | null {
        const var1 = this.method_3383(arg0, arg1);
        if (var1 === null || var1!.getHead1() === -1) {
            return null;
        }
        let var2: Model | null = null;
        const var3 = this.field_1624.method_1591();
        const var4 = this.method_3384(var1!.getHead1());
        if (var1!.getHead2() !== -1) {
            const var5 = this.method_3384(var1!.getHead2());
            var2 = new Model(undefined, [var4, var5]);
        } else {
            var2 = var4;
        }
        this.method_3385(var2, arg1);
        return var2;
    }

    // 789 obf: bootstrap.bax._kvo
    method_3386(arg0?: PlayerModel): boolean | undefined {
        if (arg0 !== undefined) {
            if (arg0.method_1567(this.model$1) !== null) {
                return true;
            }
        } else if (this.field_1624.method_2843().find(this.model$1) !== null) {
            return true;
        }

        if (this.field_1624.method_2844().find(this.model$1) !== null) {
            return true;
        }
        const var1 = this.field_1624.method_1591();
        return var1.method_130(Js5Archive.field_277, this.model$1);
    }

    // 789 obf: bootstrap.bax._cdd
    method_411(arg0?: PlayerModel): Model | null {
        let var1 = this.field_1624.method_2844().find(this.myID);
        if (var1 === null) {
            var1 = this.method_3384(this.model$1);
            if (var1 === null) {
                return null;
            }
            if (this.resize !== null) {
                var1.scale(this.resize[0] / 128, this.resize[1] / 128, this.resize[2] / 128);
            }
            if (this.recol_s !== null) {
                if (this.recolourPalette !== null) {
                    throw new Error('850 ' + this.myID);
                } else if (this.recol_d !== null) {
                    var1.method_1476(this.recol_s, this.recol_d);
                }
            }
            if (this.retex_s !== null && this.retex_d !== null) {
                var1.method_1478(this.retex_s, this.retex_d);
            }
            this.field_1624.method_2844().put(var1, 1, this.myID);
        }
        if (arg0 !== undefined) {
            const var2 = var1.clone();
            arg0.method_1562(var2);
            return var2;
        }
        return var1;
    }

    // 789 obf: bootstrap.bax._kvp
    method_2847(arg0: typeof RT7Core | undefined, arg1?: PlayerModel): ModelRT7 | null {
        let var1: ModelRT7 | null;

        if (arg1 !== undefined) {
            var1 = arg1.method_1567(this.myID);
            if (var1 !== null) {
                return var1;
            }
        } else {
            var1 = this.field_1624.method_2843().find(this.myID);
            if (var1 !== null) {
                return var1;
            }
        }
        const var2 = this.method_411(arg1);
        if (var2 === null) {
            return null;
        }
        var1 = new ModelRT7(var2, undefined, arg0);
        if (arg1 !== undefined) {
            arg1.method_1568(this.myID, var1);
        } else {
            this.field_1624.method_2843().put(var1, 1, this.myID);
        }
        return var1;
    }

    // 789 obf: bootstrap.bax._kvq
    method_3387(arg0: number, arg1?: PlayerModel): boolean | null | undefined {
        const var1 = this.method_3099(arg0);
        if (var1 === null) {
            return null;
        }
        return var1.method_3386(arg1);
    }

    // 789 obf: bootstrap.bax._kvr
    method_3372(arg0: typeof RT7Core | undefined, arg1: number, arg2?: PlayerModel): ModelRT7 | null {
        const var1 = this.method_3099(arg1);
        if (var1 === null) {
            return null;
        }
        return var1.method_2847(arg0, arg2);
    }

    // 789 obf: bootstrap.bax._kvt
    method_3388(arg0: number, arg1?: PlayerModel): Model | null {
        const var1 = this.method_3099(arg0);
        if (var1 === null) {
            return null;
        }
        return var1.method_411(arg1);
    }

    // 789 obf: bootstrap.bax._kvv
    method_3389(arg0: number, arg1: ObjType, arg2: ObjType, arg3?: string): undefined {
        this.model$1 = arg1.model$1;
        this.desc = arg1.desc;
        this.an2d = arg1.an2d;
        this.of2d = arg1.of2d;
        this.name = arg2.name;
        this.members = arg2.members;
        const var1 = arg3 === undefined;
        const var2 = arg0 === DerivedObjType.field_3714 ? arg1 : arg2;
        this.recol_s = var2.recol_s;
        this.recol_d = var2.recol_d;
        this.recolourPalette = var2.recolourPalette;
        this.retex_s = var2.retex_s;
        this.retex_d = var2.retex_d;
        if (arg0 === DerivedObjType.field_3714) {
            this.cost = arg2.cost;
            this.stackable = true;
            return;
        } else if (arg0 === DerivedObjType.field_3717) {
            this.name = this.field_3736;
            this.cost = Math.floor(arg2.cost / arg2.field_3735);
            this.stackable = true;
            this.stockmarket = arg2.stockmarket;
            this.field_1936 = arg1.field_1936;
            this.groundCursors = arg1.groundCursors;
            this.icursor = arg1.icursor;
            this.iop = arg2.iop.slice(0);
            this.iop[0] = LocalisedText.field_2771[this.field_3718];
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
        this.field_1936 = arg2.field_1936;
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
