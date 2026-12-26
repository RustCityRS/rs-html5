import { Packet } from '../../../bytepacking/Packet';
// 831 obf: bootstrap.brv.h

// Candidate method: _jgh = pjstr
// Candidate method: _jhn = gjstr
// Candidate method: _jhr = gArrayBuffer

// 831 obf: bootstrap.brv.i
const field_6005 = new Packet(10240);
// 831 obf: bootstrap.brv.a
const field_6006 = 1048576;
// 831 obf: bootstrap.brv.j
const field_6007 = 4;
// 831 obf: bootstrap.brv.d
const field_6008 = 2;
// 831 obf: bootstrap.brv.e
const field_6009 = new Array<Packet | undefined>(10);
// 831 obf: bootstrap.brv.g
let field_6010 = 0;
// 831 obf: bootstrap.brv.c
let field_6011 = 0;

// 831 obf: bootstrap.brv.k
const method_4780 = () => {
    if (field_6010 === 0) {
        field_6011++;
        return new Packet(field_6006);
    } else {
        return field_6009[--field_6010];
    }
};

// 831 obf: bootstrap.brv.m
const method_4781 = (arg0: Packet | undefined): void => {
    field_6009[field_6010++] = arg0;
};
// 831 obf: bootstrap.brv
export class AssetTransferBuffer {
    // 831 obf: bootstrap.brv._uec
    private readonly method_2695: unknown;
    // 831 obf: bootstrap.brv._uee
    private readonly field_3155: (Packet | undefined)[];
    // 831 obf: bootstrap.brv._ueg
    private field_3156: number;
    // 831 obf: bootstrap.brv._uei
    private field_3157: number;
    // 831 obf: bootstrap.brv._uej
    private field_3158: boolean;
    // 831 obf: bootstrap.brv._uel
    private field_3159: number;
    // 831 obf: bootstrap.brv._uem
    private field_3160: number;
    // 831 obf: bootstrap.brv._uen
    private field_3161: number | undefined;
    // 831 obf: bootstrap.brv._uep
    private field_3162: Packet | undefined;
    // 831 obf: bootstrap.brv._ueq
    private readonly field_3163: Packet[];
    // 831 obf: bootstrap.brv._ues
    private field_3164: number;
    // 831 obf: bootstrap.brv._ufk
    private field_3165: Packet | undefined;

    // 831 obf: bootstrap.brv.<init>
    constructor(arg0: unknown) {
        this.method_2695 = arg0;
        this.field_3155 = new Array<Packet | undefined>(10);
        this.field_3156 = 0;
        this.field_3157 = 0;
        this.method_2689();
        this.method_2690();
        this.field_3158 = false;
        this.field_3159 = 0;
        this.field_3160 = 0;
        this.field_3161 = undefined;
        this.field_3162 = undefined;
        this.field_3163 = new Array<Packet>(10);
        this.field_3164 = 0;
    }

    // 831 obf: bootstrap.brv._pz
    service(): void {
        if (field_6010 > field_6011 + field_6008) {
            const var1 = method_4780();
            var1!.setPos(0);
            var1!.method_214(-1);
            (this.method_2695 as (arg0: ArrayBuffer | undefined) => void)(var1!.getData());
        }
    }

    // 831 obf: bootstrap.brv._dzt
    method_2381(): undefined {
        if (this.field_3165!.getPos() === field_6007) {
            return;
        }
        if (this.field_3157 === this.field_3156 - 1) {
            const var1 = this.field_3165!.getPos() - field_6007;
            this.field_3165!.setPos(0);
            this.field_3165!.method_214(var1);
            this.field_3165!.setPos(field_6007 + var1);
            if (this.field_3158) {
                this.method_2689();
                this.field_3157++;
                this.method_2690();
            } else {
                this.method_1205();
            }
        } else {
            this.field_3157++;
            this.method_2690();
        }
    }

    // 831 obf: bootstrap.brv._uet
    method_1205(): void {
        (this.method_2695 as (arg0: ArrayBuffer | undefined) => void)(this.field_3165!.getData());
        for (let var1 = 1; var1 < this.field_3156; var1++) {
            this.field_3155[var1 - 1] = this.field_3155[var1];
        }
        this.field_3156--;
        this.method_2689();
        this.method_2690();
    }

    // 831 obf: bootstrap.brv._ueu
    method_2683(arg0: ArrayBuffer): undefined {
        const var1 = new Packet(undefined, arg0);
        const var2 = var1.g4s();
        if (var2 === -1) {
            method_4781(var1);
            return;
        }
        this.field_3163[this.field_3164++] = var1;
        this.field_3160 += var2;
        if (this.field_3162 === undefined) {
            this.field_3162 = var1;
            this.field_3161 = this.field_3160;
        }
    }

    // 831 obf: bootstrap.brv._uew
    method_2684(arg0: number): boolean {
        if (arg0 <= this.field_3160) {
            return true;
        } else {
            return false;
        }
    }

    // 831 obf: bootstrap.brv._uex
    method_2685(): void {
        this.field_3158 = true;
    }

    // 831 obf: bootstrap.brv._jfm
    getPos(): number {
        return this.field_3159;
    }

    // 831 obf: bootstrap.brv._jfk
    setPos(arg0: number): void {
        this.method_2687(arg0 - this.field_3159);
    }

    // 831 obf: bootstrap.brv._uez
    method_2686(): number {
        return this.field_3159;
    }

    // 831 obf: bootstrap.brv._ufb
    method_2687(arg0: number): undefined {
        let var1: number;

        this.field_3159 += arg0;
        if (arg0 < 0) {
            while (true) {
                const var2 = this.field_3165!.getPos() - field_6007;
                if (var2 > -arg0) {
                    this.field_3165!.setPos(this.field_3165!.getPos() + arg0);
                    return;
                } else {
                    arg0 += var2;
                    this.field_3165!.setPos(field_6007);
                    this.field_3157--;
                    this.method_2690();
                }
            }
        } else {
            while (true) {
                const var3 = this.field_3165!.getPos();

                if (this.field_3157 === this.field_3156 - 1) {
                    var1 = field_6006 - field_6007;
                } else {
                    this.field_3165!.setPos(0);
                    var1 = this.field_3165!.g4();
                }
                const var4 = var1 - (var3 - field_6007);
                if (var4 >= arg0) {
                    this.field_3165!.setPos(var3 + arg0);
                    return;
                } else {
                    this.field_3165!.setPos(field_6007 + var1);
                    arg0 -= var4;
                    this.field_3157++;
                    this.method_2690();
                }
            }
        }
        throw new Error('777 ');
    }

    // 831 obf: bootstrap.brv._uff
    method_2688(): void {
        this.field_3158 = false;
        for (let var1 = 0; var1 < this.field_3156 - 1; var1++) {
            (this.method_2695 as (arg0: ArrayBuffer | undefined) => void)(this.field_3155[var1]!.getData());
        }
        this.field_3155[0] = this.field_3155[this.field_3156 - 1];
        this.field_3156 = 1;
        this.field_3157 = 0;
        this.method_2690();
    }

    // 831 obf: bootstrap.brv._ufh
    method_2689(): void {
        this.field_3155[this.field_3156] = method_4780();
        this.field_3155[this.field_3156]!.setPos(field_6007);
        this.field_3156++;
    }

    // 831 obf: bootstrap.brv._ufi
    method_2690(): void {
        this.field_3165 = this.field_3155[this.field_3157];
    }

    // 831 obf: bootstrap.brv._ufl
    method_2691(arg0: number): undefined {
        let var1 = this.field_3161! - (this.field_3162!.getPos() - field_6007);
        if (var1 >= arg0) {
            this.method_2693(arg0);
            this.field_3162!.setPos(this.field_3162!.getPos() + arg0);
            return;
        } else {
            let var2 = 0;
            while (true) {
                const var3 = arg0 - var2;
                const var4 = var1 > var3 ? var3 : var1;
                this.method_2693(var4);
                this.field_3162!.setPos(this.field_3162!.getPos() + var4);
                var2 += var4;
                if (var2 === arg0) {
                    return;
                }
                this.method_2694(arg0 - var2);
                var1 = this.field_3161! - (this.field_3162!.getPos() - field_6007);
            }
        }
    }

    // 831 obf: bootstrap.brv._ufm
    method_2692(arg0: number): void {
        this.field_3159 += arg0;
        if (this.field_3165!.getPos() + arg0 >= field_6006) {
            this.method_2381();
        }
    }

    // 831 obf: bootstrap.brv._gjx
    method_210(arg0: number): void {
        this.method_2692(1);
        this.field_3165!.method_210(arg0);
    }

    // 831 obf: bootstrap.brv._gjz
    method_212(arg0: number): void {
        this.method_2692(2);
        this.field_3165!.method_212(arg0);
    }

    // 831 obf: bootstrap.brv._jfv
    method_213(arg0: number): void {
        this.method_2692(3);
        this.field_3165!.method_213(arg0);
    }

    // 831 obf: bootstrap.brv._jfw
    method_214(arg0: number): void {
        this.method_2692(4);
        this.field_3165!.method_214(arg0);
    }

    // 831 obf: bootstrap.brv._jge
    method_219(arg0: unknown): void {
        this.method_2692(4);
        (this.field_3165!.method_219 as (arg0_2: typeof arg0) => void)(arg0);
    }

    // 831 obf: bootstrap.brv._jgh
    method_221(arg0: unknown): void {
        const var1 = (Packet.method_205 as ((arg0_2: typeof arg0) => number) & typeof Packet.method_205)(arg0);
        this.method_2692(var1 + 2);
        this.field_3165!.method_212(var1);
        (this.field_3165!.method_221 as (arg0_2: typeof arg0) => void)(arg0);
    }

    // 831 obf: bootstrap.brv._jgj
    pArrayBuffer(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        let var1 = this.field_3165!.getRemaining();
        if (var1 >= arg2) {
            this.field_3165!.pArrayBuffer(arg0, arg1, arg2);
            this.method_2692(0);
        } else {
            let var2 = 0;
            while (var2 < arg2) {
                const var3 = arg2 - var2;
                const var4 = var3 > var1 ? var1 : var3;
                this.field_3165!.pArrayBuffer(arg0, arg1 + var2, var4);
                this.method_2692(0);
                var2 += var4;
                var1 = this.field_3165!.getRemaining();
            }
        }
        this.field_3159 += arg2;
    }

    // 831 obf: bootstrap.brv._ufn
    method_2693(arg0: number): void {
        if (this.field_3162!.getPos() - field_6007 + arg0 > this.field_3161!) {
            this.method_2694(arg0);
        }
        this.field_3160 -= arg0;
    }

    // 831 obf: bootstrap.brv._ufo
    method_2694(arg0?: number): void {
        method_4781(this.field_3162);
        for (let var1 = 1; var1 < this.field_3164; var1++) {
            this.field_3163[var1 - 1] = this.field_3163[var1];
        }
        this.field_3164--;
        if (this.field_3164 > 0) {
            this.field_3162 = this.field_3163[0];
            this.field_3162.setPos(0);
            this.field_3161 = this.field_3162.g4();
        } else {
            this.field_3162 = this.field_3161 = undefined;
        }
    }

    // 831 obf: bootstrap.brv._jgn
    g1(): number {
        this.method_2693(1);
        return this.field_3162!.g1();
    }

    // 831 obf: bootstrap.brv._jgo
    method_225(): number {
        this.method_2693(1);
        return this.field_3162!.method_225();
    }

    // 831 obf: bootstrap.brv._jgp
    method_226(): number {
        this.method_2693(2);
        return this.field_3162!.method_226();
    }

    // 831 obf: bootstrap.brv._jgq
    method_227(): number {
        this.method_2693(2);
        return this.field_3162!.method_227();
    }

    // 831 obf: bootstrap.brv.g3
    g3(): number {
        this.method_2693(3);
        return this.field_3162!.g3();
    }

    // 831 obf: bootstrap.brv._jgr
    method_228(): number {
        this.method_2693(3);
        return this.field_3162!.method_228();
    }

    // 831 obf: bootstrap.brv._jgs
    g4(): number {
        this.method_2693(4);
        return this.field_3162!.g4();
    }

    // 831 obf: bootstrap.brv._jgt
    g4s(): number {
        this.method_2693(4);
        return this.field_3162!.g4s();
    }

    // 831 obf: bootstrap.brv._jhl
    method_182(): number {
        this.method_2693(4);
        return this.field_3162!.method_182();
    }

    // 831 obf: bootstrap.brv._jhn
    method_241(): string {
        this.method_2693(2);
        const var1 = this.field_3162!.method_226();
        this.method_2693(var1);
        return this.field_3162!.method_241();
    }

    // 831 obf: bootstrap.brv._jhr
    method_244(arg0: ArrayBuffer, arg1: number, arg2: number): undefined {
        let var1 = this.field_3161! - (this.field_3162!.getPos() - field_6007);
        if (var1 >= arg2) {
            this.method_2693(arg2);
            this.field_3162!.method_244(arg0, arg1, arg2);
            return;
        } else {
            let var2 = 0;
            while (true) {
                const var3 = arg2 - var2;
                const var4 = var1 > var3 ? var3 : var1;
                this.method_2693(var4);
                this.field_3162!.method_244(arg0, arg1 + var2, var4);
                var2 += var4;
                if (var2 === arg2) {
                    return;
                }
                this.method_2694(arg2 - var2);
                var1 = this.field_3161! - (this.field_3162!.getPos() - field_6007);
            }
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }

    // 831 obf: bootstrap.brv._jlh
    static readonly method_205: (arg0: unknown) => number = (arg0: unknown): number =>
        (Packet.method_205 as ((arg0_2: typeof arg0) => number) & typeof Packet.method_205)(arg0) + 2;
}
