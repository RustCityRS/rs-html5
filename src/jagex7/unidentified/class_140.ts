import type { Packet } from '../bytepacking/Packet';
// 789 obf: bootstrap.iq.a
let method_4287: (this: class_140, arg0: Packet) => void;

// 789 obf: bootstrap.iq.j
const field_4713 = 0;
// 789 obf: bootstrap.iq.g
const field_4714 = 1;
// 789 obf: bootstrap.iq.b
const field_4715 = 2;
// 789 obf: bootstrap.iq.i
const field_4716 = 0;
// 789 obf: bootstrap.iq.k
const field_4717 = 1;
// 789 obf: bootstrap.iq.h
const field_4718 = 2;
// 789 obf: bootstrap.iq.f
const field_4719 = 0;
// 789 obf: bootstrap.iq.e
const field_4720 = 1;
// 789 obf: bootstrap.iq.m
const field_4721 = 0;
// 789 obf: bootstrap.iq.d
const field_4722 = 1;
// 789 obf: bootstrap.iq
export class class_140 {
    // 789 obf: bootstrap.iq._hc
    myID: unknown;
    // 789 obf: bootstrap.iq.type
    type!: number;
    // 789 obf: bootstrap.iq._vc
    field_896: unknown;
    // 789 obf: bootstrap.iq._vd
    field_897!: number;
    // 789 obf: bootstrap.iq._uw
    readonly field_898: number[];
    // 789 obf: bootstrap.iq._vf
    field_899!: number;
    // 789 obf: bootstrap.iq._vg
    field_900!: number;
    // 789 obf: bootstrap.iq._uy
    field_901: number;
    // 789 obf: bootstrap.iq._uz
    field_902: number;
    // 789 obf: bootstrap.iq._va
    field_903: boolean;

    // 789 obf: bootstrap.iq.<init>
    constructor(arg0: Packet);
    // 789 obf: bootstrap.iq.<init>
    constructor(arg0?: Packet) {
        if (arg0 === undefined) {
            throw new Error('455 ');
        }
        this.field_898 = new Array<number>(3);

        this.field_901 = field_4719;
        this.field_902 = field_4721;
        this.field_903 = false;

        method_4287.call(this, arg0);
    }

    // 789 obf: bootstrap.iq._vh
    method_785(): number[] {
        return this.field_898;
    }

    // 789 obf: bootstrap.iq._vj
    method_786(): number {
        return this.field_901;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 789 obf: bootstrap.iq.a
method_4287 = function initializeClass175(this: class_140, arg0: Packet): void {
    while (true) {
        const var1 = arg0.g1();
        if (var1 === 0) {
            break;
        } else if (var1 === 1) {
            this.field_896 = arg0.method_46();
        } else if (var1 === 2) {
            this.field_897 = arg0.g1();
        } else if (var1 === 3) {
            this.field_898[0] = arg0.g4s();
            this.field_898[1] = arg0.g4s();
            this.field_898[2] = arg0.g4s();
        } else if (var1 === 4) {
            this.field_899 = arg0.g1();
            this.field_900 = arg0.g4s();
        } else if (var1 === 6) {
            this.type = arg0.g1();
        } else if (var1 === 8) {
            this.field_901 = field_4720;
        } else if (var1 === 9) {
            this.field_902 = field_4722;
        } else if (var1 === 10) {
            this.field_903 = true;
        } else {
            throw new Error('456 ' + (globalThis as typeof globalThis & { type: string }).type);
        }
    }
};
