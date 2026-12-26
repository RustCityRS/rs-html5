import { Packet } from '../../bytepacking/Packet';
import { AnimBase } from './AnimBase';
import { AnimTransformType } from './AnimTransformType';

// 789 obf: bootstrap.bqq.a
let method_5068: (this: AnimFrame, arg0: unknown, arg1: Packet) => void;

// 789 obf: bootstrap.bqq
export class AnimFrame {
    // 789 obf: bootstrap.bqq._ciw
    field_4001!: AnimBase;
    // 789 obf: bootstrap.bqq._ciq
    transformCount: number;
    // 789 obf: bootstrap.bqq._cis
    transformData: Int32Array | undefined;
    // 789 obf: bootstrap.bqq._bvt
    modifiesAlpha: boolean;
    // 789 obf: bootstrap.bqq._cit
    modifiesColour: boolean;
    // 789 obf: bootstrap.bqq._ciu
    modifiesBillboard: boolean;

    // 789 obf: bootstrap.bqq.<init>
    constructor(
        arg0: unknown,
        arg1: Packet,
        arg2?: {
            // 789 obf: bootstrap._cjk
            animationBase: unknown;
            // 789 obf: bootstrap._ciq
            transformCount: number;
            // 789 obf: bootstrap._cis
            transformData: Int32Array;
            // 789 obf: bootstrap._cjl
            frameModifiesAlpha: boolean;
            // 789 obf: bootstrap._cjn
            frameModifiesColour: boolean;
            // 789 obf: bootstrap._ciu
            modifiesBillboard: boolean;
        }
    );
    // 789 obf: bootstrap.bqq.<init>
    constructor(
        arg0?: unknown,
        arg1?: Packet,
        arg2?: {
            // 789 obf: bootstrap._cjk
            animationBase: unknown;
            // 789 obf: bootstrap._ciq
            transformCount: number;
            // 789 obf: bootstrap._cis
            transformData: Int32Array;
            // 789 obf: bootstrap._cjl
            frameModifiesAlpha: boolean;
            // 789 obf: bootstrap._cjn
            frameModifiesColour: boolean;
            // 789 obf: bootstrap._ciu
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
                throw new Error('487 ');
            } else {
                this.field_4001 = new (AnimBase as (new (arg0: undefined, arg1: undefined, arg2: unknown) => AnimBase) & typeof AnimBase)(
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
            method_5068.call(this, arg0, arg1);
        }
    }

    // 789 obf: bootstrap.bqq._cix
    method_1104(): AnimBase {
        return this.field_4001;
    }

    // 789 obf: bootstrap.bqq._bkn
    method_977(): boolean {
        return this.modifiesAlpha;
    }

    // 789 obf: bootstrap.bqq._ciz
    getTransformCount(): number {
        return this.transformData!.length / 6;
    }

    // 789 obf: bootstrap.bqq._cjb
    method_1107(arg0: number): number {
        return this.transformData![arg0 * 6 + 0];
    }

    // 789 obf: bootstrap.bqq._cjc
    method_1109(arg0: number): number {
        return this.transformData![arg0 * 6 + 1];
    }

    // 789 obf: bootstrap.bqq._cjd
    method_1110(arg0: number): number {
        return this.transformData![arg0 * 6 + 2];
    }

    // 789 obf: bootstrap.bqq._cjf
    method_1111(arg0: number): number {
        return this.transformData![arg0 * 6 + 3];
    }

    // 789 obf: bootstrap.bqq._cjh
    method_1112(arg0: number): number {
        return this.transformData![arg0 * 6 + 4];
    }

    // 789 obf: bootstrap.bqq._cjj
    method_1108(arg0: number): number {
        return this.transformData![arg0 * 6 + 5];
    }

    // 789 obf: bootstrap.bqq._bch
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
            animationBase: this.field_4001.serialize(),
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

// 789 obf: bootstrap.bqq.a
method_5068 = function initializeAnimFrame(this: AnimFrame, arg0: unknown, arg1: Packet): void {
    let var1: number;
    let var2: number;
    let var3: number;

    this.field_4001 = arg0 as AnimBase;
    const var4 = arg1.g1();
    const var5 = arg1.method_46();
    const var6 = arg1.method_46();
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
        const var12 = this.field_4001.method_1105(var11);
        if (var12 === AnimTransformType.field_1184) {
            var9 = var11;
        }
        const var13 = arg1.g1();
        if (var13 > 0) {
            if (var12 === AnimTransformType.field_1184) {
                var10 = var11;
            }
            let var14 = 0;

            if (var12 === AnimTransformType.field_1187 || var12 === AnimTransformType.field_1193) {
                var14 = 128;
            }
            if (var4 >= 2 && var12 === AnimTransformType.field_1190) {
                if ((var13 & 1) !== 0) {
                    var8.method_298();
                    var1 = var8.method_298();
                } else {
                    var1 = var14;
                }
                if ((var13 & 2) !== 0) {
                    var8.method_298();
                    var2 = var8.method_298();
                } else {
                    var2 = var14;
                }
                if ((var13 & 4) !== 0) {
                    var8.method_298();
                    var3 = var8.method_298();
                } else {
                    var3 = var14;
                }
            } else {
                if ((var13 & 1) !== 0) {
                    var1 = var8.method_298();
                } else {
                    var1 = var14;
                }
                if ((var13 & 2) !== 0) {
                    var2 = var8.method_298();
                } else {
                    var2 = var14;
                }
                if ((var13 & 4) !== 0) {
                    var3 = var8.method_298();
                } else {
                    var3 = var14;
                }
            }
            const var15 = (var13 >>> 3) & 3;
            if (var12 === AnimTransformType.field_1186) {
                var1 = (-var1 << 2) & 16383;
                var2 = (var2 << 2) & 16383;
                var3 = (var3 << 2) & 16383;
            } else if (var12 === AnimTransformType.field_1192) {
                var1 = -var1 / 8;
                var2 = var2 / 8;
                var3 = var3 / 8;
            } else if (var12 === AnimTransformType.field_1185 || var12 === AnimTransformType.field_1184) {
                var2 = -var2;
            }

            let var16 = -1;
            if (var12 === AnimTransformType.field_1185 || var12 === AnimTransformType.field_1186 || var12 === AnimTransformType.field_1187) {
                if (var9 > var10) {
                    var16 = var9;
                    var10 = var9;
                }
            } else if (var12 === AnimTransformType.field_1188) {
                this.modifiesAlpha = true;
            } else if (var12 === AnimTransformType.field_1190) {
                this.modifiesColour = true;
            } else if (var12 === AnimTransformType.field_1192 || var12 === AnimTransformType.field_1193 || var12 === AnimTransformType.field_1191) {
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
        throw new Error('488 ');
    }
};
