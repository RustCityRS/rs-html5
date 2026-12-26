import type { Packet } from '../../bytepacking/Packet';
// 855 obf: h.fib.b
let method_7183: (this: BillboardRaw, arg0: Packet) => void;

// 855 obf: h.fib
export class BillboardRaw {
    // 855 obf: h.fib._hgs
    textureID: number;
    // 855 obf: h.fib._nqc
    field_8951: number;
    // 855 obf: h.fib._nqe
    field_8952: number;
    // 855 obf: h.fib._dbc
    blendMode: number;
    // 855 obf: h.fib._nqf
    field_8953: number;
    // 855 obf: h.fib._nqg
    field_8954: boolean;
    // 855 obf: h.fib._ikf
    field_8757: boolean;

    // 855 obf: h.fib.<init>
    constructor(arg0: Packet);
    // 855 obf: h.fib.<init>
    constructor(arg0?: Packet) {
        if (arg0 === undefined) {
            throw new Error('2765 ');
        }
        this.textureID = -1;
        this.field_8951 = 64;
        this.field_8952 = 64;
        this.blendMode = 2;
        this.field_8953 = 1;
        this.field_8954 = false;
        this.field_8757 = false;
        method_7183.call(this, arg0);
    }

    // 855 obf: h.fib._wr
    getMaterialID(): number {
        return this.textureID;
    }

    // 855 obf: h.fib._cyi
    method_6781(): number {
        return this.field_8951;
    }

    // 855 obf: h.fib._cyj
    method_6782(): number {
        return this.field_8952;
    }

    // 855 obf: h.fib._cyl
    getBlendMode(): number {
        return this.blendMode;
    }

    // 855 obf: h.fib._cyn
    method_6783(): number {
        return this.field_8953;
    }

    // 855 obf: h.fib._pno
    method_6784(): boolean {
        return this.field_8954;
    }

    // 855 obf: h.fib._nvj
    method_6779(): boolean {
        return this.field_8757;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 855 obf: h.fib.b
method_7183 = function initializeBillboardRaw(this: BillboardRaw, arg0: Packet): void {
    while (true) {
        const var1 = arg0.g1();
        if (var1 === 0) {
            break;
        } else if (var1 === 1) {
            this.textureID = arg0.g2();
            if (this.textureID === 65535) {
                this.textureID = -1;
            }
        } else if (var1 === 2) {
            this.field_8951 = arg0.g2() + 1;
            this.field_8952 = arg0.g2() + 1;
        } else if (var1 === 3) {
            arg0.g1s();
        } else if (var1 === 4) {
            this.blendMode = arg0.g1();
        } else if (var1 === 5) {
            this.field_8953 = arg0.g1();
        } else if (var1 === 6) {
            this.field_8954 = true;
        } else if (var1 === 7) {
            this.field_8757 = true;
        } else {
            throw new Error('2766 ' + var1);
        }
    }
};
