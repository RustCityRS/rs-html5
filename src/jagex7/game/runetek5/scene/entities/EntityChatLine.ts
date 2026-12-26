import { FontRenderer } from '../../../../graphics/runetek7/fonts/FontRenderer';
import { TextAlignment } from '../../../../graphics/runetek7/fonts/TextAlignment';

// 789 obf: bootstrap.bng.d
const field_5203 = [0xffff00ff, 0xff0000ff, 0xff00ff, 0xffffff, 0xff00ffff, 0xffffffff];
// 789 obf: bootstrap.bng.c
const field_5204 = {
    // 789 obf: bootstrap.bng.x
    x: new Array<number>(500),
    // 789 obf: bootstrap.bng.y
    y: new Array<number>(500)
};
// 789 obf: bootstrap.bng.a
const field_5205 = new Array<unknown>(4);

// 789 obf: bootstrap.bng.b
// 789 obf: bootstrap.bng
export class EntityChatLine {
    readonly #field_1:
        | {
              // 789 obf: bootstrap._bxb
              field_1482: { getGraphicsDefaults: () => { method_1443: () => unknown } };
              // 789 obf: bootstrap._bj
              field_259: {
                  method_191: () => void;
                  method_1333: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                  method_192: () => void;
              };
          }
        | undefined;
    readonly #field_2:
        | {
              // 789 obf: bootstrap.length
              length: number;
          }
        | undefined;
    readonly #field_3: number;
    readonly #field_4: number;
    readonly #field_5: number;
    #field_6: number | undefined;
    #field_7 = 0;

    // 789 obf: bootstrap.bng.<init>
    constructor(arg0: {
        // 789 obf: bootstrap.text
        text: string;
        // 789 obf: bootstrap._lhl
        field_1478: number;
        // 789 obf: bootstrap._lhn
        field_1479: number;
        // 789 obf: bootstrap._lho
        field_1480: number;
        // 789 obf: bootstrap._hk
        field_1481: unknown;
    }) {
        if (arg0.text === undefined || arg0.field_1478 === undefined || arg0.field_1479 === undefined || arg0.field_1480 === undefined || arg0.field_1481 === undefined) {
            throw new Error('882 ');
        }
        this.#field_2 = arg0.text;
        this.#field_3 = arg0.field_1478;
        this.#field_4 = arg0.field_1479;
        this.#field_5 = arg0.field_1480;
        this.#field_1 = arg0.field_1481 as
            | {
                  // 789 obf: bootstrap._bxb
                  field_1482: { getGraphicsDefaults: () => { method_1443: () => unknown } };
                  // 789 obf: bootstrap._bj
                  field_259: {
                      method_191: () => void;
                      method_1333: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                      method_192: () => void;
                  };
              }
            | undefined;
    }

    // 789 obf: bootstrap.bng._etz
    method_931(): { length: number } | undefined {
        return this.#field_2;
    }

    // 789 obf: bootstrap.bng._lhi
    method_1441(): number | undefined {
        return this.#field_3;
    }

    // 789 obf: bootstrap.bng._kiz
    method_643(): {} | null | undefined {
        return this.#field_4;
    }

    // 789 obf: bootstrap.bng._lhj
    method_1442(): number {
        return this.#field_5;
    }

    // 789 obf: bootstrap.bng._it
    mainDraw(
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: { method_813: () => { method_820: () => number } | { method_814: () => number } },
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
        if (this.#field_1!.field_1482.getGraphicsDefaults().method_1443()) {
            let var7_2 = 0xffff00ff;
            if (this.#field_3 < 6) {
                var7_2 = field_5203[this.#field_3];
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
                    field_5204.x[var8] = 1;
                    field_5204.y[var8] = Math.floor(Math.sin(var8 / 2 + this.#field_7 / 5) * 5);
                }
                (
                    FontRenderer.method_826 as ((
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
                        arg10: typeof field_5204
                    ) => void) &
                        typeof FontRenderer.method_826
                )(this.#field_2 as string, arg0, arg1, arg3, arg2, TextAlignment.field_579, var7_2, 255, undefined, undefined, field_5204);
            } else if (selector2 === 2) {
                for (let var9 = 0; var9 < this.#field_2!.length; var9++) {
                    field_5204.x[var9] = Math.floor(Math.sin(var9 / 5 + this.#field_7 / 5) * 5);
                    field_5204.y[var9] = Math.floor(Math.sin(var9 / 3 + this.#field_7 / 5) * 5);
                }
                (
                    FontRenderer.method_826 as ((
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
                        arg10: typeof field_5204
                    ) => void) &
                        typeof FontRenderer.method_826
                )(this.#field_2 as string, arg0, arg1, arg3, arg2, TextAlignment.field_579, var7_2, 255, undefined, undefined, field_5204);
            } else if (selector2 === 3) {
                var2_2 = 7 - Math.floor(((Date.now() - this.#field_6) / (this.#field_5 - this.#field_6)) * 7);
                for (let var10 = 0; var10 < this.#field_2!.length; var10++) {
                    field_5204.x[var10] = 1;
                    field_5204.y[var10] = Math.floor(Math.sin(var10 / 1.5 + this.#field_7) * var2_2);
                }
                (
                    FontRenderer.method_826 as ((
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
                        arg10: typeof field_5204
                    ) => void) &
                        typeof FontRenderer.method_826
                )(this.#field_2 as string, arg0, arg1, arg3, arg2, TextAlignment.field_579, var7_2, 255, undefined, undefined, field_5204);
            } else if (selector2 === 4) {
                var3_2 = arg2 + 50;
                var1_2 = 2 * var3_2 - Math.floor(((Date.now() - this.#field_6) / (this.#field_5 - this.#field_6)) * 2 * var3_2);
                var4_2 = var1_2 - var3_2;
                this.#field_1!.field_259.method_191();
                this.#field_1!.field_259.method_1333(
                    arg0 - 50,
                    arg1 -
                        (
                            arg3.method_813() as ({ method_820: () => number } | { method_814: () => number }) & {
                                method_820: () => number;
                            }
                        ).method_820(),
                    arg0 + 50,
                    arg1 +
                        (
                            arg3.method_813() as ({ method_820: () => number } | { method_814: () => number }) & {
                                method_814: () => number;
                            }
                        ).method_814()
                );
                (
                    FontRenderer.method_823 as ((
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
                        typeof FontRenderer.method_823
                )(this.#field_2 as string, arg0 + var4_2, arg1, arg3, arg2, TextAlignment.field_579, var7_2, 255, undefined, undefined);
                this.#field_1!.field_259.method_192();
            } else if (selector2 === 5) {
                var1_2 = 150 - Math.floor(((Date.now() - this.#field_6) / (this.#field_5 - this.#field_6)) * 150);
                var5_2 =
                    (
                        arg3.method_813() as ({ method_820: () => number } | { method_814: () => number }) & {
                            method_820: () => number;
                        }
                    ).method_820() +
                    (
                        arg3.method_813() as ({ method_820: () => number } | { method_814: () => number }) & {
                            method_814: () => number;
                        }
                    ).method_814();
                var6_2 = 0;
                if (var1_2 < 25) {
                    var6_2 = ((25 - var1_2) / -25) * var5_2;
                } else if (var1_2 > 125) {
                    var6_2 = ((var1_2 - 125) / 25) * var5_2;
                }

                this.#field_1!.field_259.method_191();
                this.#field_1!.field_259.method_1333(arg0 - arg2, arg1, arg0 + arg2, arg1 + var5_2);
                (
                    FontRenderer.method_823 as ((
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
                        typeof FontRenderer.method_823
                )(this.#field_2 as string, arg0, arg1 + var6_2, arg3, arg2, TextAlignment.field_579, var7_2, 255, undefined, undefined);
                this.#field_1!.field_259.method_192();
            } else {
                (
                    FontRenderer.method_823 as ((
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
                        typeof FontRenderer.method_823
                )(this.#field_2 as string, arg0, arg1, arg3, arg2, TextAlignment.field_579, var7_2, 255, undefined, undefined);
            }
            this.#field_7++;
        } else {
            (
                FontRenderer.method_823 as ((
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
                    typeof FontRenderer.method_823
            )(this.#field_2 as string, arg0, arg1, arg3, arg2, TextAlignment.field_579, 0xffff00ff, 255, undefined, undefined);
        }
    }
}
