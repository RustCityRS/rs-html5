import type { Packet } from '../../bytepacking/Packet';
// 831 obf: d.dkp.a
let method_6336: (this: ParticleEffectorRaw, arg0: Packet) => void;

// 831 obf: d.dkp.k
const field_8384 = 0;
// 831 obf: d.dkp.h
const field_8385 = 1;
// 831 obf: d.dkp.c
const field_8386 = 2;
// 831 obf: d.dkp.j
const field_8387 = 0;
// 831 obf: d.dkp.l
const field_8388 = 1;
// 831 obf: d.dkp.i
const field_8389 = 2;
// 831 obf: d.dkp.d
const field_8390 = 0;
// 831 obf: d.dkp.b
const field_8391 = 1;
// 831 obf: d.dkp.m
const field_8392 = 0;
// 831 obf: d.dkp.g
const field_8393 = 1;
// 831 obf: d.dkp
export class ParticleEffectorRaw {
    // 831 obf: d.dkp._he
    myID: unknown;
    // 831 obf: d.dkp.type
    type!: number;
    // 831 obf: d.dkp._bap
    field_7761!: number;
    // 831 obf: d.dkp._bat
    field_7704!: number;
    // 831 obf: d.dkp._vs
    readonly field_7762: number[];
    // 831 obf: d.dkp._bau
    field_7763!: number;
    // 831 obf: d.dkp._baw
    field_7764!: number;
    // 831 obf: d.dkp._vt
    field_7765: number;
    // 831 obf: d.dkp._bam
    field_7766: number;
    // 831 obf: d.dkp._ban
    field_7767: boolean;

    // 831 obf: d.dkp.<init>
    constructor(arg0: Packet);
    // 831 obf: d.dkp.<init>
    constructor(arg0?: Packet) {
        if (arg0 === undefined) {
            throw new Error('1536 ');
        }
        this.field_7762 = new Array<number>(3);

        this.field_7765 = field_8390;
        this.field_7766 = field_8392;
        this.field_7767 = false;

        method_6336.call(this, arg0);
    }

    // 831 obf: d.dkp._bax
    method_5911(): number[] {
        return this.field_7762;
    }

    // 831 obf: d.dkp._baz
    method_5912(): number {
        return this.field_7765;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 831 obf: d.dkp.a
method_6336 = function initializeParticleEffectorRaw(this: ParticleEffectorRaw, arg0: Packet): void {
    while (true) {
        const var1 = arg0.g1();
        if (var1 === 0) {
            break;
        } else if (var1 === 1) {
            this.field_7761 = arg0.g2();
        } else if (var1 === 2) {
            this.field_7704 = arg0.g1();
        } else if (var1 === 3) {
            this.field_7762[0] = arg0.g4s();
            this.field_7762[1] = arg0.g4s();
            this.field_7762[2] = arg0.g4s();
        } else if (var1 === 4) {
            this.field_7763 = arg0.g1();
            this.field_7764 = arg0.g4s();
        } else if (var1 === 6) {
            this.type = arg0.g1();
        } else if (var1 === 8) {
            this.field_7765 = field_8391;
        } else if (var1 === 9) {
            this.field_7766 = field_8393;
        } else if (var1 === 10) {
            this.field_7767 = true;
        } else {
            throw new Error('1537 ' + var1);
        }
    }
};
