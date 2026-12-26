import type { Packet } from '../../bytepacking/Packet';
// 783 obf: g.fib.b
let method_6957: (this: BillboardRaw, arg0: Packet) => void;

// 783 obf: g.fib
export class BillboardRaw {
    // 783 obf: g.fib._gzu
    textureID: number;
    // 783 obf: g.fib._mvx
    field_8643: number;
    // 783 obf: g.fib._mvy
    field_8644: number;
    // 783 obf: g.fib._czt
    blendMode: number;
    // 783 obf: g.fib._mwa
    field_8645: number;
    // 783 obf: g.fib._mwc
    field_8646: boolean;
    // 783 obf: g.fib._hyn
    field_8449: boolean;

    // 783 obf: g.fib.<init>
    constructor(arg0: Packet);
    // 783 obf: g.fib.<init>
    constructor(arg0?: Packet) {
        if (arg0 === undefined) {
            throw new Error('2765 ');
        }
        this.textureID = -1;
        this.field_8643 = 64;
        this.field_8644 = 64;
        this.blendMode = 2;
        this.field_8645 = 1;
        this.field_8646 = false;
        this.field_8449 = false;
        method_6957.call(this, arg0);
    }

    // 783 obf: g.fib._wr
    getMaterialID(): number {
        return this.textureID;
    }

    // 783 obf: g.fib._cyi
    method_6553(): number {
        return this.field_8643;
    }

    // 783 obf: g.fib._cyj
    method_6554(): number {
        return this.field_8644;
    }

    // 783 obf: g.fib._cyl
    getBlendMode(): number {
        return this.blendMode;
    }

    // 783 obf: g.fib._cyn
    method_6555(): number {
        return this.field_8645;
    }

    // 783 obf: g.fib._pno
    method_6556(): boolean {
        return this.field_8646;
    }

    // 783 obf: g.fib._nvj
    method_6551(): boolean {
        return this.field_8449;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 783 obf: g.fib.b
method_6957 = function initializeBillboardRaw(this: BillboardRaw, arg0: Packet): void {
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
            this.field_8643 = arg0.g2() + 1;
            this.field_8644 = arg0.g2() + 1;
        } else if (var1 === 3) {
            arg0.g1s();
        } else if (var1 === 4) {
            this.blendMode = arg0.g1();
        } else if (var1 === 5) {
            this.field_8645 = arg0.g1();
        } else if (var1 === 6) {
            this.field_8646 = true;
        } else if (var1 === 7) {
            this.field_8449 = true;
        } else {
            throw new Error('2766 ' + var1);
        }
    }
};
