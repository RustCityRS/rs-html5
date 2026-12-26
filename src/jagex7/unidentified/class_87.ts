import type { Packet } from '../bytepacking/Packet';
// 831 obf: bootstrap.gj.b
let method_4360: (this: class_87, arg0: Packet) => void;

// 831 obf: bootstrap.gj
export class class_87 {
    // 831 obf: bootstrap.gj._hic
    textureID: number;
    // 831 obf: bootstrap.gj._nrd
    field_1162: number;
    // 831 obf: bootstrap.gj._nrf
    field_1163: number;
    // 831 obf: bootstrap.gj._dbz
    blendMode: number;
    // 831 obf: bootstrap.gj._nrh
    field_1164: number;
    // 831 obf: bootstrap.gj._nri
    field_1165: boolean;
    // 831 obf: bootstrap.gj._ilu
    field_1166: boolean;

    // 831 obf: bootstrap.gj.<init>
    constructor(arg0: Packet);
    // 831 obf: bootstrap.gj.<init>
    constructor(arg0?: Packet) {
        if (arg0 === undefined) {
            throw new Error('857 ');
        }
        this.textureID = -1;
        this.field_1162 = 64;
        this.field_1163 = 64;
        this.blendMode = 2;
        this.field_1164 = 1;
        this.field_1165 = false;
        this.field_1166 = false;
        method_4360.call(this, arg0);
    }

    // 831 obf: bootstrap.gj._hhw
    method_659(): number {
        return this.textureID;
    }

    // 831 obf: bootstrap.gj._nrj
    method_660(): number {
        return this.field_1162;
    }

    // 831 obf: bootstrap.gj._nrk
    method_661(): number {
        return this.field_1163;
    }

    // 831 obf: bootstrap.gj._dfz
    method_662(): number {
        return this.blendMode;
    }

    // 831 obf: bootstrap.gj._nrl
    method_663(): number {
        return this.field_1164;
    }

    // 831 obf: bootstrap.gj._vpz
    method_665(): boolean {
        return this.field_1165;
    }

    // 831 obf: bootstrap.gj._inz
    method_666(): boolean {
        return this.field_1166;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 831 obf: bootstrap.gj.b
method_4360 = function initializeClass163(this: class_87, arg0: Packet): void {
    while (true) {
        const var1 = arg0.g1();
        if (var1 === 0) {
            break;
        } else if (var1 === 1) {
            this.textureID = arg0.method_226();
            if (this.textureID === 65535) {
                this.textureID = -1;
            }
        } else if (var1 === 2) {
            this.field_1162 = arg0.method_226() + 1;
            this.field_1163 = arg0.method_226() + 1;
        } else if (var1 === 3) {
            arg0.method_225();
        } else if (var1 === 4) {
            this.blendMode = arg0.g1();
        } else if (var1 === 5) {
            this.field_1164 = arg0.g1();
        } else if (var1 === 6) {
            this.field_1165 = true;
        } else if (var1 === 7) {
            this.field_1166 = true;
        } else {
            throw new Error('858 ' + var1);
        }
    }
};
