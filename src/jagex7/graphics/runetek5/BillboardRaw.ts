import type { Packet } from '../../bytepacking/Packet';
// 858 obf: bootstrap.bhq.b
let method_2911: (this: BillboardRaw, arg0: Packet) => void;

// 858 obf: bootstrap.bhq
export class BillboardRaw {
    // 858 obf: bootstrap.bhq._hfr
    textureID: number;
    // 858 obf: bootstrap.bhq._npz
    field_229: number;
    // 858 obf: bootstrap.bhq._nqb
    field_230: number;
    // 858 obf: bootstrap.bhq._dbs
    blendMode: number;
    // 858 obf: bootstrap.bhq._nqc
    field_231: number;
    // 858 obf: bootstrap.bhq._nqe
    field_232: boolean;
    // 858 obf: bootstrap.bhq._ijs
    field_85: boolean;

    // 858 obf: bootstrap.bhq.<init>
    constructor(arg0: Packet);
    // 858 obf: bootstrap.bhq.<init>
    constructor(arg0?: Packet) {
        if (arg0 === undefined) {
            throw new Error('1740 ');
        }
        this.textureID = -1;
        this.field_229 = 64;
        this.field_230 = 64;
        this.blendMode = 2;
        this.field_231 = 1;
        this.field_232 = false;
        this.field_85 = false;
        method_2911.call(this, arg0);
    }

    // 858 obf: bootstrap.bhq._hfk
    getMaterialID(): number {
        return this.textureID;
    }

    // 858 obf: bootstrap.bhq._nqg
    method_88(): number {
        return this.field_229;
    }

    // 858 obf: bootstrap.bhq._nqh
    method_89(): number {
        return this.field_230;
    }

    // 858 obf: bootstrap.bhq._ddt
    getBlendMode(): number {
        return this.blendMode;
    }

    // 858 obf: bootstrap.bhq._nqi
    method_90(): number {
        return this.field_231;
    }

    // 858 obf: bootstrap.bhq._vrk
    method_92(): boolean {
        return this.field_232;
    }

    // 858 obf: bootstrap.bhq._ilq
    method_73(): boolean {
        return this.field_85;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 858 obf: bootstrap.bhq.b
method_2911 = function initializeBillboardRaw(this: BillboardRaw, arg0: Packet): void {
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
            this.field_229 = arg0.g2() + 1;
            this.field_230 = arg0.g2() + 1;
        } else if (var1 === 3) {
            arg0.g1s();
        } else if (var1 === 4) {
            this.blendMode = arg0.g1();
        } else if (var1 === 5) {
            this.field_231 = arg0.g1();
        } else if (var1 === 6) {
            this.field_232 = true;
        } else if (var1 === 7) {
            this.field_85 = true;
        } else {
            throw new Error('1741 ' + var1);
        }
    }
};
