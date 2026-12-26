import type { Packet } from '../../bytepacking/Packet';
// 855 obf: f.dnb.b
let method_6345: (this: BillboardRaw, arg0: Packet) => void;

// 855 obf: f.dnb
export class BillboardRaw {
    // 855 obf: f.dnb._hgs
    textureID: number;
    // 855 obf: f.dnb._nqc
    field_7608: number;
    // 855 obf: f.dnb._nqe
    field_7609: number;
    // 855 obf: f.dnb._dbc
    blendMode: number;
    // 855 obf: f.dnb._nqf
    field_7610: number;
    // 855 obf: f.dnb._nqg
    field_7611: boolean;
    // 855 obf: f.dnb._ikf
    field_7448: boolean;

    // 855 obf: f.dnb.<init>
    constructor(arg0: Packet);
    // 855 obf: f.dnb.<init>
    constructor(arg0?: Packet) {
        if (arg0 === undefined) {
            throw new Error('2041 ');
        }
        this.textureID = -1;
        this.field_7608 = 64;
        this.field_7609 = 64;
        this.blendMode = 2;
        this.field_7610 = 1;
        this.field_7611 = false;
        this.field_7448 = false;
        method_6345.call(this, arg0);
    }

    // 855 obf: f.dnb._wr
    getMaterialID(): number {
        return this.textureID;
    }

    // 855 obf: f.dnb._cyi
    method_5829(): number {
        return this.field_7608;
    }

    // 855 obf: f.dnb._cyj
    method_5830(): number {
        return this.field_7609;
    }

    // 855 obf: f.dnb._cyl
    getBlendMode(): number {
        return this.blendMode;
    }

    // 855 obf: f.dnb._cyn
    method_5831(): number {
        return this.field_7610;
    }

    // 855 obf: f.dnb._pno
    method_5909(): boolean {
        return this.field_7611;
    }

    // 855 obf: f.dnb._nvj
    method_5876(): boolean {
        return this.field_7448;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 855 obf: f.dnb.b
method_6345 = function initializeBillboardRaw(this: BillboardRaw, arg0: Packet): void {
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
            this.field_7608 = arg0.g2() + 1;
            this.field_7609 = arg0.g2() + 1;
        } else if (var1 === 3) {
            arg0.g1s();
        } else if (var1 === 4) {
            this.blendMode = arg0.g1();
        } else if (var1 === 5) {
            this.field_7610 = arg0.g1();
        } else if (var1 === 6) {
            this.field_7611 = true;
        } else if (var1 === 7) {
            this.field_7448 = true;
        } else {
            throw new Error('2042 ' + var1);
        }
    }
};
