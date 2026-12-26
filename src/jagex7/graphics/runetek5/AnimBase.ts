import type { Packet } from '../../bytepacking/Packet';
import { AnimTransformType } from './AnimTransformType';

// 854 obf: bootstrap.bcc.b
let method_4727: (this: AnimBase, arg0: number, arg1: Packet) => void;

// 854 obf: bootstrap.bcc
export class AnimBase {
    // 854 obf: bootstrap.bcc._pya
    field_2842: number;
    // 854 obf: bootstrap.bcc._cjf
    transformCount: number;
    // 854 obf: bootstrap.bcc._pyb
    transformType: Uint8Array | undefined;
    // 854 obf: bootstrap.bcc._pyc
    transformLabels: Uint16Array[] | undefined;
    // 854 obf: bootstrap.bcc._mpi
    field_805: number;

    // 854 obf: bootstrap.bcc.<init>
    constructor(arg0?: number, arg1?: Packet, arg2?: AnimBase) {
        this.field_2842 = -1;
        this.transformCount = -1;
        this.transformType = undefined;
        this.transformLabels = undefined;
        this.field_805 = -1;
        if (arg0 === undefined || arg1 === undefined) {
            if (arg2 === undefined) {
                throw new Error('1700 ');
            } else {
                this.field_2842 = arg2.field_2842;
                this.transformCount = arg2.transformCount;
                this.transformType = arg2.transformType;
                this.transformLabels = arg2.transformLabels;
            }
        } else {
            method_4727.call(this, arg0, arg1);
        }
    }

    // 854 obf: bootstrap.bcc._bcw
    serialize(): AnimBase;
    serialize(this: AnimBase): AnimBase {
        return this;
    }

    // 854 obf: bootstrap.bcc._cjp
    getTransformCount(): number {
        return this.transformCount;
    }

    // 854 obf: bootstrap.bcc._pyf
    method_764(arg0: number): number {
        return this.transformType![arg0];
    }

    // 854 obf: bootstrap.bcc._pyh
    method_765(arg0: number): Uint16Array {
        return this.transformLabels![arg0];
    }

    // 854 obf: bootstrap.bcc._pyi
    method_2324(): number {
        return this.field_805;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 854 obf: bootstrap.bcc.b
method_4727 = function initializeAnimBase(
    this: AnimBase,
    arg0: number,
    arg1: {
        // 854 obf: bootstrap._jeh
        method_112: () => number;

        // 854 obf: bootstrap._jef
        g1: () => number;

        // 854 obf: bootstrap._jda
        setPos: (arg0: number) => void;

        // 854 obf: bootstrap._jdc
        getPos: () => number;

        // 854 obf: bootstrap._jeu
        method_167: () => unknown;
    }
): void {
    this.field_2842 = arg0;
    this.transformCount = arg1.method_112();
    this.transformType = new Uint8Array(this.transformCount);
    this.transformLabels = new Array<Uint16Array>(this.transformCount);
    for (let var1 = 0; var1 < this.transformCount; var1++) {
        this.transformType[var1] = arg1.g1();
        if (this.transformType[var1] === AnimTransformType.field_789) {
            this.transformType[var1] = AnimTransformType.field_786;
        }
    }
    arg1.setPos(arg1.getPos() + this.transformCount);
    arg1.setPos(arg1.getPos() + this.transformCount * 2);
    for (let var2 = 0; var2 < this.transformCount; var2++) {
        this.transformLabels[var2] = new Uint16Array(arg1.method_167() as Iterable<number>);
    }
    for (let var3 = 0; var3 < this.transformCount; var3++) {
        for (let var4 = 0; var4 < this.transformLabels[var3].length; var4++) {
            const var5 = arg1.method_167();
            this.transformLabels[var3][var4] = var5 as number;
            if ((var5 as number) > this.field_805) {
                this.field_805 = var5 as number;
            }
        }
    }
};
