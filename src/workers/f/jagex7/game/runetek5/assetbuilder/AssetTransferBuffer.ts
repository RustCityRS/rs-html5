import { Packet } from '../../../bytepacking/Packet';
// 831 obf: f.fso.i

// 831 obf: f.fso.j
const field_9834 = new Packet(10240);
// 831 obf: f.fso.a
const field_9835 = 1048576;
// 831 obf: f.fso.c
const field_9836 = 4;
// 831 obf: f.fso.e
const field_9837 = 2;
// 831 obf: f.fso.g
const field_9838 = new Array<Packet | undefined>(10);
// 831 obf: f.fso.h
let field_9839 = 0;
// 831 obf: f.fso.d
let field_9840 = 0;

// 831 obf: f.fso.k
const method_7267 = () => {
    if (field_9839 === 0) {
        field_9840++;
        return new Packet(field_9835);
    } else {
        return field_9838[--field_9839];
    }
};

// 831 obf: f.fso.l
const method_7268 = (arg0: Packet | undefined): void => {
    field_9838[field_9839++] = arg0;
};
// 831 obf: f.fso
export class AssetTransferBuffer {
    // 831 obf: f.fso._lnh
    private readonly method_6988: unknown;
    // 831 obf: f.fso._lnj
    private readonly field_9258: (Packet | undefined)[];
    // 831 obf: f.fso._lnl
    private field_9259: number;
    // 831 obf: f.fso._lnn
    private field_9260: number;
    // 831 obf: f.fso._lnq
    private field_9261: boolean;
    // 831 obf: f.fso._lns
    private field_9262: number;
    // 831 obf: f.fso._lnt
    private field_9263: number;
    // 831 obf: f.fso._lnv
    private field_9264: number | undefined;
    // 831 obf: f.fso._lnw
    private field_9265: Packet | undefined;
    // 831 obf: f.fso._lnx
    private readonly field_9266: Packet[];
    // 831 obf: f.fso._lnz
    private field_9267: number;
    // 831 obf: f.fso._lou
    private field_9268: Packet | undefined;

    // 831 obf: f.fso.<init>
    constructor(arg0: unknown) {
        this.method_6988 = arg0;
        this.field_9258 = new Array<Packet | undefined>(10);
        this.field_9259 = 0;
        this.field_9260 = 0;
        this.method_6982();
        this.method_6983();
        this.field_9261 = false;
        this.field_9262 = 0;
        this.field_9263 = 0;
        this.field_9264 = undefined;
        this.field_9265 = undefined;
        this.field_9266 = new Array<Packet>(10);
        this.field_9267 = 0;
    }

    // 831 obf: f.fso._qf
    service(): void {
        if (field_9839 > field_9840 + field_9837) {
            const var1 = method_7267();
            var1!.setPos(0);
            var1!.p4(-1);
            (this.method_6988 as (arg0: ArrayBuffer | undefined) => void)(var1!.getData());
        }
    }

    // 831 obf: f.fso._eze
    method_6974(): undefined {
        if (this.field_9268!.getPos() === field_9836) {
            return;
        }
        if (this.field_9260 === this.field_9259 - 1) {
            const var1 = this.field_9268!.getPos() - field_9836;
            this.field_9268!.setPos(0);
            this.field_9268!.p4(var1);
            this.field_9268!.setPos(field_9836 + var1);
            if (this.field_9261) {
                this.method_6982();
                this.field_9260++;
                this.method_6983();
            } else {
                this.method_6975();
            }
        } else {
            this.field_9260++;
            this.method_6983();
        }
    }

    // 831 obf: f.fso._loa
    method_6975(): void {
        (this.method_6988 as (arg0: ArrayBuffer | undefined) => void)(this.field_9268!.getData());
        for (let var1 = 1; var1 < this.field_9259; var1++) {
            this.field_9258[var1 - 1] = this.field_9258[var1];
        }
        this.field_9259--;
        this.method_6982();
        this.method_6983();
    }

    // 831 obf: f.fso._lob
    method_6976(arg0: unknown): undefined;
    method_6976(this: AssetTransferBuffer, arg0: ArrayBuffer): undefined {
        const var1 = new Packet(undefined, arg0);
        const var2 = var1.g4s();
        if (var2 === -1) {
            method_7268(var1);
            return;
        }
        this.field_9266[this.field_9267++] = var1;
        this.field_9263 += var2;
        if (this.field_9265 === undefined) {
            this.field_9265 = var1;
            this.field_9264 = this.field_9263;
        }
    }

    // 831 obf: f.fso._lof
    method_6977(arg0: number): boolean {
        if (arg0 <= this.field_9263) {
            return true;
        } else {
            return false;
        }
    }

    // 831 obf: f.fso._loh
    method_6978(): void {
        this.field_9261 = true;
    }

    // 831 obf: f.fso._loi
    getPos(): number {
        return this.field_9262;
    }

    // 831 obf: f.fso._loj
    setPos(arg0: number): void {
        this.method_6980(arg0 - this.field_9262);
    }

    // 831 obf: f.fso._lok
    method_6979(): number {
        return this.field_9262;
    }

    // 831 obf: f.fso._lom
    method_6980(arg0: number): undefined {
        let var1: number;

        this.field_9262 += arg0;
        if (arg0 < 0) {
            while (true) {
                const var2 = this.field_9268!.getPos() - field_9836;
                if (var2 > -arg0) {
                    this.field_9268!.setPos(this.field_9268!.getPos() + arg0);
                    return;
                } else {
                    arg0 += var2;
                    this.field_9268!.setPos(field_9836);
                    this.field_9260--;
                    this.method_6983();
                }
            }
        } else {
            while (true) {
                const var3 = this.field_9268!.getPos();

                if (this.field_9260 === this.field_9259 - 1) {
                    var1 = field_9835 - field_9836;
                } else {
                    this.field_9268!.setPos(0);
                    var1 = this.field_9268!.g4();
                }
                const var4 = var1 - (var3 - field_9836);
                if (var4 >= arg0) {
                    this.field_9268!.setPos(var3 + arg0);
                    return;
                } else {
                    this.field_9268!.setPos(field_9836 + var1);
                    arg0 -= var4;
                    this.field_9260++;
                    this.method_6983();
                }
            }
        }
        throw new Error('2637 ');
    }

    // 831 obf: f.fso._lop
    method_6981(): void {
        this.field_9261 = false;
        for (let var1 = 0; var1 < this.field_9259 - 1; var1++) {
            (this.method_6988 as (arg0: ArrayBuffer | undefined) => void)(this.field_9258[var1]!.getData());
        }
        this.field_9258[0] = this.field_9258[this.field_9259 - 1];
        this.field_9259 = 1;
        this.field_9260 = 0;
        this.method_6983();
    }

    // 831 obf: f.fso._lor
    method_6982(): void {
        this.field_9258[this.field_9259] = method_7267();
        this.field_9258[this.field_9259]!.setPos(field_9836);
        this.field_9259++;
    }

    // 831 obf: f.fso._lot
    method_6983(): void {
        this.field_9268 = this.field_9258[this.field_9260];
    }

    // 831 obf: f.fso._lov
    method_6984(arg0: number): undefined {
        let var1 = this.field_9264! - (this.field_9265!.getPos() - field_9836);
        if (var1 >= arg0) {
            this.method_6986(arg0);
            this.field_9265!.setPos(this.field_9265!.getPos() + arg0);
            return;
        } else {
            let var2 = 0;
            while (true) {
                const var3 = arg0 - var2;
                const var4 = var1 > var3 ? var3 : var1;
                this.method_6986(var4);
                this.field_9265!.setPos(this.field_9265!.getPos() + var4);
                var2 += var4;
                if (var2 === arg0) {
                    return;
                }
                this.method_6987(arg0 - var2);
                var1 = this.field_9264! - (this.field_9265!.getPos() - field_9836);
            }
        }
    }

    // 831 obf: f.fso._low
    method_6985(arg0: number): void {
        this.field_9262 += arg0;
        if (this.field_9268!.getPos() + arg0 >= field_9835) {
            this.method_6974();
        }
    }

    // 831 obf: f.fso._lhh
    p1(arg0: number): void {
        this.method_6985(1);
        this.field_9268!.p1(arg0);
    }

    // 831 obf: f.fso._lhi
    p2(arg0: number): void {
        this.method_6985(2);
        this.field_9268!.p2(arg0);
    }

    // 831 obf: f.fso._lox
    p3(arg0: number): void {
        this.method_6985(3);
        this.field_9268!.p3(arg0);
    }

    // 831 obf: f.fso._loz
    p4(arg0: number): void {
        this.method_6985(4);
        this.field_9268!.p4(arg0);
    }

    // 831 obf: f.fso._lpb
    pFloat(arg0: unknown): void {
        this.method_6985(4);
        (this.field_9268!.pFloat as (arg0_2: typeof arg0) => void)(arg0);
    }

    // 831 obf: f.fso._lpd
    pjstr(arg0: string): void {
        const var1 = (Packet.sizejstr as ((arg0_2: typeof arg0) => number) & typeof Packet.sizejstr)(arg0);
        this.method_6985(var1 + 2);
        this.field_9268!.p2(var1);
        this.field_9268!.pjstr(arg0);
    }

    // 831 obf: f.fso._lpe
    pArrayBuffer(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        let var1 = this.field_9268!.getRemaining();
        if (var1 >= arg2) {
            this.field_9268!.pArrayBuffer(arg0, arg1, arg2);
            this.method_6985(0);
        } else {
            let var2 = 0;
            while (var2 < arg2) {
                const var3 = arg2 - var2;
                const var4 = var3 > var1 ? var1 : var3;
                this.field_9268!.pArrayBuffer(arg0, arg1 + var2, var4);
                this.method_6985(0);
                var2 += var4;
                var1 = this.field_9268!.getRemaining();
            }
        }
        this.field_9262 += arg2;
    }

    // 831 obf: f.fso._lpg
    method_6986(arg0: number): void {
        if (this.field_9265!.getPos() - field_9836 + arg0 > this.field_9264!) {
            this.method_6987(arg0);
        }
        this.field_9263 -= arg0;
    }

    // 831 obf: f.fso._lph
    method_6987(arg0?: number): void {
        method_7268(this.field_9265);
        for (let var1 = 1; var1 < this.field_9267; var1++) {
            this.field_9266[var1 - 1] = this.field_9266[var1];
        }
        this.field_9267--;
        if (this.field_9267 > 0) {
            this.field_9265 = this.field_9266[0];
            this.field_9265.setPos(0);
            this.field_9264 = this.field_9265.g4();
        } else {
            this.field_9265 = this.field_9264 = undefined;
        }
    }

    // 831 obf: f.fso._lpi
    g1(): number {
        this.method_6986(1);
        return this.field_9265!.g1();
    }

    // 831 obf: f.fso._lpj
    g1s(): number {
        this.method_6986(1);
        return this.field_9265!.g1s();
    }

    // 831 obf: f.fso._lpl
    g2(): number {
        this.method_6986(2);
        return this.field_9265!.g2();
    }

    // 831 obf: f.fso._lpm
    g2s(): number {
        this.method_6986(2);
        return this.field_9265!.g2s();
    }

    // 831 obf: f.fso.g3
    g3(): number {
        this.method_6986(3);
        return this.field_9265!.g3();
    }

    // 831 obf: f.fso._lpn
    g3s(): number {
        this.method_6986(3);
        return this.field_9265!.g3s();
    }

    // 831 obf: f.fso._lpp
    g4(): number {
        this.method_6986(4);
        return this.field_9265!.g4();
    }

    // 831 obf: f.fso._lpr
    g4s(): number {
        this.method_6986(4);
        return this.field_9265!.g4s();
    }

    // 831 obf: f.fso._lpt
    gFloat(): number {
        this.method_6986(4);
        return this.field_9265!.gFloat();
    }

    // 831 obf: f.fso._lpu
    gjstr(): string {
        this.method_6986(2);
        const var1 = this.field_9265!.g2();
        this.method_6986(var1);
        return this.field_9265!.gjstr();
    }

    // 831 obf: f.fso._lpw
    gArrayBuffer(arg0: ArrayBuffer, arg1: number, arg2: number): undefined {
        let var1 = this.field_9264! - (this.field_9265!.getPos() - field_9836);
        if (var1 >= arg2) {
            this.method_6986(arg2);
            this.field_9265!.gArrayBuffer(arg0, arg1, arg2);
            return;
        } else {
            let var2 = 0;
            while (true) {
                const var3 = arg2 - var2;
                const var4 = var1 > var3 ? var3 : var1;
                this.method_6986(var4);
                this.field_9265!.gArrayBuffer(arg0, arg1 + var2, var4);
                var2 += var4;
                if (var2 === arg2) {
                    return;
                }
                this.method_6987(arg2 - var2);
                var1 = this.field_9264! - (this.field_9265!.getPos() - field_9836);
            }
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }

    // 831 obf: f.fso._lqa
    static readonly sizejstr: (arg0: string) => number = (arg0: string): number =>
        (Packet.sizejstr as ((arg0_2: typeof arg0) => number) & typeof Packet.sizejstr)(arg0) + 2;
}
