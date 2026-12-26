import { FontRenderer } from '../../../../graphics/runetek7/fonts/FontRenderer';
import { TextAlignment } from '../../../../graphics/runetek7/fonts/TextAlignment';

// 855 obf: bootstrap.bii.d
const field_5956 = [0xffff00ff, 0xff0000ff, 0xff00ff, 0xffffff, 0xff00ffff, 0xffffffff];
// 855 obf: bootstrap.bii.c
const field_5957 = {
    // 855 obf: bootstrap.bii.x
    x: new Array<number>(500),
    // 855 obf: bootstrap.bii.y
    y: new Array<number>(500)
};
// 855 obf: bootstrap.bii.a
const field_5958 = new Array<unknown>(4);

// 855 obf: bootstrap.bii.b
// 855 obf: bootstrap.bii
export class EntityChatLine {
    readonly #field_1:
        | {
              // 855 obf: bootstrap._bwq
              field_1322: { getGraphicsDefaults: () => { method_2959: () => unknown } };
              // 855 obf: bootstrap._bi
              field_129: {
                  method_183: () => void;
                  method_1088: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                  method_184: () => void;
              };
          }
        | undefined;
    readonly #field_2:
        | {
              // 855 obf: bootstrap.length
              length: number;
          }
        | undefined;
    readonly #field_3: number;
    readonly #field_4: number;
    readonly #field_5: number;
    #field_6: number | undefined;
    #field_7 = 0;

    // 855 obf: bootstrap.bii.<init>
    constructor(arg0: {
        // 855 obf: bootstrap.text
        text: string;
        // 855 obf: bootstrap._lre
        field_3195: number;
        // 855 obf: bootstrap._lrg
        field_3196: number;
        // 855 obf: bootstrap._lrh
        field_3197: number;
        // 855 obf: bootstrap._hn
        field_3189: unknown;
    }) {
        if (arg0.text === undefined || arg0.field_3195 === undefined || arg0.field_3196 === undefined || arg0.field_3197 === undefined || arg0.field_3189 === undefined) {
            throw new Error('1244 ');
        }
        this.#field_2 = arg0.text;
        this.#field_3 = arg0.field_3195;
        this.#field_4 = arg0.field_3196;
        this.#field_5 = arg0.field_3197;
        this.#field_1 = arg0.field_3189 as
            | {
                  // 855 obf: bootstrap._bwq
                  field_1322: { getGraphicsDefaults: () => { method_2959: () => unknown } };
                  // 855 obf: bootstrap._bi
                  field_129: {
                      method_183: () => void;
                      method_1088: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                      method_184: () => void;
                  };
              }
            | undefined;
    }

    // 855 obf: bootstrap.bii._etf
    method_1144(): { length: number } | undefined {
        return this.#field_2;
    }

    // 855 obf: bootstrap.bii._lrc
    method_2957(): number | undefined {
        return this.#field_3;
    }

    // 855 obf: bootstrap.bii._krv
    method_557(): {} | null | undefined {
        return this.#field_4;
    }

    // 855 obf: bootstrap.bii._lrd
    method_2958(): number {
        return this.#field_5;
    }

    // 855 obf: bootstrap.bii._iu
    mainDraw(
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: { method_1177: () => { method_1184: () => number } | { method_1178: () => number } },
        arg4?: unknown
    ): void {
        let var1_2: number | undefined = undefined;

        let var2_2: number | undefined = undefined;
        let var3_2: number | undefined = undefined;
        let var4_2: number | undefined = undefined;
        let var5_2: number | undefined = undefined;
        let var6_2: number | undefined = undefined;

        if (this.#field_6 === undefined) {
            this.#field_6 = Date.now();
        }
        if (this.#field_1!.field_1322.getGraphicsDefaults().method_2959()) {
            let var7_2 = 0xffff00ff;
            if (this.#field_3 < 6) {
                var7_2 = field_5956[this.#field_3];
            }
            const selector = this.#field_3;
            if (selector === 6) {
                var7_2 = this.#field_7 % 20 < 10 ? 0xff0000ff : 0xffff00ff;
            } else if (selector === 7) {
                var7_2 = this.#field_7 % 20 < 10 ? 65535 : 0xffffff;
            } else if (selector === 8) {
                var7_2 = this.#field_7 % 20 < 10 ? 0xb000ff : 0x80ff80ff;
            } else if (selector === 9) {
                var1_2 = 150 - Math.floor(((Date.now() - this.#field_6) / (this.#field_5 - this.#field_6)) * 150);
                if (var1_2 < 50) {
                    var7_2 = 0xff0000ff + 327680 * var1_2;
                } else if (var1_2 < 100) {
                    var7_2 = 0xffff00ff - 83886080 * (var1_2 - 50);
                } else if (var1_2 < 150) {
                    var7_2 = 0xff00ff + 1280 * (var1_2 - 100);
                }
            } else if (selector === 10) {
                var1_2 = 150 - Math.floor(((Date.now() - this.#field_6) / (this.#field_5 - this.#field_6)) * 150);
                if (var1_2 < 50) {
                    var7_2 = 0xff0000ff + 1280 * var1_2;
                } else if (var1_2 < 100) {
                    var7_2 = 0xff00ffff - 83886080 * (var1_2 - 50);
                } else if (var1_2 < 150) {
                    var7_2 = 65535 + 83886080 * (var1_2 - 100) - 1280 * (var1_2 - 100);
                }
            } else if (selector === 11) {
                var1_2 = 150 - Math.floor(((Date.now() - this.#field_6) / (this.#field_5 - this.#field_6)) * 150);
                if (var1_2 < 50) {
                    var7_2 = 0xffffffff - 83887360 * var1_2;
                } else if (var1_2 < 100) {
                    var7_2 = 0xff00ff + 83887360 * (var1_2 - 50);
                } else if (var1_2 < 150) {
                    var7_2 = 0xffffffff - 83886080 * (var1_2 - 100);
                }
            }
            const selector2 = this.#field_4;
            if (selector2 === 1) {
                for (let var8 = 0; var8 < this.#field_2!.length; var8++) {
                    field_5957.x[var8] = 1;
                    field_5957.y[var8] = Math.floor(Math.sin(var8 / 2 + this.#field_7 / 5) * 5);
                }
                (
                    FontRenderer.method_1189 as ((
                        arg0: string,
                        arg1: number,
                        arg2: number,
                        arg3_2: typeof arg3,
                        arg4: number,
                        arg5: number,
                        arg6: number,
                        arg7: number,
                        arg8: undefined,
                        arg9: undefined,
                        arg10: typeof field_5957
                    ) => void) &
                        typeof FontRenderer.method_1189
                )(this.#field_2 as string, arg0, arg1, arg3, arg2, TextAlignment.field_1319, var7_2, 255, undefined, undefined, field_5957);
            } else if (selector2 === 2) {
                for (let var9 = 0; var9 < this.#field_2!.length; var9++) {
                    field_5957.x[var9] = Math.floor(Math.sin(var9 / 5 + this.#field_7 / 5) * 5);
                    field_5957.y[var9] = Math.floor(Math.sin(var9 / 3 + this.#field_7 / 5) * 5);
                }
                (
                    FontRenderer.method_1189 as ((
                        arg0: string,
                        arg1: number,
                        arg2: number,
                        arg3_2: typeof arg3,
                        arg4: number,
                        arg5: number,
                        arg6: number,
                        arg7: number,
                        arg8: undefined,
                        arg9: undefined,
                        arg10: typeof field_5957
                    ) => void) &
                        typeof FontRenderer.method_1189
                )(this.#field_2 as string, arg0, arg1, arg3, arg2, TextAlignment.field_1319, var7_2, 255, undefined, undefined, field_5957);
            } else if (selector2 === 3) {
                var2_2 = 7 - Math.floor(((Date.now() - this.#field_6) / (this.#field_5 - this.#field_6)) * 7);
                for (let var10 = 0; var10 < this.#field_2!.length; var10++) {
                    field_5957.x[var10] = 1;
                    field_5957.y[var10] = Math.floor(Math.sin(var10 / 1.5 + this.#field_7) * var2_2);
                }
                (
                    FontRenderer.method_1189 as ((
                        arg0: string,
                        arg1: number,
                        arg2: number,
                        arg3_2: typeof arg3,
                        arg4: number,
                        arg5: number,
                        arg6: number,
                        arg7: number,
                        arg8: undefined,
                        arg9: undefined,
                        arg10: typeof field_5957
                    ) => void) &
                        typeof FontRenderer.method_1189
                )(this.#field_2 as string, arg0, arg1, arg3, arg2, TextAlignment.field_1319, var7_2, 255, undefined, undefined, field_5957);
            } else if (selector2 === 4) {
                var3_2 = arg2 + 50;
                var1_2 = 2 * var3_2 - Math.floor(((Date.now() - this.#field_6) / (this.#field_5 - this.#field_6)) * 2 * var3_2);
                var4_2 = var1_2 - var3_2;
                this.#field_1!.field_129.method_183();
                this.#field_1!.field_129.method_1088(
                    arg0 - 50,
                    arg1 -
                        (
                            arg3.method_1177() as ({ method_1184: () => number } | { method_1178: () => number }) & {
                                method_1184: () => number;
                            }
                        ).method_1184(),
                    arg0 + 50,
                    arg1 +
                        (
                            arg3.method_1177() as ({ method_1184: () => number } | { method_1178: () => number }) & {
                                method_1178: () => number;
                            }
                        ).method_1178()
                );
                (
                    FontRenderer.method_1187 as ((
                        arg0: string,
                        arg1: number,
                        arg2: number,
                        arg3_2: typeof arg3,
                        arg4: number,
                        arg5: number,
                        arg6: number,
                        arg7: number,
                        arg8: undefined,
                        arg9: undefined
                    ) => void) &
                        typeof FontRenderer.method_1187
                )(this.#field_2 as string, arg0 + var4_2, arg1, arg3, arg2, TextAlignment.field_1319, var7_2, 255, undefined, undefined);
                this.#field_1!.field_129.method_184();
            } else if (selector2 === 5) {
                var1_2 = 150 - Math.floor(((Date.now() - this.#field_6) / (this.#field_5 - this.#field_6)) * 150);
                var5_2 =
                    (
                        arg3.method_1177() as ({ method_1184: () => number } | { method_1178: () => number }) & {
                            method_1184: () => number;
                        }
                    ).method_1184() +
                    (
                        arg3.method_1177() as ({ method_1184: () => number } | { method_1178: () => number }) & {
                            method_1178: () => number;
                        }
                    ).method_1178();
                var6_2 = 0;
                if (var1_2 < 25) {
                    var6_2 = ((25 - var1_2) / -25) * var5_2;
                } else if (var1_2 > 125) {
                    var6_2 = ((var1_2 - 125) / 25) * var5_2;
                }

                this.#field_1!.field_129.method_183();
                this.#field_1!.field_129.method_1088(arg0 - arg2, arg1, arg0 + arg2, arg1 + var5_2);
                (
                    FontRenderer.method_1187 as ((
                        arg0: string,
                        arg1: number,
                        arg2: number,
                        arg3_2: typeof arg3,
                        arg4: number,
                        arg5: number,
                        arg6: number,
                        arg7: number,
                        arg8: undefined,
                        arg9: undefined
                    ) => void) &
                        typeof FontRenderer.method_1187
                )(this.#field_2 as string, arg0, arg1 + var6_2, arg3, arg2, TextAlignment.field_1319, var7_2, 255, undefined, undefined);
                this.#field_1!.field_129.method_184();
            } else {
                (
                    FontRenderer.method_1187 as ((
                        arg0: string,
                        arg1: number,
                        arg2: number,
                        arg3_2: typeof arg3,
                        arg4: number,
                        arg5: number,
                        arg6: number,
                        arg7: number,
                        arg8: undefined,
                        arg9: undefined
                    ) => void) &
                        typeof FontRenderer.method_1187
                )(this.#field_2 as string, arg0, arg1, arg3, arg2, TextAlignment.field_1319, var7_2, 255, undefined, undefined);
            }
            this.#field_7++;
        } else {
            (
                FontRenderer.method_1187 as ((
                    arg0: string,
                    arg1: number,
                    arg2: number,
                    arg3_2: typeof arg3,
                    arg4: number,
                    arg5: number,
                    arg6: number,
                    arg7: number,
                    arg8: undefined,
                    arg9: undefined
                ) => void) &
                    typeof FontRenderer.method_1187
            )(this.#field_2 as string, arg0, arg1, arg3, arg2, TextAlignment.field_1319, 0xffff00ff, 255, undefined, undefined);
        }
    }
}
