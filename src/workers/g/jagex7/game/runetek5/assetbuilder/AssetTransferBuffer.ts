import { Packet } from '../../../bytepacking/Packet';
// 783 obf: g.fso.i

// 783 obf: g.fso.j
const field_9451 = new Packet(10240);
// 783 obf: g.fso.a
const field_9452 = 1048576;
// 783 obf: g.fso.c
const field_9453 = 4;
// 783 obf: g.fso.e
const field_9454 = 2;
// 783 obf: g.fso.g
const field_9455 = new Array<Packet | undefined>(10);
// 783 obf: g.fso.h
let field_9456 = 0;
// 783 obf: g.fso.d
let field_9457 = 0;

// 783 obf: g.fso.k
const method_7052 = () => {
    if (field_9456 === 0) {
        field_9457++;
        return new Packet(field_9452);
    } else {
        return field_9455[--field_9456];
    }
};

// 783 obf: g.fso.l
const method_7053 = (arg0: Packet | undefined): void => {
    field_9455[field_9456++] = arg0;
};
// 783 obf: g.fso
export class AssetTransferBuffer {
    // 783 obf: g.fso._lnh
    private readonly method_6773: unknown;
    // 783 obf: g.fso._lnj
    private readonly field_8875: (Packet | undefined)[];
    // 783 obf: g.fso._lnl
    private field_8876: number;
    // 783 obf: g.fso._lnn
    private field_8877: number;
    // 783 obf: g.fso._lnq
    private field_8878: boolean;
    // 783 obf: g.fso._lns
    private field_8879: number;
    // 783 obf: g.fso._lnt
    private field_8880: number;
    // 783 obf: g.fso._lnv
    private field_8881: number | undefined;
    // 783 obf: g.fso._lnw
    private field_8882: Packet | undefined;
    // 783 obf: g.fso._lnx
    private readonly field_8883: Packet[];
    // 783 obf: g.fso._lnz
    private field_8884: number;
    // 783 obf: g.fso._lou
    private field_8885: Packet | undefined;

    // 783 obf: g.fso.<init>
    constructor(arg0: unknown) {
        this.method_6773 = arg0;
        this.field_8875 = new Array<Packet | undefined>(10);
        this.field_8876 = 0;
        this.field_8877 = 0;
        this.method_6767();
        this.method_6768();
        this.field_8878 = false;
        this.field_8879 = 0;
        this.field_8880 = 0;
        this.field_8881 = undefined;
        this.field_8882 = undefined;
        this.field_8883 = new Array<Packet>(10);
        this.field_8884 = 0;
    }

    // 783 obf: g.fso._qf
    service(): void {
        if (field_9456 > field_9457 + field_9454) {
            const var1 = method_7052();
            var1!.setPos(0);
            var1!.p4(-1);
            (this.method_6773 as (arg0: ArrayBuffer | undefined) => void)(var1!.getData());
        }
    }

    // 783 obf: g.fso._eze
    method_6759(): undefined {
        if (this.field_8885!.getPos() === field_9453) {
            return;
        }
        if (this.field_8877 === this.field_8876 - 1) {
            const var1 = this.field_8885!.getPos() - field_9453;
            this.field_8885!.setPos(0);
            this.field_8885!.p4(var1);
            this.field_8885!.setPos(field_9453 + var1);
            if (this.field_8878) {
                this.method_6767();
                this.field_8877++;
                this.method_6768();
            } else {
                this.method_6760();
            }
        } else {
            this.field_8877++;
            this.method_6768();
        }
    }

    // 783 obf: g.fso._loa
    method_6760(): void {
        (this.method_6773 as (arg0: ArrayBuffer | undefined) => void)(this.field_8885!.getData());
        for (let var1 = 1; var1 < this.field_8876; var1++) {
            this.field_8875[var1 - 1] = this.field_8875[var1];
        }
        this.field_8876--;
        this.method_6767();
        this.method_6768();
    }

    // 783 obf: g.fso._lob
    method_6761(arg0: unknown): undefined;
    method_6761(this: AssetTransferBuffer, arg0: ArrayBuffer): undefined {
        const var1 = new Packet(undefined, arg0);
        const var2 = var1.g4s();
        if (var2 === -1) {
            method_7053(var1);
            return;
        }
        this.field_8883[this.field_8884++] = var1;
        this.field_8880 += var2;
        if (this.field_8882 === undefined) {
            this.field_8882 = var1;
            this.field_8881 = this.field_8880;
        }
    }

    // 783 obf: g.fso._lof
    method_6762(arg0: number): boolean {
        if (arg0 <= this.field_8880) {
            return true;
        } else {
            return false;
        }
    }

    // 783 obf: g.fso._loh
    method_6763(): void {
        this.field_8878 = true;
    }

    // 783 obf: g.fso._loi
    getPos(): number {
        return this.field_8879;
    }

    // 783 obf: g.fso._loj
    setPos(arg0: number): void {
        this.method_6765(arg0 - this.field_8879);
    }

    // 783 obf: g.fso._lok
    method_6764(): number {
        return this.field_8879;
    }

    // 783 obf: g.fso._lom
    method_6765(arg0: number): undefined {
        let var1: number;

        this.field_8879 += arg0;
        if (arg0 < 0) {
            while (true) {
                const var2 = this.field_8885!.getPos() - field_9453;
                if (var2 > -arg0) {
                    this.field_8885!.setPos(this.field_8885!.getPos() + arg0);
                    return;
                } else {
                    arg0 += var2;
                    this.field_8885!.setPos(field_9453);
                    this.field_8877--;
                    this.method_6768();
                }
            }
        } else {
            while (true) {
                const var3 = this.field_8885!.getPos();

                if (this.field_8877 === this.field_8876 - 1) {
                    var1 = field_9452 - field_9453;
                } else {
                    this.field_8885!.setPos(0);
                    var1 = this.field_8885!.g4();
                }
                const var4 = var1 - (var3 - field_9453);
                if (var4 >= arg0) {
                    this.field_8885!.setPos(var3 + arg0);
                    return;
                } else {
                    this.field_8885!.setPos(field_9453 + var1);
                    arg0 -= var4;
                    this.field_8877++;
                    this.method_6768();
                }
            }
        }
        throw new Error('2637 ');
    }

    // 783 obf: g.fso._lop
    method_6766(): void {
        this.field_8878 = false;
        for (let var1 = 0; var1 < this.field_8876 - 1; var1++) {
            (this.method_6773 as (arg0: ArrayBuffer | undefined) => void)(this.field_8875[var1]!.getData());
        }
        this.field_8875[0] = this.field_8875[this.field_8876 - 1];
        this.field_8876 = 1;
        this.field_8877 = 0;
        this.method_6768();
    }

    // 783 obf: g.fso._lor
    method_6767(): void {
        this.field_8875[this.field_8876] = method_7052();
        this.field_8875[this.field_8876]!.setPos(field_9453);
        this.field_8876++;
    }

    // 783 obf: g.fso._lot
    method_6768(): void {
        this.field_8885 = this.field_8875[this.field_8877];
    }

    // 783 obf: g.fso._lov
    method_6769(arg0: number): undefined {
        let var1 = this.field_8881! - (this.field_8882!.getPos() - field_9453);
        if (var1 >= arg0) {
            this.method_6771(arg0);
            this.field_8882!.setPos(this.field_8882!.getPos() + arg0);
            return;
        } else {
            let var2 = 0;
            while (true) {
                const var3 = arg0 - var2;
                const var4 = var1 > var3 ? var3 : var1;
                this.method_6771(var4);
                this.field_8882!.setPos(this.field_8882!.getPos() + var4);
                var2 += var4;
                if (var2 === arg0) {
                    return;
                }
                this.method_6772(arg0 - var2);
                var1 = this.field_8881! - (this.field_8882!.getPos() - field_9453);
            }
        }
    }

    // 783 obf: g.fso._low
    method_6770(arg0: number): void {
        this.field_8879 += arg0;
        if (this.field_8885!.getPos() + arg0 >= field_9452) {
            this.method_6759();
        }
    }

    // 783 obf: g.fso._lhh
    p1(arg0: number): void {
        this.method_6770(1);
        this.field_8885!.p1(arg0);
    }

    // 783 obf: g.fso._lhi
    p2(arg0: number): void {
        this.method_6770(2);
        this.field_8885!.p2(arg0);
    }

    // 783 obf: g.fso._lox
    p3(arg0: number): void {
        this.method_6770(3);
        this.field_8885!.p3(arg0);
    }

    // 783 obf: g.fso._loz
    p4(arg0: number): void {
        this.method_6770(4);
        this.field_8885!.p4(arg0);
    }

    // 783 obf: g.fso._lpb
    pFloat(arg0: unknown): void {
        this.method_6770(4);
        (this.field_8885!.pFloat as (arg0_2: typeof arg0) => void)(arg0);
    }

    // 783 obf: g.fso._lpd
    pjstr(arg0: string): void {
        const var1 = (Packet.sizejstr as ((arg0_2: typeof arg0) => number) & typeof Packet.sizejstr)(arg0);
        this.method_6770(var1 + 2);
        this.field_8885!.p2(var1);
        this.field_8885!.pjstr(arg0);
    }

    // 783 obf: g.fso._lpe
    pArrayBuffer(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        let var1 = this.field_8885!.getRemaining();
        if (var1 >= arg2) {
            this.field_8885!.pArrayBuffer(arg0, arg1, arg2);
            this.method_6770(0);
        } else {
            let var2 = 0;
            while (var2 < arg2) {
                const var3 = arg2 - var2;
                const var4 = var3 > var1 ? var1 : var3;
                this.field_8885!.pArrayBuffer(arg0, arg1 + var2, var4);
                this.method_6770(0);
                var2 += var4;
                var1 = this.field_8885!.getRemaining();
            }
        }
        this.field_8879 += arg2;
    }

    // 783 obf: g.fso._lpg
    method_6771(arg0: number): void {
        if (this.field_8882!.getPos() - field_9453 + arg0 > this.field_8881!) {
            this.method_6772(arg0);
        }
        this.field_8880 -= arg0;
    }

    // 783 obf: g.fso._lph
    method_6772(arg0?: number): void {
        method_7053(this.field_8882);
        for (let var1 = 1; var1 < this.field_8884; var1++) {
            this.field_8883[var1 - 1] = this.field_8883[var1];
        }
        this.field_8884--;
        if (this.field_8884 > 0) {
            this.field_8882 = this.field_8883[0];
            this.field_8882.setPos(0);
            this.field_8881 = this.field_8882.g4();
        } else {
            this.field_8882 = this.field_8881 = undefined;
        }
    }

    // 783 obf: g.fso._lpi
    g1(): number {
        this.method_6771(1);
        return this.field_8882!.g1();
    }

    // 783 obf: g.fso._lpj
    g1s(): number {
        this.method_6771(1);
        return this.field_8882!.g1s();
    }

    // 783 obf: g.fso._lpl
    g2(): number {
        this.method_6771(2);
        return this.field_8882!.g2();
    }

    // 783 obf: g.fso._lpm
    g2s(): number {
        this.method_6771(2);
        return this.field_8882!.g2s();
    }

    // 783 obf: g.fso.g3
    g3(): number {
        this.method_6771(3);
        return this.field_8882!.g3();
    }

    // 783 obf: g.fso._lpn
    g3s(): number {
        this.method_6771(3);
        return this.field_8882!.g3s();
    }

    // 783 obf: g.fso._lpp
    g4(): number {
        this.method_6771(4);
        return this.field_8882!.g4();
    }

    // 783 obf: g.fso._lpr
    g4s(): number {
        this.method_6771(4);
        return this.field_8882!.g4s();
    }

    // 783 obf: g.fso._lpt
    gFloat(): number {
        this.method_6771(4);
        return this.field_8882!.gFloat();
    }

    // 783 obf: g.fso._lpu
    gjstr(): string {
        this.method_6771(2);
        const var1 = this.field_8882!.g2();
        this.method_6771(var1);
        return this.field_8882!.gjstr();
    }

    // 783 obf: g.fso._lpw
    gArrayBuffer(arg0: ArrayBuffer, arg1: number, arg2: number): undefined {
        let var1 = this.field_8881! - (this.field_8882!.getPos() - field_9453);
        if (var1 >= arg2) {
            this.method_6771(arg2);
            this.field_8882!.gArrayBuffer(arg0, arg1, arg2);
            return;
        } else {
            let var2 = 0;
            while (true) {
                const var3 = arg2 - var2;
                const var4 = var1 > var3 ? var3 : var1;
                this.method_6771(var4);
                this.field_8882!.gArrayBuffer(arg0, arg1 + var2, var4);
                var2 += var4;
                if (var2 === arg2) {
                    return;
                }
                this.method_6772(arg2 - var2);
                var1 = this.field_8881! - (this.field_8882!.getPos() - field_9453);
            }
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }

    // 783 obf: g.fso._lqa
    static readonly sizejstr: (arg0: string) => number = (arg0: string): number =>
        (Packet.sizejstr as ((arg0_2: typeof arg0) => number) & typeof Packet.sizejstr)(arg0) + 2;
}
