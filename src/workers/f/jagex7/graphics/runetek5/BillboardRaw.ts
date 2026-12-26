import type { Packet } from '../../bytepacking/Packet';
// 789 obf: f.fib.b
let method_7041: (this: BillboardRaw, arg0: Packet) => void;

// 789 obf: f.fib
export class BillboardRaw {
    // 789 obf: f.fib._hcg
    textureID: number;
    // 789 obf: f.fib._ndr
    field_8749: number;
    // 789 obf: f.fib._nds
    field_8750: number;
    // 789 obf: f.fib._dbf
    blendMode: number;
    // 789 obf: f.fib._ndu
    field_8751: number;
    // 789 obf: f.fib._ndv
    field_8752: boolean;
    // 789 obf: f.fib._ibf
    field_8557: boolean;

    // 789 obf: f.fib.<init>
    constructor(arg0: Packet);
    // 789 obf: f.fib.<init>
    constructor(arg0?: Packet) {
        if (arg0 === undefined) {
            throw new Error('2765 ');
        }
        this.textureID = -1;
        this.field_8749 = 64;
        this.field_8750 = 64;
        this.blendMode = 2;
        this.field_8751 = 1;
        this.field_8752 = false;
        this.field_8557 = false;
        method_7041.call(this, arg0);
    }

    // 789 obf: f.fib._wr
    getMaterialID(): number {
        return this.textureID;
    }

    // 789 obf: f.fib._cyi
    method_6637(): number {
        return this.field_8749;
    }

    // 789 obf: f.fib._cyj
    method_6638(): number {
        return this.field_8750;
    }

    // 789 obf: f.fib._cyl
    getBlendMode(): number {
        return this.blendMode;
    }

    // 789 obf: f.fib._cyn
    method_6639(): number {
        return this.field_8751;
    }

    // 789 obf: f.fib._pno
    method_6640(): boolean {
        return this.field_8752;
    }

    // 789 obf: f.fib._nvj
    method_6635(): boolean {
        return this.field_8557;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 789 obf: f.fib.b
method_7041 = function initializeBillboardRaw(this: BillboardRaw, arg0: Packet): void {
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
            this.field_8749 = arg0.g2() + 1;
            this.field_8750 = arg0.g2() + 1;
        } else if (var1 === 3) {
            arg0.g1s();
        } else if (var1 === 4) {
            this.blendMode = arg0.g1();
        } else if (var1 === 5) {
            this.field_8751 = arg0.g1();
        } else if (var1 === 6) {
            this.field_8752 = true;
        } else if (var1 === 7) {
            this.field_8557 = true;
        } else {
            throw new Error('2766 ' + var1);
        }
    }
};
