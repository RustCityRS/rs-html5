import type { Packet } from '../bytepacking/Packet';
// 780 obf: bootstrap.bug.a
let method_4206: (this: class_85, arg0: Packet) => void;

// 780 obf: bootstrap.bug.e
const field_4685 = 0;
// 780 obf: bootstrap.bug.f
const field_4686 = 1;
// 780 obf: bootstrap.bug.h
const field_4687 = 0;
// 780 obf: bootstrap.bug.i
const field_4688 = 1;
// 780 obf: bootstrap.bug.g
const field_4689 = 2;
// 780 obf: bootstrap.bug.j
const field_4690 = -2;
// 780 obf: bootstrap.bug.d
const field_4691 = -1;
// 780 obf: bootstrap.bug.c
const field_4692 = -1;
// 780 obf: bootstrap.bug.k
const field_4693 = 2048 / (2 * Math.PI);
// 780 obf: bootstrap.bug
export class class_85 {
    // 780 obf: bootstrap.bug._gv
    myID: unknown;
    // 780 obf: bootstrap.bug.type
    type: number;
    // 780 obf: bootstrap.bug._ibt
    field_972!: number;
    // 780 obf: bootstrap.bug._ibv
    field_973!: number;
    // 780 obf: bootstrap.bug._ibw
    field_974!: number;
    // 780 obf: bootstrap.bug._iby
    field_975!: number;
    // 780 obf: bootstrap.bug._vl
    field_965: number;
    // 780 obf: bootstrap.bug._ica
    field_414!: number;
    // 780 obf: bootstrap.bug._icc
    field_415!: number;
    // 780 obf: bootstrap.bug._hxv
    field_976: number;
    // 780 obf: bootstrap.bug._hxx
    field_977: number | undefined;
    // 780 obf: bootstrap.bug._hxy
    field_416: number | undefined;
    // 780 obf: bootstrap.bug._hya
    field_417: number;
    // 780 obf: bootstrap.bug._ice
    field_420!: number;
    // 780 obf: bootstrap.bug._icf
    field_421!: number;
    // 780 obf: bootstrap.bug._hyb
    field_422: number | undefined;
    // 780 obf: bootstrap.bug._hyd
    field_423: number;
    // 780 obf: bootstrap.bug._icg
    field_978!: number;
    // 780 obf: bootstrap.bug._ich
    field_979!: number;
    // 780 obf: bootstrap.bug._hyf
    field_980: boolean;
    // 780 obf: bootstrap.bug._hyg
    field_981: number | undefined;
    // 780 obf: bootstrap.bug._hyh
    field_982: number;
    // 780 obf: bootstrap.bug._hyj
    field_429: number;
    // 780 obf: bootstrap.bug._hsv
    field_983: number;
    // 780 obf: bootstrap.bug._icj
    field_412: unknown;
    // 780 obf: bootstrap.bug._ick
    field_413!: number;
    // 780 obf: bootstrap.bug._icl
    field_984!: number;
    // 780 obf: bootstrap.bug._icm
    field_985!: number;
    // 780 obf: bootstrap.bug._hyl
    field_986: number;
    // 780 obf: bootstrap.bug._hyn
    field_987: number;
    // 780 obf: bootstrap.bug._hyp
    field_411: number;
    // 780 obf: bootstrap.bug._hyq
    field_988: boolean;
    // 780 obf: bootstrap.bug.loop
    loop: boolean;
    // 780 obf: bootstrap.bug._hys
    field_989: number;
    // 780 obf: bootstrap.bug._ekq
    field_823: number;
    // 780 obf: bootstrap.bug._hyu
    field_990: number;
    // 780 obf: bootstrap.bug._hyv
    field_991: boolean;
    // 780 obf: bootstrap.bug._hyx
    field_435: number;
    // 780 obf: bootstrap.bug._hyy
    field_436: number;
    // 780 obf: bootstrap.bug._hyz
    field_437: number;
    // 780 obf: bootstrap.bug._hzb
    field_433: number;
    // 780 obf: bootstrap.bug._hzc
    field_434: number;
    // 780 obf: bootstrap.bug._hze
    field_992: boolean;
    // 780 obf: bootstrap.bug._hzf
    field_993: boolean;
    // 780 obf: bootstrap.bug._hzh
    field_994: boolean;
    // 780 obf: bootstrap.bug._hzj
    field_432: boolean;
    // 780 obf: bootstrap.bug._hzl
    field_404: number[] | undefined;

    // 780 obf: bootstrap.bug.<init>
    constructor(arg0: Packet);
    // 780 obf: bootstrap.bug.<init>
    constructor(arg0?: Packet) {
        if (arg0 === undefined) {
            throw new Error('899 ');
        }
        this.type = field_4685;

        this.field_965 = field_4687;

        this.field_976 = field_4687;
        this.field_977 = undefined;
        this.field_416 = undefined;
        this.field_417 = 100;

        this.field_422 = undefined;
        this.field_423 = 100;

        this.field_980 = true;
        this.field_981 = undefined;
        this.field_982 = 100;
        this.field_429 = 100;
        this.field_983 = -1;

        this.field_986 = -2;
        this.field_987 = -2;
        this.field_411 = 0;
        this.field_988 = true;
        this.loop = true;
        this.field_989 = -1;
        this.field_823 = -1;
        this.field_990 = 0;
        this.field_991 = true;
        this.field_435 = 0;
        this.field_436 = 0;
        this.field_437 = 0;
        this.field_433 = 0;
        this.field_434 = 0;
        this.field_992 = true;
        this.field_993 = false;
        this.field_994 = true;
        this.field_432 = false;
        this.field_404 = undefined;

        method_4206.call(this, arg0);
    }

    // 780 obf: bootstrap.bug._hzn
    method_788(): number {
        return this.field_972;
    }

    // 780 obf: bootstrap.bug._hzo
    method_789(): number {
        return this.field_973;
    }

    // 780 obf: bootstrap.bug._hzp
    method_790(): number {
        return this.field_974;
    }

    // 780 obf: bootstrap.bug._hzq
    method_791(): number {
        return this.field_975;
    }

    // 780 obf: bootstrap.bug._hzs
    method_792(): number {
        return this.field_414;
    }

    // 780 obf: bootstrap.bug._hzt
    method_793(): number {
        return this.field_415;
    }

    // 780 obf: bootstrap.bug._hzv
    method_794(): number {
        return this.field_976;
    }

    // 780 obf: bootstrap.bug._hzx
    method_795(): number | undefined {
        return this.field_977;
    }

    // 780 obf: bootstrap.bug._hzy
    method_189(): number | undefined {
        return this.field_416;
    }

    // 780 obf: bootstrap.bug._iaa
    method_190(): number {
        return this.field_417;
    }

    // 780 obf: bootstrap.bug._iab
    method_196(): number {
        return this.field_420;
    }

    // 780 obf: bootstrap.bug._iad
    method_197(): number {
        return this.field_421;
    }

    // 780 obf: bootstrap.bug._iae
    method_194(): number | undefined {
        return this.field_422;
    }

    // 780 obf: bootstrap.bug._iag
    method_195(): number {
        return this.field_423;
    }

    // 780 obf: bootstrap.bug._iai
    method_796(): number {
        return this.field_978;
    }

    // 780 obf: bootstrap.bug._iak
    method_797(): number {
        return this.field_979;
    }

    // 780 obf: bootstrap.bug._iam
    method_798(): boolean {
        return this.field_980;
    }

    // 780 obf: bootstrap.bug._iao
    method_799(): number | undefined {
        return this.field_981;
    }

    // 780 obf: bootstrap.bug._iaq
    method_800(): number {
        return this.field_982;
    }

    // 780 obf: bootstrap.bug._ias
    method_202(): number {
        return this.field_429;
    }

    // 780 obf: bootstrap.bug._iat
    method_801(): number {
        return this.field_983;
    }

    // 780 obf: bootstrap.bug._iav
    method_802(): unknown {
        return this.field_412;
    }

    // 780 obf: bootstrap.bug._iaw
    method_803(): number {
        return this.field_413;
    }

    // 780 obf: bootstrap.bug._iay
    method_804(): number {
        return this.field_984;
    }

    // 780 obf: bootstrap.bug._iba
    method_805(): number {
        return this.field_985;
    }

    // 780 obf: bootstrap.bug._ibc
    method_806(): number {
        return this.field_411;
    }

    // 780 obf: bootstrap.bug._ibe
    method_807(): boolean {
        return this.field_991;
    }

    // 780 obf: bootstrap.bug._ibg
    method_808(): number {
        return this.field_433;
    }

    // 780 obf: bootstrap.bug._ibi
    method_809(): number {
        return this.field_434;
    }

    // 780 obf: bootstrap.bug._ibj
    method_810(): number {
        return this.field_435;
    }

    // 780 obf: bootstrap.bug._ibl
    method_811(): number {
        return this.field_436;
    }

    // 780 obf: bootstrap.bug._ibm
    method_812(): number {
        return this.field_437;
    }

    // 780 obf: bootstrap.bug._ibo
    method_813(): boolean {
        return this.field_992;
    }

    // 780 obf: bootstrap.bug._ibp
    method_814(): boolean {
        return this.field_432;
    }

    // 780 obf: bootstrap.bug._ibr
    method_815(): number[] | undefined {
        return this.field_404;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 780 obf: bootstrap.bug.a
method_4206 = function initializeClass179(this: class_85, arg0: Packet): void {
    while (true) {
        const var1 = arg0.g1();
        if (var1 === 0) {
            break;
        } else if (var1 === 1) {
            this.field_972 = arg0.method_69() / field_4693;
            this.field_973 = arg0.method_69() / field_4693;
            this.field_974 = arg0.method_69() / field_4693;
            this.field_975 = arg0.method_69() / field_4693;
        } else if (var1 === 2) {
            this.field_965 = arg0.g1();
        } else if (var1 === 3) {
            this.field_414 = arg0.g4s();
            this.field_415 = arg0.g4s();
        } else if (var1 === 4) {
            this.field_976 = arg0.g1();
            this.field_977 = arg0.method_70();
        } else if (var1 === 5) {
            this.field_420 = this.field_421 = arg0.method_69();
        } else if (var1 === 6) {
            this.field_978 = arg0.g4s();
            this.field_979 = arg0.g4s();
        } else if (var1 === 7) {
            this.field_412 = arg0.method_69();
            this.field_413 = arg0.method_69();
        } else if (var1 === 8) {
            this.field_984 = arg0.method_69();
            this.field_985 = arg0.method_69();
        } else if (var1 === 9) {
            const var2 = arg0.g1();
            arg0.setPos(arg0.getPos() + var2 * 2);
        } else if (var1 === 10) {
            const var3 = arg0.g1();
            this.field_404 = new Array<number>(var3);
            for (let var4 = 0; var4 < var3; var4++) {
                this.field_404[var4] = arg0.method_69();
            }
        } else if (var1 === 12) {
            this.field_986 = arg0.method_70();
        } else if (var1 === 13) {
            this.field_987 = arg0.method_70();
        } else if (var1 === 14) {
            this.field_411 = arg0.method_69();
        } else if (var1 === 15) {
            this.field_983 = arg0.method_69();
        } else if (var1 === 16) {
            this.field_988 = arg0.g1() === 1;
            this.field_989 = arg0.method_69();
            this.field_823 = arg0.method_69();
            this.loop = arg0.g1() === 1;
        } else if (var1 === 17) {
            arg0.method_69();
        } else if (var1 === 18) {
            this.field_981 = arg0.g4s();
        } else if (var1 === 19) {
            this.field_990 = arg0.g1();
        } else if (var1 === 20) {
            this.field_982 = arg0.g1();
        } else if (var1 === 21) {
            this.field_429 = arg0.g1();
        } else if (var1 === 22) {
            this.field_416 = arg0.g4s();
            if (this.field_416 === -1) {
                this.field_416 = undefined;
            }
        } else if (var1 === 23) {
            this.field_417 = arg0.g1();
        } else if (var1 === 24) {
            this.field_980 = false;
        } else if (var1 === 25) {
            const var5 = arg0.g1();
            arg0.setPos(arg0.getPos() + var5 * 2);
        } else if (var1 === 26) {
            this.field_991 = false;
        } else if (var1 === 27) {
            this.field_422 = arg0.method_69();
        } else if (var1 === 28) {
            this.field_423 = arg0.g1();
        } else if (var1 === 29) {
            if (arg0.g1() === 0) {
                this.field_433 = this.field_434 = arg0.method_302() / field_4693;
            } else {
                this.field_433 = arg0.method_302() / field_4693;
                this.field_434 = arg0.method_302() / field_4693;
            }
        } else if (var1 === 30) {
        } else if (var1 === 31) {
            this.field_420 = arg0.method_69();
            this.field_421 = arg0.method_69();
        } else if (var1 === 32) {
            this.field_992 = false;
        } else if (var1 === 33) {
            this.field_993 = true;
        } else if (var1 === 34) {
            this.field_994 = false;
        } else if (var1 === 35) {
            if (arg0.g1() === 0) {
                this.field_435 = this.field_436 = arg0.method_302() / field_4693;
            } else {
                this.field_435 = arg0.method_302() / field_4693;
                this.field_436 = arg0.method_302() / field_4693;
                this.field_437 = arg0.g1();
            }
        } else if (var1 === 36) {
            this.field_432 = true;
        } else {
            throw new Error('900 ' + var1);
        }
    }
};
