import type { Packet } from '../bytepacking/Packet';
// 783 obf: bootstrap.bju.a
let method_4206: (this: class_35, arg0: Packet) => void;

// 783 obf: bootstrap.bju.j
const field_4563 = 0;
// 783 obf: bootstrap.bju.g
const field_4564 = 1;
// 783 obf: bootstrap.bju.b
const field_4565 = 2;
// 783 obf: bootstrap.bju.i
const field_4566 = 0;
// 783 obf: bootstrap.bju.k
const field_4567 = 1;
// 783 obf: bootstrap.bju.h
const field_4568 = 2;
// 783 obf: bootstrap.bju.f
const field_4569 = 0;
// 783 obf: bootstrap.bju.e
const field_4570 = 1;
// 783 obf: bootstrap.bju.m
const field_4571 = 0;
// 783 obf: bootstrap.bju.d
const field_4572 = 1;
// 783 obf: bootstrap.bju
export class class_35 {
    // 783 obf: bootstrap.bju._ha
    myID: unknown;
    // 783 obf: bootstrap.bju.type
    type!: number;
    // 783 obf: bootstrap.bju._vi
    field_977: unknown;
    // 783 obf: bootstrap.bju._vk
    field_978!: number;
    // 783 obf: bootstrap.bju._vb
    readonly field_979: number[];
    // 783 obf: bootstrap.bju._vm
    field_980!: number;
    // 783 obf: bootstrap.bju._vn
    field_981!: number;
    // 783 obf: bootstrap.bju._vc
    field_982: number;
    // 783 obf: bootstrap.bju._ve
    field_983: number;
    // 783 obf: bootstrap.bju._vg
    field_984: boolean;

    // 783 obf: bootstrap.bju.<init>
    constructor(arg0: Packet);
    // 783 obf: bootstrap.bju.<init>
    constructor(arg0?: Packet) {
        if (arg0 === undefined) {
            throw new Error('917 ');
        }
        this.field_979 = new Array<number>(3);

        this.field_982 = field_4569;
        this.field_983 = field_4571;
        this.field_984 = false;

        method_4206.call(this, arg0);
    }

    // 783 obf: bootstrap.bju._vp
    method_794(): number[] {
        return this.field_979;
    }

    // 783 obf: bootstrap.bju._vr
    method_795(): number {
        return this.field_982;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 783 obf: bootstrap.bju.a
method_4206 = function initializeClass151(this: class_35, arg0: Packet): void {
    while (true) {
        const var1 = arg0.g1();
        if (var1 === 0) {
            break;
        } else if (var1 === 1) {
            this.field_977 = arg0.method_171();
        } else if (var1 === 2) {
            this.field_978 = arg0.g1();
        } else if (var1 === 3) {
            this.field_979[0] = arg0.g4s();
            this.field_979[1] = arg0.g4s();
            this.field_979[2] = arg0.g4s();
        } else if (var1 === 4) {
            this.field_980 = arg0.g1();
            this.field_981 = arg0.g4s();
        } else if (var1 === 6) {
            this.type = arg0.g1();
        } else if (var1 === 8) {
            this.field_982 = field_4570;
        } else if (var1 === 9) {
            this.field_983 = field_4572;
        } else if (var1 === 10) {
            this.field_984 = true;
        } else {
            throw new Error('918 ' + (globalThis as typeof globalThis & { type: string }).type);
        }
    }
};
