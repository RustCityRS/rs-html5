import type { Packet } from '../bytepacking/Packet';
// 822 obf: bootstrap.bkc.b
let method_4279: (this: class_30, arg0: Packet) => void;

// 822 obf: bootstrap.bkc
export class class_30 {
    // 822 obf: bootstrap.bkc._hfy
    textureID: number;
    // 822 obf: bootstrap.bkc._nlf
    field_868: number;
    // 822 obf: bootstrap.bkc._nlh
    field_869: number;
    // 822 obf: bootstrap.bkc._dbx
    blendMode: number;
    // 822 obf: bootstrap.bkc._nli
    field_870: number;
    // 822 obf: bootstrap.bkc._nlk
    field_871: boolean;
    // 822 obf: bootstrap.bkc._igg
    field_760: boolean;

    // 822 obf: bootstrap.bkc.<init>
    constructor(arg0: Packet);
    // 822 obf: bootstrap.bkc.<init>
    constructor(arg0?: Packet) {
        if (arg0 === undefined) {
            throw new Error('1595 ');
        }
        this.textureID = -1;
        this.field_868 = 64;
        this.field_869 = 64;
        this.blendMode = 2;
        this.field_870 = 1;
        this.field_871 = false;
        this.field_760 = false;
        method_4279.call(this, arg0);
    }

    // 822 obf: bootstrap.bkc._hfq
    method_587(): number {
        return this.textureID;
    }

    // 822 obf: bootstrap.bkc._nll
    method_588(): number {
        return this.field_868;
    }

    // 822 obf: bootstrap.bkc._nlm
    method_589(): number {
        return this.field_869;
    }

    // 822 obf: bootstrap.bkc._dfy
    method_90(): number {
        return this.blendMode;
    }

    // 822 obf: bootstrap.bkc._nlo
    method_796(): number {
        return this.field_870;
    }

    // 822 obf: bootstrap.bkc._vfu
    method_797(): boolean {
        return this.field_871;
    }

    // 822 obf: bootstrap.bkc._iih
    method_673(): boolean {
        return this.field_760;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 822 obf: bootstrap.bkc.b
method_4279 = function initializeClass168(this: class_30, arg0: Packet): void {
    while (true) {
        const var1 = arg0.g1();
        if (var1 === 0) {
            break;
        } else if (var1 === 1) {
            this.textureID = arg0.method_116();
            if (this.textureID === 65535) {
                this.textureID = -1;
            }
        } else if (var1 === 2) {
            this.field_868 = arg0.method_116() + 1;
            this.field_869 = arg0.method_116() + 1;
        } else if (var1 === 3) {
            arg0.method_131();
        } else if (var1 === 4) {
            this.blendMode = arg0.g1();
        } else if (var1 === 5) {
            this.field_870 = arg0.g1();
        } else if (var1 === 6) {
            this.field_871 = true;
        } else if (var1 === 7) {
            this.field_760 = true;
        } else {
            throw new Error('1596 ' + var1);
        }
    }
};
