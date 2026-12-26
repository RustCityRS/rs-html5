import type { Packet } from '../bytepacking/Packet';
// 822 obf: bootstrap.oc.a
let method_4239: (this: class_125, arg0: Packet) => void;

// 822 obf: bootstrap.oc.k
const field_4601 = 0;
// 822 obf: bootstrap.oc.h
const field_4602 = 1;
// 822 obf: bootstrap.oc.d
const field_4603 = 2;
// 822 obf: bootstrap.oc.j
const field_4604 = 0;
// 822 obf: bootstrap.oc.m
const field_4605 = 1;
// 822 obf: bootstrap.oc.i
const field_4606 = 2;
// 822 obf: bootstrap.oc.c
const field_4607 = 0;
// 822 obf: bootstrap.oc.b
const field_4608 = 1;
// 822 obf: bootstrap.oc.n
const field_4609 = 0;
// 822 obf: bootstrap.oc.g
const field_4610 = 1;
// 822 obf: bootstrap.oc
export class class_125 {
    // 822 obf: bootstrap.oc._he
    myID: unknown;
    // 822 obf: bootstrap.oc.type
    type!: number;
    // 822 obf: bootstrap.oc._vj
    field_712: unknown;
    // 822 obf: bootstrap.oc._vl
    field_713!: number;
    // 822 obf: bootstrap.oc._vd
    readonly field_714: number[];
    // 822 obf: bootstrap.oc._vm
    field_715!: number;
    // 822 obf: bootstrap.oc._vn
    field_716!: number;
    // 822 obf: bootstrap.oc._vf
    field_717: number;
    // 822 obf: bootstrap.oc._vg
    field_718: number;
    // 822 obf: bootstrap.oc._vi
    field_719: boolean;

    // 822 obf: bootstrap.oc.<init>
    constructor(arg0: Packet);
    // 822 obf: bootstrap.oc.<init>
    constructor(arg0?: Packet) {
        if (arg0 === undefined) {
            throw new Error('750 ');
        }
        this.field_714 = new Array<number>(3);

        this.field_717 = field_4607;
        this.field_718 = field_4609;
        this.field_719 = false;

        method_4239.call(this, arg0);
    }

    // 822 obf: bootstrap.oc._vo
    method_367(): number[] {
        return this.field_714;
    }

    // 822 obf: bootstrap.oc._vp
    method_368(): number {
        return this.field_717;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 822 obf: bootstrap.oc.a
method_4239 = function initializeClass154(this: class_125, arg0: Packet): void {
    while (true) {
        const var1 = arg0.g1();
        if (var1 === 0) {
            break;
        } else if (var1 === 1) {
            this.field_712 = arg0.method_116();
        } else if (var1 === 2) {
            this.field_713 = arg0.g1();
        } else if (var1 === 3) {
            this.field_714[0] = arg0.g4s();
            this.field_714[1] = arg0.g4s();
            this.field_714[2] = arg0.g4s();
        } else if (var1 === 4) {
            this.field_715 = arg0.g1();
            this.field_716 = arg0.g4s();
        } else if (var1 === 6) {
            this.type = arg0.g1();
        } else if (var1 === 8) {
            this.field_717 = field_4608;
        } else if (var1 === 9) {
            this.field_718 = field_4610;
        } else if (var1 === 10) {
            this.field_719 = true;
        } else {
            throw new Error('751 ' + (globalThis as typeof globalThis & { type: string }).type);
        }
    }
};
