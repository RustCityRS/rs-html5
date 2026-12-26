import type { class_2 } from '../../../unidentified/class_2';
import type { AnimationFrameRT7 } from '../../../graphics/runetek7/animation/AnimationFrameRT7';
import { AnimationConstants } from '../../../graphics/runetek7/animation/AnimationConstants';

// 854 obf: bootstrap.bbt.d
type AnimationBlenderDInstance = AnimationBlenderDInstanceImpl;
// 854 obf: bootstrap.bbt.b
let method_4624: (arg0: number[], arg1: number[], arg2: number[]) => void;
// 854 obf: bootstrap.bbt.c
let method_4625: (arg0: number[], arg1: number[], arg2: number[]) => void;

// 854 obf: bootstrap.bbt
export class AnimationBlender {
    // 854 obf: bootstrap.bbt._bvr
    field_816:
        | {
              method_939: () => number[];
              method_942: () => boolean;
              method_940: () => Float32Array<ArrayBufferLike>;
              method_941: () => Float32Array<ArrayBufferLike>;
          }
        | undefined;
    // 854 obf: bootstrap.bbt._ghb
    private field_1649: AnimationBlenderDInstance[];
    // 854 obf: bootstrap.bbt._bvw
    modifiesAlpha: boolean;
    // 854 obf: bootstrap.bbt._ghd
    private field_1650: boolean;
    // 854 obf: bootstrap.bbt._ghf
    field_1644!: number;

    // 854 obf: bootstrap.bbt.<init>
    constructor() {
        this.field_816 = undefined;
        this.field_1649 = new Array<AnimationBlenderDInstance>(0);
        this.modifiesAlpha = false;
        this.field_1650 = false;
    }

    // 854 obf: bootstrap.bbt._bkw
    method_729(): boolean {
        return this.modifiesAlpha;
    }

    // 854 obf: bootstrap.bbt._czm
    method_131(): void {
        this.field_816 = undefined;
        this.field_1644 = -1;
        this.field_1649 = new Array<AnimationBlenderDInstance>(0);
        this.modifiesAlpha = false;
        this.field_1650 = false;
    }

    // 854 obf: bootstrap.bbt._ghg
    method_683(
        arg0:
            | {
                  method_939: () => number[];
                  method_942: () => boolean;
                  method_940: () => Float32Array<ArrayBufferLike>;
                  method_941: () => Float32Array<ArrayBufferLike>;
              }
            | undefined,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: AnimationFrameRT7 | null,
        arg5: AnimationFrameRT7 | null,
        arg6: boolean,
        arg7?: class_2
    ): void {
        this.field_816 = arg0;
        this.modifiesAlpha = arg6;
        let var1 = 0;
        let var2 = undefined;
        if (arg7 !== undefined) {
            var1 = arg7.method_1583();
            var2 = arg7.method_1584();
        }
        if (this.field_1649[var1] === undefined) {
            this.field_1649[var1] = new AnimationBlenderDInstanceImpl(arg1, arg2, arg3, arg4, arg5, var2);
        } else {
            this.field_1649[var1].method_683(arg1, arg2, arg3, arg4, arg5, var2);
        }
        if (var2 !== undefined) {
            this.field_1650 = true;
        }
    }

    // 854 obf: bootstrap.bbt._ghi
    method_734(arg0: number[], arg1: number, arg2: number[]): number[] {
        let var1: number;

        const var2 = this.field_816!.method_939();
        if (this.field_1650) {
            for (let var3 = 0; var3 < arg2.length; var3++) {
                arg2[var3] = var2[var3];
            }
        }
        for (let var4 = 0; var4 < this.field_1649.length; var4++) {
            const var5 = this.field_1649[var4];
            if (var5 === undefined) {
                continue;
            }
            if (var5.field_1644 < 0 || (var5.field_1647 === null && var5.field_1646 === null)) {
                if (arg0 !== null) {
                    for (arg1 = 0; arg1 < arg0.length; arg1++) {
                        if (arg0[arg1] === undefined) {
                            continue;
                        }
                        let var6 = 1;
                        if (var5.field_1648 !== undefined) {
                            var6 = (var5.field_1648 as ({} | null) & number[])[arg1];
                        }
                        const var7 = arg0[arg1] * 12;
                        for (let var8 = 0; var8 < 12; var8++) {
                            arg2[var7 + var8] = arg2[var7 + var8] * (1 - var6) + var2[arg1 * 12 + var8] * var6;
                        }
                    }
                } else {
                    let var9 = 1;
                    if (var5.field_1648 !== undefined) {
                        var9 = (var5.field_1648 as ({} | null) & number[])[arg1];
                    }
                    for (let var10 = 0; var10 < 12; var10++) {
                        arg2[var10] = arg2[var10] * (1 - var9) + var2[var10] * var9;
                    }
                }
            } else if (var5.field_1647 === null) {
                (var5.field_1646 as { method_785: (arg0: number[], arg1: number, arg2: number[], arg3: unknown) => void }).method_785(
                    arg0,
                    arg1,
                    arg2,
                    var5.field_1648
                );
            } else if (var5.field_1646 === null) {
                (
                    var5.field_1647 as ({} | undefined) & {
                        method_785: (arg0: number[], arg1: number, arg2: number[], arg3: unknown) => void;
                    }
                ).method_785(arg0, arg1, arg2, var5.field_1648);
            } else if (!this.field_816!.method_942() || var5.field_1645 === var5.field_1644) {
                (
                    var5.field_1646 as ({} | undefined) & {
                        method_785: (arg0: number[], arg1: number, arg2: number[], arg3: unknown) => void;
                    }
                ).method_785(arg0, arg1, arg2, var5.field_1648);
            } else {
                const var11 = (var5.field_1646 as ({} | undefined) & { method_781: () => unknown }).method_781();

                if ((var11 as number) > var5.field_1645) {
                    var1 = (var11 as number) - var5.field_1645;
                } else {
                    var1 = var5.field_815 - var5.field_1645;
                }
                const var12 = var5.field_1644 - var5.field_1645;
                const var13 = var12 / var1;
                (
                    var5.field_1646 as ({} | undefined) & {
                        method_786: (
                            arg0: {} | undefined,
                            arg1: number,
                            arg2: number[],
                            arg3: number,
                            arg4: number[],
                            arg5: unknown
                        ) => void;
                    }
                ).method_786(var5.field_1647, var13, arg0, arg1, arg2, var5.field_1648);
            }
        }
        return arg2;
    }

    // 854 obf: bootstrap.bbt._ghj
    method_735(arg0: number[], arg1: number[]): unknown {
        let var1: number;

        for (let var2 = 0; var2 < this.field_1649.length; var2++) {
            const var3 = this.field_1649[var2];
            if (var3 === undefined) {
                continue;
            }
            if (var3.field_1644 < 0 || (var3.field_1647 === null && var3.field_1646 === null)) {
                return this.field_816!.method_940();
            }
            if (var3.field_1647 === null) {
                (method_4624 as ((arg0_2: unknown, arg1_2: typeof arg0, arg2: typeof arg1, arg3: unknown) => void) & typeof method_4624)(
                    (var3.field_1646 as { method_735: () => number[] }).method_735(),
                    arg0,
                    arg1,
                    var3.field_1648
                );
            } else if (var3.field_1646 === null) {
                (method_4624 as ((arg0_2: unknown, arg1_2: typeof arg0, arg2: typeof arg1, arg3: unknown) => void) & typeof method_4624)(
                    (var3.field_1647 as ({} | undefined) & { method_735: () => number[] }).method_735(),
                    arg0,
                    arg1,
                    var3.field_1648
                );
            } else {
                const var4 = (var3.field_1646 as ({} | undefined) & { method_735: () => unknown }).method_735();
                if (!this.field_816!.method_942() || var3.field_1645 === var3.field_1644) {
                    (
                        method_4624 as ((arg0_2: unknown, arg1_2: typeof arg0, arg2: typeof arg1, arg3: unknown) => void) &
                            typeof method_4624
                    )(var4, arg0, arg1, var3.field_1648);
                } else {
                    const var5 = (var3.field_1646 as ({} | undefined) & { method_783: () => unknown }).method_783();
                    const var6 = (var3.field_1647 as ({} | undefined) & { method_735: () => unknown }).method_735();
                    const var7 = (var3.field_1647 as ({} | undefined) & { method_783: () => unknown }).method_783();
                    const var8 = (var3.field_1646 as ({} | undefined) & { method_781: () => unknown }).method_781();

                    if ((var8 as number) > var3.field_1645) {
                        var1 = (var8 as number) - var3.field_1645;
                    } else {
                        var1 = var3.field_815 - var3.field_1645;
                    }
                    const var9 = var3.field_1644 - var3.field_1645;
                    const var10 = var9 / var1;
                    for (let var11 = 0; var11 < 4; var11++) {
                        arg1[var11] = AnimationConstants.field_350[var11];
                    }
                    for (let var12 = 0; var12 < arg0.length; var12++) {
                        if (arg0[var12] !== undefined) {
                            const var13 = arg0[var12] * 4;
                            if (var13 === 0) {
                                throw new Error('1201 ');
                            }
                            let var14 = var4;
                            if (var12 * 4 >= (var4 as { length: number }).length) {
                                var14 = AnimationConstants.field_364;
                            }
                            let var15 = var6;
                            if (var12 * 4 >= (var6 as { length: number }).length) {
                                var15 = AnimationConstants.field_364;
                            }
                            if ((var5 !== null && ((var5 as typeof var5 & number[])[var12] & AnimationConstants.field_361) !== 0) || (var7 !== null && ((var7 as typeof var7 & number[])[var12] & AnimationConstants.field_360) !== 0)) {
                                for (let var16 = 0; var16 < 4; var16++) {
                                    arg1[var13 + var16] = (var14 as number[])[var12 * 4 + var16];
                                }
                            } else {
                                for (let var17 = 0; var17 < 4; var17++) {
                                    arg1[var13 + var17] =
                                        (var14 as number[])[var12 * 4 + var17] +
                                        ((var15 as number[])[var12 * 4 + var17] - (var14 as number[])[var12 * 4 + var17]) * var10;
                                }
                            }
                        }
                    }
                }
            }
        }
        return arg1;
    }

    // 854 obf: bootstrap.bbt._ghm
    method_888(arg0: number[], arg1: number[]): unknown {
        let var1: number;

        for (let var2 = 0; var2 < this.field_1649.length; var2++) {
            const var3 = this.field_1649[var2];
            if (var3 === undefined) {
                continue;
            }
            if (var3.field_1644 < 0 || (var3.field_1647 === null && var3.field_1646 === null)) {
                return this.field_816!.method_941();
            }
            if (var3.field_1647 === null) {
                (method_4625 as ((arg0_2: unknown, arg1_2: typeof arg0, arg2: typeof arg1, arg3: unknown) => void) & typeof method_4625)(
                    (var3.field_1646 as { method_782: () => number[] }).method_782(),
                    arg0,
                    arg1,
                    var3.field_1648
                );
            } else if (var3.field_1646 === null) {
                (method_4625 as ((arg0_2: unknown, arg1_2: typeof arg0, arg2: typeof arg1, arg3: unknown) => void) & typeof method_4625)(
                    (var3.field_1647 as ({} | undefined) & { method_782: () => number[] }).method_782(),
                    arg0,
                    arg1,
                    var3.field_1648
                );
            } else {
                const var4 = (var3.field_1646 as ({} | undefined) & { method_782: () => unknown }).method_782();
                if (!this.field_816!.method_942() || var3.field_1645 === var3.field_1644) {
                    (
                        method_4625 as ((arg0_2: unknown, arg1_2: typeof arg0, arg2: typeof arg1, arg3: unknown) => void) &
                            typeof method_4625
                    )(var4, arg0, arg1, var3.field_1648);
                } else {
                    const var5 = (var3.field_1646 as ({} | undefined) & { method_784: () => unknown }).method_784();
                    const var6 = (var3.field_1647 as ({} | undefined) & { method_782: () => unknown }).method_782();
                    const var7 = (var3.field_1647 as ({} | undefined) & { method_784: () => unknown }).method_784();
                    const var8 = (var3.field_1646 as ({} | undefined) & { method_781: () => unknown }).method_781();

                    if ((var8 as number) > var3.field_1645) {
                        var1 = (var8 as number) - var3.field_1645;
                    } else {
                        var1 = var3.field_815 - var3.field_1645;
                    }
                    const var9 = var3.field_1644 - var3.field_1645;
                    const var10 = var9 / var1;
                    const var11 = AnimationConstants.field_351;
                    for (let var12 = 0; var12 < var11; var12++) {
                        arg1[var12] = AnimationConstants.field_352[var12];
                    }
                    for (let var13 = 0; var13 < arg0.length; var13++) {
                        if (arg0[var13] !== undefined) {
                            const var14 = arg0[var13] * var11;
                            if (var14 === 0) {
                                throw new Error('1203 ');
                            }
                            let var15 = var4;
                            if (var13 * var11 >= (var4 as { length: number }).length) {
                                var15 = AnimationConstants.field_365;
                            }
                            let var16 = var6;
                            if (var13 * var11 >= (var6 as { length: number }).length) {
                                var16 = AnimationConstants.field_365;
                            }
                            if ((var5 !== null && ((var5 as typeof var5 & number[])[var13] & AnimationConstants.field_361) !== 0) || (var7 !== null && ((var7 as typeof var7 & number[])[var13] & AnimationConstants.field_360) !== 0)) {
                                for (let var17 = 0; var17 < var11; var17++) {
                                    arg1[var14 + var17] = (var15 as number[])[var13 * var11 + var17];
                                }
                            } else {
                                for (let var18 = 0; var18 < var11; var18++) {
                                    arg1[var14 + var18] =
                                        (var15 as number[])[var13 * var11 + var18] +
                                        ((var16 as number[])[var13 * var11 + var18] - (var15 as number[])[var13 * var11 + var18]) * var10;
                                }
                            }
                        }
                    }
                }
            }
        }
        return arg1;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 854 obf: bootstrap.bbt.b
method_4624 = (arg0: number[], arg1: number[], arg2: number[]): void => {
    for (let var1 = 0; var1 < 4; var1++) {
        arg2[var1] = AnimationConstants.field_350[var1];
    }
    for (let var2 = 0; var2 < arg1.length; var2++) {
        if (arg1[var2] !== undefined) {
            const var3 = arg1[var2] * 4;
            if (var3 === 0) {
                throw new Error('1202 ');
            }
            let var4: number[] | Float32Array<ArrayBufferLike> = arg0;
            if (var2 * 4 >= arg0.length) {
                var4 = AnimationConstants.field_364;
            }
            for (let var5 = 0; var5 < 4; var5++) {
                arg2[var3 + var5] = var4[var2 * 4 + var5];
            }
        }
    }
};

// 854 obf: bootstrap.bbt.c
method_4625 = (arg0: number[], arg1: number[], arg2: number[]): void => {
    const var1 = AnimationConstants.field_351;
    for (let var2 = 0; var2 < var1; var2++) {
        arg2[var2] = AnimationConstants.field_352[var2];
    }
    for (let var3 = 0; var3 < arg1.length; var3++) {
        if (arg1[var3] !== undefined) {
            const var4 = arg1[var3] * var1;
            if (var4 === 0) {
                throw new Error('1204 ');
            }
            let var5: number[] | Float32Array<ArrayBufferLike> = arg0;
            if (var3 * var1 >= arg0.length) {
                var5 = AnimationConstants.field_365;
            }
            for (let var6 = 0; var6 < var1; var6++) {
                arg2[var4 + var6] = var5[var3 * var1 + var6];
            }
        }
    }
};
// 854 obf: bootstrap.bbt.d
class AnimationBlenderDInstanceImpl {
    // 854 obf: bootstrap.bbt.d._ghf
    field_1644: number;
    // 854 obf: bootstrap.bbt.d._ghp
    field_1645: number;
    // 854 obf: bootstrap.bbt.d._bvu
    field_815: number;
    // 854 obf: bootstrap.bbt.d._ghq
    field_1646: unknown;
    // 854 obf: bootstrap.bbt.d._ghs
    field_1647: unknown;
    // 854 obf: bootstrap.bbt.d._ccj
    field_1648: unknown;

    // 854 obf: bootstrap.bbt.d.<init>
    constructor(arg0: number, arg1: number, arg2: number, arg3: AnimationFrameRT7 | null, arg4: AnimationFrameRT7 | null, arg5: unknown) {
        this.field_1644 = arg0;
        this.field_1645 = arg1;
        this.field_815 = arg1;
        this.field_1646 = arg3;
        this.field_1647 = arg4;
        this.field_1648 = arg5;
    }

    // 854 obf: bootstrap.bbt.d._ghg
    method_683(
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: AnimationFrameRT7 | null,
        arg4: AnimationFrameRT7 | null,
        arg5: unknown
    ): void {
        this.field_1644 = arg0;
        this.field_1645 = arg1;
        this.field_815 = arg1;
        this.field_1646 = arg3;
        this.field_1647 = arg4;
        this.field_1648 = arg5;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
