import type { Packet } from '../../bytepacking/Packet';
// 854 obf: g.fib.b
let method_7180: (this: BillboardRaw, arg0: Packet) => void;

// 854 obf: g.fib
export class BillboardRaw {
    // 854 obf: g.fib._hgg
    textureID: number;
    // 854 obf: g.fib._nqc
    field_8957: number;
    // 854 obf: g.fib._nqd
    field_8958: number;
    // 854 obf: g.fib._dbe
    blendMode: number;
    // 854 obf: g.fib._nqf
    field_8959: number;
    // 854 obf: g.fib._nqg
    field_8960: boolean;
    // 854 obf: g.fib._ijs
    field_8763: boolean;

    // 854 obf: g.fib.<init>
    constructor(arg0: Packet);
    // 854 obf: g.fib.<init>
    constructor(arg0?: Packet) {
        if (arg0 === undefined) {
            throw new Error('2765 ');
        }
        this.textureID = -1;
        this.field_8957 = 64;
        this.field_8958 = 64;
        this.blendMode = 2;
        this.field_8959 = 1;
        this.field_8960 = false;
        this.field_8763 = false;
        method_7180.call(this, arg0);
    }

    // 854 obf: g.fib._wr
    getMaterialID(): number {
        return this.textureID;
    }

    // 854 obf: g.fib._cyi
    method_6776(): number {
        return this.field_8957;
    }

    // 854 obf: g.fib._cyj
    method_6777(): number {
        return this.field_8958;
    }

    // 854 obf: g.fib._cyl
    getBlendMode(): number {
        return this.blendMode;
    }

    // 854 obf: g.fib._cyn
    method_6778(): number {
        return this.field_8959;
    }

    // 854 obf: g.fib._pno
    method_6779(): boolean {
        return this.field_8960;
    }

    // 854 obf: g.fib._nvj
    method_6774(): boolean {
        return this.field_8763;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 854 obf: g.fib.b
method_7180 = function initializeBillboardRaw(this: BillboardRaw, arg0: Packet): void {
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
            this.field_8957 = arg0.g2() + 1;
            this.field_8958 = arg0.g2() + 1;
        } else if (var1 === 3) {
            arg0.g1s();
        } else if (var1 === 4) {
            this.blendMode = arg0.g1();
        } else if (var1 === 5) {
            this.field_8959 = arg0.g1();
        } else if (var1 === 6) {
            this.field_8960 = true;
        } else if (var1 === 7) {
            this.field_8763 = true;
        } else {
            throw new Error('2766 ' + var1);
        }
    }
};
