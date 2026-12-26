import type { Packet } from '../bytepacking/Packet';
// 855 obf: bootstrap.bkq.b
let method_4257: (this: class_26, arg0: Packet) => void;

// 855 obf: bootstrap.bkq
export class class_26 {
    // 855 obf: bootstrap.bkq._hgs
    textureID: number;
    // 855 obf: bootstrap.bkq._nqc
    field_616: number;
    // 855 obf: bootstrap.bkq._nqe
    field_617: number;
    // 855 obf: bootstrap.bkq._dbc
    blendMode: number;
    // 855 obf: bootstrap.bkq._nqf
    field_618: number;
    // 855 obf: bootstrap.bkq._nqg
    field_619: boolean;
    // 855 obf: bootstrap.bkq._ikf
    field_620: boolean;

    // 855 obf: bootstrap.bkq.<init>
    constructor(arg0: Packet);
    // 855 obf: bootstrap.bkq.<init>
    constructor(arg0?: Packet) {
        if (arg0 === undefined) {
            throw new Error('1665 ');
        }
        this.textureID = -1;
        this.field_616 = 64;
        this.field_617 = 64;
        this.blendMode = 2;
        this.field_618 = 1;
        this.field_619 = false;
        this.field_620 = false;
        method_4257.call(this, arg0);
    }

    // 855 obf: bootstrap.bkq._hgk
    method_359(): number {
        return this.textureID;
    }

    // 855 obf: bootstrap.bkq._nqh
    method_360(): number {
        return this.field_616;
    }

    // 855 obf: bootstrap.bkq._nqj
    method_361(): number {
        return this.field_617;
    }

    // 855 obf: bootstrap.bkq._ddi
    method_51(): number {
        return this.blendMode;
    }

    // 855 obf: bootstrap.bkq._nql
    method_362(): number {
        return this.field_618;
    }

    // 855 obf: bootstrap.bkq._vsg
    method_492(): boolean {
        return this.field_619;
    }

    // 855 obf: bootstrap.bkq._imb
    method_493(): boolean {
        return this.field_620;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 855 obf: bootstrap.bkq.b
method_4257 = function initializeClass140(this: class_26, arg0: Packet): void {
    while (true) {
        const var1 = arg0.g1();
        if (var1 === 0) {
            break;
        } else if (var1 === 1) {
            this.textureID = arg0.method_142();
            if (this.textureID === 65535) {
                this.textureID = -1;
            }
        } else if (var1 === 2) {
            this.field_616 = arg0.method_142() + 1;
            this.field_617 = arg0.method_142() + 1;
        } else if (var1 === 3) {
            arg0.method_145();
        } else if (var1 === 4) {
            this.blendMode = arg0.g1();
        } else if (var1 === 5) {
            this.field_618 = arg0.g1();
        } else if (var1 === 6) {
            this.field_619 = true;
        } else if (var1 === 7) {
            this.field_620 = true;
        } else {
            throw new Error('1666 ' + var1);
        }
    }
};
