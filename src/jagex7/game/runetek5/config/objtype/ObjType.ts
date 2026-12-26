import type { RT7Core } from '../../../../graphics/runetek7/RT7Core';
import type { ObjTypeList } from './ObjTypeList';
import type { Packet } from '../../../../bytepacking/Packet';
import type { PlayerModel } from '../../player/PlayerModel';
import type { ObjTypeCustomisation } from './ObjTypeCustomisation';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { MapConstants } from '../../../../constants/MapConstants';
import { Priority } from '../../../../constants/Priority';
import { vec3 } from '../../../../glMatrix/vec3';
import { Model } from '../../../../graphics/runetek5/model/Model';
import { ModelRT7 } from '../../../../graphics/runetek7/model/ModelRT7';
import { Js5Archive } from '../Js5Archive';
import { ObjWearModels } from './ObjWearModels';

// Candidate method: _kre = getWear
// Candidate method: _krf = getCountObj

// 783 obf: bootstrap.bpi.a
const field_5963 = 6;
// 783 obf: bootstrap.bpi.b
const field_5964 = 5;
// 783 obf: bootstrap.bpi.d
const field_5965 = new ObjWearModels({});

// 783 obf: bootstrap.bpi
export class ObjType {
    // 783 obf: bootstrap.bpi._hc
    readonly field_169: ObjTypeList;
    // 783 obf: bootstrap.bpi._ha
    readonly myID: number;
    // 783 obf: bootstrap.bpi._knb
    field_3558: (string | null)[] | null;
    // 783 obf: bootstrap.bpi._knd
    field_3559: (string | null)[] | null;
    // 783 obf: bootstrap.bpi.name
    name: string;
    // 783 obf: bootstrap.bpi._bet
    members: boolean;
    // 783 obf: bootstrap.bpi._knf
    field_1825: number[] | null;
    // 783 obf: bootstrap.bpi._knh
    private field_3560: number[] | null;
    // 783 obf: bootstrap.bpi._qr
    field_1827: number[] | null;
    // 783 obf: bootstrap.bpi._kni
    field_3561: number | boolean;
    // 783 obf: bootstrap.bpi._knj
    private field_3562: number;
    // 783 obf: bootstrap.bpi._knk
    field_1831: boolean;
    // 783 obf: bootstrap.bpi._knl
    private field_3563: boolean;
    // 783 obf: bootstrap.bpi._knm
    field_3564: number;
    // 783 obf: bootstrap.bpi._kno
    private field_3565: number[] | null;
    // 783 obf: bootstrap.bpi._knq
    private field_3566: number[] | null;
    // 783 obf: bootstrap.bpi._kns
    field_2981: number;
    // 783 obf: bootstrap.bpi._knt
    private field_3567: boolean;
    // 783 obf: bootstrap.bpi._knv
    private field_3568: number;
    // 783 obf: bootstrap.bpi._knx
    private field_3569: boolean;
    // 783 obf: bootstrap.bpi._krd
    field_3570!: number;
    // 783 obf: bootstrap.bpi._knz
    field_3571: number;
    // 783 obf: bootstrap.bpi.params
    params: Record<number, string | number> | null;
    // 783 obf: bootstrap.bpi._chg
    model$1: number;
    // 783 obf: bootstrap.bpi._iqn
    recol_s: number[] | null;
    // 783 obf: bootstrap.bpi._gan
    recol_d: number[] | null;
    // 783 obf: bootstrap.bpi._koa
    field_1836: number[] | null;
    // 783 obf: bootstrap.bpi._koc
    field_1837: number[] | null;
    // 783 obf: bootstrap.bpi._kod
    field_1838: number[] | null;
    // 783 obf: bootstrap.bpi._kof
    field_1839: number[] | null;
    // 783 obf: bootstrap.bpi._kog
    field_1840: number[] | null;
    // 783 obf: bootstrap.bpi._koi
    field_1849: number;
    // 783 obf: bootstrap.bpi._koj
    field_1845: number;
    // 783 obf: bootstrap.bpi._kol
    field_1846: number;
    // 783 obf: bootstrap.bpi.resize
    resize: Float32Array | null;
    // 783 obf: bootstrap.bpi._kom
    field_3572: number;
    // 783 obf: bootstrap.bpi._kon
    field_3573: Float32Array;
    // 783 obf: bootstrap.bpi._koo
    field_3574: Float32Array;
    // 783 obf: bootstrap.bpi._koq
    field_3575: number;
    // 783 obf: bootstrap.bpi._kor
    field_3576: number;
    // 783 obf: bootstrap.bpi._kot
    field_3577: number;
    // 783 obf: bootstrap.bpi._kov
    field_3578: ObjWearModels | undefined;
    // 783 obf: bootstrap.bpi._kox
    field_3579: ObjWearModels | undefined;
    // 783 obf: bootstrap.bpi._koy
    private field_3580: number;
    // 783 obf: bootstrap.bpi._koz
    private field_3581: number;
    // 783 obf: bootstrap.bpi._kpa
    private field_3582: number;
    // 783 obf: bootstrap.bpi._kpc
    private field_3583: number;
    // 783 obf: bootstrap.bpi._kpe
    private field_3584: number;
    // 783 obf: bootstrap.bpi._kpg
    private field_3585: number;
    // 783 obf: bootstrap.bpi.<init>
    constructor(arg0: number, arg1: ObjTypeList, arg2: (string | null)[] | null, arg3: (string | null)[] | null) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined) {
            throw new Error('1310 ');
        }
        this.field_3558 = arg2;
        this.field_3559 = arg3;
        this.myID = arg0;
        this.field_169 = arg1;
        this.name = 'null';
        this.members = false;
        this.field_1825 = null;
        this.field_3560 = null;
        this.field_1827 = null;
        this.field_3561 = 0;
        this.field_3562 = -1;
        this.field_1831 = true;
        this.field_3563 = false;
        this.field_3564 = 1;
        this.field_3565 = null;
        this.field_3566 = null;
        this.field_2981 = 0;
        this.field_3567 = false;
        this.field_3568 = 0;
        this.field_3569 = false;

        this.field_3571 = -1;
        this.params = null;
        this.model$1 = -1;
        this.recol_s = null;
        this.recol_d = null;
        this.field_1836 = null;
        this.field_1837 = null;
        this.field_1838 = null;
        this.field_1839 = null;
        this.field_1840 = null;
        this.field_1849 = 0;
        this.field_1845 = 0;
        this.field_1846 = 0;
        this.resize = null;
        this.field_3572 = 2e3;
        this.field_3573 = vec3.create();
        this.field_3574 = vec3.create();
        this.field_3575 = -1;
        this.field_3576 = -1;
        this.field_3577 = -1;
        this.field_3578 = undefined;
        this.field_3579 = undefined;
        this.field_3580 = -1;
        this.field_3581 = -1;
        this.field_3582 = -1;
        this.field_3583 = -1;
        this.field_3584 = -1;
        this.field_3585 = -1;
    }

    // 783 obf: bootstrap.bpi._bev
    getID(): number {
        return this.myID;
    }

    // 783 obf: bootstrap.bpi._kpi
    method_2574(): (string | null)[] | null {
        return this.field_3558;
    }

    // 783 obf: bootstrap.bpi._kpj
    method_3270(arg0: (string | null)[] | null): void {
        this.field_3558 = arg0;
    }

    // 783 obf: bootstrap.bpi._kpk
    method_2575(): (string | null)[] | null {
        return this.field_3559;
    }

    // 783 obf: bootstrap.bpi._kpm
    method_3271(arg0: (string | null)[] | null): void {
        this.field_3559 = arg0;
    }

    // 783 obf: bootstrap.bpi.getName
    getName(): string {
        return this.name;
    }

    // 783 obf: bootstrap.bpi._bap
    isMembers(): boolean {
        return this.members;
    }

    // 783 obf: bootstrap.bpi._kpo
    method_1846(arg0: number): number {
        if (this.field_1825 === null) {
            return -1;
        } else {
            return this.field_1825[arg0];
        }
    }

    // 783 obf: bootstrap.bpi._kpp
    method_2576(arg0: number): number {
        if (this.field_3560 === null) {
            return -1;
        } else {
            return this.field_3560[arg0];
        }
    }

    // 783 obf: bootstrap.bpi._kpr
    method_1849(): number[] | null {
        return this.field_1827;
    }

    // 783 obf: bootstrap.bpi._kps
    method_3272(arg0: number[] | null): void {
        this.field_1827 = arg0;
    }

    // 783 obf: bootstrap.bpi._kpt
    method_2564(): number | boolean {
        return this.field_3561;
    }

    // 783 obf: bootstrap.bpi._kpu
    method_2570(): number {
        return this.field_3562;
    }

    // 783 obf: bootstrap.bpi._kpw
    method_2563(): number {
        return this.field_3564;
    }

    // 783 obf: bootstrap.bpi._kpx
    method_2480(): number {
        return this.field_2981;
    }

    // 783 obf: bootstrap.bpi._kpy
    method_3273(arg0: number): void {
        this.field_2981 = arg0;
    }

    // 783 obf: bootstrap.bpi._kqa
    getStockMarket(): boolean {
        return this.field_3567;
    }

    // 783 obf: bootstrap.bpi._kqb
    method_3274(arg0: boolean): void {
        this.field_3567 = arg0;
    }

    // 783 obf: bootstrap.bpi._kqd
    method_3275(): number {
        return this.field_3568;
    }

    // 783 obf: bootstrap.bpi._kqe
    method_2571(): boolean {
        return this.field_3569;
    }

    // 783 obf: bootstrap.bpi._kqg
    method_2572(): number {
        return this.field_3570;
    }

    // 783 obf: bootstrap.bpi._kqh
    method_2573(): number {
        return this.field_3571;
    }

    // 783 obf: bootstrap.bpi._kqi
    method_1851(): boolean {
        return this.field_1831;
    }

    // 783 obf: bootstrap.bpi._kqj
    method_3276(): boolean {
        return this.field_3563;
    }

    // 783 obf: bootstrap.bpi._bgn
    method_3277(): Record<number, string | number> | null {
        return this.params;
    }

    // 783 obf: bootstrap.bpi._kqk
    method_3278(arg0: Record<number, string | number> | null): void {
        this.params = arg0;
    }

    // 783 obf: bootstrap.bpi._bem
    method_1783(): number[] | null {
        return this.recol_d;
    }

    // 783 obf: bootstrap.bpi._jxy
    method_1790(): number[] | null {
        return this.field_1838;
    }

    // 783 obf: bootstrap.bpi._beo
    method_1784(): number[] | null {
        return this.field_1839;
    }

    // 783 obf: bootstrap.bpi._jwo
    method_1791(): Float32Array | null {
        return this.resize;
    }

    // 783 obf: bootstrap.bpi._kqm
    method_3020(): number {
        return this.field_3572;
    }

    // 783 obf: bootstrap.bpi._kqn
    method_3021(): Float32Array {
        return this.field_3573;
    }

    // 783 obf: bootstrap.bpi._kqp
    method_3022(): Float32Array {
        return this.field_3574;
    }

    // 783 obf: bootstrap.bpi._kqq
    method_2567(): number {
        return this.field_3575;
    }

    // 783 obf: bootstrap.bpi._kqs
    method_2568(): number {
        return this.field_3576;
    }

    // 783 obf: bootstrap.bpi._kqt
    method_2569(): number {
        return this.field_3577;
    }

    // 783 obf: bootstrap.bpi._bei
    method_2456(): ObjWearModels {
        return this.field_3578 ?? field_5965;
    }

    // 783 obf: bootstrap.bpi._bek
    method_2457(): ObjWearModels {
        return this.field_3579 ?? field_5965;
    }

    // 783 obf: bootstrap.bpi._kqu
    method_2566(): number {
        return this.field_3580;
    }

    // 783 obf: bootstrap.bpi._kqv
    method_2565(): number {
        return this.field_3581;
    }

    // 783 obf: bootstrap.bpi._kqx
    method_3017(): number {
        return this.field_3582;
    }

    // 783 obf: bootstrap.bpi._kqy
    method_3016(): number {
        return this.field_3583;
    }

    // 783 obf: bootstrap.bpi._kra
    method_3019(): number {
        return this.field_3584;
    }

    // 783 obf: bootstrap.bpi._krc
    method_3018(): number {
        return this.field_3585;
    }

    // 783 obf: bootstrap.bpi.decode
    decode(arg0: Packet): void {
        let var1 = -1;
        while (true) {
            const var2 = arg0.g1();
            if (var2 === undefined) {
                throw new Error('1311 ' + var1);
                break;
            }
            if (var2 === 0) {
                break;
            }
            this.method_1880(arg0, var2, var1);
            var1 = var2;
        }
    }

    // 783 obf: bootstrap.bpi._xv
    method_1880(arg0: Packet, arg1: number, arg2?: number): void {
        if (arg1 === 1) {
            this.model$1 = arg0.gSmart2or4null();
        } else if (arg1 === 2) {
            this.name = arg0.method_190();
        } else if (arg1 === 4) {
            this.field_3572 = arg0.method_171();
        } else if (arg1 === 5) {
            this.field_3573[0] = arg0.method_171();
        } else if (arg1 === 6) {
            this.field_3573[1] = arg0.method_171();
        } else if (arg1 === 7) {
            this.field_3574[0] = arg0.method_171();
            if (this.field_3574[0] > 32767) {
                this.field_3574[0] -= 65536;
            }
        } else if (arg1 === 8) {
            this.field_3574[1] = arg0.method_171();
            if (this.field_3574[1] > 32767) {
                this.field_3574[1] -= 65536;
            }
        } else if (arg1 === 11) {
            this.field_3561 = 1;
        } else if (arg1 === 12) {
            this.field_3564 = arg0.g4s();
        } else if (arg1 === 13) {
            this.field_3575 = arg0.g1();
        } else if (arg1 === 14) {
            this.field_3576 = arg0.g1();
        } else if (arg1 === 16) {
            this.members = true;
        } else if (arg1 === 18) {
            this.field_3562 = arg0.method_171();
        } else if (arg1 === 23) {
            if (this.field_3578 === undefined) {
                this.field_3578 = new ObjWearModels({});
            }
            this.field_3578.method_2446(arg0.gSmart2or4null());
        } else if (arg1 === 24) {
            if (this.field_3578 === undefined) {
                this.field_3578 = new ObjWearModels({});
            }
            this.field_3578.method_2447(arg0.gSmart2or4null());
        } else if (arg1 === 25) {
            if (this.field_3579 === undefined) {
                this.field_3579 = new ObjWearModels({});
            }
            this.field_3579.method_2446(arg0.gSmart2or4null());
        } else if (arg1 === 26) {
            if (this.field_3579 === undefined) {
                this.field_3579 = new ObjWearModels({});
            }
            this.field_3579.method_2447(arg0.gSmart2or4null());
        } else if (arg1 === 27) {
            this.field_3577 = arg0.g1();
        } else if (arg1 >= 30 && arg1 < 35) {
            this.field_3558![arg1 - 30] = arg0.method_190();
        } else if (arg1 >= 35 && arg1 < 40) {
            this.field_3559![arg1 - 35] = arg0.method_190();
        } else if (arg1 === 40) {
            const var1 = arg0.g1();
            this.recol_s = new Array<number>(var1);
            this.recol_d = new Array<number>(var1);
            for (let var2 = 0; var2 < var1; var2++) {
                this.recol_s[var2] = arg0.method_171();
                this.recol_d[var2] = arg0.method_171();
            }
        } else if (arg1 === 41) {
            const var3 = arg0.g1();
            this.field_1838 = new Array<number>(var3);
            this.field_1839 = new Array<number>(var3);
            for (let var4 = 0; var4 < var3; var4++) {
                this.field_1838[var4] = arg0.method_188();
                this.field_1839[var4] = arg0.method_188();
            }
        } else if (arg1 === 42) {
            const var5 = arg0.g1();
            this.field_1836 = new Array<number>(var5);
            for (let var6 = 0; var6 < var5; var6++) {
                this.field_1836[var6] = arg0.method_189();
            }
        } else if (arg1 === 43) {
            this.field_3570 = arg0.g4s();
            this.field_3569 = true;
        } else if (arg1 === 44) {
            const var7 = arg0.method_171();
            let var8 = 0;
            for (let var9 = var7; var9 > 0; var9 = var9 >> 1) {
                var8++;
            }
            this.field_1837 = new Array<number>(var8);
            let var10 = 0;
            for (let var11 = 0; var11 < var8; var11++) {
                if ((var7 & (1 << var11)) > 0) {
                    this.field_1837[var11] = var10++;
                } else {
                    this.field_1837[var11] = -1;
                }
            }
        } else if (arg1 === 45) {
            const var12 = arg0.method_171();
            let var13 = 0;
            for (let var14 = var12; var14 > 0; var14 = var14 >> 1) {
                var13++;
            }
            this.field_1840 = new Array<number>(var13);
            let var15 = 0;
            for (let var16 = 0; var16 < var13; var16++) {
                if ((var12 & (1 << var16)) > 0) {
                    this.field_1840[var16] = var15++;
                } else {
                    this.field_1840[var16] = -1;
                }
            }
        } else if (arg1 === 65) {
            this.field_3567 = true;
        } else if (arg1 === 78) {
            if (this.field_3578 === undefined) {
                this.field_3578 = new ObjWearModels({});
            }
            this.field_3578.method_2448(arg0.gSmart2or4null());
        } else if (arg1 === 79) {
            if (this.field_3579 === undefined) {
                this.field_3579 = new ObjWearModels({});
            }
            this.field_3579.method_2448(arg0.gSmart2or4null());
        } else if (arg1 === 90) {
            if (this.field_3578 === undefined) {
                this.field_3578 = new ObjWearModels({});
            }
            this.field_3578.method_2449(arg0.gSmart2or4null());
        } else if (arg1 === 91) {
            if (this.field_3579 === undefined) {
                this.field_3579 = new ObjWearModels({});
            }
            this.field_3579.method_2449(arg0.gSmart2or4null());
        } else if (arg1 === 92) {
            if (this.field_3578 === undefined) {
                this.field_3578 = new ObjWearModels({});
            }
            this.field_3578.method_2450(arg0.gSmart2or4null());
        } else if (arg1 === 93) {
            if (this.field_3579 === undefined) {
                this.field_3579 = new ObjWearModels({});
            }
            this.field_3579.method_2450(arg0.gSmart2or4null());
        } else if (arg1 === 94) {
            this.field_3571 = arg0.method_171();
        } else if (arg1 === 95) {
            this.field_3573[2] = arg0.method_171();
        } else if (arg1 === 96) {
            this.field_3568 = arg0.g1();
        } else if (arg1 === 97) {
            this.field_3580 = arg0.method_171();
        } else if (arg1 === 98) {
            this.field_3581 = arg0.method_171();
        } else if (arg1 >= 100 && arg1 < 110) {
            if (this.field_3565 === null) {
                this.field_3565 = new Array<number>(10);
                this.field_3566 = new Array<number>(10);
            }
            this.field_3565[arg1 - 100] = arg0.method_171();
            this.field_3566![arg1 - 100] = arg0.method_171();
        } else if (arg1 >= 110 && arg1 <= 112) {
            if (this.resize === null) {
                this.resize = new Float32Array([128, 128, 128]);
            }
            this.resize[arg1 - 110] = arg0.method_171();
        } else if (arg1 === 113) {
            this.field_1845 = arg0.method_189();
        } else if (arg1 === 114) {
            this.field_1846 = arg0.method_189() * 5;
        } else if (arg1 === 115) {
            this.field_2981 = arg0.g1();
        } else if (arg1 === 121) {
            this.field_3582 = arg0.method_171();
        } else if (arg1 === 122) {
            this.field_3583 = arg0.method_171();
        } else if (arg1 === 125) {
            if (this.field_3578 === undefined) {
                this.field_3578 = new ObjWearModels({});
            }
            this.field_3578.getOffset()[0] = arg0.method_189() << MapConstants.field_1587;
            this.field_3578.getOffset()[1] = arg0.method_189() << MapConstants.field_1587;
            this.field_3578.getOffset()[2] = arg0.method_189() << MapConstants.field_1587;
        } else if (arg1 === 126) {
            if (this.field_3579 === undefined) {
                this.field_3579 = new ObjWearModels({});
            }
            this.field_3579.getOffset()[0] = arg0.method_189() << MapConstants.field_1587;
            this.field_3579.getOffset()[1] = arg0.method_189() << MapConstants.field_1587;
            this.field_3579.getOffset()[2] = arg0.method_189() << MapConstants.field_1587;
        } else if (arg1 === 132) {
            const var17 = arg0.g1();
            this.field_1827 = new Array<number>(var17);
            for (let var18 = 0; var18 < var17; var18++) {
                this.field_1827[var18] = arg0.method_171();
            }
        } else if (arg1 === 134) {
            this.field_1849 = arg0.g1();
        } else if (arg1 === 139) {
            this.field_3584 = arg0.method_171();
        } else if (arg1 === 140) {
            this.field_3585 = arg0.method_171();
        } else if (arg1 >= 142 && arg1 < 147) {
            if (this.field_1825 === null) {
                this.field_1825 = new Array<number>(field_5963);
                for (let var19 = 0; var19 < field_5963; var19++) {
                    this.field_1825[var19] = -1;
                }
            }
            this.field_1825[arg1 - 142] = arg0.method_171();
        } else if (arg1 >= 150 && arg1 < 155) {
            if (this.field_3560 === null) {
                this.field_3560 = new Array<number>(field_5964);
                for (let var20 = 0; var20 < field_5964; var20++) {
                    this.field_3560[var20] = -1;
                }
            }
            this.field_3560[arg1 - 150] = arg0.method_171();
        } else if (arg1 === 156) {
            this.field_1831 = false;
        } else if (arg1 === 157) {
            this.field_3563 = true;
        } else if (arg1 === 249) {
            const var21 = arg0.g1();
            if (this.params === null) {
                this.params = {};
            }
            for (let var22 = 0; var22 < var21; var22++) {
                const var23 = arg0.g1() === 1;
                const var24 = arg0.g3();
                if (var23) {
                    this.params[var24] = arg0.method_190();
                } else {
                    this.params[var24] = arg0.g4s();
                }
            }
        }
    }

    // 783 obf: bootstrap.bpi._bhr
    postDecode(): void {}

    // 783 obf: bootstrap.bpi.getParam
    getParam(arg0: number, arg1: string | number): string | number {
        return this.params?.[arg0] ?? arg1;
    }

    // 783 obf: bootstrap.bpi._gum
    method_1764(arg0: number, arg1: string | number): string | number {
        return this.params?.[arg0] ?? arg1;
    }

    // 783 obf: bootstrap.bpi._kre
    method_3279(arg0: unknown, arg1?: ObjTypeCustomisation): ObjWearModels | null | undefined {
        let var1: ObjWearModels | null | undefined = null;
        if (arg0) {
            if (arg1 !== undefined && arg1.method_2457() !== null) {
                var1 = arg1.method_2457();
            } else {
                var1 = this.method_2457();
            }
        } else if (arg1 !== undefined && arg1.method_2456() !== null) {
            var1 = arg1.method_2456();
        } else {
            var1 = this.method_2456();
        }

        return var1;
    }

    // 783 obf: bootstrap.bpi._krf
    method_3015(arg0: number): ObjType | null {
        if (this.field_3565 !== null && arg0 > 1) {
            let var1 = -1;
            for (let var2 = 0; var2 < 10; var2++) {
                if (arg0 >= this.field_3566![var2] && this.field_3566![var2] !== 0) {
                    var1 = this.field_3565[var2];
                }
            }
            if (var1 !== -1) {
                return this.field_169.list(var1);
            }
        }
        return this;
    }

    // 783 obf: bootstrap.bpi._jxz
    method_2451(arg0: unknown, arg1: ObjTypeCustomisation): boolean {
        const var1 = this.method_3279(arg0, arg1);
        if (var1 === null || var1!.getWear1() === -1) {
            return true;
        }
        let var2 = true;
        const var3 = this.field_169.method_1844();
        if (!var3.method_308(Js5Archive.field_996, var1!.getWear1())) {
            var2 = false;
        }
        if (var1!.getWear2() !== -1 && !var3.method_308(Js5Archive.field_996, var1!.getWear2())) {
            var2 = false;
        }
        if (var1!.getWear3() !== -1 && !var3.method_308(Js5Archive.field_996, var1!.getWear3())) {
            var2 = false;
        }
        return var2;
    }

    // 783 obf: bootstrap.bpi._krh
    method_3225(arg0: number): Model | null {
        const var1 = this.field_169.method_1844().getFile(Js5Archive.field_996, arg0, 0, Js5FetchPriority.field_393, Priority.HIGH);
        if (var1 === null || var1 === undefined) {
            return null;
        }
        const var2 = new Model(var1);
        if (var2.method_1819() < 13) {
            var2.method_1823(2);
        }
        return var2;
    }

    // 783 obf: bootstrap.bpi._krj
    method_3280(arg0: Model | null, arg1?: ObjTypeCustomisation): void {
        if (this.recol_s !== null) {
            if (arg1 !== undefined && arg1.method_1783() !== null) {
                (arg0!.method_1825 as (arg0: number[], arg1: unknown) => void)(this.recol_s, arg1.method_1783());
            } else if (this.recol_d !== null) {
                arg0!.method_1825(this.recol_s, this.recol_d);
            }
        }
        if (this.field_1838 !== null) {
            if (arg1 !== undefined && arg1.method_1784() !== null) {
                (arg0!.method_1827 as (arg0: number[], arg1: unknown) => void)(this.field_1838, arg1.method_1784());
            } else if (this.field_1839 !== null) {
                arg0!.method_1827(this.field_1838, this.field_1839);
            }
        }
    }

    // 783 obf: bootstrap.bpi._jyb
    method_1887(arg0: unknown, arg1: ObjTypeCustomisation): Model | null {
        const var1 = this.method_3279(arg0, arg1);
        if (var1 === null || var1!.getWear1() === -1) {
            return null;
        }
        let var2: Model | null = null;
        const var3 = this.method_3225(var1!.getWear1());
        if (var3 === null) {
            return null;
        }
        if (var1!.getWear2() !== -1) {
            const var4 = this.method_3225(var1!.getWear2());
            if (var4 === null) {
                return null;
            }
            if (var1!.getWear3() !== -1) {
                const var5 = this.method_3225(var1!.getWear3());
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
        this.method_3280(var2, arg1);
        return var2;
    }

    // 783 obf: bootstrap.bpi._jyc
    method_2452(arg0: unknown, arg1: ObjTypeCustomisation): boolean {
        const var1 = this.method_3279(arg0, arg1);
        if (var1 === null || var1!.getHead1() === -1) {
            return true;
        }
        let var2 = true;
        const var3 = this.field_169.method_1844();
        if (!var3.method_308(Js5Archive.field_996, var1!.getHead1())) {
            var2 = false;
        }
        if (var1!.getHead2() !== -1 && !var3.method_308(Js5Archive.field_996, var1!.getHead2())) {
            var2 = false;
        }
        return var2;
    }

    // 783 obf: bootstrap.bpi._jye
    method_1889(arg0: unknown, arg1: ObjTypeCustomisation): Model | null {
        const var1 = this.method_3279(arg0, arg1);
        if (var1 === null || var1!.getHead1() === -1) {
            return null;
        }
        let var2: Model | null = null;
        const var3 = this.field_169.method_1844();
        const var4 = this.method_3225(var1!.getHead1());
        if (var1!.getHead2() !== -1) {
            const var5 = this.method_3225(var1!.getHead2());
            var2 = new Model(undefined, [var4, var5]);
        } else {
            var2 = var4;
        }
        this.method_3280(var2, arg1);
        return var2;
    }

    // 783 obf: bootstrap.bpi._krl
    method_3281(arg0?: PlayerModel): boolean | undefined {
        if (arg0 !== undefined) {
            if (arg0.method_2471(this.model$1) !== null) {
                return true;
            }
        } else if (this.field_169.method_3282().find(this.model$1) !== null) {
            return true;
        }

        if (this.field_169.method_3283().find(this.model$1) !== null) {
            return true;
        }
        const var1 = this.field_169.method_1844();
        return var1.method_308(Js5Archive.field_996, this.model$1);
    }

    // 783 obf: bootstrap.bpi._cck
    method_1138(arg0?: PlayerModel): Model | null {
        let var1 = this.field_169.method_3283().find(this.myID);
        if (var1 === null) {
            var1 = this.method_3225(this.model$1);
            if (var1 === null) {
                return null;
            }
            if (this.resize !== null) {
                var1.scale(this.resize[0] / 128, this.resize[1] / 128, this.resize[2] / 128);
            }
            if (this.recol_s !== null) {
                if (this.field_1836 !== null) {
                    throw new Error('1312 ' + this.myID);
                } else if (this.recol_d !== null) {
                    var1.method_1825(this.recol_s, this.recol_d);
                }
            }
            if (this.field_1838 !== null && this.field_1839 !== null) {
                var1.method_1827(this.field_1838, this.field_1839);
            }
            this.field_169.method_3283().put(var1, 1, this.myID);
        }
        if (arg0 !== undefined) {
            const var2 = var1.clone();
            arg0.method_2468(var2);
            return var2;
        }
        return var1;
    }

    // 783 obf: bootstrap.bpi._krm
    method_1891(arg0: typeof RT7Core | undefined, arg1?: PlayerModel): ModelRT7 | null {
        let var1: ModelRT7 | null;

        if (arg1 !== undefined) {
            var1 = arg1.method_2471(this.myID);
            if (var1 !== null) {
                return var1;
            }
        } else {
            var1 = this.field_169.method_3282().find(this.myID);
            if (var1 !== null) {
                return var1;
            }
        }
        const var2 = this.method_1138(arg1);
        if (var2 === null) {
            return null;
        }
        var1 = new ModelRT7(var2, undefined, arg0);
        if (arg1 !== undefined) {
            arg1.method_2472(this.myID, var1);
        } else {
            this.field_169.method_3282().put(var1, 1, this.myID);
        }
        return var1;
    }

    // 783 obf: bootstrap.bpi._krn
    method_3284(arg0: number, arg1?: PlayerModel): boolean | null | undefined {
        const var1 = this.method_3015(arg0);
        if (var1 === null) {
            return null;
        }
        return var1.method_3281(arg1);
    }

    // 783 obf: bootstrap.bpi._krp
    method_3285(arg0: typeof RT7Core | undefined, arg1: number, arg2?: PlayerModel): ModelRT7 | null {
        const var1 = this.method_3015(arg1);
        if (var1 === null) {
            return null;
        }
        return var1.method_1891(arg0, arg2);
    }

    // 783 obf: bootstrap.bpi._krq
    method_3238(arg0: number, arg1?: PlayerModel): Model | null {
        const var1 = this.method_3015(arg0);
        if (var1 === null) {
            return null;
        }
        return var1.method_1138(arg1);
    }

    // 783 obf: bootstrap.bpi._krs
    method_3286(arg0: ObjType, arg1: ObjType & { field_3558: unknown[]; field_3559: unknown[] }, arg2?: string): undefined {
        this.model$1 = arg0.model$1;
        this.field_3572 = arg0.field_3572;
        this.field_3573 = arg0.field_3573;
        this.field_3574 = arg0.field_3574;
        this.name = arg1.name;
        this.members = arg1.members;
        const var1 = arg2 === undefined;
        const var2 = var1 ? arg0 : arg1;
        this.recol_s = var2.recol_s;
        this.recol_d = var2.recol_d;
        this.field_1836 = var2.field_1836;
        this.field_1838 = var2.field_1838;
        this.field_1839 = var2.field_1839;
        if (var1) {
            this.field_3564 = arg1.field_3564;
            this.field_3561 = true;
            return;
        } else {
            this.field_3564 = 0;
            this.field_3561 = arg1.field_3561;
        }
        this.field_3575 = arg1.field_3575;
        this.field_3576 = arg1.field_3576;
        this.field_3577 = arg1.field_3577;
        this.field_3578 = arg1.field_3578;
        this.field_3579 = arg1.field_3579;
        this.field_3571 = arg1.field_3571;
        this.field_2981 = arg1.field_2981;
        this.field_3558 = arg1.field_3558.slice(0);
        this.field_3559 = arg1.field_3559.slice(0);
        this.field_3559[4] = arg2;
        this.params = arg1.params;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
