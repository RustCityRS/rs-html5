import type { Packet } from '../../bytepacking/Packet';
// 855 obf: f.dkp.a
let method_6348: (this: ParticleEffectorRaw, arg0: Packet) => void;

// 855 obf: f.dkp.k
const field_8312 = 0;
// 855 obf: f.dkp.h
const field_8313 = 1;
// 855 obf: f.dkp.c
const field_8314 = 2;
// 855 obf: f.dkp.j
const field_8315 = 0;
// 855 obf: f.dkp.l
const field_8316 = 1;
// 855 obf: f.dkp.i
const field_8317 = 2;
// 855 obf: f.dkp.d
const field_8318 = 0;
// 855 obf: f.dkp.b
const field_8319 = 1;
// 855 obf: f.dkp.m
const field_8320 = 0;
// 855 obf: f.dkp.g
const field_8321 = 1;
// 855 obf: f.dkp
export class ParticleEffectorRaw {
    // 855 obf: f.dkp._he
    myID: unknown;
    // 855 obf: f.dkp.type
    type!: number;
    // 855 obf: f.dkp._bap
    field_7690!: number;
    // 855 obf: f.dkp._bat
    field_7633!: number;
    // 855 obf: f.dkp._vh
    readonly field_7691: number[];
    // 855 obf: f.dkp._bau
    field_7692!: number;
    // 855 obf: f.dkp._baw
    field_7693!: number;
    // 855 obf: f.dkp._vi
    field_7694: number;
    // 855 obf: f.dkp._bam
    field_7695: number;
    // 855 obf: f.dkp._ban
    field_7696: boolean;

    // 855 obf: f.dkp.<init>
    constructor(arg0: Packet);
    // 855 obf: f.dkp.<init>
    constructor(arg0?: Packet) {
        if (arg0 === undefined) {
            throw new Error('1536 ');
        }
        this.field_7691 = new Array<number>(3);

        this.field_7694 = field_8318;
        this.field_7695 = field_8320;
        this.field_7696 = false;

        method_6348.call(this, arg0);
    }

    // 855 obf: f.dkp._bax
    method_5928(): number[] {
        return this.field_7691;
    }

    // 855 obf: f.dkp._baz
    method_5929(): number {
        return this.field_7694;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 855 obf: f.dkp.a
method_6348 = function initializeParticleEffectorRaw(this: ParticleEffectorRaw, arg0: Packet): void {
    while (true) {
        const var1 = arg0.g1();
        if (var1 === 0) {
            break;
        } else if (var1 === 1) {
            this.field_7690 = arg0.g2();
        } else if (var1 === 2) {
            this.field_7633 = arg0.g1();
        } else if (var1 === 3) {
            this.field_7691[0] = arg0.g4s();
            this.field_7691[1] = arg0.g4s();
            this.field_7691[2] = arg0.g4s();
        } else if (var1 === 4) {
            this.field_7692 = arg0.g1();
            this.field_7693 = arg0.g4s();
        } else if (var1 === 6) {
            this.type = arg0.g1();
        } else if (var1 === 8) {
            this.field_7694 = field_8319;
        } else if (var1 === 9) {
            this.field_7695 = field_8321;
        } else if (var1 === 10) {
            this.field_7696 = true;
        } else {
            throw new Error('1537 ' + var1);
        }
    }
};
