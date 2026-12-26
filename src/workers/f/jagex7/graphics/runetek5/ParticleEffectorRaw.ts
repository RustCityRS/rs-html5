import type { Packet } from '../../bytepacking/Packet';
// 858 obf: f.dkp.a
let method_5160: (this: ParticleEffectorRaw, arg0: Packet) => void;

// 858 obf: f.dkp.k
const field_6596 = 0;
// 858 obf: f.dkp.h
const field_6597 = 1;
// 858 obf: f.dkp.c
const field_6598 = 2;
// 858 obf: f.dkp.j
const field_6599 = 0;
// 858 obf: f.dkp.l
const field_6600 = 1;
// 858 obf: f.dkp.i
const field_6601 = 2;
// 858 obf: f.dkp.d
const field_6602 = 0;
// 858 obf: f.dkp.b
const field_6603 = 1;
// 858 obf: f.dkp.m
const field_6604 = 0;
// 858 obf: f.dkp.g
const field_6605 = 1;
// 858 obf: f.dkp
export class ParticleEffectorRaw {
    // 858 obf: f.dkp._hw
    myID: unknown;
    // 858 obf: f.dkp.type
    type!: number;
    // 858 obf: f.dkp._bap
    field_5973!: number;
    // 858 obf: f.dkp._bat
    field_5916!: number;
    // 858 obf: f.dkp._bai
    readonly field_5974: number[];
    // 858 obf: f.dkp._bau
    field_5975!: number;
    // 858 obf: f.dkp._baw
    field_5976!: number;
    // 858 obf: f.dkp._bak
    field_5977: number;
    // 858 obf: f.dkp._bam
    field_5978: number;
    // 858 obf: f.dkp._ban
    field_5979: boolean;

    // 858 obf: f.dkp.<init>
    constructor(arg0: Packet);
    // 858 obf: f.dkp.<init>
    constructor(arg0?: Packet) {
        if (arg0 === undefined) {
            throw new Error('1536 ');
        }
        this.field_5974 = new Array<number>(3);

        this.field_5977 = field_6602;
        this.field_5978 = field_6604;
        this.field_5979 = false;

        method_5160.call(this, arg0);
    }

    // 858 obf: f.dkp._bax
    method_4735(): number[] {
        return this.field_5974;
    }

    // 858 obf: f.dkp._baz
    method_4736(): number {
        return this.field_5977;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 858 obf: f.dkp.a
method_5160 = function initializeParticleEffectorRaw(this: ParticleEffectorRaw, arg0: Packet): void {
    while (true) {
        const var1 = arg0.g1();
        if (var1 === 0) {
            break;
        } else if (var1 === 1) {
            this.field_5973 = arg0.g2();
        } else if (var1 === 2) {
            this.field_5916 = arg0.g1();
        } else if (var1 === 3) {
            this.field_5974[0] = arg0.g4s();
            this.field_5974[1] = arg0.g4s();
            this.field_5974[2] = arg0.g4s();
        } else if (var1 === 4) {
            this.field_5975 = arg0.g1();
            this.field_5976 = arg0.g4s();
        } else if (var1 === 6) {
            this.type = arg0.g1();
        } else if (var1 === 8) {
            this.field_5977 = field_6603;
        } else if (var1 === 9) {
            this.field_5978 = field_6605;
        } else if (var1 === 10) {
            this.field_5979 = true;
        } else {
            throw new Error('1537 ' + var1);
        }
    }
};
