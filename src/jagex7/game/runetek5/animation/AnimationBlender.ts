import type { class_186 } from '../../../unidentified/class_186';
import type { AnimationFrameRT7 } from '../../../graphics/runetek7/animation/AnimationFrameRT7';
import { AnimationConstants } from '../../../graphics/runetek7/animation/AnimationConstants';

// 789 obf: bootstrap.qc.d
type AnimationBlenderDInstance = AnimationBlenderDInstanceImpl;
// 789 obf: bootstrap.qc.b
let method_4514: (arg0: number[], arg1: number[], arg2: number[]) => void;
// 789 obf: bootstrap.qc.c
let method_4515: (arg0: number[], arg1: number[], arg2: number[]) => void;

// 789 obf: bootstrap.qc
export class AnimationBlender {
    // 789 obf: bootstrap.qc._bvo
    field_1306:
        | {
              method_1257: () => number[];
              method_1260: () => boolean;
              method_1258: () => Float32Array<ArrayBufferLike>;
              method_1259: () => Float32Array<ArrayBufferLike>;
          }
        | undefined;
    // 789 obf: bootstrap.qc._geg
    private field_1397: AnimationBlenderDInstance[];
    // 789 obf: bootstrap.qc._bvt
    modifiesAlpha: boolean;
    // 789 obf: bootstrap.qc._geh
    private field_1398: boolean;
    // 789 obf: bootstrap.qc._gej
    field_1393!: number;

    // 789 obf: bootstrap.qc.<init>
    constructor() {
        this.field_1306 = undefined;
        this.field_1397 = new Array<AnimationBlenderDInstance>(0);
        this.modifiesAlpha = false;
        this.field_1398 = false;
    }

    // 789 obf: bootstrap.qc._bkn
    method_977(): boolean {
        return this.modifiesAlpha;
    }

    // 789 obf: bootstrap.qc._cyk
    method_515(): void {
        this.field_1306 = undefined;
        this.field_1393 = -1;
        this.field_1397 = new Array<AnimationBlenderDInstance>(0);
        this.modifiesAlpha = false;
        this.field_1398 = false;
    }

    // 789 obf: bootstrap.qc._gel
    method_517(
        arg0:
            | {
                  method_1257: () => number[];
                  method_1260: () => boolean;
                  method_1258: () => Float32Array<ArrayBufferLike>;
                  method_1259: () => Float32Array<ArrayBufferLike>;
              }
            | undefined,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: AnimationFrameRT7 | null,
        arg5: AnimationFrameRT7 | null,
        arg6: boolean,
        arg7?: class_186
    ): void {
        this.field_1306 = arg0;
        this.modifiesAlpha = arg6;
        let var1 = 0;
        let var2 = undefined;
        if (arg7 !== undefined) {
            var1 = arg7.method_440();
            var2 = arg7.method_441();
        }
        if (this.field_1397[var1] === undefined) {
            this.field_1397[var1] = new AnimationBlenderDInstanceImpl(arg1, arg2, arg3, arg4, arg5, var2);
        } else {
            this.field_1397[var1].method_517(arg1, arg2, arg3, arg4, arg5, var2);
        }
        if (var2 !== undefined) {
            this.field_1398 = true;
        }
    }

    // 789 obf: bootstrap.qc._gen
    method_867(arg0: number[], arg1: number, arg2: number[]): number[] {
        let var1: number;

        const var2 = this.field_1306!.method_1257();
        if (this.field_1398) {
            for (let var3 = 0; var3 < arg2.length; var3++) {
                arg2[var3] = var2[var3];
            }
        }
        for (let var4 = 0; var4 < this.field_1397.length; var4++) {
            const var5 = this.field_1397[var4];
            if (var5 === undefined) {
                continue;
            }
            if (var5.field_1393 < 0 || (var5.field_1396 === null && var5.field_1395 === null)) {
                if (arg0 !== null) {
                    for (arg1 = 0; arg1 < arg0.length; arg1++) {
                        if (arg0[arg1] === undefined) {
                            continue;
                        }
                        let var6 = 1;
                        if (var5.field_590 !== undefined) {
                            var6 = (var5.field_590 as ({} | null) & number[])[arg1];
                        }
                        const var7 = arg0[arg1] * 12;
                        for (let var8 = 0; var8 < 12; var8++) {
                            arg2[var7 + var8] = arg2[var7 + var8] * (1 - var6) + var2[arg1 * 12 + var8] * var6;
                        }
                    }
                } else {
                    let var9 = 1;
                    if (var5.field_590 !== undefined) {
                        var9 = (var5.field_590 as ({} | null) & number[])[arg1];
                    }
                    for (let var10 = 0; var10 < 12; var10++) {
                        arg2[var10] = arg2[var10] * (1 - var9) + var2[var10] * var9;
                    }
                }
            } else if (var5.field_1396 === null) {
                (var5.field_1395 as { method_1120: (arg0: number[], arg1: number, arg2: number[], arg3: unknown) => void }).method_1120(
                    arg0,
                    arg1,
                    arg2,
                    var5.field_590
                );
            } else if (var5.field_1395 === null) {
                (
                    var5.field_1396 as ({} | undefined) & {
                        method_1120: (arg0: number[], arg1: number, arg2: number[], arg3: unknown) => void;
                    }
                ).method_1120(arg0, arg1, arg2, var5.field_590);
            } else if (!this.field_1306!.method_1260() || var5.field_1394 === var5.field_1393) {
                (
                    var5.field_1395 as ({} | undefined) & {
                        method_1120: (arg0: number[], arg1: number, arg2: number[], arg3: unknown) => void;
                    }
                ).method_1120(arg0, arg1, arg2, var5.field_590);
            } else {
                const var11 = (var5.field_1395 as ({} | undefined) & { method_1116: () => unknown }).method_1116();

                if ((var11 as number) > var5.field_1394) {
                    var1 = (var11 as number) - var5.field_1394;
                } else {
                    var1 = var5.field_1305 - var5.field_1394;
                }
                const var12 = var5.field_1393 - var5.field_1394;
                const var13 = var12 / var1;
                (
                    var5.field_1395 as ({} | undefined) & {
                        method_1121: (
                            arg0: {} | undefined,
                            arg1: number,
                            arg2: number[],
                            arg3: number,
                            arg4: number[],
                            arg5: unknown
                        ) => void;
                    }
                ).method_1121(var5.field_1396, var13, arg0, arg1, arg2, var5.field_590);
            }
        }
        return arg2;
    }

    // 789 obf: bootstrap.qc._geo
    method_868(arg0: number[], arg1: number[]): unknown {
        let var1: number;

        for (let var2 = 0; var2 < this.field_1397.length; var2++) {
            const var3 = this.field_1397[var2];
            if (var3 === undefined) {
                continue;
            }
            if (var3.field_1393 < 0 || (var3.field_1396 === null && var3.field_1395 === null)) {
                return this.field_1306!.method_1258();
            }
            if (var3.field_1396 === null) {
                (method_4514 as ((arg0_2: unknown, arg1_2: typeof arg0, arg2: typeof arg1, arg3: unknown) => void) & typeof method_4514)(
                    (var3.field_1395 as { method_868: () => number[] }).method_868(),
                    arg0,
                    arg1,
                    var3.field_590
                );
            } else if (var3.field_1395 === null) {
                (method_4514 as ((arg0_2: unknown, arg1_2: typeof arg0, arg2: typeof arg1, arg3: unknown) => void) & typeof method_4514)(
                    (var3.field_1396 as ({} | undefined) & { method_868: () => number[] }).method_868(),
                    arg0,
                    arg1,
                    var3.field_590
                );
            } else {
                const var4 = (var3.field_1395 as ({} | undefined) & { method_868: () => unknown }).method_868();
                if (!this.field_1306!.method_1260() || var3.field_1394 === var3.field_1393) {
                    (
                        method_4514 as ((arg0_2: unknown, arg1_2: typeof arg0, arg2: typeof arg1, arg3: unknown) => void) &
                            typeof method_4514
                    )(var4, arg0, arg1, var3.field_590);
                } else {
                    const var5 = (var3.field_1395 as ({} | undefined) & { method_1118: () => unknown }).method_1118();
                    const var6 = (var3.field_1396 as ({} | undefined) & { method_868: () => unknown }).method_868();
                    const var7 = (var3.field_1396 as ({} | undefined) & { method_1118: () => unknown }).method_1118();
                    const var8 = (var3.field_1395 as ({} | undefined) & { method_1116: () => unknown }).method_1116();

                    if ((var8 as number) > var3.field_1394) {
                        var1 = (var8 as number) - var3.field_1394;
                    } else {
                        var1 = var3.field_1305 - var3.field_1394;
                    }
                    const var9 = var3.field_1393 - var3.field_1394;
                    const var10 = var9 / var1;
                    for (let var11 = 0; var11 < 4; var11++) {
                        arg1[var11] = AnimationConstants.field_641[var11];
                    }
                    for (let var12 = 0; var12 < arg0.length; var12++) {
                        if (arg0[var12] !== undefined) {
                            const var13 = arg0[var12] * 4;
                            if (var13 === 0) {
                                throw new Error('630 ');
                            }
                            let var14 = var4;
                            if (var12 * 4 >= (var4 as { length: number }).length) {
                                var14 = AnimationConstants.field_655;
                            }
                            let var15 = var6;
                            if (var12 * 4 >= (var6 as { length: number }).length) {
                                var15 = AnimationConstants.field_655;
                            }
                            if ((var5 !== null && ((var5 as typeof var5 & number[])[var12] & AnimationConstants.field_652) !== 0) || (var7 !== null && ((var7 as typeof var7 & number[])[var12] & AnimationConstants.field_651) !== 0)) {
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

    // 789 obf: bootstrap.qc._ger
    method_869(arg0: number[], arg1: number[]): unknown {
        let var1: number;

        for (let var2 = 0; var2 < this.field_1397.length; var2++) {
            const var3 = this.field_1397[var2];
            if (var3 === undefined) {
                continue;
            }
            if (var3.field_1393 < 0 || (var3.field_1396 === null && var3.field_1395 === null)) {
                return this.field_1306!.method_1259();
            }
            if (var3.field_1396 === null) {
                (method_4515 as ((arg0_2: unknown, arg1_2: typeof arg0, arg2: typeof arg1, arg3: unknown) => void) & typeof method_4515)(
                    (var3.field_1395 as { method_1117: () => number[] }).method_1117(),
                    arg0,
                    arg1,
                    var3.field_590
                );
            } else if (var3.field_1395 === null) {
                (method_4515 as ((arg0_2: unknown, arg1_2: typeof arg0, arg2: typeof arg1, arg3: unknown) => void) & typeof method_4515)(
                    (var3.field_1396 as ({} | undefined) & { method_1117: () => number[] }).method_1117(),
                    arg0,
                    arg1,
                    var3.field_590
                );
            } else {
                const var4 = (var3.field_1395 as ({} | undefined) & { method_1117: () => unknown }).method_1117();
                if (!this.field_1306!.method_1260() || var3.field_1394 === var3.field_1393) {
                    (
                        method_4515 as ((arg0_2: unknown, arg1_2: typeof arg0, arg2: typeof arg1, arg3: unknown) => void) &
                            typeof method_4515
                    )(var4, arg0, arg1, var3.field_590);
                } else {
                    const var5 = (var3.field_1395 as ({} | undefined) & { method_1119: () => unknown }).method_1119();
                    const var6 = (var3.field_1396 as ({} | undefined) & { method_1117: () => unknown }).method_1117();
                    const var7 = (var3.field_1396 as ({} | undefined) & { method_1119: () => unknown }).method_1119();
                    const var8 = (var3.field_1395 as ({} | undefined) & { method_1116: () => unknown }).method_1116();

                    if ((var8 as number) > var3.field_1394) {
                        var1 = (var8 as number) - var3.field_1394;
                    } else {
                        var1 = var3.field_1305 - var3.field_1394;
                    }
                    const var9 = var3.field_1393 - var3.field_1394;
                    const var10 = var9 / var1;
                    const var11 = AnimationConstants.field_642;
                    for (let var12 = 0; var12 < var11; var12++) {
                        arg1[var12] = AnimationConstants.field_643[var12];
                    }
                    for (let var13 = 0; var13 < arg0.length; var13++) {
                        if (arg0[var13] !== undefined) {
                            const var14 = arg0[var13] * var11;
                            if (var14 === 0) {
                                throw new Error('632 ');
                            }
                            let var15 = var4;
                            if (var13 * var11 >= (var4 as { length: number }).length) {
                                var15 = AnimationConstants.field_656;
                            }
                            let var16 = var6;
                            if (var13 * var11 >= (var6 as { length: number }).length) {
                                var16 = AnimationConstants.field_656;
                            }
                            if ((var5 !== null && ((var5 as typeof var5 & number[])[var13] & AnimationConstants.field_652) !== 0) || (var7 !== null && ((var7 as typeof var7 & number[])[var13] & AnimationConstants.field_651) !== 0)) {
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

// 789 obf: bootstrap.qc.b
method_4514 = (arg0: number[], arg1: number[], arg2: number[]): void => {
    for (let var1 = 0; var1 < 4; var1++) {
        arg2[var1] = AnimationConstants.field_641[var1];
    }
    for (let var2 = 0; var2 < arg1.length; var2++) {
        if (arg1[var2] !== undefined) {
            const var3 = arg1[var2] * 4;
            if (var3 === 0) {
                throw new Error('631 ');
            }
            let var4: number[] | Float32Array<ArrayBufferLike> = arg0;
            if (var2 * 4 >= arg0.length) {
                var4 = AnimationConstants.field_655;
            }
            for (let var5 = 0; var5 < 4; var5++) {
                arg2[var3 + var5] = var4[var2 * 4 + var5];
            }
        }
    }
};

// 789 obf: bootstrap.qc.c
method_4515 = (arg0: number[], arg1: number[], arg2: number[]): void => {
    const var1 = AnimationConstants.field_642;
    for (let var2 = 0; var2 < var1; var2++) {
        arg2[var2] = AnimationConstants.field_643[var2];
    }
    for (let var3 = 0; var3 < arg1.length; var3++) {
        if (arg1[var3] !== undefined) {
            const var4 = arg1[var3] * var1;
            if (var4 === 0) {
                throw new Error('633 ');
            }
            let var5: number[] | Float32Array<ArrayBufferLike> = arg0;
            if (var3 * var1 >= arg0.length) {
                var5 = AnimationConstants.field_656;
            }
            for (let var6 = 0; var6 < var1; var6++) {
                arg2[var4 + var6] = var5[var3 * var1 + var6];
            }
        }
    }
};
// 789 obf: bootstrap.qc.d
class AnimationBlenderDInstanceImpl {
    // 789 obf: bootstrap.qc.d._gej
    field_1393: number;
    // 789 obf: bootstrap.qc.d._geu
    field_1394: number;
    // 789 obf: bootstrap.qc.d._bvr
    field_1305: number;
    // 789 obf: bootstrap.qc.d._gew
    field_1395: unknown;
    // 789 obf: bootstrap.qc.d._gex
    field_1396: unknown;
    // 789 obf: bootstrap.qc.d._cci
    field_590: unknown;

    // 789 obf: bootstrap.qc.d.<init>
    constructor(arg0: number, arg1: number, arg2: number, arg3: AnimationFrameRT7 | null, arg4: AnimationFrameRT7 | null, arg5: unknown) {
        this.field_1393 = arg0;
        this.field_1394 = arg1;
        this.field_1305 = arg1;
        this.field_1395 = arg3;
        this.field_1396 = arg4;
        this.field_590 = arg5;
    }

    // 789 obf: bootstrap.qc.d._gel
    method_517(
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: AnimationFrameRT7 | null,
        arg4: AnimationFrameRT7 | null,
        arg5: unknown
    ): void {
        this.field_1393 = arg0;
        this.field_1394 = arg1;
        this.field_1305 = arg1;
        this.field_1395 = arg3;
        this.field_1396 = arg4;
        this.field_590 = arg5;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
