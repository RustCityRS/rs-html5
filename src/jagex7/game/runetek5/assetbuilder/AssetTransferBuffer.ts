import { Packet } from '../../../bytepacking/Packet';
// 854 obf: bootstrap.pv.i

// Candidate method: _jdy = pjstr
// Candidate method: _jfj = gjstr
// Candidate method: _jfo = gArrayBuffer

// 854 obf: bootstrap.pv.j
const field_6249 = Packet(10240);
// 854 obf: bootstrap.pv.a
const field_6250 = 1048576;
// 854 obf: bootstrap.pv.h
const field_6251 = 4;
// 854 obf: bootstrap.pv.d
const field_6252 = 2;
// 854 obf: bootstrap.pv.e
const field_6253 = new Array<Packet | undefined>(10);
// 854 obf: bootstrap.pv.g
let field_6254 = 0;
// 854 obf: bootstrap.pv.c
let field_6255 = 0;

// 854 obf: bootstrap.pv.k
const method_5014 = () => {
    if (field_6254 === 0) {
        field_6255++;
        return Packet(field_6250);
    } else {
        return field_6253[--field_6254];
    }
};

// 854 obf: bootstrap.pv.m
const method_5015 = (arg0: Packet | undefined): void => {
    field_6253[field_6254++] = arg0;
};
// 854 obf: bootstrap.pv
export class AssetTransferBuffer {
    // 854 obf: bootstrap.pv._uga
    private readonly method_3304: unknown;
    // 854 obf: bootstrap.pv._ugb
    private readonly field_3587: (Packet | undefined)[];
    // 854 obf: bootstrap.pv._ugc
    private field_3588: number;
    // 854 obf: bootstrap.pv._ugd
    private field_3589: number;
    // 854 obf: bootstrap.pv._uge
    private field_3590: boolean;
    // 854 obf: bootstrap.pv._ugg
    private field_3591: number;
    // 854 obf: bootstrap.pv._ugh
    private field_3592: number;
    // 854 obf: bootstrap.pv._ugj
    private field_3593: number | undefined;
    // 854 obf: bootstrap.pv._ugl
    private field_3594: Packet | undefined;
    // 854 obf: bootstrap.pv._ugn
    private readonly field_3595: Packet[];
    // 854 obf: bootstrap.pv._ugo
    private field_3596: number;
    // 854 obf: bootstrap.pv._uhd
    private field_3597: Packet | undefined;

    // 854 obf: bootstrap.pv.<init>
    constructor(arg0: unknown) {
        this.method_3304 = arg0;
        this.field_3587 = new Array<Packet | undefined>(10);
        this.field_3588 = 0;
        this.field_3589 = 0;
        this.method_3298();
        this.method_3299();
        this.field_3590 = false;
        this.field_3591 = 0;
        this.field_3592 = 0;
        this.field_3593 = undefined;
        this.field_3594 = undefined;
        this.field_3595 = new Array<Packet>(10);
        this.field_3596 = 0;
    }

    // 854 obf: bootstrap.pv._pu
    service(): void {
        if (field_6254 > field_6255 + field_6252) {
            const var1 = method_5014();
            var1!.setPos(0);
            var1!.method_153(-1);
            (this.method_3304 as (arg0: ArrayBuffer | undefined) => void)(var1!.getData());
        }
    }

    // 854 obf: bootstrap.pv._dwy
    method_3291(): undefined {
        if (this.field_3597!.getPos() === field_6251) {
            return;
        }
        if (this.field_3589 === this.field_3588 - 1) {
            const var1 = this.field_3597!.getPos() - field_6251;
            this.field_3597!.setPos(0);
            this.field_3597!.method_153(var1);
            this.field_3597!.setPos(field_6251 + var1);
            if (this.field_3590) {
                this.method_3298();
                this.field_3589++;
                this.method_3299();
            } else {
                this.method_1076();
            }
        } else {
            this.field_3589++;
            this.method_3299();
        }
    }

    // 854 obf: bootstrap.pv._ugp
    method_1076(): void {
        (this.method_3304 as (arg0: ArrayBuffer | undefined) => void)(this.field_3597!.getData());
        for (let var1 = 1; var1 < this.field_3588; var1++) {
            this.field_3587[var1 - 1] = this.field_3587[var1];
        }
        this.field_3588--;
        this.method_3298();
        this.method_3299();
    }

    // 854 obf: bootstrap.pv._ugq
    method_3292(arg0: ArrayBuffer): undefined {
        const var1 = Packet(undefined, arg0);
        const var2 = var1.g4s();
        if (var2 === -1) {
            method_5015(var1);
            return;
        }
        this.field_3595[this.field_3596++] = var1;
        this.field_3592 += var2;
        if (this.field_3594 === undefined) {
            this.field_3594 = var1;
            this.field_3593 = this.field_3592;
        }
    }

    // 854 obf: bootstrap.pv._ugr
    method_3293(arg0: number): boolean {
        if (arg0 <= this.field_3592) {
            return true;
        } else {
            return false;
        }
    }

    // 854 obf: bootstrap.pv._ugs
    method_3294(): void {
        this.field_3590 = true;
    }

    // 854 obf: bootstrap.pv._jdc
    getPos(): number {
        return this.field_3591;
    }

    // 854 obf: bootstrap.pv._jda
    setPos(arg0: number): void {
        this.method_3296(arg0 - this.field_3591);
    }

    // 854 obf: bootstrap.pv._ugu
    method_3295(): number {
        return this.field_3591;
    }

    // 854 obf: bootstrap.pv._ugw
    method_3296(arg0: number): undefined {
        let var1: number;

        this.field_3591 += arg0;
        if (arg0 < 0) {
            while (true) {
                const var2 = this.field_3597!.getPos() - field_6251;
                if (var2 > -arg0) {
                    this.field_3597!.setPos(this.field_3597!.getPos() + arg0);
                    return;
                } else {
                    arg0 += var2;
                    this.field_3597!.setPos(field_6251);
                    this.field_3589--;
                    this.method_3299();
                }
            }
        } else {
            while (true) {
                const var3 = this.field_3597!.getPos();

                if (this.field_3589 === this.field_3588 - 1) {
                    var1 = field_6250 - field_6251;
                } else {
                    this.field_3597!.setPos(0);
                    var1 = this.field_3597!.g4();
                }
                const var4 = var1 - (var3 - field_6251);
                if (var4 >= arg0) {
                    this.field_3597!.setPos(var3 + arg0);
                    return;
                } else {
                    this.field_3597!.setPos(field_6251 + var1);
                    arg0 -= var4;
                    this.field_3589++;
                    this.method_3299();
                }
            }
        }
        throw new Error('1784 ');
    }

    // 854 obf: bootstrap.pv._ugz
    method_3297(): void {
        this.field_3590 = false;
        for (let var1 = 0; var1 < this.field_3588 - 1; var1++) {
            (this.method_3304 as (arg0: ArrayBuffer | undefined) => void)(this.field_3587[var1]!.getData());
        }
        this.field_3587[0] = this.field_3587[this.field_3588 - 1];
        this.field_3588 = 1;
        this.field_3589 = 0;
        this.method_3299();
    }

    // 854 obf: bootstrap.pv._uha
    method_3298(): void {
        this.field_3587[this.field_3588] = method_5014();
        this.field_3587[this.field_3588]!.setPos(field_6251);
        this.field_3588++;
    }

    // 854 obf: bootstrap.pv._uhb
    method_3299(): void {
        this.field_3597 = this.field_3587[this.field_3589];
    }

    // 854 obf: bootstrap.pv._uhf
    method_3300(arg0: number): undefined {
        let var1 = this.field_3593! - (this.field_3594!.getPos() - field_6251);
        if (var1 >= arg0) {
            this.method_3302(arg0);
            this.field_3594!.setPos(this.field_3594!.getPos() + arg0);
            return;
        } else {
            let var2 = 0;
            while (true) {
                const var3 = arg0 - var2;
                const var4 = var1 > var3 ? var3 : var1;
                this.method_3302(var4);
                this.field_3594!.setPos(this.field_3594!.getPos() + var4);
                var2 += var4;
                if (var2 === arg0) {
                    return;
                }
                this.method_3303(arg0 - var2);
                var1 = this.field_3593! - (this.field_3594!.getPos() - field_6251);
            }
        }
    }

    // 854 obf: bootstrap.pv._uhg
    method_3301(arg0: number): void {
        this.field_3591 += arg0;
        if (this.field_3597!.getPos() + arg0 >= field_6250) {
            this.method_3291();
        }
    }

    // 854 obf: bootstrap.pv._ghz
    method_149(arg0: number): void {
        this.method_3301(1);
        this.field_3597!.method_149(arg0);
    }

    // 854 obf: bootstrap.pv._gib
    method_151(arg0: number): void {
        this.method_3301(2);
        this.field_3597!.method_151(arg0);
    }

    // 854 obf: bootstrap.pv._jdl
    method_152(arg0: number): void {
        this.method_3301(3);
        this.field_3597!.method_152(arg0);
    }

    // 854 obf: bootstrap.pv._jdn
    method_153(arg0: number): void {
        this.method_3301(4);
        this.field_3597!.method_153(arg0);
    }

    // 854 obf: bootstrap.pv._jdv
    method_61(arg0: unknown): void {
        this.method_3301(4);
        (this.field_3597!.method_61 as (arg0_2: typeof arg0) => void)(arg0);
    }

    // 854 obf: bootstrap.pv._jdy
    method_159(arg0: unknown): void {
        const var1 = (Packet.method_144 as ((arg0_2: typeof arg0) => number) & typeof Packet.method_144)(arg0);
        this.method_3301(var1 + 2);
        this.field_3597!.method_151(var1);
        (this.field_3597!.method_159 as (arg0_2: typeof arg0) => void)(arg0);
    }

    // 854 obf: bootstrap.pv._jeb
    pArrayBuffer(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        let var1 = this.field_3597!.getRemaining();
        if (var1 >= arg2) {
            this.field_3597!.pArrayBuffer(arg0, arg1, arg2);
            this.method_3301(0);
        } else {
            let var2 = 0;
            while (var2 < arg2) {
                const var3 = arg2 - var2;
                const var4 = var3 > var1 ? var1 : var3;
                this.field_3597!.pArrayBuffer(arg0, arg1 + var2, var4);
                this.method_3301(0);
                var2 += var4;
                var1 = this.field_3597!.getRemaining();
            }
        }
        this.field_3591 += arg2;
    }

    // 854 obf: bootstrap.pv._uhh
    method_3302(arg0: number): void {
        if (this.field_3594!.getPos() - field_6251 + arg0 > this.field_3593!) {
            this.method_3303(arg0);
        }
        this.field_3592 -= arg0;
    }

    // 854 obf: bootstrap.pv._uhj
    method_3303(arg0?: number): void {
        method_5015(this.field_3594);
        for (let var1 = 1; var1 < this.field_3596; var1++) {
            this.field_3595[var1 - 1] = this.field_3595[var1];
        }
        this.field_3596--;
        if (this.field_3596 > 0) {
            this.field_3594 = this.field_3595[0];
            this.field_3594.setPos(0);
            this.field_3593 = this.field_3594.g4();
        } else {
            this.field_3594 = this.field_3593 = undefined;
        }
    }

    // 854 obf: bootstrap.pv._jef
    g1(): number {
        this.method_3302(1);
        return this.field_3594!.g1();
    }

    // 854 obf: bootstrap.pv._jeg
    method_113(): number {
        this.method_3302(1);
        return this.field_3594!.method_113();
    }

    // 854 obf: bootstrap.pv._jeh
    method_112(): number {
        this.method_3302(2);
        return this.field_3594!.method_112();
    }

    // 854 obf: bootstrap.pv._jej
    method_163(): number {
        this.method_3302(2);
        return this.field_3594!.method_163();
    }

    // 854 obf: bootstrap.pv.g3
    g3(): number {
        this.method_3302(3);
        return this.field_3594!.g3();
    }

    // 854 obf: bootstrap.pv._jel
    method_164(): number {
        this.method_3302(3);
        return this.field_3594!.method_164();
    }

    // 854 obf: bootstrap.pv._jen
    g4(): number {
        this.method_3302(4);
        return this.field_3594!.g4();
    }

    // 854 obf: bootstrap.pv._jeo
    g4s(): number {
        this.method_3302(4);
        return this.field_3594!.g4s();
    }

    // 854 obf: bootstrap.pv._jfh
    method_20(): number {
        this.method_3302(4);
        return this.field_3594!.method_20();
    }

    // 854 obf: bootstrap.pv._jfj
    method_111(): string {
        this.method_3302(2);
        const var1 = this.field_3594!.method_112();
        this.method_3302(var1);
        return this.field_3594!.method_111();
    }

    // 854 obf: bootstrap.pv._jfo
    method_177(arg0: ArrayBuffer, arg1: number, arg2: number): undefined {
        let var1 = this.field_3593! - (this.field_3594!.getPos() - field_6251);
        if (var1 >= arg2) {
            this.method_3302(arg2);
            this.field_3594!.method_177(arg0, arg1, arg2);
            return;
        } else {
            let var2 = 0;
            while (true) {
                const var3 = arg2 - var2;
                const var4 = var1 > var3 ? var3 : var1;
                this.method_3302(var4);
                this.field_3594!.method_177(arg0, arg1 + var2, var4);
                var2 += var4;
                if (var2 === arg2) {
                    return;
                }
                this.method_3303(arg2 - var2);
                var1 = this.field_3593! - (this.field_3594!.getPos() - field_6251);
            }
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }

    // 854 obf: bootstrap.pv._jiz
    static method_144: (arg0: unknown) => number = (arg0: unknown): number =>
        (Packet.method_144 as ((arg0_2: typeof arg0) => number) & typeof Packet.method_144)(arg0) + 2;
}
