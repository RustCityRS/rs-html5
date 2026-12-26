import type { Packet } from '../../bytepacking/Packet';
// 858 obf: g.fqw.a
let method_5979: (this: ParticleEffectorRaw, arg0: Packet) => void;

// 858 obf: g.fqw.k
const field_7809 = 0;
// 858 obf: g.fqw.h
const field_7810 = 1;
// 858 obf: g.fqw.c
const field_7811 = 2;
// 858 obf: g.fqw.j
const field_7812 = 0;
// 858 obf: g.fqw.l
const field_7813 = 1;
// 858 obf: g.fqw.i
const field_7814 = 2;
// 858 obf: g.fqw.d
const field_7815 = 0;
// 858 obf: g.fqw.b
const field_7816 = 1;
// 858 obf: g.fqw.m
const field_7817 = 0;
// 858 obf: g.fqw.g
const field_7818 = 1;
// 858 obf: g.fqw
export class ParticleEffectorRaw {
    // 858 obf: g.fqw._hw
    myID: unknown;
    // 858 obf: g.fqw.type
    type!: number;
    // 858 obf: g.fqw._bap
    field_7185!: number;
    // 858 obf: g.fqw._bat
    field_7186!: number;
    // 858 obf: g.fqw._bai
    readonly field_7187: number[];
    // 858 obf: g.fqw._bau
    field_7188!: number;
    // 858 obf: g.fqw._baw
    field_7189!: number;
    // 858 obf: g.fqw._bak
    field_7190: number;
    // 858 obf: g.fqw._bam
    field_7191: number;
    // 858 obf: g.fqw._ban
    field_7192: boolean;

    // 858 obf: g.fqw.<init>
    constructor(arg0: Packet);
    // 858 obf: g.fqw.<init>
    constructor(arg0?: Packet) {
        if (arg0 === undefined) {
            throw new Error('2260 ');
        }
        this.field_7187 = new Array<number>(3);

        this.field_7190 = field_7815;
        this.field_7191 = field_7817;
        this.field_7192 = false;

        method_5979.call(this, arg0);
    }

    // 858 obf: g.fqw._bax
    method_5548(): number[] {
        return this.field_7187;
    }

    // 858 obf: g.fqw._baz
    method_5549(): number {
        return this.field_7190;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 858 obf: g.fqw.a
method_5979 = function initializeParticleEffectorRaw(this: ParticleEffectorRaw, arg0: Packet): void {
    while (true) {
        const var1 = arg0.g1();
        if (var1 === 0) {
            break;
        } else if (var1 === 1) {
            this.field_7185 = arg0.g2();
        } else if (var1 === 2) {
            this.field_7186 = arg0.g1();
        } else if (var1 === 3) {
            this.field_7187[0] = arg0.g4s();
            this.field_7187[1] = arg0.g4s();
            this.field_7187[2] = arg0.g4s();
        } else if (var1 === 4) {
            this.field_7188 = arg0.g1();
            this.field_7189 = arg0.g4s();
        } else if (var1 === 6) {
            this.type = arg0.g1();
        } else if (var1 === 8) {
            this.field_7190 = field_7816;
        } else if (var1 === 9) {
            this.field_7191 = field_7818;
        } else if (var1 === 10) {
            this.field_7192 = true;
        } else {
            throw new Error('2261 ' + var1);
        }
    }
};
