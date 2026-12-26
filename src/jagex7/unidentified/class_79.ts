import type { Packet } from '../bytepacking/Packet';
// 854 obf: bootstrap.bzs.a
let method_4229: (this: class_79, arg0: Packet) => void;

// 854 obf: bootstrap.bzs.e
const field_4631 = 0;
// 854 obf: bootstrap.bzs.g
const field_4632 = 1;
// 854 obf: bootstrap.bzs.i
const field_4633 = 0;
// 854 obf: bootstrap.bzs.k
const field_4634 = 1;
// 854 obf: bootstrap.bzs.h
const field_4635 = 2;
// 854 obf: bootstrap.bzs.m
const field_4636 = -2;
// 854 obf: bootstrap.bzs.d
const field_4637 = -1;
// 854 obf: bootstrap.bzs.c
const field_4638 = -1;
// 854 obf: bootstrap.bzs.j
const field_4639 = 2048 / (2 * Math.PI);
// 854 obf: bootstrap.bzs
export class class_79 {
    // 854 obf: bootstrap.bzs._hh
    myID: unknown;
    // 854 obf: bootstrap.bzs.type
    type: number;
    // 854 obf: bootstrap.bzs._imd
    field_524!: number;
    // 854 obf: bootstrap.bzs._imi
    field_525!: number;
    // 854 obf: bootstrap.bzs._imj
    field_526!: number;
    // 854 obf: bootstrap.bzs._imk
    field_527!: number;
    // 854 obf: bootstrap.bzs._vs
    field_528: number;
    // 854 obf: bootstrap.bzs._imm
    field_529!: number;
    // 854 obf: bootstrap.bzs._imn
    field_530!: number;
    // 854 obf: bootstrap.bzs._iie
    field_531: number;
    // 854 obf: bootstrap.bzs._iig
    field_532: number | undefined;
    // 854 obf: bootstrap.bzs._iih
    field_533: number | undefined;
    // 854 obf: bootstrap.bzs._iii
    field_534: number;
    // 854 obf: bootstrap.bzs._imo
    field_535!: number;
    // 854 obf: bootstrap.bzs._imq
    field_536!: number;
    // 854 obf: bootstrap.bzs._iij
    field_537: number | undefined;
    // 854 obf: bootstrap.bzs._iil
    field_538: number;
    // 854 obf: bootstrap.bzs._imr
    field_539!: number;
    // 854 obf: bootstrap.bzs._ims
    field_540!: number;
    // 854 obf: bootstrap.bzs._iim
    field_541: boolean;
    // 854 obf: bootstrap.bzs._iin
    field_542: number | undefined;
    // 854 obf: bootstrap.bzs._iip
    field_543: number;
    // 854 obf: bootstrap.bzs._iir
    field_544: number;
    // 854 obf: bootstrap.bzs._iit
    field_545: number;
    // 854 obf: bootstrap.bzs._imt
    field_546: unknown;
    // 854 obf: bootstrap.bzs._imu
    field_547!: number;
    // 854 obf: bootstrap.bzs._imv
    field_548!: number;
    // 854 obf: bootstrap.bzs._imx
    field_549!: number;
    // 854 obf: bootstrap.bzs._iiv
    field_550: number;
    // 854 obf: bootstrap.bzs._iix
    field_551: number;
    // 854 obf: bootstrap.bzs._iiy
    field_552: number;
    // 854 obf: bootstrap.bzs._ija
    field_553: boolean;
    // 854 obf: bootstrap.bzs.loop
    loop: boolean;
    // 854 obf: bootstrap.bzs._ijc
    field_554: number;
    // 854 obf: bootstrap.bzs._emz
    field_555: number;
    // 854 obf: bootstrap.bzs._ije
    field_556: number;
    // 854 obf: bootstrap.bzs._ijf
    field_557: boolean;
    // 854 obf: bootstrap.bzs._ijh
    field_558: number;
    // 854 obf: bootstrap.bzs._iji
    field_559: number;
    // 854 obf: bootstrap.bzs._ijk
    field_560: number;
    // 854 obf: bootstrap.bzs._ijl
    field_561: number;
    // 854 obf: bootstrap.bzs._ijm
    field_562: number;
    // 854 obf: bootstrap.bzs._ijn
    field_563: boolean;
    // 854 obf: bootstrap.bzs._ijp
    field_564: boolean;
    // 854 obf: bootstrap.bzs._ijq
    field_565: boolean;
    // 854 obf: bootstrap.bzs._ijs
    field_566: boolean;
    // 854 obf: bootstrap.bzs._iju
    field_567: number[] | undefined;

    // 854 obf: bootstrap.bzs.<init>
    constructor(arg0: Packet);
    // 854 obf: bootstrap.bzs.<init>
    constructor(arg0?: Packet) {
        if (arg0 === undefined) {
            throw new Error('1285 ');
        }
        this.type = field_4631;

        this.field_528 = field_4633;

        this.field_531 = field_4633;
        this.field_532 = undefined;
        this.field_533 = undefined;
        this.field_534 = 100;

        this.field_537 = undefined;
        this.field_538 = 100;

        this.field_541 = true;
        this.field_542 = undefined;
        this.field_543 = 100;
        this.field_544 = 100;
        this.field_545 = -1;

        this.field_550 = -2;
        this.field_551 = -2;
        this.field_552 = 0;
        this.field_553 = true;
        this.loop = true;
        this.field_554 = -1;
        this.field_555 = -1;
        this.field_556 = 0;
        this.field_557 = true;
        this.field_558 = 0;
        this.field_559 = 0;
        this.field_560 = 0;
        this.field_561 = 0;
        this.field_562 = 0;
        this.field_563 = true;
        this.field_564 = false;
        this.field_565 = true;
        this.field_566 = false;
        this.field_567 = undefined;

        method_4229.call(this, arg0);
    }

    // 854 obf: bootstrap.bzs._ijw
    method_468(): number {
        return this.field_524;
    }

    // 854 obf: bootstrap.bzs._ijy
    method_469(): number {
        return this.field_525;
    }

    // 854 obf: bootstrap.bzs._ijz
    method_470(): number {
        return this.field_526;
    }

    // 854 obf: bootstrap.bzs._ikb
    method_471(): number {
        return this.field_527;
    }

    // 854 obf: bootstrap.bzs._ikd
    method_472(): number {
        return this.field_529;
    }

    // 854 obf: bootstrap.bzs._ike
    method_473(): number {
        return this.field_530;
    }

    // 854 obf: bootstrap.bzs._ikg
    method_474(): number {
        return this.field_531;
    }

    // 854 obf: bootstrap.bzs._ikh
    method_475(): number | undefined {
        return this.field_532;
    }

    // 854 obf: bootstrap.bzs._iki
    method_476(): number | undefined {
        return this.field_533;
    }

    // 854 obf: bootstrap.bzs._ikk
    method_477(): number {
        return this.field_534;
    }

    // 854 obf: bootstrap.bzs._ikm
    method_478(): number {
        return this.field_535;
    }

    // 854 obf: bootstrap.bzs._iko
    method_479(): number {
        return this.field_536;
    }

    // 854 obf: bootstrap.bzs._ikq
    method_480(): number | undefined {
        return this.field_537;
    }

    // 854 obf: bootstrap.bzs._iks
    method_481(): number {
        return this.field_538;
    }

    // 854 obf: bootstrap.bzs._iku
    method_482(): number {
        return this.field_539;
    }

    // 854 obf: bootstrap.bzs._ikv
    method_483(): number {
        return this.field_540;
    }

    // 854 obf: bootstrap.bzs._ikx
    method_484(): boolean {
        return this.field_541;
    }

    // 854 obf: bootstrap.bzs._iky
    method_485(): number | undefined {
        return this.field_542;
    }

    // 854 obf: bootstrap.bzs._ila
    method_486(): number {
        return this.field_543;
    }

    // 854 obf: bootstrap.bzs._ilc
    method_487(): number {
        return this.field_544;
    }

    // 854 obf: bootstrap.bzs._ild
    method_449(): number {
        return this.field_545;
    }

    // 854 obf: bootstrap.bzs._ile
    method_488(): unknown {
        return this.field_546;
    }

    // 854 obf: bootstrap.bzs._ilg
    method_489(): number {
        return this.field_547;
    }

    // 854 obf: bootstrap.bzs._ili
    method_490(): number {
        return this.field_548;
    }

    // 854 obf: bootstrap.bzs._ilj
    method_491(): number {
        return this.field_549;
    }

    // 854 obf: bootstrap.bzs._ill
    method_492(): number {
        return this.field_552;
    }

    // 854 obf: bootstrap.bzs._iln
    method_493(): boolean {
        return this.field_557;
    }

    // 854 obf: bootstrap.bzs._ilp
    method_494(): number {
        return this.field_561;
    }

    // 854 obf: bootstrap.bzs._ilr
    method_495(): number {
        return this.field_562;
    }

    // 854 obf: bootstrap.bzs._ilt
    method_496(): number {
        return this.field_558;
    }

    // 854 obf: bootstrap.bzs._ilv
    method_497(): number {
        return this.field_559;
    }

    // 854 obf: bootstrap.bzs._ilx
    method_498(): number {
        return this.field_560;
    }

    // 854 obf: bootstrap.bzs._ily
    method_499(): boolean {
        return this.field_563;
    }

    // 854 obf: bootstrap.bzs._ima
    method_500(): boolean {
        return this.field_566;
    }

    // 854 obf: bootstrap.bzs._imc
    method_501(): number[] | undefined {
        return this.field_567;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 854 obf: bootstrap.bzs.a
method_4229 = function initializeClass107(this: class_79, arg0: Packet): void {
    while (true) {
        const var1 = arg0.g1();
        if (var1 === 0) {
            break;
        } else if (var1 === 1) {
            this.field_524 = arg0.method_112() / field_4639;
            this.field_525 = arg0.method_112() / field_4639;
            this.field_526 = arg0.method_112() / field_4639;
            this.field_527 = arg0.method_112() / field_4639;
        } else if (var1 === 2) {
            this.field_528 = arg0.g1();
        } else if (var1 === 3) {
            this.field_529 = arg0.g4s();
            this.field_530 = arg0.g4s();
        } else if (var1 === 4) {
            this.field_531 = arg0.g1();
            this.field_532 = arg0.method_113();
        } else if (var1 === 5) {
            this.field_535 = this.field_536 = arg0.method_112();
        } else if (var1 === 6) {
            this.field_539 = arg0.g4s();
            this.field_540 = arg0.g4s();
        } else if (var1 === 7) {
            this.field_546 = arg0.method_112();
            this.field_547 = arg0.method_112();
        } else if (var1 === 8) {
            this.field_548 = arg0.method_112();
            this.field_549 = arg0.method_112();
        } else if (var1 === 9) {
            const var2 = arg0.g1();
            arg0.setPos(arg0.getPos() + var2 * 2);
        } else if (var1 === 10) {
            const var3 = arg0.g1();
            this.field_567 = new Array<number>(var3);
            for (let var4 = 0; var4 < var3; var4++) {
                this.field_567[var4] = arg0.method_112();
            }
        } else if (var1 === 12) {
            this.field_550 = arg0.method_113();
        } else if (var1 === 13) {
            this.field_551 = arg0.method_113();
        } else if (var1 === 14) {
            this.field_552 = arg0.method_112();
        } else if (var1 === 15) {
            this.field_545 = arg0.method_112();
        } else if (var1 === 16) {
            this.field_553 = arg0.g1() === 1;
            this.field_554 = arg0.method_112();
            this.field_555 = arg0.method_112();
            this.loop = arg0.g1() === 1;
        } else if (var1 === 17) {
            arg0.method_112();
        } else if (var1 === 18) {
            this.field_542 = arg0.g4s();
        } else if (var1 === 19) {
            this.field_556 = arg0.g1();
        } else if (var1 === 20) {
            this.field_543 = arg0.g1();
        } else if (var1 === 21) {
            this.field_544 = arg0.g1();
        } else if (var1 === 22) {
            this.field_533 = arg0.g4s();
            if (this.field_533 === -1) {
                this.field_533 = undefined;
            }
        } else if (var1 === 23) {
            this.field_534 = arg0.g1();
        } else if (var1 === 24) {
            this.field_541 = false;
        } else if (var1 === 25) {
            const var5 = arg0.g1();
            arg0.setPos(arg0.getPos() + var5 * 2);
        } else if (var1 === 26) {
            this.field_557 = false;
        } else if (var1 === 27) {
            this.field_537 = arg0.method_112();
        } else if (var1 === 28) {
            this.field_538 = arg0.g1();
        } else if (var1 === 29) {
            if (arg0.g1() === 0) {
                this.field_561 = this.field_562 = arg0.method_163() / field_4639;
            } else {
                this.field_561 = arg0.method_163() / field_4639;
                this.field_562 = arg0.method_163() / field_4639;
            }
        } else if (var1 === 30) {
        } else if (var1 === 31) {
            this.field_535 = arg0.method_112();
            this.field_536 = arg0.method_112();
        } else if (var1 === 32) {
            this.field_563 = false;
        } else if (var1 === 33) {
            this.field_564 = true;
        } else if (var1 === 34) {
            this.field_565 = false;
        } else if (var1 === 35) {
            if (arg0.g1() === 0) {
                this.field_558 = this.field_559 = arg0.method_163() / field_4639;
            } else {
                this.field_558 = arg0.method_163() / field_4639;
                this.field_559 = arg0.method_163() / field_4639;
                this.field_560 = arg0.g1();
            }
        } else if (var1 === 36) {
            this.field_566 = true;
        } else {
            throw new Error('1286 ' + var1);
        }
    }
};
