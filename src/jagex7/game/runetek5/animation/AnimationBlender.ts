import type { class_30 } from '../../../unidentified/class_30';
import type { AnimationFrameRT7 } from '../../../graphics/runetek7/animation/AnimationFrameRT7';
import { AnimationConstants } from '../../../graphics/runetek7/animation/AnimationConstants';

// 783 obf: bootstrap.sg.d
type AnimationBlenderDInstance = AnimationBlenderDInstanceImpl;
// 783 obf: bootstrap.sg.b
let method_4462: (arg0: number[], arg1: number[], arg2: number[]) => void;
// 783 obf: bootstrap.sg.c
let method_4463: (arg0: number[], arg1: number[], arg2: number[]) => void;

// 783 obf: bootstrap.sg
export class AnimationBlender {
    // 783 obf: bootstrap.sg._bvd
    field_1558:
        | {
              method_1534: () => number[];
              method_1537: () => boolean;
              method_1535: () => Float32Array<ArrayBufferLike>;
              method_1536: () => Float32Array<ArrayBufferLike>;
          }
        | undefined;
    // 783 obf: bootstrap.sg._gba
    private field_2504: AnimationBlenderDInstance[];
    // 783 obf: bootstrap.sg._bvh
    modifiesAlpha: boolean;
    // 783 obf: bootstrap.sg._gbc
    private field_2505: boolean;
    // 783 obf: bootstrap.sg._gbe
    field_2500!: number;

    // 783 obf: bootstrap.sg.<init>
    constructor() {
        this.field_1558 = undefined;
        this.field_2504 = new Array<AnimationBlenderDInstance>(0);
        this.modifiesAlpha = false;
        this.field_2505 = false;
    }

    // 783 obf: bootstrap.sg._bkn
    method_1094(): boolean {
        return this.modifiesAlpha;
    }

    // 783 obf: bootstrap.sg._cxl
    method_722(): void {
        this.field_1558 = undefined;
        this.field_2500 = -1;
        this.field_2504 = new Array<AnimationBlenderDInstance>(0);
        this.modifiesAlpha = false;
        this.field_2505 = false;
    }

    // 783 obf: bootstrap.sg._gbf
    method_799(
        arg0:
            | {
                  method_1534: () => number[];
                  method_1537: () => boolean;
                  method_1535: () => Float32Array<ArrayBufferLike>;
                  method_1536: () => Float32Array<ArrayBufferLike>;
              }
            | undefined,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: AnimationFrameRT7 | null,
        arg5: AnimationFrameRT7 | null,
        arg6: boolean,
        arg7?: class_30
    ): void {
        this.field_1558 = arg0;
        this.modifiesAlpha = arg6;
        let var1 = 0;
        let var2 = undefined;
        if (arg7 !== undefined) {
            var1 = arg7.method_2014();
            var2 = arg7.method_2015();
        }
        if (this.field_2504[var1] === undefined) {
            this.field_2504[var1] = new AnimationBlenderDInstanceImpl(arg1, arg2, arg3, arg4, arg5, var2);
        } else {
            this.field_2504[var1].method_799(arg1, arg2, arg3, arg4, arg5, var2);
        }
        if (var2 !== undefined) {
            this.field_2505 = true;
        }
    }

    // 783 obf: bootstrap.sg._gbh
    method_1099(arg0: number[], arg1: number, arg2: number[]): number[] {
        let var1: number;

        const var2 = this.field_1558!.method_1534();
        if (this.field_2505) {
            for (let var3 = 0; var3 < arg2.length; var3++) {
                arg2[var3] = var2[var3];
            }
        }
        for (let var4 = 0; var4 < this.field_2504.length; var4++) {
            const var5 = this.field_2504[var4];
            if (var5 === undefined) {
                continue;
            }
            if (var5.field_2500 < 0 || (var5.field_2503 === null && var5.field_2502 === null)) {
                if (arg0 !== null) {
                    for (arg1 = 0; arg1 < arg0.length; arg1++) {
                        if (arg0[arg1] === undefined) {
                            continue;
                        }
                        let var6 = 1;
                        if (var5.field_2498 !== undefined) {
                            var6 = (var5.field_2498 as ({} | null) & number[])[arg1];
                        }
                        const var7 = arg0[arg1] * 12;
                        for (let var8 = 0; var8 < 12; var8++) {
                            arg2[var7 + var8] = arg2[var7 + var8] * (1 - var6) + var2[arg1 * 12 + var8] * var6;
                        }
                    }
                } else {
                    let var9 = 1;
                    if (var5.field_2498 !== undefined) {
                        var9 = (var5.field_2498 as ({} | null) & number[])[arg1];
                    }
                    for (let var10 = 0; var10 < 12; var10++) {
                        arg2[var10] = arg2[var10] * (1 - var9) + var2[var10] * var9;
                    }
                }
            } else if (var5.field_2503 === null) {
                (var5.field_2502 as { method_1519: (arg0: number[], arg1: number, arg2: number[], arg3: unknown) => void }).method_1519(
                    arg0,
                    arg1,
                    arg2,
                    var5.field_2498
                );
            } else if (var5.field_2502 === null) {
                (
                    var5.field_2503 as ({} | undefined) & {
                        method_1519: (arg0: number[], arg1: number, arg2: number[], arg3: unknown) => void;
                    }
                ).method_1519(arg0, arg1, arg2, var5.field_2498);
            } else if (!this.field_1558!.method_1537() || var5.field_2501 === var5.field_2500) {
                (
                    var5.field_2502 as ({} | undefined) & {
                        method_1519: (arg0: number[], arg1: number, arg2: number[], arg3: unknown) => void;
                    }
                ).method_1519(arg0, arg1, arg2, var5.field_2498);
            } else {
                const var11 = (var5.field_2502 as ({} | undefined) & { method_1515: () => unknown }).method_1515();

                if ((var11 as number) > var5.field_2501) {
                    var1 = (var11 as number) - var5.field_2501;
                } else {
                    var1 = var5.field_1557 - var5.field_2501;
                }
                const var12 = var5.field_2500 - var5.field_2501;
                const var13 = var12 / var1;
                (
                    var5.field_2502 as ({} | undefined) & {
                        method_1520: (
                            arg0: {} | undefined,
                            arg1: number,
                            arg2: number[],
                            arg3: number,
                            arg4: number[],
                            arg5: unknown
                        ) => void;
                    }
                ).method_1520(var5.field_2503, var13, arg0, arg1, arg2, var5.field_2498);
            }
        }
        return arg2;
    }

    // 783 obf: bootstrap.sg._gbj
    method_1100(arg0: number[], arg1: number[]): unknown {
        let var1: number;

        for (let var2 = 0; var2 < this.field_2504.length; var2++) {
            const var3 = this.field_2504[var2];
            if (var3 === undefined) {
                continue;
            }
            if (var3.field_2500 < 0 || (var3.field_2503 === null && var3.field_2502 === null)) {
                return this.field_1558!.method_1535();
            }
            if (var3.field_2503 === null) {
                (method_4462 as ((arg0_2: unknown, arg1_2: typeof arg0, arg2: typeof arg1, arg3: unknown) => void) & typeof method_4462)(
                    (var3.field_2502 as { method_1100: () => number[] }).method_1100(),
                    arg0,
                    arg1,
                    var3.field_2498
                );
            } else if (var3.field_2502 === null) {
                (method_4462 as ((arg0_2: unknown, arg1_2: typeof arg0, arg2: typeof arg1, arg3: unknown) => void) & typeof method_4462)(
                    (var3.field_2503 as ({} | undefined) & { method_1100: () => number[] }).method_1100(),
                    arg0,
                    arg1,
                    var3.field_2498
                );
            } else {
                const var4 = (var3.field_2502 as ({} | undefined) & { method_1100: () => unknown }).method_1100();
                if (!this.field_1558!.method_1537() || var3.field_2501 === var3.field_2500) {
                    (
                        method_4462 as ((arg0_2: unknown, arg1_2: typeof arg0, arg2: typeof arg1, arg3: unknown) => void) &
                            typeof method_4462
                    )(var4, arg0, arg1, var3.field_2498);
                } else {
                    const var5 = (var3.field_2502 as ({} | undefined) & { method_1517: () => unknown }).method_1517();
                    const var6 = (var3.field_2503 as ({} | undefined) & { method_1100: () => unknown }).method_1100();
                    const var7 = (var3.field_2503 as ({} | undefined) & { method_1517: () => unknown }).method_1517();
                    const var8 = (var3.field_2502 as ({} | undefined) & { method_1515: () => unknown }).method_1515();

                    if ((var8 as number) > var3.field_2501) {
                        var1 = (var8 as number) - var3.field_2501;
                    } else {
                        var1 = var3.field_1557 - var3.field_2501;
                    }
                    const var9 = var3.field_2500 - var3.field_2501;
                    const var10 = var9 / var1;
                    for (let var11 = 0; var11 < 4; var11++) {
                        arg1[var11] = AnimationConstants.field_858[var11];
                    }
                    for (let var12 = 0; var12 < arg0.length; var12++) {
                        if (arg0[var12] !== undefined) {
                            const var13 = arg0[var12] * 4;
                            if (var13 === 0) {
                                throw new Error('1092 ');
                            }
                            let var14 = var4;
                            if (var12 * 4 >= (var4 as { length: number }).length) {
                                var14 = AnimationConstants.field_872;
                            }
                            let var15 = var6;
                            if (var12 * 4 >= (var6 as { length: number }).length) {
                                var15 = AnimationConstants.field_872;
                            }
                            if ((var5 !== null && ((var5 as typeof var5 & number[])[var12] & AnimationConstants.field_869) !== 0) || (var7 !== null && ((var7 as typeof var7 & number[])[var12] & AnimationConstants.field_868) !== 0)) {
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

    // 783 obf: bootstrap.sg._gbm
    method_1224(arg0: number[], arg1: number[]): unknown {
        let var1: number;

        for (let var2 = 0; var2 < this.field_2504.length; var2++) {
            const var3 = this.field_2504[var2];
            if (var3 === undefined) {
                continue;
            }
            if (var3.field_2500 < 0 || (var3.field_2503 === null && var3.field_2502 === null)) {
                return this.field_1558!.method_1536();
            }
            if (var3.field_2503 === null) {
                (method_4463 as ((arg0_2: unknown, arg1_2: typeof arg0, arg2: typeof arg1, arg3: unknown) => void) & typeof method_4463)(
                    (var3.field_2502 as { method_1516: () => number[] }).method_1516(),
                    arg0,
                    arg1,
                    var3.field_2498
                );
            } else if (var3.field_2502 === null) {
                (method_4463 as ((arg0_2: unknown, arg1_2: typeof arg0, arg2: typeof arg1, arg3: unknown) => void) & typeof method_4463)(
                    (var3.field_2503 as ({} | undefined) & { method_1516: () => number[] }).method_1516(),
                    arg0,
                    arg1,
                    var3.field_2498
                );
            } else {
                const var4 = (var3.field_2502 as ({} | undefined) & { method_1516: () => unknown }).method_1516();
                if (!this.field_1558!.method_1537() || var3.field_2501 === var3.field_2500) {
                    (
                        method_4463 as ((arg0_2: unknown, arg1_2: typeof arg0, arg2: typeof arg1, arg3: unknown) => void) &
                            typeof method_4463
                    )(var4, arg0, arg1, var3.field_2498);
                } else {
                    const var5 = (var3.field_2502 as ({} | undefined) & { method_1518: () => unknown }).method_1518();
                    const var6 = (var3.field_2503 as ({} | undefined) & { method_1516: () => unknown }).method_1516();
                    const var7 = (var3.field_2503 as ({} | undefined) & { method_1518: () => unknown }).method_1518();
                    const var8 = (var3.field_2502 as ({} | undefined) & { method_1515: () => unknown }).method_1515();

                    if ((var8 as number) > var3.field_2501) {
                        var1 = (var8 as number) - var3.field_2501;
                    } else {
                        var1 = var3.field_1557 - var3.field_2501;
                    }
                    const var9 = var3.field_2500 - var3.field_2501;
                    const var10 = var9 / var1;
                    const var11 = AnimationConstants.field_859;
                    for (let var12 = 0; var12 < var11; var12++) {
                        arg1[var12] = AnimationConstants.field_860[var12];
                    }
                    for (let var13 = 0; var13 < arg0.length; var13++) {
                        if (arg0[var13] !== undefined) {
                            const var14 = arg0[var13] * var11;
                            if (var14 === 0) {
                                throw new Error('1094 ');
                            }
                            let var15 = var4;
                            if (var13 * var11 >= (var4 as { length: number }).length) {
                                var15 = AnimationConstants.field_873;
                            }
                            let var16 = var6;
                            if (var13 * var11 >= (var6 as { length: number }).length) {
                                var16 = AnimationConstants.field_873;
                            }
                            if ((var5 !== null && ((var5 as typeof var5 & number[])[var13] & AnimationConstants.field_869) !== 0) || (var7 !== null && ((var7 as typeof var7 & number[])[var13] & AnimationConstants.field_868) !== 0)) {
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

// 783 obf: bootstrap.sg.b
method_4462 = (arg0: number[], arg1: number[], arg2: number[]): void => {
    for (let var1 = 0; var1 < 4; var1++) {
        arg2[var1] = AnimationConstants.field_858[var1];
    }
    for (let var2 = 0; var2 < arg1.length; var2++) {
        if (arg1[var2] !== undefined) {
            const var3 = arg1[var2] * 4;
            if (var3 === 0) {
                throw new Error('1093 ');
            }
            let var4: number[] | Float32Array<ArrayBufferLike> = arg0;
            if (var2 * 4 >= arg0.length) {
                var4 = AnimationConstants.field_872;
            }
            for (let var5 = 0; var5 < 4; var5++) {
                arg2[var3 + var5] = var4[var2 * 4 + var5];
            }
        }
    }
};

// 783 obf: bootstrap.sg.c
method_4463 = (arg0: number[], arg1: number[], arg2: number[]): void => {
    const var1 = AnimationConstants.field_859;
    for (let var2 = 0; var2 < var1; var2++) {
        arg2[var2] = AnimationConstants.field_860[var2];
    }
    for (let var3 = 0; var3 < arg1.length; var3++) {
        if (arg1[var3] !== undefined) {
            const var4 = arg1[var3] * var1;
            if (var4 === 0) {
                throw new Error('1095 ');
            }
            let var5: number[] | Float32Array<ArrayBufferLike> = arg0;
            if (var3 * var1 >= arg0.length) {
                var5 = AnimationConstants.field_873;
            }
            for (let var6 = 0; var6 < var1; var6++) {
                arg2[var4 + var6] = var5[var3 * var1 + var6];
            }
        }
    }
};
// 783 obf: bootstrap.sg.d
class AnimationBlenderDInstanceImpl {
    // 783 obf: bootstrap.sg.d._gbe
    field_2500: number;
    // 783 obf: bootstrap.sg.d._gbp
    field_2501: number;
    // 783 obf: bootstrap.sg.d._bvg
    field_1557: number;
    // 783 obf: bootstrap.sg.d._gbr
    field_2502: unknown;
    // 783 obf: bootstrap.sg.d._gbt
    field_2503: unknown;
    // 783 obf: bootstrap.sg.d._cbq
    field_2498: unknown;

    // 783 obf: bootstrap.sg.d.<init>
    constructor(arg0: number, arg1: number, arg2: number, arg3: AnimationFrameRT7 | null, arg4: AnimationFrameRT7 | null, arg5: unknown) {
        this.field_2500 = arg0;
        this.field_2501 = arg1;
        this.field_1557 = arg1;
        this.field_2502 = arg3;
        this.field_2503 = arg4;
        this.field_2498 = arg5;
    }

    // 783 obf: bootstrap.sg.d._gbf
    method_799(
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: AnimationFrameRT7 | null,
        arg4: AnimationFrameRT7 | null,
        arg5: unknown
    ): void {
        this.field_2500 = arg0;
        this.field_2501 = arg1;
        this.field_1557 = arg1;
        this.field_2502 = arg3;
        this.field_2503 = arg4;
        this.field_2498 = arg5;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
