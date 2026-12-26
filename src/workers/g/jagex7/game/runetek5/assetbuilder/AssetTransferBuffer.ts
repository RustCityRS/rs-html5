import { Packet } from '../../../bytepacking/Packet';
// 780 obf: g.fso.i

// 780 obf: g.fso.j
const field_9422 = new Packet(10240);
// 780 obf: g.fso.a
const field_9423 = 1048576;
// 780 obf: g.fso.c
const field_9424 = 4;
// 780 obf: g.fso.e
const field_9425 = 2;
// 780 obf: g.fso.g
const field_9426 = new Array<Packet | undefined>(10);
// 780 obf: g.fso.h
let field_9427 = 0;
// 780 obf: g.fso.d
let field_9428 = 0;

// 780 obf: g.fso.k
const method_7025 = () => {
    if (field_9427 === 0) {
        field_9428++;
        return new Packet(field_9423);
    } else {
        return field_9426[--field_9427];
    }
};

// 780 obf: g.fso.l
const method_7026 = (arg0: Packet | undefined): void => {
    field_9426[field_9427++] = arg0;
};
// 780 obf: g.fso
export class AssetTransferBuffer {
    // 780 obf: g.fso._lnh
    private readonly method_6746: unknown;
    // 780 obf: g.fso._lnj
    private readonly field_8846: (Packet | undefined)[];
    // 780 obf: g.fso._lnl
    private field_8847: number;
    // 780 obf: g.fso._lnn
    private field_8848: number;
    // 780 obf: g.fso._lnq
    private field_8849: boolean;
    // 780 obf: g.fso._lns
    private field_8850: number;
    // 780 obf: g.fso._lnt
    private field_8851: number;
    // 780 obf: g.fso._lnv
    private field_8852: number | undefined;
    // 780 obf: g.fso._lnw
    private field_8853: Packet | undefined;
    // 780 obf: g.fso._lnx
    private readonly field_8854: Packet[];
    // 780 obf: g.fso._lnz
    private field_8855: number;
    // 780 obf: g.fso._lou
    private field_8856: Packet | undefined;

    // 780 obf: g.fso.<init>
    constructor(arg0: unknown) {
        this.method_6746 = arg0;
        this.field_8846 = new Array<Packet | undefined>(10);
        this.field_8847 = 0;
        this.field_8848 = 0;
        this.method_6740();
        this.method_6741();
        this.field_8849 = false;
        this.field_8850 = 0;
        this.field_8851 = 0;
        this.field_8852 = undefined;
        this.field_8853 = undefined;
        this.field_8854 = new Array<Packet>(10);
        this.field_8855 = 0;
    }

    // 780 obf: g.fso._qf
    service(): void {
        if (field_9427 > field_9428 + field_9425) {
            const var1 = method_7025();
            var1!.setPos(0);
            var1!.p4(-1);
            (this.method_6746 as (arg0: ArrayBuffer | undefined) => void)(var1!.getData());
        }
    }

    // 780 obf: g.fso._eze
    method_6732(): undefined {
        if (this.field_8856!.getPos() === field_9424) {
            return;
        }
        if (this.field_8848 === this.field_8847 - 1) {
            const var1 = this.field_8856!.getPos() - field_9424;
            this.field_8856!.setPos(0);
            this.field_8856!.p4(var1);
            this.field_8856!.setPos(field_9424 + var1);
            if (this.field_8849) {
                this.method_6740();
                this.field_8848++;
                this.method_6741();
            } else {
                this.method_6733();
            }
        } else {
            this.field_8848++;
            this.method_6741();
        }
    }

    // 780 obf: g.fso._loa
    method_6733(): void {
        (this.method_6746 as (arg0: ArrayBuffer | undefined) => void)(this.field_8856!.getData());
        for (let var1 = 1; var1 < this.field_8847; var1++) {
            this.field_8846[var1 - 1] = this.field_8846[var1];
        }
        this.field_8847--;
        this.method_6740();
        this.method_6741();
    }

    // 780 obf: g.fso._lob
    method_6734(arg0: unknown): undefined;
    method_6734(this: AssetTransferBuffer, arg0: ArrayBuffer): undefined {
        const var1 = new Packet(undefined, arg0);
        const var2 = var1.g4s();
        if (var2 === -1) {
            method_7026(var1);
            return;
        }
        this.field_8854[this.field_8855++] = var1;
        this.field_8851 += var2;
        if (this.field_8853 === undefined) {
            this.field_8853 = var1;
            this.field_8852 = this.field_8851;
        }
    }

    // 780 obf: g.fso._lof
    method_6735(arg0: number): boolean {
        if (arg0 <= this.field_8851) {
            return true;
        } else {
            return false;
        }
    }

    // 780 obf: g.fso._loh
    method_6736(): void {
        this.field_8849 = true;
    }

    // 780 obf: g.fso._loi
    getPos(): number {
        return this.field_8850;
    }

    // 780 obf: g.fso._loj
    setPos(arg0: number): void {
        this.method_6738(arg0 - this.field_8850);
    }

    // 780 obf: g.fso._lok
    method_6737(): number {
        return this.field_8850;
    }

    // 780 obf: g.fso._lom
    method_6738(arg0: number): undefined {
        let var1: number;

        this.field_8850 += arg0;
        if (arg0 < 0) {
            while (true) {
                const var2 = this.field_8856!.getPos() - field_9424;
                if (var2 > -arg0) {
                    this.field_8856!.setPos(this.field_8856!.getPos() + arg0);
                    return;
                } else {
                    arg0 += var2;
                    this.field_8856!.setPos(field_9424);
                    this.field_8848--;
                    this.method_6741();
                }
            }
        } else {
            while (true) {
                const var3 = this.field_8856!.getPos();

                if (this.field_8848 === this.field_8847 - 1) {
                    var1 = field_9423 - field_9424;
                } else {
                    this.field_8856!.setPos(0);
                    var1 = this.field_8856!.g4();
                }
                const var4 = var1 - (var3 - field_9424);
                if (var4 >= arg0) {
                    this.field_8856!.setPos(var3 + arg0);
                    return;
                } else {
                    this.field_8856!.setPos(field_9424 + var1);
                    arg0 -= var4;
                    this.field_8848++;
                    this.method_6741();
                }
            }
        }
        throw new Error('2637 ');
    }

    // 780 obf: g.fso._lop
    method_6739(): void {
        this.field_8849 = false;
        for (let var1 = 0; var1 < this.field_8847 - 1; var1++) {
            (this.method_6746 as (arg0: ArrayBuffer | undefined) => void)(this.field_8846[var1]!.getData());
        }
        this.field_8846[0] = this.field_8846[this.field_8847 - 1];
        this.field_8847 = 1;
        this.field_8848 = 0;
        this.method_6741();
    }

    // 780 obf: g.fso._lor
    method_6740(): void {
        this.field_8846[this.field_8847] = method_7025();
        this.field_8846[this.field_8847]!.setPos(field_9424);
        this.field_8847++;
    }

    // 780 obf: g.fso._lot
    method_6741(): void {
        this.field_8856 = this.field_8846[this.field_8848];
    }

    // 780 obf: g.fso._lov
    method_6742(arg0: number): undefined {
        let var1 = this.field_8852! - (this.field_8853!.getPos() - field_9424);
        if (var1 >= arg0) {
            this.method_6744(arg0);
            this.field_8853!.setPos(this.field_8853!.getPos() + arg0);
            return;
        } else {
            let var2 = 0;
            while (true) {
                const var3 = arg0 - var2;
                const var4 = var1 > var3 ? var3 : var1;
                this.method_6744(var4);
                this.field_8853!.setPos(this.field_8853!.getPos() + var4);
                var2 += var4;
                if (var2 === arg0) {
                    return;
                }
                this.method_6745(arg0 - var2);
                var1 = this.field_8852! - (this.field_8853!.getPos() - field_9424);
            }
        }
    }

    // 780 obf: g.fso._low
    method_6743(arg0: number): void {
        this.field_8850 += arg0;
        if (this.field_8856!.getPos() + arg0 >= field_9423) {
            this.method_6732();
        }
    }

    // 780 obf: g.fso._lhh
    p1(arg0: number): void {
        this.method_6743(1);
        this.field_8856!.p1(arg0);
    }

    // 780 obf: g.fso._lhi
    p2(arg0: number): void {
        this.method_6743(2);
        this.field_8856!.p2(arg0);
    }

    // 780 obf: g.fso._lox
    p3(arg0: number): void {
        this.method_6743(3);
        this.field_8856!.p3(arg0);
    }

    // 780 obf: g.fso._loz
    p4(arg0: number): void {
        this.method_6743(4);
        this.field_8856!.p4(arg0);
    }

    // 780 obf: g.fso._lpb
    pFloat(arg0: unknown): void {
        this.method_6743(4);
        (this.field_8856!.pFloat as (arg0_2: typeof arg0) => void)(arg0);
    }

    // 780 obf: g.fso._lpd
    pjstr(arg0: string): void {
        const var1 = (Packet.sizejstr as ((arg0_2: typeof arg0) => number) & typeof Packet.sizejstr)(arg0);
        this.method_6743(var1 + 2);
        this.field_8856!.p2(var1);
        this.field_8856!.pjstr(arg0);
    }

    // 780 obf: g.fso._lpe
    pArrayBuffer(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        let var1 = this.field_8856!.getRemaining();
        if (var1 >= arg2) {
            this.field_8856!.pArrayBuffer(arg0, arg1, arg2);
            this.method_6743(0);
        } else {
            let var2 = 0;
            while (var2 < arg2) {
                const var3 = arg2 - var2;
                const var4 = var3 > var1 ? var1 : var3;
                this.field_8856!.pArrayBuffer(arg0, arg1 + var2, var4);
                this.method_6743(0);
                var2 += var4;
                var1 = this.field_8856!.getRemaining();
            }
        }
        this.field_8850 += arg2;
    }

    // 780 obf: g.fso._lpg
    method_6744(arg0: number): void {
        if (this.field_8853!.getPos() - field_9424 + arg0 > this.field_8852!) {
            this.method_6745(arg0);
        }
        this.field_8851 -= arg0;
    }

    // 780 obf: g.fso._lph
    method_6745(arg0?: number): void {
        method_7026(this.field_8853);
        for (let var1 = 1; var1 < this.field_8855; var1++) {
            this.field_8854[var1 - 1] = this.field_8854[var1];
        }
        this.field_8855--;
        if (this.field_8855 > 0) {
            this.field_8853 = this.field_8854[0];
            this.field_8853.setPos(0);
            this.field_8852 = this.field_8853.g4();
        } else {
            this.field_8853 = this.field_8852 = undefined;
        }
    }

    // 780 obf: g.fso._lpi
    g1(): number {
        this.method_6744(1);
        return this.field_8853!.g1();
    }

    // 780 obf: g.fso._lpj
    g1s(): number {
        this.method_6744(1);
        return this.field_8853!.g1s();
    }

    // 780 obf: g.fso._lpl
    g2(): number {
        this.method_6744(2);
        return this.field_8853!.g2();
    }

    // 780 obf: g.fso._lpm
    g2s(): number {
        this.method_6744(2);
        return this.field_8853!.g2s();
    }

    // 780 obf: g.fso.g3
    g3(): number {
        this.method_6744(3);
        return this.field_8853!.g3();
    }

    // 780 obf: g.fso._lpn
    g3s(): number {
        this.method_6744(3);
        return this.field_8853!.g3s();
    }

    // 780 obf: g.fso._lpp
    g4(): number {
        this.method_6744(4);
        return this.field_8853!.g4();
    }

    // 780 obf: g.fso._lpr
    g4s(): number {
        this.method_6744(4);
        return this.field_8853!.g4s();
    }

    // 780 obf: g.fso._lpt
    gFloat(): number {
        this.method_6744(4);
        return this.field_8853!.gFloat();
    }

    // 780 obf: g.fso._lpu
    gjstr(): string {
        this.method_6744(2);
        const var1 = this.field_8853!.g2();
        this.method_6744(var1);
        return this.field_8853!.gjstr();
    }

    // 780 obf: g.fso._lpw
    gArrayBuffer(arg0: ArrayBuffer, arg1: number, arg2: number): undefined {
        let var1 = this.field_8852! - (this.field_8853!.getPos() - field_9424);
        if (var1 >= arg2) {
            this.method_6744(arg2);
            this.field_8853!.gArrayBuffer(arg0, arg1, arg2);
            return;
        } else {
            let var2 = 0;
            while (true) {
                const var3 = arg2 - var2;
                const var4 = var1 > var3 ? var3 : var1;
                this.method_6744(var4);
                this.field_8853!.gArrayBuffer(arg0, arg1 + var2, var4);
                var2 += var4;
                if (var2 === arg2) {
                    return;
                }
                this.method_6745(arg2 - var2);
                var1 = this.field_8852! - (this.field_8853!.getPos() - field_9424);
            }
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }

    // 780 obf: g.fso._lqa
    static readonly sizejstr: (arg0: string) => number = (arg0: string): number =>
        (Packet.sizejstr as ((arg0_2: typeof arg0) => number) & typeof Packet.sizejstr)(arg0) + 2;
}
