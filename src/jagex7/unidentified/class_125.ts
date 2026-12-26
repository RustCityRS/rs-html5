import type { Packet } from '../bytepacking/Packet';
// 855 obf: bootstrap.zx.a
let method_4382: (this: class_125, arg0: Packet) => void;

// 855 obf: bootstrap.zx.e
const field_4774 = 0;
// 855 obf: bootstrap.zx.g
const field_4775 = 1;
// 855 obf: bootstrap.zx.i
const field_4776 = 0;
// 855 obf: bootstrap.zx.k
const field_4777 = 1;
// 855 obf: bootstrap.zx.h
const field_4778 = 2;
// 855 obf: bootstrap.zx.m
const field_4779 = -2;
// 855 obf: bootstrap.zx.d
const field_4780 = -1;
// 855 obf: bootstrap.zx.c
const field_4781 = -1;
// 855 obf: bootstrap.zx.j
const field_4782 = 2048 / (2 * Math.PI);
// 855 obf: bootstrap.zx
export class class_125 {
    // 855 obf: bootstrap.zx._he
    myID: unknown;
    // 855 obf: bootstrap.zx.type
    type: number;
    // 855 obf: bootstrap.zx._imd
    field_899!: number;
    // 855 obf: bootstrap.zx._imh
    field_900!: number;
    // 855 obf: bootstrap.zx._imi
    field_901!: number;
    // 855 obf: bootstrap.zx._imk
    field_902!: number;
    // 855 obf: bootstrap.zx._vn
    field_903: number;
    // 855 obf: bootstrap.zx._iml
    field_904!: number;
    // 855 obf: bootstrap.zx._imm
    field_905!: number;
    // 855 obf: bootstrap.zx._iir
    field_906: number;
    // 855 obf: bootstrap.zx._iit
    field_907: number | undefined;
    // 855 obf: bootstrap.zx._iiu
    field_908: number | undefined;
    // 855 obf: bootstrap.zx._iiw
    field_909: number;
    // 855 obf: bootstrap.zx._imo
    field_910!: number;
    // 855 obf: bootstrap.zx._imq
    field_911!: number;
    // 855 obf: bootstrap.zx._iiy
    field_912: number | undefined;
    // 855 obf: bootstrap.zx._ija
    field_913: number;
    // 855 obf: bootstrap.zx._imr
    field_914!: number;
    // 855 obf: bootstrap.zx._ims
    field_915!: number;
    // 855 obf: bootstrap.zx._ijc
    field_916: boolean;
    // 855 obf: bootstrap.zx._ije
    field_917: number | undefined;
    // 855 obf: bootstrap.zx._ijg
    field_918: number;
    // 855 obf: bootstrap.zx._iji
    field_919: number;
    // 855 obf: bootstrap.zx._ijj
    field_920: number;
    // 855 obf: bootstrap.zx._imu
    field_921: unknown;
    // 855 obf: bootstrap.zx._imw
    field_922!: number;
    // 855 obf: bootstrap.zx._imx
    field_923!: number;
    // 855 obf: bootstrap.zx._imy
    field_924!: number;
    // 855 obf: bootstrap.zx._ijl
    field_925: number;
    // 855 obf: bootstrap.zx._ijm
    field_926: number;
    // 855 obf: bootstrap.zx._ijn
    field_927: number;
    // 855 obf: bootstrap.zx._ijp
    field_928: boolean;
    // 855 obf: bootstrap.zx.loop
    loop: boolean;
    // 855 obf: bootstrap.zx._ijq
    field_929: number;
    // 855 obf: bootstrap.zx._elx
    field_809: number;
    // 855 obf: bootstrap.zx._ijr
    field_930: number;
    // 855 obf: bootstrap.zx._ijs
    field_931: boolean;
    // 855 obf: bootstrap.zx._ijt
    field_932: number;
    // 855 obf: bootstrap.zx._iju
    field_933: number;
    // 855 obf: bootstrap.zx._ijw
    field_934: number;
    // 855 obf: bootstrap.zx._ijy
    field_935: number;
    // 855 obf: bootstrap.zx._ijz
    field_936: number;
    // 855 obf: bootstrap.zx._ikb
    field_937: boolean;
    // 855 obf: bootstrap.zx._ikc
    field_938: boolean;
    // 855 obf: bootstrap.zx._ikd
    field_939: boolean;
    // 855 obf: bootstrap.zx._ikf
    field_620: boolean;
    // 855 obf: bootstrap.zx._ikg
    field_940: number[] | undefined;

    // 855 obf: bootstrap.zx.<init>
    constructor(arg0: Packet);
    // 855 obf: bootstrap.zx.<init>
    constructor(arg0?: Packet) {
        if (arg0 === undefined) {
            throw new Error('1076 ');
        }
        this.type = field_4774;

        this.field_903 = field_4776;

        this.field_906 = field_4776;
        this.field_907 = undefined;
        this.field_908 = undefined;
        this.field_909 = 100;

        this.field_912 = undefined;
        this.field_913 = 100;

        this.field_916 = true;
        this.field_917 = undefined;
        this.field_918 = 100;
        this.field_919 = 100;
        this.field_920 = -1;

        this.field_925 = -2;
        this.field_926 = -2;
        this.field_927 = 0;
        this.field_928 = true;
        this.loop = true;
        this.field_929 = -1;
        this.field_809 = -1;
        this.field_930 = 0;
        this.field_931 = true;
        this.field_932 = 0;
        this.field_933 = 0;
        this.field_934 = 0;
        this.field_935 = 0;
        this.field_936 = 0;
        this.field_937 = true;
        this.field_938 = false;
        this.field_939 = true;
        this.field_620 = false;
        this.field_940 = undefined;

        method_4382.call(this, arg0);
    }

    // 855 obf: bootstrap.zx._ikh
    method_811(): number {
        return this.field_899;
    }

    // 855 obf: bootstrap.zx._iki
    method_812(): number {
        return this.field_900;
    }

    // 855 obf: bootstrap.zx._ikj
    method_813(): number {
        return this.field_901;
    }

    // 855 obf: bootstrap.zx._ikl
    method_814(): number {
        return this.field_902;
    }

    // 855 obf: bootstrap.zx._ikm
    method_815(): number {
        return this.field_904;
    }

    // 855 obf: bootstrap.zx._iko
    method_816(): number {
        return this.field_905;
    }

    // 855 obf: bootstrap.zx._ikp
    method_817(): number {
        return this.field_906;
    }

    // 855 obf: bootstrap.zx._ikr
    method_818(): number | undefined {
        return this.field_907;
    }

    // 855 obf: bootstrap.zx._ikt
    method_819(): number | undefined {
        return this.field_908;
    }

    // 855 obf: bootstrap.zx._ikv
    method_820(): number {
        return this.field_909;
    }

    // 855 obf: bootstrap.zx._ikx
    method_821(): number {
        return this.field_910;
    }

    // 855 obf: bootstrap.zx._iky
    method_822(): number {
        return this.field_911;
    }

    // 855 obf: bootstrap.zx._ikz
    method_823(): number | undefined {
        return this.field_912;
    }

    // 855 obf: bootstrap.zx._ila
    method_824(): number {
        return this.field_913;
    }

    // 855 obf: bootstrap.zx._ilb
    method_825(): number {
        return this.field_914;
    }

    // 855 obf: bootstrap.zx._ild
    method_826(): number {
        return this.field_915;
    }

    // 855 obf: bootstrap.zx._ile
    method_827(): boolean {
        return this.field_916;
    }

    // 855 obf: bootstrap.zx._ilg
    method_828(): number | undefined {
        return this.field_917;
    }

    // 855 obf: bootstrap.zx._ilh
    method_829(): number {
        return this.field_918;
    }

    // 855 obf: bootstrap.zx._ili
    method_830(): number {
        return this.field_919;
    }

    // 855 obf: bootstrap.zx._ilk
    method_177(): number {
        return this.field_920;
    }

    // 855 obf: bootstrap.zx._ill
    method_831(): unknown {
        return this.field_921;
    }

    // 855 obf: bootstrap.zx._ilm
    method_832(): number {
        return this.field_922;
    }

    // 855 obf: bootstrap.zx._ilo
    method_833(): number {
        return this.field_923;
    }

    // 855 obf: bootstrap.zx._ilp
    method_834(): number {
        return this.field_924;
    }

    // 855 obf: bootstrap.zx._ilr
    method_835(): number {
        return this.field_927;
    }

    // 855 obf: bootstrap.zx._ils
    method_836(): boolean {
        return this.field_931;
    }

    // 855 obf: bootstrap.zx._ilt
    method_837(): number {
        return this.field_935;
    }

    // 855 obf: bootstrap.zx._ilu
    method_838(): number {
        return this.field_936;
    }

    // 855 obf: bootstrap.zx._ilw
    method_839(): number {
        return this.field_932;
    }

    // 855 obf: bootstrap.zx._ilx
    method_840(): number {
        return this.field_933;
    }

    // 855 obf: bootstrap.zx._ily
    method_841(): number {
        return this.field_934;
    }

    // 855 obf: bootstrap.zx._ilz
    method_842(): boolean {
        return this.field_937;
    }

    // 855 obf: bootstrap.zx._imb
    method_493(): boolean {
        return this.field_620;
    }

    // 855 obf: bootstrap.zx._imc
    method_843(): number[] | undefined {
        return this.field_940;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 855 obf: bootstrap.zx.a
method_4382 = function initializeClass183(this: class_125, arg0: Packet): void {
    while (true) {
        const var1 = arg0.g1();
        if (var1 === 0) {
            break;
        } else if (var1 === 1) {
            this.field_899 = arg0.method_142() / field_4782;
            this.field_900 = arg0.method_142() / field_4782;
            this.field_901 = arg0.method_142() / field_4782;
            this.field_902 = arg0.method_142() / field_4782;
        } else if (var1 === 2) {
            this.field_903 = arg0.g1();
        } else if (var1 === 3) {
            this.field_904 = arg0.g4s();
            this.field_905 = arg0.g4s();
        } else if (var1 === 4) {
            this.field_906 = arg0.g1();
            this.field_907 = arg0.method_145();
        } else if (var1 === 5) {
            this.field_910 = this.field_911 = arg0.method_142();
        } else if (var1 === 6) {
            this.field_914 = arg0.g4s();
            this.field_915 = arg0.g4s();
        } else if (var1 === 7) {
            this.field_921 = arg0.method_142();
            this.field_922 = arg0.method_142();
        } else if (var1 === 8) {
            this.field_923 = arg0.method_142();
            this.field_924 = arg0.method_142();
        } else if (var1 === 9) {
            const var2 = arg0.g1();
            arg0.setPos(arg0.getPos() + var2 * 2);
        } else if (var1 === 10) {
            const var3 = arg0.g1();
            this.field_940 = new Array<number>(var3);
            for (let var4 = 0; var4 < var3; var4++) {
                this.field_940[var4] = arg0.method_142();
            }
        } else if (var1 === 12) {
            this.field_925 = arg0.method_145();
        } else if (var1 === 13) {
            this.field_926 = arg0.method_145();
        } else if (var1 === 14) {
            this.field_927 = arg0.method_142();
        } else if (var1 === 15) {
            this.field_920 = arg0.method_142();
        } else if (var1 === 16) {
            this.field_928 = arg0.g1() === 1;
            this.field_929 = arg0.method_142();
            this.field_809 = arg0.method_142();
            this.loop = arg0.g1() === 1;
        } else if (var1 === 17) {
            arg0.method_142();
        } else if (var1 === 18) {
            this.field_917 = arg0.g4s();
        } else if (var1 === 19) {
            this.field_930 = arg0.g1();
        } else if (var1 === 20) {
            this.field_918 = arg0.g1();
        } else if (var1 === 21) {
            this.field_919 = arg0.g1();
        } else if (var1 === 22) {
            this.field_908 = arg0.g4s();
            if (this.field_908 === -1) {
                this.field_908 = undefined;
            }
        } else if (var1 === 23) {
            this.field_909 = arg0.g1();
        } else if (var1 === 24) {
            this.field_916 = false;
        } else if (var1 === 25) {
            const var5 = arg0.g1();
            arg0.setPos(arg0.getPos() + var5 * 2);
        } else if (var1 === 26) {
            this.field_931 = false;
        } else if (var1 === 27) {
            this.field_912 = arg0.method_142();
        } else if (var1 === 28) {
            this.field_913 = arg0.g1();
        } else if (var1 === 29) {
            if (arg0.g1() === 0) {
                this.field_935 = this.field_936 = arg0.method_647() / field_4782;
            } else {
                this.field_935 = arg0.method_647() / field_4782;
                this.field_936 = arg0.method_647() / field_4782;
            }
        } else if (var1 === 30) {
        } else if (var1 === 31) {
            this.field_910 = arg0.method_142();
            this.field_911 = arg0.method_142();
        } else if (var1 === 32) {
            this.field_937 = false;
        } else if (var1 === 33) {
            this.field_938 = true;
        } else if (var1 === 34) {
            this.field_939 = false;
        } else if (var1 === 35) {
            if (arg0.g1() === 0) {
                this.field_932 = this.field_933 = arg0.method_647() / field_4782;
            } else {
                this.field_932 = arg0.method_647() / field_4782;
                this.field_933 = arg0.method_647() / field_4782;
                this.field_934 = arg0.g1();
            }
        } else if (var1 === 36) {
            this.field_620 = true;
        } else {
            throw new Error('1077 ' + var1);
        }
    }
};
