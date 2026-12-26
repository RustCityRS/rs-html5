import type { Packet } from '../../bytepacking/Packet';
// 854 obf: f.dnb.b
let method_6340: (this: BillboardRaw, arg0: Packet) => void;

// 854 obf: f.dnb
export class BillboardRaw {
    // 854 obf: f.dnb._hgg
    textureID: number;
    // 854 obf: f.dnb._nqc
    field_7616: number;
    // 854 obf: f.dnb._nqd
    field_7617: number;
    // 854 obf: f.dnb._dbe
    blendMode: number;
    // 854 obf: f.dnb._nqf
    field_7618: number;
    // 854 obf: f.dnb._nqg
    field_7619: boolean;
    // 854 obf: f.dnb._ijs
    field_7457: boolean;

    // 854 obf: f.dnb.<init>
    constructor(arg0: Packet);
    // 854 obf: f.dnb.<init>
    constructor(arg0?: Packet) {
        if (arg0 === undefined) {
            throw new Error('2041 ');
        }
        this.textureID = -1;
        this.field_7616 = 64;
        this.field_7617 = 64;
        this.blendMode = 2;
        this.field_7618 = 1;
        this.field_7619 = false;
        this.field_7457 = false;
        method_6340.call(this, arg0);
    }

    // 854 obf: f.dnb._wr
    getMaterialID(): number {
        return this.textureID;
    }

    // 854 obf: f.dnb._cyi
    method_5822(): number {
        return this.field_7616;
    }

    // 854 obf: f.dnb._cyj
    method_5823(): number {
        return this.field_7617;
    }

    // 854 obf: f.dnb._cyl
    getBlendMode(): number {
        return this.blendMode;
    }

    // 854 obf: f.dnb._cyn
    method_5824(): number {
        return this.field_7618;
    }

    // 854 obf: f.dnb._pno
    method_5903(): boolean {
        return this.field_7619;
    }

    // 854 obf: f.dnb._nvj
    method_5868(): boolean {
        return this.field_7457;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 854 obf: f.dnb.b
method_6340 = function initializeBillboardRaw(this: BillboardRaw, arg0: Packet): void {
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
            this.field_7616 = arg0.g2() + 1;
            this.field_7617 = arg0.g2() + 1;
        } else if (var1 === 3) {
            arg0.g1s();
        } else if (var1 === 4) {
            this.blendMode = arg0.g1();
        } else if (var1 === 5) {
            this.field_7618 = arg0.g1();
        } else if (var1 === 6) {
            this.field_7619 = true;
        } else if (var1 === 7) {
            this.field_7457 = true;
        } else {
            throw new Error('2042 ' + var1);
        }
    }
};
