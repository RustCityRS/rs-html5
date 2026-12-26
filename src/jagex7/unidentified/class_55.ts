import type { Packet } from '../bytepacking/Packet';
// 780 obf: bootstrap.bml.b
let method_4209: (this: class_55, arg0: Packet) => void;

// 780 obf: bootstrap.bml
export class class_55 {
    // 780 obf: bootstrap.bml._hab
    textureID: number;
    // 780 obf: bootstrap.bml._mwp
    field_1037: number;
    // 780 obf: bootstrap.bml._mwq
    field_1038: number;
    // 780 obf: bootstrap.bml._czy
    blendMode: number;
    // 780 obf: bootstrap.bml._mws
    field_1039: number;
    // 780 obf: bootstrap.bml._mwu
    field_1040: boolean;
    // 780 obf: bootstrap.bml._hzj
    field_432: boolean;

    // 780 obf: bootstrap.bml.<init>
    constructor(arg0: Packet);
    // 780 obf: bootstrap.bml.<init>
    constructor(arg0?: Packet) {
        if (arg0 === undefined) {
            throw new Error('1452 ');
        }
        this.textureID = -1;
        this.field_1037 = 64;
        this.field_1038 = 64;
        this.blendMode = 2;
        this.field_1039 = 1;
        this.field_1040 = false;
        this.field_432 = false;
        method_4209.call(this, arg0);
    }

    // 780 obf: bootstrap.bml._gzw
    method_199(): number {
        return this.textureID;
    }

    // 780 obf: bootstrap.bml._mwv
    method_891(): number {
        return this.field_1037;
    }

    // 780 obf: bootstrap.bml._mww
    method_892(): number {
        return this.field_1038;
    }

    // 780 obf: bootstrap.bml._ddr
    method_113(): number {
        return this.blendMode;
    }

    // 780 obf: bootstrap.bml._mwx
    method_893(): number {
        return this.field_1039;
    }

    // 780 obf: bootstrap.bml._udf
    method_894(): boolean {
        return this.field_1040;
    }

    // 780 obf: bootstrap.bml._ibp
    method_814(): boolean {
        return this.field_432;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 780 obf: bootstrap.bml.b
method_4209 = function initializeClass192(this: class_55, arg0: Packet): void {
    while (true) {
        const var1 = arg0.g1();
        if (var1 === 0) {
            break;
        } else if (var1 === 1) {
            this.textureID = arg0.method_69();
            if (this.textureID === 65535) {
                this.textureID = -1;
            }
        } else if (var1 === 2) {
            this.field_1037 = arg0.method_69() + 1;
            this.field_1038 = arg0.method_69() + 1;
        } else if (var1 === 3) {
            arg0.method_70();
        } else if (var1 === 4) {
            this.blendMode = arg0.g1();
        } else if (var1 === 5) {
            this.field_1039 = arg0.g1();
        } else if (var1 === 6) {
            this.field_1040 = true;
        } else if (var1 === 7) {
            this.field_432 = true;
        } else {
            throw new Error('1453 ' + var1);
        }
    }
};
