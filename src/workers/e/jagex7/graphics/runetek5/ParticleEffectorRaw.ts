import type { Packet } from '../../bytepacking/Packet';
// 789 obf: e.dkp.a
let method_6204: (this: ParticleEffectorRaw, arg0: Packet) => void;

// 789 obf: e.dkp.k
const field_8113 = 0;
// 789 obf: e.dkp.h
const field_8114 = 1;
// 789 obf: e.dkp.c
const field_8115 = 2;
// 789 obf: e.dkp.j
const field_8116 = 0;
// 789 obf: e.dkp.l
const field_8117 = 1;
// 789 obf: e.dkp.i
const field_8118 = 2;
// 789 obf: e.dkp.d
const field_8119 = 0;
// 789 obf: e.dkp.b
const field_8120 = 1;
// 789 obf: e.dkp.m
const field_8121 = 0;
// 789 obf: e.dkp.g
const field_8122 = 1;
// 789 obf: e.dkp
export class ParticleEffectorRaw {
    // 789 obf: e.dkp._hc
    myID: unknown;
    // 789 obf: e.dkp.type
    type!: number;
    // 789 obf: e.dkp._bap
    field_7493!: number;
    // 789 obf: e.dkp._bat
    field_7436!: number;
    // 789 obf: e.dkp._uw
    readonly field_7494: number[];
    // 789 obf: e.dkp._bau
    field_7495!: number;
    // 789 obf: e.dkp._baw
    field_7496!: number;
    // 789 obf: e.dkp._uy
    field_7497: number;
    // 789 obf: e.dkp._bam
    field_7498: number;
    // 789 obf: e.dkp._ban
    field_7499: boolean;

    // 789 obf: e.dkp.<init>
    constructor(arg0: Packet);
    // 789 obf: e.dkp.<init>
    constructor(arg0?: Packet) {
        if (arg0 === undefined) {
            throw new Error('1536 ');
        }
        this.field_7494 = new Array<number>(3);

        this.field_7497 = field_8119;
        this.field_7498 = field_8121;
        this.field_7499 = false;

        method_6204.call(this, arg0);
    }

    // 789 obf: e.dkp._bax
    method_5785(): number[] {
        return this.field_7494;
    }

    // 789 obf: e.dkp._baz
    method_5786(): number {
        return this.field_7497;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 789 obf: e.dkp.a
method_6204 = function initializeParticleEffectorRaw(this: ParticleEffectorRaw, arg0: Packet): void {
    while (true) {
        const var1 = arg0.g1();
        if (var1 === 0) {
            break;
        } else if (var1 === 1) {
            this.field_7493 = arg0.g2();
        } else if (var1 === 2) {
            this.field_7436 = arg0.g1();
        } else if (var1 === 3) {
            this.field_7494[0] = arg0.g4s();
            this.field_7494[1] = arg0.g4s();
            this.field_7494[2] = arg0.g4s();
        } else if (var1 === 4) {
            this.field_7495 = arg0.g1();
            this.field_7496 = arg0.g4s();
        } else if (var1 === 6) {
            this.type = arg0.g1();
        } else if (var1 === 8) {
            this.field_7497 = field_8120;
        } else if (var1 === 9) {
            this.field_7498 = field_8122;
        } else if (var1 === 10) {
            this.field_7499 = true;
        } else {
            throw new Error('1537 ' + var1);
        }
    }
};
