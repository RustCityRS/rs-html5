import type { Packet } from '../bytepacking/Packet';
// 854 obf: bootstrap.hz.b
let method_4311: (this: class_92, arg0: Packet) => void;

// 854 obf: bootstrap.hz
export class class_92 {
    // 854 obf: bootstrap.hz._hgg
    textureID: number;
    // 854 obf: bootstrap.hz._nqc
    field_894: number;
    // 854 obf: bootstrap.hz._nqd
    field_895: number;
    // 854 obf: bootstrap.hz._dbe
    blendMode: number;
    // 854 obf: bootstrap.hz._nqf
    field_896: number;
    // 854 obf: bootstrap.hz._nqg
    field_897: boolean;
    // 854 obf: bootstrap.hz._ijs
    field_566: boolean;

    // 854 obf: bootstrap.hz.<init>
    constructor(arg0: Packet);
    // 854 obf: bootstrap.hz.<init>
    constructor(arg0?: Packet) {
        if (arg0 === undefined) {
            throw new Error('1874 ');
        }
        this.textureID = -1;
        this.field_894 = 64;
        this.field_895 = 64;
        this.blendMode = 2;
        this.field_896 = 1;
        this.field_897 = false;
        this.field_566 = false;
        method_4311.call(this, arg0);
    }

    // 854 obf: bootstrap.hz._hfy
    method_810(): number {
        return this.textureID;
    }

    // 854 obf: bootstrap.hz._nqi
    method_876(): number {
        return this.field_894;
    }

    // 854 obf: bootstrap.hz._nqk
    method_877(): number {
        return this.field_895;
    }

    // 854 obf: bootstrap.hz._ddm
    method_378(): number {
        return this.blendMode;
    }

    // 854 obf: bootstrap.hz._nql
    method_878(): number {
        return this.field_896;
    }

    // 854 obf: bootstrap.hz._vsv
    method_879(): boolean {
        return this.field_897;
    }

    // 854 obf: bootstrap.hz._ima
    method_500(): boolean {
        return this.field_566;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 854 obf: bootstrap.hz.b
method_4311 = function initializeClass171(this: class_92, arg0: Packet): void {
    while (true) {
        const var1 = arg0.g1();
        if (var1 === 0) {
            break;
        } else if (var1 === 1) {
            this.textureID = arg0.method_112();
            if (this.textureID === 65535) {
                this.textureID = -1;
            }
        } else if (var1 === 2) {
            this.field_894 = arg0.method_112() + 1;
            this.field_895 = arg0.method_112() + 1;
        } else if (var1 === 3) {
            arg0.method_113();
        } else if (var1 === 4) {
            this.blendMode = arg0.g1();
        } else if (var1 === 5) {
            this.field_896 = arg0.g1();
        } else if (var1 === 6) {
            this.field_897 = true;
        } else if (var1 === 7) {
            this.field_566 = true;
        } else {
            throw new Error('1875 ' + var1);
        }
    }
};
