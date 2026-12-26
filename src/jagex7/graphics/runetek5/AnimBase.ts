import type { Packet } from '../../bytepacking/Packet';
import { AnimTransformType } from './AnimTransformType';
// 858 obf: bootstrap.bkg.b
let method_3475: (this: AnimBase, arg0: number, arg1: Packet) => void;

// 858 obf: bootstrap.bkg
export class AnimBase {
    // 858 obf: bootstrap.bkg._pxp
    field_1433: number;
    // 858 obf: bootstrap.bkg._ckb
    transformCount: number;
    // 858 obf: bootstrap.bkg._pxr
    transformType: Uint8Array | undefined;
    // 858 obf: bootstrap.bkg._pxs
    transformLabels: Uint16Array[] | undefined;
    // 858 obf: bootstrap.bkg._mpn
    field_586: number;

    // 858 obf: bootstrap.bkg.<init>
    constructor(arg0?: number, arg1?: Packet, arg2?: AnimBase) {
        this.field_1433 = -1;
        this.transformCount = -1;
        this.transformType = undefined;
        this.transformLabels = undefined;
        this.field_586 = -1;
        if (arg0 === undefined || arg1 === undefined) {
            if (arg2 === undefined) {
                throw new Error('1564 ');
            } else {
                this.field_1433 = arg2.field_1433;
                this.transformCount = arg2.transformCount;
                this.transformType = arg2.transformType;
                this.transformLabels = arg2.transformLabels;
            }
        } else {
            method_3475.call(this, arg0, arg1);
        }
    }

    // 858 obf: bootstrap.bkg._bdb
    serialize(): AnimBase;
    serialize(this: AnimBase): AnimBase {
        return this;
    }

    // 858 obf: bootstrap.bkg._ckl
    getTransformCount(): number {
        return this.transformCount;
    }

    // 858 obf: bootstrap.bkg._pxv
    getTransformType(arg0: number): number {
        return this.transformType![arg0];
    }

    // 858 obf: bootstrap.bkg._pxw
    getTransformLabels(arg0: number): Uint16Array {
        return this.transformLabels![arg0];
    }

    // 858 obf: bootstrap.bkg._pxx
    method_1429(): number {
        return this.field_586;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 858 obf: bootstrap.bkg.b
method_3475 = function initializeAnimBase(this: AnimBase, arg0: number, arg1: Packet): void {
    this.field_1433 = arg0;
    this.transformCount = arg1.g2();
    this.transformType = new Uint8Array(this.transformCount);
    this.transformLabels = new Array<Uint16Array>(this.transformCount);
    for (let var1 = 0; var1 < this.transformCount; var1++) {
        this.transformType[var1] = arg1.g1();
        if (this.transformType[var1] === AnimTransformType.ROTATE2) {
            this.transformType[var1] = AnimTransformType.ROTATE$0;
        }
    }
    arg1.setPos(arg1.getPos() + this.transformCount);
    arg1.setPos(arg1.getPos() + this.transformCount * 2);
    for (let var2 = 0; var2 < this.transformCount; var2++) {
        this.transformLabels[var2] = new Uint16Array(arg1.gSmart1or2());
    }
    for (let var3 = 0; var3 < this.transformCount; var3++) {
        for (let var4 = 0; var4 < this.transformLabels[var3].length; var4++) {
            const var5 = arg1.gSmart1or2();
            this.transformLabels[var3][var4] = var5;
            if (var5 > this.field_586) {
                this.field_586 = var5;
            }
        }
    }
};
