import type { Packet } from '../bytepacking/Packet';
// 854 obf: bootstrap.bwn.a
let method_4306: (this: class_69, arg0: Packet) => void;

// 854 obf: bootstrap.bwn.k
const field_4728 = 0;
// 854 obf: bootstrap.bwn.g
const field_4729 = 1;
// 854 obf: bootstrap.bwn.b
const field_4730 = 2;
// 854 obf: bootstrap.bwn.j
const field_4731 = 0;
// 854 obf: bootstrap.bwn.m
const field_4732 = 1;
// 854 obf: bootstrap.bwn.i
const field_4733 = 2;
// 854 obf: bootstrap.bwn.h
const field_4734 = 0;
// 854 obf: bootstrap.bwn.e
const field_4735 = 1;
// 854 obf: bootstrap.bwn.n
const field_4736 = 0;
// 854 obf: bootstrap.bwn.d
const field_4737 = 1;
// 854 obf: bootstrap.bwn
export class class_69 {
    // 854 obf: bootstrap.bwn._hh
    myID: unknown;
    // 854 obf: bootstrap.bwn.type
    type!: number;
    // 854 obf: bootstrap.bwn._vr
    field_818: unknown;
    // 854 obf: bootstrap.bwn._vs
    field_528!: number;
    // 854 obf: bootstrap.bwn._vl
    readonly field_819: number[];
    // 854 obf: bootstrap.bwn._vt
    field_820!: number;
    // 854 obf: bootstrap.bwn._vv
    field_821!: number;
    // 854 obf: bootstrap.bwn._vm
    field_822: number;
    // 854 obf: bootstrap.bwn._vo
    field_823: number;
    // 854 obf: bootstrap.bwn._vq
    field_824: boolean;

    // 854 obf: bootstrap.bwn.<init>
    constructor(arg0: Packet);
    // 854 obf: bootstrap.bwn.<init>
    constructor(arg0?: Packet) {
        if (arg0 === undefined) {
            throw new Error('1007 ');
        }
        this.field_819 = new Array<number>(3);

        this.field_822 = field_4734;
        this.field_823 = field_4736;
        this.field_824 = false;

        method_4306.call(this, arg0);
    }

    // 854 obf: bootstrap.bwn._vw
    method_796(): number[] {
        return this.field_819;
    }

    // 854 obf: bootstrap.bwn._vy
    method_797(): number {
        return this.field_822;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 854 obf: bootstrap.bwn.a
method_4306 = function initializeClass158(this: class_69, arg0: Packet): void {
    while (true) {
        const var1 = arg0.g1();
        if (var1 === 0) {
            break;
        } else if (var1 === 1) {
            this.field_818 = arg0.method_112();
        } else if (var1 === 2) {
            this.field_528 = arg0.g1();
        } else if (var1 === 3) {
            this.field_819[0] = arg0.g4s();
            this.field_819[1] = arg0.g4s();
            this.field_819[2] = arg0.g4s();
        } else if (var1 === 4) {
            this.field_820 = arg0.g1();
            this.field_821 = arg0.g4s();
        } else if (var1 === 6) {
            this.type = arg0.g1();
        } else if (var1 === 8) {
            this.field_822 = field_4735;
        } else if (var1 === 9) {
            this.field_823 = field_4737;
        } else if (var1 === 10) {
            this.field_824 = true;
        } else {
            throw new Error('1008 ' + (globalThis as typeof globalThis & { type: string }).type);
        }
    }
};
