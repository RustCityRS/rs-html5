import type { Packet } from '../../bytepacking/Packet';
import { AnimTransformType } from './AnimTransformType';

// 789 obf: bootstrap.cab.b
let method_5067: (this: AnimBase, arg0: number, arg1: Packet) => void;

// 789 obf: bootstrap.cab
export class AnimBase {
    // 789 obf: bootstrap.cab._pho
    field_4000: number;
    // 789 obf: bootstrap.cab._ciq
    transformCount: number;
    // 789 obf: bootstrap.cab._php
    transformType: Uint8Array | undefined;
    // 789 obf: bootstrap.cab._phq
    transformLabels: Uint16Array[] | undefined;
    // 789 obf: bootstrap.cab._mfu
    field_1205: number;

    // 789 obf: bootstrap.cab.<init>
    constructor(arg0?: number, arg1?: Packet, arg2?: AnimBase) {
        this.field_4000 = -1;
        this.transformCount = -1;
        this.transformType = undefined;
        this.transformLabels = undefined;
        this.field_1205 = -1;
        if (arg0 === undefined || arg1 === undefined) {
            if (arg2 === undefined) {
                throw new Error('1122 ');
            } else {
                this.field_4000 = arg2.field_4000;
                this.transformCount = arg2.transformCount;
                this.transformType = arg2.transformType;
                this.transformLabels = arg2.transformLabels;
            }
        } else {
            method_5067.call(this, arg0, arg1);
        }
    }

    // 789 obf: bootstrap.cab._bch
    serialize(): AnimBase;
    serialize(this: AnimBase): AnimBase {
        return this;
    }

    // 789 obf: bootstrap.cab._ciz
    getTransformCount(): number {
        return this.transformCount;
    }

    // 789 obf: bootstrap.cab._phs
    method_1105(arg0: number): number {
        return this.transformType![arg0];
    }

    // 789 obf: bootstrap.cab._pht
    method_1106(arg0: number): Uint16Array {
        return this.transformLabels![arg0];
    }

    // 789 obf: bootstrap.cab._phv
    method_3741(): number {
        return this.field_1205;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 789 obf: bootstrap.cab.b
method_5067 = function initializeAnimBase(
    this: AnimBase,
    arg0: number,
    arg1: {
        // 789 obf: bootstrap._ivq
        method_46: () => number;

        // 789 obf: bootstrap._ivn
        g1: () => number;

        // 789 obf: bootstrap._iun
        setPos: (arg0: number) => void;

        // 789 obf: bootstrap._iuo
        getPos: () => number;

        // 789 obf: bootstrap._iwa
        method_296: () => unknown;
    }
): void {
    this.field_4000 = arg0;
    this.transformCount = arg1.method_46();
    this.transformType = new Uint8Array(this.transformCount);
    this.transformLabels = new Array<Uint16Array>(this.transformCount);
    for (let var1 = 0; var1 < this.transformCount; var1++) {
        this.transformType[var1] = arg1.g1();
        if (this.transformType[var1] === AnimTransformType.field_1189) {
            this.transformType[var1] = AnimTransformType.field_1186;
        }
    }
    arg1.setPos(arg1.getPos() + this.transformCount);
    arg1.setPos(arg1.getPos() + this.transformCount * 2);
    for (let var2 = 0; var2 < this.transformCount; var2++) {
        this.transformLabels[var2] = new Uint16Array(arg1.method_296() as Iterable<number>);
    }
    for (let var3 = 0; var3 < this.transformCount; var3++) {
        for (let var4 = 0; var4 < this.transformLabels[var3].length; var4++) {
            const var5 = arg1.method_296();
            this.transformLabels[var3][var4] = var5 as number;
            if ((var5 as number) > this.field_1205) {
                this.field_1205 = var5 as number;
            }
        }
    }
};
