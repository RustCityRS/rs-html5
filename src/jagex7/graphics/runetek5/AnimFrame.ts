import { Packet } from '../../bytepacking/Packet';
import { AnimBase } from './AnimBase';
import { AnimTransformType } from './AnimTransformType';

// 831 obf: bootstrap.mo.a
let method_4776: (this: AnimFrame, arg0: unknown, arg1: Packet) => void;

// 831 obf: bootstrap.mo
export class AnimFrame {
    // 831 obf: bootstrap.mo._cjz
    base!: AnimBase;
    // 831 obf: bootstrap.mo._cju
    transformCount: number;
    // 831 obf: bootstrap.mo._cjv
    transformData: Int32Array | undefined;
    // 831 obf: bootstrap.mo._bwl
    modifiesAlpha: boolean;
    // 831 obf: bootstrap.mo._cjw
    modifiesColour: boolean;
    // 831 obf: bootstrap.mo._cjx
    modifiesBillboard: boolean;

    // 831 obf: bootstrap.mo.<init>
    constructor(
        arg0: unknown,
        arg1: Packet,
        arg2?: {
            // 831 obf: bootstrap._ckn
            animationBase: unknown;
            // 831 obf: bootstrap._cju
            transformCount: number;
            // 831 obf: bootstrap._cjv
            transformData: Int32Array;
            // 831 obf: bootstrap._cko
            frameModifiesAlpha: boolean;
            // 831 obf: bootstrap._ckp
            frameModifiesColour: boolean;
            // 831 obf: bootstrap._cjx
            modifiesBillboard: boolean;
        }
    );
    // 831 obf: bootstrap.mo.<init>
    constructor(
        arg0?: unknown,
        arg1?: Packet,
        arg2?: {
            // 831 obf: bootstrap._ckn
            animationBase: unknown;
            // 831 obf: bootstrap._cju
            transformCount: number;
            // 831 obf: bootstrap._cjv
            transformData: Int32Array;
            // 831 obf: bootstrap._cko
            frameModifiesAlpha: boolean;
            // 831 obf: bootstrap._ckp
            frameModifiesColour: boolean;
            // 831 obf: bootstrap._cjx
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
                throw new Error('45 ');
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
            method_4776.call(this, arg0, arg1);
        }
    }

    // 831 obf: bootstrap.mo._cka
    method_630(): AnimBase {
        return this.base;
    }

    // 831 obf: bootstrap.mo._blr
    method_651(): boolean {
        return this.modifiesAlpha;
    }

    // 831 obf: bootstrap.mo._ckc
    getTransformCount(): number {
        return this.transformData!.length / 6;
    }

    // 831 obf: bootstrap.mo._cke
    method_633(arg0: number): number {
        return this.transformData![arg0 * 6 + 0];
    }

    // 831 obf: bootstrap.mo._ckf
    method_635(arg0: number): number {
        return this.transformData![arg0 * 6 + 1];
    }

    // 831 obf: bootstrap.mo._ckg
    method_636(arg0: number): number {
        return this.transformData![arg0 * 6 + 2];
    }

    // 831 obf: bootstrap.mo._cki
    method_637(arg0: number): number {
        return this.transformData![arg0 * 6 + 3];
    }

    // 831 obf: bootstrap.mo._ckk
    method_638(arg0: number): number {
        return this.transformData![arg0 * 6 + 4];
    }

    // 831 obf: bootstrap.mo._ckl
    method_634(arg0: number): number {
        return this.transformData![arg0 * 6 + 5];
    }

    // 831 obf: bootstrap.mo._bdo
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

// 831 obf: bootstrap.mo.a
method_4776 = function initializeAnimFrame(this: AnimFrame, arg0: unknown, arg1: Packet): void {
    let var1: number;
    let var2: number;
    let var3: number;

    this.base = arg0 as AnimBase;
    const var4 = arg1.g1();
    const var5 = arg1.method_226();
    const var6 = arg1.method_226();
    for (let var7 = 0; var7 < var6; var7++) {
        if (arg1.g1() > 0) {
            this.transformCount++;
        }
    }
    arg1.setPos(5);
    this.transformData = new Int32Array(this.transformCount * 6);
    this.transformCount = 0;
    const var8 = new Packet(undefined, arg1.getData());
    var8.setPos(arg1.getPos() + var6);
    let var9 = -1;
    let var10 = -1;
    for (let var11 = 0; var11 < var6; var11++) {
        const var12 = this.base.method_631(var11);
        if (var12 === AnimTransformType.field_899) {
            var9 = var11;
        }
        const var13 = arg1.g1();
        if (var13 > 0) {
            if (var12 === AnimTransformType.field_899) {
                var10 = var11;
            }
            let var14 = 0;

            if (var12 === AnimTransformType.field_902 || var12 === AnimTransformType.field_908) {
                var14 = 128;
            }
            if (var4 >= 2 && var12 === AnimTransformType.field_905) {
                if ((var13 & 1) !== 0) {
                    var8.method_234();
                    var1 = var8.method_234();
                } else {
                    var1 = var14;
                }
                if ((var13 & 2) !== 0) {
                    var8.method_234();
                    var2 = var8.method_234();
                } else {
                    var2 = var14;
                }
                if ((var13 & 4) !== 0) {
                    var8.method_234();
                    var3 = var8.method_234();
                } else {
                    var3 = var14;
                }
            } else {
                if ((var13 & 1) !== 0) {
                    var1 = var8.method_234();
                } else {
                    var1 = var14;
                }
                if ((var13 & 2) !== 0) {
                    var2 = var8.method_234();
                } else {
                    var2 = var14;
                }
                if ((var13 & 4) !== 0) {
                    var3 = var8.method_234();
                } else {
                    var3 = var14;
                }
            }
            const var15 = (var13 >>> 3) & 3;
            if (var12 === AnimTransformType.field_901) {
                var1 = (-var1 << 2) & 16383;
                var2 = (var2 << 2) & 16383;
                var3 = (var3 << 2) & 16383;
            } else if (var12 === AnimTransformType.field_907) {
                var1 = -var1 / 8;
                var2 = var2 / 8;
                var3 = var3 / 8;
            } else if (var12 === AnimTransformType.field_900 || var12 === AnimTransformType.field_899) {
                var2 = -var2;
            }

            let var16 = -1;
            if (var12 === AnimTransformType.field_900 || var12 === AnimTransformType.field_901 || var12 === AnimTransformType.field_902) {
                if (var9 > var10) {
                    var16 = var9;
                    var10 = var9;
                }
            } else if (var12 === AnimTransformType.field_903) {
                this.modifiesAlpha = true;
            } else if (var12 === AnimTransformType.field_905) {
                this.modifiesColour = true;
            } else if (var12 === AnimTransformType.field_907 || var12 === AnimTransformType.field_908 || var12 === AnimTransformType.field_906) {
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
        throw new Error('46 ');
    }
};
