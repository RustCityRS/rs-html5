import { Packet } from '../../../bytepacking/Packet';
// 858 obf: bootstrap.nc.h

// 858 obf: bootstrap.nc.j
const field_4816 = new Packet(10240);
// 858 obf: bootstrap.nc.a
const field_4817 = 1048576;
// 858 obf: bootstrap.nc.i
const field_4818 = 4;
// 858 obf: bootstrap.nc.d
const field_4819 = 2;
// 858 obf: bootstrap.nc.e
const field_4820 = new Array<Packet | undefined>(10);
// 858 obf: bootstrap.nc.g
let field_4821 = 0;
// 858 obf: bootstrap.nc.c
let field_4822 = 0;

// 858 obf: bootstrap.nc.k
const method_4037 = () => {
    if (field_4821 === 0) {
        field_4822++;
        return new Packet(field_4817);
    } else {
        return field_4820[--field_4821];
    }
};

// 858 obf: bootstrap.nc.m
const method_4038 = (arg0: Packet | undefined): void => {
    field_4820[field_4821++] = arg0;
};
// 858 obf: bootstrap.nc
export class AssetTransferBuffer {
    // 858 obf: bootstrap.nc._ueg
    private readonly method_2697: unknown;
    // 858 obf: bootstrap.nc._uei
    private readonly field_2197: (Packet | undefined)[];
    // 858 obf: bootstrap.nc._uek
    private field_2198: number;
    // 858 obf: bootstrap.nc._uel
    private field_2199: number;
    // 858 obf: bootstrap.nc._uen
    private field_2200: boolean;
    // 858 obf: bootstrap.nc._ueo
    private field_2201: number;
    // 858 obf: bootstrap.nc._uep
    private field_2202: number;
    // 858 obf: bootstrap.nc._uer
    private field_2203: number | undefined;
    // 858 obf: bootstrap.nc._ues
    private field_2204: Packet | undefined;
    // 858 obf: bootstrap.nc._ueu
    private readonly field_2205: Packet[];
    // 858 obf: bootstrap.nc._uew
    private field_2206: number;
    // 858 obf: bootstrap.nc._ufn
    private field_2207: Packet | undefined;

    // 858 obf: bootstrap.nc.<init>
    constructor(arg0: unknown) {
        this.method_2697 = arg0;
        this.field_2197 = new Array<Packet | undefined>(10);
        this.field_2198 = 0;
        this.field_2199 = 0;
        this.method_2691();
        this.method_2692();
        this.field_2200 = false;
        this.field_2201 = 0;
        this.field_2202 = 0;
        this.field_2203 = undefined;
        this.field_2204 = undefined;
        this.field_2205 = new Array<Packet>(10);
        this.field_2206 = 0;
    }

    // 858 obf: bootstrap.nc._pk
    service(): void {
        if (field_4821 > field_4822 + field_4819) {
            const var1 = method_4037();
            var1!.setPos(0);
            var1!.p4(-1);
            (this.method_2697 as (arg0: ArrayBuffer | undefined) => void)(var1!.getData());
        }
    }

    // 858 obf: bootstrap.nc._dww
    method_2684(): undefined {
        if (this.field_2207!.getPos() === field_4818) {
            return;
        }
        if (this.field_2199 === this.field_2198 - 1) {
            const var1 = this.field_2207!.getPos() - field_4818;
            this.field_2207!.setPos(0);
            this.field_2207!.p4(var1);
            this.field_2207!.setPos(field_4818 + var1);
            if (this.field_2200) {
                this.method_2691();
                this.field_2199++;
                this.method_2692();
            } else {
                this.method_1016();
            }
        } else {
            this.field_2199++;
            this.method_2692();
        }
    }

    // 858 obf: bootstrap.nc._uey
    method_1016(): void {
        (this.method_2697 as (arg0: ArrayBuffer | undefined) => void)(this.field_2207!.getData());
        for (let var1 = 1; var1 < this.field_2198; var1++) {
            this.field_2197[var1 - 1] = this.field_2197[var1];
        }
        this.field_2198--;
        this.method_2691();
        this.method_2692();
    }

    // 858 obf: bootstrap.nc._ufa
    method_2685(arg0: ArrayBuffer): undefined {
        const var1 = new Packet(undefined, arg0);
        const var2 = var1.g4s();
        if (var2 === -1) {
            method_4038(var1);
            return;
        }
        this.field_2205[this.field_2206++] = var1;
        this.field_2202 += var2;
        if (this.field_2204 === undefined) {
            this.field_2204 = var1;
            this.field_2203 = this.field_2202;
        }
    }

    // 858 obf: bootstrap.nc._ufc
    method_2686(arg0: number): boolean {
        if (arg0 <= this.field_2202) {
            return true;
        } else {
            return false;
        }
    }

    // 858 obf: bootstrap.nc._ufe
    method_2687(): void {
        this.field_2200 = true;
    }

    // 858 obf: bootstrap.nc._jde
    getPos(): number {
        return this.field_2201;
    }

    // 858 obf: bootstrap.nc._jdc
    setPos(arg0: number): void {
        this.method_2689(arg0 - this.field_2201);
    }

    // 858 obf: bootstrap.nc._uff
    method_2688(): number {
        return this.field_2201;
    }

    // 858 obf: bootstrap.nc._ufh
    method_2689(arg0: number): undefined {
        let var1: number;

        this.field_2201 += arg0;
        if (arg0 < 0) {
            while (true) {
                const var2 = this.field_2207!.getPos() - field_4818;
                if (var2 > -arg0) {
                    this.field_2207!.setPos(this.field_2207!.getPos() + arg0);
                    return;
                } else {
                    arg0 += var2;
                    this.field_2207!.setPos(field_4818);
                    this.field_2199--;
                    this.method_2692();
                }
            }
        } else {
            while (true) {
                const var3 = this.field_2207!.getPos();

                if (this.field_2199 === this.field_2198 - 1) {
                    var1 = field_4817 - field_4818;
                } else {
                    this.field_2207!.setPos(0);
                    var1 = this.field_2207!.g4();
                }
                const var4 = var1 - (var3 - field_4818);
                if (var4 >= arg0) {
                    this.field_2207!.setPos(var3 + arg0);
                    return;
                } else {
                    this.field_2207!.setPos(field_4818 + var1);
                    arg0 -= var4;
                    this.field_2199++;
                    this.method_2692();
                }
            }
        }
        throw new Error('1648 ');
    }

    // 858 obf: bootstrap.nc._ufj
    method_2690(): void {
        this.field_2200 = false;
        for (let var1 = 0; var1 < this.field_2198 - 1; var1++) {
            (this.method_2697 as (arg0: ArrayBuffer | undefined) => void)(this.field_2197[var1]!.getData());
        }
        this.field_2197[0] = this.field_2197[this.field_2198 - 1];
        this.field_2198 = 1;
        this.field_2199 = 0;
        this.method_2692();
    }

    // 858 obf: bootstrap.nc._ufk
    method_2691(): void {
        this.field_2197[this.field_2198] = method_4037();
        this.field_2197[this.field_2198]!.setPos(field_4818);
        this.field_2198++;
    }

    // 858 obf: bootstrap.nc._ufm
    method_2692(): void {
        this.field_2207 = this.field_2197[this.field_2199];
    }

    // 858 obf: bootstrap.nc._ufo
    method_2693(arg0: number): undefined {
        let var1 = this.field_2203! - (this.field_2204!.getPos() - field_4818);
        if (var1 >= arg0) {
            this.method_2695(arg0);
            this.field_2204!.setPos(this.field_2204!.getPos() + arg0);
            return;
        } else {
            let var2 = 0;
            while (true) {
                const var3 = arg0 - var2;
                const var4 = var1 > var3 ? var3 : var1;
                this.method_2695(var4);
                this.field_2204!.setPos(this.field_2204!.getPos() + var4);
                var2 += var4;
                if (var2 === arg0) {
                    return;
                }
                this.method_2696(arg0 - var2);
                var1 = this.field_2203! - (this.field_2204!.getPos() - field_4818);
            }
        }
    }

    // 858 obf: bootstrap.nc._ufq
    method_2694(arg0: number): void {
        this.field_2201 += arg0;
        if (this.field_2207!.getPos() + arg0 >= field_4817) {
            this.method_2684();
        }
    }

    // 858 obf: bootstrap.nc._ggr
    p1(arg0: number): void {
        this.method_2694(1);
        this.field_2207!.p1(arg0);
    }

    // 858 obf: bootstrap.nc._ggs
    p2(arg0: number): void {
        this.method_2694(2);
        this.field_2207!.p2(arg0);
    }

    // 858 obf: bootstrap.nc._jdl
    p3(arg0: number): void {
        this.method_2694(3);
        this.field_2207!.p3(arg0);
    }

    // 858 obf: bootstrap.nc._jdn
    p4(arg0: number): void {
        this.method_2694(4);
        this.field_2207!.p4(arg0);
    }

    // 858 obf: bootstrap.nc._jdu
    pFloat(arg0: unknown): void {
        this.method_2694(4);
        (this.field_2207!.pFloat as (arg0_2: typeof arg0) => void)(arg0);
    }

    // 858 obf: bootstrap.nc._jdx
    pjstr(arg0: unknown): void {
        const var1 = (Packet.sizejstr as ((arg0_2: typeof arg0) => number) & typeof Packet.sizejstr)(arg0);
        this.method_2694(var1 + 2);
        this.field_2207!.p2(var1);
        (this.field_2207!.pjstr as (arg0_2: typeof arg0) => void)(arg0);
    }

    // 858 obf: bootstrap.nc._jea
    pArrayBuffer(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        let var1 = this.field_2207!.getRemaining();
        if (var1 >= arg2) {
            this.field_2207!.pArrayBuffer(arg0, arg1, arg2);
            this.method_2694(0);
        } else {
            let var2 = 0;
            while (var2 < arg2) {
                const var3 = arg2 - var2;
                const var4 = var3 > var1 ? var1 : var3;
                this.field_2207!.pArrayBuffer(arg0, arg1 + var2, var4);
                this.method_2694(0);
                var2 += var4;
                var1 = this.field_2207!.getRemaining();
            }
        }
        this.field_2201 += arg2;
    }

    // 858 obf: bootstrap.nc._ufr
    method_2695(arg0: number): void {
        if (this.field_2204!.getPos() - field_4818 + arg0 > this.field_2203!) {
            this.method_2696(arg0);
        }
        this.field_2202 -= arg0;
    }

    // 858 obf: bootstrap.nc._ufs
    method_2696(arg0?: number): void {
        method_4038(this.field_2204);
        for (let var1 = 1; var1 < this.field_2206; var1++) {
            this.field_2205[var1 - 1] = this.field_2205[var1];
        }
        this.field_2206--;
        if (this.field_2206 > 0) {
            this.field_2204 = this.field_2205[0];
            this.field_2204.setPos(0);
            this.field_2203 = this.field_2204.g4();
        } else {
            this.field_2204 = this.field_2203 = undefined;
        }
    }

    // 858 obf: bootstrap.nc._jed
    g1(): number {
        this.method_2695(1);
        return this.field_2204!.g1();
    }

    // 858 obf: bootstrap.nc._jef
    g1s(): number {
        this.method_2695(1);
        return this.field_2204!.g1s();
    }

    // 858 obf: bootstrap.nc._jeg
    g2(): number {
        this.method_2695(2);
        return this.field_2204!.g2();
    }

    // 858 obf: bootstrap.nc._jei
    g2s(): number {
        this.method_2695(2);
        return this.field_2204!.g2s();
    }

    // 858 obf: bootstrap.nc.g3
    g3(): number {
        this.method_2695(3);
        return this.field_2204!.g3();
    }

    // 858 obf: bootstrap.nc._jek
    g3s(): number {
        this.method_2695(3);
        return this.field_2204!.g3s();
    }

    // 858 obf: bootstrap.nc._jel
    g4(): number {
        this.method_2695(4);
        return this.field_2204!.g4();
    }

    // 858 obf: bootstrap.nc._jen
    g4s(): number {
        this.method_2695(4);
        return this.field_2204!.g4s();
    }

    // 858 obf: bootstrap.nc._jfe
    gFloat(): number {
        this.method_2695(4);
        return this.field_2204!.gFloat();
    }

    // 858 obf: bootstrap.nc._jfh
    gjstr(): string {
        this.method_2695(2);
        const var1 = this.field_2204!.g2();
        this.method_2695(var1);
        return this.field_2204!.gjstr();
    }

    // 858 obf: bootstrap.nc._jfl
    gArrayBuffer(arg0: ArrayBuffer, arg1: number, arg2: number): undefined {
        let var1 = this.field_2203! - (this.field_2204!.getPos() - field_4818);
        if (var1 >= arg2) {
            this.method_2695(arg2);
            this.field_2204!.gArrayBuffer(arg0, arg1, arg2);
            return;
        } else {
            let var2 = 0;
            while (true) {
                const var3 = arg2 - var2;
                const var4 = var1 > var3 ? var3 : var1;
                this.method_2695(var4);
                this.field_2204!.gArrayBuffer(arg0, arg1 + var2, var4);
                var2 += var4;
                if (var2 === arg2) {
                    return;
                }
                this.method_2696(arg2 - var2);
                var1 = this.field_2203! - (this.field_2204!.getPos() - field_4818);
            }
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }

    // 858 obf: bootstrap.nc._jjg
    static readonly sizejstr: (arg0: unknown) => number = (arg0: unknown): number =>
        (Packet.sizejstr as ((arg0_2: typeof arg0) => number) & typeof Packet.sizejstr)(arg0) + 2;
}
