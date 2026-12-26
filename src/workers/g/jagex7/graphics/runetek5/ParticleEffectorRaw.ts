import type { Packet } from '../../bytepacking/Packet';
// 822 obf: g.fqw.a
let method_7178: (this: ParticleEffectorRaw, arg0: Packet) => void;

// 822 obf: g.fqw.k
const field_9552 = 0;
// 822 obf: g.fqw.h
const field_9553 = 1;
// 822 obf: g.fqw.c
const field_9554 = 2;
// 822 obf: g.fqw.j
const field_9555 = 0;
// 822 obf: g.fqw.l
const field_9556 = 1;
// 822 obf: g.fqw.i
const field_9557 = 2;
// 822 obf: g.fqw.d
const field_9558 = 0;
// 822 obf: g.fqw.b
const field_9559 = 1;
// 822 obf: g.fqw.m
const field_9560 = 0;
// 822 obf: g.fqw.g
const field_9561 = 1;
// 822 obf: g.fqw
export class ParticleEffectorRaw {
    // 822 obf: g.fqw._he
    myID: unknown;
    // 822 obf: g.fqw.type
    type!: number;
    // 822 obf: g.fqw._bap
    field_8928!: number;
    // 822 obf: g.fqw._bat
    field_8929!: number;
    // 822 obf: g.fqw._vd
    readonly field_8930: number[];
    // 822 obf: g.fqw._bau
    field_8931!: number;
    // 822 obf: g.fqw._baw
    field_8932!: number;
    // 822 obf: g.fqw._vf
    field_8933: number;
    // 822 obf: g.fqw._bam
    field_8934: number;
    // 822 obf: g.fqw._ban
    field_8935: boolean;

    // 822 obf: g.fqw.<init>
    constructor(arg0: Packet);
    // 822 obf: g.fqw.<init>
    constructor(arg0?: Packet) {
        if (arg0 === undefined) {
            throw new Error('2260 ');
        }
        this.field_8930 = new Array<number>(3);

        this.field_8933 = field_9558;
        this.field_8934 = field_9560;
        this.field_8935 = false;

        method_7178.call(this, arg0);
    }

    // 822 obf: g.fqw._bax
    method_6747(): number[] {
        return this.field_8930;
    }

    // 822 obf: g.fqw._baz
    method_6748(): number {
        return this.field_8933;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 822 obf: g.fqw.a
method_7178 = function initializeParticleEffectorRaw(this: ParticleEffectorRaw, arg0: Packet): void {
    while (true) {
        const var1 = arg0.g1();
        if (var1 === 0) {
            break;
        } else if (var1 === 1) {
            this.field_8928 = arg0.g2();
        } else if (var1 === 2) {
            this.field_8929 = arg0.g1();
        } else if (var1 === 3) {
            this.field_8930[0] = arg0.g4s();
            this.field_8930[1] = arg0.g4s();
            this.field_8930[2] = arg0.g4s();
        } else if (var1 === 4) {
            this.field_8931 = arg0.g1();
            this.field_8932 = arg0.g4s();
        } else if (var1 === 6) {
            this.type = arg0.g1();
        } else if (var1 === 8) {
            this.field_8933 = field_9559;
        } else if (var1 === 9) {
            this.field_8934 = field_9561;
        } else if (var1 === 10) {
            this.field_8935 = true;
        } else {
            throw new Error('2261 ' + var1);
        }
    }
};
