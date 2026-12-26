import type { Packet } from '../../bytepacking/Packet';
// 855 obf: h.fqw.a
let method_7165: (this: ParticleEffectorRaw, arg0: Packet) => void;

// 855 obf: h.fqw.k
const field_9525 = 0;
// 855 obf: h.fqw.h
const field_9526 = 1;
// 855 obf: h.fqw.c
const field_9527 = 2;
// 855 obf: h.fqw.j
const field_9528 = 0;
// 855 obf: h.fqw.l
const field_9529 = 1;
// 855 obf: h.fqw.i
const field_9530 = 2;
// 855 obf: h.fqw.d
const field_9531 = 0;
// 855 obf: h.fqw.b
const field_9532 = 1;
// 855 obf: h.fqw.m
const field_9533 = 0;
// 855 obf: h.fqw.g
const field_9534 = 1;
// 855 obf: h.fqw
export class ParticleEffectorRaw {
    // 855 obf: h.fqw._he
    myID: unknown;
    // 855 obf: h.fqw.type
    type!: number;
    // 855 obf: h.fqw._bap
    field_8901!: number;
    // 855 obf: h.fqw._bat
    field_8902!: number;
    // 855 obf: h.fqw._vh
    readonly field_8903: number[];
    // 855 obf: h.fqw._bau
    field_8904!: number;
    // 855 obf: h.fqw._baw
    field_8905!: number;
    // 855 obf: h.fqw._vi
    field_8906: number;
    // 855 obf: h.fqw._bam
    field_8907: number;
    // 855 obf: h.fqw._ban
    field_8908: boolean;

    // 855 obf: h.fqw.<init>
    constructor(arg0: Packet);
    // 855 obf: h.fqw.<init>
    constructor(arg0?: Packet) {
        if (arg0 === undefined) {
            throw new Error('2260 ');
        }
        this.field_8903 = new Array<number>(3);

        this.field_8906 = field_9531;
        this.field_8907 = field_9533;
        this.field_8908 = false;

        method_7165.call(this, arg0);
    }

    // 855 obf: h.fqw._bax
    method_6736(): number[] {
        return this.field_8903;
    }

    // 855 obf: h.fqw._baz
    method_6737(): number {
        return this.field_8906;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 855 obf: h.fqw.a
method_7165 = function initializeParticleEffectorRaw(this: ParticleEffectorRaw, arg0: Packet): void {
    while (true) {
        const var1 = arg0.g1();
        if (var1 === 0) {
            break;
        } else if (var1 === 1) {
            this.field_8901 = arg0.g2();
        } else if (var1 === 2) {
            this.field_8902 = arg0.g1();
        } else if (var1 === 3) {
            this.field_8903[0] = arg0.g4s();
            this.field_8903[1] = arg0.g4s();
            this.field_8903[2] = arg0.g4s();
        } else if (var1 === 4) {
            this.field_8904 = arg0.g1();
            this.field_8905 = arg0.g4s();
        } else if (var1 === 6) {
            this.type = arg0.g1();
        } else if (var1 === 8) {
            this.field_8906 = field_9532;
        } else if (var1 === 9) {
            this.field_8907 = field_9534;
        } else if (var1 === 10) {
            this.field_8908 = true;
        } else {
            throw new Error('2261 ' + var1);
        }
    }
};
