import type { Packet } from '../../bytepacking/Packet';
// 780 obf: e.dkp.a
let method_6093: (this: ParticleEffectorRaw, arg0: Packet) => void;

// 780 obf: e.dkp.k
const field_7976 = 0;
// 780 obf: e.dkp.h
const field_7977 = 1;
// 780 obf: e.dkp.c
const field_7978 = 2;
// 780 obf: e.dkp.j
const field_7979 = 0;
// 780 obf: e.dkp.l
const field_7980 = 1;
// 780 obf: e.dkp.i
const field_7981 = 2;
// 780 obf: e.dkp.d
const field_7982 = 0;
// 780 obf: e.dkp.b
const field_7983 = 1;
// 780 obf: e.dkp.m
const field_7984 = 0;
// 780 obf: e.dkp.g
const field_7985 = 1;
// 780 obf: e.dkp
export class ParticleEffectorRaw {
    // 780 obf: e.dkp._gv
    myID: unknown;
    // 780 obf: e.dkp.type
    type!: number;
    // 780 obf: e.dkp._bap
    field_7355!: number;
    // 780 obf: e.dkp._bat
    field_7298!: number;
    // 780 obf: e.dkp._ve
    readonly field_7356: number[];
    // 780 obf: e.dkp._bau
    field_7357!: number;
    // 780 obf: e.dkp._baw
    field_7358!: number;
    // 780 obf: e.dkp._vf
    field_7359: number;
    // 780 obf: e.dkp._bam
    field_7360: number;
    // 780 obf: e.dkp._ban
    field_7361: boolean;

    // 780 obf: e.dkp.<init>
    constructor(arg0: Packet);
    // 780 obf: e.dkp.<init>
    constructor(arg0?: Packet) {
        if (arg0 === undefined) {
            throw new Error('1536 ');
        }
        this.field_7356 = new Array<number>(3);

        this.field_7359 = field_7982;
        this.field_7360 = field_7984;
        this.field_7361 = false;

        method_6093.call(this, arg0);
    }

    // 780 obf: e.dkp._bax
    method_5673(): number[] {
        return this.field_7356;
    }

    // 780 obf: e.dkp._baz
    method_5674(): number {
        return this.field_7359;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 780 obf: e.dkp.a
method_6093 = function initializeParticleEffectorRaw(this: ParticleEffectorRaw, arg0: Packet): void {
    while (true) {
        const var1 = arg0.g1();
        if (var1 === 0) {
            break;
        } else if (var1 === 1) {
            this.field_7355 = arg0.g2();
        } else if (var1 === 2) {
            this.field_7298 = arg0.g1();
        } else if (var1 === 3) {
            this.field_7356[0] = arg0.g4s();
            this.field_7356[1] = arg0.g4s();
            this.field_7356[2] = arg0.g4s();
        } else if (var1 === 4) {
            this.field_7357 = arg0.g1();
            this.field_7358 = arg0.g4s();
        } else if (var1 === 6) {
            this.type = arg0.g1();
        } else if (var1 === 8) {
            this.field_7359 = field_7983;
        } else if (var1 === 9) {
            this.field_7360 = field_7985;
        } else if (var1 === 10) {
            this.field_7361 = true;
        } else {
            throw new Error('1537 ' + var1);
        }
    }
};
