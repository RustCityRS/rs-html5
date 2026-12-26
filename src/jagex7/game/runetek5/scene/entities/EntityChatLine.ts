import { FontRenderer } from '../../../../graphics/runetek7/fonts/FontRenderer';
import { TextAlignment } from '../../../../graphics/runetek7/fonts/TextAlignment';

// 783 obf: bootstrap.bup.d
const field_5571 = [0xffff00ff, 0xff0000ff, 0xff00ff, 0xffffff, 0xff00ffff, 0xffffffff];
// 783 obf: bootstrap.bup.c
const field_5572 = {
    // 783 obf: bootstrap.bup.x
    x: new Array<number>(500),
    // 783 obf: bootstrap.bup.y
    y: new Array<number>(500)
};
// 783 obf: bootstrap.bup.a
const field_5573 = new Array<unknown>(4);

// 783 obf: bootstrap.bup
// 783 obf: bootstrap.bup.b
export class EntityChatLine {
    // 783 obf: bootstrap.bup._erk
    method_1151: () => string | undefined;

    // 783 obf: bootstrap.bup._lcu
    readonly method_2306: () => number | undefined;

    // 783 obf: bootstrap.bup._kez
    method_642;

    // 783 obf: bootstrap.bup._lcw
    readonly method_2307: () => number;

    // 783 obf: bootstrap.bup._io
    mainDraw: (
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: { method_772: () => { method_779: () => number } | { method_773: () => number } },
        arg4?: unknown
    ) => void;

    // 783 obf: bootstrap.bup.<init>
    constructor(arg0: {
        // 783 obf: bootstrap.text
        text: string;
        // 783 obf: bootstrap._lcx
        field_2811: number;
        // 783 obf: bootstrap._lcy
        field_2812: number;
        // 783 obf: bootstrap._lda
        field_2813: number;
        // 783 obf: bootstrap._hk
        field_2814: unknown;
    }) {
        if (arg0.text === undefined || arg0.field_2811 === undefined || arg0.field_2812 === undefined || arg0.field_2813 === undefined || arg0.field_2814 === undefined) {
            throw new Error('1344 ');
        }
        let var1:
            | {
                  // 783 obf: bootstrap._bwm
                  field_1693: { getGraphicsDefaults: () => { method_2308: () => unknown } };
                  // 783 obf: bootstrap._bh
                  field_159: {
                      method_806: () => void;
                      method_1557: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                      method_807: () => void;
                  };
              }
            | undefined = undefined;
        let var2: string | undefined = undefined;
        let var3: number | undefined = undefined;
        let var4: number | null | undefined = undefined;
        let var5 = 0;
        let var6: number | undefined = undefined;
        let var7 = 0;

        var2 = arg0.text;
        var3 = arg0.field_2811;
        var4 = arg0.field_2812;
        var5 = arg0.field_2813;
        var1 = arg0.field_2814 as
            | {
                  // 783 obf: bootstrap._bwm
                  field_1693: { getGraphicsDefaults: () => { method_2308: () => unknown } };
                  // 783 obf: bootstrap._bh
                  field_159: {
                      method_806: () => void;
                      method_1557: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                      method_807: () => void;
                  };
              }
            | undefined;

        this.method_1151 = () => {
            return var2;
        };
        this.method_2306 = () => {
            return var3;
        };
        this.method_642 = () => {
            return var4;
        };
        this.method_2307 = (): number => {
            return var5;
        };
        this.mainDraw = (arg0: number, arg1: number, arg2: number, arg3, arg4?: unknown): void => {
            let var1_2: number | undefined = undefined;

            let var2_2: number | undefined = undefined;
            let var3_2: number | undefined = undefined;
            let var4_2: number | undefined = undefined;
            let var5_2: number | undefined = undefined;
            let var6_2: number | undefined = undefined;

            if (var6 === undefined) {
                var6 = Date.now();
            }
            if (var1!.field_1693.getGraphicsDefaults().method_2308()) {
                let var7_2 = 0xffff00ff;
                if (var3 < 6) {
                    var7_2 = field_5571[var3];
                }
                const selector = var3;
                if (selector === 6) {
                    var7_2 = var7 % 20 < 10 ? 0xff0000ff : 0xffff00ff;
                } else if (selector === 7) {
                    var7_2 = var7 % 20 < 10 ? 65535 : 0xffffff;
                } else if (selector === 8) {
                    var7_2 = var7 % 20 < 10 ? 0xb000ff : 0x80ff80ff;
                } else if (selector === 9) {
                    var1_2 = 150 - Math.floor(((Date.now() - var6) / (var5 - var6)) * 150);
                    if (var1_2 < 50) {
                        var7_2 = 0xff0000ff + 327680 * var1_2;
                    } else if (var1_2 < 100) {
                        var7_2 = 0xffff00ff - 83886080 * (var1_2 - 50);
                    } else if (var1_2 < 150) {
                        var7_2 = 0xff00ff + 1280 * (var1_2 - 100);
                    }
                } else if (selector === 10) {
                    var1_2 = 150 - Math.floor(((Date.now() - var6) / (var5 - var6)) * 150);
                    if (var1_2 < 50) {
                        var7_2 = 0xff0000ff + 1280 * var1_2;
                    } else if (var1_2 < 100) {
                        var7_2 = 0xff00ffff - 83886080 * (var1_2 - 50);
                    } else if (var1_2 < 150) {
                        var7_2 = 65535 + 83886080 * (var1_2 - 100) - 1280 * (var1_2 - 100);
                    }
                } else if (selector === 11) {
                    var1_2 = 150 - Math.floor(((Date.now() - var6) / (var5 - var6)) * 150);
                    if (var1_2 < 50) {
                        var7_2 = 0xffffffff - 83887360 * var1_2;
                    } else if (var1_2 < 100) {
                        var7_2 = 0xff00ff + 83887360 * (var1_2 - 50);
                    } else if (var1_2 < 150) {
                        var7_2 = 0xffffffff - 83886080 * (var1_2 - 100);
                    }
                }
                const selector2 = var4;
                if (selector2 === 1) {
                    for (let var8 = 0; var8 < var2.length; var8++) {
                        field_5572.x[var8] = 1;
                        field_5572.y[var8] = Math.floor(Math.sin(var8 / 2 + var7 / 5) * 5);
                    }
                    (
                        FontRenderer.method_786 as ((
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
                            arg10: typeof field_5572
                        ) => void) &
                            typeof FontRenderer.method_786
                    )(var2, arg0, arg1, arg3, arg2, TextAlignment.field_967, var7_2, 255, undefined, undefined, field_5572);
                } else if (selector2 === 2) {
                    for (let var9 = 0; var9 < var2.length; var9++) {
                        field_5572.x[var9] = Math.floor(Math.sin(var9 / 5 + var7 / 5) * 5);
                        field_5572.y[var9] = Math.floor(Math.sin(var9 / 3 + var7 / 5) * 5);
                    }
                    (
                        FontRenderer.method_786 as ((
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
                            arg10: typeof field_5572
                        ) => void) &
                            typeof FontRenderer.method_786
                    )(var2, arg0, arg1, arg3, arg2, TextAlignment.field_967, var7_2, 255, undefined, undefined, field_5572);
                } else if (selector2 === 3) {
                    var2_2 = 7 - Math.floor(((Date.now() - var6) / (var5 - var6)) * 7);
                    for (let var10 = 0; var10 < var2.length; var10++) {
                        field_5572.x[var10] = 1;
                        field_5572.y[var10] = Math.floor(Math.sin(var10 / 1.5 + var7) * var2_2);
                    }
                    (
                        FontRenderer.method_786 as ((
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
                            arg10: typeof field_5572
                        ) => void) &
                            typeof FontRenderer.method_786
                    )(var2, arg0, arg1, arg3, arg2, TextAlignment.field_967, var7_2, 255, undefined, undefined, field_5572);
                } else if (selector2 === 4) {
                    var3_2 = arg2 + 50;
                    var1_2 = 2 * var3_2 - Math.floor(((Date.now() - var6) / (var5 - var6)) * 2 * var3_2);
                    var4_2 = var1_2 - var3_2;
                    var1!.field_159.method_806();
                    var1!.field_159.method_1557(
                        arg0 - 50,
                        arg1 -
                            (
                                arg3.method_772() as ({ method_779: () => number } | { method_773: () => number }) & {
                                    method_779: () => number;
                                }
                            ).method_779(),
                        arg0 + 50,
                        arg1 +
                            (
                                arg3.method_772() as ({ method_779: () => number } | { method_773: () => number }) & {
                                    method_773: () => number;
                                }
                            ).method_773()
                    );
                    (
                        FontRenderer.method_782 as ((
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
                            typeof FontRenderer.method_782
                    )(var2, arg0 + var4_2, arg1, arg3, arg2, TextAlignment.field_967, var7_2, 255, undefined, undefined);
                    var1!.field_159.method_807();
                } else if (selector2 === 5) {
                    var1_2 = 150 - Math.floor(((Date.now() - var6) / (var5 - var6)) * 150);
                    var5_2 =
                        (
                            arg3.method_772() as ({ method_779: () => number } | { method_773: () => number }) & {
                                method_779: () => number;
                            }
                        ).method_779() +
                        (
                            arg3.method_772() as ({ method_779: () => number } | { method_773: () => number }) & {
                                method_773: () => number;
                            }
                        ).method_773();
                    var6_2 = 0;
                    if (var1_2 < 25) {
                        var6_2 = ((25 - var1_2) / -25) * var5_2;
                    } else if (var1_2 > 125) {
                        var6_2 = ((var1_2 - 125) / 25) * var5_2;
                    }

                    var1!.field_159.method_806();
                    var1!.field_159.method_1557(arg0 - arg2, arg1, arg0 + arg2, arg1 + var5_2);
                    (
                        FontRenderer.method_782 as ((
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
                            typeof FontRenderer.method_782
                    )(var2, arg0, arg1 + var6_2, arg3, arg2, TextAlignment.field_967, var7_2, 255, undefined, undefined);
                    var1!.field_159.method_807();
                } else {
                    (
                        FontRenderer.method_782 as ((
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
                            typeof FontRenderer.method_782
                    )(var2, arg0, arg1, arg3, arg2, TextAlignment.field_967, var7_2, 255, undefined, undefined);
                }
                var7++;
            } else {
                (
                    FontRenderer.method_782 as ((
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
                        typeof FontRenderer.method_782
                )(var2, arg0, arg1, arg3, arg2, TextAlignment.field_967, 0xffff00ff, 255, undefined, undefined);
            }
        };
    }
}
