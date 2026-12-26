import type { Packet } from '../bytepacking/Packet';
// 822 obf: bootstrap.ut.a
let method_4240: (this: class_145, arg0: Packet) => void;

// 822 obf: bootstrap.ut.e
const field_4611 = 0;
// 822 obf: bootstrap.ut.g
const field_4612 = 1;
// 822 obf: bootstrap.ut.i
const field_4613 = 0;
// 822 obf: bootstrap.ut.j
const field_4614 = 1;
// 822 obf: bootstrap.ut.h
const field_4615 = 2;
// 822 obf: bootstrap.ut.k
const field_4616 = -2;
// 822 obf: bootstrap.ut.d
const field_4617 = -1;
// 822 obf: bootstrap.ut.c
const field_4618 = -1;
// 822 obf: bootstrap.ut.m
const field_4619 = 2048 / (2 * Math.PI);
// 822 obf: bootstrap.ut
export class class_145 {
    // 822 obf: bootstrap.ut._he
    myID: unknown;
    // 822 obf: bootstrap.ut.type
    type: number;
    // 822 obf: bootstrap.ut._iik
    field_720!: number;
    // 822 obf: bootstrap.ut._iin
    field_721!: number;
    // 822 obf: bootstrap.ut._iio
    field_722!: number;
    // 822 obf: bootstrap.ut._iip
    field_723!: number;
    // 822 obf: bootstrap.ut._vl
    field_713: number;
    // 822 obf: bootstrap.ut._iiq
    field_724!: number;
    // 822 obf: bootstrap.ut._iis
    field_725!: number;
    // 822 obf: bootstrap.ut._iev
    field_726: number;
    // 822 obf: bootstrap.ut._iew
    field_727: number | undefined;
    // 822 obf: bootstrap.ut._iex
    field_728: number | undefined;
    // 822 obf: bootstrap.ut._iez
    field_729: number;
    // 822 obf: bootstrap.ut._iit
    field_730!: number;
    // 822 obf: bootstrap.ut._iiu
    field_731!: number;
    // 822 obf: bootstrap.ut._ifb
    field_732: number | undefined;
    // 822 obf: bootstrap.ut._ifd
    field_733: number;
    // 822 obf: bootstrap.ut._iiv
    field_734!: number;
    // 822 obf: bootstrap.ut._iix
    field_735!: number;
    // 822 obf: bootstrap.ut._iff
    field_736: boolean;
    // 822 obf: bootstrap.ut._ifg
    field_737: number | undefined;
    // 822 obf: bootstrap.ut._ifh
    field_738: number;
    // 822 obf: bootstrap.ut._ifj
    field_739: number;
    // 822 obf: bootstrap.ut._hza
    field_740: number;
    // 822 obf: bootstrap.ut._iiz
    field_741: unknown;
    // 822 obf: bootstrap.ut._ija
    field_742!: number;
    // 822 obf: bootstrap.ut._ijc
    field_743!: number;
    // 822 obf: bootstrap.ut._ije
    field_744!: number;
    // 822 obf: bootstrap.ut._ifl
    field_745: number;
    // 822 obf: bootstrap.ut._ifn
    field_746: number;
    // 822 obf: bootstrap.ut._ifo
    field_747: number;
    // 822 obf: bootstrap.ut._ifp
    field_748: boolean;
    // 822 obf: bootstrap.ut.loop
    loop: boolean;
    // 822 obf: bootstrap.ut._ifr
    field_749: number;
    // 822 obf: bootstrap.ut._epe
    field_510: number;
    // 822 obf: bootstrap.ut._ifs
    field_750: number;
    // 822 obf: bootstrap.ut._ifu
    field_751: boolean;
    // 822 obf: bootstrap.ut._ifv
    field_752: number;
    // 822 obf: bootstrap.ut._ifw
    field_753: number;
    // 822 obf: bootstrap.ut._ifx
    field_754: number;
    // 822 obf: bootstrap.ut._ifz
    field_755: number;
    // 822 obf: bootstrap.ut._iga
    field_756: number;
    // 822 obf: bootstrap.ut._igc
    field_757: boolean;
    // 822 obf: bootstrap.ut._igd
    field_758: boolean;
    // 822 obf: bootstrap.ut._igf
    field_759: boolean;
    // 822 obf: bootstrap.ut._igg
    field_760: boolean;
    // 822 obf: bootstrap.ut._igh
    field_761: number[] | undefined;

    // 822 obf: bootstrap.ut.<init>
    constructor(arg0: Packet);
    // 822 obf: bootstrap.ut.<init>
    constructor(arg0?: Packet) {
        if (arg0 === undefined) {
            throw new Error('1021 ');
        }
        this.type = field_4611;

        this.field_713 = field_4613;

        this.field_726 = field_4613;
        this.field_727 = undefined;
        this.field_728 = undefined;
        this.field_729 = 100;

        this.field_732 = undefined;
        this.field_733 = 100;

        this.field_736 = true;
        this.field_737 = undefined;
        this.field_738 = 100;
        this.field_739 = 100;
        this.field_740 = -1;

        this.field_745 = -2;
        this.field_746 = -2;
        this.field_747 = 0;
        this.field_748 = true;
        this.loop = true;
        this.field_749 = -1;
        this.field_510 = -1;
        this.field_750 = 0;
        this.field_751 = true;
        this.field_752 = 0;
        this.field_753 = 0;
        this.field_754 = 0;
        this.field_755 = 0;
        this.field_756 = 0;
        this.field_757 = true;
        this.field_758 = false;
        this.field_759 = true;
        this.field_760 = false;
        this.field_761 = undefined;

        method_4240.call(this, arg0);
    }

    // 822 obf: bootstrap.ut._igi
    method_644(): number {
        return this.field_720;
    }

    // 822 obf: bootstrap.ut._igj
    method_645(): number {
        return this.field_721;
    }

    // 822 obf: bootstrap.ut._igl
    method_646(): number {
        return this.field_722;
    }

    // 822 obf: bootstrap.ut._ign
    method_647(): number {
        return this.field_723;
    }

    // 822 obf: bootstrap.ut._igo
    method_648(): number {
        return this.field_724;
    }

    // 822 obf: bootstrap.ut._igq
    method_649(): number {
        return this.field_725;
    }

    // 822 obf: bootstrap.ut._igr
    method_650(): number {
        return this.field_726;
    }

    // 822 obf: bootstrap.ut._igs
    method_651(): number | undefined {
        return this.field_727;
    }

    // 822 obf: bootstrap.ut._igt
    method_358(): number | undefined {
        return this.field_728;
    }

    // 822 obf: bootstrap.ut._igu
    method_359(): number {
        return this.field_729;
    }

    // 822 obf: bootstrap.ut._igv
    method_652(): number {
        return this.field_730;
    }

    // 822 obf: bootstrap.ut._igx
    method_653(): number {
        return this.field_731;
    }

    // 822 obf: bootstrap.ut._igz
    method_654(): number | undefined {
        return this.field_732;
    }

    // 822 obf: bootstrap.ut._ihb
    method_655(): number {
        return this.field_733;
    }

    // 822 obf: bootstrap.ut._ihd
    method_656(): number {
        return this.field_734;
    }

    // 822 obf: bootstrap.ut._ihf
    method_657(): number {
        return this.field_735;
    }

    // 822 obf: bootstrap.ut._ihg
    method_658(): boolean {
        return this.field_736;
    }

    // 822 obf: bootstrap.ut._ihi
    method_659(): number | undefined {
        return this.field_737;
    }

    // 822 obf: bootstrap.ut._ihj
    method_660(): number {
        return this.field_738;
    }

    // 822 obf: bootstrap.ut._ihl
    method_366(): number {
        return this.field_739;
    }

    // 822 obf: bootstrap.ut._ihn
    method_195(): number {
        return this.field_740;
    }

    // 822 obf: bootstrap.ut._ihp
    method_661(): unknown {
        return this.field_741;
    }

    // 822 obf: bootstrap.ut._ihq
    method_662(): number {
        return this.field_742;
    }

    // 822 obf: bootstrap.ut._ihr
    method_663(): number {
        return this.field_743;
    }

    // 822 obf: bootstrap.ut._iht
    method_664(): number {
        return this.field_744;
    }

    // 822 obf: bootstrap.ut._ihu
    method_665(): number {
        return this.field_747;
    }

    // 822 obf: bootstrap.ut._ihw
    method_666(): boolean {
        return this.field_751;
    }

    // 822 obf: bootstrap.ut._ihy
    method_667(): number {
        return this.field_755;
    }

    // 822 obf: bootstrap.ut._iia
    method_668(): number {
        return this.field_756;
    }

    // 822 obf: bootstrap.ut._iic
    method_669(): number {
        return this.field_752;
    }

    // 822 obf: bootstrap.ut._iie
    method_670(): number {
        return this.field_753;
    }

    // 822 obf: bootstrap.ut._iif
    method_671(): number {
        return this.field_754;
    }

    // 822 obf: bootstrap.ut._iig
    method_672(): boolean {
        return this.field_757;
    }

    // 822 obf: bootstrap.ut._iih
    method_673(): boolean {
        return this.field_760;
    }

    // 822 obf: bootstrap.ut._iij
    method_674(): number[] | undefined {
        return this.field_761;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 822 obf: bootstrap.ut.a
method_4240 = function initializeClass155(this: class_145, arg0: Packet): void {
    while (true) {
        const var1 = arg0.g1();
        if (var1 === 0) {
            break;
        } else if (var1 === 1) {
            this.field_720 = arg0.method_116() / field_4619;
            this.field_721 = arg0.method_116() / field_4619;
            this.field_722 = arg0.method_116() / field_4619;
            this.field_723 = arg0.method_116() / field_4619;
        } else if (var1 === 2) {
            this.field_713 = arg0.g1();
        } else if (var1 === 3) {
            this.field_724 = arg0.g4s();
            this.field_725 = arg0.g4s();
        } else if (var1 === 4) {
            this.field_726 = arg0.g1();
            this.field_727 = arg0.method_131();
        } else if (var1 === 5) {
            this.field_730 = this.field_731 = arg0.method_116();
        } else if (var1 === 6) {
            this.field_734 = arg0.g4s();
            this.field_735 = arg0.g4s();
        } else if (var1 === 7) {
            this.field_741 = arg0.method_116();
            this.field_742 = arg0.method_116();
        } else if (var1 === 8) {
            this.field_743 = arg0.method_116();
            this.field_744 = arg0.method_116();
        } else if (var1 === 9) {
            const var2 = arg0.g1();
            arg0.setPos(arg0.getPos() + var2 * 2);
        } else if (var1 === 10) {
            const var3 = arg0.g1();
            this.field_761 = new Array<number>(var3);
            for (let var4 = 0; var4 < var3; var4++) {
                this.field_761[var4] = arg0.method_116();
            }
        } else if (var1 === 12) {
            this.field_745 = arg0.method_131();
        } else if (var1 === 13) {
            this.field_746 = arg0.method_131();
        } else if (var1 === 14) {
            this.field_747 = arg0.method_116();
        } else if (var1 === 15) {
            this.field_740 = arg0.method_116();
        } else if (var1 === 16) {
            this.field_748 = arg0.g1() === 1;
            this.field_749 = arg0.method_116();
            this.field_510 = arg0.method_116();
            this.loop = arg0.g1() === 1;
        } else if (var1 === 17) {
            arg0.method_116();
        } else if (var1 === 18) {
            this.field_737 = arg0.g4s();
        } else if (var1 === 19) {
            this.field_750 = arg0.g1();
        } else if (var1 === 20) {
            this.field_738 = arg0.g1();
        } else if (var1 === 21) {
            this.field_739 = arg0.g1();
        } else if (var1 === 22) {
            this.field_728 = arg0.g4s();
            if (this.field_728 === -1) {
                this.field_728 = undefined;
            }
        } else if (var1 === 23) {
            this.field_729 = arg0.g1();
        } else if (var1 === 24) {
            this.field_736 = false;
        } else if (var1 === 25) {
            const var5 = arg0.g1();
            arg0.setPos(arg0.getPos() + var5 * 2);
        } else if (var1 === 26) {
            this.field_751 = false;
        } else if (var1 === 27) {
            this.field_732 = arg0.method_116();
        } else if (var1 === 28) {
            this.field_733 = arg0.g1();
        } else if (var1 === 29) {
            if (arg0.g1() === 0) {
                this.field_755 = this.field_756 = arg0.method_572() / field_4619;
            } else {
                this.field_755 = arg0.method_572() / field_4619;
                this.field_756 = arg0.method_572() / field_4619;
            }
        } else if (var1 === 30) {
        } else if (var1 === 31) {
            this.field_730 = arg0.method_116();
            this.field_731 = arg0.method_116();
        } else if (var1 === 32) {
            this.field_757 = false;
        } else if (var1 === 33) {
            this.field_758 = true;
        } else if (var1 === 34) {
            this.field_759 = false;
        } else if (var1 === 35) {
            if (arg0.g1() === 0) {
                this.field_752 = this.field_753 = arg0.method_572() / field_4619;
            } else {
                this.field_752 = arg0.method_572() / field_4619;
                this.field_753 = arg0.method_572() / field_4619;
                this.field_754 = arg0.g1();
            }
        } else if (var1 === 36) {
            this.field_760 = true;
        } else {
            throw new Error('1022 ' + var1);
        }
    }
};
