import type { Packet } from '../../bytepacking/Packet';
// 783 obf: g.fqw.a
let method_6939: (this: ParticleEffectorRaw, arg0: Packet) => void;

// 783 obf: g.fqw.k
const field_9212 = 0;
// 783 obf: g.fqw.h
const field_9213 = 1;
// 783 obf: g.fqw.c
const field_9214 = 2;
// 783 obf: g.fqw.j
const field_9215 = 0;
// 783 obf: g.fqw.l
const field_9216 = 1;
// 783 obf: g.fqw.i
const field_9217 = 2;
// 783 obf: g.fqw.d
const field_9218 = 0;
// 783 obf: g.fqw.b
const field_9219 = 1;
// 783 obf: g.fqw.m
const field_9220 = 0;
// 783 obf: g.fqw.g
const field_9221 = 1;
// 783 obf: g.fqw
export class ParticleEffectorRaw {
    // 783 obf: g.fqw._ha
    myID: unknown;
    // 783 obf: g.fqw.type
    type!: number;
    // 783 obf: g.fqw._bap
    field_8593!: number;
    // 783 obf: g.fqw._bat
    field_8594!: number;
    // 783 obf: g.fqw._vb
    readonly field_8595: number[];
    // 783 obf: g.fqw._bau
    field_8596!: number;
    // 783 obf: g.fqw._baw
    field_8597!: number;
    // 783 obf: g.fqw._vc
    field_8598: number;
    // 783 obf: g.fqw._bam
    field_8599: number;
    // 783 obf: g.fqw._ban
    field_8600: boolean;

    // 783 obf: g.fqw.<init>
    constructor(arg0: Packet);
    // 783 obf: g.fqw.<init>
    constructor(arg0?: Packet) {
        if (arg0 === undefined) {
            throw new Error('2260 ');
        }
        this.field_8595 = new Array<number>(3);

        this.field_8598 = field_9218;
        this.field_8599 = field_9220;
        this.field_8600 = false;

        method_6939.call(this, arg0);
    }

    // 783 obf: g.fqw._bax
    method_6508(): number[] {
        return this.field_8595;
    }

    // 783 obf: g.fqw._baz
    method_6509(): number {
        return this.field_8598;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 783 obf: g.fqw.a
method_6939 = function initializeParticleEffectorRaw(this: ParticleEffectorRaw, arg0: Packet): void {
    while (true) {
        const var1 = arg0.g1();
        if (var1 === 0) {
            break;
        } else if (var1 === 1) {
            this.field_8593 = arg0.g2();
        } else if (var1 === 2) {
            this.field_8594 = arg0.g1();
        } else if (var1 === 3) {
            this.field_8595[0] = arg0.g4s();
            this.field_8595[1] = arg0.g4s();
            this.field_8595[2] = arg0.g4s();
        } else if (var1 === 4) {
            this.field_8596 = arg0.g1();
            this.field_8597 = arg0.g4s();
        } else if (var1 === 6) {
            this.type = arg0.g1();
        } else if (var1 === 8) {
            this.field_8598 = field_9219;
        } else if (var1 === 9) {
            this.field_8599 = field_9221;
        } else if (var1 === 10) {
            this.field_8600 = true;
        } else {
            throw new Error('2261 ' + var1);
        }
    }
};
