import type { Packet } from '../../bytepacking/Packet';
import { AnimTransformType } from './AnimTransformType';

// 822 obf: bootstrap.bis.b
let method_4737: (this: AnimBase, arg0: number, arg1: Packet) => void;

// 822 obf: bootstrap.bis
export class AnimBase {
    // 822 obf: bootstrap.bis._ppn
    field_2838: number;
    // 822 obf: bootstrap.bis._ciu
    transformCount: number;
    // 822 obf: bootstrap.bis._ppo
    transformType: Uint8Array | undefined;
    // 822 obf: bootstrap.bis._ppp
    transformLabels: Uint16Array[] | undefined;
    // 822 obf: bootstrap.bis._mky
    field_1121: number;

    // 822 obf: bootstrap.bis.<init>
    constructor(arg0?: number, arg1?: Packet, arg2?: AnimBase) {
        this.field_2838 = -1;
        this.transformCount = -1;
        this.transformType = undefined;
        this.transformLabels = undefined;
        this.field_1121 = -1;
        if (arg0 === undefined || arg1 === undefined) {
            if (arg2 === undefined) {
                throw new Error('1432 ');
            } else {
                this.field_2838 = arg2.field_2838;
                this.transformCount = arg2.transformCount;
                this.transformType = arg2.transformType;
                this.transformLabels = arg2.transformLabels;
            }
        } else {
            method_4737.call(this, arg0, arg1);
        }
    }

    // 822 obf: bootstrap.bis._bdd
    serialize(): AnimBase;
    serialize(this: AnimBase): AnimBase {
        return this;
    }

    // 822 obf: bootstrap.bis._cje
    getTransformCount(): number {
        return this.transformCount;
    }

    // 822 obf: bootstrap.bis._ppr
    method_1134(arg0: number): number {
        return this.transformType![arg0];
    }

    // 822 obf: bootstrap.bis._ppt
    method_1135(arg0: number): Uint16Array {
        return this.transformLabels![arg0];
    }

    // 822 obf: bootstrap.bis._ppu
    method_2313(): number {
        return this.field_1121;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 822 obf: bootstrap.bis.b
method_4737 = function initializeAnimBase(
    this: AnimBase,
    arg0: number,
    arg1: {
        // 822 obf: bootstrap._jar
        method_116: () => number;

        // 822 obf: bootstrap._jao
        g1: () => number;

        // 822 obf: bootstrap._izn
        setPos: (arg0: number) => void;

        // 822 obf: bootstrap._izp
        getPos: () => number;

        // 822 obf: bootstrap._jbe
        method_833: () => unknown;
    }
): void {
    this.field_2838 = arg0;
    this.transformCount = arg1.method_116();
    this.transformType = new Uint8Array(this.transformCount);
    this.transformLabels = new Array<Uint16Array>(this.transformCount);
    for (let var1 = 0; var1 < this.transformCount; var1++) {
        this.transformType[var1] = arg1.g1();
        if (this.transformType[var1] === AnimTransformType.field_1105) {
            this.transformType[var1] = AnimTransformType.field_1102;
        }
    }
    arg1.setPos(arg1.getPos() + this.transformCount);
    arg1.setPos(arg1.getPos() + this.transformCount * 2);
    for (let var2 = 0; var2 < this.transformCount; var2++) {
        this.transformLabels[var2] = new Uint16Array(arg1.method_833() as Iterable<number>);
    }
    for (let var3 = 0; var3 < this.transformCount; var3++) {
        for (let var4 = 0; var4 < this.transformLabels[var3].length; var4++) {
            const var5 = arg1.method_833();
            this.transformLabels[var3][var4] = var5 as number;
            if ((var5 as number) > this.field_1121) {
                this.field_1121 = var5 as number;
            }
        }
    }
};
