import type { Packet } from '../../bytepacking/Packet';
// 780 obf: e.dnb.b
let method_6090: (this: BillboardRaw, arg0: Packet) => void;

// 780 obf: e.dnb
export class BillboardRaw {
    // 780 obf: e.dnb._hab
    textureID: number;
    // 780 obf: e.dnb._mwp
    field_7273: number;
    // 780 obf: e.dnb._mwq
    field_7274: number;
    // 780 obf: e.dnb._czy
    blendMode: number;
    // 780 obf: e.dnb._mws
    field_7275: number;
    // 780 obf: e.dnb._mwu
    field_7276: boolean;
    // 780 obf: e.dnb._hzj
    field_7114: boolean;

    // 780 obf: e.dnb.<init>
    constructor(arg0: Packet);
    // 780 obf: e.dnb.<init>
    constructor(arg0?: Packet) {
        if (arg0 === undefined) {
            throw new Error('2041 ');
        }
        this.textureID = -1;
        this.field_7273 = 64;
        this.field_7274 = 64;
        this.blendMode = 2;
        this.field_7275 = 1;
        this.field_7276 = false;
        this.field_7114 = false;
        method_6090.call(this, arg0);
    }

    // 780 obf: e.dnb._wr
    getMaterialID(): number {
        return this.textureID;
    }

    // 780 obf: e.dnb._cyi
    method_5569(): number {
        return this.field_7273;
    }

    // 780 obf: e.dnb._cyj
    method_5570(): number {
        return this.field_7274;
    }

    // 780 obf: e.dnb._cyl
    getBlendMode(): number {
        return this.blendMode;
    }

    // 780 obf: e.dnb._cyn
    method_5571(): number {
        return this.field_7275;
    }

    // 780 obf: e.dnb._pno
    method_5654(): boolean {
        return this.field_7276;
    }

    // 780 obf: e.dnb._nvj
    method_5619(): boolean {
        return this.field_7114;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 780 obf: e.dnb.b
method_6090 = function initializeBillboardRaw(this: BillboardRaw, arg0: Packet): void {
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
            this.field_7273 = arg0.g2() + 1;
            this.field_7274 = arg0.g2() + 1;
        } else if (var1 === 3) {
            arg0.g1s();
        } else if (var1 === 4) {
            this.blendMode = arg0.g1();
        } else if (var1 === 5) {
            this.field_7275 = arg0.g1();
        } else if (var1 === 6) {
            this.field_7276 = true;
        } else if (var1 === 7) {
            this.field_7114 = true;
        } else {
            throw new Error('2042 ' + var1);
        }
    }
};
