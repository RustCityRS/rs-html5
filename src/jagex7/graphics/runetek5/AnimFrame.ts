import { Packet } from '../../bytepacking/Packet';
import { AnimBase } from './AnimBase';
import { AnimTransformType } from './AnimTransformType';

// 822 obf: bootstrap.mh.a
let method_4738: (this: AnimFrame, arg0: unknown, arg1: Packet) => void;

// 822 obf: bootstrap.mh
export class AnimFrame {
    // 822 obf: bootstrap.mh._cjb
    base!: AnimBase;
    // 822 obf: bootstrap.mh._ciu
    transformCount: number;
    // 822 obf: bootstrap.mh._ciw
    transformData: Int32Array | undefined;
    // 822 obf: bootstrap.mh._bvs
    modifiesAlpha: boolean;
    // 822 obf: bootstrap.mh._ciy
    modifiesColour: boolean;
    // 822 obf: bootstrap.mh._cja
    modifiesBillboard: boolean;

    // 822 obf: bootstrap.mh.<init>
    constructor(
        arg0: unknown,
        arg1: Packet,
        arg2?: {
            // 822 obf: bootstrap._cjo
            animationBase: unknown;
            // 822 obf: bootstrap._ciu
            transformCount: number;
            // 822 obf: bootstrap._ciw
            transformData: Int32Array;
            // 822 obf: bootstrap._cjp
            frameModifiesAlpha: boolean;
            // 822 obf: bootstrap._cjr
            frameModifiesColour: boolean;
            // 822 obf: bootstrap._cja
            modifiesBillboard: boolean;
        }
    );
    // 822 obf: bootstrap.mh.<init>
    constructor(
        arg0?: unknown,
        arg1?: Packet,
        arg2?: {
            // 822 obf: bootstrap._cjo
            animationBase: unknown;
            // 822 obf: bootstrap._ciu
            transformCount: number;
            // 822 obf: bootstrap._ciw
            transformData: Int32Array;
            // 822 obf: bootstrap._cjp
            frameModifiesAlpha: boolean;
            // 822 obf: bootstrap._cjr
            frameModifiesColour: boolean;
            // 822 obf: bootstrap._cja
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
                throw new Error('782 ');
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
            method_4738.call(this, arg0, arg1);
        }
    }

    // 822 obf: bootstrap.mh._cjd
    method_1133(): AnimBase {
        return this.base;
    }

    // 822 obf: bootstrap.mh._bky
    method_739(): boolean {
        return this.modifiesAlpha;
    }

    // 822 obf: bootstrap.mh._cje
    getTransformCount(): number {
        return this.transformData!.length / 6;
    }

    // 822 obf: bootstrap.mh._cjf
    method_1136(arg0: number): number {
        return this.transformData![arg0 * 6 + 0];
    }

    // 822 obf: bootstrap.mh._cjg
    method_1138(arg0: number): number {
        return this.transformData![arg0 * 6 + 1];
    }

    // 822 obf: bootstrap.mh._cjh
    method_1139(arg0: number): number {
        return this.transformData![arg0 * 6 + 2];
    }

    // 822 obf: bootstrap.mh._cjj
    method_1140(arg0: number): number {
        return this.transformData![arg0 * 6 + 3];
    }

    // 822 obf: bootstrap.mh._cjl
    method_1141(arg0: number): number {
        return this.transformData![arg0 * 6 + 4];
    }

    // 822 obf: bootstrap.mh._cjm
    method_1137(arg0: number): number {
        return this.transformData![arg0 * 6 + 5];
    }

    // 822 obf: bootstrap.mh._bdd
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

// 822 obf: bootstrap.mh.a
method_4738 = function initializeAnimFrame(this: AnimFrame, arg0: unknown, arg1: Packet): void {
    let var1: number;
    let var2: number;
    let var3: number;

    this.base = arg0 as AnimBase;
    const var4 = arg1.g1();
    const var5 = arg1.method_116();
    const var6 = arg1.method_116();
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
        const var12 = this.base.method_1134(var11);
        if (var12 === AnimTransformType.field_1100) {
            var9 = var11;
        }
        const var13 = arg1.g1();
        if (var13 > 0) {
            if (var12 === AnimTransformType.field_1100) {
                var10 = var11;
            }
            let var14 = 0;

            if (var12 === AnimTransformType.field_1103 || var12 === AnimTransformType.field_1109) {
                var14 = 128;
            }
            if (var4 >= 2 && var12 === AnimTransformType.field_1106) {
                if ((var13 & 1) !== 0) {
                    var8.method_640();
                    var1 = var8.method_640();
                } else {
                    var1 = var14;
                }
                if ((var13 & 2) !== 0) {
                    var8.method_640();
                    var2 = var8.method_640();
                } else {
                    var2 = var14;
                }
                if ((var13 & 4) !== 0) {
                    var8.method_640();
                    var3 = var8.method_640();
                } else {
                    var3 = var14;
                }
            } else {
                if ((var13 & 1) !== 0) {
                    var1 = var8.method_640();
                } else {
                    var1 = var14;
                }
                if ((var13 & 2) !== 0) {
                    var2 = var8.method_640();
                } else {
                    var2 = var14;
                }
                if ((var13 & 4) !== 0) {
                    var3 = var8.method_640();
                } else {
                    var3 = var14;
                }
            }
            const var15 = (var13 >>> 3) & 3;
            if (var12 === AnimTransformType.field_1102) {
                var1 = (-var1 << 2) & 16383;
                var2 = (var2 << 2) & 16383;
                var3 = (var3 << 2) & 16383;
            } else if (var12 === AnimTransformType.field_1108) {
                var1 = -var1 / 8;
                var2 = var2 / 8;
                var3 = var3 / 8;
            } else if (var12 === AnimTransformType.field_1101 || var12 === AnimTransformType.field_1100) {
                var2 = -var2;
            }

            let var16 = -1;
            if (var12 === AnimTransformType.field_1101 || var12 === AnimTransformType.field_1102 || var12 === AnimTransformType.field_1103) {
                if (var9 > var10) {
                    var16 = var9;
                    var10 = var9;
                }
            } else if (var12 === AnimTransformType.field_1104) {
                this.modifiesAlpha = true;
            } else if (var12 === AnimTransformType.field_1106) {
                this.modifiesColour = true;
            } else if (var12 === AnimTransformType.field_1108 || var12 === AnimTransformType.field_1109 || var12 === AnimTransformType.field_1107) {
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
        throw new Error('783 ');
    }
};
