import { Packet } from '../../../bytepacking/Packet';
// 854 obf: g.fso.i

// 854 obf: g.fso.j
const field_9770 = new Packet(10240);
// 854 obf: g.fso.a
const field_9771 = 1048576;
// 854 obf: g.fso.c
const field_9772 = 4;
// 854 obf: g.fso.e
const field_9773 = 2;
// 854 obf: g.fso.g
const field_9774 = new Array<Packet | undefined>(10);
// 854 obf: g.fso.h
let field_9775 = 0;
// 854 obf: g.fso.d
let field_9776 = 0;

// 854 obf: g.fso.k
const method_7275 = () => {
    if (field_9775 === 0) {
        field_9776++;
        return new Packet(field_9771);
    } else {
        return field_9774[--field_9775];
    }
};

// 854 obf: g.fso.l
const method_7276 = (arg0: Packet | undefined): void => {
    field_9774[field_9775++] = arg0;
};
// 854 obf: g.fso
export class AssetTransferBuffer {
    // 854 obf: g.fso._lnh
    private readonly method_6996: unknown;
    // 854 obf: g.fso._lnj
    private readonly field_9194: (Packet | undefined)[];
    // 854 obf: g.fso._lnl
    private field_9195: number;
    // 854 obf: g.fso._lnn
    private field_9196: number;
    // 854 obf: g.fso._lnq
    private field_9197: boolean;
    // 854 obf: g.fso._lns
    private field_9198: number;
    // 854 obf: g.fso._lnt
    private field_9199: number;
    // 854 obf: g.fso._lnv
    private field_9200: number | undefined;
    // 854 obf: g.fso._lnw
    private field_9201: Packet | undefined;
    // 854 obf: g.fso._lnx
    private readonly field_9202: Packet[];
    // 854 obf: g.fso._lnz
    private field_9203: number;
    // 854 obf: g.fso._lou
    private field_9204: Packet | undefined;

    // 854 obf: g.fso.<init>
    constructor(arg0: unknown) {
        this.method_6996 = arg0;
        this.field_9194 = new Array<Packet | undefined>(10);
        this.field_9195 = 0;
        this.field_9196 = 0;
        this.method_6990();
        this.method_6991();
        this.field_9197 = false;
        this.field_9198 = 0;
        this.field_9199 = 0;
        this.field_9200 = undefined;
        this.field_9201 = undefined;
        this.field_9202 = new Array<Packet>(10);
        this.field_9203 = 0;
    }

    // 854 obf: g.fso._qf
    service(): void {
        if (field_9775 > field_9776 + field_9773) {
            const var1 = method_7275();
            var1!.setPos(0);
            var1!.p4(-1);
            (this.method_6996 as (arg0: ArrayBuffer | undefined) => void)(var1!.getData());
        }
    }

    // 854 obf: g.fso._eze
    method_6982(): undefined {
        if (this.field_9204!.getPos() === field_9772) {
            return;
        }
        if (this.field_9196 === this.field_9195 - 1) {
            const var1 = this.field_9204!.getPos() - field_9772;
            this.field_9204!.setPos(0);
            this.field_9204!.p4(var1);
            this.field_9204!.setPos(field_9772 + var1);
            if (this.field_9197) {
                this.method_6990();
                this.field_9196++;
                this.method_6991();
            } else {
                this.method_6983();
            }
        } else {
            this.field_9196++;
            this.method_6991();
        }
    }

    // 854 obf: g.fso._loa
    method_6983(): void {
        (this.method_6996 as (arg0: ArrayBuffer | undefined) => void)(this.field_9204!.getData());
        for (let var1 = 1; var1 < this.field_9195; var1++) {
            this.field_9194[var1 - 1] = this.field_9194[var1];
        }
        this.field_9195--;
        this.method_6990();
        this.method_6991();
    }

    // 854 obf: g.fso._lob
    method_6984(arg0: unknown): undefined;
    method_6984(this: AssetTransferBuffer, arg0: ArrayBuffer): undefined {
        const var1 = new Packet(undefined, arg0);
        const var2 = var1.g4s();
        if (var2 === -1) {
            method_7276(var1);
            return;
        }
        this.field_9202[this.field_9203++] = var1;
        this.field_9199 += var2;
        if (this.field_9201 === undefined) {
            this.field_9201 = var1;
            this.field_9200 = this.field_9199;
        }
    }

    // 854 obf: g.fso._lof
    method_6985(arg0: number): boolean {
        if (arg0 <= this.field_9199) {
            return true;
        } else {
            return false;
        }
    }

    // 854 obf: g.fso._loh
    method_6986(): void {
        this.field_9197 = true;
    }

    // 854 obf: g.fso._loi
    getPos(): number {
        return this.field_9198;
    }

    // 854 obf: g.fso._loj
    setPos(arg0: number): void {
        this.method_6988(arg0 - this.field_9198);
    }

    // 854 obf: g.fso._lok
    method_6987(): number {
        return this.field_9198;
    }

    // 854 obf: g.fso._lom
    method_6988(arg0: number): undefined {
        let var1: number;

        this.field_9198 += arg0;
        if (arg0 < 0) {
            while (true) {
                const var2 = this.field_9204!.getPos() - field_9772;
                if (var2 > -arg0) {
                    this.field_9204!.setPos(this.field_9204!.getPos() + arg0);
                    return;
                } else {
                    arg0 += var2;
                    this.field_9204!.setPos(field_9772);
                    this.field_9196--;
                    this.method_6991();
                }
            }
        } else {
            while (true) {
                const var3 = this.field_9204!.getPos();

                if (this.field_9196 === this.field_9195 - 1) {
                    var1 = field_9771 - field_9772;
                } else {
                    this.field_9204!.setPos(0);
                    var1 = this.field_9204!.g4();
                }
                const var4 = var1 - (var3 - field_9772);
                if (var4 >= arg0) {
                    this.field_9204!.setPos(var3 + arg0);
                    return;
                } else {
                    this.field_9204!.setPos(field_9772 + var1);
                    arg0 -= var4;
                    this.field_9196++;
                    this.method_6991();
                }
            }
        }
        throw new Error('2637 ');
    }

    // 854 obf: g.fso._lop
    method_6989(): void {
        this.field_9197 = false;
        for (let var1 = 0; var1 < this.field_9195 - 1; var1++) {
            (this.method_6996 as (arg0: ArrayBuffer | undefined) => void)(this.field_9194[var1]!.getData());
        }
        this.field_9194[0] = this.field_9194[this.field_9195 - 1];
        this.field_9195 = 1;
        this.field_9196 = 0;
        this.method_6991();
    }

    // 854 obf: g.fso._lor
    method_6990(): void {
        this.field_9194[this.field_9195] = method_7275();
        this.field_9194[this.field_9195]!.setPos(field_9772);
        this.field_9195++;
    }

    // 854 obf: g.fso._lot
    method_6991(): void {
        this.field_9204 = this.field_9194[this.field_9196];
    }

    // 854 obf: g.fso._lov
    method_6992(arg0: number): undefined {
        let var1 = this.field_9200! - (this.field_9201!.getPos() - field_9772);
        if (var1 >= arg0) {
            this.method_6994(arg0);
            this.field_9201!.setPos(this.field_9201!.getPos() + arg0);
            return;
        } else {
            let var2 = 0;
            while (true) {
                const var3 = arg0 - var2;
                const var4 = var1 > var3 ? var3 : var1;
                this.method_6994(var4);
                this.field_9201!.setPos(this.field_9201!.getPos() + var4);
                var2 += var4;
                if (var2 === arg0) {
                    return;
                }
                this.method_6995(arg0 - var2);
                var1 = this.field_9200! - (this.field_9201!.getPos() - field_9772);
            }
        }
    }

    // 854 obf: g.fso._low
    method_6993(arg0: number): void {
        this.field_9198 += arg0;
        if (this.field_9204!.getPos() + arg0 >= field_9771) {
            this.method_6982();
        }
    }

    // 854 obf: g.fso._lhh
    p1(arg0: number): void {
        this.method_6993(1);
        this.field_9204!.p1(arg0);
    }

    // 854 obf: g.fso._lhi
    p2(arg0: number): void {
        this.method_6993(2);
        this.field_9204!.p2(arg0);
    }

    // 854 obf: g.fso._lox
    p3(arg0: number): void {
        this.method_6993(3);
        this.field_9204!.p3(arg0);
    }

    // 854 obf: g.fso._loz
    p4(arg0: number): void {
        this.method_6993(4);
        this.field_9204!.p4(arg0);
    }

    // 854 obf: g.fso._lpb
    pFloat(arg0: unknown): void {
        this.method_6993(4);
        (this.field_9204!.pFloat as (arg0_2: typeof arg0) => void)(arg0);
    }

    // 854 obf: g.fso._lpd
    pjstr(arg0: string): void {
        const var1 = (Packet.sizejstr as ((arg0_2: typeof arg0) => number) & typeof Packet.sizejstr)(arg0);
        this.method_6993(var1 + 2);
        this.field_9204!.p2(var1);
        this.field_9204!.pjstr(arg0);
    }

    // 854 obf: g.fso._lpe
    pArrayBuffer(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        let var1 = this.field_9204!.getRemaining();
        if (var1 >= arg2) {
            this.field_9204!.pArrayBuffer(arg0, arg1, arg2);
            this.method_6993(0);
        } else {
            let var2 = 0;
            while (var2 < arg2) {
                const var3 = arg2 - var2;
                const var4 = var3 > var1 ? var1 : var3;
                this.field_9204!.pArrayBuffer(arg0, arg1 + var2, var4);
                this.method_6993(0);
                var2 += var4;
                var1 = this.field_9204!.getRemaining();
            }
        }
        this.field_9198 += arg2;
    }

    // 854 obf: g.fso._lpg
    method_6994(arg0: number): void {
        if (this.field_9201!.getPos() - field_9772 + arg0 > this.field_9200!) {
            this.method_6995(arg0);
        }
        this.field_9199 -= arg0;
    }

    // 854 obf: g.fso._lph
    method_6995(arg0?: number): void {
        method_7276(this.field_9201);
        for (let var1 = 1; var1 < this.field_9203; var1++) {
            this.field_9202[var1 - 1] = this.field_9202[var1];
        }
        this.field_9203--;
        if (this.field_9203 > 0) {
            this.field_9201 = this.field_9202[0];
            this.field_9201.setPos(0);
            this.field_9200 = this.field_9201.g4();
        } else {
            this.field_9201 = this.field_9200 = undefined;
        }
    }

    // 854 obf: g.fso._lpi
    g1(): number {
        this.method_6994(1);
        return this.field_9201!.g1();
    }

    // 854 obf: g.fso._lpj
    g1s(): number {
        this.method_6994(1);
        return this.field_9201!.g1s();
    }

    // 854 obf: g.fso._lpl
    g2(): number {
        this.method_6994(2);
        return this.field_9201!.g2();
    }

    // 854 obf: g.fso._lpm
    g2s(): number {
        this.method_6994(2);
        return this.field_9201!.g2s();
    }

    // 854 obf: g.fso.g3
    g3(): number {
        this.method_6994(3);
        return this.field_9201!.g3();
    }

    // 854 obf: g.fso._lpn
    g3s(): number {
        this.method_6994(3);
        return this.field_9201!.g3s();
    }

    // 854 obf: g.fso._lpp
    g4(): number {
        this.method_6994(4);
        return this.field_9201!.g4();
    }

    // 854 obf: g.fso._lpr
    g4s(): number {
        this.method_6994(4);
        return this.field_9201!.g4s();
    }

    // 854 obf: g.fso._lpt
    gFloat(): number {
        this.method_6994(4);
        return this.field_9201!.gFloat();
    }

    // 854 obf: g.fso._lpu
    gjstr(): string {
        this.method_6994(2);
        const var1 = this.field_9201!.g2();
        this.method_6994(var1);
        return this.field_9201!.gjstr();
    }

    // 854 obf: g.fso._lpw
    gArrayBuffer(arg0: ArrayBuffer, arg1: number, arg2: number): undefined {
        let var1 = this.field_9200! - (this.field_9201!.getPos() - field_9772);
        if (var1 >= arg2) {
            this.method_6994(arg2);
            this.field_9201!.gArrayBuffer(arg0, arg1, arg2);
            return;
        } else {
            let var2 = 0;
            while (true) {
                const var3 = arg2 - var2;
                const var4 = var1 > var3 ? var3 : var1;
                this.method_6994(var4);
                this.field_9201!.gArrayBuffer(arg0, arg1 + var2, var4);
                var2 += var4;
                if (var2 === arg2) {
                    return;
                }
                this.method_6995(arg2 - var2);
                var1 = this.field_9200! - (this.field_9201!.getPos() - field_9772);
            }
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }

    // 854 obf: g.fso._lqa
    static readonly sizejstr: (arg0: string) => number = (arg0: string): number =>
        (Packet.sizejstr as ((arg0_2: typeof arg0) => number) & typeof Packet.sizejstr)(arg0) + 2;
}
