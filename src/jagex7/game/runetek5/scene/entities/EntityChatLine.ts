import { FontRenderer } from '../../../../graphics/runetek7/fonts/FontRenderer';
import { TextAlignment } from '../../../../graphics/runetek7/fonts/TextAlignment';

// 854 obf: bootstrap.bsq.d
const field_6599 = [0xffff00ff, 0xff0000ff, 0xff00ff, 0xffffff, 0xff00ffff, 0xffffffff];
// 854 obf: bootstrap.bsq.c
const field_6600 = {
    // 854 obf: bootstrap.bsq.x
    x: new Array<number>(500),
    // 854 obf: bootstrap.bsq.y
    y: new Array<number>(500)
};
// 854 obf: bootstrap.bsq.a
const field_6601 = new Array<unknown>(4);

// 854 obf: bootstrap.bsq
// 854 obf: bootstrap.bsq.b
export class EntityChatLine {
    // 854 obf: bootstrap.bsq._euk
    method_1339: () => string | undefined;

    // 854 obf: bootstrap.bsq._lqv
    readonly method_3805: () => number | undefined;

    // 854 obf: bootstrap.bsq._krg
    method_608;

    // 854 obf: bootstrap.bsq._lqx
    readonly method_3806: () => number;

    // 854 obf: bootstrap.bsq._jg
    mainDraw: (
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: { method_1320: () => { method_100: () => number } | { method_99: () => number } },
        arg4?: unknown
    ) => void;

    // 854 obf: bootstrap.bsq.<init>
    constructor(arg0: {
        // 854 obf: bootstrap.text
        text: string;
        // 854 obf: bootstrap._lqz
        field_3139: number;
        // 854 obf: bootstrap._lra
        field_3932: number;
        // 854 obf: bootstrap._lrb
        field_3933: number;
        // 854 obf: bootstrap._hq
        field_2833: unknown;
    }) {
        if (arg0.text === undefined || arg0.field_3139 === undefined || arg0.field_3932 === undefined || arg0.field_3933 === undefined || arg0.field_2833 === undefined) {
            throw new Error('1453 ');
        }
        let var1:
            | {
                  // 854 obf: bootstrap._bwz
                  field_2329: { getGraphicsDefaults: () => { method_2945: () => unknown } };
                  // 854 obf: bootstrap._bi
                  field_261: {
                      method_430: () => void;
                      method_1296: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                      method_431: () => void;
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
        var3 = arg0.field_3139;
        var4 = arg0.field_3932;
        var5 = arg0.field_3933;
        var1 = arg0.field_2833 as
            | {
                  // 854 obf: bootstrap._bwz
                  field_2329: { getGraphicsDefaults: () => { method_2945: () => unknown } };
                  // 854 obf: bootstrap._bi
                  field_261: {
                      method_430: () => void;
                      method_1296: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                      method_431: () => void;
                  };
              }
            | undefined;

        this.method_1339 = () => {
            return var2;
        };
        this.method_3805 = () => {
            return var3;
        };
        this.method_608 = () => {
            return var4;
        };
        this.method_3806 = (): number => {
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
            if (var1!.field_2329.getGraphicsDefaults().method_2945()) {
                let var7_2 = 0xffff00ff;
                if (var3 < 6) {
                    var7_2 = field_6599[var3];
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
                        field_6600.x[var8] = 1;
                        field_6600.y[var8] = Math.floor(Math.sin(var8 / 2 + var7 / 5) * 5);
                    }
                    (
                        FontRenderer.method_1327 as ((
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
                            arg10: typeof field_6600
                        ) => void) &
                            typeof FontRenderer.method_1327
                    )(var2, arg0, arg1, arg3, arg2, TextAlignment.field_1371, var7_2, 255, undefined, undefined, field_6600);
                } else if (selector2 === 2) {
                    for (let var9 = 0; var9 < var2.length; var9++) {
                        field_6600.x[var9] = Math.floor(Math.sin(var9 / 5 + var7 / 5) * 5);
                        field_6600.y[var9] = Math.floor(Math.sin(var9 / 3 + var7 / 5) * 5);
                    }
                    (
                        FontRenderer.method_1327 as ((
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
                            arg10: typeof field_6600
                        ) => void) &
                            typeof FontRenderer.method_1327
                    )(var2, arg0, arg1, arg3, arg2, TextAlignment.field_1371, var7_2, 255, undefined, undefined, field_6600);
                } else if (selector2 === 3) {
                    var2_2 = 7 - Math.floor(((Date.now() - var6) / (var5 - var6)) * 7);
                    for (let var10 = 0; var10 < var2.length; var10++) {
                        field_6600.x[var10] = 1;
                        field_6600.y[var10] = Math.floor(Math.sin(var10 / 1.5 + var7) * var2_2);
                    }
                    (
                        FontRenderer.method_1327 as ((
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
                            arg10: typeof field_6600
                        ) => void) &
                            typeof FontRenderer.method_1327
                    )(var2, arg0, arg1, arg3, arg2, TextAlignment.field_1371, var7_2, 255, undefined, undefined, field_6600);
                } else if (selector2 === 4) {
                    var3_2 = arg2 + 50;
                    var1_2 = 2 * var3_2 - Math.floor(((Date.now() - var6) / (var5 - var6)) * 2 * var3_2);
                    var4_2 = var1_2 - var3_2;
                    var1!.field_261.method_430();
                    var1!.field_261.method_1296(
                        arg0 - 50,
                        arg1 -
                            (
                                arg3.method_1320() as ({ method_100: () => number } | { method_99: () => number }) & {
                                    method_100: () => number;
                                }
                            ).method_100(),
                        arg0 + 50,
                        arg1 +
                            (
                                arg3.method_1320() as ({ method_100: () => number } | { method_99: () => number }) & {
                                    method_99: () => number;
                                }
                            ).method_99()
                    );
                    (
                        FontRenderer.method_1325 as ((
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
                            typeof FontRenderer.method_1325
                    )(var2, arg0 + var4_2, arg1, arg3, arg2, TextAlignment.field_1371, var7_2, 255, undefined, undefined);
                    var1!.field_261.method_431();
                } else if (selector2 === 5) {
                    var1_2 = 150 - Math.floor(((Date.now() - var6) / (var5 - var6)) * 150);
                    var5_2 =
                        (
                            arg3.method_1320() as ({ method_100: () => number } | { method_99: () => number }) & {
                                method_100: () => number;
                            }
                        ).method_100() +
                        (
                            arg3.method_1320() as ({ method_100: () => number } | { method_99: () => number }) & { method_99: () => number }
                        ).method_99();
                    var6_2 = 0;
                    if (var1_2 < 25) {
                        var6_2 = ((25 - var1_2) / -25) * var5_2;
                    } else if (var1_2 > 125) {
                        var6_2 = ((var1_2 - 125) / 25) * var5_2;
                    }

                    var1!.field_261.method_430();
                    var1!.field_261.method_1296(arg0 - arg2, arg1, arg0 + arg2, arg1 + var5_2);
                    (
                        FontRenderer.method_1325 as ((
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
                            typeof FontRenderer.method_1325
                    )(var2, arg0, arg1 + var6_2, arg3, arg2, TextAlignment.field_1371, var7_2, 255, undefined, undefined);
                    var1!.field_261.method_431();
                } else {
                    (
                        FontRenderer.method_1325 as ((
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
                            typeof FontRenderer.method_1325
                    )(var2, arg0, arg1, arg3, arg2, TextAlignment.field_1371, var7_2, 255, undefined, undefined);
                }
                var7++;
            } else {
                (
                    FontRenderer.method_1325 as ((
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
                        typeof FontRenderer.method_1325
                )(var2, arg0, arg1, arg3, arg2, TextAlignment.field_1371, 0xffff00ff, 255, undefined, undefined);
            }
        };
    }
}
