import type { Packet } from '../../bytepacking/Packet';
// 858 obf: f.dnb.b
let method_5157: (this: BillboardRaw, arg0: Packet) => void;

// 858 obf: f.dnb
export class BillboardRaw {
    // 858 obf: f.dnb._ww
    textureID: number;
    // 858 obf: f.dnb._cxz
    field_5891: number;
    // 858 obf: f.dnb._cya
    field_5892: number;
    // 858 obf: f.dnb._cyc
    blendMode: number;
    // 858 obf: f.dnb._cye
    field_5893: number;
    // 858 obf: f.dnb._cyf
    field_5894: boolean;
    // 858 obf: f.dnb._cyg
    field_5730: boolean;

    // 858 obf: f.dnb.<init>
    constructor(arg0: Packet);
    // 858 obf: f.dnb.<init>
    constructor(arg0?: Packet) {
        if (arg0 === undefined) {
            throw new Error('2041 ');
        }
        this.textureID = -1;
        this.field_5891 = 64;
        this.field_5892 = 64;
        this.blendMode = 2;
        this.field_5893 = 1;
        this.field_5894 = false;
        this.field_5730 = false;
        method_5157.call(this, arg0);
    }

    // 858 obf: f.dnb._wr
    getMaterialID(): number {
        return this.textureID;
    }

    // 858 obf: f.dnb._cyi
    method_4631(): number {
        return this.field_5891;
    }

    // 858 obf: f.dnb._cyj
    method_4632(): number {
        return this.field_5892;
    }

    // 858 obf: f.dnb._cyl
    getBlendMode(): number {
        return this.blendMode;
    }

    // 858 obf: f.dnb._cyn
    method_4633(): number {
        return this.field_5893;
    }

    // 858 obf: f.dnb._pno
    method_4716(): boolean {
        return this.field_5894;
    }

    // 858 obf: f.dnb._nvj
    method_4681(): boolean {
        return this.field_5730;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 858 obf: f.dnb.b
method_5157 = function initializeBillboardRaw(this: BillboardRaw, arg0: Packet): void {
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
            this.field_5891 = arg0.g2() + 1;
            this.field_5892 = arg0.g2() + 1;
        } else if (var1 === 3) {
            arg0.g1s();
        } else if (var1 === 4) {
            this.blendMode = arg0.g1();
        } else if (var1 === 5) {
            this.field_5893 = arg0.g1();
        } else if (var1 === 6) {
            this.field_5894 = true;
        } else if (var1 === 7) {
            this.field_5730 = true;
        } else {
            throw new Error('2042 ' + var1);
        }
    }
};
