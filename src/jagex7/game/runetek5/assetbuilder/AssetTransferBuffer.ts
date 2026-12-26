import { Packet } from '../../../bytepacking/Packet';
// 855 obf: bootstrap.go.h

// Candidate method: _jdy = pjstr
// Candidate method: _jfk = gjstr
// Candidate method: _jfo = gArrayBuffer

// 855 obf: bootstrap.go.i
const field_5931 = Packet(10240);
// 855 obf: bootstrap.go.a
const field_5932 = 1048576;
// 855 obf: bootstrap.go.j
const field_5933 = 4;
// 855 obf: bootstrap.go.d
const field_5934 = 2;
// 855 obf: bootstrap.go.e
const field_5935 = new Array<Packet | undefined>(10);
// 855 obf: bootstrap.go.g
let field_5936 = 0;
// 855 obf: bootstrap.go.c
let field_5937 = 0;

// 855 obf: bootstrap.go.k
const method_4779 = () => {
    if (field_5936 === 0) {
        field_5937++;
        return Packet(field_5932);
    } else {
        return field_5935[--field_5936];
    }
};

// 855 obf: bootstrap.go.m
const method_4780 = (arg0: Packet | undefined): void => {
    field_5935[field_5936++] = arg0;
};
// 855 obf: bootstrap.go
export class AssetTransferBuffer {
    // 855 obf: bootstrap.go._uft
    private readonly method_2820: unknown;
    // 855 obf: bootstrap.go._ufv
    private readonly field_3051: (Packet | undefined)[];
    // 855 obf: bootstrap.go._ufx
    private field_3052: number;
    // 855 obf: bootstrap.go._ufz
    private field_3053: number;
    // 855 obf: bootstrap.go._uga
    private field_3054: boolean;
    // 855 obf: bootstrap.go._ugb
    private field_3055: number;
    // 855 obf: bootstrap.go._ugd
    private field_3056: number;
    // 855 obf: bootstrap.go._uge
    private field_3057: number | undefined;
    // 855 obf: bootstrap.go._ugg
    private field_3058: Packet | undefined;
    // 855 obf: bootstrap.go._ugi
    private readonly field_3059: Packet[];
    // 855 obf: bootstrap.go._ugj
    private field_3060: number;
    // 855 obf: bootstrap.go._uha
    private field_3061: Packet | undefined;

    // 855 obf: bootstrap.go.<init>
    constructor(arg0: unknown) {
        this.method_2820 = arg0;
        this.field_3051 = new Array<Packet | undefined>(10);
        this.field_3052 = 0;
        this.field_3053 = 0;
        this.method_2814();
        this.method_2815();
        this.field_3054 = false;
        this.field_3055 = 0;
        this.field_3056 = 0;
        this.field_3057 = undefined;
        this.field_3058 = undefined;
        this.field_3059 = new Array<Packet>(10);
        this.field_3060 = 0;
    }

    // 855 obf: bootstrap.go._pn
    service(): void {
        if (field_5936 > field_5937 + field_5934) {
            const var1 = method_4779();
            var1!.setPos(0);
            var1!.method_188(-1);
            (this.method_2820 as (arg0: ArrayBuffer | undefined) => void)(var1!.getData());
        }
    }

    // 855 obf: bootstrap.go._dwh
    method_2807(): undefined {
        if (this.field_3061!.getPos() === field_5933) {
            return;
        }
        if (this.field_3053 === this.field_3052 - 1) {
            const var1 = this.field_3061!.getPos() - field_5933;
            this.field_3061!.setPos(0);
            this.field_3061!.method_188(var1);
            this.field_3061!.setPos(field_5933 + var1);
            if (this.field_3054) {
                this.method_2814();
                this.field_3053++;
                this.method_2815();
            } else {
                this.method_1510();
            }
        } else {
            this.field_3053++;
            this.method_2815();
        }
    }

    // 855 obf: bootstrap.go._ugl
    method_1510(): void {
        (this.method_2820 as (arg0: ArrayBuffer | undefined) => void)(this.field_3061!.getData());
        for (let var1 = 1; var1 < this.field_3052; var1++) {
            this.field_3051[var1 - 1] = this.field_3051[var1];
        }
        this.field_3052--;
        this.method_2814();
        this.method_2815();
    }

    // 855 obf: bootstrap.go._ugn
    method_2808(arg0: ArrayBuffer): undefined {
        const var1 = Packet(undefined, arg0);
        const var2 = var1.g4s();
        if (var2 === -1) {
            method_4780(var1);
            return;
        }
        this.field_3059[this.field_3060++] = var1;
        this.field_3056 += var2;
        if (this.field_3058 === undefined) {
            this.field_3058 = var1;
            this.field_3057 = this.field_3056;
        }
    }

    // 855 obf: bootstrap.go._ugo
    method_2809(arg0: number): boolean {
        if (arg0 <= this.field_3056) {
            return true;
        } else {
            return false;
        }
    }

    // 855 obf: bootstrap.go._ugp
    method_2810(): void {
        this.field_3054 = true;
    }

    // 855 obf: bootstrap.go._jdf
    getPos(): number {
        return this.field_3055;
    }

    // 855 obf: bootstrap.go._jde
    setPos(arg0: number): void {
        this.method_2812(arg0 - this.field_3055);
    }

    // 855 obf: bootstrap.go._ugq
    method_2811(): number {
        return this.field_3055;
    }

    // 855 obf: bootstrap.go._ugr
    method_2812(arg0: number): undefined {
        let var1: number;

        this.field_3055 += arg0;
        if (arg0 < 0) {
            while (true) {
                const var2 = this.field_3061!.getPos() - field_5933;
                if (var2 > -arg0) {
                    this.field_3061!.setPos(this.field_3061!.getPos() + arg0);
                    return;
                } else {
                    arg0 += var2;
                    this.field_3061!.setPos(field_5933);
                    this.field_3053--;
                    this.method_2815();
                }
            }
        } else {
            while (true) {
                const var3 = this.field_3061!.getPos();

                if (this.field_3053 === this.field_3052 - 1) {
                    var1 = field_5932 - field_5933;
                } else {
                    this.field_3061!.setPos(0);
                    var1 = this.field_3061!.g4();
                }
                const var4 = var1 - (var3 - field_5933);
                if (var4 >= arg0) {
                    this.field_3061!.setPos(var3 + arg0);
                    return;
                } else {
                    this.field_3061!.setPos(field_5933 + var1);
                    arg0 -= var4;
                    this.field_3053++;
                    this.method_2815();
                }
            }
        }
        throw new Error('1575 ');
    }

    // 855 obf: bootstrap.go._ugv
    method_2813(): void {
        this.field_3054 = false;
        for (let var1 = 0; var1 < this.field_3052 - 1; var1++) {
            (this.method_2820 as (arg0: ArrayBuffer | undefined) => void)(this.field_3051[var1]!.getData());
        }
        this.field_3051[0] = this.field_3051[this.field_3052 - 1];
        this.field_3052 = 1;
        this.field_3053 = 0;
        this.method_2815();
    }

    // 855 obf: bootstrap.go._ugx
    method_2814(): void {
        this.field_3051[this.field_3052] = method_4779();
        this.field_3051[this.field_3052]!.setPos(field_5933);
        this.field_3052++;
    }

    // 855 obf: bootstrap.go._ugz
    method_2815(): void {
        this.field_3061 = this.field_3051[this.field_3053];
    }

    // 855 obf: bootstrap.go._uhc
    method_2816(arg0: number): undefined {
        let var1 = this.field_3057! - (this.field_3058!.getPos() - field_5933);
        if (var1 >= arg0) {
            this.method_2818(arg0);
            this.field_3058!.setPos(this.field_3058!.getPos() + arg0);
            return;
        } else {
            let var2 = 0;
            while (true) {
                const var3 = arg0 - var2;
                const var4 = var1 > var3 ? var3 : var1;
                this.method_2818(var4);
                this.field_3058!.setPos(this.field_3058!.getPos() + var4);
                var2 += var4;
                if (var2 === arg0) {
                    return;
                }
                this.method_2819(arg0 - var2);
                var1 = this.field_3057! - (this.field_3058!.getPos() - field_5933);
            }
        }
    }

    // 855 obf: bootstrap.go._uhe
    method_2817(arg0: number): void {
        this.field_3055 += arg0;
        if (this.field_3061!.getPos() + arg0 >= field_5932) {
            this.method_2807();
        }
    }

    // 855 obf: bootstrap.go._ghr
    method_179(arg0: number): void {
        this.method_2817(1);
        this.field_3061!.method_179(arg0);
    }

    // 855 obf: bootstrap.go._ghs
    method_178(arg0: number): void {
        this.method_2817(2);
        this.field_3061!.method_178(arg0);
    }

    // 855 obf: bootstrap.go._jdl
    method_636(arg0: number): void {
        this.method_2817(3);
        this.field_3061!.method_636(arg0);
    }

    // 855 obf: bootstrap.go._jdn
    method_188(arg0: number): void {
        this.method_2817(4);
        this.field_3061!.method_188(arg0);
    }

    // 855 obf: bootstrap.go._jdw
    method_641(arg0: unknown): void {
        this.method_2817(4);
        (this.field_3061!.method_641 as (arg0_2: typeof arg0) => void)(arg0);
    }

    // 855 obf: bootstrap.go._jdy
    method_643(arg0: unknown): void {
        const var1 = (Packet.method_630 as ((arg0_2: typeof arg0) => number) & typeof Packet.method_630)(arg0);
        this.method_2817(var1 + 2);
        this.field_3061!.method_178(var1);
        (this.field_3061!.method_643 as (arg0_2: typeof arg0) => void)(arg0);
    }

    // 855 obf: bootstrap.go._jeb
    pArrayBuffer(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        let var1 = this.field_3061!.getRemaining();
        if (var1 >= arg2) {
            this.field_3061!.pArrayBuffer(arg0, arg1, arg2);
            this.method_2817(0);
        } else {
            let var2 = 0;
            while (var2 < arg2) {
                const var3 = arg2 - var2;
                const var4 = var3 > var1 ? var1 : var3;
                this.field_3061!.pArrayBuffer(arg0, arg1 + var2, var4);
                this.method_2817(0);
                var2 += var4;
                var1 = this.field_3061!.getRemaining();
            }
        }
        this.field_3055 += arg2;
    }

    // 855 obf: bootstrap.go._uhf
    method_2818(arg0: number): void {
        if (this.field_3058!.getPos() - field_5933 + arg0 > this.field_3057!) {
            this.method_2819(arg0);
        }
        this.field_3056 -= arg0;
    }

    // 855 obf: bootstrap.go._uhg
    method_2819(arg0?: number): void {
        method_4780(this.field_3058);
        for (let var1 = 1; var1 < this.field_3060; var1++) {
            this.field_3059[var1 - 1] = this.field_3059[var1];
        }
        this.field_3060--;
        if (this.field_3060 > 0) {
            this.field_3058 = this.field_3059[0];
            this.field_3058.setPos(0);
            this.field_3057 = this.field_3058.g4();
        } else {
            this.field_3058 = this.field_3057 = undefined;
        }
    }

    // 855 obf: bootstrap.go._jeg
    g1(): number {
        this.method_2818(1);
        return this.field_3058!.g1();
    }

    // 855 obf: bootstrap.go._jeh
    method_145(): number {
        this.method_2818(1);
        return this.field_3058!.method_145();
    }

    // 855 obf: bootstrap.go._jei
    method_142(): number {
        this.method_2818(2);
        return this.field_3058!.method_142();
    }

    // 855 obf: bootstrap.go._jej
    method_647(): number {
        this.method_2818(2);
        return this.field_3058!.method_647();
    }

    // 855 obf: bootstrap.go.g3
    g3(): number {
        this.method_2818(3);
        return this.field_3058!.g3();
    }

    // 855 obf: bootstrap.go._jek
    method_648(): number {
        this.method_2818(3);
        return this.field_3058!.method_648();
    }

    // 855 obf: bootstrap.go._jem
    g4(): number {
        this.method_2818(4);
        return this.field_3058!.g4();
    }

    // 855 obf: bootstrap.go._jeo
    g4s(): number {
        this.method_2818(4);
        return this.field_3058!.g4s();
    }

    // 855 obf: bootstrap.go._jfg
    method_144(): number {
        this.method_2818(4);
        return this.field_3058!.method_144();
    }

    // 855 obf: bootstrap.go._jfk
    method_661(): string {
        this.method_2818(2);
        const var1 = this.field_3058!.method_142();
        this.method_2818(var1);
        return this.field_3058!.method_661();
    }

    // 855 obf: bootstrap.go._jfo
    method_664(arg0: ArrayBuffer, arg1: number, arg2: number): undefined {
        let var1 = this.field_3057! - (this.field_3058!.getPos() - field_5933);
        if (var1 >= arg2) {
            this.method_2818(arg2);
            this.field_3058!.method_664(arg0, arg1, arg2);
            return;
        } else {
            let var2 = 0;
            while (true) {
                const var3 = arg2 - var2;
                const var4 = var1 > var3 ? var3 : var1;
                this.method_2818(var4);
                this.field_3058!.method_664(arg0, arg1 + var2, var4);
                var2 += var4;
                if (var2 === arg2) {
                    return;
                }
                this.method_2819(arg2 - var2);
                var1 = this.field_3057! - (this.field_3058!.getPos() - field_5933);
            }
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }

    // 855 obf: bootstrap.go._jjc
    static method_630: (arg0: unknown) => number = (arg0: unknown): number =>
        (Packet.method_630 as ((arg0_2: typeof arg0) => number) & typeof Packet.method_630)(arg0) + 2;
}
