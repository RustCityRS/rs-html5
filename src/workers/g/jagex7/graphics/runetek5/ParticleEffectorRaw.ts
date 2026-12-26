import type { Packet } from '../../bytepacking/Packet';
// 780 obf: g.fqw.a
let method_6912: (this: ParticleEffectorRaw, arg0: Packet) => void;

// 780 obf: g.fqw.k
const field_9183 = 0;
// 780 obf: g.fqw.h
const field_9184 = 1;
// 780 obf: g.fqw.c
const field_9185 = 2;
// 780 obf: g.fqw.j
const field_9186 = 0;
// 780 obf: g.fqw.l
const field_9187 = 1;
// 780 obf: g.fqw.i
const field_9188 = 2;
// 780 obf: g.fqw.d
const field_9189 = 0;
// 780 obf: g.fqw.b
const field_9190 = 1;
// 780 obf: g.fqw.m
const field_9191 = 0;
// 780 obf: g.fqw.g
const field_9192 = 1;
// 780 obf: g.fqw
export class ParticleEffectorRaw {
    // 780 obf: g.fqw._gv
    myID: unknown;
    // 780 obf: g.fqw.type
    type!: number;
    // 780 obf: g.fqw._bap
    field_8565!: number;
    // 780 obf: g.fqw._bat
    field_8566!: number;
    // 780 obf: g.fqw._ve
    readonly field_8567: number[];
    // 780 obf: g.fqw._bau
    field_8568!: number;
    // 780 obf: g.fqw._baw
    field_8569!: number;
    // 780 obf: g.fqw._vf
    field_8570: number;
    // 780 obf: g.fqw._bam
    field_8571: number;
    // 780 obf: g.fqw._ban
    field_8572: boolean;

    // 780 obf: g.fqw.<init>
    constructor(arg0: Packet);
    // 780 obf: g.fqw.<init>
    constructor(arg0?: Packet) {
        if (arg0 === undefined) {
            throw new Error('2260 ');
        }
        this.field_8567 = new Array<number>(3);

        this.field_8570 = field_9189;
        this.field_8571 = field_9191;
        this.field_8572 = false;

        method_6912.call(this, arg0);
    }

    // 780 obf: g.fqw._bax
    method_6481(): number[] {
        return this.field_8567;
    }

    // 780 obf: g.fqw._baz
    method_6482(): number {
        return this.field_8570;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 780 obf: g.fqw.a
method_6912 = function initializeParticleEffectorRaw(this: ParticleEffectorRaw, arg0: Packet): void {
    while (true) {
        const var1 = arg0.g1();
        if (var1 === 0) {
            break;
        } else if (var1 === 1) {
            this.field_8565 = arg0.g2();
        } else if (var1 === 2) {
            this.field_8566 = arg0.g1();
        } else if (var1 === 3) {
            this.field_8567[0] = arg0.g4s();
            this.field_8567[1] = arg0.g4s();
            this.field_8567[2] = arg0.g4s();
        } else if (var1 === 4) {
            this.field_8568 = arg0.g1();
            this.field_8569 = arg0.g4s();
        } else if (var1 === 6) {
            this.type = arg0.g1();
        } else if (var1 === 8) {
            this.field_8570 = field_9190;
        } else if (var1 === 9) {
            this.field_8571 = field_9192;
        } else if (var1 === 10) {
            this.field_8572 = true;
        } else {
            throw new Error('2261 ' + var1);
        }
    }
};
