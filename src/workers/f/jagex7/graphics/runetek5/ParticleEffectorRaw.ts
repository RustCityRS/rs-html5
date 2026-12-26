import type { Packet } from '../../bytepacking/Packet';
// 831 obf: f.fqw.a
let method_7154: (this: ParticleEffectorRaw, arg0: Packet) => void;

// 831 obf: f.fqw.k
const field_9595 = 0;
// 831 obf: f.fqw.h
const field_9596 = 1;
// 831 obf: f.fqw.c
const field_9597 = 2;
// 831 obf: f.fqw.j
const field_9598 = 0;
// 831 obf: f.fqw.l
const field_9599 = 1;
// 831 obf: f.fqw.i
const field_9600 = 2;
// 831 obf: f.fqw.d
const field_9601 = 0;
// 831 obf: f.fqw.b
const field_9602 = 1;
// 831 obf: f.fqw.m
const field_9603 = 0;
// 831 obf: f.fqw.g
const field_9604 = 1;
// 831 obf: f.fqw
export class ParticleEffectorRaw {
    // 831 obf: f.fqw._he
    myID: unknown;
    // 831 obf: f.fqw.type
    type!: number;
    // 831 obf: f.fqw._bap
    field_8971!: number;
    // 831 obf: f.fqw._bat
    field_8972!: number;
    // 831 obf: f.fqw._vs
    readonly field_8973: number[];
    // 831 obf: f.fqw._bau
    field_8974!: number;
    // 831 obf: f.fqw._baw
    field_8975!: number;
    // 831 obf: f.fqw._vt
    field_8976: number;
    // 831 obf: f.fqw._bam
    field_8977: number;
    // 831 obf: f.fqw._ban
    field_8978: boolean;

    // 831 obf: f.fqw.<init>
    constructor(arg0: Packet);
    // 831 obf: f.fqw.<init>
    constructor(arg0?: Packet) {
        if (arg0 === undefined) {
            throw new Error('2260 ');
        }
        this.field_8973 = new Array<number>(3);

        this.field_8976 = field_9601;
        this.field_8977 = field_9603;
        this.field_8978 = false;

        method_7154.call(this, arg0);
    }

    // 831 obf: f.fqw._bax
    method_6723(): number[] {
        return this.field_8973;
    }

    // 831 obf: f.fqw._baz
    method_6724(): number {
        return this.field_8976;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 831 obf: f.fqw.a
method_7154 = function initializeParticleEffectorRaw(this: ParticleEffectorRaw, arg0: Packet): void {
    while (true) {
        const var1 = arg0.g1();
        if (var1 === 0) {
            break;
        } else if (var1 === 1) {
            this.field_8971 = arg0.g2();
        } else if (var1 === 2) {
            this.field_8972 = arg0.g1();
        } else if (var1 === 3) {
            this.field_8973[0] = arg0.g4s();
            this.field_8973[1] = arg0.g4s();
            this.field_8973[2] = arg0.g4s();
        } else if (var1 === 4) {
            this.field_8974 = arg0.g1();
            this.field_8975 = arg0.g4s();
        } else if (var1 === 6) {
            this.type = arg0.g1();
        } else if (var1 === 8) {
            this.field_8976 = field_9602;
        } else if (var1 === 9) {
            this.field_8977 = field_9604;
        } else if (var1 === 10) {
            this.field_8978 = true;
        } else {
            throw new Error('2261 ' + var1);
        }
    }
};
