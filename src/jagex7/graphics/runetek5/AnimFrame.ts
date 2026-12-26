import { Packet } from '../../bytepacking/Packet';
import { AnimBase } from './AnimBase';
import { AnimTransformType } from './AnimTransformType';

// 780 obf: bootstrap.bxk.a
let method_4428: (this: AnimFrame, arg0: unknown, arg1: Packet) => void;

// 780 obf: bootstrap.bxk
export class AnimFrame {
    // 780 obf: bootstrap.bxk._cio
    field_2280!: AnimBase;
    // 780 obf: bootstrap.bxk._cij
    transformCount: number;
    // 780 obf: bootstrap.bxk._cik
    transformData: Int32Array | undefined;
    // 780 obf: bootstrap.bxk._bvj
    modifiesAlpha: boolean;
    // 780 obf: bootstrap.bxk._cil
    modifiesColour: boolean;
    // 780 obf: bootstrap.bxk._cim
    modifiesBillboard: boolean;

    // 780 obf: bootstrap.bxk.<init>
    constructor(
        arg0: unknown,
        arg1: Packet,
        arg2?: {
            // 780 obf: bootstrap._cja
            animationBase: unknown;
            // 780 obf: bootstrap._cij
            transformCount: number;
            // 780 obf: bootstrap._cik
            transformData: Int32Array;
            // 780 obf: bootstrap._cjc
            frameModifiesAlpha: boolean;
            // 780 obf: bootstrap._cje
            frameModifiesColour: boolean;
            // 780 obf: bootstrap._cim
            modifiesBillboard: boolean;
        }
    );
    // 780 obf: bootstrap.bxk.<init>
    constructor(
        arg0?: unknown,
        arg1?: Packet,
        arg2?: {
            // 780 obf: bootstrap._cja
            animationBase: unknown;
            // 780 obf: bootstrap._cij
            transformCount: number;
            // 780 obf: bootstrap._cik
            transformData: Int32Array;
            // 780 obf: bootstrap._cjc
            frameModifiesAlpha: boolean;
            // 780 obf: bootstrap._cje
            frameModifiesColour: boolean;
            // 780 obf: bootstrap._cim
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
                throw new Error('673 ');
            } else {
                this.field_2280 = new (AnimBase as (new (arg0: undefined, arg1: undefined, arg2: unknown) => AnimBase) & typeof AnimBase)(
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
            method_4428.call(this, arg0, arg1);
        }
    }

    // 780 obf: bootstrap.bxk._cip
    method_1234(): AnimBase {
        return this.field_2280;
    }

    // 780 obf: bootstrap.bxk._bkx
    method_263(): boolean {
        return this.modifiesAlpha;
    }

    // 780 obf: bootstrap.bxk._ciq
    getTransformCount(): number {
        return this.transformData!.length / 6;
    }

    // 780 obf: bootstrap.bxk._cir
    method_1237(arg0: number): number {
        return this.transformData![arg0 * 6 + 0];
    }

    // 780 obf: bootstrap.bxk._cit
    method_1239(arg0: number): number {
        return this.transformData![arg0 * 6 + 1];
    }

    // 780 obf: bootstrap.bxk._civ
    method_1240(arg0: number): number {
        return this.transformData![arg0 * 6 + 2];
    }

    // 780 obf: bootstrap.bxk._cix
    method_1241(arg0: number): number {
        return this.transformData![arg0 * 6 + 3];
    }

    // 780 obf: bootstrap.bxk._ciy
    method_1242(arg0: number): number {
        return this.transformData![arg0 * 6 + 4];
    }

    // 780 obf: bootstrap.bxk._ciz
    method_1238(arg0: number): number {
        return this.transformData![arg0 * 6 + 5];
    }

    // 780 obf: bootstrap.bxk._bcy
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
            animationBase: this.field_2280.serialize(),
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

// 780 obf: bootstrap.bxk.a
method_4428 = function initializeAnimFrame(this: AnimFrame, arg0: unknown, arg1: Packet): void {
    let var1: number;
    let var2: number;
    let var3: number;

    this.field_2280 = arg0 as AnimBase;
    const var4 = arg1.g1();
    const var5 = arg1.method_69();
    const var6 = arg1.method_69();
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
        const var12 = this.field_2280.method_1235(var11);
        if (var12 === AnimTransformType.field_1219) {
            var9 = var11;
        }
        const var13 = arg1.g1();
        if (var13 > 0) {
            if (var12 === AnimTransformType.field_1219) {
                var10 = var11;
            }
            let var14 = 0;

            if (var12 === AnimTransformType.field_1222 || var12 === AnimTransformType.field_1228) {
                var14 = 128;
            }
            if (var4 >= 2 && var12 === AnimTransformType.field_1225) {
                if ((var13 & 1) !== 0) {
                    var8.method_308();
                    var1 = var8.method_308();
                } else {
                    var1 = var14;
                }
                if ((var13 & 2) !== 0) {
                    var8.method_308();
                    var2 = var8.method_308();
                } else {
                    var2 = var14;
                }
                if ((var13 & 4) !== 0) {
                    var8.method_308();
                    var3 = var8.method_308();
                } else {
                    var3 = var14;
                }
            } else {
                if ((var13 & 1) !== 0) {
                    var1 = var8.method_308();
                } else {
                    var1 = var14;
                }
                if ((var13 & 2) !== 0) {
                    var2 = var8.method_308();
                } else {
                    var2 = var14;
                }
                if ((var13 & 4) !== 0) {
                    var3 = var8.method_308();
                } else {
                    var3 = var14;
                }
            }
            const var15 = (var13 >>> 3) & 3;
            if (var12 === AnimTransformType.field_1221) {
                var1 = (-var1 << 2) & 16383;
                var2 = (var2 << 2) & 16383;
                var3 = (var3 << 2) & 16383;
            } else if (var12 === AnimTransformType.field_1227) {
                var1 = -var1 / 8;
                var2 = var2 / 8;
                var3 = var3 / 8;
            } else if (var12 === AnimTransformType.field_1220 || var12 === AnimTransformType.field_1219) {
                var2 = -var2;
            }

            let var16 = -1;
            if (var12 === AnimTransformType.field_1220 || var12 === AnimTransformType.field_1221 || var12 === AnimTransformType.field_1222) {
                if (var9 > var10) {
                    var16 = var9;
                    var10 = var9;
                }
            } else if (var12 === AnimTransformType.field_1223) {
                this.modifiesAlpha = true;
            } else if (var12 === AnimTransformType.field_1225) {
                this.modifiesColour = true;
            } else if (var12 === AnimTransformType.field_1227 || var12 === AnimTransformType.field_1228 || var12 === AnimTransformType.field_1226) {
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
        throw new Error('674 ');
    }
};
