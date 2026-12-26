import type { Packet } from '../../bytepacking/Packet';
import { AnimTransformType } from './AnimTransformType';

// 855 obf: bootstrap.bsa.b
let method_4937: (this: AnimBase, arg0: number, arg1: Packet) => void;

// 855 obf: bootstrap.bsa
export class AnimBase {
    // 855 obf: bootstrap.bsa._pyp
    field_3670: number;
    // 855 obf: bootstrap.bsa._cin
    transformCount: number;
    // 855 obf: bootstrap.bsa._pyq
    transformType: Uint8Array | undefined;
    // 855 obf: bootstrap.bsa._pyr
    transformLabels: Uint16Array[] | undefined;
    // 855 obf: bootstrap.bsa._mpv
    field_1078: number;

    // 855 obf: bootstrap.bsa.<init>
    constructor(arg0?: number, arg1?: Packet, arg2?: AnimBase) {
        this.field_3670 = -1;
        this.transformCount = -1;
        this.transformType = undefined;
        this.transformLabels = undefined;
        this.field_1078 = -1;
        if (arg0 === undefined || arg1 === undefined) {
            if (arg2 === undefined) {
                throw new Error('1491 ');
            } else {
                this.field_3670 = arg2.field_3670;
                this.transformCount = arg2.transformCount;
                this.transformType = arg2.transformType;
                this.transformLabels = arg2.transformLabels;
            }
        } else {
            method_4937.call(this, arg0, arg1);
        }
    }

    // 855 obf: bootstrap.bsa._bcq
    serialize(): AnimBase;
    serialize(this: AnimBase): AnimBase {
        return this;
    }

    // 855 obf: bootstrap.bsa._ciz
    getTransformCount(): number {
        return this.transformCount;
    }

    // 855 obf: bootstrap.bsa._pyu
    method_1034(arg0: number): number {
        return this.transformType![arg0];
    }

    // 855 obf: bootstrap.bsa._pyv
    method_1035(arg0: number): Uint16Array {
        return this.transformLabels![arg0];
    }

    // 855 obf: bootstrap.bsa._pyw
    method_3651(): number {
        return this.field_1078;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 855 obf: bootstrap.bsa.b
method_4937 = function initializeAnimBase(
    this: AnimBase,
    arg0: number,
    arg1: {
        // 855 obf: bootstrap._jei
        method_142: () => number;

        // 855 obf: bootstrap._jeg
        g1: () => number;

        // 855 obf: bootstrap._jde
        setPos: (arg0: number) => void;

        // 855 obf: bootstrap._jdf
        getPos: () => number;

        // 855 obf: bootstrap._jes
        method_652: () => unknown;
    }
): void {
    this.field_3670 = arg0;
    this.transformCount = arg1.method_142();
    this.transformType = new Uint8Array(this.transformCount);
    this.transformLabels = new Array<Uint16Array>(this.transformCount);
    for (let var1 = 0; var1 < this.transformCount; var1++) {
        this.transformType[var1] = arg1.g1();
        if (this.transformType[var1] === AnimTransformType.field_1062) {
            this.transformType[var1] = AnimTransformType.field_1059;
        }
    }
    arg1.setPos(arg1.getPos() + this.transformCount);
    arg1.setPos(arg1.getPos() + this.transformCount * 2);
    for (let var2 = 0; var2 < this.transformCount; var2++) {
        this.transformLabels[var2] = new Uint16Array(arg1.method_652() as Iterable<number>);
    }
    for (let var3 = 0; var3 < this.transformCount; var3++) {
        for (let var4 = 0; var4 < this.transformLabels[var3].length; var4++) {
            const var5 = arg1.method_652();
            this.transformLabels[var3][var4] = var5 as number;
            if ((var5 as number) > this.field_1078) {
                this.field_1078 = var5 as number;
            }
        }
    }
};
