import type { Packet } from '../../bytepacking/Packet';
// 858 obf: g.fib.b
let method_5997: (this: BillboardRaw, arg0: Packet) => void;

// 858 obf: g.fib
export class BillboardRaw {
    // 858 obf: g.fib._ww
    textureID: number;
    // 858 obf: g.fib._cxz
    field_7235: number;
    // 858 obf: g.fib._cya
    field_7236: number;
    // 858 obf: g.fib._cyc
    blendMode: number;
    // 858 obf: g.fib._cye
    field_7237: number;
    // 858 obf: g.fib._cyf
    field_7238: boolean;
    // 858 obf: g.fib._cyg
    field_7041: boolean;

    // 858 obf: g.fib.<init>
    constructor(arg0: Packet);
    // 858 obf: g.fib.<init>
    constructor(arg0?: Packet) {
        if (arg0 === undefined) {
            throw new Error('2765 ');
        }
        this.textureID = -1;
        this.field_7235 = 64;
        this.field_7236 = 64;
        this.blendMode = 2;
        this.field_7237 = 1;
        this.field_7238 = false;
        this.field_7041 = false;
        method_5997.call(this, arg0);
    }

    // 858 obf: g.fib._wr
    getMaterialID(): number {
        return this.textureID;
    }

    // 858 obf: g.fib._cyi
    method_5593(): number {
        return this.field_7235;
    }

    // 858 obf: g.fib._cyj
    method_5594(): number {
        return this.field_7236;
    }

    // 858 obf: g.fib._cyl
    getBlendMode(): number {
        return this.blendMode;
    }

    // 858 obf: g.fib._cyn
    method_5595(): number {
        return this.field_7237;
    }

    // 858 obf: g.fib._pno
    method_5596(): boolean {
        return this.field_7238;
    }

    // 858 obf: g.fib._nvj
    method_5591(): boolean {
        return this.field_7041;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 858 obf: g.fib.b
method_5997 = function initializeBillboardRaw(this: BillboardRaw, arg0: Packet): void {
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
            this.field_7235 = arg0.g2() + 1;
            this.field_7236 = arg0.g2() + 1;
        } else if (var1 === 3) {
            arg0.g1s();
        } else if (var1 === 4) {
            this.blendMode = arg0.g1();
        } else if (var1 === 5) {
            this.field_7237 = arg0.g1();
        } else if (var1 === 6) {
            this.field_7238 = true;
        } else if (var1 === 7) {
            this.field_7041 = true;
        } else {
            throw new Error('2766 ' + var1);
        }
    }
};
