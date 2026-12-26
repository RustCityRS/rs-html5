import type { Packet } from '../../bytepacking/Packet';
// 822 obf: e.dnb.b
let method_6356: (this: BillboardRaw, arg0: Packet) => void;

// 822 obf: e.dnb
export class BillboardRaw {
    // 822 obf: e.dnb._hfy
    textureID: number;
    // 822 obf: e.dnb._nlf
    field_7635: number;
    // 822 obf: e.dnb._nlh
    field_7636: number;
    // 822 obf: e.dnb._dbx
    blendMode: number;
    // 822 obf: e.dnb._nli
    field_7637: number;
    // 822 obf: e.dnb._nlk
    field_7638: boolean;
    // 822 obf: e.dnb._igg
    field_7478: boolean;

    // 822 obf: e.dnb.<init>
    constructor(arg0: Packet);
    // 822 obf: e.dnb.<init>
    constructor(arg0?: Packet) {
        if (arg0 === undefined) {
            throw new Error('2041 ');
        }
        this.textureID = -1;
        this.field_7635 = 64;
        this.field_7636 = 64;
        this.blendMode = 2;
        this.field_7637 = 1;
        this.field_7638 = false;
        this.field_7478 = false;
        method_6356.call(this, arg0);
    }

    // 822 obf: e.dnb._wr
    getMaterialID(): number {
        return this.textureID;
    }

    // 822 obf: e.dnb._cyi
    method_5832(): number {
        return this.field_7635;
    }

    // 822 obf: e.dnb._cyj
    method_5833(): number {
        return this.field_7636;
    }

    // 822 obf: e.dnb._cyl
    getBlendMode(): number {
        return this.blendMode;
    }

    // 822 obf: e.dnb._cyn
    method_5834(): number {
        return this.field_7637;
    }

    // 822 obf: e.dnb._pno
    method_5917(): boolean {
        return this.field_7638;
    }

    // 822 obf: e.dnb._nvj
    method_5882(): boolean {
        return this.field_7478;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 822 obf: e.dnb.b
method_6356 = function initializeBillboardRaw(this: BillboardRaw, arg0: Packet): void {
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
            this.field_7635 = arg0.g2() + 1;
            this.field_7636 = arg0.g2() + 1;
        } else if (var1 === 3) {
            arg0.g1s();
        } else if (var1 === 4) {
            this.blendMode = arg0.g1();
        } else if (var1 === 5) {
            this.field_7637 = arg0.g1();
        } else if (var1 === 6) {
            this.field_7638 = true;
        } else if (var1 === 7) {
            this.field_7478 = true;
        } else {
            throw new Error('2042 ' + var1);
        }
    }
};
