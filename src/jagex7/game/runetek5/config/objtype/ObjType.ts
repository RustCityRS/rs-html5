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

// Candidate method: _krg = getWear
// Candidate method: _krh = getCountObj

// 780 obf: bootstrap.ts.a
const field_5399 = 6;
// 780 obf: bootstrap.ts.b
const field_5400 = 5;
// 780 obf: bootstrap.ts.d
const field_5401 = new ObjWearModels({});

// 780 obf: bootstrap.ts
export class ObjType {
    // 780 obf: bootstrap.ts._gx
    readonly field_2127: ObjTypeList;
    // 780 obf: bootstrap.ts._gv
    readonly myID: number;
    // 780 obf: bootstrap.ts._kng
    field_2688: (string | null)[] | null;
    // 780 obf: bootstrap.ts._kni
    field_2689: (string | null)[] | null;
    // 780 obf: bootstrap.ts.name
    name: string;
    // 780 obf: bootstrap.ts._bff
    members: boolean;
    // 780 obf: bootstrap.ts._knk
    field_2591: number[] | null;
    // 780 obf: bootstrap.ts._knl
    private field_2690: number[] | null;
    // 780 obf: bootstrap.ts._qq
    field_2592: number[] | null;
    // 780 obf: bootstrap.ts._knm
    field_2691: number | boolean;
    // 780 obf: bootstrap.ts._knn
    private field_2692: number;
    // 780 obf: bootstrap.ts._knp
    field_2609: boolean;
    // 780 obf: bootstrap.ts._knq
    private field_2693: boolean;
    // 780 obf: bootstrap.ts._kns
    field_2694: number;
    // 780 obf: bootstrap.ts._knt
    private field_2695: number[] | null;
    // 780 obf: bootstrap.ts._knv
    private field_2696: number[] | null;
    // 780 obf: bootstrap.ts._knw
    field_2697: number;
    // 780 obf: bootstrap.ts._kny
    private field_2698: boolean;
    // 780 obf: bootstrap.ts._koa
    private field_2699: number;
    // 780 obf: bootstrap.ts._kob
    private field_2700: boolean;
    // 780 obf: bootstrap.ts._krf
    field_2701!: number;
    // 780 obf: bootstrap.ts._koc
    field_2702: number;
    // 780 obf: bootstrap.ts.params
    params: Record<number, string | number> | null;
    // 780 obf: bootstrap.ts._chp
    model$1: number;
    // 780 obf: bootstrap.ts._iqu
    recol_s: number[] | null;
    // 780 obf: bootstrap.ts._gat
    recol_d: number[] | null;
    // 780 obf: bootstrap.ts._kod
    field_2595: number[] | null;
    // 780 obf: bootstrap.ts._koe
    field_2596: number[] | null;
    // 780 obf: bootstrap.ts._kog
    field_2597: number[] | null;
    // 780 obf: bootstrap.ts._koi
    field_2598: number[] | null;
    // 780 obf: bootstrap.ts._kok
    field_2599: number[] | null;
    // 780 obf: bootstrap.ts._kom
    field_2703: number;
    // 780 obf: bootstrap.ts._kon
    field_2605: number;
    // 780 obf: bootstrap.ts._koo
    field_2606: number;
    // 780 obf: bootstrap.ts.resize
    resize: Float32Array | null;
    // 780 obf: bootstrap.ts._koq
    field_2704: number;
    // 780 obf: bootstrap.ts._kos
    field_2705: Float32Array;
    // 780 obf: bootstrap.ts._kot
    field_2706: Float32Array;
    // 780 obf: bootstrap.ts._kou
    field_2707: number;
    // 780 obf: bootstrap.ts._kow
    field_2708: number;
    // 780 obf: bootstrap.ts._koy
    field_2709: number;
    // 780 obf: bootstrap.ts._kpa
    field_2710: ObjWearModels | undefined;
    // 780 obf: bootstrap.ts._kpb
    field_2711: ObjWearModels | undefined;
    // 780 obf: bootstrap.ts._kpd
    private field_2712: number;
    // 780 obf: bootstrap.ts._kpe
    private field_2713: number;
    // 780 obf: bootstrap.ts._kpg
    private field_2714: number;
    // 780 obf: bootstrap.ts._kph
    private field_2715: number;
    // 780 obf: bootstrap.ts._kpi
    private field_2716: number;
    // 780 obf: bootstrap.ts._kpk
    private field_2717: number;
    // 780 obf: bootstrap.ts.<init>
    constructor(arg0: number, arg1: ObjTypeList, arg2: (string | null)[] | null, arg3: (string | null)[] | null) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined) {
            throw new Error('1033 ');
        }
        this.field_2688 = arg2;
        this.field_2689 = arg3;
        this.myID = arg0;
        this.field_2127 = arg1;
        this.name = 'null';
        this.members = false;
        this.field_2591 = null;
        this.field_2690 = null;
        this.field_2592 = null;
        this.field_2691 = 0;
        this.field_2692 = -1;
        this.field_2609 = true;
        this.field_2693 = false;
        this.field_2694 = 1;
        this.field_2695 = null;
        this.field_2696 = null;
        this.field_2697 = 0;
        this.field_2698 = false;
        this.field_2699 = 0;
        this.field_2700 = false;

        this.field_2702 = -1;
        this.params = null;
        this.model$1 = -1;
        this.recol_s = null;
        this.recol_d = null;
        this.field_2595 = null;
        this.field_2596 = null;
        this.field_2597 = null;
        this.field_2598 = null;
        this.field_2599 = null;
        this.field_2703 = 0;
        this.field_2605 = 0;
        this.field_2606 = 0;
        this.resize = null;
        this.field_2704 = 2e3;
        this.field_2705 = vec3.create();
        this.field_2706 = vec3.create();
        this.field_2707 = -1;
        this.field_2708 = -1;
        this.field_2709 = -1;
        this.field_2710 = undefined;
        this.field_2711 = undefined;
        this.field_2712 = -1;
        this.field_2713 = -1;
        this.field_2714 = -1;
        this.field_2715 = -1;
        this.field_2716 = -1;
        this.field_2717 = -1;
    }

    // 780 obf: bootstrap.ts._bfj
    getID(): number {
        return this.myID;
    }

    // 780 obf: bootstrap.ts._kpl
    method_2000(): (string | null)[] | null {
        return this.field_2688;
    }

    // 780 obf: bootstrap.ts._kpm
    method_2001(arg0: (string | null)[] | null): void {
        this.field_2688 = arg0;
    }

    // 780 obf: bootstrap.ts._kpo
    method_2002(): (string | null)[] | null {
        return this.field_2689;
    }

    // 780 obf: bootstrap.ts._kpq
    method_2003(arg0: (string | null)[] | null): void {
        this.field_2689 = arg0;
    }

    // 780 obf: bootstrap.ts.getName
    getName(): string {
        return this.name;
    }

    // 780 obf: bootstrap.ts._baz
    isMembers(): boolean {
        return this.members;
    }

    // 780 obf: bootstrap.ts._kpr
    method_1926(arg0: number): number {
        if (this.field_2591 === null) {
            return -1;
        } else {
            return this.field_2591[arg0];
        }
    }

    // 780 obf: bootstrap.ts._kpt
    method_2004(arg0: number): number {
        if (this.field_2690 === null) {
            return -1;
        } else {
            return this.field_2690[arg0];
        }
    }

    // 780 obf: bootstrap.ts._kpu
    method_1927(): number[] | null {
        return this.field_2592;
    }

    // 780 obf: bootstrap.ts._kpv
    method_2005(arg0: number[] | null): void {
        this.field_2592 = arg0;
    }

    // 780 obf: bootstrap.ts._kpw
    method_2006(): number | boolean {
        return this.field_2691;
    }

    // 780 obf: bootstrap.ts._kpy
    method_2007(): number {
        return this.field_2692;
    }

    // 780 obf: bootstrap.ts._kpz
    method_2008(): number {
        return this.field_2694;
    }

    // 780 obf: bootstrap.ts._kqb
    method_2009(): number {
        return this.field_2697;
    }

    // 780 obf: bootstrap.ts._kqc
    method_2010(arg0: number): void {
        this.field_2697 = arg0;
    }

    // 780 obf: bootstrap.ts._kqd
    getStockMarket(): boolean {
        return this.field_2698;
    }

    // 780 obf: bootstrap.ts._kqe
    method_2011(arg0: boolean): void {
        this.field_2698 = arg0;
    }

    // 780 obf: bootstrap.ts._kqf
    method_2012(): number {
        return this.field_2699;
    }

    // 780 obf: bootstrap.ts._kqg
    method_2013(): boolean {
        return this.field_2700;
    }

    // 780 obf: bootstrap.ts._kqi
    method_2014(): number {
        return this.field_2701;
    }

    // 780 obf: bootstrap.ts._kqj
    method_2015(): number {
        return this.field_2702;
    }

    // 780 obf: bootstrap.ts._kql
    method_1932(): boolean {
        return this.field_2609;
    }

    // 780 obf: bootstrap.ts._kqm
    method_2016(): boolean {
        return this.field_2693;
    }

    // 780 obf: bootstrap.ts._bgz
    method_2017(): Record<number, string | number> | null {
        return this.params;
    }

    // 780 obf: bootstrap.ts._kqn
    method_2018(arg0: Record<number, string | number> | null): void {
        this.params = arg0;
    }

    // 780 obf: bootstrap.ts._bev
    method_1491(): number[] | null {
        return this.recol_d;
    }

    // 780 obf: bootstrap.ts._jxk
    method_1845(): number[] | null {
        return this.field_2597;
    }

    // 780 obf: bootstrap.ts._bex
    method_1492(): number[] | null {
        return this.field_2598;
    }

    // 780 obf: bootstrap.ts._jwc
    method_1846(): Float32Array | null {
        return this.resize;
    }

    // 780 obf: bootstrap.ts._kqp
    method_2019(): number {
        return this.field_2704;
    }

    // 780 obf: bootstrap.ts._kqr
    method_2020(): Float32Array {
        return this.field_2705;
    }

    // 780 obf: bootstrap.ts._kqs
    method_2021(): Float32Array {
        return this.field_2706;
    }

    // 780 obf: bootstrap.ts._kqt
    method_2022(): number {
        return this.field_2707;
    }

    // 780 obf: bootstrap.ts._kqu
    method_2023(): number {
        return this.field_2708;
    }

    // 780 obf: bootstrap.ts._kqw
    method_2024(): number {
        return this.field_2709;
    }

    // 780 obf: bootstrap.ts._bet
    method_2025(): ObjWearModels {
        return this.field_2710 ?? field_5401;
    }

    // 780 obf: bootstrap.ts._beu
    method_2026(): ObjWearModels {
        return this.field_2711 ?? field_5401;
    }

    // 780 obf: bootstrap.ts._kqx
    method_2027(): number {
        return this.field_2712;
    }

    // 780 obf: bootstrap.ts._kqy
    method_2028(): number {
        return this.field_2713;
    }

    // 780 obf: bootstrap.ts._kqz
    method_2029(): number {
        return this.field_2714;
    }

    // 780 obf: bootstrap.ts._kra
    method_2030(): number {
        return this.field_2715;
    }

    // 780 obf: bootstrap.ts._krb
    method_2031(): number {
        return this.field_2716;
    }

    // 780 obf: bootstrap.ts._krd
    method_2032(): number {
        return this.field_2717;
    }

    // 780 obf: bootstrap.ts.decode
    decode(arg0: Packet): void {
        let var1 = -1;
        while (true) {
            const var2 = arg0.g1();
            if (var2 === undefined) {
                throw new Error('1034 ' + var1);
                break;
            }
            if (var2 === 0) {
                break;
            }
            this.method_1802(arg0, var2, var1);
            var1 = var2;
        }
    }

    // 780 obf: bootstrap.ts._ye
    method_1802(arg0: Packet, arg1: number, arg2?: number): void {
        if (arg1 === 1) {
            this.model$1 = arg0.gSmart2or4null();
        } else if (arg1 === 2) {
            this.name = arg0.method_315();
        } else if (arg1 === 4) {
            this.field_2704 = arg0.method_69();
        } else if (arg1 === 5) {
            this.field_2705[0] = arg0.method_69();
        } else if (arg1 === 6) {
            this.field_2705[1] = arg0.method_69();
        } else if (arg1 === 7) {
            this.field_2706[0] = arg0.method_69();
            if (this.field_2706[0] > 32767) {
                this.field_2706[0] -= 65536;
            }
        } else if (arg1 === 8) {
            this.field_2706[1] = arg0.method_69();
            if (this.field_2706[1] > 32767) {
                this.field_2706[1] -= 65536;
            }
        } else if (arg1 === 11) {
            this.field_2691 = 1;
        } else if (arg1 === 12) {
            this.field_2694 = arg0.g4s();
        } else if (arg1 === 13) {
            this.field_2707 = arg0.g1();
        } else if (arg1 === 14) {
            this.field_2708 = arg0.g1();
        } else if (arg1 === 16) {
            this.members = true;
        } else if (arg1 === 18) {
            this.field_2692 = arg0.method_69();
        } else if (arg1 === 23) {
            if (this.field_2710 === undefined) {
                this.field_2710 = new ObjWearModels({});
            }
            this.field_2710.method_1995(arg0.gSmart2or4null());
        } else if (arg1 === 24) {
            if (this.field_2710 === undefined) {
                this.field_2710 = new ObjWearModels({});
            }
            this.field_2710.method_1996(arg0.gSmart2or4null());
        } else if (arg1 === 25) {
            if (this.field_2711 === undefined) {
                this.field_2711 = new ObjWearModels({});
            }
            this.field_2711.method_1995(arg0.gSmart2or4null());
        } else if (arg1 === 26) {
            if (this.field_2711 === undefined) {
                this.field_2711 = new ObjWearModels({});
            }
            this.field_2711.method_1996(arg0.gSmart2or4null());
        } else if (arg1 === 27) {
            this.field_2709 = arg0.g1();
        } else if (arg1 >= 30 && arg1 < 35) {
            this.field_2688![arg1 - 30] = arg0.method_315();
        } else if (arg1 >= 35 && arg1 < 40) {
            this.field_2689![arg1 - 35] = arg0.method_315();
        } else if (arg1 === 40) {
            const var1 = arg0.g1();
            this.recol_s = new Array<number>(var1);
            this.recol_d = new Array<number>(var1);
            for (let var2 = 0; var2 < var1; var2++) {
                this.recol_s[var2] = arg0.method_69();
                this.recol_d[var2] = arg0.method_69();
            }
        } else if (arg1 === 41) {
            const var3 = arg0.g1();
            this.field_2597 = new Array<number>(var3);
            this.field_2598 = new Array<number>(var3);
            for (let var4 = 0; var4 < var3; var4++) {
                this.field_2597[var4] = arg0.method_302();
                this.field_2598[var4] = arg0.method_302();
            }
        } else if (arg1 === 42) {
            const var5 = arg0.g1();
            this.field_2595 = new Array<number>(var5);
            for (let var6 = 0; var6 < var5; var6++) {
                this.field_2595[var6] = arg0.method_70();
            }
        } else if (arg1 === 43) {
            this.field_2701 = arg0.g4s();
            this.field_2700 = true;
        } else if (arg1 === 44) {
            const var7 = arg0.method_69();
            let var8 = 0;
            for (let var9 = var7; var9 > 0; var9 = var9 >> 1) {
                var8++;
            }
            this.field_2596 = new Array<number>(var8);
            let var10 = 0;
            for (let var11 = 0; var11 < var8; var11++) {
                if ((var7 & (1 << var11)) > 0) {
                    this.field_2596[var11] = var10++;
                } else {
                    this.field_2596[var11] = -1;
                }
            }
        } else if (arg1 === 45) {
            const var12 = arg0.method_69();
            let var13 = 0;
            for (let var14 = var12; var14 > 0; var14 = var14 >> 1) {
                var13++;
            }
            this.field_2599 = new Array<number>(var13);
            let var15 = 0;
            for (let var16 = 0; var16 < var13; var16++) {
                if ((var12 & (1 << var16)) > 0) {
                    this.field_2599[var16] = var15++;
                } else {
                    this.field_2599[var16] = -1;
                }
            }
        } else if (arg1 === 65) {
            this.field_2698 = true;
        } else if (arg1 === 78) {
            if (this.field_2710 === undefined) {
                this.field_2710 = new ObjWearModels({});
            }
            this.field_2710.method_1997(arg0.gSmart2or4null());
        } else if (arg1 === 79) {
            if (this.field_2711 === undefined) {
                this.field_2711 = new ObjWearModels({});
            }
            this.field_2711.method_1997(arg0.gSmart2or4null());
        } else if (arg1 === 90) {
            if (this.field_2710 === undefined) {
                this.field_2710 = new ObjWearModels({});
            }
            this.field_2710.method_1998(arg0.gSmart2or4null());
        } else if (arg1 === 91) {
            if (this.field_2711 === undefined) {
                this.field_2711 = new ObjWearModels({});
            }
            this.field_2711.method_1998(arg0.gSmart2or4null());
        } else if (arg1 === 92) {
            if (this.field_2710 === undefined) {
                this.field_2710 = new ObjWearModels({});
            }
            this.field_2710.method_1999(arg0.gSmart2or4null());
        } else if (arg1 === 93) {
            if (this.field_2711 === undefined) {
                this.field_2711 = new ObjWearModels({});
            }
            this.field_2711.method_1999(arg0.gSmart2or4null());
        } else if (arg1 === 94) {
            this.field_2702 = arg0.method_69();
        } else if (arg1 === 95) {
            this.field_2705[2] = arg0.method_69();
        } else if (arg1 === 96) {
            this.field_2699 = arg0.g1();
        } else if (arg1 === 97) {
            this.field_2712 = arg0.method_69();
        } else if (arg1 === 98) {
            this.field_2713 = arg0.method_69();
        } else if (arg1 >= 100 && arg1 < 110) {
            if (this.field_2695 === null) {
                this.field_2695 = new Array<number>(10);
                this.field_2696 = new Array<number>(10);
            }
            this.field_2695[arg1 - 100] = arg0.method_69();
            this.field_2696![arg1 - 100] = arg0.method_69();
        } else if (arg1 >= 110 && arg1 <= 112) {
            if (this.resize === null) {
                this.resize = new Float32Array([128, 128, 128]);
            }
            this.resize[arg1 - 110] = arg0.method_69();
        } else if (arg1 === 113) {
            this.field_2605 = arg0.method_70();
        } else if (arg1 === 114) {
            this.field_2606 = arg0.method_70() * 5;
        } else if (arg1 === 115) {
            this.field_2697 = arg0.g1();
        } else if (arg1 === 121) {
            this.field_2714 = arg0.method_69();
        } else if (arg1 === 122) {
            this.field_2715 = arg0.method_69();
        } else if (arg1 === 125) {
            if (this.field_2710 === undefined) {
                this.field_2710 = new ObjWearModels({});
            }
            this.field_2710.getOffset()[0] = arg0.method_70() << MapConstants.field_938;
            this.field_2710.getOffset()[1] = arg0.method_70() << MapConstants.field_938;
            this.field_2710.getOffset()[2] = arg0.method_70() << MapConstants.field_938;
        } else if (arg1 === 126) {
            if (this.field_2711 === undefined) {
                this.field_2711 = new ObjWearModels({});
            }
            this.field_2711.getOffset()[0] = arg0.method_70() << MapConstants.field_938;
            this.field_2711.getOffset()[1] = arg0.method_70() << MapConstants.field_938;
            this.field_2711.getOffset()[2] = arg0.method_70() << MapConstants.field_938;
        } else if (arg1 === 132) {
            const var17 = arg0.g1();
            this.field_2592 = new Array<number>(var17);
            for (let var18 = 0; var18 < var17; var18++) {
                this.field_2592[var18] = arg0.method_69();
            }
        } else if (arg1 === 134) {
            this.field_2703 = arg0.g1();
        } else if (arg1 === 139) {
            this.field_2716 = arg0.method_69();
        } else if (arg1 === 140) {
            this.field_2717 = arg0.method_69();
        } else if (arg1 >= 142 && arg1 < 147) {
            if (this.field_2591 === null) {
                this.field_2591 = new Array<number>(field_5399);
                for (let var19 = 0; var19 < field_5399; var19++) {
                    this.field_2591[var19] = -1;
                }
            }
            this.field_2591[arg1 - 142] = arg0.method_69();
        } else if (arg1 >= 150 && arg1 < 155) {
            if (this.field_2690 === null) {
                this.field_2690 = new Array<number>(field_5400);
                for (let var20 = 0; var20 < field_5400; var20++) {
                    this.field_2690[var20] = -1;
                }
            }
            this.field_2690[arg1 - 150] = arg0.method_69();
        } else if (arg1 === 156) {
            this.field_2609 = false;
        } else if (arg1 === 157) {
            this.field_2693 = true;
        } else if (arg1 === 249) {
            const var21 = arg0.g1();
            if (this.params === null) {
                this.params = {};
            }
            for (let var22 = 0; var22 < var21; var22++) {
                const var23 = arg0.g1() === 1;
                const var24 = arg0.g3();
                if (var23) {
                    this.params[var24] = arg0.method_315();
                } else {
                    this.params[var24] = arg0.g4s();
                }
            }
        }
    }

    // 780 obf: bootstrap.ts._bii
    postDecode(): void {}

    // 780 obf: bootstrap.ts.getParam
    getParam(arg0: number, arg1: string | number): string | number {
        return this.params?.[arg0] ?? arg1;
    }

    // 780 obf: bootstrap.ts._guv
    method_1805(arg0: number, arg1: string | number): string | number {
        return this.params?.[arg0] ?? arg1;
    }

    // 780 obf: bootstrap.ts._krg
    method_2033(arg0: unknown, arg1?: ObjTypeCustomisation): ObjWearModels | null | undefined {
        let var1: ObjWearModels | null | undefined = null;
        if (arg0) {
            if (arg1 !== undefined && arg1.method_2026() !== null) {
                var1 = arg1.method_2026();
            } else {
                var1 = this.method_2026();
            }
        } else if (arg1 !== undefined && arg1.method_2025() !== null) {
            var1 = arg1.method_2025();
        } else {
            var1 = this.method_2025();
        }

        return var1;
    }

    // 780 obf: bootstrap.ts._krh
    method_2034(arg0: number): ObjType | null {
        if (this.field_2695 !== null && arg0 > 1) {
            let var1 = -1;
            for (let var2 = 0; var2 < 10; var2++) {
                if (arg0 >= this.field_2696![var2] && this.field_2696![var2] !== 0) {
                    var1 = this.field_2695[var2];
                }
            }
            if (var1 !== -1) {
                return this.field_2127.list(var1);
            }
        }
        return this;
    }

    // 780 obf: bootstrap.ts._jxm
    method_2035(arg0: unknown, arg1: ObjTypeCustomisation): boolean {
        const var1 = this.method_2033(arg0, arg1);
        if (var1 === null || var1!.getWear1() === -1) {
            return true;
        }
        let var2 = true;
        const var3 = this.field_2127.method_1983();
        if (!var3.method_541(Js5Archive.field_876, var1!.getWear1())) {
            var2 = false;
        }
        if (var1!.getWear2() !== -1 && !var3.method_541(Js5Archive.field_876, var1!.getWear2())) {
            var2 = false;
        }
        if (var1!.getWear3() !== -1 && !var3.method_541(Js5Archive.field_876, var1!.getWear3())) {
            var2 = false;
        }
        return var2;
    }

    // 780 obf: bootstrap.ts._kri
    method_2036(arg0: number): Model | null {
        const var1 = this.field_2127.method_1983().getFile(Js5Archive.field_876, arg0, 0, Js5FetchPriority.field_574, Priority.HIGH);
        if (var1 === null || var1 === undefined) {
            return null;
        }
        const var2 = new Model(var1);
        if (var2.method_1900() < 13) {
            var2.method_1904(2);
        }
        return var2;
    }

    // 780 obf: bootstrap.ts._krj
    method_2037(arg0: Model | null, arg1?: ObjTypeCustomisation): void {
        if (this.recol_s !== null) {
            if (arg1 !== undefined && arg1.method_1491() !== null) {
                (arg0!.method_1906 as (arg0: number[], arg1: unknown) => void)(this.recol_s, arg1.method_1491());
            } else if (this.recol_d !== null) {
                arg0!.method_1906(this.recol_s, this.recol_d);
            }
        }
        if (this.field_2597 !== null) {
            if (arg1 !== undefined && arg1.method_1492() !== null) {
                (arg0!.method_1908 as (arg0: number[], arg1: unknown) => void)(this.field_2597, arg1.method_1492());
            } else if (this.field_2598 !== null) {
                arg0!.method_1908(this.field_2597, this.field_2598);
            }
        }
    }

    // 780 obf: bootstrap.ts._jxo
    method_2038(arg0: unknown, arg1: ObjTypeCustomisation): Model | null {
        const var1 = this.method_2033(arg0, arg1);
        if (var1 === null || var1!.getWear1() === -1) {
            return null;
        }
        let var2: Model | null = null;
        const var3 = this.method_2036(var1!.getWear1());
        if (var3 === null) {
            return null;
        }
        if (var1!.getWear2() !== -1) {
            const var4 = this.method_2036(var1!.getWear2());
            if (var4 === null) {
                return null;
            }
            if (var1!.getWear3() !== -1) {
                const var5 = this.method_2036(var1!.getWear3());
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
        this.method_2037(var2, arg1);
        return var2;
    }

    // 780 obf: bootstrap.ts._jxq
    method_2039(arg0: unknown, arg1: ObjTypeCustomisation): boolean {
        const var1 = this.method_2033(arg0, arg1);
        if (var1 === null || var1!.getHead1() === -1) {
            return true;
        }
        let var2 = true;
        const var3 = this.field_2127.method_1983();
        if (!var3.method_541(Js5Archive.field_876, var1!.getHead1())) {
            var2 = false;
        }
        if (var1!.getHead2() !== -1 && !var3.method_541(Js5Archive.field_876, var1!.getHead2())) {
            var2 = false;
        }
        return var2;
    }

    // 780 obf: bootstrap.ts._jxr
    method_2040(arg0: unknown, arg1: ObjTypeCustomisation): Model | null {
        const var1 = this.method_2033(arg0, arg1);
        if (var1 === null || var1!.getHead1() === -1) {
            return null;
        }
        let var2: Model | null = null;
        const var3 = this.field_2127.method_1983();
        const var4 = this.method_2036(var1!.getHead1());
        if (var1!.getHead2() !== -1) {
            const var5 = this.method_2036(var1!.getHead2());
            var2 = new Model(undefined, [var4, var5]);
        } else {
            var2 = var4;
        }
        this.method_2037(var2, arg1);
        return var2;
    }

    // 780 obf: bootstrap.ts._krk
    method_2041(arg0?: PlayerModel): boolean | undefined {
        if (arg0 !== undefined) {
            if (arg0.method_2042(this.model$1) !== null) {
                return true;
            }
        } else if (this.field_2127.method_2043().find(this.model$1) !== null) {
            return true;
        }

        if (this.field_2127.method_2044().find(this.model$1) !== null) {
            return true;
        }
        const var1 = this.field_2127.method_1983();
        return var1.method_541(Js5Archive.field_876, this.model$1);
    }

    // 780 obf: bootstrap.ts._ccz
    method_887(arg0?: PlayerModel): Model | null {
        let var1 = this.field_2127.method_2044().find(this.myID);
        if (var1 === null) {
            var1 = this.method_2036(this.model$1);
            if (var1 === null) {
                return null;
            }
            if (this.resize !== null) {
                var1.scale(this.resize[0] / 128, this.resize[1] / 128, this.resize[2] / 128);
            }
            if (this.recol_s !== null) {
                if (this.field_2595 !== null) {
                    throw new Error('1035 ' + this.myID);
                } else if (this.recol_d !== null) {
                    var1.method_1906(this.recol_s, this.recol_d);
                }
            }
            if (this.field_2597 !== null && this.field_2598 !== null) {
                var1.method_1908(this.field_2597, this.field_2598);
            }
            this.field_2127.method_2044().put(var1, 1, this.myID);
        }
        if (arg0 !== undefined) {
            const var2 = var1.clone();
            arg0.method_2045(var2);
            return var2;
        }
        return var1;
    }

    // 780 obf: bootstrap.ts._krl
    method_1483(arg0: typeof RT7Core | undefined, arg1?: PlayerModel): ModelRT7 | null {
        let var1: ModelRT7 | null;

        if (arg1 !== undefined) {
            var1 = arg1.method_2042(this.myID);
            if (var1 !== null) {
                return var1;
            }
        } else {
            var1 = this.field_2127.method_2043().find(this.myID);
            if (var1 !== null) {
                return var1;
            }
        }
        const var2 = this.method_887(arg1);
        if (var2 === null) {
            return null;
        }
        var1 = new ModelRT7(var2, undefined, arg0);
        if (arg1 !== undefined) {
            arg1.method_2046(this.myID, var1);
        } else {
            this.field_2127.method_2043().put(var1, 1, this.myID);
        }
        return var1;
    }

    // 780 obf: bootstrap.ts._krn
    method_2047(arg0: number, arg1?: PlayerModel): boolean | null | undefined {
        const var1 = this.method_2034(arg0);
        if (var1 === null) {
            return null;
        }
        return var1.method_2041(arg1);
    }

    // 780 obf: bootstrap.ts._krp
    method_2048(arg0: typeof RT7Core | undefined, arg1: number, arg2?: PlayerModel): ModelRT7 | null {
        const var1 = this.method_2034(arg1);
        if (var1 === null) {
            return null;
        }
        return var1.method_1483(arg0, arg2);
    }

    // 780 obf: bootstrap.ts._krq
    method_2049(arg0: number, arg1?: PlayerModel): Model | null {
        const var1 = this.method_2034(arg0);
        if (var1 === null) {
            return null;
        }
        return var1.method_887(arg1);
    }

    // 780 obf: bootstrap.ts._krs
    method_2050(arg0: ObjType, arg1: ObjType & { field_2688: unknown[]; field_2689: unknown[] }, arg2?: string): undefined {
        this.model$1 = arg0.model$1;
        this.field_2704 = arg0.field_2704;
        this.field_2705 = arg0.field_2705;
        this.field_2706 = arg0.field_2706;
        this.name = arg1.name;
        this.members = arg1.members;
        const var1 = arg2 === undefined;
        const var2 = var1 ? arg0 : arg1;
        this.recol_s = var2.recol_s;
        this.recol_d = var2.recol_d;
        this.field_2595 = var2.field_2595;
        this.field_2597 = var2.field_2597;
        this.field_2598 = var2.field_2598;
        if (var1) {
            this.field_2694 = arg1.field_2694;
            this.field_2691 = true;
            return;
        } else {
            this.field_2694 = 0;
            this.field_2691 = arg1.field_2691;
        }
        this.field_2707 = arg1.field_2707;
        this.field_2708 = arg1.field_2708;
        this.field_2709 = arg1.field_2709;
        this.field_2710 = arg1.field_2710;
        this.field_2711 = arg1.field_2711;
        this.field_2702 = arg1.field_2702;
        this.field_2697 = arg1.field_2697;
        this.field_2688 = arg1.field_2688.slice(0);
        this.field_2689 = arg1.field_2689.slice(0);
        this.field_2689[4] = arg2;
        this.params = arg1.params;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
