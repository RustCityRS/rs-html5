import { Packet } from '../../../bytepacking/Packet';
// 858 obf: g.fso.i

// 858 obf: g.fso.j
const field_8048 = new Packet(10240);
// 858 obf: g.fso.a
const field_8049 = 1048576;
// 858 obf: g.fso.c
const field_8050 = 4;
// 858 obf: g.fso.e
const field_8051 = 2;
// 858 obf: g.fso.g
const field_8052 = new Array<Packet | undefined>(10);
// 858 obf: g.fso.h
let field_8053 = 0;
// 858 obf: g.fso.d
let field_8054 = 0;

// 858 obf: g.fso.k
const method_6092 = () => {
    if (field_8053 === 0) {
        field_8054++;
        return new Packet(field_8049);
    } else {
        return field_8052[--field_8053];
    }
};

// 858 obf: g.fso.l
const method_6093 = (arg0: Packet | undefined): void => {
    field_8052[field_8053++] = arg0;
};
// 858 obf: g.fso
export class AssetTransferBuffer {
    // 858 obf: g.fso._lnh
    private readonly method_5813: unknown;
    // 858 obf: g.fso._lnj
    private readonly field_7472: (Packet | undefined)[];
    // 858 obf: g.fso._lnl
    private field_7473: number;
    // 858 obf: g.fso._lnn
    private field_7474: number;
    // 858 obf: g.fso._lnq
    private field_7475: boolean;
    // 858 obf: g.fso._lns
    private field_7476: number;
    // 858 obf: g.fso._lnt
    private field_7477: number;
    // 858 obf: g.fso._lnv
    private field_7478: number | undefined;
    // 858 obf: g.fso._lnw
    private field_7479: Packet | undefined;
    // 858 obf: g.fso._lnx
    private readonly field_7480: Packet[];
    // 858 obf: g.fso._lnz
    private field_7481: number;
    // 858 obf: g.fso._lou
    private field_7482: Packet | undefined;

    // 858 obf: g.fso.<init>
    constructor(arg0: unknown) {
        this.method_5813 = arg0;
        this.field_7472 = new Array<Packet | undefined>(10);
        this.field_7473 = 0;
        this.field_7474 = 0;
        this.method_5807();
        this.method_5808();
        this.field_7475 = false;
        this.field_7476 = 0;
        this.field_7477 = 0;
        this.field_7478 = undefined;
        this.field_7479 = undefined;
        this.field_7480 = new Array<Packet>(10);
        this.field_7481 = 0;
    }

    // 858 obf: g.fso._qf
    service(): void {
        if (field_8053 > field_8054 + field_8051) {
            const var1 = method_6092();
            var1!.setPos(0);
            var1!.p4(-1);
            (this.method_5813 as (arg0: ArrayBuffer | undefined) => void)(var1!.getData());
        }
    }

    // 858 obf: g.fso._eze
    method_5799(): undefined {
        if (this.field_7482!.getPos() === field_8050) {
            return;
        }
        if (this.field_7474 === this.field_7473 - 1) {
            const var1 = this.field_7482!.getPos() - field_8050;
            this.field_7482!.setPos(0);
            this.field_7482!.p4(var1);
            this.field_7482!.setPos(field_8050 + var1);
            if (this.field_7475) {
                this.method_5807();
                this.field_7474++;
                this.method_5808();
            } else {
                this.method_5800();
            }
        } else {
            this.field_7474++;
            this.method_5808();
        }
    }

    // 858 obf: g.fso._loa
    method_5800(): void {
        (this.method_5813 as (arg0: ArrayBuffer | undefined) => void)(this.field_7482!.getData());
        for (let var1 = 1; var1 < this.field_7473; var1++) {
            this.field_7472[var1 - 1] = this.field_7472[var1];
        }
        this.field_7473--;
        this.method_5807();
        this.method_5808();
    }

    // 858 obf: g.fso._lob
    method_5801(arg0: unknown): undefined;
    method_5801(this: AssetTransferBuffer, arg0: ArrayBuffer): undefined {
        const var1 = new Packet(undefined, arg0);
        const var2 = var1.g4s();
        if (var2 === -1) {
            method_6093(var1);
            return;
        }
        this.field_7480[this.field_7481++] = var1;
        this.field_7477 += var2;
        if (this.field_7479 === undefined) {
            this.field_7479 = var1;
            this.field_7478 = this.field_7477;
        }
    }

    // 858 obf: g.fso._lof
    method_5802(arg0: number): boolean {
        if (arg0 <= this.field_7477) {
            return true;
        } else {
            return false;
        }
    }

    // 858 obf: g.fso._loh
    method_5803(): void {
        this.field_7475 = true;
    }

    // 858 obf: g.fso._loi
    getPos(): number {
        return this.field_7476;
    }

    // 858 obf: g.fso._loj
    setPos(arg0: number): void {
        this.method_5805(arg0 - this.field_7476);
    }

    // 858 obf: g.fso._lok
    method_5804(): number {
        return this.field_7476;
    }

    // 858 obf: g.fso._lom
    method_5805(arg0: number): undefined {
        let var1: number;

        this.field_7476 += arg0;
        if (arg0 < 0) {
            while (true) {
                const var2 = this.field_7482!.getPos() - field_8050;
                if (var2 > -arg0) {
                    this.field_7482!.setPos(this.field_7482!.getPos() + arg0);
                    return;
                } else {
                    arg0 += var2;
                    this.field_7482!.setPos(field_8050);
                    this.field_7474--;
                    this.method_5808();
                }
            }
        } else {
            while (true) {
                const var3 = this.field_7482!.getPos();

                if (this.field_7474 === this.field_7473 - 1) {
                    var1 = field_8049 - field_8050;
                } else {
                    this.field_7482!.setPos(0);
                    var1 = this.field_7482!.g4();
                }
                const var4 = var1 - (var3 - field_8050);
                if (var4 >= arg0) {
                    this.field_7482!.setPos(var3 + arg0);
                    return;
                } else {
                    this.field_7482!.setPos(field_8050 + var1);
                    arg0 -= var4;
                    this.field_7474++;
                    this.method_5808();
                }
            }
        }
        throw new Error('2637 ');
    }

    // 858 obf: g.fso._lop
    method_5806(): void {
        this.field_7475 = false;
        for (let var1 = 0; var1 < this.field_7473 - 1; var1++) {
            (this.method_5813 as (arg0: ArrayBuffer | undefined) => void)(this.field_7472[var1]!.getData());
        }
        this.field_7472[0] = this.field_7472[this.field_7473 - 1];
        this.field_7473 = 1;
        this.field_7474 = 0;
        this.method_5808();
    }

    // 858 obf: g.fso._lor
    method_5807(): void {
        this.field_7472[this.field_7473] = method_6092();
        this.field_7472[this.field_7473]!.setPos(field_8050);
        this.field_7473++;
    }

    // 858 obf: g.fso._lot
    method_5808(): void {
        this.field_7482 = this.field_7472[this.field_7474];
    }

    // 858 obf: g.fso._lov
    method_5809(arg0: number): undefined {
        let var1 = this.field_7478! - (this.field_7479!.getPos() - field_8050);
        if (var1 >= arg0) {
            this.method_5811(arg0);
            this.field_7479!.setPos(this.field_7479!.getPos() + arg0);
            return;
        } else {
            let var2 = 0;
            while (true) {
                const var3 = arg0 - var2;
                const var4 = var1 > var3 ? var3 : var1;
                this.method_5811(var4);
                this.field_7479!.setPos(this.field_7479!.getPos() + var4);
                var2 += var4;
                if (var2 === arg0) {
                    return;
                }
                this.method_5812(arg0 - var2);
                var1 = this.field_7478! - (this.field_7479!.getPos() - field_8050);
            }
        }
    }

    // 858 obf: g.fso._low
    method_5810(arg0: number): void {
        this.field_7476 += arg0;
        if (this.field_7482!.getPos() + arg0 >= field_8049) {
            this.method_5799();
        }
    }

    // 858 obf: g.fso._lhh
    p1(arg0: number): void {
        this.method_5810(1);
        this.field_7482!.p1(arg0);
    }

    // 858 obf: g.fso._lhi
    p2(arg0: number): void {
        this.method_5810(2);
        this.field_7482!.p2(arg0);
    }

    // 858 obf: g.fso._lox
    p3(arg0: number): void {
        this.method_5810(3);
        this.field_7482!.p3(arg0);
    }

    // 858 obf: g.fso._loz
    p4(arg0: number): void {
        this.method_5810(4);
        this.field_7482!.p4(arg0);
    }

    // 858 obf: g.fso._lpb
    pFloat(arg0: unknown): void {
        this.method_5810(4);
        (this.field_7482!.pFloat as (arg0_2: typeof arg0) => void)(arg0);
    }

    // 858 obf: g.fso._lpd
    pjstr(arg0: string): void {
        const var1 = (Packet.sizejstr as ((arg0_2: typeof arg0) => number) & typeof Packet.sizejstr)(arg0);
        this.method_5810(var1 + 2);
        this.field_7482!.p2(var1);
        this.field_7482!.pjstr(arg0);
    }

    // 858 obf: g.fso._lpe
    pArrayBuffer(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        let var1 = this.field_7482!.getRemaining();
        if (var1 >= arg2) {
            this.field_7482!.pArrayBuffer(arg0, arg1, arg2);
            this.method_5810(0);
        } else {
            let var2 = 0;
            while (var2 < arg2) {
                const var3 = arg2 - var2;
                const var4 = var3 > var1 ? var1 : var3;
                this.field_7482!.pArrayBuffer(arg0, arg1 + var2, var4);
                this.method_5810(0);
                var2 += var4;
                var1 = this.field_7482!.getRemaining();
            }
        }
        this.field_7476 += arg2;
    }

    // 858 obf: g.fso._lpg
    method_5811(arg0: number): void {
        if (this.field_7479!.getPos() - field_8050 + arg0 > this.field_7478!) {
            this.method_5812(arg0);
        }
        this.field_7477 -= arg0;
    }

    // 858 obf: g.fso._lph
    method_5812(arg0?: number): void {
        method_6093(this.field_7479);
        for (let var1 = 1; var1 < this.field_7481; var1++) {
            this.field_7480[var1 - 1] = this.field_7480[var1];
        }
        this.field_7481--;
        if (this.field_7481 > 0) {
            this.field_7479 = this.field_7480[0];
            this.field_7479.setPos(0);
            this.field_7478 = this.field_7479.g4();
        } else {
            this.field_7479 = this.field_7478 = undefined;
        }
    }

    // 858 obf: g.fso._lpi
    g1(): number {
        this.method_5811(1);
        return this.field_7479!.g1();
    }

    // 858 obf: g.fso._lpj
    g1s(): number {
        this.method_5811(1);
        return this.field_7479!.g1s();
    }

    // 858 obf: g.fso._lpl
    g2(): number {
        this.method_5811(2);
        return this.field_7479!.g2();
    }

    // 858 obf: g.fso._lpm
    g2s(): number {
        this.method_5811(2);
        return this.field_7479!.g2s();
    }

    // 858 obf: g.fso.g3
    g3(): number {
        this.method_5811(3);
        return this.field_7479!.g3();
    }

    // 858 obf: g.fso._lpn
    g3s(): number {
        this.method_5811(3);
        return this.field_7479!.g3s();
    }

    // 858 obf: g.fso._lpp
    g4(): number {
        this.method_5811(4);
        return this.field_7479!.g4();
    }

    // 858 obf: g.fso._lpr
    g4s(): number {
        this.method_5811(4);
        return this.field_7479!.g4s();
    }

    // 858 obf: g.fso._lpt
    gFloat(): number {
        this.method_5811(4);
        return this.field_7479!.gFloat();
    }

    // 858 obf: g.fso._lpu
    gjstr(): string {
        this.method_5811(2);
        const var1 = this.field_7479!.g2();
        this.method_5811(var1);
        return this.field_7479!.gjstr();
    }

    // 858 obf: g.fso._lpw
    gArrayBuffer(arg0: ArrayBuffer, arg1: number, arg2: number): undefined {
        let var1 = this.field_7478! - (this.field_7479!.getPos() - field_8050);
        if (var1 >= arg2) {
            this.method_5811(arg2);
            this.field_7479!.gArrayBuffer(arg0, arg1, arg2);
            return;
        } else {
            let var2 = 0;
            while (true) {
                const var3 = arg2 - var2;
                const var4 = var1 > var3 ? var3 : var1;
                this.method_5811(var4);
                this.field_7479!.gArrayBuffer(arg0, arg1 + var2, var4);
                var2 += var4;
                if (var2 === arg2) {
                    return;
                }
                this.method_5812(arg2 - var2);
                var1 = this.field_7478! - (this.field_7479!.getPos() - field_8050);
            }
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }

    // 858 obf: g.fso._lqa
    static readonly sizejstr: (arg0: string) => number = (arg0: string): number =>
        (Packet.sizejstr as ((arg0_2: typeof arg0) => number) & typeof Packet.sizejstr)(arg0) + 2;
}
