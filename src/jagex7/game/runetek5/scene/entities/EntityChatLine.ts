import { FontRenderer } from '../../../../graphics/runetek7/fonts/FontRenderer';
import { TextAlignment } from '../../../../graphics/runetek7/fonts/TextAlignment';

// 831 obf: bootstrap.hj.d
const field_5516 = [0xffff00ff, 0xff0000ff, 0xff00ff, 0xffffff, 0xff00ffff, 0xffffffff];
// 831 obf: bootstrap.hj.c
const field_5517 = {
    // 831 obf: bootstrap.hj.x
    x: new Array<number>(500),
    // 831 obf: bootstrap.hj.y
    y: new Array<number>(500)
};
// 831 obf: bootstrap.hj.a
const field_5518 = new Array<unknown>(4);

// 831 obf: bootstrap.hj.b
// 831 obf: bootstrap.hj
export class EntityChatLine {
    readonly #field_1:
        | {
              // 831 obf: bootstrap._bxs
              field_2119: { getGraphicsDefaults: () => { method_1591: () => unknown } };
              // 831 obf: bootstrap._bh
              field_936: {
                  method_764: () => void;
                  method_1117: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                  method_765: () => void;
              };
          }
        | undefined;
    readonly #field_2:
        | {
              // 831 obf: bootstrap.length
              length: number;
          }
        | undefined;
    readonly #field_3: number;
    readonly #field_4: number;
    readonly #field_5: number;
    #field_6: number | undefined;
    #field_7 = 0;

    // 831 obf: bootstrap.hj.<init>
    constructor(arg0: {
        // 831 obf: bootstrap.text
        text: string;
        // 831 obf: bootstrap._lsg
        field_2115: number;
        // 831 obf: bootstrap._lsh
        field_2116: number;
        // 831 obf: bootstrap._lsi
        field_2117: number;
        // 831 obf: bootstrap._hn
        field_2118: unknown;
    }) {
        if (arg0.text === undefined || arg0.field_2115 === undefined || arg0.field_2116 === undefined || arg0.field_2117 === undefined || arg0.field_2118 === undefined) {
            throw new Error('452 ');
        }
        this.#field_2 = arg0.text;
        this.#field_3 = arg0.field_2115;
        this.#field_4 = arg0.field_2116;
        this.#field_5 = arg0.field_2117;
        this.#field_1 = arg0.field_2118 as
            | {
                  // 831 obf: bootstrap._bxs
                  field_2119: { getGraphicsDefaults: () => { method_1591: () => unknown } };
                  // 831 obf: bootstrap._bh
                  field_936: {
                      method_764: () => void;
                      method_1117: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                      method_765: () => void;
                  };
              }
            | undefined;
    }

    // 831 obf: bootstrap.hj._exl
    method_1409(): { length: number } | undefined {
        return this.#field_2;
    }

    // 831 obf: bootstrap.hj._lsd
    method_1589(): number | undefined {
        return this.#field_3;
    }

    // 831 obf: bootstrap.hj._kte
    method_144(): {} | null | undefined {
        return this.#field_4;
    }

    // 831 obf: bootstrap.hj._lsf
    method_1590(): number {
        return this.#field_5;
    }

    // 831 obf: bootstrap.hj._iv
    mainDraw(
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: { method_1385: () => { method_1392: () => number } | { method_1386: () => number } },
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
        if (this.#field_1!.field_2119.getGraphicsDefaults().method_1591()) {
            let var7_2 = 0xffff00ff;
            if (this.#field_3 < 6) {
                var7_2 = field_5516[this.#field_3];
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
                    field_5517.x[var8] = 1;
                    field_5517.y[var8] = Math.floor(Math.sin(var8 / 2 + this.#field_7 / 5) * 5);
                }
                (
                    FontRenderer.method_1397 as ((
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
                        arg10: typeof field_5517
                    ) => void) &
                        typeof FontRenderer.method_1397
                )(this.#field_2 as string, arg0, arg1, arg3, arg2, TextAlignment.field_873, var7_2, 255, undefined, undefined, field_5517);
            } else if (selector2 === 2) {
                for (let var9 = 0; var9 < this.#field_2!.length; var9++) {
                    field_5517.x[var9] = Math.floor(Math.sin(var9 / 5 + this.#field_7 / 5) * 5);
                    field_5517.y[var9] = Math.floor(Math.sin(var9 / 3 + this.#field_7 / 5) * 5);
                }
                (
                    FontRenderer.method_1397 as ((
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
                        arg10: typeof field_5517
                    ) => void) &
                        typeof FontRenderer.method_1397
                )(this.#field_2 as string, arg0, arg1, arg3, arg2, TextAlignment.field_873, var7_2, 255, undefined, undefined, field_5517);
            } else if (selector2 === 3) {
                var2_2 = 7 - Math.floor(((Date.now() - this.#field_6) / (this.#field_5 - this.#field_6)) * 7);
                for (let var10 = 0; var10 < this.#field_2!.length; var10++) {
                    field_5517.x[var10] = 1;
                    field_5517.y[var10] = Math.floor(Math.sin(var10 / 1.5 + this.#field_7) * var2_2);
                }
                (
                    FontRenderer.method_1397 as ((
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
                        arg10: typeof field_5517
                    ) => void) &
                        typeof FontRenderer.method_1397
                )(this.#field_2 as string, arg0, arg1, arg3, arg2, TextAlignment.field_873, var7_2, 255, undefined, undefined, field_5517);
            } else if (selector2 === 4) {
                var3_2 = arg2 + 50;
                var1_2 = 2 * var3_2 - Math.floor(((Date.now() - this.#field_6) / (this.#field_5 - this.#field_6)) * 2 * var3_2);
                var4_2 = var1_2 - var3_2;
                this.#field_1!.field_936.method_764();
                this.#field_1!.field_936.method_1117(
                    arg0 - 50,
                    arg1 -
                        (
                            arg3.method_1385() as ({ method_1392: () => number } | { method_1386: () => number }) & {
                                method_1392: () => number;
                            }
                        ).method_1392(),
                    arg0 + 50,
                    arg1 +
                        (
                            arg3.method_1385() as ({ method_1392: () => number } | { method_1386: () => number }) & {
                                method_1386: () => number;
                            }
                        ).method_1386()
                );
                (
                    FontRenderer.method_1395 as ((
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
                        typeof FontRenderer.method_1395
                )(this.#field_2 as string, arg0 + var4_2, arg1, arg3, arg2, TextAlignment.field_873, var7_2, 255, undefined, undefined);
                this.#field_1!.field_936.method_765();
            } else if (selector2 === 5) {
                var1_2 = 150 - Math.floor(((Date.now() - this.#field_6) / (this.#field_5 - this.#field_6)) * 150);
                var5_2 =
                    (
                        arg3.method_1385() as ({ method_1392: () => number } | { method_1386: () => number }) & {
                            method_1392: () => number;
                        }
                    ).method_1392() +
                    (
                        arg3.method_1385() as ({ method_1392: () => number } | { method_1386: () => number }) & {
                            method_1386: () => number;
                        }
                    ).method_1386();
                var6_2 = 0;
                if (var1_2 < 25) {
                    var6_2 = ((25 - var1_2) / -25) * var5_2;
                } else if (var1_2 > 125) {
                    var6_2 = ((var1_2 - 125) / 25) * var5_2;
                }

                this.#field_1!.field_936.method_764();
                this.#field_1!.field_936.method_1117(arg0 - arg2, arg1, arg0 + arg2, arg1 + var5_2);
                (
                    FontRenderer.method_1395 as ((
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
                        typeof FontRenderer.method_1395
                )(this.#field_2 as string, arg0, arg1 + var6_2, arg3, arg2, TextAlignment.field_873, var7_2, 255, undefined, undefined);
                this.#field_1!.field_936.method_765();
            } else {
                (
                    FontRenderer.method_1395 as ((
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
                        typeof FontRenderer.method_1395
                )(this.#field_2 as string, arg0, arg1, arg3, arg2, TextAlignment.field_873, var7_2, 255, undefined, undefined);
            }
            this.#field_7++;
        } else {
            (
                FontRenderer.method_1395 as ((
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
                    typeof FontRenderer.method_1395
            )(this.#field_2 as string, arg0, arg1, arg3, arg2, TextAlignment.field_873, 0xffff00ff, 255, undefined, undefined);
        }
    }
}
