import type { Packet } from '../../bytepacking/Packet';
// 789 obf: f.fqw.a
let method_7023: (this: ParticleEffectorRaw, arg0: Packet) => void;

// 789 obf: f.fqw.k
const field_9323 = 0;
// 789 obf: f.fqw.h
const field_9324 = 1;
// 789 obf: f.fqw.c
const field_9325 = 2;
// 789 obf: f.fqw.j
const field_9326 = 0;
// 789 obf: f.fqw.l
const field_9327 = 1;
// 789 obf: f.fqw.i
const field_9328 = 2;
// 789 obf: f.fqw.d
const field_9329 = 0;
// 789 obf: f.fqw.b
const field_9330 = 1;
// 789 obf: f.fqw.m
const field_9331 = 0;
// 789 obf: f.fqw.g
const field_9332 = 1;
// 789 obf: f.fqw
export class ParticleEffectorRaw {
    // 789 obf: f.fqw._hc
    myID: unknown;
    // 789 obf: f.fqw.type
    type!: number;
    // 789 obf: f.fqw._bap
    field_8699!: number;
    // 789 obf: f.fqw._bat
    field_8700!: number;
    // 789 obf: f.fqw._uw
    readonly field_8701: number[];
    // 789 obf: f.fqw._bau
    field_8702!: number;
    // 789 obf: f.fqw._baw
    field_8703!: number;
    // 789 obf: f.fqw._uy
    field_8704: number;
    // 789 obf: f.fqw._bam
    field_8705: number;
    // 789 obf: f.fqw._ban
    field_8706: boolean;

    // 789 obf: f.fqw.<init>
    constructor(arg0: Packet);
    // 789 obf: f.fqw.<init>
    constructor(arg0?: Packet) {
        if (arg0 === undefined) {
            throw new Error('2260 ');
        }
        this.field_8701 = new Array<number>(3);

        this.field_8704 = field_9329;
        this.field_8705 = field_9331;
        this.field_8706 = false;

        method_7023.call(this, arg0);
    }

    // 789 obf: f.fqw._bax
    method_6592(): number[] {
        return this.field_8701;
    }

    // 789 obf: f.fqw._baz
    method_6593(): number {
        return this.field_8704;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 789 obf: f.fqw.a
method_7023 = function initializeParticleEffectorRaw(this: ParticleEffectorRaw, arg0: Packet): void {
    while (true) {
        const var1 = arg0.g1();
        if (var1 === 0) {
            break;
        } else if (var1 === 1) {
            this.field_8699 = arg0.g2();
        } else if (var1 === 2) {
            this.field_8700 = arg0.g1();
        } else if (var1 === 3) {
            this.field_8701[0] = arg0.g4s();
            this.field_8701[1] = arg0.g4s();
            this.field_8701[2] = arg0.g4s();
        } else if (var1 === 4) {
            this.field_8702 = arg0.g1();
            this.field_8703 = arg0.g4s();
        } else if (var1 === 6) {
            this.type = arg0.g1();
        } else if (var1 === 8) {
            this.field_8704 = field_9330;
        } else if (var1 === 9) {
            this.field_8705 = field_9332;
        } else if (var1 === 10) {
            this.field_8706 = true;
        } else {
            throw new Error('2261 ' + var1);
        }
    }
};
