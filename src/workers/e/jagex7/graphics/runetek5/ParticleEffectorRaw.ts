import type { Packet } from '../../bytepacking/Packet';
// 783 obf: e.dkp.a
let method_6120: (this: ParticleEffectorRaw, arg0: Packet) => void;

// 783 obf: e.dkp.k
const field_8004 = 0;
// 783 obf: e.dkp.h
const field_8005 = 1;
// 783 obf: e.dkp.c
const field_8006 = 2;
// 783 obf: e.dkp.j
const field_8007 = 0;
// 783 obf: e.dkp.l
const field_8008 = 1;
// 783 obf: e.dkp.i
const field_8009 = 2;
// 783 obf: e.dkp.d
const field_8010 = 0;
// 783 obf: e.dkp.b
const field_8011 = 1;
// 783 obf: e.dkp.m
const field_8012 = 0;
// 783 obf: e.dkp.g
const field_8013 = 1;
// 783 obf: e.dkp
export class ParticleEffectorRaw {
    // 783 obf: e.dkp._ha
    myID: unknown;
    // 783 obf: e.dkp.type
    type!: number;
    // 783 obf: e.dkp._bap
    field_7385!: number;
    // 783 obf: e.dkp._bat
    field_7329!: number;
    // 783 obf: e.dkp._vb
    readonly field_7386: number[];
    // 783 obf: e.dkp._bau
    field_7387!: number;
    // 783 obf: e.dkp._baw
    field_7388!: number;
    // 783 obf: e.dkp._vc
    field_7389: number;
    // 783 obf: e.dkp._bam
    field_7390: number;
    // 783 obf: e.dkp._ban
    field_7391: boolean;

    // 783 obf: e.dkp.<init>
    constructor(arg0: Packet);
    // 783 obf: e.dkp.<init>
    constructor(arg0?: Packet) {
        if (arg0 === undefined) {
            throw new Error('1536 ');
        }
        this.field_7386 = new Array<number>(3);

        this.field_7389 = field_8010;
        this.field_7390 = field_8012;
        this.field_7391 = false;

        method_6120.call(this, arg0);
    }

    // 783 obf: e.dkp._bax
    method_5701(): number[] {
        return this.field_7386;
    }

    // 783 obf: e.dkp._baz
    method_5702(): number {
        return this.field_7389;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 783 obf: e.dkp.a
method_6120 = function initializeParticleEffectorRaw(this: ParticleEffectorRaw, arg0: Packet): void {
    while (true) {
        const var1 = arg0.g1();
        if (var1 === 0) {
            break;
        } else if (var1 === 1) {
            this.field_7385 = arg0.g2();
        } else if (var1 === 2) {
            this.field_7329 = arg0.g1();
        } else if (var1 === 3) {
            this.field_7386[0] = arg0.g4s();
            this.field_7386[1] = arg0.g4s();
            this.field_7386[2] = arg0.g4s();
        } else if (var1 === 4) {
            this.field_7387 = arg0.g1();
            this.field_7388 = arg0.g4s();
        } else if (var1 === 6) {
            this.type = arg0.g1();
        } else if (var1 === 8) {
            this.field_7389 = field_8011;
        } else if (var1 === 9) {
            this.field_7390 = field_8013;
        } else if (var1 === 10) {
            this.field_7391 = true;
        } else {
            throw new Error('1537 ' + var1);
        }
    }
};
