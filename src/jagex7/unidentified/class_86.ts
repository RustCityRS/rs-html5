import type { Packet } from '../bytepacking/Packet';
// 783 obf: bootstrap.byg.b
let method_3904: (this: class_86, arg0: Packet) => void;

// 783 obf: bootstrap.byg
export class class_86 {
    // 783 obf: bootstrap.byg._gzu
    textureID: number;
    // 783 obf: bootstrap.byg._mvx
    field_388: number;
    // 783 obf: bootstrap.byg._mvy
    field_389: number;
    // 783 obf: bootstrap.byg._czt
    blendMode: number;
    // 783 obf: bootstrap.byg._mwa
    field_390: number;
    // 783 obf: bootstrap.byg._mwc
    field_391: boolean;
    // 783 obf: bootstrap.byg._hyn
    field_392: boolean;

    // 783 obf: bootstrap.byg.<init>
    constructor(arg0: Packet);
    // 783 obf: bootstrap.byg.<init>
    constructor(arg0?: Packet) {
        if (arg0 === undefined) {
            throw new Error('1737 ');
        }
        this.textureID = -1;
        this.field_388 = 64;
        this.field_389 = 64;
        this.blendMode = 2;
        this.field_390 = 1;
        this.field_391 = false;
        this.field_392 = false;
        method_3904.call(this, arg0);
    }

    // 783 obf: bootstrap.byg._gzm
    method_300(): number {
        return this.textureID;
    }

    // 783 obf: bootstrap.byg._mwd
    method_301(): number {
        return this.field_388;
    }

    // 783 obf: bootstrap.byg._mwe
    method_302(): number {
        return this.field_389;
    }

    // 783 obf: bootstrap.byg._ddo
    method_303(): number {
        return this.blendMode;
    }

    // 783 obf: bootstrap.byg._mwg
    method_304(): number {
        return this.field_390;
    }

    // 783 obf: bootstrap.byg._uel
    method_305(): boolean {
        return this.field_391;
    }

    // 783 obf: bootstrap.byg._iar
    method_306(): boolean {
        return this.field_392;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 783 obf: bootstrap.byg.b
method_3904 = function initializeClass31(this: class_86, arg0: Packet): void {
    while (true) {
        const var1 = arg0.g1();
        if (var1 === 0) {
            break;
        } else if (var1 === 1) {
            this.textureID = arg0.method_171();
            if (this.textureID === 65535) {
                this.textureID = -1;
            }
        } else if (var1 === 2) {
            this.field_388 = arg0.method_171() + 1;
            this.field_389 = arg0.method_171() + 1;
        } else if (var1 === 3) {
            arg0.method_189();
        } else if (var1 === 4) {
            this.blendMode = arg0.g1();
        } else if (var1 === 5) {
            this.field_390 = arg0.g1();
        } else if (var1 === 6) {
            this.field_391 = true;
        } else if (var1 === 7) {
            this.field_392 = true;
        } else {
            throw new Error('1738 ' + var1);
        }
    }
};
