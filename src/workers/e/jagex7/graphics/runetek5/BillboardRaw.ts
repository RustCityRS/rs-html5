import type { Packet } from '../../bytepacking/Packet';
// 789 obf: e.dnb.b
let method_6201: (this: BillboardRaw, arg0: Packet) => void;

// 789 obf: e.dnb
export class BillboardRaw {
    // 789 obf: e.dnb._hcg
    textureID: number;
    // 789 obf: e.dnb._ndr
    field_7412: number;
    // 789 obf: e.dnb._nds
    field_7413: number;
    // 789 obf: e.dnb._dbf
    blendMode: number;
    // 789 obf: e.dnb._ndu
    field_7414: number;
    // 789 obf: e.dnb._ndv
    field_7415: boolean;
    // 789 obf: e.dnb._ibf
    field_7258: boolean;

    // 789 obf: e.dnb.<init>
    constructor(arg0: Packet);
    // 789 obf: e.dnb.<init>
    constructor(arg0?: Packet) {
        if (arg0 === undefined) {
            throw new Error('2041 ');
        }
        this.textureID = -1;
        this.field_7412 = 64;
        this.field_7413 = 64;
        this.blendMode = 2;
        this.field_7414 = 1;
        this.field_7415 = false;
        this.field_7258 = false;
        method_6201.call(this, arg0);
    }

    // 789 obf: e.dnb._wr
    getMaterialID(): number {
        return this.textureID;
    }

    // 789 obf: e.dnb._cyi
    method_5681(): number {
        return this.field_7412;
    }

    // 789 obf: e.dnb._cyj
    method_5682(): number {
        return this.field_7413;
    }

    // 789 obf: e.dnb._cyl
    getBlendMode(): number {
        return this.blendMode;
    }

    // 789 obf: e.dnb._cyn
    method_5683(): number {
        return this.field_7414;
    }

    // 789 obf: e.dnb._pno
    method_5766(): boolean {
        return this.field_7415;
    }

    // 789 obf: e.dnb._nvj
    method_5731(): boolean {
        return this.field_7258;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 789 obf: e.dnb.b
method_6201 = function initializeBillboardRaw(this: BillboardRaw, arg0: Packet): void {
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
            this.field_7412 = arg0.g2() + 1;
            this.field_7413 = arg0.g2() + 1;
        } else if (var1 === 3) {
            arg0.g1s();
        } else if (var1 === 4) {
            this.blendMode = arg0.g1();
        } else if (var1 === 5) {
            this.field_7414 = arg0.g1();
        } else if (var1 === 6) {
            this.field_7415 = true;
        } else if (var1 === 7) {
            this.field_7258 = true;
        } else {
            throw new Error('2042 ' + var1);
        }
    }
};
