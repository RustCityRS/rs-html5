import type { class_64 } from '../../../unidentified/class_64';
import type { AnimationFrameRT7 } from '../../../graphics/runetek7/animation/AnimationFrameRT7';
import { AnimationConstants } from '../../../graphics/runetek7/animation/AnimationConstants';

// 855 obf: bootstrap.yw.d
type AnimationBlenderDInstance = AnimationBlenderDInstanceImpl;
// 855 obf: bootstrap.yw.b
let method_4627: (arg0: number[], arg1: number[], arg2: number[]) => void;
// 855 obf: bootstrap.yw.c
let method_4628: (arg0: number[], arg1: number[], arg2: number[]) => void;

// 855 obf: bootstrap.yw
export class AnimationBlender {
    // 855 obf: bootstrap.yw._bve
    field_1089:
        | {
              method_1061: () => number[];
              method_1064: () => boolean;
              method_1062: () => Float32Array<ArrayBufferLike>;
              method_1063: () => Float32Array<ArrayBufferLike>;
          }
        | undefined;
    // 855 obf: bootstrap.yw._ggr
    private field_1878: AnimationBlenderDInstance[];
    // 855 obf: bootstrap.yw._bvj
    modifiesAlpha: boolean;
    // 855 obf: bootstrap.yw._ggt
    private field_1879: boolean;
    // 855 obf: bootstrap.yw._ggv
    field_1873!: number;

    // 855 obf: bootstrap.yw.<init>
    constructor() {
        this.field_1089 = undefined;
        this.field_1878 = new Array<AnimationBlenderDInstance>(0);
        this.modifiesAlpha = false;
        this.field_1879 = false;
    }

    // 855 obf: bootstrap.yw._bkr
    method_948(): boolean {
        return this.modifiesAlpha;
    }

    // 855 obf: bootstrap.yw._czc
    method_441(): void {
        this.field_1089 = undefined;
        this.field_1873 = -1;
        this.field_1878 = new Array<AnimationBlenderDInstance>(0);
        this.modifiesAlpha = false;
        this.field_1879 = false;
    }

    // 855 obf: bootstrap.yw._ggw
    method_588(
        arg0:
            | {
                  method_1061: () => number[];
                  method_1064: () => boolean;
                  method_1062: () => Float32Array<ArrayBufferLike>;
                  method_1063: () => Float32Array<ArrayBufferLike>;
              }
            | undefined,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: AnimationFrameRT7 | null,
        arg5: AnimationFrameRT7 | null,
        arg6: boolean,
        arg7?: class_64
    ): void {
        this.field_1089 = arg0;
        this.modifiesAlpha = arg6;
        let var1 = 0;
        let var2 = undefined;
        if (arg7 !== undefined) {
            var1 = arg7.method_1623();
            var2 = arg7.method_1624();
        }
        if (this.field_1878[var1] === undefined) {
            this.field_1878[var1] = new AnimationBlenderDInstanceImpl(arg1, arg2, arg3, arg4, arg5, var2);
        } else {
            this.field_1878[var1].method_588(arg1, arg2, arg3, arg4, arg5, var2);
        }
        if (var2 !== undefined) {
            this.field_1879 = true;
        }
    }

    // 855 obf: bootstrap.yw._ggy
    method_791(arg0: number[], arg1: number, arg2: number[]): number[] {
        let var1: number;

        const var2 = this.field_1089!.method_1061();
        if (this.field_1879) {
            for (let var3 = 0; var3 < arg2.length; var3++) {
                arg2[var3] = var2[var3];
            }
        }
        for (let var4 = 0; var4 < this.field_1878.length; var4++) {
            const var5 = this.field_1878[var4];
            if (var5 === undefined) {
                continue;
            }
            if (var5.field_1873 < 0 || (var5.field_1876 === null && var5.field_1875 === null)) {
                if (arg0 !== null) {
                    for (arg1 = 0; arg1 < arg0.length; arg1++) {
                        if (arg0[arg1] === undefined) {
                            continue;
                        }
                        let var6 = 1;
                        if (var5.field_1877 !== undefined) {
                            var6 = (var5.field_1877 as ({} | null) & number[])[arg1];
                        }
                        const var7 = arg0[arg1] * 12;
                        for (let var8 = 0; var8 < 12; var8++) {
                            arg2[var7 + var8] = arg2[var7 + var8] * (1 - var6) + var2[arg1 * 12 + var8] * var6;
                        }
                    }
                } else {
                    let var9 = 1;
                    if (var5.field_1877 !== undefined) {
                        var9 = (var5.field_1877 as ({} | null) & number[])[arg1];
                    }
                    for (let var10 = 0; var10 < 12; var10++) {
                        arg2[var10] = arg2[var10] * (1 - var9) + var2[var10] * var9;
                    }
                }
            } else if (var5.field_1876 === null) {
                (var5.field_1875 as { method_1049: (arg0: number[], arg1: number, arg2: number[], arg3: unknown) => void }).method_1049(
                    arg0,
                    arg1,
                    arg2,
                    var5.field_1877
                );
            } else if (var5.field_1875 === null) {
                (
                    var5.field_1876 as ({} | undefined) & {
                        method_1049: (arg0: number[], arg1: number, arg2: number[], arg3: unknown) => void;
                    }
                ).method_1049(arg0, arg1, arg2, var5.field_1877);
            } else if (!this.field_1089!.method_1064() || var5.field_1874 === var5.field_1873) {
                (
                    var5.field_1875 as ({} | undefined) & {
                        method_1049: (arg0: number[], arg1: number, arg2: number[], arg3: unknown) => void;
                    }
                ).method_1049(arg0, arg1, arg2, var5.field_1877);
            } else {
                const var11 = (var5.field_1875 as ({} | undefined) & { method_1045: () => unknown }).method_1045();

                if ((var11 as number) > var5.field_1874) {
                    var1 = (var11 as number) - var5.field_1874;
                } else {
                    var1 = var5.field_1088 - var5.field_1874;
                }
                const var12 = var5.field_1873 - var5.field_1874;
                const var13 = var12 / var1;
                (
                    var5.field_1875 as ({} | undefined) & {
                        method_1050: (
                            arg0: {} | undefined,
                            arg1: number,
                            arg2: number[],
                            arg3: number,
                            arg4: number[],
                            arg5: unknown
                        ) => void;
                    }
                ).method_1050(var5.field_1876, var13, arg0, arg1, arg2, var5.field_1877);
            }
        }
        return arg2;
    }

    // 855 obf: bootstrap.yw._gha
    method_792(arg0: number[], arg1: number[]): unknown {
        let var1: number;

        for (let var2 = 0; var2 < this.field_1878.length; var2++) {
            const var3 = this.field_1878[var2];
            if (var3 === undefined) {
                continue;
            }
            if (var3.field_1873 < 0 || (var3.field_1876 === null && var3.field_1875 === null)) {
                return this.field_1089!.method_1062();
            }
            if (var3.field_1876 === null) {
                (method_4627 as ((arg0_2: unknown, arg1_2: typeof arg0, arg2: typeof arg1, arg3: unknown) => void) & typeof method_4627)(
                    (var3.field_1875 as { method_792: () => number[] }).method_792(),
                    arg0,
                    arg1,
                    var3.field_1877
                );
            } else if (var3.field_1875 === null) {
                (method_4627 as ((arg0_2: unknown, arg1_2: typeof arg0, arg2: typeof arg1, arg3: unknown) => void) & typeof method_4627)(
                    (var3.field_1876 as ({} | undefined) & { method_792: () => number[] }).method_792(),
                    arg0,
                    arg1,
                    var3.field_1877
                );
            } else {
                const var4 = (var3.field_1875 as ({} | undefined) & { method_792: () => unknown }).method_792();
                if (!this.field_1089!.method_1064() || var3.field_1874 === var3.field_1873) {
                    (
                        method_4627 as ((arg0_2: unknown, arg1_2: typeof arg0, arg2: typeof arg1, arg3: unknown) => void) &
                            typeof method_4627
                    )(var4, arg0, arg1, var3.field_1877);
                } else {
                    const var5 = (var3.field_1875 as ({} | undefined) & { method_1047: () => unknown }).method_1047();
                    const var6 = (var3.field_1876 as ({} | undefined) & { method_792: () => unknown }).method_792();
                    const var7 = (var3.field_1876 as ({} | undefined) & { method_1047: () => unknown }).method_1047();
                    const var8 = (var3.field_1875 as ({} | undefined) & { method_1045: () => unknown }).method_1045();

                    if ((var8 as number) > var3.field_1874) {
                        var1 = (var8 as number) - var3.field_1874;
                    } else {
                        var1 = var3.field_1088 - var3.field_1874;
                    }
                    const var9 = var3.field_1873 - var3.field_1874;
                    const var10 = var9 / var1;
                    for (let var11 = 0; var11 < 4; var11++) {
                        arg1[var11] = AnimationConstants.field_673[var11];
                    }
                    for (let var12 = 0; var12 < arg0.length; var12++) {
                        if (arg0[var12] !== undefined) {
                            const var13 = arg0[var12] * 4;
                            if (var13 === 0) {
                                throw new Error('992 ');
                            }
                            let var14 = var4;
                            if (var12 * 4 >= (var4 as { length: number }).length) {
                                var14 = AnimationConstants.field_687;
                            }
                            let var15 = var6;
                            if (var12 * 4 >= (var6 as { length: number }).length) {
                                var15 = AnimationConstants.field_687;
                            }
                            if ((var5 !== null && ((var5 as typeof var5 & number[])[var12] & AnimationConstants.field_684) !== 0) || (var7 !== null && ((var7 as typeof var7 & number[])[var12] & AnimationConstants.field_683) !== 0)) {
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

    // 855 obf: bootstrap.yw._ghe
    method_793(arg0: number[], arg1: number[]): unknown {
        let var1: number;

        for (let var2 = 0; var2 < this.field_1878.length; var2++) {
            const var3 = this.field_1878[var2];
            if (var3 === undefined) {
                continue;
            }
            if (var3.field_1873 < 0 || (var3.field_1876 === null && var3.field_1875 === null)) {
                return this.field_1089!.method_1063();
            }
            if (var3.field_1876 === null) {
                (method_4628 as ((arg0_2: unknown, arg1_2: typeof arg0, arg2: typeof arg1, arg3: unknown) => void) & typeof method_4628)(
                    (var3.field_1875 as { method_1046: () => number[] }).method_1046(),
                    arg0,
                    arg1,
                    var3.field_1877
                );
            } else if (var3.field_1875 === null) {
                (method_4628 as ((arg0_2: unknown, arg1_2: typeof arg0, arg2: typeof arg1, arg3: unknown) => void) & typeof method_4628)(
                    (var3.field_1876 as ({} | undefined) & { method_1046: () => number[] }).method_1046(),
                    arg0,
                    arg1,
                    var3.field_1877
                );
            } else {
                const var4 = (var3.field_1875 as ({} | undefined) & { method_1046: () => unknown }).method_1046();
                if (!this.field_1089!.method_1064() || var3.field_1874 === var3.field_1873) {
                    (
                        method_4628 as ((arg0_2: unknown, arg1_2: typeof arg0, arg2: typeof arg1, arg3: unknown) => void) &
                            typeof method_4628
                    )(var4, arg0, arg1, var3.field_1877);
                } else {
                    const var5 = (var3.field_1875 as ({} | undefined) & { method_1048: () => unknown }).method_1048();
                    const var6 = (var3.field_1876 as ({} | undefined) & { method_1046: () => unknown }).method_1046();
                    const var7 = (var3.field_1876 as ({} | undefined) & { method_1048: () => unknown }).method_1048();
                    const var8 = (var3.field_1875 as ({} | undefined) & { method_1045: () => unknown }).method_1045();

                    if ((var8 as number) > var3.field_1874) {
                        var1 = (var8 as number) - var3.field_1874;
                    } else {
                        var1 = var3.field_1088 - var3.field_1874;
                    }
                    const var9 = var3.field_1873 - var3.field_1874;
                    const var10 = var9 / var1;
                    const var11 = AnimationConstants.field_674;
                    for (let var12 = 0; var12 < var11; var12++) {
                        arg1[var12] = AnimationConstants.field_675[var12];
                    }
                    for (let var13 = 0; var13 < arg0.length; var13++) {
                        if (arg0[var13] !== undefined) {
                            const var14 = arg0[var13] * var11;
                            if (var14 === 0) {
                                throw new Error('994 ');
                            }
                            let var15 = var4;
                            if (var13 * var11 >= (var4 as { length: number }).length) {
                                var15 = AnimationConstants.field_688;
                            }
                            let var16 = var6;
                            if (var13 * var11 >= (var6 as { length: number }).length) {
                                var16 = AnimationConstants.field_688;
                            }
                            if ((var5 !== null && ((var5 as typeof var5 & number[])[var13] & AnimationConstants.field_684) !== 0) || (var7 !== null && ((var7 as typeof var7 & number[])[var13] & AnimationConstants.field_683) !== 0)) {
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

// 855 obf: bootstrap.yw.b
method_4627 = (arg0: number[], arg1: number[], arg2: number[]): void => {
    for (let var1 = 0; var1 < 4; var1++) {
        arg2[var1] = AnimationConstants.field_673[var1];
    }
    for (let var2 = 0; var2 < arg1.length; var2++) {
        if (arg1[var2] !== undefined) {
            const var3 = arg1[var2] * 4;
            if (var3 === 0) {
                throw new Error('993 ');
            }
            let var4: number[] | Float32Array<ArrayBufferLike> = arg0;
            if (var2 * 4 >= arg0.length) {
                var4 = AnimationConstants.field_687;
            }
            for (let var5 = 0; var5 < 4; var5++) {
                arg2[var3 + var5] = var4[var2 * 4 + var5];
            }
        }
    }
};

// 855 obf: bootstrap.yw.c
method_4628 = (arg0: number[], arg1: number[], arg2: number[]): void => {
    const var1 = AnimationConstants.field_674;
    for (let var2 = 0; var2 < var1; var2++) {
        arg2[var2] = AnimationConstants.field_675[var2];
    }
    for (let var3 = 0; var3 < arg1.length; var3++) {
        if (arg1[var3] !== undefined) {
            const var4 = arg1[var3] * var1;
            if (var4 === 0) {
                throw new Error('995 ');
            }
            let var5: number[] | Float32Array<ArrayBufferLike> = arg0;
            if (var3 * var1 >= arg0.length) {
                var5 = AnimationConstants.field_688;
            }
            for (let var6 = 0; var6 < var1; var6++) {
                arg2[var4 + var6] = var5[var3 * var1 + var6];
            }
        }
    }
};
// 855 obf: bootstrap.yw.d
class AnimationBlenderDInstanceImpl {
    // 855 obf: bootstrap.yw.d._ggv
    field_1873: number;
    // 855 obf: bootstrap.yw.d._ghh
    field_1874: number;
    // 855 obf: bootstrap.yw.d._bvi
    field_1088: number;
    // 855 obf: bootstrap.yw.d._ghi
    field_1875: unknown;
    // 855 obf: bootstrap.yw.d._ghk
    field_1876: unknown;
    // 855 obf: bootstrap.yw.d._cbx
    field_1877: unknown;

    // 855 obf: bootstrap.yw.d.<init>
    constructor(arg0: number, arg1: number, arg2: number, arg3: AnimationFrameRT7 | null, arg4: AnimationFrameRT7 | null, arg5: unknown) {
        this.field_1873 = arg0;
        this.field_1874 = arg1;
        this.field_1088 = arg1;
        this.field_1875 = arg3;
        this.field_1876 = arg4;
        this.field_1877 = arg5;
    }

    // 855 obf: bootstrap.yw.d._ggw
    method_588(
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: AnimationFrameRT7 | null,
        arg4: AnimationFrameRT7 | null,
        arg5: unknown
    ): void {
        this.field_1873 = arg0;
        this.field_1874 = arg1;
        this.field_1088 = arg1;
        this.field_1875 = arg3;
        this.field_1876 = arg4;
        this.field_1877 = arg5;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
