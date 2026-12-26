import type { Packet } from '../bytepacking/Packet';
// 789 obf: bootstrap.bni.b
let method_4235: (this: class_62, arg0: Packet) => void;

// 789 obf: bootstrap.bni
export class class_62 {
    // 789 obf: bootstrap.bni._hcg
    textureID: number;
    // 789 obf: bootstrap.bni._ndr
    field_783: number;
    // 789 obf: bootstrap.bni._nds
    field_784: number;
    // 789 obf: bootstrap.bni._dbf
    blendMode: number;
    // 789 obf: bootstrap.bni._ndu
    field_785: number;
    // 789 obf: bootstrap.bni._ndv
    field_786: boolean;
    // 789 obf: bootstrap.bni._ibf
    field_787: boolean;

    // 789 obf: bootstrap.bni.<init>
    constructor(arg0: Packet);
    // 789 obf: bootstrap.bni.<init>
    constructor(arg0?: Packet) {
        if (arg0 === undefined) {
            throw new Error('1278 ');
        }
        this.textureID = -1;
        this.field_783 = 64;
        this.field_784 = 64;
        this.blendMode = 2;
        this.field_785 = 1;
        this.field_786 = false;
        this.field_787 = false;
        method_4235.call(this, arg0);
    }

    // 789 obf: bootstrap.bni._hbz
    method_735(): number {
        return this.textureID;
    }

    // 789 obf: bootstrap.bni._ndx
    method_736(): number {
        return this.field_783;
    }

    // 789 obf: bootstrap.bni._ndy
    method_737(): number {
        return this.field_784;
    }

    // 789 obf: bootstrap.bni._dfa
    method_91(): number {
        return this.blendMode;
    }

    // 789 obf: bootstrap.bni._ndz
    method_738(): number {
        return this.field_785;
    }

    // 789 obf: bootstrap.bni._uqh
    method_739(): boolean {
        return this.field_786;
    }

    // 789 obf: bootstrap.bni._idb
    method_740(): boolean {
        return this.field_787;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 789 obf: bootstrap.bni.b
method_4235 = function initializeClass159(this: class_62, arg0: Packet): void {
    while (true) {
        const var1 = arg0.g1();
        if (var1 === 0) {
            break;
        } else if (var1 === 1) {
            this.textureID = arg0.method_46();
            if (this.textureID === 65535) {
                this.textureID = -1;
            }
        } else if (var1 === 2) {
            this.field_783 = arg0.method_46() + 1;
            this.field_784 = arg0.method_46() + 1;
        } else if (var1 === 3) {
            arg0.method_48();
        } else if (var1 === 4) {
            this.blendMode = arg0.g1();
        } else if (var1 === 5) {
            this.field_785 = arg0.g1();
        } else if (var1 === 6) {
            this.field_786 = true;
        } else if (var1 === 7) {
            this.field_787 = true;
        } else {
            throw new Error('1279 ' + var1);
        }
    }
};
