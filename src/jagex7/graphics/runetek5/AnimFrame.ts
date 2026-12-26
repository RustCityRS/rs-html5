import { Packet } from '../../bytepacking/Packet';
import { AnimBase } from './AnimBase';
import { AnimTransformType } from './AnimTransformType';

// 855 obf: bootstrap.cbm.a
let method_4938: (this: AnimFrame, arg0: unknown, arg1: Packet) => void;

// 855 obf: bootstrap.cbm
export class AnimFrame {
    // 855 obf: bootstrap.cbm._civ
    base!: AnimBase;
    // 855 obf: bootstrap.cbm._cin
    transformCount: number;
    // 855 obf: bootstrap.cbm._cip
    transformData: Int32Array | undefined;
    // 855 obf: bootstrap.cbm._bvj
    modifiesAlpha: boolean;
    // 855 obf: bootstrap.cbm._cir
    modifiesColour: boolean;
    // 855 obf: bootstrap.cbm._cit
    modifiesBillboard: boolean;

    // 855 obf: bootstrap.cbm.<init>
    constructor(
        arg0: unknown,
        arg1: Packet,
        arg2?: {
            // 855 obf: bootstrap._cji
            animationBase: unknown;
            // 855 obf: bootstrap._cin
            transformCount: number;
            // 855 obf: bootstrap._cip
            transformData: Int32Array;
            // 855 obf: bootstrap._cjk
            frameModifiesAlpha: boolean;
            // 855 obf: bootstrap._cjm
            frameModifiesColour: boolean;
            // 855 obf: bootstrap._cit
            modifiesBillboard: boolean;
        }
    );
    // 855 obf: bootstrap.cbm.<init>
    constructor(
        arg0?: unknown,
        arg1?: Packet,
        arg2?: {
            // 855 obf: bootstrap._cji
            animationBase: unknown;
            // 855 obf: bootstrap._cin
            transformCount: number;
            // 855 obf: bootstrap._cip
            transformData: Int32Array;
            // 855 obf: bootstrap._cjk
            frameModifiesAlpha: boolean;
            // 855 obf: bootstrap._cjm
            frameModifiesColour: boolean;
            // 855 obf: bootstrap._cit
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
                throw new Error('831 ');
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
            method_4938.call(this, arg0, arg1);
        }
    }

    // 855 obf: bootstrap.cbm._cix
    method_1033(): AnimBase {
        return this.base;
    }

    // 855 obf: bootstrap.cbm._bkr
    method_948(): boolean {
        return this.modifiesAlpha;
    }

    // 855 obf: bootstrap.cbm._ciz
    getTransformCount(): number {
        return this.transformData!.length / 6;
    }

    // 855 obf: bootstrap.cbm._cja
    method_1036(arg0: number): number {
        return this.transformData![arg0 * 6 + 0];
    }

    // 855 obf: bootstrap.cbm._cjb
    method_1038(arg0: number): number {
        return this.transformData![arg0 * 6 + 1];
    }

    // 855 obf: bootstrap.cbm._cjd
    method_1039(arg0: number): number {
        return this.transformData![arg0 * 6 + 2];
    }

    // 855 obf: bootstrap.cbm._cjf
    method_1040(arg0: number): number {
        return this.transformData![arg0 * 6 + 3];
    }

    // 855 obf: bootstrap.cbm._cjg
    method_1041(arg0: number): number {
        return this.transformData![arg0 * 6 + 4];
    }

    // 855 obf: bootstrap.cbm._cjh
    method_1037(arg0: number): number {
        return this.transformData![arg0 * 6 + 5];
    }

    // 855 obf: bootstrap.cbm._bcq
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

// 855 obf: bootstrap.cbm.a
method_4938 = function initializeAnimFrame(this: AnimFrame, arg0: unknown, arg1: Packet): void {
    let var1: number;
    let var2: number;
    let var3: number;

    this.base = arg0 as AnimBase;
    const var4 = arg1.g1();
    const var5 = arg1.method_142();
    const var6 = arg1.method_142();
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
        const var12 = this.base.method_1034(var11);
        if (var12 === AnimTransformType.field_1057) {
            var9 = var11;
        }
        const var13 = arg1.g1();
        if (var13 > 0) {
            if (var12 === AnimTransformType.field_1057) {
                var10 = var11;
            }
            let var14 = 0;

            if (var12 === AnimTransformType.field_1060 || var12 === AnimTransformType.field_1066) {
                var14 = 128;
            }
            if (var4 >= 2 && var12 === AnimTransformType.field_1063) {
                if ((var13 & 1) !== 0) {
                    var8.method_654();
                    var1 = var8.method_654();
                } else {
                    var1 = var14;
                }
                if ((var13 & 2) !== 0) {
                    var8.method_654();
                    var2 = var8.method_654();
                } else {
                    var2 = var14;
                }
                if ((var13 & 4) !== 0) {
                    var8.method_654();
                    var3 = var8.method_654();
                } else {
                    var3 = var14;
                }
            } else {
                if ((var13 & 1) !== 0) {
                    var1 = var8.method_654();
                } else {
                    var1 = var14;
                }
                if ((var13 & 2) !== 0) {
                    var2 = var8.method_654();
                } else {
                    var2 = var14;
                }
                if ((var13 & 4) !== 0) {
                    var3 = var8.method_654();
                } else {
                    var3 = var14;
                }
            }
            const var15 = (var13 >>> 3) & 3;
            if (var12 === AnimTransformType.field_1059) {
                var1 = (-var1 << 2) & 16383;
                var2 = (var2 << 2) & 16383;
                var3 = (var3 << 2) & 16383;
            } else if (var12 === AnimTransformType.field_1065) {
                var1 = -var1 / 8;
                var2 = var2 / 8;
                var3 = var3 / 8;
            } else if (var12 === AnimTransformType.field_1058 || var12 === AnimTransformType.field_1057) {
                var2 = -var2;
            }

            let var16 = -1;
            if (var12 === AnimTransformType.field_1058 || var12 === AnimTransformType.field_1059 || var12 === AnimTransformType.field_1060) {
                if (var9 > var10) {
                    var16 = var9;
                    var10 = var9;
                }
            } else if (var12 === AnimTransformType.field_1061) {
                this.modifiesAlpha = true;
            } else if (var12 === AnimTransformType.field_1063) {
                this.modifiesColour = true;
            } else if (var12 === AnimTransformType.field_1065 || var12 === AnimTransformType.field_1066 || var12 === AnimTransformType.field_1064) {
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
        throw new Error('832 ');
    }
};
