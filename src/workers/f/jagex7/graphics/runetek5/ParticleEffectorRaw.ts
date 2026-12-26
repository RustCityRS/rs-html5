import type { Packet } from '../../bytepacking/Packet';
// 854 obf: f.dkp.a
let method_6343: (this: ParticleEffectorRaw, arg0: Packet) => void;

// 854 obf: f.dkp.k
const field_8320 = 0;
// 854 obf: f.dkp.h
const field_8321 = 1;
// 854 obf: f.dkp.c
const field_8322 = 2;
// 854 obf: f.dkp.j
const field_8323 = 0;
// 854 obf: f.dkp.l
const field_8324 = 1;
// 854 obf: f.dkp.i
const field_8325 = 2;
// 854 obf: f.dkp.d
const field_8326 = 0;
// 854 obf: f.dkp.b
const field_8327 = 1;
// 854 obf: f.dkp.m
const field_8328 = 0;
// 854 obf: f.dkp.g
const field_8329 = 1;
// 854 obf: f.dkp
export class ParticleEffectorRaw {
    // 854 obf: f.dkp._hh
    myID: unknown;
    // 854 obf: f.dkp.type
    type!: number;
    // 854 obf: f.dkp._bap
    field_7697!: number;
    // 854 obf: f.dkp._bat
    field_7641!: number;
    // 854 obf: f.dkp._vl
    readonly field_7698: number[];
    // 854 obf: f.dkp._bau
    field_7699!: number;
    // 854 obf: f.dkp._baw
    field_7700!: number;
    // 854 obf: f.dkp._vm
    field_7701: number;
    // 854 obf: f.dkp._bam
    field_7702: number;
    // 854 obf: f.dkp._ban
    field_7703: boolean;

    // 854 obf: f.dkp.<init>
    constructor(arg0: Packet);
    // 854 obf: f.dkp.<init>
    constructor(arg0?: Packet) {
        if (arg0 === undefined) {
            throw new Error('1536 ');
        }
        this.field_7698 = new Array<number>(3);

        this.field_7701 = field_8326;
        this.field_7702 = field_8328;
        this.field_7703 = false;

        method_6343.call(this, arg0);
    }

    // 854 obf: f.dkp._bax
    method_5922(): number[] {
        return this.field_7698;
    }

    // 854 obf: f.dkp._baz
    method_5923(): number {
        return this.field_7701;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 854 obf: f.dkp.a
method_6343 = function initializeParticleEffectorRaw(this: ParticleEffectorRaw, arg0: Packet): void {
    while (true) {
        const var1 = arg0.g1();
        if (var1 === 0) {
            break;
        } else if (var1 === 1) {
            this.field_7697 = arg0.g2();
        } else if (var1 === 2) {
            this.field_7641 = arg0.g1();
        } else if (var1 === 3) {
            this.field_7698[0] = arg0.g4s();
            this.field_7698[1] = arg0.g4s();
            this.field_7698[2] = arg0.g4s();
        } else if (var1 === 4) {
            this.field_7699 = arg0.g1();
            this.field_7700 = arg0.g4s();
        } else if (var1 === 6) {
            this.type = arg0.g1();
        } else if (var1 === 8) {
            this.field_7701 = field_8327;
        } else if (var1 === 9) {
            this.field_7702 = field_8329;
        } else if (var1 === 10) {
            this.field_7703 = true;
        } else {
            throw new Error('1537 ' + var1);
        }
    }
};
