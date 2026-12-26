import type { Packet } from '../../bytepacking/Packet';
// 831 obf: f.fib.b
let method_7172: (this: BillboardRaw, arg0: Packet) => void;

// 831 obf: f.fib
export class BillboardRaw {
    // 831 obf: f.fib._hic
    textureID: number;
    // 831 obf: f.fib._nrd
    field_9021: number;
    // 831 obf: f.fib._nrf
    field_9022: number;
    // 831 obf: f.fib._dbz
    blendMode: number;
    // 831 obf: f.fib._nrh
    field_9023: number;
    // 831 obf: f.fib._nri
    field_9024: boolean;
    // 831 obf: f.fib._ilu
    field_8827: boolean;

    // 831 obf: f.fib.<init>
    constructor(arg0: Packet);
    // 831 obf: f.fib.<init>
    constructor(arg0?: Packet) {
        if (arg0 === undefined) {
            throw new Error('2765 ');
        }
        this.textureID = -1;
        this.field_9021 = 64;
        this.field_9022 = 64;
        this.blendMode = 2;
        this.field_9023 = 1;
        this.field_9024 = false;
        this.field_8827 = false;
        method_7172.call(this, arg0);
    }

    // 831 obf: f.fib._wr
    getMaterialID(): number {
        return this.textureID;
    }

    // 831 obf: f.fib._cyi
    method_6768(): number {
        return this.field_9021;
    }

    // 831 obf: f.fib._cyj
    method_6769(): number {
        return this.field_9022;
    }

    // 831 obf: f.fib._cyl
    getBlendMode(): number {
        return this.blendMode;
    }

    // 831 obf: f.fib._cyn
    method_6770(): number {
        return this.field_9023;
    }

    // 831 obf: f.fib._pno
    method_6771(): boolean {
        return this.field_9024;
    }

    // 831 obf: f.fib._nvj
    method_6766(): boolean {
        return this.field_8827;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 831 obf: f.fib.b
method_7172 = function initializeBillboardRaw(this: BillboardRaw, arg0: Packet): void {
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
            this.field_9021 = arg0.g2() + 1;
            this.field_9022 = arg0.g2() + 1;
        } else if (var1 === 3) {
            arg0.g1s();
        } else if (var1 === 4) {
            this.blendMode = arg0.g1();
        } else if (var1 === 5) {
            this.field_9023 = arg0.g1();
        } else if (var1 === 6) {
            this.field_9024 = true;
        } else if (var1 === 7) {
            this.field_8827 = true;
        } else {
            throw new Error('2766 ' + var1);
        }
    }
};
