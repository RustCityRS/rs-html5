import type { SequenceRequest } from './SequenceRequest';
import { AnimationConstants } from '../../../graphics/runetek7/animation/AnimationConstants';

// 858 obf: bootstrap.bke.d
type AnimationBlenderDInstance = AnimationBlenderDInstanceImpl;
// 858 obf: bootstrap.bke.b
let method_3446: (arg0: number[], arg1: number[], arg2: number[]) => void;
// 858 obf: bootstrap.bke.c
let method_3447: (arg0: number[], arg1: number[], arg2: number[]) => void;

// 858 obf: bootstrap.bke
export class AnimationBlender {
    // 858 obf: bootstrap.bke._bwl
    field_597:
        | {
              method_605: () => number[];
              method_608: () => boolean;
              method_606: () => Float32Array<ArrayBufferLike>;
              method_607: () => Float32Array<ArrayBufferLike>;
          }
        | undefined;
    // 858 obf: bootstrap.bke._gfr
    private field_1169: AnimationBlenderDInstance[];
    // 858 obf: bootstrap.bke._bwo
    modifiesAlpha: boolean;
    // 858 obf: bootstrap.bke._gft
    private field_1170: boolean;
    // 858 obf: bootstrap.bke._gfv
    field_1165!: number;

    // 858 obf: bootstrap.bke.<init>
    constructor() {
        this.field_597 = undefined;
        this.field_1169 = new Array<AnimationBlenderDInstance>(0);
        this.modifiesAlpha = false;
        this.field_1170 = false;
    }

    // 858 obf: bootstrap.bke._blr
    isModifiesAlpha(): boolean {
        return this.modifiesAlpha;
    }

    // 858 obf: bootstrap.bke._czt
    method_204(): void {
        this.field_597 = undefined;
        this.field_1165 = -1;
        this.field_1169 = new Array<AnimationBlenderDInstance>(0);
        this.modifiesAlpha = false;
        this.field_1170 = false;
    }

    // 858 obf: bootstrap.bke._gfw
    method_387(
        arg0:
            | {
                  method_605: () => number[];
                  method_608: () => boolean;
                  method_606: () => Float32Array<ArrayBufferLike>;
                  method_607: () => Float32Array<ArrayBufferLike>;
              }
            | undefined,
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: unknown,
        arg5: unknown,
        arg6: boolean,
        arg7?: SequenceRequest
    ): void;
    method_387(
        this: AnimationBlender,
        arg0:
            | {
                  method_605: () => number[];
                  method_608: () => boolean;
                  method_606: () => Float32Array<ArrayBufferLike>;
                  method_607: () => Float32Array<ArrayBufferLike>;
              }
            | undefined,
        arg1: number,
        arg2: number,
        arg3: unknown,
        arg4: unknown,
        arg5: unknown,
        arg6: boolean,
        arg7?: SequenceRequest
    ): void {
        this.field_597 = arg0;
        this.modifiesAlpha = arg6;
        let var1 = 0;
        let var2 = undefined;
        if (arg7 !== undefined) {
            var1 = arg7.method_1201();
            var2 = arg7.method_617();
        }
        if (this.field_1169[var1] === undefined) {
            this.field_1169[var1] = new AnimationBlenderDInstanceImpl(arg1, arg2, arg3, arg4, arg5, var2);
        } else {
            this.field_1169[var1].method_387(arg1, arg2, arg3, arg4, arg5, var2);
        }
        if (var2 !== undefined) {
            this.field_1170 = true;
        }
    }

    // 858 obf: bootstrap.bke._gfy
    method_466(arg0: number[], arg1: number, arg2: number[]): number[] {
        let var1: number;

        const var2 = this.field_597!.method_605();
        if (this.field_1170) {
            for (let var3 = 0; var3 < arg2.length; var3++) {
                arg2[var3] = var2[var3];
            }
        }
        for (let var4 = 0; var4 < this.field_1169.length; var4++) {
            const var5 = this.field_1169[var4];
            if (var5 === undefined) {
                continue;
            }
            if (var5.field_1165 < 0 || (var5.field_1168 === null && var5.field_1167 === null)) {
                if (arg0 !== null) {
                    for (arg1 = 0; arg1 < arg0.length; arg1++) {
                        if (arg0[arg1] === undefined) {
                            continue;
                        }
                        let var6 = 1;
                        if (var5.field_1155 !== undefined) {
                            var6 = (var5.field_1155 as ({} | null) & number[])[arg1];
                        }
                        const var7 = arg0[arg1] * 12;
                        for (let var8 = 0; var8 < 12; var8++) {
                            arg2[var7 + var8] = arg2[var7 + var8] * (1 - var6) + var2[arg1 * 12 + var8] * var6;
                        }
                    }
                } else {
                    let var9 = 1;
                    if (var5.field_1155 !== undefined) {
                        var9 = (var5.field_1155 as ({} | null) & number[])[arg1];
                    }
                    for (let var10 = 0; var10 < 12; var10++) {
                        arg2[var10] = arg2[var10] * (1 - var9) + var2[var10] * var9;
                    }
                }
            } else if (var5.field_1168 === null) {
                (var5.field_1167 as { method_583: (arg0: number[], arg1: number, arg2: number[], arg3: unknown) => void }).method_583(
                    arg0,
                    arg1,
                    arg2,
                    var5.field_1155
                );
            } else if (var5.field_1167 === null) {
                (
                    var5.field_1168 as ({} | undefined) & {
                        method_583: (arg0: number[], arg1: number, arg2: number[], arg3: unknown) => void;
                    }
                ).method_583(arg0, arg1, arg2, var5.field_1155);
            } else if (!this.field_597!.method_608() || var5.field_1166 === var5.field_1165) {
                (
                    var5.field_1167 as ({} | undefined) & {
                        method_583: (arg0: number[], arg1: number, arg2: number[], arg3: unknown) => void;
                    }
                ).method_583(arg0, arg1, arg2, var5.field_1155);
            } else {
                const var11 = (var5.field_1167 as ({} | undefined) & { method_579: () => number }).method_579();

                if (var11 > var5.field_1166) {
                    var1 = var11 - var5.field_1166;
                } else {
                    var1 = var5.field_596 - var5.field_1166;
                }
                const var12 = var5.field_1165 - var5.field_1166;
                const var13 = var12 / var1;
                (
                    var5.field_1167 as ({} | undefined) & {
                        method_584: (
                            arg0: {} | undefined,
                            arg1: number,
                            arg2: number[],
                            arg3: number,
                            arg4: number[],
                            arg5: unknown
                        ) => void;
                    }
                ).method_584(var5.field_1168, var13, arg0, arg1, arg2, var5.field_1155);
            }
        }
        return arg2;
    }

    // 858 obf: bootstrap.bke._gga
    method_467(arg0: number[], arg1: number[]): unknown {
        let var1: number;

        for (let var2 = 0; var2 < this.field_1169.length; var2++) {
            const var3 = this.field_1169[var2];
            if (var3 === undefined) {
                continue;
            }
            if (var3.field_1165 < 0 || (var3.field_1168 === null && var3.field_1167 === null)) {
                return this.field_597!.method_606();
            }
            if (var3.field_1168 === null) {
                (method_3446 as ((arg0_2: unknown, arg1_2: typeof arg0, arg2: typeof arg1, arg3: unknown) => void) & typeof method_3446)(
                    (var3.field_1167 as { method_467: () => number[] }).method_467(),
                    arg0,
                    arg1,
                    var3.field_1155
                );
            } else if (var3.field_1167 === null) {
                (method_3446 as ((arg0_2: unknown, arg1_2: typeof arg0, arg2: typeof arg1, arg3: unknown) => void) & typeof method_3446)(
                    (var3.field_1168 as ({} | undefined) & { method_467: () => number[] }).method_467(),
                    arg0,
                    arg1,
                    var3.field_1155
                );
            } else {
                const var4 = (var3.field_1167 as ({} | undefined) & { method_467: () => unknown }).method_467();
                if (!this.field_597!.method_608() || var3.field_1166 === var3.field_1165) {
                    (
                        method_3446 as ((arg0_2: unknown, arg1_2: typeof arg0, arg2: typeof arg1, arg3: unknown) => void) &
                            typeof method_3446
                    )(var4, arg0, arg1, var3.field_1155);
                } else {
                    const var5 = (var3.field_1167 as ({} | undefined) & { method_581: () => unknown }).method_581();
                    const var6 = (var3.field_1168 as ({} | undefined) & { method_467: () => unknown }).method_467();
                    const var7 = (var3.field_1168 as ({} | undefined) & { method_581: () => unknown }).method_581();
                    const var8 = (var3.field_1167 as ({} | undefined) & { method_579: () => unknown }).method_579();

                    if ((var8 as number) > var3.field_1166) {
                        var1 = (var8 as number) - var3.field_1166;
                    } else {
                        var1 = var3.field_596 - var3.field_1166;
                    }
                    const var9 = var3.field_1165 - var3.field_1166;
                    const var10 = var9 / var1;
                    for (let var11 = 0; var11 < 4; var11++) {
                        arg1[var11] = AnimationConstants.field_272[var11];
                    }
                    for (let var12 = 0; var12 < arg0.length; var12++) {
                        if (arg0[var12] !== undefined) {
                            const var13 = arg0[var12] * 4;
                            if (var13 === 0) {
                                throw new Error('1065 ');
                            }
                            let var14 = var4;
                            if (var12 * 4 >= (var4 as { length: number }).length) {
                                var14 = AnimationConstants.field_286;
                            }
                            let var15 = var6;
                            if (var12 * 4 >= (var6 as { length: number }).length) {
                                var15 = AnimationConstants.field_286;
                            }
                            if ((var5 !== null && ((var5 as typeof var5 & number[])[var12] & AnimationConstants.field_283) !== 0) || (var7 !== null && ((var7 as typeof var7 & number[])[var12] & AnimationConstants.field_282) !== 0)) {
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

    // 858 obf: bootstrap.bke._gge
    method_495(arg0: number[], arg1: number[]): unknown {
        let var1: number;

        for (let var2 = 0; var2 < this.field_1169.length; var2++) {
            const var3 = this.field_1169[var2];
            if (var3 === undefined) {
                continue;
            }
            if (var3.field_1165 < 0 || (var3.field_1168 === null && var3.field_1167 === null)) {
                return this.field_597!.method_607();
            }
            if (var3.field_1168 === null) {
                (method_3447 as ((arg0_2: unknown, arg1_2: typeof arg0, arg2: typeof arg1, arg3: unknown) => void) & typeof method_3447)(
                    (var3.field_1167 as { method_580: () => number[] }).method_580(),
                    arg0,
                    arg1,
                    var3.field_1155
                );
            } else if (var3.field_1167 === null) {
                (method_3447 as ((arg0_2: unknown, arg1_2: typeof arg0, arg2: typeof arg1, arg3: unknown) => void) & typeof method_3447)(
                    (var3.field_1168 as ({} | undefined) & { method_580: () => number[] }).method_580(),
                    arg0,
                    arg1,
                    var3.field_1155
                );
            } else {
                const var4 = (var3.field_1167 as ({} | undefined) & { method_580: () => unknown }).method_580();
                if (!this.field_597!.method_608() || var3.field_1166 === var3.field_1165) {
                    (
                        method_3447 as ((arg0_2: unknown, arg1_2: typeof arg0, arg2: typeof arg1, arg3: unknown) => void) &
                            typeof method_3447
                    )(var4, arg0, arg1, var3.field_1155);
                } else {
                    const var5 = (var3.field_1167 as ({} | undefined) & { method_582: () => unknown }).method_582();
                    const var6 = (var3.field_1168 as ({} | undefined) & { method_580: () => unknown }).method_580();
                    const var7 = (var3.field_1168 as ({} | undefined) & { method_582: () => unknown }).method_582();
                    const var8 = (var3.field_1167 as ({} | undefined) & { method_579: () => unknown }).method_579();

                    if ((var8 as number) > var3.field_1166) {
                        var1 = (var8 as number) - var3.field_1166;
                    } else {
                        var1 = var3.field_596 - var3.field_1166;
                    }
                    const var9 = var3.field_1165 - var3.field_1166;
                    const var10 = var9 / var1;
                    const var11 = AnimationConstants.field_273;
                    for (let var12 = 0; var12 < var11; var12++) {
                        arg1[var12] = AnimationConstants.field_274[var12];
                    }
                    for (let var13 = 0; var13 < arg0.length; var13++) {
                        if (arg0[var13] !== undefined) {
                            const var14 = arg0[var13] * var11;
                            if (var14 === 0) {
                                throw new Error('1067 ');
                            }
                            let var15 = var4;
                            if (var13 * var11 >= (var4 as { length: number }).length) {
                                var15 = AnimationConstants.field_287;
                            }
                            let var16 = var6;
                            if (var13 * var11 >= (var6 as { length: number }).length) {
                                var16 = AnimationConstants.field_287;
                            }
                            if ((var5 !== null && ((var5 as typeof var5 & number[])[var13] & AnimationConstants.field_283) !== 0) || (var7 !== null && ((var7 as typeof var7 & number[])[var13] & AnimationConstants.field_282) !== 0)) {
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

// 858 obf: bootstrap.bke.b
method_3446 = (arg0: number[], arg1: number[], arg2: number[]): void => {
    for (let var1 = 0; var1 < 4; var1++) {
        arg2[var1] = AnimationConstants.field_272[var1];
    }
    for (let var2 = 0; var2 < arg1.length; var2++) {
        if (arg1[var2] !== undefined) {
            const var3 = arg1[var2] * 4;
            if (var3 === 0) {
                throw new Error('1066 ');
            }
            let var4: number[] | Float32Array<ArrayBufferLike> = arg0;
            if (var2 * 4 >= arg0.length) {
                var4 = AnimationConstants.field_286;
            }
            for (let var5 = 0; var5 < 4; var5++) {
                arg2[var3 + var5] = var4[var2 * 4 + var5];
            }
        }
    }
};

// 858 obf: bootstrap.bke.c
method_3447 = (arg0: number[], arg1: number[], arg2: number[]): void => {
    const var1 = AnimationConstants.field_273;
    for (let var2 = 0; var2 < var1; var2++) {
        arg2[var2] = AnimationConstants.field_274[var2];
    }
    for (let var3 = 0; var3 < arg1.length; var3++) {
        if (arg1[var3] !== undefined) {
            const var4 = arg1[var3] * var1;
            if (var4 === 0) {
                throw new Error('1068 ');
            }
            let var5: number[] | Float32Array<ArrayBufferLike> = arg0;
            if (var3 * var1 >= arg0.length) {
                var5 = AnimationConstants.field_287;
            }
            for (let var6 = 0; var6 < var1; var6++) {
                arg2[var4 + var6] = var5[var3 * var1 + var6];
            }
        }
    }
};
// 858 obf: bootstrap.bke.d
class AnimationBlenderDInstanceImpl {
    // 858 obf: bootstrap.bke.d._gfv
    field_1165: number;
    // 858 obf: bootstrap.bke.d._ggh
    field_1166: number;
    // 858 obf: bootstrap.bke.d._bwn
    field_596: number;
    // 858 obf: bootstrap.bke.d._ggi
    field_1167: unknown;
    // 858 obf: bootstrap.bke.d._ggk
    field_1168: unknown;
    // 858 obf: bootstrap.bke.d._cdd
    field_1155: unknown;
    // 858 obf: bootstrap.bke.d.<init>
    constructor(arg0: number, arg1: number, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown) {
        this.field_1165 = arg0;
        this.field_1166 = arg1;
        this.field_596 = arg1;
        this.field_1167 = arg3;
        this.field_1168 = arg4;
        this.field_1155 = arg5;
    }

    // 858 obf: bootstrap.bke.d._gfw
    method_387(arg0: number, arg1: number, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown): void {
        this.field_1165 = arg0;
        this.field_1166 = arg1;
        this.field_596 = arg1;
        this.field_1167 = arg3;
        this.field_1168 = arg4;
        this.field_1155 = arg5;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
