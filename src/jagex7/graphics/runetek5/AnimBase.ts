import type { Packet } from '../../bytepacking/Packet';
import { AnimTransformType } from './AnimTransformType';

// 831 obf: bootstrap.cd.b
let method_4775: (this: AnimBase, arg0: number, arg1: Packet) => void;

// 831 obf: bootstrap.cd
export class AnimBase {
    // 831 obf: bootstrap.cd._pws
    field_3129: number;
    // 831 obf: bootstrap.cd._cju
    transformCount: number;
    // 831 obf: bootstrap.cd._pwt
    transformType: Uint8Array | undefined;
    // 831 obf: bootstrap.cd._pwv
    transformLabels: Uint16Array[] | undefined;
    // 831 obf: bootstrap.cd._mrg
    field_1147: number;

    // 831 obf: bootstrap.cd.<init>
    constructor(arg0?: number, arg1?: Packet, arg2?: AnimBase) {
        this.field_3129 = -1;
        this.transformCount = -1;
        this.transformType = undefined;
        this.transformLabels = undefined;
        this.field_1147 = -1;
        if (arg0 === undefined || arg1 === undefined) {
            if (arg2 === undefined) {
                throw new Error('695 ');
            } else {
                this.field_3129 = arg2.field_3129;
                this.transformCount = arg2.transformCount;
                this.transformType = arg2.transformType;
                this.transformLabels = arg2.transformLabels;
            }
        } else {
            method_4775.call(this, arg0, arg1);
        }
    }

    // 831 obf: bootstrap.cd._bdo
    serialize(): AnimBase;
    serialize(this: AnimBase): AnimBase {
        return this;
    }

    // 831 obf: bootstrap.cd._ckc
    getTransformCount(): number {
        return this.transformCount;
    }

    // 831 obf: bootstrap.cd._pwx
    method_631(arg0: number): number {
        return this.transformType![arg0];
    }

    // 831 obf: bootstrap.cd._pwz
    method_632(arg0: number): Uint16Array {
        return this.transformLabels![arg0];
    }

    // 831 obf: bootstrap.cd._pxa
    method_2669(): number {
        return this.field_1147;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 831 obf: bootstrap.cd.b
method_4775 = function initializeAnimBase(
    this: AnimBase,
    arg0: number,
    arg1: {
        // 831 obf: bootstrap._jgp
        method_226: () => number;

        // 831 obf: bootstrap._jgn
        g1: () => number;

        // 831 obf: bootstrap._jfk
        setPos: (arg0: number) => void;

        // 831 obf: bootstrap._jfm
        getPos: () => number;

        // 831 obf: bootstrap._jhb
        method_232: () => unknown;
    }
): void {
    this.field_3129 = arg0;
    this.transformCount = arg1.method_226();
    this.transformType = new Uint8Array(this.transformCount);
    this.transformLabels = new Array<Uint16Array>(this.transformCount);
    for (let var1 = 0; var1 < this.transformCount; var1++) {
        this.transformType[var1] = arg1.g1();
        if (this.transformType[var1] === AnimTransformType.field_904) {
            this.transformType[var1] = AnimTransformType.field_901;
        }
    }
    arg1.setPos(arg1.getPos() + this.transformCount);
    arg1.setPos(arg1.getPos() + this.transformCount * 2);
    for (let var2 = 0; var2 < this.transformCount; var2++) {
        this.transformLabels[var2] = new Uint16Array(arg1.method_232() as Iterable<number>);
    }
    for (let var3 = 0; var3 < this.transformCount; var3++) {
        for (let var4 = 0; var4 < this.transformLabels[var3].length; var4++) {
            const var5 = arg1.method_232();
            this.transformLabels[var3][var4] = var5 as number;
            if ((var5 as number) > this.field_1147) {
                this.field_1147 = var5 as number;
            }
        }
    }
};
