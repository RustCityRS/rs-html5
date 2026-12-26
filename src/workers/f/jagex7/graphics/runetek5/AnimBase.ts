import type { Packet } from '../../bytepacking/Packet';
import { AnimTransformType } from './AnimTransformType';
// 855 obf: f.dga.b
let method_6343: (this: AnimBase, arg0: number, arg1: Packet) => void;

// 855 obf: f.dga
export class AnimBase {
    // 855 obf: f.dga._pyp
    field_7653: number;
    // 855 obf: f.dga._cin
    transformCount: number;
    // 855 obf: f.dga._pyq
    transformType: Uint8Array | undefined;
    // 855 obf: f.dga._pyr
    transformLabels: Uint16Array[] | undefined;
    // 855 obf: f.dga._mpv
    field_7654: number;

    // 855 obf: f.dga.<init>
    constructor(arg0: number, arg1: Packet, arg2: AnimBase);
    // 855 obf: f.dga.<init>
    constructor(arg0?: number, arg1?: Packet, arg2?: AnimBase) {
        this.field_7653 = -1;
        this.transformCount = -1;
        this.transformType = undefined;
        this.transformLabels = undefined;
        this.field_7654 = -1;
        if (arg0 === undefined || arg1 === undefined) {
            if (arg2 === undefined) {
                throw new Error('1783 ');
            } else {
                this.field_7653 = arg2.field_7653;
                this.transformCount = arg2.transformCount;
                this.transformType = arg2.transformType;
                this.transformLabels = arg2.transformLabels;
            }
        } else {
            method_6343.call(this, arg0, arg1);
        }
    }

    // 855 obf: f.dga._rv
    serialize(): AnimBase;
    serialize(this: AnimBase): AnimBase {
        return this;
    }

    // 855 obf: f.dga._cug
    getTransformCount(): number {
        return this.transformCount;
    }

    // 855 obf: f.dga._internal_gfo
    getTransformType(arg0: number): number {
        return this.transformType![arg0];
    }

    // 855 obf: f.dga._gfq
    getTransformLabels(arg0: number): Uint16Array {
        return this.transformLabels![arg0];
    }

    // 855 obf: f.dga._gfs
    method_5887(): number {
        return this.field_7654;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 855 obf: f.dga.b
method_6343 = function initializeAnimBase(this: AnimBase, arg0: number, arg1: Packet): void {
    this.field_7653 = arg0;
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
            if (var5 > this.field_7654) {
                this.field_7654 = var5;
            }
        }
    }
};
