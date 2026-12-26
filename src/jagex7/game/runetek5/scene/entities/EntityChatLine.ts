import { FontRenderer } from '../../../../graphics/runetek7/fonts/FontRenderer';
import { TextAlignment } from '../../../../graphics/runetek7/fonts/TextAlignment';

// 858 obf: bootstrap.bd.d
const field_4108 = [0xffff00ff, 0xff0000ff, 0xff00ff, 0xffffff, 0xff00ffff, 0xffffffff];
// 858 obf: bootstrap.bd.c
const field_4109 = {
    // 858 obf: bootstrap.bd.x
    x: new Array<number>(500),
    // 858 obf: bootstrap.bd.y
    y: new Array<number>(500)
};
// 858 obf: bootstrap.bd.a
const field_4110 = new Array<unknown>(4);

// 858 obf: bootstrap.bd.b
// 858 obf: bootstrap.bd
export class EntityChatLine {
    readonly #field_1:
        | {
              // 858 obf: bootstrap._bxu
              field_1434: { getGraphicsDefaults: () => { method_1935: () => unknown } };
              // 858 obf: bootstrap._bg
              field_33: {
                  pushClipping: () => void;
                  setSubClipping: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                  popClipping: () => void;
              };
          }
        | undefined;
    readonly #field_2: {
        // 858 obf: bootstrap.length
        length: number;
    };
    readonly #field_3: number;
    readonly #field_4: number;
    readonly #field_5: number;
    #field_6: number | undefined;
    #field_7 = 0;

    // 858 obf: bootstrap.bd.<init>
    constructor(arg0: {
        // 858 obf: bootstrap.text
        text: string;
        // 858 obf: bootstrap._lqu
        field_1717: number;
        // 858 obf: bootstrap._lqw
        field_1718: number;
        // 858 obf: bootstrap._lqx
        field_1719: number;
        // 858 obf: bootstrap._hf
        field_1686: unknown;
    }) {
        if (arg0.text === undefined || arg0.field_1717 === undefined || arg0.field_1718 === undefined || arg0.field_1719 === undefined || arg0.field_1686 === undefined) {
            throw new Error('1317 ');
        }
        this.#field_2 = arg0.text;
        this.#field_3 = arg0.field_1717;
        this.#field_4 = arg0.field_1718;
        this.#field_5 = arg0.field_1719;
        this.#field_1 = arg0.field_1686 as
            | {
                  // 858 obf: bootstrap._bxu
                  field_1434: { getGraphicsDefaults: () => { method_1935: () => unknown } };
                  // 858 obf: bootstrap._bg
                  field_33: {
                      pushClipping: () => void;
                      setSubClipping: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                      popClipping: () => void;
                  };
              }
            | undefined;
    }

    // 858 obf: bootstrap.bd._ets
    method_909(): { length: number } | undefined {
        return this.#field_2;
    }

    // 858 obf: bootstrap.bd._lqq
    method_1934(): number | undefined {
        return this.#field_3;
    }

    // 858 obf: bootstrap.bd._krk
    getEffect(): {} | null | undefined {
        return this.#field_4;
    }

    // 858 obf: bootstrap.bd._lqs
    method_1882(): number {
        return this.#field_5;
    }

    // 858 obf: bootstrap.bd._il
    mainDraw(
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: { method_883: () => { method_890: () => number } | { method_884: () => number } },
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
        if (this.#field_1!.field_1434.getGraphicsDefaults().method_1935()) {
            let var7_2 = 0xffff00ff;
            if (this.#field_3 < 6) {
                var7_2 = field_4108[this.#field_3];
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
                for (let var8 = 0; var8 < this.#field_2.length; var8++) {
                    field_4109.x[var8] = 1;
                    field_4109.y[var8] = Math.floor(Math.sin(var8 / 2 + this.#field_7 / 5) * 5);
                }
                (
                    FontRenderer.method_895 as ((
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
                        arg10: typeof field_4109
                    ) => void) &
                        typeof FontRenderer.method_895
                )(this.#field_2 as string, arg0, arg1, arg3, arg2, TextAlignment.field_920, var7_2, 255, undefined, undefined, field_4109);
            } else if (selector2 === 2) {
                for (let var9 = 0; var9 < this.#field_2.length; var9++) {
                    field_4109.x[var9] = Math.floor(Math.sin(var9 / 5 + this.#field_7 / 5) * 5);
                    field_4109.y[var9] = Math.floor(Math.sin(var9 / 3 + this.#field_7 / 5) * 5);
                }
                (
                    FontRenderer.method_895 as ((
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
                        arg10: typeof field_4109
                    ) => void) &
                        typeof FontRenderer.method_895
                )(this.#field_2 as string, arg0, arg1, arg3, arg2, TextAlignment.field_920, var7_2, 255, undefined, undefined, field_4109);
            } else if (selector2 === 3) {
                var2_2 = 7 - Math.floor(((Date.now() - this.#field_6) / (this.#field_5 - this.#field_6)) * 7);
                for (let var10 = 0; var10 < this.#field_2.length; var10++) {
                    field_4109.x[var10] = 1;
                    field_4109.y[var10] = Math.floor(Math.sin(var10 / 1.5 + this.#field_7) * var2_2);
                }
                (
                    FontRenderer.method_895 as ((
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
                        arg10: typeof field_4109
                    ) => void) &
                        typeof FontRenderer.method_895
                )(this.#field_2 as string, arg0, arg1, arg3, arg2, TextAlignment.field_920, var7_2, 255, undefined, undefined, field_4109);
            } else if (selector2 === 4) {
                var3_2 = arg2 + 50;
                var1_2 = 2 * var3_2 - Math.floor(((Date.now() - this.#field_6) / (this.#field_5 - this.#field_6)) * 2 * var3_2);
                var4_2 = var1_2 - var3_2;
                this.#field_1!.field_33.pushClipping();
                this.#field_1!.field_33.setSubClipping(
                    arg0 - 50,
                    arg1 -
                        (
                            arg3.method_883() as ({ method_890: () => number } | { method_884: () => number }) & {
                                method_890: () => number;
                            }
                        ).method_890(),
                    arg0 + 50,
                    arg1 +
                        (
                            arg3.method_883() as ({ method_890: () => number } | { method_884: () => number }) & {
                                method_884: () => number;
                            }
                        ).method_884()
                );
                (
                    FontRenderer.method_893 as ((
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
                        typeof FontRenderer.method_893
                )(this.#field_2 as string, arg0 + var4_2, arg1, arg3, arg2, TextAlignment.field_920, var7_2, 255, undefined, undefined);
                this.#field_1!.field_33.popClipping();
            } else if (selector2 === 5) {
                var1_2 = 150 - Math.floor(((Date.now() - this.#field_6) / (this.#field_5 - this.#field_6)) * 150);
                var5_2 =
                    (
                        arg3.method_883() as ({ method_890: () => number } | { method_884: () => number }) & {
                            method_890: () => number;
                        }
                    ).method_890() +
                    (
                        arg3.method_883() as ({ method_890: () => number } | { method_884: () => number }) & {
                            method_884: () => number;
                        }
                    ).method_884();
                var6_2 = 0;
                if (var1_2 < 25) {
                    var6_2 = ((25 - var1_2) / -25) * var5_2;
                } else if (var1_2 > 125) {
                    var6_2 = ((var1_2 - 125) / 25) * var5_2;
                }

                this.#field_1!.field_33.pushClipping();
                this.#field_1!.field_33.setSubClipping(arg0 - arg2, arg1, arg0 + arg2, arg1 + var5_2);
                (
                    FontRenderer.method_893 as ((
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
                        typeof FontRenderer.method_893
                )(this.#field_2 as string, arg0, arg1 + var6_2, arg3, arg2, TextAlignment.field_920, var7_2, 255, undefined, undefined);
                this.#field_1!.field_33.popClipping();
            } else {
                (
                    FontRenderer.method_893 as ((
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
                        typeof FontRenderer.method_893
                )(this.#field_2 as string, arg0, arg1, arg3, arg2, TextAlignment.field_920, var7_2, 255, undefined, undefined);
            }
            this.#field_7++;
        } else {
            (
                FontRenderer.method_893 as ((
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
                    typeof FontRenderer.method_893
            )(this.#field_2 as string, arg0, arg1, arg3, arg2, TextAlignment.field_920, 0xffff00ff, 255, undefined, undefined);
        }
    }
}
