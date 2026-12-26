import type { Packet } from '../../bytepacking/Packet';
// 783 obf: e.dnb.b
let method_6117: (this: BillboardRaw, arg0: Packet) => void;

// 783 obf: e.dnb
export class BillboardRaw {
    // 783 obf: e.dnb._gzu
    textureID: number;
    // 783 obf: e.dnb._mvx
    field_7304: number;
    // 783 obf: e.dnb._mvy
    field_7305: number;
    // 783 obf: e.dnb._czt
    blendMode: number;
    // 783 obf: e.dnb._mwa
    field_7306: number;
    // 783 obf: e.dnb._mwc
    field_7307: boolean;
    // 783 obf: e.dnb._hyn
    field_7143: boolean;

    // 783 obf: e.dnb.<init>
    constructor(arg0: Packet);
    // 783 obf: e.dnb.<init>
    constructor(arg0?: Packet) {
        if (arg0 === undefined) {
            throw new Error('2041 ');
        }
        this.textureID = -1;
        this.field_7304 = 64;
        this.field_7305 = 64;
        this.blendMode = 2;
        this.field_7306 = 1;
        this.field_7307 = false;
        this.field_7143 = false;
        method_6117.call(this, arg0);
    }

    // 783 obf: e.dnb._wr
    getMaterialID(): number {
        return this.textureID;
    }

    // 783 obf: e.dnb._cyi
    method_5597(): number {
        return this.field_7304;
    }

    // 783 obf: e.dnb._cyj
    method_5598(): number {
        return this.field_7305;
    }

    // 783 obf: e.dnb._cyl
    getBlendMode(): number {
        return this.blendMode;
    }

    // 783 obf: e.dnb._cyn
    method_5599(): number {
        return this.field_7306;
    }

    // 783 obf: e.dnb._pno
    method_5682(): boolean {
        return this.field_7307;
    }

    // 783 obf: e.dnb._nvj
    method_5647(): boolean {
        return this.field_7143;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 783 obf: e.dnb.b
method_6117 = function initializeBillboardRaw(this: BillboardRaw, arg0: Packet): void {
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
            this.field_7304 = arg0.g2() + 1;
            this.field_7305 = arg0.g2() + 1;
        } else if (var1 === 3) {
            arg0.g1s();
        } else if (var1 === 4) {
            this.blendMode = arg0.g1();
        } else if (var1 === 5) {
            this.field_7306 = arg0.g1();
        } else if (var1 === 6) {
            this.field_7307 = true;
        } else if (var1 === 7) {
            this.field_7143 = true;
        } else {
            throw new Error('2042 ' + var1);
        }
    }
};
