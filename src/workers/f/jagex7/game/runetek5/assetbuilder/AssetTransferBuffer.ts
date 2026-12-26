import { Packet } from '../../../bytepacking/Packet';
// 789 obf: f.fso.i

// 789 obf: f.fso.j
const field_9562 = new Packet(10240);
// 789 obf: f.fso.a
const field_9563 = 1048576;
// 789 obf: f.fso.c
const field_9564 = 4;
// 789 obf: f.fso.e
const field_9565 = 2;
// 789 obf: f.fso.g
const field_9566 = new Array<Packet | undefined>(10);
// 789 obf: f.fso.h
let field_9567 = 0;
// 789 obf: f.fso.d
let field_9568 = 0;

// 789 obf: f.fso.k
const method_7136 = () => {
    if (field_9567 === 0) {
        field_9568++;
        return new Packet(field_9563);
    } else {
        return field_9566[--field_9567];
    }
};

// 789 obf: f.fso.l
const method_7137 = (arg0: Packet | undefined): void => {
    field_9566[field_9567++] = arg0;
};
// 789 obf: f.fso
export class AssetTransferBuffer {
    // 789 obf: f.fso._lnh
    private readonly method_6857: unknown;
    // 789 obf: f.fso._lnj
    private readonly field_8986: (Packet | undefined)[];
    // 789 obf: f.fso._lnl
    private field_8987: number;
    // 789 obf: f.fso._lnn
    private field_8988: number;
    // 789 obf: f.fso._lnq
    private field_8989: boolean;
    // 789 obf: f.fso._lns
    private field_8990: number;
    // 789 obf: f.fso._lnt
    private field_8991: number;
    // 789 obf: f.fso._lnv
    private field_8992: number | undefined;
    // 789 obf: f.fso._lnw
    private field_8993: Packet | undefined;
    // 789 obf: f.fso._lnx
    private readonly field_8994: Packet[];
    // 789 obf: f.fso._lnz
    private field_8995: number;
    // 789 obf: f.fso._lou
    private field_8996: Packet | undefined;

    // 789 obf: f.fso.<init>
    constructor(arg0: unknown) {
        this.method_6857 = arg0;
        this.field_8986 = new Array<Packet | undefined>(10);
        this.field_8987 = 0;
        this.field_8988 = 0;
        this.method_6851();
        this.method_6852();
        this.field_8989 = false;
        this.field_8990 = 0;
        this.field_8991 = 0;
        this.field_8992 = undefined;
        this.field_8993 = undefined;
        this.field_8994 = new Array<Packet>(10);
        this.field_8995 = 0;
    }

    // 789 obf: f.fso._qf
    service(): void {
        if (field_9567 > field_9568 + field_9565) {
            const var1 = method_7136();
            var1!.setPos(0);
            var1!.p4(-1);
            (this.method_6857 as (arg0: ArrayBuffer | undefined) => void)(var1!.getData());
        }
    }

    // 789 obf: f.fso._eze
    method_6843(): undefined {
        if (this.field_8996!.getPos() === field_9564) {
            return;
        }
        if (this.field_8988 === this.field_8987 - 1) {
            const var1 = this.field_8996!.getPos() - field_9564;
            this.field_8996!.setPos(0);
            this.field_8996!.p4(var1);
            this.field_8996!.setPos(field_9564 + var1);
            if (this.field_8989) {
                this.method_6851();
                this.field_8988++;
                this.method_6852();
            } else {
                this.method_6844();
            }
        } else {
            this.field_8988++;
            this.method_6852();
        }
    }

    // 789 obf: f.fso._loa
    method_6844(): void {
        (this.method_6857 as (arg0: ArrayBuffer | undefined) => void)(this.field_8996!.getData());
        for (let var1 = 1; var1 < this.field_8987; var1++) {
            this.field_8986[var1 - 1] = this.field_8986[var1];
        }
        this.field_8987--;
        this.method_6851();
        this.method_6852();
    }

    // 789 obf: f.fso._lob
    method_6845(arg0: unknown): undefined;
    method_6845(this: AssetTransferBuffer, arg0: ArrayBuffer): undefined {
        const var1 = new Packet(undefined, arg0);
        const var2 = var1.g4s();
        if (var2 === -1) {
            method_7137(var1);
            return;
        }
        this.field_8994[this.field_8995++] = var1;
        this.field_8991 += var2;
        if (this.field_8993 === undefined) {
            this.field_8993 = var1;
            this.field_8992 = this.field_8991;
        }
    }

    // 789 obf: f.fso._lof
    method_6846(arg0: number): boolean {
        if (arg0 <= this.field_8991) {
            return true;
        } else {
            return false;
        }
    }

    // 789 obf: f.fso._loh
    method_6847(): void {
        this.field_8989 = true;
    }

    // 789 obf: f.fso._loi
    getPos(): number {
        return this.field_8990;
    }

    // 789 obf: f.fso._loj
    setPos(arg0: number): void {
        this.method_6849(arg0 - this.field_8990);
    }

    // 789 obf: f.fso._lok
    method_6848(): number {
        return this.field_8990;
    }

    // 789 obf: f.fso._lom
    method_6849(arg0: number): undefined {
        let var1: number;

        this.field_8990 += arg0;
        if (arg0 < 0) {
            while (true) {
                const var2 = this.field_8996!.getPos() - field_9564;
                if (var2 > -arg0) {
                    this.field_8996!.setPos(this.field_8996!.getPos() + arg0);
                    return;
                } else {
                    arg0 += var2;
                    this.field_8996!.setPos(field_9564);
                    this.field_8988--;
                    this.method_6852();
                }
            }
        } else {
            while (true) {
                const var3 = this.field_8996!.getPos();

                if (this.field_8988 === this.field_8987 - 1) {
                    var1 = field_9563 - field_9564;
                } else {
                    this.field_8996!.setPos(0);
                    var1 = this.field_8996!.g4();
                }
                const var4 = var1 - (var3 - field_9564);
                if (var4 >= arg0) {
                    this.field_8996!.setPos(var3 + arg0);
                    return;
                } else {
                    this.field_8996!.setPos(field_9564 + var1);
                    arg0 -= var4;
                    this.field_8988++;
                    this.method_6852();
                }
            }
        }
        throw new Error('2637 ');
    }

    // 789 obf: f.fso._lop
    method_6850(): void {
        this.field_8989 = false;
        for (let var1 = 0; var1 < this.field_8987 - 1; var1++) {
            (this.method_6857 as (arg0: ArrayBuffer | undefined) => void)(this.field_8986[var1]!.getData());
        }
        this.field_8986[0] = this.field_8986[this.field_8987 - 1];
        this.field_8987 = 1;
        this.field_8988 = 0;
        this.method_6852();
    }

    // 789 obf: f.fso._lor
    method_6851(): void {
        this.field_8986[this.field_8987] = method_7136();
        this.field_8986[this.field_8987]!.setPos(field_9564);
        this.field_8987++;
    }

    // 789 obf: f.fso._lot
    method_6852(): void {
        this.field_8996 = this.field_8986[this.field_8988];
    }

    // 789 obf: f.fso._lov
    method_6853(arg0: number): undefined {
        let var1 = this.field_8992! - (this.field_8993!.getPos() - field_9564);
        if (var1 >= arg0) {
            this.method_6855(arg0);
            this.field_8993!.setPos(this.field_8993!.getPos() + arg0);
            return;
        } else {
            let var2 = 0;
            while (true) {
                const var3 = arg0 - var2;
                const var4 = var1 > var3 ? var3 : var1;
                this.method_6855(var4);
                this.field_8993!.setPos(this.field_8993!.getPos() + var4);
                var2 += var4;
                if (var2 === arg0) {
                    return;
                }
                this.method_6856(arg0 - var2);
                var1 = this.field_8992! - (this.field_8993!.getPos() - field_9564);
            }
        }
    }

    // 789 obf: f.fso._low
    method_6854(arg0: number): void {
        this.field_8990 += arg0;
        if (this.field_8996!.getPos() + arg0 >= field_9563) {
            this.method_6843();
        }
    }

    // 789 obf: f.fso._lhh
    p1(arg0: number): void {
        this.method_6854(1);
        this.field_8996!.p1(arg0);
    }

    // 789 obf: f.fso._lhi
    p2(arg0: number): void {
        this.method_6854(2);
        this.field_8996!.p2(arg0);
    }

    // 789 obf: f.fso._lox
    p3(arg0: number): void {
        this.method_6854(3);
        this.field_8996!.p3(arg0);
    }

    // 789 obf: f.fso._loz
    p4(arg0: number): void {
        this.method_6854(4);
        this.field_8996!.p4(arg0);
    }

    // 789 obf: f.fso._lpb
    pFloat(arg0: unknown): void {
        this.method_6854(4);
        (this.field_8996!.pFloat as (arg0_2: typeof arg0) => void)(arg0);
    }

    // 789 obf: f.fso._lpd
    pjstr(arg0: string): void {
        const var1 = (Packet.sizejstr as ((arg0_2: typeof arg0) => number) & typeof Packet.sizejstr)(arg0);
        this.method_6854(var1 + 2);
        this.field_8996!.p2(var1);
        this.field_8996!.pjstr(arg0);
    }

    // 789 obf: f.fso._lpe
    pArrayBuffer(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        let var1 = this.field_8996!.getRemaining();
        if (var1 >= arg2) {
            this.field_8996!.pArrayBuffer(arg0, arg1, arg2);
            this.method_6854(0);
        } else {
            let var2 = 0;
            while (var2 < arg2) {
                const var3 = arg2 - var2;
                const var4 = var3 > var1 ? var1 : var3;
                this.field_8996!.pArrayBuffer(arg0, arg1 + var2, var4);
                this.method_6854(0);
                var2 += var4;
                var1 = this.field_8996!.getRemaining();
            }
        }
        this.field_8990 += arg2;
    }

    // 789 obf: f.fso._lpg
    method_6855(arg0: number): void {
        if (this.field_8993!.getPos() - field_9564 + arg0 > this.field_8992!) {
            this.method_6856(arg0);
        }
        this.field_8991 -= arg0;
    }

    // 789 obf: f.fso._lph
    method_6856(arg0?: number): void {
        method_7137(this.field_8993);
        for (let var1 = 1; var1 < this.field_8995; var1++) {
            this.field_8994[var1 - 1] = this.field_8994[var1];
        }
        this.field_8995--;
        if (this.field_8995 > 0) {
            this.field_8993 = this.field_8994[0];
            this.field_8993.setPos(0);
            this.field_8992 = this.field_8993.g4();
        } else {
            this.field_8993 = this.field_8992 = undefined;
        }
    }

    // 789 obf: f.fso._lpi
    g1(): number {
        this.method_6855(1);
        return this.field_8993!.g1();
    }

    // 789 obf: f.fso._lpj
    g1s(): number {
        this.method_6855(1);
        return this.field_8993!.g1s();
    }

    // 789 obf: f.fso._lpl
    g2(): number {
        this.method_6855(2);
        return this.field_8993!.g2();
    }

    // 789 obf: f.fso._lpm
    g2s(): number {
        this.method_6855(2);
        return this.field_8993!.g2s();
    }

    // 789 obf: f.fso.g3
    g3(): number {
        this.method_6855(3);
        return this.field_8993!.g3();
    }

    // 789 obf: f.fso._lpn
    g3s(): number {
        this.method_6855(3);
        return this.field_8993!.g3s();
    }

    // 789 obf: f.fso._lpp
    g4(): number {
        this.method_6855(4);
        return this.field_8993!.g4();
    }

    // 789 obf: f.fso._lpr
    g4s(): number {
        this.method_6855(4);
        return this.field_8993!.g4s();
    }

    // 789 obf: f.fso._lpt
    gFloat(): number {
        this.method_6855(4);
        return this.field_8993!.gFloat();
    }

    // 789 obf: f.fso._lpu
    gjstr(): string {
        this.method_6855(2);
        const var1 = this.field_8993!.g2();
        this.method_6855(var1);
        return this.field_8993!.gjstr();
    }

    // 789 obf: f.fso._lpw
    gArrayBuffer(arg0: ArrayBuffer, arg1: number, arg2: number): undefined {
        let var1 = this.field_8992! - (this.field_8993!.getPos() - field_9564);
        if (var1 >= arg2) {
            this.method_6855(arg2);
            this.field_8993!.gArrayBuffer(arg0, arg1, arg2);
            return;
        } else {
            let var2 = 0;
            while (true) {
                const var3 = arg2 - var2;
                const var4 = var1 > var3 ? var3 : var1;
                this.method_6855(var4);
                this.field_8993!.gArrayBuffer(arg0, arg1 + var2, var4);
                var2 += var4;
                if (var2 === arg2) {
                    return;
                }
                this.method_6856(arg2 - var2);
                var1 = this.field_8992! - (this.field_8993!.getPos() - field_9564);
            }
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }

    // 789 obf: f.fso._lqa
    static readonly sizejstr: (arg0: string) => number = (arg0: string): number =>
        (Packet.sizejstr as ((arg0_2: typeof arg0) => number) & typeof Packet.sizejstr)(arg0) + 2;
}
