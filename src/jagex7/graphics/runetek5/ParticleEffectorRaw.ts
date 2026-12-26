import type { Packet } from '../../bytepacking/Packet';
// 858 obf: bootstrap.gu.a
let method_2910: (this: ParticleEffectorRaw, arg0: Packet) => void;

// 858 obf: bootstrap.gu.k
const field_2607 = 0;
// 858 obf: bootstrap.gu.g
const field_2608 = 1;
// 858 obf: bootstrap.gu.c
const field_2609 = 2;
// 858 obf: bootstrap.gu.i
const field_2610 = 0;
// 858 obf: bootstrap.gu.m
const field_2611 = 1;
// 858 obf: bootstrap.gu.h
const field_2612 = 2;
// 858 obf: bootstrap.gu.j
const field_2613 = 0;
// 858 obf: bootstrap.gu.b
const field_2614 = 1;
// 858 obf: bootstrap.gu.n
const field_2615 = 0;
// 858 obf: bootstrap.gu.e
const field_2616 = 1;
// 858 obf: bootstrap.gu
export class ParticleEffectorRaw {
    // 858 obf: bootstrap.gu._gz
    myID: unknown;
    // 858 obf: bootstrap.gu.type
    type!: number;
    // 858 obf: bootstrap.gu._vn
    field_87!: number;
    // 858 obf: bootstrap.gu._vp
    field_47!: number;
    // 858 obf: bootstrap.gu._vj
    readonly field_88: number[];
    // 858 obf: bootstrap.gu._vr
    field_89!: number;
    // 858 obf: bootstrap.gu._vs
    field_90!: number;
    // 858 obf: bootstrap.gu._vk
    field_91: number;
    // 858 obf: bootstrap.gu._vl
    field_92: number;
    // 858 obf: bootstrap.gu._vm
    field_93: boolean;

    // 858 obf: bootstrap.gu.<init>
    constructor(arg0: Packet);
    // 858 obf: bootstrap.gu.<init>
    constructor(arg0?: Packet) {
        if (arg0 === undefined) {
            throw new Error('871 ');
        }
        this.field_88 = new Array<number>(3);

        this.field_91 = field_2613;
        this.field_92 = field_2615;
        this.field_93 = false;

        method_2910.call(this, arg0);
    }

    // 858 obf: bootstrap.gu._vu
    method_75(): number[] {
        return this.field_88;
    }

    // 858 obf: bootstrap.gu._vv
    method_76(): number {
        return this.field_91;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 858 obf: bootstrap.gu.a
method_2910 = function initializeParticleEffectorRaw(this: ParticleEffectorRaw, arg0: Packet): void {
    while (true) {
        const var1 = arg0.g1();
        if (var1 === 0) {
            break;
        } else if (var1 === 1) {
            this.field_87 = arg0.g2();
        } else if (var1 === 2) {
            this.field_47 = arg0.g1();
        } else if (var1 === 3) {
            this.field_88[0] = arg0.g4s();
            this.field_88[1] = arg0.g4s();
            this.field_88[2] = arg0.g4s();
        } else if (var1 === 4) {
            this.field_89 = arg0.g1();
            this.field_90 = arg0.g4s();
        } else if (var1 === 6) {
            this.type = arg0.g1();
        } else if (var1 === 8) {
            this.field_91 = field_2614;
        } else if (var1 === 9) {
            this.field_92 = field_2616;
        } else if (var1 === 10) {
            this.field_93 = true;
        } else {
            throw new Error('872 ' + var1);
        }
    }
};
