import { Packet } from '../../../bytepacking/Packet';
// 822 obf: g.fso.i

// 822 obf: g.fso.j
const field_9791 = new Packet(10240);
// 822 obf: g.fso.a
const field_9792 = 1048576;
// 822 obf: g.fso.c
const field_9793 = 4;
// 822 obf: g.fso.e
const field_9794 = 2;
// 822 obf: g.fso.g
const field_9795 = new Array<Packet | undefined>(10);
// 822 obf: g.fso.h
let field_9796 = 0;
// 822 obf: g.fso.d
let field_9797 = 0;

// 822 obf: g.fso.k
const method_7291 = () => {
    if (field_9796 === 0) {
        field_9797++;
        return new Packet(field_9792);
    } else {
        return field_9795[--field_9796];
    }
};

// 822 obf: g.fso.l
const method_7292 = (arg0: Packet | undefined): void => {
    field_9795[field_9796++] = arg0;
};
// 822 obf: g.fso
export class AssetTransferBuffer {
    // 822 obf: g.fso._lnh
    private readonly method_7012: unknown;
    // 822 obf: g.fso._lnj
    private readonly field_9215: (Packet | undefined)[];
    // 822 obf: g.fso._lnl
    private field_9216: number;
    // 822 obf: g.fso._lnn
    private field_9217: number;
    // 822 obf: g.fso._lnq
    private field_9218: boolean;
    // 822 obf: g.fso._lns
    private field_9219: number;
    // 822 obf: g.fso._lnt
    private field_9220: number;
    // 822 obf: g.fso._lnv
    private field_9221: number | undefined;
    // 822 obf: g.fso._lnw
    private field_9222: Packet | undefined;
    // 822 obf: g.fso._lnx
    private readonly field_9223: Packet[];
    // 822 obf: g.fso._lnz
    private field_9224: number;
    // 822 obf: g.fso._lou
    private field_9225: Packet | undefined;

    // 822 obf: g.fso.<init>
    constructor(arg0: unknown) {
        this.method_7012 = arg0;
        this.field_9215 = new Array<Packet | undefined>(10);
        this.field_9216 = 0;
        this.field_9217 = 0;
        this.method_7006();
        this.method_7007();
        this.field_9218 = false;
        this.field_9219 = 0;
        this.field_9220 = 0;
        this.field_9221 = undefined;
        this.field_9222 = undefined;
        this.field_9223 = new Array<Packet>(10);
        this.field_9224 = 0;
    }

    // 822 obf: g.fso._qf
    service(): void {
        if (field_9796 > field_9797 + field_9794) {
            const var1 = method_7291();
            var1!.setPos(0);
            var1!.p4(-1);
            (this.method_7012 as (arg0: ArrayBuffer | undefined) => void)(var1!.getData());
        }
    }

    // 822 obf: g.fso._eze
    method_6998(): undefined {
        if (this.field_9225!.getPos() === field_9793) {
            return;
        }
        if (this.field_9217 === this.field_9216 - 1) {
            const var1 = this.field_9225!.getPos() - field_9793;
            this.field_9225!.setPos(0);
            this.field_9225!.p4(var1);
            this.field_9225!.setPos(field_9793 + var1);
            if (this.field_9218) {
                this.method_7006();
                this.field_9217++;
                this.method_7007();
            } else {
                this.method_6999();
            }
        } else {
            this.field_9217++;
            this.method_7007();
        }
    }

    // 822 obf: g.fso._loa
    method_6999(): void {
        (this.method_7012 as (arg0: ArrayBuffer | undefined) => void)(this.field_9225!.getData());
        for (let var1 = 1; var1 < this.field_9216; var1++) {
            this.field_9215[var1 - 1] = this.field_9215[var1];
        }
        this.field_9216--;
        this.method_7006();
        this.method_7007();
    }

    // 822 obf: g.fso._lob
    method_7000(arg0: unknown): undefined;
    method_7000(this: AssetTransferBuffer, arg0: ArrayBuffer): undefined {
        const var1 = new Packet(undefined, arg0);
        const var2 = var1.g4s();
        if (var2 === -1) {
            method_7292(var1);
            return;
        }
        this.field_9223[this.field_9224++] = var1;
        this.field_9220 += var2;
        if (this.field_9222 === undefined) {
            this.field_9222 = var1;
            this.field_9221 = this.field_9220;
        }
    }

    // 822 obf: g.fso._lof
    method_7001(arg0: number): boolean {
        if (arg0 <= this.field_9220) {
            return true;
        } else {
            return false;
        }
    }

    // 822 obf: g.fso._loh
    method_7002(): void {
        this.field_9218 = true;
    }

    // 822 obf: g.fso._loi
    getPos(): number {
        return this.field_9219;
    }

    // 822 obf: g.fso._loj
    setPos(arg0: number): void {
        this.method_7004(arg0 - this.field_9219);
    }

    // 822 obf: g.fso._lok
    method_7003(): number {
        return this.field_9219;
    }

    // 822 obf: g.fso._lom
    method_7004(arg0: number): undefined {
        let var1: number;

        this.field_9219 += arg0;
        if (arg0 < 0) {
            while (true) {
                const var2 = this.field_9225!.getPos() - field_9793;
                if (var2 > -arg0) {
                    this.field_9225!.setPos(this.field_9225!.getPos() + arg0);
                    return;
                } else {
                    arg0 += var2;
                    this.field_9225!.setPos(field_9793);
                    this.field_9217--;
                    this.method_7007();
                }
            }
        } else {
            while (true) {
                const var3 = this.field_9225!.getPos();

                if (this.field_9217 === this.field_9216 - 1) {
                    var1 = field_9792 - field_9793;
                } else {
                    this.field_9225!.setPos(0);
                    var1 = this.field_9225!.g4();
                }
                const var4 = var1 - (var3 - field_9793);
                if (var4 >= arg0) {
                    this.field_9225!.setPos(var3 + arg0);
                    return;
                } else {
                    this.field_9225!.setPos(field_9793 + var1);
                    arg0 -= var4;
                    this.field_9217++;
                    this.method_7007();
                }
            }
        }
        throw new Error('2637 ');
    }

    // 822 obf: g.fso._lop
    method_7005(): void {
        this.field_9218 = false;
        for (let var1 = 0; var1 < this.field_9216 - 1; var1++) {
            (this.method_7012 as (arg0: ArrayBuffer | undefined) => void)(this.field_9215[var1]!.getData());
        }
        this.field_9215[0] = this.field_9215[this.field_9216 - 1];
        this.field_9216 = 1;
        this.field_9217 = 0;
        this.method_7007();
    }

    // 822 obf: g.fso._lor
    method_7006(): void {
        this.field_9215[this.field_9216] = method_7291();
        this.field_9215[this.field_9216]!.setPos(field_9793);
        this.field_9216++;
    }

    // 822 obf: g.fso._lot
    method_7007(): void {
        this.field_9225 = this.field_9215[this.field_9217];
    }

    // 822 obf: g.fso._lov
    method_7008(arg0: number): undefined {
        let var1 = this.field_9221! - (this.field_9222!.getPos() - field_9793);
        if (var1 >= arg0) {
            this.method_7010(arg0);
            this.field_9222!.setPos(this.field_9222!.getPos() + arg0);
            return;
        } else {
            let var2 = 0;
            while (true) {
                const var3 = arg0 - var2;
                const var4 = var1 > var3 ? var3 : var1;
                this.method_7010(var4);
                this.field_9222!.setPos(this.field_9222!.getPos() + var4);
                var2 += var4;
                if (var2 === arg0) {
                    return;
                }
                this.method_7011(arg0 - var2);
                var1 = this.field_9221! - (this.field_9222!.getPos() - field_9793);
            }
        }
    }

    // 822 obf: g.fso._low
    method_7009(arg0: number): void {
        this.field_9219 += arg0;
        if (this.field_9225!.getPos() + arg0 >= field_9792) {
            this.method_6998();
        }
    }

    // 822 obf: g.fso._lhh
    p1(arg0: number): void {
        this.method_7009(1);
        this.field_9225!.p1(arg0);
    }

    // 822 obf: g.fso._lhi
    p2(arg0: number): void {
        this.method_7009(2);
        this.field_9225!.p2(arg0);
    }

    // 822 obf: g.fso._lox
    p3(arg0: number): void {
        this.method_7009(3);
        this.field_9225!.p3(arg0);
    }

    // 822 obf: g.fso._loz
    p4(arg0: number): void {
        this.method_7009(4);
        this.field_9225!.p4(arg0);
    }

    // 822 obf: g.fso._lpb
    pFloat(arg0: unknown): void {
        this.method_7009(4);
        (this.field_9225!.pFloat as (arg0_2: typeof arg0) => void)(arg0);
    }

    // 822 obf: g.fso._lpd
    pjstr(arg0: string): void {
        const var1 = (Packet.sizejstr as ((arg0_2: typeof arg0) => number) & typeof Packet.sizejstr)(arg0);
        this.method_7009(var1 + 2);
        this.field_9225!.p2(var1);
        this.field_9225!.pjstr(arg0);
    }

    // 822 obf: g.fso._lpe
    pArrayBuffer(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        let var1 = this.field_9225!.getRemaining();
        if (var1 >= arg2) {
            this.field_9225!.pArrayBuffer(arg0, arg1, arg2);
            this.method_7009(0);
        } else {
            let var2 = 0;
            while (var2 < arg2) {
                const var3 = arg2 - var2;
                const var4 = var3 > var1 ? var1 : var3;
                this.field_9225!.pArrayBuffer(arg0, arg1 + var2, var4);
                this.method_7009(0);
                var2 += var4;
                var1 = this.field_9225!.getRemaining();
            }
        }
        this.field_9219 += arg2;
    }

    // 822 obf: g.fso._lpg
    method_7010(arg0: number): void {
        if (this.field_9222!.getPos() - field_9793 + arg0 > this.field_9221!) {
            this.method_7011(arg0);
        }
        this.field_9220 -= arg0;
    }

    // 822 obf: g.fso._lph
    method_7011(arg0?: number): void {
        method_7292(this.field_9222);
        for (let var1 = 1; var1 < this.field_9224; var1++) {
            this.field_9223[var1 - 1] = this.field_9223[var1];
        }
        this.field_9224--;
        if (this.field_9224 > 0) {
            this.field_9222 = this.field_9223[0];
            this.field_9222.setPos(0);
            this.field_9221 = this.field_9222.g4();
        } else {
            this.field_9222 = this.field_9221 = undefined;
        }
    }

    // 822 obf: g.fso._lpi
    g1(): number {
        this.method_7010(1);
        return this.field_9222!.g1();
    }

    // 822 obf: g.fso._lpj
    g1s(): number {
        this.method_7010(1);
        return this.field_9222!.g1s();
    }

    // 822 obf: g.fso._lpl
    g2(): number {
        this.method_7010(2);
        return this.field_9222!.g2();
    }

    // 822 obf: g.fso._lpm
    g2s(): number {
        this.method_7010(2);
        return this.field_9222!.g2s();
    }

    // 822 obf: g.fso.g3
    g3(): number {
        this.method_7010(3);
        return this.field_9222!.g3();
    }

    // 822 obf: g.fso._lpn
    g3s(): number {
        this.method_7010(3);
        return this.field_9222!.g3s();
    }

    // 822 obf: g.fso._lpp
    g4(): number {
        this.method_7010(4);
        return this.field_9222!.g4();
    }

    // 822 obf: g.fso._lpr
    g4s(): number {
        this.method_7010(4);
        return this.field_9222!.g4s();
    }

    // 822 obf: g.fso._lpt
    gFloat(): number {
        this.method_7010(4);
        return this.field_9222!.gFloat();
    }

    // 822 obf: g.fso._lpu
    gjstr(): string {
        this.method_7010(2);
        const var1 = this.field_9222!.g2();
        this.method_7010(var1);
        return this.field_9222!.gjstr();
    }

    // 822 obf: g.fso._lpw
    gArrayBuffer(arg0: ArrayBuffer, arg1: number, arg2: number): undefined {
        let var1 = this.field_9221! - (this.field_9222!.getPos() - field_9793);
        if (var1 >= arg2) {
            this.method_7010(arg2);
            this.field_9222!.gArrayBuffer(arg0, arg1, arg2);
            return;
        } else {
            let var2 = 0;
            while (true) {
                const var3 = arg2 - var2;
                const var4 = var1 > var3 ? var3 : var1;
                this.method_7010(var4);
                this.field_9222!.gArrayBuffer(arg0, arg1 + var2, var4);
                var2 += var4;
                if (var2 === arg2) {
                    return;
                }
                this.method_7011(arg2 - var2);
                var1 = this.field_9221! - (this.field_9222!.getPos() - field_9793);
            }
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }

    // 822 obf: g.fso._lqa
    static readonly sizejstr: (arg0: string) => number = (arg0: string): number =>
        (Packet.sizejstr as ((arg0_2: typeof arg0) => number) & typeof Packet.sizejstr)(arg0) + 2;
}
