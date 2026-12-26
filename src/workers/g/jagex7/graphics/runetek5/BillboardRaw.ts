import type { Packet } from '../../bytepacking/Packet';
// 822 obf: g.fib.b
let method_7196: (this: BillboardRaw, arg0: Packet) => void;

// 822 obf: g.fib
export class BillboardRaw {
    // 822 obf: g.fib._hfy
    textureID: number;
    // 822 obf: g.fib._nlf
    field_8978: number;
    // 822 obf: g.fib._nlh
    field_8979: number;
    // 822 obf: g.fib._dbx
    blendMode: number;
    // 822 obf: g.fib._nli
    field_8980: number;
    // 822 obf: g.fib._nlk
    field_8981: boolean;
    // 822 obf: g.fib._igg
    field_8784: boolean;

    // 822 obf: g.fib.<init>
    constructor(arg0: Packet);
    // 822 obf: g.fib.<init>
    constructor(arg0?: Packet) {
        if (arg0 === undefined) {
            throw new Error('2765 ');
        }
        this.textureID = -1;
        this.field_8978 = 64;
        this.field_8979 = 64;
        this.blendMode = 2;
        this.field_8980 = 1;
        this.field_8981 = false;
        this.field_8784 = false;
        method_7196.call(this, arg0);
    }

    // 822 obf: g.fib._wr
    getMaterialID(): number {
        return this.textureID;
    }

    // 822 obf: g.fib._cyi
    method_6792(): number {
        return this.field_8978;
    }

    // 822 obf: g.fib._cyj
    method_6793(): number {
        return this.field_8979;
    }

    // 822 obf: g.fib._cyl
    getBlendMode(): number {
        return this.blendMode;
    }

    // 822 obf: g.fib._cyn
    method_6794(): number {
        return this.field_8980;
    }

    // 822 obf: g.fib._pno
    method_6795(): boolean {
        return this.field_8981;
    }

    // 822 obf: g.fib._nvj
    method_6790(): boolean {
        return this.field_8784;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 822 obf: g.fib.b
method_7196 = function initializeBillboardRaw(this: BillboardRaw, arg0: Packet): void {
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
            this.field_8978 = arg0.g2() + 1;
            this.field_8979 = arg0.g2() + 1;
        } else if (var1 === 3) {
            arg0.g1s();
        } else if (var1 === 4) {
            this.blendMode = arg0.g1();
        } else if (var1 === 5) {
            this.field_8980 = arg0.g1();
        } else if (var1 === 6) {
            this.field_8981 = true;
        } else if (var1 === 7) {
            this.field_8784 = true;
        } else {
            throw new Error('2766 ' + var1);
        }
    }
};
