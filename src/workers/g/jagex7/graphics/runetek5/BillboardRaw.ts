import type { Packet } from '../../bytepacking/Packet';
// 780 obf: g.fib.b
let method_6930: (this: BillboardRaw, arg0: Packet) => void;

// 780 obf: g.fib
export class BillboardRaw {
    // 780 obf: g.fib._hab
    textureID: number;
    // 780 obf: g.fib._mwp
    field_8614: number;
    // 780 obf: g.fib._mwq
    field_8615: number;
    // 780 obf: g.fib._czy
    blendMode: number;
    // 780 obf: g.fib._mws
    field_8616: number;
    // 780 obf: g.fib._mwu
    field_8617: boolean;
    // 780 obf: g.fib._hzj
    field_8421: boolean;

    // 780 obf: g.fib.<init>
    constructor(arg0: Packet);
    // 780 obf: g.fib.<init>
    constructor(arg0?: Packet) {
        if (arg0 === undefined) {
            throw new Error('2765 ');
        }
        this.textureID = -1;
        this.field_8614 = 64;
        this.field_8615 = 64;
        this.blendMode = 2;
        this.field_8616 = 1;
        this.field_8617 = false;
        this.field_8421 = false;
        method_6930.call(this, arg0);
    }

    // 780 obf: g.fib._wr
    getMaterialID(): number {
        return this.textureID;
    }

    // 780 obf: g.fib._cyi
    method_6526(): number {
        return this.field_8614;
    }

    // 780 obf: g.fib._cyj
    method_6527(): number {
        return this.field_8615;
    }

    // 780 obf: g.fib._cyl
    getBlendMode(): number {
        return this.blendMode;
    }

    // 780 obf: g.fib._cyn
    method_6528(): number {
        return this.field_8616;
    }

    // 780 obf: g.fib._pno
    method_6529(): boolean {
        return this.field_8617;
    }

    // 780 obf: g.fib._nvj
    method_6524(): boolean {
        return this.field_8421;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 780 obf: g.fib.b
method_6930 = function initializeBillboardRaw(this: BillboardRaw, arg0: Packet): void {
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
            this.field_8614 = arg0.g2() + 1;
            this.field_8615 = arg0.g2() + 1;
        } else if (var1 === 3) {
            arg0.g1s();
        } else if (var1 === 4) {
            this.blendMode = arg0.g1();
        } else if (var1 === 5) {
            this.field_8616 = arg0.g1();
        } else if (var1 === 6) {
            this.field_8617 = true;
        } else if (var1 === 7) {
            this.field_8421 = true;
        } else {
            throw new Error('2766 ' + var1);
        }
    }
};
