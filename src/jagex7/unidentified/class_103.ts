import type { Packet } from '../bytepacking/Packet';
// 789 obf: bootstrap.bvq.a
let method_4288: (this: class_103, arg0: Packet) => void;

// 789 obf: bootstrap.bvq.e
const field_4723 = 0;
// 789 obf: bootstrap.bvq.f
const field_4724 = 1;
// 789 obf: bootstrap.bvq.h
const field_4725 = 0;
// 789 obf: bootstrap.bvq.i
const field_4726 = 1;
// 789 obf: bootstrap.bvq.g
const field_4727 = 2;
// 789 obf: bootstrap.bvq.j
const field_4728 = -2;
// 789 obf: bootstrap.bvq.d
const field_4729 = -1;
// 789 obf: bootstrap.bvq.c
const field_4730 = -1;
// 789 obf: bootstrap.bvq.k
const field_4731 = 2048 / (2 * Math.PI);
// 789 obf: bootstrap.bvq
export class class_103 {
    // 789 obf: bootstrap.bvq._hc
    myID: unknown;
    // 789 obf: bootstrap.bvq.type
    type: number;
    // 789 obf: bootstrap.bvq._ide
    field_904!: number;
    // 789 obf: bootstrap.bvq._idg
    field_905!: number;
    // 789 obf: bootstrap.bvq._idh
    field_906!: number;
    // 789 obf: bootstrap.bvq._idi
    field_907!: number;
    // 789 obf: bootstrap.bvq._vd
    field_897: number;
    // 789 obf: bootstrap.bvq._idj
    field_799!: number;
    // 789 obf: bootstrap.bvq._idl
    field_800!: number;
    // 789 obf: bootstrap.bvq._hzz
    field_908: number;
    // 789 obf: bootstrap.bvq._iab
    field_909: number | undefined;
    // 789 obf: bootstrap.bvq._iac
    field_801: number | undefined;
    // 789 obf: bootstrap.bvq._iad
    field_802: number;
    // 789 obf: bootstrap.bvq._idn
    field_805!: number;
    // 789 obf: bootstrap.bvq._idp
    field_806!: number;
    // 789 obf: bootstrap.bvq._iaf
    field_807: number | undefined;
    // 789 obf: bootstrap.bvq._iag
    field_808: number;
    // 789 obf: bootstrap.bvq._idq
    field_910!: number;
    // 789 obf: bootstrap.bvq._idu
    field_911!: number;
    // 789 obf: bootstrap.bvq._iah
    field_912: boolean;
    // 789 obf: bootstrap.bvq._iaj
    field_913: number | undefined;
    // 789 obf: bootstrap.bvq._iak
    field_914: number;
    // 789 obf: bootstrap.bvq._iam
    field_814: number;
    // 789 obf: bootstrap.bvq._hup
    field_915: number;
    // 789 obf: bootstrap.bvq._idw
    field_797: unknown;
    // 789 obf: bootstrap.bvq._idz
    field_798!: number;
    // 789 obf: bootstrap.bvq._iea
    field_916!: number;
    // 789 obf: bootstrap.bvq._iec
    field_917!: number;
    // 789 obf: bootstrap.bvq._ian
    field_918: number;
    // 789 obf: bootstrap.bvq._iao
    field_919: number;
    // 789 obf: bootstrap.bvq._iap
    field_796: number;
    // 789 obf: bootstrap.bvq._iaq
    field_920: boolean;
    // 789 obf: bootstrap.bvq.loop
    loop: boolean;
    // 789 obf: bootstrap.bvq._iar
    field_921: number;
    // 789 obf: bootstrap.bvq._emi
    field_712: number;
    // 789 obf: bootstrap.bvq._ias
    field_922: number;
    // 789 obf: bootstrap.bvq._iau
    field_923: boolean;
    // 789 obf: bootstrap.bvq._iav
    field_819: number;
    // 789 obf: bootstrap.bvq._iax
    field_820: number;
    // 789 obf: bootstrap.bvq._iaz
    field_821: number;
    // 789 obf: bootstrap.bvq._iba
    field_817: number;
    // 789 obf: bootstrap.bvq._ibb
    field_818: number;
    // 789 obf: bootstrap.bvq._ibc
    field_924: boolean;
    // 789 obf: bootstrap.bvq._ibd
    field_925: boolean;
    // 789 obf: bootstrap.bvq._ibe
    field_926: boolean;
    // 789 obf: bootstrap.bvq._ibf
    field_787: boolean;
    // 789 obf: bootstrap.bvq._ibg
    field_789: number[] | undefined;

    // 789 obf: bootstrap.bvq.<init>
    constructor(arg0: Packet);
    // 789 obf: bootstrap.bvq.<init>
    constructor(arg0?: Packet) {
        if (arg0 === undefined) {
            throw new Error('713 ');
        }
        this.type = field_4723;

        this.field_897 = field_4725;

        this.field_908 = field_4725;
        this.field_909 = undefined;
        this.field_801 = undefined;
        this.field_802 = 100;

        this.field_807 = undefined;
        this.field_808 = 100;

        this.field_912 = true;
        this.field_913 = undefined;
        this.field_914 = 100;
        this.field_814 = 100;
        this.field_915 = -1;

        this.field_918 = -2;
        this.field_919 = -2;
        this.field_796 = 0;
        this.field_920 = true;
        this.loop = true;
        this.field_921 = -1;
        this.field_712 = -1;
        this.field_922 = 0;
        this.field_923 = true;
        this.field_819 = 0;
        this.field_820 = 0;
        this.field_821 = 0;
        this.field_817 = 0;
        this.field_818 = 0;
        this.field_924 = true;
        this.field_925 = false;
        this.field_926 = true;
        this.field_787 = false;
        this.field_789 = undefined;

        method_4288.call(this, arg0);
    }

    // 789 obf: bootstrap.bvq._ibh
    method_888(): number {
        return this.field_904;
    }

    // 789 obf: bootstrap.bvq._ibi
    method_889(): number {
        return this.field_905;
    }

    // 789 obf: bootstrap.bvq._ibk
    method_890(): number {
        return this.field_906;
    }

    // 789 obf: bootstrap.bvq._ibl
    method_891(): number {
        return this.field_907;
    }

    // 789 obf: bootstrap.bvq._ibn
    method_892(): number {
        return this.field_799;
    }

    // 789 obf: bootstrap.bvq._ibp
    method_893(): number {
        return this.field_800;
    }

    // 789 obf: bootstrap.bvq._ibq
    method_894(): number {
        return this.field_908;
    }

    // 789 obf: bootstrap.bvq._ibr
    method_895(): number | undefined {
        return this.field_909;
    }

    // 789 obf: bootstrap.bvq._ibs
    method_750(): number | undefined {
        return this.field_801;
    }

    // 789 obf: bootstrap.bvq._ibu
    method_751(): number {
        return this.field_802;
    }

    // 789 obf: bootstrap.bvq._ibv
    method_757(): number {
        return this.field_805;
    }

    // 789 obf: bootstrap.bvq._ibw
    method_758(): number {
        return this.field_806;
    }

    // 789 obf: bootstrap.bvq._iby
    method_755(): number | undefined {
        return this.field_807;
    }

    // 789 obf: bootstrap.bvq._ica
    method_756(): number {
        return this.field_808;
    }

    // 789 obf: bootstrap.bvq._icc
    method_896(): number {
        return this.field_910;
    }

    // 789 obf: bootstrap.bvq._icd
    method_897(): number {
        return this.field_911;
    }

    // 789 obf: bootstrap.bvq._ice
    method_898(): boolean {
        return this.field_912;
    }

    // 789 obf: bootstrap.bvq._icg
    method_899(): number | undefined {
        return this.field_913;
    }

    // 789 obf: bootstrap.bvq._ici
    method_900(): number {
        return this.field_914;
    }

    // 789 obf: bootstrap.bvq._ick
    method_762(): number {
        return this.field_814;
    }

    // 789 obf: bootstrap.bvq._icm
    method_141(): number {
        return this.field_915;
    }

    // 789 obf: bootstrap.bvq._icn
    method_901(): unknown {
        return this.field_797;
    }

    // 789 obf: bootstrap.bvq._ico
    method_902(): number {
        return this.field_798;
    }

    // 789 obf: bootstrap.bvq._icp
    method_903(): number {
        return this.field_916;
    }

    // 789 obf: bootstrap.bvq._icr
    method_904(): number {
        return this.field_917;
    }

    // 789 obf: bootstrap.bvq._ics
    method_747(): number {
        return this.field_796;
    }

    // 789 obf: bootstrap.bvq._ict
    method_905(): boolean {
        return this.field_923;
    }

    // 789 obf: bootstrap.bvq._icu
    method_906(): number {
        return this.field_817;
    }

    // 789 obf: bootstrap.bvq._icv
    method_907(): number {
        return this.field_818;
    }

    // 789 obf: bootstrap.bvq._icw
    method_908(): number {
        return this.field_819;
    }

    // 789 obf: bootstrap.bvq._icx
    method_909(): number {
        return this.field_820;
    }

    // 789 obf: bootstrap.bvq._icy
    method_910(): number {
        return this.field_821;
    }

    // 789 obf: bootstrap.bvq._ida
    method_911(): boolean {
        return this.field_924;
    }

    // 789 obf: bootstrap.bvq._idb
    method_740(): boolean {
        return this.field_787;
    }

    // 789 obf: bootstrap.bvq._idd
    method_912(): number[] | undefined {
        return this.field_789;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 789 obf: bootstrap.bvq.a
method_4288 = function initializeClass176(this: class_103, arg0: Packet): void {
    while (true) {
        const var1 = arg0.g1();
        if (var1 === 0) {
            break;
        } else if (var1 === 1) {
            this.field_904 = arg0.method_46() / field_4731;
            this.field_905 = arg0.method_46() / field_4731;
            this.field_906 = arg0.method_46() / field_4731;
            this.field_907 = arg0.method_46() / field_4731;
        } else if (var1 === 2) {
            this.field_897 = arg0.g1();
        } else if (var1 === 3) {
            this.field_799 = arg0.g4s();
            this.field_800 = arg0.g4s();
        } else if (var1 === 4) {
            this.field_908 = arg0.g1();
            this.field_909 = arg0.method_48();
        } else if (var1 === 5) {
            this.field_805 = this.field_806 = arg0.method_46();
        } else if (var1 === 6) {
            this.field_910 = arg0.g4s();
            this.field_911 = arg0.g4s();
        } else if (var1 === 7) {
            this.field_797 = arg0.method_46();
            this.field_798 = arg0.method_46();
        } else if (var1 === 8) {
            this.field_916 = arg0.method_46();
            this.field_917 = arg0.method_46();
        } else if (var1 === 9) {
            const var2 = arg0.g1();
            arg0.setPos(arg0.getPos() + var2 * 2);
        } else if (var1 === 10) {
            const var3 = arg0.g1();
            this.field_789 = new Array<number>(var3);
            for (let var4 = 0; var4 < var3; var4++) {
                this.field_789[var4] = arg0.method_46();
            }
        } else if (var1 === 12) {
            this.field_918 = arg0.method_48();
        } else if (var1 === 13) {
            this.field_919 = arg0.method_48();
        } else if (var1 === 14) {
            this.field_796 = arg0.method_46();
        } else if (var1 === 15) {
            this.field_915 = arg0.method_46();
        } else if (var1 === 16) {
            this.field_920 = arg0.g1() === 1;
            this.field_921 = arg0.method_46();
            this.field_712 = arg0.method_46();
            this.loop = arg0.g1() === 1;
        } else if (var1 === 17) {
            arg0.method_46();
        } else if (var1 === 18) {
            this.field_913 = arg0.g4s();
        } else if (var1 === 19) {
            this.field_922 = arg0.g1();
        } else if (var1 === 20) {
            this.field_914 = arg0.g1();
        } else if (var1 === 21) {
            this.field_814 = arg0.g1();
        } else if (var1 === 22) {
            this.field_801 = arg0.g4s();
            if (this.field_801 === -1) {
                this.field_801 = undefined;
            }
        } else if (var1 === 23) {
            this.field_802 = arg0.g1();
        } else if (var1 === 24) {
            this.field_912 = false;
        } else if (var1 === 25) {
            const var5 = arg0.g1();
            arg0.setPos(arg0.getPos() + var5 * 2);
        } else if (var1 === 26) {
            this.field_923 = false;
        } else if (var1 === 27) {
            this.field_807 = arg0.method_46();
        } else if (var1 === 28) {
            this.field_808 = arg0.g1();
        } else if (var1 === 29) {
            if (arg0.g1() === 0) {
                this.field_817 = this.field_818 = arg0.method_292() / field_4731;
            } else {
                this.field_817 = arg0.method_292() / field_4731;
                this.field_818 = arg0.method_292() / field_4731;
            }
        } else if (var1 === 30) {
        } else if (var1 === 31) {
            this.field_805 = arg0.method_46();
            this.field_806 = arg0.method_46();
        } else if (var1 === 32) {
            this.field_924 = false;
        } else if (var1 === 33) {
            this.field_925 = true;
        } else if (var1 === 34) {
            this.field_926 = false;
        } else if (var1 === 35) {
            if (arg0.g1() === 0) {
                this.field_819 = this.field_820 = arg0.method_292() / field_4731;
            } else {
                this.field_819 = arg0.method_292() / field_4731;
                this.field_820 = arg0.method_292() / field_4731;
                this.field_821 = arg0.g1();
            }
        } else if (var1 === 36) {
            this.field_787 = true;
        } else {
            throw new Error('714 ' + var1);
        }
    }
};
