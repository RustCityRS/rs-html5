import type { Packet } from '../../bytepacking/Packet';
import { AnimTransformType } from './AnimTransformType';

// 783 obf: bootstrap.sn.b
let method_4940: (this: AnimBase, arg0: number, arg1: Packet) => void;

// 783 obf: bootstrap.sn
export class AnimBase {
    // 783 obf: bootstrap.sn._paa
    field_3765: number;
    // 783 obf: bootstrap.sn._chw
    transformCount: number;
    // 783 obf: bootstrap.sn._pac
    transformType: Uint8Array | undefined;
    // 783 obf: bootstrap.sn._paf
    transformLabels: Uint16Array[] | undefined;
    // 783 obf: bootstrap.sn._mas
    field_1547: number;

    // 783 obf: bootstrap.sn.<init>
    constructor(arg0?: number, arg1?: Packet, arg2?: AnimBase) {
        this.field_3765 = -1;
        this.transformCount = -1;
        this.transformType = undefined;
        this.transformLabels = undefined;
        this.field_1547 = -1;
        if (arg0 === undefined || arg1 === undefined) {
            if (arg2 === undefined) {
                throw new Error('1582 ');
            } else {
                this.field_3765 = arg2.field_3765;
                this.transformCount = arg2.transformCount;
                this.transformType = arg2.transformType;
                this.transformLabels = arg2.transformLabels;
            }
        } else {
            method_4940.call(this, arg0, arg1);
        }
    }

    // 783 obf: bootstrap.sn._bcp
    serialize(): AnimBase;
    serialize(this: AnimBase): AnimBase {
        return this;
    }

    // 783 obf: bootstrap.sn._cif
    getTransformCount(): number {
        return this.transformCount;
    }

    // 783 obf: bootstrap.sn._paj
    method_1504(arg0: number): number {
        return this.transformType![arg0];
    }

    // 783 obf: bootstrap.sn._pak
    method_1505(arg0: number): Uint16Array {
        return this.transformLabels![arg0];
    }

    // 783 obf: bootstrap.sn._pal
    method_3677(): number {
        return this.field_1547;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 783 obf: bootstrap.sn.b
method_4940 = function initializeAnimBase(
    this: AnimBase,
    arg0: number,
    arg1: {
        // 783 obf: bootstrap._itd
        method_171: () => number;

        // 783 obf: bootstrap._itb
        g1: () => number;

        // 783 obf: bootstrap._isb
        setPos: (arg0: number) => void;

        // 783 obf: bootstrap._isc
        getPos: () => number;

        // 783 obf: bootstrap._itp
        method_473: () => unknown;
    }
): void {
    this.field_3765 = arg0;
    this.transformCount = arg1.method_171();
    this.transformType = new Uint8Array(this.transformCount);
    this.transformLabels = new Array<Uint16Array>(this.transformCount);
    for (let var1 = 0; var1 < this.transformCount; var1++) {
        this.transformType[var1] = arg1.g1();
        if (this.transformType[var1] === AnimTransformType.field_1531) {
            this.transformType[var1] = AnimTransformType.field_1528;
        }
    }
    arg1.setPos(arg1.getPos() + this.transformCount);
    arg1.setPos(arg1.getPos() + this.transformCount * 2);
    for (let var2 = 0; var2 < this.transformCount; var2++) {
        this.transformLabels[var2] = new Uint16Array(arg1.method_473() as Iterable<number>);
    }
    for (let var3 = 0; var3 < this.transformCount; var3++) {
        for (let var4 = 0; var4 < this.transformLabels[var3].length; var4++) {
            const var5 = arg1.method_473();
            this.transformLabels[var3][var4] = var5 as number;
            if ((var5 as number) > this.field_1547) {
                this.field_1547 = var5 as number;
            }
        }
    }
};
