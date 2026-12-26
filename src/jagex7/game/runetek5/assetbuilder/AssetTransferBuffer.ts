import { Packet } from '../../../bytepacking/Packet';
// 783 obf: bootstrap.bgs.g

// Candidate method: _ist = pjstr
// Candidate method: _isw = pArrayBuffer
// Candidate method: _iuf = gjstr
// Candidate method: _iuk = gArrayBuffer
// Candidate method: _pf = service

// 783 obf: bootstrap.bgs.h
const field_5665 = new Packet(10240);
// 783 obf: bootstrap.bgs.a
const field_5666 = 1048576;
// 783 obf: bootstrap.bgs.i
const field_5667 = 4;
// 783 obf: bootstrap.bgs.d
const field_5668 = 2;
// 783 obf: bootstrap.bgs.e
const field_5669 = new Array<Packet | undefined>(10);
// 783 obf: bootstrap.bgs.f
let field_5670 = 0;
// 783 obf: bootstrap.bgs.c
let field_5671 = 0;

// 783 obf: bootstrap.bgs.j
const method_4589 = () => {
    if (field_5670 === 0) {
        field_5671++;
        return new Packet(field_5666);
    } else {
        return field_5669[--field_5670];
    }
};

// 783 obf: bootstrap.bgs.k
const method_4590 = (arg0: Packet | undefined): void => {
    field_5669[field_5670++] = arg0;
};
// 783 obf: bootstrap.bgs
export class AssetTransferBuffer {
    // 783 obf: bootstrap.bgs._svt
    private readonly method_2696: unknown;
    // 783 obf: bootstrap.bgs._svv
    private readonly field_3079: (Packet | undefined)[];
    // 783 obf: bootstrap.bgs._svx
    private field_3080: number;
    // 783 obf: bootstrap.bgs._svy
    private field_3081: number;
    // 783 obf: bootstrap.bgs._svz
    private field_3082: boolean;
    // 783 obf: bootstrap.bgs._swa
    private field_3083: number;
    // 783 obf: bootstrap.bgs._swb
    private field_3084: number;
    // 783 obf: bootstrap.bgs._swc
    private field_3085: number | undefined;
    // 783 obf: bootstrap.bgs._swe
    private field_3086: Packet | undefined;
    // 783 obf: bootstrap.bgs._swg
    private readonly field_3087: Packet[];
    // 783 obf: bootstrap.bgs._swi
    private field_3088: number;
    // 783 obf: bootstrap.bgs._swx
    private field_3089: Packet | undefined;

    // 783 obf: bootstrap.bgs.<init>
    constructor(arg0: unknown) {
        this.method_2696 = arg0;
        this.field_3079 = new Array<Packet | undefined>(10);
        this.field_3080 = 0;
        this.field_3081 = 0;
        this.method_2690();
        this.method_2691();
        this.field_3082 = false;
        this.field_3083 = 0;
        this.field_3084 = 0;
        this.field_3085 = undefined;
        this.field_3086 = undefined;
        this.field_3087 = new Array<Packet>(10);
        this.field_3088 = 0;
    }

    // 783 obf: bootstrap.bgs._pf
    method_46(): void {
        if (field_5670 > field_5671 + field_5668) {
            const var1 = method_4589();
            var1!.setPos(0);
            var1!.method_458(-1);
            (this.method_2696 as (arg0: ArrayBuffer | undefined) => void)(var1!.getData());
        }
    }

    // 783 obf: bootstrap.bgs._dvu
    method_2682(): undefined {
        if (this.field_3089!.getPos() === field_5667) {
            return;
        }
        if (this.field_3081 === this.field_3080 - 1) {
            const var1 = this.field_3089!.getPos() - field_5667;
            this.field_3089!.setPos(0);
            this.field_3089!.method_458(var1);
            this.field_3089!.setPos(field_5667 + var1);
            if (this.field_3082) {
                this.method_2690();
                this.field_3081++;
                this.method_2691();
            } else {
                this.method_2683();
            }
        } else {
            this.field_3081++;
            this.method_2691();
        }
    }

    // 783 obf: bootstrap.bgs._swk
    method_2683(): void {
        (this.method_2696 as (arg0: ArrayBuffer | undefined) => void)(this.field_3089!.getData());
        for (let var1 = 1; var1 < this.field_3080; var1++) {
            this.field_3079[var1 - 1] = this.field_3079[var1];
        }
        this.field_3080--;
        this.method_2690();
        this.method_2691();
    }

    // 783 obf: bootstrap.bgs._swm
    method_2684(arg0: ArrayBuffer): undefined {
        const var1 = new Packet(undefined, arg0);
        const var2 = var1.g4s();
        if (var2 === -1) {
            method_4590(var1);
            return;
        }
        this.field_3087[this.field_3088++] = var1;
        this.field_3084 += var2;
        if (this.field_3086 === undefined) {
            this.field_3086 = var1;
            this.field_3085 = this.field_3084;
        }
    }

    // 783 obf: bootstrap.bgs._swn
    method_2685(arg0: number): boolean {
        if (arg0 <= this.field_3084) {
            return true;
        } else {
            return false;
        }
    }

    // 783 obf: bootstrap.bgs._swp
    method_2686(): void {
        this.field_3082 = true;
    }

    // 783 obf: bootstrap.bgs._isc
    getPos(): number {
        return this.field_3083;
    }

    // 783 obf: bootstrap.bgs._isb
    setPos(arg0: number): void {
        this.method_2688(arg0 - this.field_3083);
    }

    // 783 obf: bootstrap.bgs._swq
    method_2687(): number {
        return this.field_3083;
    }

    // 783 obf: bootstrap.bgs._swr
    method_2688(arg0: number): undefined {
        let var1: number;

        this.field_3083 += arg0;
        if (arg0 < 0) {
            while (true) {
                const var2 = this.field_3089!.getPos() - field_5667;
                if (var2 > -arg0) {
                    this.field_3089!.setPos(this.field_3089!.getPos() + arg0);
                    return;
                } else {
                    arg0 += var2;
                    this.field_3089!.setPos(field_5667);
                    this.field_3081--;
                    this.method_2691();
                }
            }
        } else {
            while (true) {
                const var3 = this.field_3089!.getPos();

                if (this.field_3081 === this.field_3080 - 1) {
                    var1 = field_5666 - field_5667;
                } else {
                    this.field_3089!.setPos(0);
                    var1 = this.field_3089!.g4();
                }
                const var4 = var1 - (var3 - field_5667);
                if (var4 >= arg0) {
                    this.field_3089!.setPos(var3 + arg0);
                    return;
                } else {
                    this.field_3089!.setPos(field_5667 + var1);
                    arg0 -= var4;
                    this.field_3081++;
                    this.method_2691();
                }
            }
        }
        throw new Error('1657 ');
    }

    // 783 obf: bootstrap.bgs._swt
    method_2689(): void {
        this.field_3082 = false;
        for (let var1 = 0; var1 < this.field_3080 - 1; var1++) {
            (this.method_2696 as (arg0: ArrayBuffer | undefined) => void)(this.field_3079[var1]!.getData());
        }
        this.field_3079[0] = this.field_3079[this.field_3080 - 1];
        this.field_3080 = 1;
        this.field_3081 = 0;
        this.method_2691();
    }

    // 783 obf: bootstrap.bgs._swu
    method_2690(): void {
        this.field_3079[this.field_3080] = method_4589();
        this.field_3079[this.field_3080]!.setPos(field_5667);
        this.field_3080++;
    }

    // 783 obf: bootstrap.bgs._swv
    method_2691(): void {
        this.field_3089 = this.field_3079[this.field_3081];
    }

    // 783 obf: bootstrap.bgs._swz
    method_2692(arg0: number): undefined {
        let var1 = this.field_3085! - (this.field_3086!.getPos() - field_5667);
        if (var1 >= arg0) {
            this.method_2694(arg0);
            this.field_3086!.setPos(this.field_3086!.getPos() + arg0);
            return;
        } else {
            let var2 = 0;
            while (true) {
                const var3 = arg0 - var2;
                const var4 = var1 > var3 ? var3 : var1;
                this.method_2694(var4);
                this.field_3086!.setPos(this.field_3086!.getPos() + var4);
                var2 += var4;
                if (var2 === arg0) {
                    return;
                }
                this.method_2695(arg0 - var2);
                var1 = this.field_3085! - (this.field_3086!.getPos() - field_5667);
            }
        }
    }

    // 783 obf: bootstrap.bgs._sxa
    method_2693(arg0: number): void {
        this.field_3083 += arg0;
        if (this.field_3089!.getPos() + arg0 >= field_5666) {
            this.method_2682();
        }
    }

    // 783 obf: bootstrap.bgs._gby
    method_454(arg0: number): void {
        this.method_2693(1);
        this.field_3089!.method_454(arg0);
    }

    // 783 obf: bootstrap.bgs._gbz
    method_456(arg0: number): void {
        this.method_2693(2);
        this.field_3089!.method_456(arg0);
    }

    // 783 obf: bootstrap.bgs._isi
    method_457(arg0: number): void {
        this.method_2693(3);
        this.field_3089!.method_457(arg0);
    }

    // 783 obf: bootstrap.bgs._isk
    method_458(arg0: number): void {
        this.method_2693(4);
        this.field_3089!.method_458(arg0);
    }

    // 783 obf: bootstrap.bgs._isq
    method_463(arg0: unknown): void {
        this.method_2693(4);
        (this.field_3089!.method_463 as (arg0_2: typeof arg0) => void)(arg0);
    }

    // 783 obf: bootstrap.bgs._ist
    method_465(arg0: unknown): void {
        const var1 = (Packet.method_449 as ((arg0_2: typeof arg0) => number) & typeof Packet.method_449)(arg0);
        this.method_2693(var1 + 2);
        this.field_3089!.method_456(var1);
        (this.field_3089!.method_465 as (arg0_2: typeof arg0) => void)(arg0);
    }

    // 783 obf: bootstrap.bgs._isw
    method_467(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        let var1 = this.field_3089!.method_435();
        if (var1 >= arg2) {
            this.field_3089!.method_467(arg0, arg1, arg2);
            this.method_2693(0);
        } else {
            let var2 = 0;
            while (var2 < arg2) {
                const var3 = arg2 - var2;
                const var4 = var3 > var1 ? var1 : var3;
                this.field_3089!.method_467(arg0, arg1 + var2, var4);
                this.method_2693(0);
                var2 += var4;
                var1 = this.field_3089!.method_435();
            }
        }
        this.field_3083 += arg2;
    }

    // 783 obf: bootstrap.bgs._sxb
    method_2694(arg0: number): void {
        if (this.field_3086!.getPos() - field_5667 + arg0 > this.field_3085!) {
            this.method_2695(arg0);
        }
        this.field_3084 -= arg0;
    }

    // 783 obf: bootstrap.bgs._sxc
    method_2695(arg0?: number): void {
        method_4590(this.field_3086);
        for (let var1 = 1; var1 < this.field_3088; var1++) {
            this.field_3087[var1 - 1] = this.field_3087[var1];
        }
        this.field_3088--;
        if (this.field_3088 > 0) {
            this.field_3086 = this.field_3087[0];
            this.field_3086.setPos(0);
            this.field_3085 = this.field_3086.g4();
        } else {
            this.field_3086 = this.field_3085 = undefined;
        }
    }

    // 783 obf: bootstrap.bgs._itb
    g1(): number {
        this.method_2694(1);
        return this.field_3086!.g1();
    }

    // 783 obf: bootstrap.bgs._itc
    method_189(): number {
        this.method_2694(1);
        return this.field_3086!.method_189();
    }

    // 783 obf: bootstrap.bgs._itd
    method_171(): number {
        this.method_2694(2);
        return this.field_3086!.method_171();
    }

    // 783 obf: bootstrap.bgs._ite
    method_188(): number {
        this.method_2694(2);
        return this.field_3086!.method_188();
    }

    // 783 obf: bootstrap.bgs.g3
    g3(): number {
        this.method_2694(3);
        return this.field_3086!.g3();
    }

    // 783 obf: bootstrap.bgs._itf
    method_470(): number {
        this.method_2694(3);
        return this.field_3086!.method_470();
    }

    // 783 obf: bootstrap.bgs._ith
    g4(): number {
        this.method_2694(4);
        return this.field_3086!.g4();
    }

    // 783 obf: bootstrap.bgs._itj
    g4s(): number {
        this.method_2694(4);
        return this.field_3086!.g4s();
    }

    // 783 obf: bootstrap.bgs._iuc
    method_481(): number {
        this.method_2694(4);
        return this.field_3086!.method_481();
    }

    // 783 obf: bootstrap.bgs._iuf
    method_190(): string {
        this.method_2694(2);
        const var1 = this.field_3086!.method_171();
        this.method_2694(var1);
        return this.field_3086!.method_190();
    }

    // 783 obf: bootstrap.bgs._iuk
    method_485(arg0: ArrayBuffer, arg1: number, arg2: number): undefined {
        let var1 = this.field_3085! - (this.field_3086!.getPos() - field_5667);
        if (var1 >= arg2) {
            this.method_2694(arg2);
            this.field_3086!.method_485(arg0, arg1, arg2);
            return;
        } else {
            let var2 = 0;
            while (true) {
                const var3 = arg2 - var2;
                const var4 = var1 > var3 ? var3 : var1;
                this.method_2694(var4);
                this.field_3086!.method_485(arg0, arg1 + var2, var4);
                var2 += var4;
                if (var2 === arg2) {
                    return;
                }
                this.method_2695(arg2 - var2);
                var1 = this.field_3085! - (this.field_3086!.getPos() - field_5667);
            }
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }

    // 783 obf: bootstrap.bgs._ixz
    static readonly method_449: (arg0: unknown) => number = (arg0: unknown): number =>
        (Packet.method_449 as ((arg0_2: typeof arg0) => number) & typeof Packet.method_449)(arg0) + 2;
}
