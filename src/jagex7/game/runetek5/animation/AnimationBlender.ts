import type { class_106 } from '../../../unidentified/class_106';
import type { AnimationFrameRT7 } from '../../../graphics/runetek7/animation/AnimationFrameRT7';
import { AnimationConstants } from '../../../graphics/runetek7/animation/AnimationConstants';

// 822 obf: bootstrap.bmf.d
type AnimationBlenderDInstance = AnimationBlenderDInstanceImpl;
// 822 obf: bootstrap.bmf.b
let method_4476: (arg0: number[], arg1: number[], arg2: number[]) => void;
// 822 obf: bootstrap.bmf.c
let method_4477: (arg0: number[], arg1: number[], arg2: number[]) => void;

// 822 obf: bootstrap.bmf
export class AnimationBlender {
    // 822 obf: bootstrap.bmf._bvo
    field_1155:
        | {
              method_1158: () => number[];
              method_1159: () => boolean;
              method_1160: () => Float32Array<ArrayBufferLike>;
              method_1161: () => Float32Array<ArrayBufferLike>;
          }
        | undefined;
    // 822 obf: bootstrap.bmf._ghz
    private field_1156: AnimationBlenderDInstance[];
    // 822 obf: bootstrap.bmf._bvs
    modifiesAlpha: boolean;
    // 822 obf: bootstrap.bmf._gia
    private field_1157: boolean;
    // 822 obf: bootstrap.bmf._gic
    field_1149!: number;

    // 822 obf: bootstrap.bmf.<init>
    constructor() {
        this.field_1155 = undefined;
        this.field_1156 = new Array<AnimationBlenderDInstance>(0);
        this.modifiesAlpha = false;
        this.field_1157 = false;
    }

    // 822 obf: bootstrap.bmf._bky
    method_739(): boolean {
        return this.modifiesAlpha;
    }

    // 822 obf: bootstrap.bmf._cyu
    method_292(): void {
        this.field_1155 = undefined;
        this.field_1149 = -1;
        this.field_1156 = new Array<AnimationBlenderDInstance>(0);
        this.modifiesAlpha = false;
        this.field_1157 = false;
    }

    // 822 obf: bootstrap.bmf._gie
    method_392(
        arg0:
            | {
                  method_1158: () => number[];
                  method_1159: () => boolean;
                  method_1160: () => Float32Array<ArrayBufferLike>;
                  method_1161: () => Float32Array<ArrayBufferLike>;
              }
            | undefined,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: AnimationFrameRT7 | null,
        arg5: AnimationFrameRT7 | null,
        arg6: boolean,
        arg7?: class_106
    ): void {
        this.field_1155 = arg0;
        this.modifiesAlpha = arg6;
        let var1 = 0;
        let var2 = undefined;
        if (arg7 !== undefined) {
            var1 = arg7.method_1156();
            var2 = arg7.method_1157();
        }
        if (this.field_1156[var1] === undefined) {
            this.field_1156[var1] = new AnimationBlenderDInstanceImpl(arg1, arg2, arg3, arg4, arg5, var2);
        } else {
            this.field_1156[var1].method_392(arg1, arg2, arg3, arg4, arg5, var2);
        }
        if (var2 !== undefined) {
            this.field_1157 = true;
        }
    }

    // 822 obf: bootstrap.bmf._gig
    method_598(arg0: number[], arg1: number, arg2: number[]): number[] {
        let var1: number;

        const var2 = this.field_1155!.method_1158();
        if (this.field_1157) {
            for (let var3 = 0; var3 < arg2.length; var3++) {
                arg2[var3] = var2[var3];
            }
        }
        for (let var4 = 0; var4 < this.field_1156.length; var4++) {
            const var5 = this.field_1156[var4];
            if (var5 === undefined) {
                continue;
            }
            if (var5.field_1149 < 0 || (var5.field_1153 === null && var5.field_1152 === null)) {
                if (arg0 !== null) {
                    for (arg1 = 0; arg1 < arg0.length; arg1++) {
                        if (arg0[arg1] === undefined) {
                            continue;
                        }
                        let var6 = 1;
                        if (var5.field_1154 !== undefined) {
                            var6 = (var5.field_1154 as ({} | null) & number[])[arg1];
                        }
                        const var7 = arg0[arg1] * 12;
                        for (let var8 = 0; var8 < 12; var8++) {
                            arg2[var7 + var8] = arg2[var7 + var8] * (1 - var6) + var2[arg1 * 12 + var8] * var6;
                        }
                    }
                } else {
                    let var9 = 1;
                    if (var5.field_1154 !== undefined) {
                        var9 = (var5.field_1154 as ({} | null) & number[])[arg1];
                    }
                    for (let var10 = 0; var10 < 12; var10++) {
                        arg2[var10] = arg2[var10] * (1 - var9) + var2[var10] * var9;
                    }
                }
            } else if (var5.field_1153 === null) {
                (var5.field_1152 as { method_1152: (arg0: number[], arg1: number, arg2: number[], arg3: unknown) => void }).method_1152(
                    arg0,
                    arg1,
                    arg2,
                    var5.field_1154
                );
            } else if (var5.field_1152 === null) {
                (
                    var5.field_1153 as ({} | undefined) & {
                        method_1152: (arg0: number[], arg1: number, arg2: number[], arg3: unknown) => void;
                    }
                ).method_1152(arg0, arg1, arg2, var5.field_1154);
            } else if (!this.field_1155!.method_1159() || var5.field_1150 === var5.field_1149) {
                (
                    var5.field_1152 as ({} | undefined) & {
                        method_1152: (arg0: number[], arg1: number, arg2: number[], arg3: unknown) => void;
                    }
                ).method_1152(arg0, arg1, arg2, var5.field_1154);
            } else {
                const var11 = (var5.field_1152 as ({} | undefined) & { method_1148: () => unknown }).method_1148();

                if ((var11 as number) > var5.field_1150) {
                    var1 = (var11 as number) - var5.field_1150;
                } else {
                    var1 = var5.field_1151 - var5.field_1150;
                }
                const var12 = var5.field_1149 - var5.field_1150;
                const var13 = var12 / var1;
                (
                    var5.field_1152 as ({} | undefined) & {
                        method_1153: (
                            arg0: {} | undefined,
                            arg1: number,
                            arg2: number[],
                            arg3: number,
                            arg4: number[],
                            arg5: unknown
                        ) => void;
                    }
                ).method_1153(var5.field_1153, var13, arg0, arg1, arg2, var5.field_1154);
            }
        }
        return arg2;
    }

    // 822 obf: bootstrap.bmf._gih
    method_599(arg0: number[], arg1: number[]): unknown {
        let var1: number;

        for (let var2 = 0; var2 < this.field_1156.length; var2++) {
            const var3 = this.field_1156[var2];
            if (var3 === undefined) {
                continue;
            }
            if (var3.field_1149 < 0 || (var3.field_1153 === null && var3.field_1152 === null)) {
                return this.field_1155!.method_1160();
            }
            if (var3.field_1153 === null) {
                (method_4476 as ((arg0_2: unknown, arg1_2: typeof arg0, arg2: typeof arg1, arg3: unknown) => void) & typeof method_4476)(
                    (var3.field_1152 as { method_599: () => number[] }).method_599(),
                    arg0,
                    arg1,
                    var3.field_1154
                );
            } else if (var3.field_1152 === null) {
                (method_4476 as ((arg0_2: unknown, arg1_2: typeof arg0, arg2: typeof arg1, arg3: unknown) => void) & typeof method_4476)(
                    (var3.field_1153 as ({} | undefined) & { method_599: () => number[] }).method_599(),
                    arg0,
                    arg1,
                    var3.field_1154
                );
            } else {
                const var4 = (var3.field_1152 as ({} | undefined) & { method_599: () => unknown }).method_599();
                if (!this.field_1155!.method_1159() || var3.field_1150 === var3.field_1149) {
                    (
                        method_4476 as ((arg0_2: unknown, arg1_2: typeof arg0, arg2: typeof arg1, arg3: unknown) => void) &
                            typeof method_4476
                    )(var4, arg0, arg1, var3.field_1154);
                } else {
                    const var5 = (var3.field_1152 as ({} | undefined) & { method_1150: () => unknown }).method_1150();
                    const var6 = (var3.field_1153 as ({} | undefined) & { method_599: () => unknown }).method_599();
                    const var7 = (var3.field_1153 as ({} | undefined) & { method_1150: () => unknown }).method_1150();
                    const var8 = (var3.field_1152 as ({} | undefined) & { method_1148: () => unknown }).method_1148();

                    if ((var8 as number) > var3.field_1150) {
                        var1 = (var8 as number) - var3.field_1150;
                    } else {
                        var1 = var3.field_1151 - var3.field_1150;
                    }
                    const var9 = var3.field_1149 - var3.field_1150;
                    const var10 = var9 / var1;
                    for (let var11 = 0; var11 < 4; var11++) {
                        arg1[var11] = AnimationConstants.field_420[var11];
                    }
                    for (let var12 = 0; var12 < arg0.length; var12++) {
                        if (arg0[var12] !== undefined) {
                            const var13 = arg0[var12] * 4;
                            if (var13 === 0) {
                                throw new Error('938 ');
                            }
                            let var14 = var4;
                            if (var12 * 4 >= (var4 as { length: number }).length) {
                                var14 = AnimationConstants.field_434;
                            }
                            let var15 = var6;
                            if (var12 * 4 >= (var6 as { length: number }).length) {
                                var15 = AnimationConstants.field_434;
                            }
                            if ((var5 !== null && ((var5 as typeof var5 & number[])[var12] & AnimationConstants.field_431) !== 0) || (var7 !== null && ((var7 as typeof var7 & number[])[var12] & AnimationConstants.field_430) !== 0)) {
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

    // 822 obf: bootstrap.bmf._gil
    method_600(arg0: number[], arg1: number[]): unknown {
        let var1: number;

        for (let var2 = 0; var2 < this.field_1156.length; var2++) {
            const var3 = this.field_1156[var2];
            if (var3 === undefined) {
                continue;
            }
            if (var3.field_1149 < 0 || (var3.field_1153 === null && var3.field_1152 === null)) {
                return this.field_1155!.method_1161();
            }
            if (var3.field_1153 === null) {
                (method_4477 as ((arg0_2: unknown, arg1_2: typeof arg0, arg2: typeof arg1, arg3: unknown) => void) & typeof method_4477)(
                    (var3.field_1152 as { method_1149: () => number[] }).method_1149(),
                    arg0,
                    arg1,
                    var3.field_1154
                );
            } else if (var3.field_1152 === null) {
                (method_4477 as ((arg0_2: unknown, arg1_2: typeof arg0, arg2: typeof arg1, arg3: unknown) => void) & typeof method_4477)(
                    (var3.field_1153 as ({} | undefined) & { method_1149: () => number[] }).method_1149(),
                    arg0,
                    arg1,
                    var3.field_1154
                );
            } else {
                const var4 = (var3.field_1152 as ({} | undefined) & { method_1149: () => unknown }).method_1149();
                if (!this.field_1155!.method_1159() || var3.field_1150 === var3.field_1149) {
                    (
                        method_4477 as ((arg0_2: unknown, arg1_2: typeof arg0, arg2: typeof arg1, arg3: unknown) => void) &
                            typeof method_4477
                    )(var4, arg0, arg1, var3.field_1154);
                } else {
                    const var5 = (var3.field_1152 as ({} | undefined) & { method_1151: () => unknown }).method_1151();
                    const var6 = (var3.field_1153 as ({} | undefined) & { method_1149: () => unknown }).method_1149();
                    const var7 = (var3.field_1153 as ({} | undefined) & { method_1151: () => unknown }).method_1151();
                    const var8 = (var3.field_1152 as ({} | undefined) & { method_1148: () => unknown }).method_1148();

                    if ((var8 as number) > var3.field_1150) {
                        var1 = (var8 as number) - var3.field_1150;
                    } else {
                        var1 = var3.field_1151 - var3.field_1150;
                    }
                    const var9 = var3.field_1149 - var3.field_1150;
                    const var10 = var9 / var1;
                    const var11 = AnimationConstants.field_421;
                    for (let var12 = 0; var12 < var11; var12++) {
                        arg1[var12] = AnimationConstants.field_422[var12];
                    }
                    for (let var13 = 0; var13 < arg0.length; var13++) {
                        if (arg0[var13] !== undefined) {
                            const var14 = arg0[var13] * var11;
                            if (var14 === 0) {
                                throw new Error('940 ');
                            }
                            let var15 = var4;
                            if (var13 * var11 >= (var4 as { length: number }).length) {
                                var15 = AnimationConstants.field_435;
                            }
                            let var16 = var6;
                            if (var13 * var11 >= (var6 as { length: number }).length) {
                                var16 = AnimationConstants.field_435;
                            }
                            if ((var5 !== null && ((var5 as typeof var5 & number[])[var13] & AnimationConstants.field_431) !== 0) || (var7 !== null && ((var7 as typeof var7 & number[])[var13] & AnimationConstants.field_430) !== 0)) {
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

// 822 obf: bootstrap.bmf.b
method_4476 = (arg0: number[], arg1: number[], arg2: number[]): void => {
    for (let var1 = 0; var1 < 4; var1++) {
        arg2[var1] = AnimationConstants.field_420[var1];
    }
    for (let var2 = 0; var2 < arg1.length; var2++) {
        if (arg1[var2] !== undefined) {
            const var3 = arg1[var2] * 4;
            if (var3 === 0) {
                throw new Error('939 ');
            }
            let var4: number[] | Float32Array<ArrayBufferLike> = arg0;
            if (var2 * 4 >= arg0.length) {
                var4 = AnimationConstants.field_434;
            }
            for (let var5 = 0; var5 < 4; var5++) {
                arg2[var3 + var5] = var4[var2 * 4 + var5];
            }
        }
    }
};

// 822 obf: bootstrap.bmf.c
method_4477 = (arg0: number[], arg1: number[], arg2: number[]): void => {
    const var1 = AnimationConstants.field_421;
    for (let var2 = 0; var2 < var1; var2++) {
        arg2[var2] = AnimationConstants.field_422[var2];
    }
    for (let var3 = 0; var3 < arg1.length; var3++) {
        if (arg1[var3] !== undefined) {
            const var4 = arg1[var3] * var1;
            if (var4 === 0) {
                throw new Error('941 ');
            }
            let var5: number[] | Float32Array<ArrayBufferLike> = arg0;
            if (var3 * var1 >= arg0.length) {
                var5 = AnimationConstants.field_435;
            }
            for (let var6 = 0; var6 < var1; var6++) {
                arg2[var4 + var6] = var5[var3 * var1 + var6];
            }
        }
    }
};
// 822 obf: bootstrap.bmf.d
class AnimationBlenderDInstanceImpl {
    // 822 obf: bootstrap.bmf.d._gic
    field_1149: number;
    // 822 obf: bootstrap.bmf.d._gin
    field_1150: number;
    // 822 obf: bootstrap.bmf.d._bvr
    field_1151: number;
    // 822 obf: bootstrap.bmf.d._gio
    field_1152: unknown;
    // 822 obf: bootstrap.bmf.d._giq
    field_1153: unknown;
    // 822 obf: bootstrap.bmf.d._cbz
    field_1154: unknown;

    // 822 obf: bootstrap.bmf.d.<init>
    constructor(arg0: number, arg1: number, arg2: number, arg3: AnimationFrameRT7 | null, arg4: AnimationFrameRT7 | null, arg5: unknown) {
        this.field_1149 = arg0;
        this.field_1150 = arg1;
        this.field_1151 = arg1;
        this.field_1152 = arg3;
        this.field_1153 = arg4;
        this.field_1154 = arg5;
    }

    // 822 obf: bootstrap.bmf.d._gie
    method_392(
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: AnimationFrameRT7 | null,
        arg4: AnimationFrameRT7 | null,
        arg5: unknown
    ): void {
        this.field_1149 = arg0;
        this.field_1150 = arg1;
        this.field_1151 = arg1;
        this.field_1152 = arg3;
        this.field_1153 = arg4;
        this.field_1154 = arg5;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
