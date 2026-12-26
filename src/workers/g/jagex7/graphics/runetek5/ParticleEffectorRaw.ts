import type { Packet } from '../../bytepacking/Packet';
// 854 obf: g.fqw.a
let method_7162: (this: ParticleEffectorRaw, arg0: Packet) => void;

// 854 obf: g.fqw.k
const field_9531 = 0;
// 854 obf: g.fqw.h
const field_9532 = 1;
// 854 obf: g.fqw.c
const field_9533 = 2;
// 854 obf: g.fqw.j
const field_9534 = 0;
// 854 obf: g.fqw.l
const field_9535 = 1;
// 854 obf: g.fqw.i
const field_9536 = 2;
// 854 obf: g.fqw.d
const field_9537 = 0;
// 854 obf: g.fqw.b
const field_9538 = 1;
// 854 obf: g.fqw.m
const field_9539 = 0;
// 854 obf: g.fqw.g
const field_9540 = 1;
// 854 obf: g.fqw
export class ParticleEffectorRaw {
    // 854 obf: g.fqw._hh
    myID: unknown;
    // 854 obf: g.fqw.type
    type!: number;
    // 854 obf: g.fqw._bap
    field_8907!: number;
    // 854 obf: g.fqw._bat
    field_8908!: number;
    // 854 obf: g.fqw._vl
    readonly field_8909: number[];
    // 854 obf: g.fqw._bau
    field_8910!: number;
    // 854 obf: g.fqw._baw
    field_8911!: number;
    // 854 obf: g.fqw._vm
    field_8912: number;
    // 854 obf: g.fqw._bam
    field_8913: number;
    // 854 obf: g.fqw._ban
    field_8914: boolean;

    // 854 obf: g.fqw.<init>
    constructor(arg0: Packet);
    // 854 obf: g.fqw.<init>
    constructor(arg0?: Packet) {
        if (arg0 === undefined) {
            throw new Error('2260 ');
        }
        this.field_8909 = new Array<number>(3);

        this.field_8912 = field_9537;
        this.field_8913 = field_9539;
        this.field_8914 = false;

        method_7162.call(this, arg0);
    }

    // 854 obf: g.fqw._bax
    method_6731(): number[] {
        return this.field_8909;
    }

    // 854 obf: g.fqw._baz
    method_6732(): number {
        return this.field_8912;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 854 obf: g.fqw.a
method_7162 = function initializeParticleEffectorRaw(this: ParticleEffectorRaw, arg0: Packet): void {
    while (true) {
        const var1 = arg0.g1();
        if (var1 === 0) {
            break;
        } else if (var1 === 1) {
            this.field_8907 = arg0.g2();
        } else if (var1 === 2) {
            this.field_8908 = arg0.g1();
        } else if (var1 === 3) {
            this.field_8909[0] = arg0.g4s();
            this.field_8909[1] = arg0.g4s();
            this.field_8909[2] = arg0.g4s();
        } else if (var1 === 4) {
            this.field_8910 = arg0.g1();
            this.field_8911 = arg0.g4s();
        } else if (var1 === 6) {
            this.type = arg0.g1();
        } else if (var1 === 8) {
            this.field_8912 = field_9538;
        } else if (var1 === 9) {
            this.field_8913 = field_9540;
        } else if (var1 === 10) {
            this.field_8914 = true;
        } else {
            throw new Error('2261 ' + var1);
        }
    }
};
