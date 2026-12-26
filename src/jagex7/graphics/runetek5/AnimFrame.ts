import { Packet } from '../../bytepacking/Packet';
import { AnimBase } from './AnimBase';
import { AnimTransformType } from './AnimTransformType';

// 858 obf: bootstrap.bns.a
let method_3476: (this: AnimFrame, arg0: unknown, arg1: Packet) => void;

// 858 obf: bootstrap.bns
export class AnimFrame {
    // 858 obf: bootstrap.bns._ckh
    base!: AnimBase;
    // 858 obf: bootstrap.bns._ckb
    transformCount: number;
    // 858 obf: bootstrap.bns._ckc
    transformData: Int32Array | undefined;
    // 858 obf: bootstrap.bns._bwo
    modifiesAlpha: boolean;
    // 858 obf: bootstrap.bns._ckd
    modifiesColour: boolean;
    // 858 obf: bootstrap.bns._ckf
    modifiesBillboard: boolean;

    // 858 obf: bootstrap.bns.<init>
    constructor(
        arg0: unknown,
        arg1: Packet,
        arg2?: {
            // 858 obf: bootstrap._ckw
            animationBase: unknown;
            // 858 obf: bootstrap._ckb
            transformCount: number;
            // 858 obf: bootstrap._ckc
            transformData: Int32Array;
            // 858 obf: bootstrap._cky
            frameModifiesAlpha: boolean;
            // 858 obf: bootstrap._ckz
            frameModifiesColour: boolean;
            // 858 obf: bootstrap._ckf
            modifiesBillboard: boolean;
        }
    );
    // 858 obf: bootstrap.bns.<init>
    constructor(
        arg0?: unknown,
        arg1?: Packet,
        arg2?: {
            // 858 obf: bootstrap._ckw
            animationBase: unknown;
            // 858 obf: bootstrap._ckb
            transformCount: number;
            // 858 obf: bootstrap._ckc
            transformData: Int32Array;
            // 858 obf: bootstrap._cky
            frameModifiesAlpha: boolean;
            // 858 obf: bootstrap._ckz
            frameModifiesColour: boolean;
            // 858 obf: bootstrap._ckf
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
                throw new Error('904 ');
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
            method_3476.call(this, arg0, arg1);
        }
    }

    // 858 obf: bootstrap.bns._ckj
    getBase(): AnimBase {
        return this.base;
    }

    // 858 obf: bootstrap.bns._blr
    isModifiesAlpha(): boolean {
        return this.modifiesAlpha;
    }

    // 858 obf: bootstrap.bns._ckl
    getTransformCount(): number {
        return this.transformData!.length / 6;
    }

    // 858 obf: bootstrap.bns._ckm
    getTransformIndex(arg0: number): number {
        return this.transformData![arg0 * 6 + 0];
    }

    // 858 obf: bootstrap.bns._cko
    getTransformX(arg0: number): number {
        return this.transformData![arg0 * 6 + 1];
    }

    // 858 obf: bootstrap.bns._ckp
    getTransformY(arg0: number): number {
        return this.transformData![arg0 * 6 + 2];
    }

    // 858 obf: bootstrap.bns._ckr
    getTransformZ(arg0: number): number {
        return this.transformData![arg0 * 6 + 3];
    }

    // 858 obf: bootstrap.bns._ckt
    getTransformTweenFlags(arg0: number): number {
        return this.transformData![arg0 * 6 + 4];
    }

    // 858 obf: bootstrap.bns._cku
    getTransformParentOrigin(arg0: number): number {
        return this.transformData![arg0 * 6 + 5];
    }

    // 858 obf: bootstrap.bns._bdb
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

// 858 obf: bootstrap.bns.a
method_3476 = function initializeAnimFrame(this: AnimFrame, arg0: unknown, arg1: Packet): void {
    let var1: number;
    let var2: number;
    let var3: number;

    this.base = arg0 as AnimBase;
    const var4 = arg1.g1();
    const var5 = arg1.g2();
    const var6 = arg1.g2();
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
        const var12 = this.base.getTransformType(var11);
        if (var12 === AnimTransformType.ORIGIN) {
            var9 = var11;
        }
        const var13 = arg1.g1();
        if (var13 > 0) {
            if (var12 === AnimTransformType.ORIGIN) {
                var10 = var11;
            }
            let var14 = 0;

            if (var12 === AnimTransformType.SCALE || var12 === AnimTransformType.BILLBOARD_SCALE) {
                var14 = 128;
            }
            if (var4 >= 2 && var12 === AnimTransformType.COLOUR) {
                if ((var13 & 1) !== 0) {
                    var8.gSmart1or2s();
                    var1 = var8.gSmart1or2s();
                } else {
                    var1 = var14;
                }
                if ((var13 & 2) !== 0) {
                    var8.gSmart1or2s();
                    var2 = var8.gSmart1or2s();
                } else {
                    var2 = var14;
                }
                if ((var13 & 4) !== 0) {
                    var8.gSmart1or2s();
                    var3 = var8.gSmart1or2s();
                } else {
                    var3 = var14;
                }
            } else {
                if ((var13 & 1) !== 0) {
                    var1 = var8.gSmart1or2s();
                } else {
                    var1 = var14;
                }
                if ((var13 & 2) !== 0) {
                    var2 = var8.gSmart1or2s();
                } else {
                    var2 = var14;
                }
                if ((var13 & 4) !== 0) {
                    var3 = var8.gSmart1or2s();
                } else {
                    var3 = var14;
                }
            }
            const var15 = (var13 >>> 3) & 3;
            if (var12 === AnimTransformType.ROTATE$0) {
                var1 = (-var1 << 2) & 16383;
                var2 = (var2 << 2) & 16383;
                var3 = (var3 << 2) & 16383;
            } else if (var12 === AnimTransformType.BILLBOARD_ROTATE) {
                var1 = -var1 / 8;
                var2 = var2 / 8;
                var3 = var3 / 8;
            } else if (var12 === AnimTransformType.TRANSLATE || var12 === AnimTransformType.ORIGIN) {
                var2 = -var2;
            }

            let var16 = -1;
            if (var12 === AnimTransformType.TRANSLATE || var12 === AnimTransformType.ROTATE$0 || var12 === AnimTransformType.SCALE) {
                if (var9 > var10) {
                    var16 = var9;
                    var10 = var9;
                }
            } else if (var12 === AnimTransformType.TRANSPARENCY) {
                this.modifiesAlpha = true;
            } else if (var12 === AnimTransformType.COLOUR) {
                this.modifiesColour = true;
            } else if (var12 === AnimTransformType.BILLBOARD_ROTATE || var12 === AnimTransformType.BILLBOARD_SCALE || var12 === AnimTransformType.BILLBOARD_TRANSLATE) {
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
        throw new Error('905 ');
    }
};
