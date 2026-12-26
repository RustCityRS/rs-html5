import type { Packet } from '../bytepacking/Packet';
// 780 obf: bootstrap.bjk.a
let method_4205: (this: class_40, arg0: Packet) => void;

// 780 obf: bootstrap.bjk.i
const field_4675 = 0;
// 780 obf: bootstrap.bjk.e
const field_4676 = 1;
// 780 obf: bootstrap.bjk.b
const field_4677 = 2;
// 780 obf: bootstrap.bjk.g
const field_4678 = 0;
// 780 obf: bootstrap.bjk.j
const field_4679 = 1;
// 780 obf: bootstrap.bjk.f
const field_4680 = 2;
// 780 obf: bootstrap.bjk.k
const field_4681 = 0;
// 780 obf: bootstrap.bjk.h
const field_4682 = 1;
// 780 obf: bootstrap.bjk.m
const field_4683 = 0;
// 780 obf: bootstrap.bjk.d
const field_4684 = 1;
// 780 obf: bootstrap.bjk
export class class_40 {
    // 780 obf: bootstrap.bjk._gv
    myID: unknown;
    // 780 obf: bootstrap.bjk.type
    type!: number;
    // 780 obf: bootstrap.bjk._vj
    field_964: unknown;
    // 780 obf: bootstrap.bjk._vl
    field_965!: number;
    // 780 obf: bootstrap.bjk._ve
    readonly field_966: number[];
    // 780 obf: bootstrap.bjk._vm
    field_967!: number;
    // 780 obf: bootstrap.bjk._vo
    field_968!: number;
    // 780 obf: bootstrap.bjk._vf
    field_969: number;
    // 780 obf: bootstrap.bjk._vg
    field_970: number;
    // 780 obf: bootstrap.bjk._vi
    field_971: boolean;

    // 780 obf: bootstrap.bjk.<init>
    constructor(arg0: Packet);
    // 780 obf: bootstrap.bjk.<init>
    constructor(arg0?: Packet) {
        if (arg0 === undefined) {
            throw new Error('641 ');
        }
        this.field_966 = new Array<number>(3);

        this.field_969 = field_4681;
        this.field_970 = field_4683;
        this.field_971 = false;

        method_4205.call(this, arg0);
    }

    // 780 obf: bootstrap.bjk._vq
    method_786(): number[] {
        return this.field_966;
    }

    // 780 obf: bootstrap.bjk._vs
    method_787(): number {
        return this.field_969;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 780 obf: bootstrap.bjk.a
method_4205 = function initializeClass178(this: class_40, arg0: Packet): void {
    while (true) {
        const var1 = arg0.g1();
        if (var1 === 0) {
            break;
        } else if (var1 === 1) {
            this.field_964 = arg0.method_69();
        } else if (var1 === 2) {
            this.field_965 = arg0.g1();
        } else if (var1 === 3) {
            this.field_966[0] = arg0.g4s();
            this.field_966[1] = arg0.g4s();
            this.field_966[2] = arg0.g4s();
        } else if (var1 === 4) {
            this.field_967 = arg0.g1();
            this.field_968 = arg0.g4s();
        } else if (var1 === 6) {
            this.type = arg0.g1();
        } else if (var1 === 8) {
            this.field_969 = field_4682;
        } else if (var1 === 9) {
            this.field_970 = field_4684;
        } else if (var1 === 10) {
            this.field_971 = true;
        } else {
            throw new Error('642 ' + (globalThis as typeof globalThis & { type: string }).type);
        }
    }
};
