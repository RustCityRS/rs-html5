import { Packet } from '../../../bytepacking/Packet';
// 780 obf: bootstrap.bzv.h

// Candidate method: _itc = pjstr
// Candidate method: _itf = pArrayBuffer
// Candidate method: _iur = gjstr
// Candidate method: _iuu = gArrayBuffer
// Candidate method: _oy = service

// 780 obf: bootstrap.bzv.i
const field_5790 = new Packet(10240);
// 780 obf: bootstrap.bzv.a
const field_5791 = 1048576;
// 780 obf: bootstrap.bzv.c
const field_5792 = 4;
// 780 obf: bootstrap.bzv.e
const field_5793 = 2;
// 780 obf: bootstrap.bzv.f
const field_5794 = new Array<Packet | undefined>(10);
// 780 obf: bootstrap.bzv.g
let field_5795 = 0;
// 780 obf: bootstrap.bzv.d
let field_5796 = 0;

// 780 obf: bootstrap.bzv.j
const method_4618 = () => {
    if (field_5795 === 0) {
        field_5796++;
        return new Packet(field_5791);
    } else {
        return field_5794[--field_5795];
    }
};

// 780 obf: bootstrap.bzv.k
const method_4619 = (arg0: Packet | undefined): void => {
    field_5794[field_5795++] = arg0;
};
// 780 obf: bootstrap.bzv
export class AssetTransferBuffer {
    // 780 obf: bootstrap.bzv._sun
    private readonly method_2905: unknown;
    // 780 obf: bootstrap.bzv._suo
    private readonly field_3254: (Packet | undefined)[];
    // 780 obf: bootstrap.bzv._suq
    private field_3255: number;
    // 780 obf: bootstrap.bzv._sur
    private field_3256: number;
    // 780 obf: bootstrap.bzv._sut
    private field_3257: boolean;
    // 780 obf: bootstrap.bzv._suu
    private field_3258: number;
    // 780 obf: bootstrap.bzv._suw
    private field_3259: number;
    // 780 obf: bootstrap.bzv._suy
    private field_3260: number | undefined;
    // 780 obf: bootstrap.bzv._sva
    private field_3261: Packet | undefined;
    // 780 obf: bootstrap.bzv._svc
    private readonly field_3262: Packet[];
    // 780 obf: bootstrap.bzv._sve
    private field_3263: number;
    // 780 obf: bootstrap.bzv._svv
    private field_3264: Packet | undefined;

    // 780 obf: bootstrap.bzv.<init>
    constructor(arg0: unknown) {
        this.method_2905 = arg0;
        this.field_3254 = new Array<Packet | undefined>(10);
        this.field_3255 = 0;
        this.field_3256 = 0;
        this.method_2899();
        this.method_2900();
        this.field_3257 = false;
        this.field_3258 = 0;
        this.field_3259 = 0;
        this.field_3260 = undefined;
        this.field_3261 = undefined;
        this.field_3262 = new Array<Packet>(10);
        this.field_3263 = 0;
    }

    // 780 obf: bootstrap.bzv._oy
    method_452(): void {
        if (field_5795 > field_5796 + field_5793) {
            const var1 = method_4618();
            var1!.setPos(0);
            var1!.method_290(-1);
            (this.method_2905 as (arg0: ArrayBuffer | undefined) => void)(var1!.getData());
        }
    }

    // 780 obf: bootstrap.bzv._dwq
    method_2891(): undefined {
        if (this.field_3264!.getPos() === field_5792) {
            return;
        }
        if (this.field_3256 === this.field_3255 - 1) {
            const var1 = this.field_3264!.getPos() - field_5792;
            this.field_3264!.setPos(0);
            this.field_3264!.method_290(var1);
            this.field_3264!.setPos(field_5792 + var1);
            if (this.field_3257) {
                this.method_2899();
                this.field_3256++;
                this.method_2900();
            } else {
                this.method_2892();
            }
        } else {
            this.field_3256++;
            this.method_2900();
        }
    }

    // 780 obf: bootstrap.bzv._svf
    method_2892(): void {
        (this.method_2905 as (arg0: ArrayBuffer | undefined) => void)(this.field_3264!.getData());
        for (let var1 = 1; var1 < this.field_3255; var1++) {
            this.field_3254[var1 - 1] = this.field_3254[var1];
        }
        this.field_3255--;
        this.method_2899();
        this.method_2900();
    }

    // 780 obf: bootstrap.bzv._svh
    method_2893(arg0: ArrayBuffer): undefined {
        const var1 = new Packet(undefined, arg0);
        const var2 = var1.g4s();
        if (var2 === -1) {
            method_4619(var1);
            return;
        }
        this.field_3262[this.field_3263++] = var1;
        this.field_3259 += var2;
        if (this.field_3261 === undefined) {
            this.field_3261 = var1;
            this.field_3260 = this.field_3259;
        }
    }

    // 780 obf: bootstrap.bzv._svi
    method_2894(arg0: number): boolean {
        if (arg0 <= this.field_3259) {
            return true;
        } else {
            return false;
        }
    }

    // 780 obf: bootstrap.bzv._svj
    method_2895(): void {
        this.field_3257 = true;
    }

    // 780 obf: bootstrap.bzv._isj
    getPos(): number {
        return this.field_3258;
    }

    // 780 obf: bootstrap.bzv._isi
    setPos(arg0: number): void {
        this.method_2897(arg0 - this.field_3258);
    }

    // 780 obf: bootstrap.bzv._svl
    method_2896(): number {
        return this.field_3258;
    }

    // 780 obf: bootstrap.bzv._svn
    method_2897(arg0: number): undefined {
        let var1: number;

        this.field_3258 += arg0;
        if (arg0 < 0) {
            while (true) {
                const var2 = this.field_3264!.getPos() - field_5792;
                if (var2 > -arg0) {
                    this.field_3264!.setPos(this.field_3264!.getPos() + arg0);
                    return;
                } else {
                    arg0 += var2;
                    this.field_3264!.setPos(field_5792);
                    this.field_3256--;
                    this.method_2900();
                }
            }
        } else {
            while (true) {
                const var3 = this.field_3264!.getPos();

                if (this.field_3256 === this.field_3255 - 1) {
                    var1 = field_5791 - field_5792;
                } else {
                    this.field_3264!.setPos(0);
                    var1 = this.field_3264!.g4();
                }
                const var4 = var1 - (var3 - field_5792);
                if (var4 >= arg0) {
                    this.field_3264!.setPos(var3 + arg0);
                    return;
                } else {
                    this.field_3264!.setPos(field_5792 + var1);
                    arg0 -= var4;
                    this.field_3256++;
                    this.method_2900();
                }
            }
        }
        throw new Error('1372 ');
    }

    // 780 obf: bootstrap.bzv._svq
    method_2898(): void {
        this.field_3257 = false;
        for (let var1 = 0; var1 < this.field_3255 - 1; var1++) {
            (this.method_2905 as (arg0: ArrayBuffer | undefined) => void)(this.field_3254[var1]!.getData());
        }
        this.field_3254[0] = this.field_3254[this.field_3255 - 1];
        this.field_3255 = 1;
        this.field_3256 = 0;
        this.method_2900();
    }

    // 780 obf: bootstrap.bzv._svs
    method_2899(): void {
        this.field_3254[this.field_3255] = method_4618();
        this.field_3254[this.field_3255]!.setPos(field_5792);
        this.field_3255++;
    }

    // 780 obf: bootstrap.bzv._svt
    method_2900(): void {
        this.field_3264 = this.field_3254[this.field_3256];
    }

    // 780 obf: bootstrap.bzv._svx
    method_2901(arg0: number): undefined {
        let var1 = this.field_3260! - (this.field_3261!.getPos() - field_5792);
        if (var1 >= arg0) {
            this.method_2903(arg0);
            this.field_3261!.setPos(this.field_3261!.getPos() + arg0);
            return;
        } else {
            let var2 = 0;
            while (true) {
                const var3 = arg0 - var2;
                const var4 = var1 > var3 ? var3 : var1;
                this.method_2903(var4);
                this.field_3261!.setPos(this.field_3261!.getPos() + var4);
                var2 += var4;
                if (var2 === arg0) {
                    return;
                }
                this.method_2904(arg0 - var2);
                var1 = this.field_3260! - (this.field_3261!.getPos() - field_5792);
            }
        }
    }

    // 780 obf: bootstrap.bzv._svz
    method_2902(arg0: number): void {
        this.field_3258 += arg0;
        if (this.field_3264!.getPos() + arg0 >= field_5791) {
            this.method_2891();
        }
    }

    // 780 obf: bootstrap.bzv._gcd
    method_286(arg0: number): void {
        this.method_2902(1);
        this.field_3264!.method_286(arg0);
    }

    // 780 obf: bootstrap.bzv._gcf
    method_288(arg0: number): void {
        this.method_2902(2);
        this.field_3264!.method_288(arg0);
    }

    // 780 obf: bootstrap.bzv._isq
    method_289(arg0: number): void {
        this.method_2902(3);
        this.field_3264!.method_289(arg0);
    }

    // 780 obf: bootstrap.bzv._isr
    method_290(arg0: number): void {
        this.method_2902(4);
        this.field_3264!.method_290(arg0);
    }

    // 780 obf: bootstrap.bzv._isz
    method_295(arg0: unknown): void {
        this.method_2902(4);
        (this.field_3264!.method_295 as (arg0_2: typeof arg0) => void)(arg0);
    }

    // 780 obf: bootstrap.bzv._itc
    method_297(arg0: unknown): void {
        const var1 = (Packet.method_280 as ((arg0_2: typeof arg0) => number) & typeof Packet.method_280)(arg0);
        this.method_2902(var1 + 2);
        this.field_3264!.method_288(var1);
        (this.field_3264!.method_297 as (arg0_2: typeof arg0) => void)(arg0);
    }

    // 780 obf: bootstrap.bzv._itf
    method_299(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        let var1 = this.field_3264!.method_282();
        if (var1 >= arg2) {
            this.field_3264!.method_299(arg0, arg1, arg2);
            this.method_2902(0);
        } else {
            let var2 = 0;
            while (var2 < arg2) {
                const var3 = arg2 - var2;
                const var4 = var3 > var1 ? var1 : var3;
                this.field_3264!.method_299(arg0, arg1 + var2, var4);
                this.method_2902(0);
                var2 += var4;
                var1 = this.field_3264!.method_282();
            }
        }
        this.field_3258 += arg2;
    }

    // 780 obf: bootstrap.bzv._swb
    method_2903(arg0: number): void {
        if (this.field_3261!.getPos() - field_5792 + arg0 > this.field_3260!) {
            this.method_2904(arg0);
        }
        this.field_3259 -= arg0;
    }

    // 780 obf: bootstrap.bzv._swd
    method_2904(arg0?: number): void {
        method_4619(this.field_3261);
        for (let var1 = 1; var1 < this.field_3263; var1++) {
            this.field_3262[var1 - 1] = this.field_3262[var1];
        }
        this.field_3263--;
        if (this.field_3263 > 0) {
            this.field_3261 = this.field_3262[0];
            this.field_3261.setPos(0);
            this.field_3260 = this.field_3261.g4();
        } else {
            this.field_3261 = this.field_3260 = undefined;
        }
    }

    // 780 obf: bootstrap.bzv._itl
    g1(): number {
        this.method_2903(1);
        return this.field_3261!.g1();
    }

    // 780 obf: bootstrap.bzv._itm
    method_70(): number {
        this.method_2903(1);
        return this.field_3261!.method_70();
    }

    // 780 obf: bootstrap.bzv._ito
    method_69(): number {
        this.method_2903(2);
        return this.field_3261!.method_69();
    }

    // 780 obf: bootstrap.bzv._itq
    method_302(): number {
        this.method_2903(2);
        return this.field_3261!.method_302();
    }

    // 780 obf: bootstrap.bzv.g3
    g3(): number {
        this.method_2903(3);
        return this.field_3261!.g3();
    }

    // 780 obf: bootstrap.bzv._its
    method_303(): number {
        this.method_2903(3);
        return this.field_3261!.method_303();
    }

    // 780 obf: bootstrap.bzv._itu
    g4(): number {
        this.method_2903(4);
        return this.field_3261!.g4();
    }

    // 780 obf: bootstrap.bzv._itv
    g4s(): number {
        this.method_2903(4);
        return this.field_3261!.g4s();
    }

    // 780 obf: bootstrap.bzv._iun
    method_20(): number {
        this.method_2903(4);
        return this.field_3261!.method_20();
    }

    // 780 obf: bootstrap.bzv._iur
    method_315(): string {
        this.method_2903(2);
        const var1 = this.field_3261!.method_69();
        this.method_2903(var1);
        return this.field_3261!.method_315();
    }

    // 780 obf: bootstrap.bzv._iuu
    method_318(arg0: ArrayBuffer, arg1: number, arg2: number): undefined {
        let var1 = this.field_3260! - (this.field_3261!.getPos() - field_5792);
        if (var1 >= arg2) {
            this.method_2903(arg2);
            this.field_3261!.method_318(arg0, arg1, arg2);
            return;
        } else {
            let var2 = 0;
            while (true) {
                const var3 = arg2 - var2;
                const var4 = var1 > var3 ? var3 : var1;
                this.method_2903(var4);
                this.field_3261!.method_318(arg0, arg1 + var2, var4);
                var2 += var4;
                if (var2 === arg2) {
                    return;
                }
                this.method_2904(arg2 - var2);
                var1 = this.field_3260! - (this.field_3261!.getPos() - field_5792);
            }
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }

    // 780 obf: bootstrap.bzv._iyh
    static readonly method_280: (arg0: unknown) => number = (arg0: unknown): number =>
        (Packet.method_280 as ((arg0_2: typeof arg0) => number) & typeof Packet.method_280)(arg0) + 2;
}
