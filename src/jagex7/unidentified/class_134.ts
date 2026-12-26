import type { Packet } from '../bytepacking/Packet';
// 831 obf: bootstrap.yu.a
let method_4409: (this: class_134, arg0: Packet) => void;

// 831 obf: bootstrap.yu.i
const field_4943 = 0;
// 831 obf: bootstrap.yu.e
const field_4944 = 1;
// 831 obf: bootstrap.yu.b
const field_4945 = 2;
// 831 obf: bootstrap.yu.h
const field_4946 = 0;
// 831 obf: bootstrap.yu.j
const field_4947 = 1;
// 831 obf: bootstrap.yu.g
const field_4948 = 2;
// 831 obf: bootstrap.yu.n
const field_4949 = 0;
// 831 obf: bootstrap.yu.m
const field_4950 = 1;
// 831 obf: bootstrap.yu.k
const field_4951 = 0;
// 831 obf: bootstrap.yu.d
const field_4952 = 1;
// 831 obf: bootstrap.yu
export class class_134 {
    // 831 obf: bootstrap.yu._he
    myID: unknown;
    // 831 obf: bootstrap.yu.type
    type!: number;
    // 831 obf: bootstrap.yu._vy
    field_1449: unknown;
    // 831 obf: bootstrap.yu._wa
    field_1366!: number;
    // 831 obf: bootstrap.yu._vs
    readonly field_1169: number[];
    // 831 obf: bootstrap.yu._we
    field_1450!: number;
    // 831 obf: bootstrap.yu._wf
    field_1451!: number;
    // 831 obf: bootstrap.yu._vt
    field_1170: number;
    // 831 obf: bootstrap.yu._vv
    field_1452: number;
    // 831 obf: bootstrap.yu._vw
    field_1453: boolean;

    // 831 obf: bootstrap.yu.<init>
    constructor(arg0: Packet);
    // 831 obf: bootstrap.yu.<init>
    constructor(arg0?: Packet) {
        if (arg0 === undefined) {
            throw new Error('12 ');
        }
        this.field_1169 = new Array<number>(3);

        this.field_1170 = field_4949;
        this.field_1452 = field_4951;
        this.field_1453 = false;

        method_4409.call(this, arg0);
    }

    // 831 obf: bootstrap.yu._wg
    method_676(): number[] {
        return this.field_1169;
    }

    // 831 obf: bootstrap.yu._wj
    method_677(): number {
        return this.field_1170;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 831 obf: bootstrap.yu.a
method_4409 = function initializeClass193(this: class_134, arg0: Packet): void {
    while (true) {
        const var1 = arg0.g1();
        if (var1 === 0) {
            break;
        } else if (var1 === 1) {
            this.field_1449 = arg0.method_226();
        } else if (var1 === 2) {
            this.field_1366 = arg0.g1();
        } else if (var1 === 3) {
            this.field_1169[0] = arg0.g4s();
            this.field_1169[1] = arg0.g4s();
            this.field_1169[2] = arg0.g4s();
        } else if (var1 === 4) {
            this.field_1450 = arg0.g1();
            this.field_1451 = arg0.g4s();
        } else if (var1 === 6) {
            this.type = arg0.g1();
        } else if (var1 === 8) {
            this.field_1170 = field_4950;
        } else if (var1 === 9) {
            this.field_1452 = field_4952;
        } else if (var1 === 10) {
            this.field_1453 = true;
        } else {
            throw new Error('13 ' + (globalThis as typeof globalThis & { type: string }).type);
        }
    }
};
