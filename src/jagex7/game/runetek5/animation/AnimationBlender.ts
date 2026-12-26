import type { class_13 } from '../../../unidentified/class_13';
import type { AnimationFrameRT7 } from '../../../graphics/runetek7/animation/AnimationFrameRT7';
import { AnimationConstants } from '../../../graphics/runetek7/animation/AnimationConstants';

// 831 obf: bootstrap.ql.d
type AnimationBlenderDInstance = AnimationBlenderDInstanceImpl;
// 831 obf: bootstrap.ql.b
let method_4494: (arg0: number[], arg1: number[], arg2: number[]) => void;
// 831 obf: bootstrap.ql.c
let method_4495: (arg0: number[], arg1: number[], arg2: number[]) => void;

// 831 obf: bootstrap.ql
export class AnimationBlender {
    // 831 obf: bootstrap.ql._bwh
    field_1525:
        | {
              method_1091: () => number[];
              method_1094: () => boolean;
              method_1092: () => Float32Array<ArrayBufferLike>;
              method_1093: () => Float32Array<ArrayBufferLike>;
          }
        | undefined;
    // 831 obf: bootstrap.ql._giy
    private field_1654: AnimationBlenderDInstance[];
    // 831 obf: bootstrap.ql._bwl
    modifiesAlpha: boolean;
    // 831 obf: bootstrap.ql._gja
    private field_1655: boolean;
    // 831 obf: bootstrap.ql._gjc
    field_1650!: number;

    // 831 obf: bootstrap.ql.<init>
    constructor() {
        this.field_1525 = undefined;
        this.field_1654 = new Array<AnimationBlenderDInstance>(0);
        this.modifiesAlpha = false;
        this.field_1655 = false;
    }

    // 831 obf: bootstrap.ql._blr
    method_651(): boolean {
        return this.modifiesAlpha;
    }

    // 831 obf: bootstrap.ql._cze
    method_363(): void {
        this.field_1525 = undefined;
        this.field_1650 = -1;
        this.field_1654 = new Array<AnimationBlenderDInstance>(0);
        this.modifiesAlpha = false;
        this.field_1655 = false;
    }

    // 831 obf: bootstrap.ql._gje
    method_499(
        arg0:
            | {
                  method_1091: () => number[];
                  method_1094: () => boolean;
                  method_1092: () => Float32Array<ArrayBufferLike>;
                  method_1093: () => Float32Array<ArrayBufferLike>;
              }
            | undefined,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: AnimationFrameRT7 | null,
        arg5: AnimationFrameRT7 | null,
        arg6: boolean,
        arg7?: class_13
    ): void {
        this.field_1525 = arg0;
        this.modifiesAlpha = arg6;
        let var1 = 0;
        let var2 = undefined;
        if (arg7 !== undefined) {
            var1 = arg7.method_1186();
            var2 = arg7.method_1187();
        }
        if (this.field_1654[var1] === undefined) {
            this.field_1654[var1] = new AnimationBlenderDInstanceImpl(arg1, arg2, arg3, arg4, arg5, var2);
        } else {
            this.field_1654[var1].method_499(arg1, arg2, arg3, arg4, arg5, var2);
        }
        if (var2 !== undefined) {
            this.field_1655 = true;
        }
    }

    // 831 obf: bootstrap.ql._gjf
    method_627(arg0: number[], arg1: number, arg2: number[]): number[] {
        let var1: number;

        const var2 = this.field_1525!.method_1091();
        if (this.field_1655) {
            for (let var3 = 0; var3 < arg2.length; var3++) {
                arg2[var3] = var2[var3];
            }
        }
        for (let var4 = 0; var4 < this.field_1654.length; var4++) {
            const var5 = this.field_1654[var4];
            if (var5 === undefined) {
                continue;
            }
            if (var5.field_1650 < 0 || (var5.field_1653 === null && var5.field_1652 === null)) {
                if (arg0 !== null) {
                    for (arg1 = 0; arg1 < arg0.length; arg1++) {
                        if (arg0[arg1] === undefined) {
                            continue;
                        }
                        let var6 = 1;
                        if (var5.field_1618 !== undefined) {
                            var6 = (var5.field_1618 as ({} | null) & number[])[arg1];
                        }
                        const var7 = arg0[arg1] * 12;
                        for (let var8 = 0; var8 < 12; var8++) {
                            arg2[var7 + var8] = arg2[var7 + var8] * (1 - var6) + var2[arg1 * 12 + var8] * var6;
                        }
                    }
                } else {
                    let var9 = 1;
                    if (var5.field_1618 !== undefined) {
                        var9 = (var5.field_1618 as ({} | null) & number[])[arg1];
                    }
                    for (let var10 = 0; var10 < 12; var10++) {
                        arg2[var10] = arg2[var10] * (1 - var9) + var2[var10] * var9;
                    }
                }
            } else if (var5.field_1653 === null) {
                (var5.field_1652 as { method_654: (arg0: number[], arg1: number, arg2: number[], arg3: unknown) => void }).method_654(
                    arg0,
                    arg1,
                    arg2,
                    var5.field_1618
                );
            } else if (var5.field_1652 === null) {
                (
                    var5.field_1653 as ({} | undefined) & {
                        method_654: (arg0: number[], arg1: number, arg2: number[], arg3: unknown) => void;
                    }
                ).method_654(arg0, arg1, arg2, var5.field_1618);
            } else if (!this.field_1525!.method_1094() || var5.field_1651 === var5.field_1650) {
                (
                    var5.field_1652 as ({} | undefined) & {
                        method_654: (arg0: number[], arg1: number, arg2: number[], arg3: unknown) => void;
                    }
                ).method_654(arg0, arg1, arg2, var5.field_1618);
            } else {
                const var11 = (var5.field_1652 as ({} | undefined) & { method_648: () => unknown }).method_648();

                if ((var11 as number) > var5.field_1651) {
                    var1 = (var11 as number) - var5.field_1651;
                } else {
                    var1 = var5.field_1524 - var5.field_1651;
                }
                const var12 = var5.field_1650 - var5.field_1651;
                const var13 = var12 / var1;
                (
                    var5.field_1652 as ({} | undefined) & {
                        method_655: (
                            arg0: {} | undefined,
                            arg1: number,
                            arg2: number[],
                            arg3: number,
                            arg4: number[],
                            arg5: unknown
                        ) => void;
                    }
                ).method_655(var5.field_1653, var13, arg0, arg1, arg2, var5.field_1618);
            }
        }
        return arg2;
    }

    // 831 obf: bootstrap.ql._gjh
    method_649(arg0: number[], arg1: number[]): unknown {
        let var1: number;

        for (let var2 = 0; var2 < this.field_1654.length; var2++) {
            const var3 = this.field_1654[var2];
            if (var3 === undefined) {
                continue;
            }
            if (var3.field_1650 < 0 || (var3.field_1653 === null && var3.field_1652 === null)) {
                return this.field_1525!.method_1092();
            }
            if (var3.field_1653 === null) {
                (method_4494 as ((arg0_2: unknown, arg1_2: typeof arg0, arg2: typeof arg1, arg3: unknown) => void) & typeof method_4494)(
                    (var3.field_1652 as { method_649: () => number[] }).method_649(),
                    arg0,
                    arg1,
                    var3.field_1618
                );
            } else if (var3.field_1652 === null) {
                (method_4494 as ((arg0_2: unknown, arg1_2: typeof arg0, arg2: typeof arg1, arg3: unknown) => void) & typeof method_4494)(
                    (var3.field_1653 as ({} | undefined) & { method_649: () => number[] }).method_649(),
                    arg0,
                    arg1,
                    var3.field_1618
                );
            } else {
                const var4 = (var3.field_1652 as ({} | undefined) & { method_649: () => unknown }).method_649();
                if (!this.field_1525!.method_1094() || var3.field_1651 === var3.field_1650) {
                    (
                        method_4494 as ((arg0_2: unknown, arg1_2: typeof arg0, arg2: typeof arg1, arg3: unknown) => void) &
                            typeof method_4494
                    )(var4, arg0, arg1, var3.field_1618);
                } else {
                    const var5 = (var3.field_1652 as ({} | undefined) & { method_652: () => unknown }).method_652();
                    const var6 = (var3.field_1653 as ({} | undefined) & { method_649: () => unknown }).method_649();
                    const var7 = (var3.field_1653 as ({} | undefined) & { method_652: () => unknown }).method_652();
                    const var8 = (var3.field_1652 as ({} | undefined) & { method_648: () => unknown }).method_648();

                    if ((var8 as number) > var3.field_1651) {
                        var1 = (var8 as number) - var3.field_1651;
                    } else {
                        var1 = var3.field_1524 - var3.field_1651;
                    }
                    const var9 = var3.field_1650 - var3.field_1651;
                    const var10 = var9 / var1;
                    for (let var11 = 0; var11 < 4; var11++) {
                        arg1[var11] = AnimationConstants.field_950[var11];
                    }
                    for (let var12 = 0; var12 < arg0.length; var12++) {
                        if (arg0[var12] !== undefined) {
                            const var13 = arg0[var12] * 4;
                            if (var13 === 0) {
                                throw new Error('201 ');
                            }
                            let var14 = var4;
                            if (var12 * 4 >= (var4 as { length: number }).length) {
                                var14 = AnimationConstants.field_964;
                            }
                            let var15 = var6;
                            if (var12 * 4 >= (var6 as { length: number }).length) {
                                var15 = AnimationConstants.field_964;
                            }
                            if ((var5 !== null && ((var5 as typeof var5 & number[])[var12] & AnimationConstants.field_961) !== 0) || (var7 !== null && ((var7 as typeof var7 & number[])[var12] & AnimationConstants.field_960) !== 0)) {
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

    // 831 obf: bootstrap.ql._gjk
    method_843(arg0: number[], arg1: number[]): unknown {
        let var1: number;

        for (let var2 = 0; var2 < this.field_1654.length; var2++) {
            const var3 = this.field_1654[var2];
            if (var3 === undefined) {
                continue;
            }
            if (var3.field_1650 < 0 || (var3.field_1653 === null && var3.field_1652 === null)) {
                return this.field_1525!.method_1093();
            }
            if (var3.field_1653 === null) {
                (method_4495 as ((arg0_2: unknown, arg1_2: typeof arg0, arg2: typeof arg1, arg3: unknown) => void) & typeof method_4495)(
                    (var3.field_1652 as { method_650: () => number[] }).method_650(),
                    arg0,
                    arg1,
                    var3.field_1618
                );
            } else if (var3.field_1652 === null) {
                (method_4495 as ((arg0_2: unknown, arg1_2: typeof arg0, arg2: typeof arg1, arg3: unknown) => void) & typeof method_4495)(
                    (var3.field_1653 as ({} | undefined) & { method_650: () => number[] }).method_650(),
                    arg0,
                    arg1,
                    var3.field_1618
                );
            } else {
                const var4 = (var3.field_1652 as ({} | undefined) & { method_650: () => unknown }).method_650();
                if (!this.field_1525!.method_1094() || var3.field_1651 === var3.field_1650) {
                    (
                        method_4495 as ((arg0_2: unknown, arg1_2: typeof arg0, arg2: typeof arg1, arg3: unknown) => void) &
                            typeof method_4495
                    )(var4, arg0, arg1, var3.field_1618);
                } else {
                    const var5 = (var3.field_1652 as ({} | undefined) & { method_653: () => unknown }).method_653();
                    const var6 = (var3.field_1653 as ({} | undefined) & { method_650: () => unknown }).method_650();
                    const var7 = (var3.field_1653 as ({} | undefined) & { method_653: () => unknown }).method_653();
                    const var8 = (var3.field_1652 as ({} | undefined) & { method_648: () => unknown }).method_648();

                    if ((var8 as number) > var3.field_1651) {
                        var1 = (var8 as number) - var3.field_1651;
                    } else {
                        var1 = var3.field_1524 - var3.field_1651;
                    }
                    const var9 = var3.field_1650 - var3.field_1651;
                    const var10 = var9 / var1;
                    const var11 = AnimationConstants.field_951;
                    for (let var12 = 0; var12 < var11; var12++) {
                        arg1[var12] = AnimationConstants.field_952[var12];
                    }
                    for (let var13 = 0; var13 < arg0.length; var13++) {
                        if (arg0[var13] !== undefined) {
                            const var14 = arg0[var13] * var11;
                            if (var14 === 0) {
                                throw new Error('203 ');
                            }
                            let var15 = var4;
                            if (var13 * var11 >= (var4 as { length: number }).length) {
                                var15 = AnimationConstants.field_965;
                            }
                            let var16 = var6;
                            if (var13 * var11 >= (var6 as { length: number }).length) {
                                var16 = AnimationConstants.field_965;
                            }
                            if ((var5 !== null && ((var5 as typeof var5 & number[])[var13] & AnimationConstants.field_961) !== 0) || (var7 !== null && ((var7 as typeof var7 & number[])[var13] & AnimationConstants.field_960) !== 0)) {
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

// 831 obf: bootstrap.ql.b
method_4494 = (arg0: number[], arg1: number[], arg2: number[]): void => {
    for (let var1 = 0; var1 < 4; var1++) {
        arg2[var1] = AnimationConstants.field_950[var1];
    }
    for (let var2 = 0; var2 < arg1.length; var2++) {
        if (arg1[var2] !== undefined) {
            const var3 = arg1[var2] * 4;
            if (var3 === 0) {
                throw new Error('202 ');
            }
            let var4: number[] | Float32Array<ArrayBufferLike> = arg0;
            if (var2 * 4 >= arg0.length) {
                var4 = AnimationConstants.field_964;
            }
            for (let var5 = 0; var5 < 4; var5++) {
                arg2[var3 + var5] = var4[var2 * 4 + var5];
            }
        }
    }
};

// 831 obf: bootstrap.ql.c
method_4495 = (arg0: number[], arg1: number[], arg2: number[]): void => {
    const var1 = AnimationConstants.field_951;
    for (let var2 = 0; var2 < var1; var2++) {
        arg2[var2] = AnimationConstants.field_952[var2];
    }
    for (let var3 = 0; var3 < arg1.length; var3++) {
        if (arg1[var3] !== undefined) {
            const var4 = arg1[var3] * var1;
            if (var4 === 0) {
                throw new Error('204 ');
            }
            let var5: number[] | Float32Array<ArrayBufferLike> = arg0;
            if (var3 * var1 >= arg0.length) {
                var5 = AnimationConstants.field_965;
            }
            for (let var6 = 0; var6 < var1; var6++) {
                arg2[var4 + var6] = var5[var3 * var1 + var6];
            }
        }
    }
};
// 831 obf: bootstrap.ql.d
class AnimationBlenderDInstanceImpl {
    // 831 obf: bootstrap.ql.d._gjc
    field_1650: number;
    // 831 obf: bootstrap.ql.d._gjo
    field_1651: number;
    // 831 obf: bootstrap.ql.d._bwj
    field_1524: number;
    // 831 obf: bootstrap.ql.d._gjq
    field_1652: unknown;
    // 831 obf: bootstrap.ql.d._gjs
    field_1653: unknown;
    // 831 obf: bootstrap.ql.d._cdd
    field_1618: unknown;

    // 831 obf: bootstrap.ql.d.<init>
    constructor(arg0: number, arg1: number, arg2: number, arg3: AnimationFrameRT7 | null, arg4: AnimationFrameRT7 | null, arg5: unknown) {
        this.field_1650 = arg0;
        this.field_1651 = arg1;
        this.field_1524 = arg1;
        this.field_1652 = arg3;
        this.field_1653 = arg4;
        this.field_1618 = arg5;
    }

    // 831 obf: bootstrap.ql.d._gje
    method_499(
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: AnimationFrameRT7 | null,
        arg4: AnimationFrameRT7 | null,
        arg5: unknown
    ): void {
        this.field_1650 = arg0;
        this.field_1651 = arg1;
        this.field_1524 = arg1;
        this.field_1652 = arg3;
        this.field_1653 = arg4;
        this.field_1618 = arg5;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
