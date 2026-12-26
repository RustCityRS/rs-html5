import type { Packet } from '../../bytepacking/Packet';
import { AnimTransformType } from './AnimTransformType';
// 831 obf: d.dga.b
let method_6331: (this: AnimBase, arg0: number, arg1: Packet) => void;

// 831 obf: d.dga
export class AnimBase {
    // 831 obf: d.dga._pws
    field_7724: number;
    // 831 obf: d.dga._cju
    transformCount: number;
    // 831 obf: d.dga._pwt
    transformType: Uint8Array | undefined;
    // 831 obf: d.dga._pwv
    transformLabels: Uint16Array[] | undefined;
    // 831 obf: d.dga._mrg
    field_7725: number;

    // 831 obf: d.dga.<init>
    constructor(arg0: number, arg1: Packet, arg2: AnimBase);
    // 831 obf: d.dga.<init>
    constructor(arg0?: number, arg1?: Packet, arg2?: AnimBase) {
        this.field_7724 = -1;
        this.transformCount = -1;
        this.transformType = undefined;
        this.transformLabels = undefined;
        this.field_7725 = -1;
        if (arg0 === undefined || arg1 === undefined) {
            if (arg2 === undefined) {
                throw new Error('1783 ');
            } else {
                this.field_7724 = arg2.field_7724;
                this.transformCount = arg2.transformCount;
                this.transformType = arg2.transformType;
                this.transformLabels = arg2.transformLabels;
            }
        } else {
            method_6331.call(this, arg0, arg1);
        }
    }

    // 831 obf: d.dga._rv
    serialize(): AnimBase;
    serialize(this: AnimBase): AnimBase {
        return this;
    }

    // 831 obf: d.dga._cug
    getTransformCount(): number {
        return this.transformCount;
    }

    // 831 obf: d.dga._gfo
    getTransformType(arg0: number): number {
        return this.transformType![arg0];
    }

    // 831 obf: d.dga._gfq
    getTransformLabels(arg0: number): Uint16Array {
        return this.transformLabels![arg0];
    }

    // 831 obf: d.dga._gfs
    method_5870(): number {
        return this.field_7725;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 831 obf: d.dga.b
method_6331 = function initializeAnimBase(this: AnimBase, arg0: number, arg1: Packet): void {
    this.field_7724 = arg0;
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
            if (var5 > this.field_7725) {
                this.field_7725 = var5;
            }
        }
    }
};
