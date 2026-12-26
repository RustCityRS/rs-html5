import type { Packet } from '../../bytepacking/Packet';
// 831 obf: d.dnb.b
let method_6333: (this: BillboardRaw, arg0: Packet) => void;

// 831 obf: d.dnb
export class BillboardRaw {
    // 831 obf: d.dnb._hic
    textureID: number;
    // 831 obf: d.dnb._nrd
    field_7679: number;
    // 831 obf: d.dnb._nrf
    field_7680: number;
    // 831 obf: d.dnb._dbz
    blendMode: number;
    // 831 obf: d.dnb._nrh
    field_7681: number;
    // 831 obf: d.dnb._nri
    field_7682: boolean;
    // 831 obf: d.dnb._ilu
    field_7523: boolean;

    // 831 obf: d.dnb.<init>
    constructor(arg0: Packet);
    // 831 obf: d.dnb.<init>
    constructor(arg0?: Packet) {
        if (arg0 === undefined) {
            throw new Error('2041 ');
        }
        this.textureID = -1;
        this.field_7679 = 64;
        this.field_7680 = 64;
        this.blendMode = 2;
        this.field_7681 = 1;
        this.field_7682 = false;
        this.field_7523 = false;
        method_6333.call(this, arg0);
    }

    // 831 obf: d.dnb._wr
    getMaterialID(): number {
        return this.textureID;
    }

    // 831 obf: d.dnb._cyi
    method_5807(): number {
        return this.field_7679;
    }

    // 831 obf: d.dnb._cyj
    method_5808(): number {
        return this.field_7680;
    }

    // 831 obf: d.dnb._cyl
    getBlendMode(): number {
        return this.blendMode;
    }

    // 831 obf: d.dnb._cyn
    method_5809(): number {
        return this.field_7681;
    }

    // 831 obf: d.dnb._pno
    method_5892(): boolean {
        return this.field_7682;
    }

    // 831 obf: d.dnb._nvj
    method_5857(): boolean {
        return this.field_7523;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 831 obf: d.dnb.b
method_6333 = function initializeBillboardRaw(this: BillboardRaw, arg0: Packet): void {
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
            this.field_7679 = arg0.g2() + 1;
            this.field_7680 = arg0.g2() + 1;
        } else if (var1 === 3) {
            arg0.g1s();
        } else if (var1 === 4) {
            this.blendMode = arg0.g1();
        } else if (var1 === 5) {
            this.field_7681 = arg0.g1();
        } else if (var1 === 6) {
            this.field_7682 = true;
        } else if (var1 === 7) {
            this.field_7523 = true;
        } else {
            throw new Error('2042 ' + var1);
        }
    }
};
