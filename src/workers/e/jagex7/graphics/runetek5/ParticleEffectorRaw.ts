import type { Packet } from '../../bytepacking/Packet';
// 822 obf: e.dkp.a
let method_6359: (this: ParticleEffectorRaw, arg0: Packet) => void;

// 822 obf: e.dkp.k
const field_8340 = 0;
// 822 obf: e.dkp.h
const field_8341 = 1;
// 822 obf: e.dkp.c
const field_8342 = 2;
// 822 obf: e.dkp.j
const field_8343 = 0;
// 822 obf: e.dkp.l
const field_8344 = 1;
// 822 obf: e.dkp.i
const field_8345 = 2;
// 822 obf: e.dkp.d
const field_8346 = 0;
// 822 obf: e.dkp.b
const field_8347 = 1;
// 822 obf: e.dkp.m
const field_8348 = 0;
// 822 obf: e.dkp.g
const field_8349 = 1;
// 822 obf: e.dkp
export class ParticleEffectorRaw {
    // 822 obf: e.dkp._he
    myID: unknown;
    // 822 obf: e.dkp.type
    type!: number;
    // 822 obf: e.dkp._bap
    field_7717!: number;
    // 822 obf: e.dkp._bat
    field_7660!: number;
    // 822 obf: e.dkp._vd
    readonly field_7718: number[];
    // 822 obf: e.dkp._bau
    field_7719!: number;
    // 822 obf: e.dkp._baw
    field_7720!: number;
    // 822 obf: e.dkp._vf
    field_7721: number;
    // 822 obf: e.dkp._bam
    field_7722: number;
    // 822 obf: e.dkp._ban
    field_7723: boolean;

    // 822 obf: e.dkp.<init>
    constructor(arg0: Packet);
    // 822 obf: e.dkp.<init>
    constructor(arg0?: Packet) {
        if (arg0 === undefined) {
            throw new Error('1536 ');
        }
        this.field_7718 = new Array<number>(3);

        this.field_7721 = field_8346;
        this.field_7722 = field_8348;
        this.field_7723 = false;

        method_6359.call(this, arg0);
    }

    // 822 obf: e.dkp._bax
    method_5936(): number[] {
        return this.field_7718;
    }

    // 822 obf: e.dkp._baz
    method_5937(): number {
        return this.field_7721;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 822 obf: e.dkp.a
method_6359 = function initializeParticleEffectorRaw(this: ParticleEffectorRaw, arg0: Packet): void {
    while (true) {
        const var1 = arg0.g1();
        if (var1 === 0) {
            break;
        } else if (var1 === 1) {
            this.field_7717 = arg0.g2();
        } else if (var1 === 2) {
            this.field_7660 = arg0.g1();
        } else if (var1 === 3) {
            this.field_7718[0] = arg0.g4s();
            this.field_7718[1] = arg0.g4s();
            this.field_7718[2] = arg0.g4s();
        } else if (var1 === 4) {
            this.field_7719 = arg0.g1();
            this.field_7720 = arg0.g4s();
        } else if (var1 === 6) {
            this.type = arg0.g1();
        } else if (var1 === 8) {
            this.field_7721 = field_8347;
        } else if (var1 === 9) {
            this.field_7722 = field_8349;
        } else if (var1 === 10) {
            this.field_7723 = true;
        } else {
            throw new Error('1537 ' + var1);
        }
    }
};
