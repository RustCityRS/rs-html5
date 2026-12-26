import type { Packet } from '../bytepacking/Packet';
// 855 obf: bootstrap.cag.a
let method_4383: (this: class_60, arg0: Packet) => void;

// 855 obf: bootstrap.cag.k
const field_4783 = 0;
// 855 obf: bootstrap.cag.g
const field_4784 = 1;
// 855 obf: bootstrap.cag.b
const field_4785 = 2;
// 855 obf: bootstrap.cag.j
const field_4786 = 0;
// 855 obf: bootstrap.cag.m
const field_4787 = 1;
// 855 obf: bootstrap.cag.h
const field_4788 = 2;
// 855 obf: bootstrap.cag.i
const field_4789 = 0;
// 855 obf: bootstrap.cag.e
const field_4790 = 1;
// 855 obf: bootstrap.cag.n
const field_4791 = 0;
// 855 obf: bootstrap.cag.d
const field_4792 = 1;
// 855 obf: bootstrap.cag
export class class_60 {
    // 855 obf: bootstrap.cag._he
    myID: unknown;
    // 855 obf: bootstrap.cag.type
    type!: number;
    // 855 obf: bootstrap.cag._vm
    field_941: unknown;
    // 855 obf: bootstrap.cag._vn
    field_903!: number;
    // 855 obf: bootstrap.cag._vh
    readonly field_942: number[];
    // 855 obf: bootstrap.cag._vo
    field_943!: number;
    // 855 obf: bootstrap.cag._vq
    field_944!: number;
    // 855 obf: bootstrap.cag._vi
    field_945: number;
    // 855 obf: bootstrap.cag._vj
    field_946: number;
    // 855 obf: bootstrap.cag._vl
    field_947: boolean;

    // 855 obf: bootstrap.cag.<init>
    constructor(arg0: Packet);
    // 855 obf: bootstrap.cag.<init>
    constructor(arg0?: Packet) {
        if (arg0 === undefined) {
            throw new Error('798 ');
        }
        this.field_942 = new Array<number>(3);

        this.field_945 = field_4789;
        this.field_946 = field_4791;
        this.field_947 = false;

        method_4383.call(this, arg0);
    }

    // 855 obf: bootstrap.cag._vs
    method_844(): number[] {
        return this.field_942;
    }

    // 855 obf: bootstrap.cag._vt
    method_845(): number {
        return this.field_945;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 855 obf: bootstrap.cag.a
method_4383 = function initializeClass184(this: class_60, arg0: Packet): void {
    while (true) {
        const var1 = arg0.g1();
        if (var1 === 0) {
            break;
        } else if (var1 === 1) {
            this.field_941 = arg0.method_142();
        } else if (var1 === 2) {
            this.field_903 = arg0.g1();
        } else if (var1 === 3) {
            this.field_942[0] = arg0.g4s();
            this.field_942[1] = arg0.g4s();
            this.field_942[2] = arg0.g4s();
        } else if (var1 === 4) {
            this.field_943 = arg0.g1();
            this.field_944 = arg0.g4s();
        } else if (var1 === 6) {
            this.type = arg0.g1();
        } else if (var1 === 8) {
            this.field_945 = field_4790;
        } else if (var1 === 9) {
            this.field_946 = field_4792;
        } else if (var1 === 10) {
            this.field_947 = true;
        } else {
            throw new Error('799 ' + (globalThis as typeof globalThis & { type: string }).type);
        }
    }
};
