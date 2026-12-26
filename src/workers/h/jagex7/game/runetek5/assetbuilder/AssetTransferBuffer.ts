import { Packet } from '../../../bytepacking/Packet';
// 855 obf: h.fso.i

// 855 obf: h.fso.j
const field_9764 = new Packet(10240);
// 855 obf: h.fso.a
const field_9765 = 1048576;
// 855 obf: h.fso.c
const field_9766 = 4;
// 855 obf: h.fso.e
const field_9767 = 2;
// 855 obf: h.fso.g
const field_9768 = new Array<Packet | undefined>(10);
// 855 obf: h.fso.h
let field_9769 = 0;
// 855 obf: h.fso.d
let field_9770 = 0;

// 855 obf: h.fso.k
const method_7278 = () => {
    if (field_9769 === 0) {
        field_9770++;
        return new Packet(field_9765);
    } else {
        return field_9768[--field_9769];
    }
};

// 855 obf: h.fso.l
const method_7279 = (arg0: Packet | undefined): void => {
    field_9768[field_9769++] = arg0;
};
// 855 obf: h.fso
export class AssetTransferBuffer {
    // 855 obf: h.fso._lnh
    private readonly method_6999: unknown;
    // 855 obf: h.fso._lnj
    private readonly field_9188: (Packet | undefined)[];
    // 855 obf: h.fso._lnl
    private field_9189: number;
    // 855 obf: h.fso._lnn
    private field_9190: number;
    // 855 obf: h.fso._lnq
    private field_9191: boolean;
    // 855 obf: h.fso._lns
    private field_9192: number;
    // 855 obf: h.fso._lnt
    private field_9193: number;
    // 855 obf: h.fso._lnv
    private field_9194: number | undefined;
    // 855 obf: h.fso._lnw
    private field_9195: Packet | undefined;
    // 855 obf: h.fso._lnx
    private readonly field_9196: Packet[];
    // 855 obf: h.fso._lnz
    private field_9197: number;
    // 855 obf: h.fso._lou
    private field_9198: Packet | undefined;

    // 855 obf: h.fso.<init>
    constructor(arg0: unknown) {
        this.method_6999 = arg0;
        this.field_9188 = new Array<Packet | undefined>(10);
        this.field_9189 = 0;
        this.field_9190 = 0;
        this.method_6993();
        this.method_6994();
        this.field_9191 = false;
        this.field_9192 = 0;
        this.field_9193 = 0;
        this.field_9194 = undefined;
        this.field_9195 = undefined;
        this.field_9196 = new Array<Packet>(10);
        this.field_9197 = 0;
    }

    // 855 obf: h.fso._qf
    service(): void {
        if (field_9769 > field_9770 + field_9767) {
            const var1 = method_7278();
            var1!.setPos(0);
            var1!.p4(-1);
            (this.method_6999 as (arg0: ArrayBuffer | undefined) => void)(var1!.getData());
        }
    }

    // 855 obf: h.fso._eze
    method_6985(): undefined {
        if (this.field_9198!.getPos() === field_9766) {
            return;
        }
        if (this.field_9190 === this.field_9189 - 1) {
            const var1 = this.field_9198!.getPos() - field_9766;
            this.field_9198!.setPos(0);
            this.field_9198!.p4(var1);
            this.field_9198!.setPos(field_9766 + var1);
            if (this.field_9191) {
                this.method_6993();
                this.field_9190++;
                this.method_6994();
            } else {
                this.method_6986();
            }
        } else {
            this.field_9190++;
            this.method_6994();
        }
    }

    // 855 obf: h.fso._loa
    method_6986(): void {
        (this.method_6999 as (arg0: ArrayBuffer | undefined) => void)(this.field_9198!.getData());
        for (let var1 = 1; var1 < this.field_9189; var1++) {
            this.field_9188[var1 - 1] = this.field_9188[var1];
        }
        this.field_9189--;
        this.method_6993();
        this.method_6994();
    }

    // 855 obf: h.fso._lob
    method_6987(arg0: unknown): undefined;
    method_6987(this: AssetTransferBuffer, arg0: ArrayBuffer): undefined {
        const var1 = new Packet(undefined, arg0);
        const var2 = var1.g4s();
        if (var2 === -1) {
            method_7279(var1);
            return;
        }
        this.field_9196[this.field_9197++] = var1;
        this.field_9193 += var2;
        if (this.field_9195 === undefined) {
            this.field_9195 = var1;
            this.field_9194 = this.field_9193;
        }
    }

    // 855 obf: h.fso._lof
    method_6988(arg0: number): boolean {
        if (arg0 <= this.field_9193) {
            return true;
        } else {
            return false;
        }
    }

    // 855 obf: h.fso._loh
    method_6989(): void {
        this.field_9191 = true;
    }

    // 855 obf: h.fso._loi
    getPos(): number {
        return this.field_9192;
    }

    // 855 obf: h.fso._loj
    setPos(arg0: number): void {
        this.method_6991(arg0 - this.field_9192);
    }

    // 855 obf: h.fso._lok
    method_6990(): number {
        return this.field_9192;
    }

    // 855 obf: h.fso._lom
    method_6991(arg0: number): undefined {
        let var1: number;

        this.field_9192 += arg0;
        if (arg0 < 0) {
            while (true) {
                const var2 = this.field_9198!.getPos() - field_9766;
                if (var2 > -arg0) {
                    this.field_9198!.setPos(this.field_9198!.getPos() + arg0);
                    return;
                } else {
                    arg0 += var2;
                    this.field_9198!.setPos(field_9766);
                    this.field_9190--;
                    this.method_6994();
                }
            }
        } else {
            while (true) {
                const var3 = this.field_9198!.getPos();

                if (this.field_9190 === this.field_9189 - 1) {
                    var1 = field_9765 - field_9766;
                } else {
                    this.field_9198!.setPos(0);
                    var1 = this.field_9198!.g4();
                }
                const var4 = var1 - (var3 - field_9766);
                if (var4 >= arg0) {
                    this.field_9198!.setPos(var3 + arg0);
                    return;
                } else {
                    this.field_9198!.setPos(field_9766 + var1);
                    arg0 -= var4;
                    this.field_9190++;
                    this.method_6994();
                }
            }
        }
        throw new Error('2637 ');
    }

    // 855 obf: h.fso._lop
    method_6992(): void {
        this.field_9191 = false;
        for (let var1 = 0; var1 < this.field_9189 - 1; var1++) {
            (this.method_6999 as (arg0: ArrayBuffer | undefined) => void)(this.field_9188[var1]!.getData());
        }
        this.field_9188[0] = this.field_9188[this.field_9189 - 1];
        this.field_9189 = 1;
        this.field_9190 = 0;
        this.method_6994();
    }

    // 855 obf: h.fso._lor
    method_6993(): void {
        this.field_9188[this.field_9189] = method_7278();
        this.field_9188[this.field_9189]!.setPos(field_9766);
        this.field_9189++;
    }

    // 855 obf: h.fso._lot
    method_6994(): void {
        this.field_9198 = this.field_9188[this.field_9190];
    }

    // 855 obf: h.fso._lov
    method_6995(arg0: number): undefined {
        let var1 = this.field_9194! - (this.field_9195!.getPos() - field_9766);
        if (var1 >= arg0) {
            this.method_6997(arg0);
            this.field_9195!.setPos(this.field_9195!.getPos() + arg0);
            return;
        } else {
            let var2 = 0;
            while (true) {
                const var3 = arg0 - var2;
                const var4 = var1 > var3 ? var3 : var1;
                this.method_6997(var4);
                this.field_9195!.setPos(this.field_9195!.getPos() + var4);
                var2 += var4;
                if (var2 === arg0) {
                    return;
                }
                this.method_6998(arg0 - var2);
                var1 = this.field_9194! - (this.field_9195!.getPos() - field_9766);
            }
        }
    }

    // 855 obf: h.fso._low
    method_6996(arg0: number): void {
        this.field_9192 += arg0;
        if (this.field_9198!.getPos() + arg0 >= field_9765) {
            this.method_6985();
        }
    }

    // 855 obf: h.fso._lhh
    p1(arg0: number): void {
        this.method_6996(1);
        this.field_9198!.p1(arg0);
    }

    // 855 obf: h.fso._lhi
    p2(arg0: number): void {
        this.method_6996(2);
        this.field_9198!.p2(arg0);
    }

    // 855 obf: h.fso._lox
    p3(arg0: number): void {
        this.method_6996(3);
        this.field_9198!.p3(arg0);
    }

    // 855 obf: h.fso._loz
    p4(arg0: number): void {
        this.method_6996(4);
        this.field_9198!.p4(arg0);
    }

    // 855 obf: h.fso._lpb
    pFloat(arg0: unknown): void {
        this.method_6996(4);
        (this.field_9198!.pFloat as (arg0_2: typeof arg0) => void)(arg0);
    }

    // 855 obf: h.fso._lpd
    pjstr(arg0: string): void {
        const var1 = (Packet.sizejstr as ((arg0_2: typeof arg0) => number) & typeof Packet.sizejstr)(arg0);
        this.method_6996(var1 + 2);
        this.field_9198!.p2(var1);
        this.field_9198!.pjstr(arg0);
    }

    // 855 obf: h.fso._lpe
    pArrayBuffer(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        let var1 = this.field_9198!.getRemaining();
        if (var1 >= arg2) {
            this.field_9198!.pArrayBuffer(arg0, arg1, arg2);
            this.method_6996(0);
        } else {
            let var2 = 0;
            while (var2 < arg2) {
                const var3 = arg2 - var2;
                const var4 = var3 > var1 ? var1 : var3;
                this.field_9198!.pArrayBuffer(arg0, arg1 + var2, var4);
                this.method_6996(0);
                var2 += var4;
                var1 = this.field_9198!.getRemaining();
            }
        }
        this.field_9192 += arg2;
    }

    // 855 obf: h.fso._lpg
    method_6997(arg0: number): void {
        if (this.field_9195!.getPos() - field_9766 + arg0 > this.field_9194!) {
            this.method_6998(arg0);
        }
        this.field_9193 -= arg0;
    }

    // 855 obf: h.fso._lph
    method_6998(arg0?: number): void {
        method_7279(this.field_9195);
        for (let var1 = 1; var1 < this.field_9197; var1++) {
            this.field_9196[var1 - 1] = this.field_9196[var1];
        }
        this.field_9197--;
        if (this.field_9197 > 0) {
            this.field_9195 = this.field_9196[0];
            this.field_9195.setPos(0);
            this.field_9194 = this.field_9195.g4();
        } else {
            this.field_9195 = this.field_9194 = undefined;
        }
    }

    // 855 obf: h.fso._lpi
    g1(): number {
        this.method_6997(1);
        return this.field_9195!.g1();
    }

    // 855 obf: h.fso._lpj
    g1s(): number {
        this.method_6997(1);
        return this.field_9195!.g1s();
    }

    // 855 obf: h.fso._lpl
    g2(): number {
        this.method_6997(2);
        return this.field_9195!.g2();
    }

    // 855 obf: h.fso._lpm
    g2s(): number {
        this.method_6997(2);
        return this.field_9195!.g2s();
    }

    // 855 obf: h.fso.g3
    g3(): number {
        this.method_6997(3);
        return this.field_9195!.g3();
    }

    // 855 obf: h.fso._lpn
    g3s(): number {
        this.method_6997(3);
        return this.field_9195!.g3s();
    }

    // 855 obf: h.fso._lpp
    g4(): number {
        this.method_6997(4);
        return this.field_9195!.g4();
    }

    // 855 obf: h.fso._lpr
    g4s(): number {
        this.method_6997(4);
        return this.field_9195!.g4s();
    }

    // 855 obf: h.fso._lpt
    gFloat(): number {
        this.method_6997(4);
        return this.field_9195!.gFloat();
    }

    // 855 obf: h.fso._lpu
    gjstr(): string {
        this.method_6997(2);
        const var1 = this.field_9195!.g2();
        this.method_6997(var1);
        return this.field_9195!.gjstr();
    }

    // 855 obf: h.fso._lpw
    gArrayBuffer(arg0: ArrayBuffer, arg1: number, arg2: number): undefined {
        let var1 = this.field_9194! - (this.field_9195!.getPos() - field_9766);
        if (var1 >= arg2) {
            this.method_6997(arg2);
            this.field_9195!.gArrayBuffer(arg0, arg1, arg2);
            return;
        } else {
            let var2 = 0;
            while (true) {
                const var3 = arg2 - var2;
                const var4 = var1 > var3 ? var3 : var1;
                this.method_6997(var4);
                this.field_9195!.gArrayBuffer(arg0, arg1 + var2, var4);
                var2 += var4;
                if (var2 === arg2) {
                    return;
                }
                this.method_6998(arg2 - var2);
                var1 = this.field_9194! - (this.field_9195!.getPos() - field_9766);
            }
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }

    // 855 obf: h.fso._lqa
    static readonly sizejstr: (arg0: string) => number = (arg0: string): number =>
        (Packet.sizejstr as ((arg0_2: typeof arg0) => number) & typeof Packet.sizejstr)(arg0) + 2;
}
