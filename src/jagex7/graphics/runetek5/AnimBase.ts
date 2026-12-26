import type { Packet } from '../../bytepacking/Packet';
import { AnimTransformType } from './AnimTransformType';

// 780 obf: bootstrap.no.b
let method_4427: (this: AnimBase, arg0: number, arg1: Packet) => void;

// 780 obf: bootstrap.no
export class AnimBase {
    // 780 obf: bootstrap.no._pam
    field_2279: number;
    // 780 obf: bootstrap.no._cij
    transformCount: number;
    // 780 obf: bootstrap.no._pao
    transformType: Uint8Array | undefined;
    // 780 obf: bootstrap.no._pap
    transformLabels: Uint16Array[] | undefined;
    // 780 obf: bootstrap.no._mbl
    field_1240: number;

    // 780 obf: bootstrap.no.<init>
    constructor(arg0?: number, arg1?: Packet, arg2?: AnimBase) {
        this.field_2279 = -1;
        this.transformCount = -1;
        this.transformType = undefined;
        this.transformLabels = undefined;
        this.field_1240 = -1;
        if (arg0 === undefined || arg1 === undefined) {
            if (arg2 === undefined) {
                throw new Error('1298 ');
            } else {
                this.field_2279 = arg2.field_2279;
                this.transformCount = arg2.transformCount;
                this.transformType = arg2.transformType;
                this.transformLabels = arg2.transformLabels;
            }
        } else {
            method_4427.call(this, arg0, arg1);
        }
    }

    // 780 obf: bootstrap.no._bcy
    serialize(): AnimBase;
    serialize(this: AnimBase): AnimBase {
        return this;
    }

    // 780 obf: bootstrap.no._ciq
    getTransformCount(): number {
        return this.transformCount;
    }

    // 780 obf: bootstrap.no._par
    method_1235(arg0: number): number {
        return this.transformType![arg0];
    }

    // 780 obf: bootstrap.no._pas
    method_1236(arg0: number): Uint16Array {
        return this.transformLabels![arg0];
    }

    // 780 obf: bootstrap.no._pat
    method_1789(): number {
        return this.field_1240;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 780 obf: bootstrap.no.b
method_4427 = function initializeAnimBase(
    this: AnimBase,
    arg0: number,
    arg1: {
        // 780 obf: bootstrap._ito
        method_69: () => number;

        // 780 obf: bootstrap._itl
        g1: () => number;

        // 780 obf: bootstrap._isi
        setPos: (arg0: number) => void;

        // 780 obf: bootstrap._isj
        getPos: () => number;

        // 780 obf: bootstrap._ity
        method_306: () => unknown;
    }
): void {
    this.field_2279 = arg0;
    this.transformCount = arg1.method_69();
    this.transformType = new Uint8Array(this.transformCount);
    this.transformLabels = new Array<Uint16Array>(this.transformCount);
    for (let var1 = 0; var1 < this.transformCount; var1++) {
        this.transformType[var1] = arg1.g1();
        if (this.transformType[var1] === AnimTransformType.field_1224) {
            this.transformType[var1] = AnimTransformType.field_1221;
        }
    }
    arg1.setPos(arg1.getPos() + this.transformCount);
    arg1.setPos(arg1.getPos() + this.transformCount * 2);
    for (let var2 = 0; var2 < this.transformCount; var2++) {
        this.transformLabels[var2] = new Uint16Array(arg1.method_306() as Iterable<number>);
    }
    for (let var3 = 0; var3 < this.transformCount; var3++) {
        for (let var4 = 0; var4 < this.transformLabels[var3].length; var4++) {
            const var5 = arg1.method_306();
            this.transformLabels[var3][var4] = var5 as number;
            if ((var5 as number) > this.field_1240) {
                this.field_1240 = var5 as number;
            }
        }
    }
};
