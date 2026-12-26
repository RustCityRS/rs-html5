import { Packet } from '../../bytepacking/Packet';
import { AnimBase } from './AnimBase';
import { AnimTransformType } from './AnimTransformType';

// 854 obf: bootstrap.bjg.a
let method_4728: (this: AnimFrame, arg0: unknown, arg1: Packet) => void;

// 854 obf: bootstrap.bjg
export class AnimFrame {
    // 854 obf: bootstrap.bjg._cjl
    base!: AnimBase;
    // 854 obf: bootstrap.bjg._cjf
    transformCount: number;
    // 854 obf: bootstrap.bjg._cjh
    transformData: Int32Array | undefined;
    // 854 obf: bootstrap.bjg._bvw
    modifiesAlpha: boolean;
    // 854 obf: bootstrap.bjg._cji
    modifiesColour: boolean;
    // 854 obf: bootstrap.bjg._cjj
    modifiesBillboard: boolean;

    // 854 obf: bootstrap.bjg.<init>
    constructor(
        arg0: unknown,
        arg1: Packet,
        arg2?: {
            // 854 obf: bootstrap._cjz
            animationBase: unknown;
            // 854 obf: bootstrap._cjf
            transformCount: number;
            // 854 obf: bootstrap._cjh
            transformData: Int32Array;
            // 854 obf: bootstrap._ckb
            frameModifiesAlpha: boolean;
            // 854 obf: bootstrap._ckd
            frameModifiesColour: boolean;
            // 854 obf: bootstrap._cjj
            modifiesBillboard: boolean;
        }
    );
    // 854 obf: bootstrap.bjg.<init>
    constructor(
        arg0?: unknown,
        arg1?: Packet,
        arg2?: {
            // 854 obf: bootstrap._cjz
            animationBase: unknown;
            // 854 obf: bootstrap._cjf
            transformCount: number;
            // 854 obf: bootstrap._cjh
            transformData: Int32Array;
            // 854 obf: bootstrap._ckb
            frameModifiesAlpha: boolean;
            // 854 obf: bootstrap._ckd
            frameModifiesColour: boolean;
            // 854 obf: bootstrap._cjj
            modifiesBillboard: boolean;
        }
    ) {
        this.transformCount = 0;
        this.transformData = undefined;
        this.modifiesAlpha = false;
        this.modifiesColour = false;
        this.modifiesBillboard = false;
        if (arg0 === undefined || arg1 === undefined) {
            if (arg2 === undefined) {
                throw new Error('1040 ');
            } else {
                this.base = new (AnimBase as (new (arg0: undefined, arg1: undefined, arg2: unknown) => AnimBase) & typeof AnimBase)(
                    undefined,
                    undefined,
                    arg2.animationBase
                );
                this.transformCount = arg2.transformCount;
                this.transformData = arg2.transformData;
                this.modifiesAlpha = arg2.frameModifiesAlpha;
                this.modifiesColour = arg2.frameModifiesColour;
                this.modifiesBillboard = arg2.modifiesBillboard;
            }
        } else {
            method_4728.call(this, arg0, arg1);
        }
    }

    // 854 obf: bootstrap.bjg._cjn
    method_763(): AnimBase {
        return this.base;
    }

    // 854 obf: bootstrap.bjg._bkw
    method_729(): boolean {
        return this.modifiesAlpha;
    }

    // 854 obf: bootstrap.bjg._cjp
    getTransformCount(): number {
        return this.transformData!.length / 6;
    }

    // 854 obf: bootstrap.bjg._cjq
    method_766(arg0: number): number {
        return this.transformData![arg0 * 6 + 0];
    }

    // 854 obf: bootstrap.bjg._cjs
    method_768(arg0: number): number {
        return this.transformData![arg0 * 6 + 1];
    }

    // 854 obf: bootstrap.bjg._cju
    method_769(arg0: number): number {
        return this.transformData![arg0 * 6 + 2];
    }

    // 854 obf: bootstrap.bjg._cjw
    method_770(arg0: number): number {
        return this.transformData![arg0 * 6 + 3];
    }

    // 854 obf: bootstrap.bjg._cjx
    method_771(arg0: number): number {
        return this.transformData![arg0 * 6 + 4];
    }

    // 854 obf: bootstrap.bjg._cjy
    method_767(arg0: number): number {
        return this.transformData![arg0 * 6 + 5];
    }

    // 854 obf: bootstrap.bjg._bcw
    serialize(arg0: ArrayBuffer[]): {
        animationBase: unknown;
        transformCount: number;
        transformData: Int32Array;
        frameModifiesAlpha: boolean;
        frameModifiesColour: boolean;
        modifiesBillboard: boolean;
    } {
        const var1 = new Int32Array(this.transformData!.buffer.slice(0));
        arg0.push(var1.buffer as ArrayBuffer);
        return {
            animationBase: this.base.serialize(),
            transformCount: this.transformCount,
            transformData: var1,
            frameModifiesAlpha: this.modifiesAlpha,
            frameModifiesColour: this.modifiesColour,
            modifiesBillboard: this.modifiesBillboard
        };
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 854 obf: bootstrap.bjg.a
method_4728 = function initializeAnimFrame(this: AnimFrame, arg0: unknown, arg1: Packet): void {
    let var1: number;
    let var2: number;
    let var3: number;

    this.base = arg0 as AnimBase;
    const var4 = arg1.g1();
    const var5 = arg1.method_112();
    const var6 = arg1.method_112();
    for (let var7 = 0; var7 < var6; var7++) {
        if (arg1.g1() > 0) {
            this.transformCount++;
        }
    }
    arg1.setPos(5);
    this.transformData = new Int32Array(this.transformCount * 6);
    this.transformCount = 0;
    const var8 = Packet(undefined, arg1.getData());
    var8.setPos(arg1.getPos() + var6);
    let var9 = -1;
    let var10 = -1;
    for (let var11 = 0; var11 < var6; var11++) {
        const var12 = this.base.method_764(var11);
        if (var12 === AnimTransformType.field_784) {
            var9 = var11;
        }
        const var13 = arg1.g1();
        if (var13 > 0) {
            if (var12 === AnimTransformType.field_784) {
                var10 = var11;
            }
            let var14 = 0;

            if (var12 === AnimTransformType.field_787 || var12 === AnimTransformType.field_793) {
                var14 = 128;
            }
            if (var4 >= 2 && var12 === AnimTransformType.field_790) {
                if ((var13 & 1) !== 0) {
                    var8.method_83();
                    var1 = var8.method_83();
                } else {
                    var1 = var14;
                }
                if ((var13 & 2) !== 0) {
                    var8.method_83();
                    var2 = var8.method_83();
                } else {
                    var2 = var14;
                }
                if ((var13 & 4) !== 0) {
                    var8.method_83();
                    var3 = var8.method_83();
                } else {
                    var3 = var14;
                }
            } else {
                if ((var13 & 1) !== 0) {
                    var1 = var8.method_83();
                } else {
                    var1 = var14;
                }
                if ((var13 & 2) !== 0) {
                    var2 = var8.method_83();
                } else {
                    var2 = var14;
                }
                if ((var13 & 4) !== 0) {
                    var3 = var8.method_83();
                } else {
                    var3 = var14;
                }
            }
            const var15 = (var13 >>> 3) & 3;
            if (var12 === AnimTransformType.field_786) {
                var1 = (-var1 << 2) & 16383;
                var2 = (var2 << 2) & 16383;
                var3 = (var3 << 2) & 16383;
            } else if (var12 === AnimTransformType.field_792) {
                var1 = -var1 / 8;
                var2 = var2 / 8;
                var3 = var3 / 8;
            } else if (var12 === AnimTransformType.field_785 || var12 === AnimTransformType.field_784) {
                var2 = -var2;
            }

            let var16 = -1;
            if (var12 === AnimTransformType.field_785 || var12 === AnimTransformType.field_786 || var12 === AnimTransformType.field_787) {
                if (var9 > var10) {
                    var16 = var9;
                    var10 = var9;
                }
            } else if (var12 === AnimTransformType.field_788) {
                this.modifiesAlpha = true;
            } else if (var12 === AnimTransformType.field_790) {
                this.modifiesColour = true;
            } else if (var12 === AnimTransformType.field_792 || var12 === AnimTransformType.field_793 || var12 === AnimTransformType.field_791) {
                this.modifiesBillboard = true;
            }

            this.transformData[this.transformCount * 6 + 0] = var11;
            this.transformData[this.transformCount * 6 + 1] = var1;
            this.transformData[this.transformCount * 6 + 2] = var2;
            this.transformData[this.transformCount * 6 + 3] = var3;
            this.transformData[this.transformCount * 6 + 4] = var15;
            this.transformData[this.transformCount * 6 + 5] = var16;
            this.transformCount++;
        }
    }
    if (var8.getPos() !== arg1.getSize()) {
        throw new Error('1041 ');
    }
};
