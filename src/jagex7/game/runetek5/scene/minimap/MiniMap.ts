import type { SpriteAtlasManager } from '../../../../graphics/runetek7/materials/sprites/SpriteAtlasManager';
import type { Texture2D } from '../../../../hal/render/textures/Texture2D';
import type { MapSquare } from '../entities/MapSquare';
import type { LocationLoader } from '../loaders/LocationLoader';
import type { World } from '../World';
import type { Framebuffer } from '../../../../hal/render/rendertargets/Framebuffer';
import { MapConstants } from '../../../../constants/MapConstants';
import { mat4 } from '../../../../glMatrix/mat4';
import { quat4 } from '../../../../glMatrix/quat4';
import { vec3 } from '../../../../glMatrix/vec3';
import { EffectManager } from '../../../../graphics/runetek7/effects/EffectManager';
import { ShaderManager } from '../../../../graphics/runetek7/materials/shaders/ShaderManager';
import { ViewCamera } from '../../../../graphics/view/ViewCamera';
import { ViewTransforms } from '../../../../graphics/view/ViewTransforms';
import { CoordFine } from '../../../shared/movement/CoordFine';
import { Js5ConfigGroup_ } from '../../config/Js5ConfigGroup';
import { LocShape } from '../../config/loctype/LocShape';
import { LODConstants } from '../../lod/LODConstants';
import { LODLevel } from '../../lod/LODLevel';
import { MapSquareConstants } from '../MapSquareConstants';

// 780 obf: bootstrap.mf
export interface MiniMap {
    // 780 obf: bootstrap.mf._hvq
    field_3073: number;

    // 780 obf: bootstrap.mf._hvu
    method_2612: () => unknown;

    // 780 obf: bootstrap.mf._hvw
    method_2613: () => void;

    // 780 obf: bootstrap.mf._hvx
    method_2614: () => unknown;

    // 780 obf: bootstrap.mf._iq
    method_607: () => void;

    // 780 obf: bootstrap.mf._hwd
    method_2615: (arg0: number, arg1: number) => undefined;

    // 780 obf: bootstrap.mf._ij
    mainDraw: (
        arg0: {
            method_2604: () => unknown;
            method_1519: (arg0: number, arg1: number) => MapSquare | undefined;
            method_1436: () => { method_2605: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown };
        },
        arg1: {
            // 780 obf: bootstrap._gqs
            field_953: number[];
            // 780 obf: bootstrap.level
            level: unknown;
        },
        arg2: number,
        arg3: number,
        arg4: (
            arg0: unknown,
            arg1: {
                // 780 obf: bootstrap._gqs
                field_953: number[];
            }
        ) => void
    ) => unknown;

    // 780 obf: bootstrap.mf._hwo
    method_2616: (arg0: unknown, arg1: number, arg2: number) => undefined;

    // 780 obf: bootstrap.mf._hwp
    method_2617: (
        arg0: {
            // 780 obf: bootstrap._ege
            getWidth: () => unknown;

            // 780 obf: bootstrap._egg
            getHeight: () => unknown;
        },
        arg1: number,
        arg2: number
    ) => void;

    // 780 obf: bootstrap.mf._hwq
    method_2618: (
        arg0: {
            // 780 obf: bootstrap._sjk
            method_240: () => SpriteAtlasManager;

            // 780 obf: bootstrap._sjl
            method_243: () => unknown;
        },
        arg1: number,
        arg2: number
    ) => void;

    // 780 obf: bootstrap.mf._hwr
    method_2619: (
        arg0: number,
        arg1: {
            // 780 obf: bootstrap._sjk
            method_240: () => SpriteAtlasManager;

            // 780 obf: bootstrap._sjl
            method_243: () => unknown;
        },
        arg2: number,
        arg3: number,
        arg4: unknown
    ) => void;

    // 780 obf: bootstrap.mf._hwv
    method_2620: (arg0: number[], arg1: Float32Array, arg2: number) => void;

    // 780 obf: bootstrap.mf._hwx
    method_2621: (arg0: unknown, arg1?: unknown) => boolean;
}

// 780 obf: bootstrap.mf.a
// 780 obf: bootstrap.mf
export const MiniMap = (arg0: {
    // 780 obf: bootstrap._bk
    field_266: {
        method_568: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
        field_927: {
            method_1228: (arg0: unknown, arg1: number, arg2: number) => void;
            field_1216: unknown;
            method_1225: (
                arg0: number,
                arg1: number,
                arg2: number,
                arg3: number,
                arg4: number,
                arg5: unknown,
                arg6: unknown,
                arg7: unknown,
                arg8: unknown,
                arg9: unknown,
                arg10: boolean,
                arg11: number,
                arg12: number,
                arg13: number
            ) => void;
            method_768: () => void;
            field_1217: unknown;
            method_1226: (
                arg0: Float32Array,
                arg1: unknown,
                arg2: unknown,
                arg3: unknown,
                arg4: unknown,
                arg5: number,
                arg6: unknown,
                arg7: unknown,
                arg8: unknown,
                arg9: unknown,
                arg10: unknown,
                arg11: boolean
            ) => void;
            method_1227: (
                arg0: Float32Array,
                arg1: Float32Array,
                arg2: number,
                arg3: unknown,
                arg4: unknown,
                arg5: number,
                arg6: boolean
            ) => void;
        };
        bindOnscreenFramebuffer: (
            arg0: { method_575: () => Texture2D | undefined; method_574: () => void; method_582: () => void } | null
        ) => void;
        method_572: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        method_750: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        gl: WebGLRenderingContext;
        method_702: () => void;
        method_701: () => void;
        method_570: () => void;
        method_569: () => void;
    };
    // 780 obf: bootstrap._ib
    field_1427: {
        method_1446: (
            arg0: number,
            arg1: unknown
        ) =>
            | {
                  method_2164: (
                      arg0: {
                          method_568: unknown;
                          field_927: unknown;
                          bindOnscreenFramebuffer: unknown;
                          method_572: unknown;
                          method_750: unknown;
                          gl: unknown;
                          method_702: unknown;
                          method_701: unknown;
                          method_570: unknown;
                          method_569: unknown;
                      },
                      arg1: number,
                      arg2: unknown
                  ) => { getWidth: unknown; getHeight: unknown };
                  method_2227: () => number;
              }
            | {
                  method_2158: () => unknown;
                  method_2164: (arg0: {
                      method_568: unknown;
                      field_927: unknown;
                      bindOnscreenFramebuffer: unknown;
                      method_572: unknown;
                      method_750: unknown;
                      gl: unknown;
                      method_702: unknown;
                      method_701: unknown;
                      method_570: unknown;
                      method_569: unknown;
                  }) => { getWidth: unknown; getHeight: unknown };
              };
    };
    // 780 obf: bootstrap._hvz
    field_3064: number;
    // 780 obf: bootstrap._hwb
    field_3065: number;
}) => {
    let method_7642: (arg0: number) => void;
    let method_7644: (arg0: World, arg1: CoordFine) => void;
    let method_7645: (
        arg0: {
            // 780 obf: bootstrap._trh
            method_1519: (
                arg0: number,
                arg1: number
            ) => {
                method_2606: () => {
                    method_1400: () => number;
                    method_2607: (arg0: unknown, arg1: unknown, arg2: number | undefined) => void;
                    method_1100: () => unknown;
                    method_1404: () => boolean;
                };
                method_2608: () => {
                    method_1400: () => number;
                    method_2607: (arg0: unknown, arg1: unknown) => void;
                    method_1100: () => unknown;
                };
                method_2609: () => boolean;
                method_2610: () => LocationLoader;
                method_1520: (
                    arg0: number,
                    arg1: number
                ) => { method_1400: () => number; method_1404: () => boolean; method_1100: () => unknown };
            };

            // 780 obf: bootstrap._trk
            method_1436: () => { method_2605: (arg0: number, arg1: unknown, arg2: number, arg3: number) => unknown };
        },
        arg1: CoordFine | undefined,
        arg2: CoordFine
    ) => true | undefined;
    let method_7647: (
        arg0: {
            // 780 obf: bootstrap._trb
            method_2604: () => unknown;

            // 780 obf: bootstrap._trh
            method_1519: (arg0: number, arg1: number) => MapSquare | undefined;

            // 780 obf: bootstrap._trk
            method_1436: () => { method_2605: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown };
        },
        arg1: {
            // 780 obf: bootstrap._gqs
            field_953: number[];
        },
        arg2: number,
        arg3: number,
        arg4?: (
            arg0: {
                field_3073: number;
                method_2612: () => unknown;
                method_2613: () => void;
                method_2614: () => unknown;
                method_607: () => void;
                method_2615: (arg0: number, arg1: number) => undefined;
                mainDraw: (
                    arg0: {
                        method_2604: () => unknown;
                        method_1519: (arg0: number, arg1: number) => MapSquare | undefined;
                        method_1436: () => { method_2605: unknown };
                    },
                    arg1: {
                        // 780 obf: bootstrap._gqs
                        field_953: number[];
                        // 780 obf: bootstrap.level
                        level: unknown;
                    },
                    arg2: number,
                    arg3: number,
                    arg4: (arg0: unknown, arg1: { field_953: unknown[] }) => void
                ) => unknown;
                method_2616: (arg0: unknown, arg1: number, arg2: number) => undefined;
                method_2617: (
                    arg0: {
                        // 780 obf: bootstrap._ege
                        getWidth: () => unknown;

                        // 780 obf: bootstrap._egg
                        getHeight: () => unknown;
                    },
                    arg1: number,
                    arg2: number
                ) => void;
                method_2618: (
                    arg0: { method_240: () => { method_241: unknown; method_242: unknown }; method_243: () => unknown },
                    arg1: number,
                    arg2: number
                ) => void;
                method_2619: (
                    arg0: number,
                    arg1: { method_240: () => { method_241: unknown; method_242: unknown }; method_243: () => unknown },
                    arg2: number,
                    arg3: number,
                    arg4: unknown
                ) => void;
                method_2620: (arg0: number[], arg1: Float32Array, arg2: number) => void;
                method_2621: (arg0: unknown, arg1?: unknown) => boolean;
            },
            arg1: {
                // 780 obf: bootstrap._gqs
                field_953: number[];
            }
        ) => void
    ) => void;
    let var5: (arg0: unknown, arg1: number, arg2: number) => undefined;
    let var6: (
        arg0: {
            // 780 obf: bootstrap._ege
            getWidth: () => unknown;

            // 780 obf: bootstrap._egg
            getHeight: () => unknown;
        },
        arg1: number,
        arg2: number
    ) => void;

    const var7 = 1;
    const var8 = 512;
    const var9 = false;
    const var10 = true;
    const var11 = true;
    const var12 = true;
    const var13 = {
        field_1014: 0,
        field_1015: 0,
        b: 0,
        a: 0
    };
    const var14 = true;
    const var15 = true;
    const var16 = false;
    const var17 = false;
    const var18 = false;
    const var19 = false;
    const var20 = true;
    let var21: {
        // 780 obf: bootstrap._luh
        method_568: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
        // 780 obf: bootstrap._lsp
        field_927: {
            method_1228: (arg0: unknown, arg1: number, arg2: number) => void;
            field_1216: unknown;
            method_1225: (
                arg0: number,
                arg1: number,
                arg2: number,
                arg3: number,
                arg4: number,
                arg5: unknown,
                arg6: unknown,
                arg7: unknown,
                arg8: unknown,
                arg9: unknown,
                arg10: boolean,
                arg11: number,
                arg12: number,
                arg13: number
            ) => void;
            method_768: () => void;
            field_1217: unknown;
            method_1226: (
                arg0: Float32Array,
                arg1: unknown,
                arg2: unknown,
                arg3: unknown,
                arg4: unknown,
                arg5: number,
                arg6: unknown,
                arg7: unknown,
                arg8: unknown,
                arg9: unknown,
                arg10: unknown,
                arg11: boolean
            ) => void;
            method_1227: (
                arg0: Float32Array,
                arg1: Float32Array,
                arg2: number,
                arg3: unknown,
                arg4: unknown,
                arg5: number,
                arg6: boolean
            ) => void;
        };

        // 780 obf: bootstrap._lum
        bindOnscreenFramebuffer: (arg0: Framebuffer | null) => void;

        // 780 obf: bootstrap._ltd
        method_572: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

        // 780 obf: bootstrap._lti
        method_750: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        // 780 obf: bootstrap.gl
        gl: WebGLRenderingContext;

        // 780 obf: bootstrap._ltx
        method_702: () => void;

        // 780 obf: bootstrap._lty
        method_701: () => void;

        // 780 obf: bootstrap._ltq
        method_570: () => void;

        // 780 obf: bootstrap._ltr
        method_569: () => void;
    };
    let var22: typeof arg0.field_1427;
    let var23: number;
    let var24: number;
    let var25: number;
    let var26: number;
    let var27: Framebuffer;

    let var28: CoordFine | undefined = undefined;
    let var29: CoordFine | undefined = undefined;
    let var30: number;
    let var31: number;
    let var32: number;
    let var33: number;
    let var34: number;
    let var35: number;
    let var36: number;
    let var37: number;
    let var38: number;
    let var39: Framebuffer | undefined = undefined;
    let var40: number;
    let var41 = true;
    let var42 = false;

    const var43 = false;
    const var44 = new Array<{ field_3070: unknown; field_3071: number; field_3072: number }>();
    const var45 = new Array<{ field_3071: number; field_3072: number; field_3070: unknown }>();
    let var46: Framebuffer;
    const var47 = {
        field_3073: 4,

        // 780 obf: bootstrap.mf._hvu
        method_2612() {
            return var27.method_575();
        },

        // 780 obf: bootstrap.mf._hvw
        method_2613(): void {
            method_7642(var23);
        },

        // 780 obf: bootstrap.mf._hvx
        method_2614() {
            return var46.method_575();
        },

        // 780 obf: bootstrap.mf._iq
        method_607(): void {
            var27.method_582();
            var46.method_582();
            if (var39 !== undefined) {
                var39.method_582();
            }
        },

        // 780 obf: bootstrap.mf._hwd
        method_2615(arg0: number, arg1: number) {
            if (arg0 === var25 && arg1 === var26) {
                return;
            }
            var50.method_1306();
            var25 = arg0;
            var26 = arg1;
            var46.method_582();
            var46 = var21.method_568(var25, var26, true, true, false);
            var46.method_574();
            const var1_2 = method_7641(var25, var26);
            if (var1_2 !== var23) {
                method_7642(var1_2);
            }
        },

        // 780 obf: bootstrap.mf._ij
        mainDraw(
            arg0: {
                // 780 obf: bootstrap._trb
                method_2604: () => unknown;

                // 780 obf: bootstrap._trh
                method_1519: (arg0: number, arg1: number) => unknown;

                // 780 obf: bootstrap._trk
                method_1436: () => { method_2605: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown };
            },
            arg1: {
                // 780 obf: bootstrap._gqs
                field_953: number[];
                // 780 obf: bootstrap.level
                level: unknown;
            },
            arg2: number,
            arg3: number,
            arg4: (
                arg0: {
                    field_3073: number;
                    method_2612: () => unknown;
                    method_2613: () => void;
                    method_2614: () => unknown;
                    method_607: () => void;
                    method_2615: (arg0: number, arg1: number) => undefined;
                    mainDraw: (
                        arg0: {
                            method_2604: () => unknown;
                            method_1519: (arg0: number, arg1: number) => unknown;
                            method_1436: () => { method_2605: unknown };
                        },
                        arg1: {
                            // 780 obf: bootstrap._gqs
                            field_953: number[];
                            // 780 obf: bootstrap.level
                            level: unknown;
                        },
                        arg2: number,
                        arg3: number,
                        arg4: unknown
                    ) => unknown;
                    method_2616: (arg0: unknown, arg1: number, arg2: number) => undefined;
                    method_2617: (
                        arg0: {
                            // 780 obf: bootstrap._ege
                            getWidth: () => unknown;

                            // 780 obf: bootstrap._egg
                            getHeight: () => unknown;
                        },
                        arg1: number,
                        arg2: number
                    ) => void;
                    method_2618: (
                        arg0: { method_240: () => { method_241: unknown; method_242: unknown }; method_243: () => unknown },
                        arg1: number,
                        arg2: number
                    ) => void;
                    method_2619: (
                        arg0: number,
                        arg1: { method_240: () => { method_241: unknown; method_242: unknown }; method_243: () => unknown },
                        arg2: number,
                        arg3: number,
                        arg4: unknown
                    ) => void;
                    method_2620: (arg0: number[], arg1: Float32Array, arg2: number) => void;
                    method_2621: (arg0: unknown, arg1?: unknown) => boolean;
                },
                arg1: {
                    // 780 obf: bootstrap._gqs
                    field_953: number[];
                }
            ) => void
        ) {
            if (
                !(
                    var48 as {
                        method_779: (arg0: {
                            // 780 obf: bootstrap._gqs
                            field_953: number[];
                            // 780 obf: bootstrap.level
                            level: unknown;
                        }) => unknown;
                    }
                ).method_779(arg1)
            ) {
                var50.method_1306();
            }
            (
                var48 as {
                    set: (arg0: {
                        // 780 obf: bootstrap._gqs
                        field_953: number[];
                        // 780 obf: bootstrap.level
                        level: unknown;
                    }) => void;
                }
            ).set(arg1);
            var49 = arg2;
            if (var28 !== undefined) {
                const var1_2 = Math.abs(arg1.field_953[0] - var28.field_953[0]);
                const var2_2 = Math.abs(arg1.field_953[2] - var28.field_953[2]);
                if (arg1.level !== var28.level || var1_2 > MapConstants.field_949 || var2_2 > MapConstants.field_949 || var28.level !== arg1.level) {
                    method_7642(var23);
                }
            }
            if (var29 !== undefined) {
                const var3_2 = Math.abs(arg1.field_953[0] - var29.field_953[0]) / MapConstants.field_937;
                const var4_2 = Math.abs(arg1.field_953[2] - var29.field_953[2]) / MapConstants.field_937;
                if (var3_2 > MapSquareConstants.field_3062 || var4_2 > MapSquareConstants.field_3062) {
                    var42 = true;
                }
            }
            if (var41) {
                (method_7644 as ((arg0_2: typeof arg0, arg1_2: typeof arg1) => void) & typeof method_7644)(arg0, arg1);
            }
            if (var28 !== undefined) {
                if (var42) {
                    (
                        method_7645 as ((arg0_2: typeof arg0, arg1_2: typeof var28, arg2: typeof arg1) => boolean | undefined) &
                            typeof method_7645
                    )(arg0, var28, arg1);
                }
                (
                    method_7647 as ((arg0_2: typeof arg0, arg1_2: typeof arg1, arg2: number, arg3: number, arg4_2: typeof arg4) => void) &
                        typeof method_7647
                )(arg0, arg1, arg2, arg3, arg4);
            }
            var21.field_927.method_1228(var21.field_927.field_1216, -1, -1);
            return var46.method_575();
        },

        // 780 obf: bootstrap.mf._hwo
        method_2616(arg0: unknown, arg1: number, arg2: number): undefined {
            const var1 = var22.method_1446(Js5ConfigGroup_.field_353.field_327, arg0);
            if (var1 === null || !(var1 as typeof var1 & { method_2158: () => unknown }).method_2158()) {
                return;
            }
            const var2 = (
                var1.method_2164 as ((arg0: typeof var21) => { getWidth: () => unknown; getHeight: () => unknown }) &
                    typeof var1.method_2164
            )(var21);
            if (var2 === undefined || var2 === null) {
                return;
            }
            var6(var2, arg1, arg2);
        },

        // 780 obf: bootstrap.mf._hwp
        method_2617(arg0, arg1: number, arg2: number): void {
            var54[0] = arg1;
            var54[2] = arg2;
            var21.field_927.method_1226(
                var54,
                arg0.getWidth(),
                arg0.getHeight(),
                var50.projectionMatrix,
                var50.field_1135,
                0xffffffff,
                0,
                0,
                1,
                1,
                arg0,
                false
            );
        },

        // 780 obf: bootstrap.mf._hwq
        method_2618(
            arg0: {
                // 780 obf: bootstrap._sjk
                method_240: () => {
                    method_241: (arg0: unknown) => {
                        field_1057: unknown;
                        field_1058: unknown;
                        field_461: unknown;
                        field_462: unknown;
                        field_463: unknown;
                        field_464: unknown;
                    };
                    method_242: () => unknown;
                };

                // 780 obf: bootstrap._sjl
                method_243: () => unknown;
            },
            arg1: number,
            arg2: number
        ): void {
            var54[0] = arg1;
            var54[2] = arg2;
            const var1 = arg0.method_240();
            const var2 = var1.method_241(arg0.method_243());
            var21.field_927.method_1226(
                var54,
                var2.field_1057,
                var2.field_1058,
                var50.projectionMatrix,
                var50.field_1135,
                0xffffffff,
                var2.field_461,
                var2.field_462,
                var2.field_463,
                var2.field_464,
                var1.method_242(),
                false
            );
        },

        // 780 obf: bootstrap.mf._hwr
        method_2619(
            arg0: number,
            arg1: {
                // 780 obf: bootstrap._sjk
                method_240: () => {
                    method_241: (arg0: unknown) => { field_461: unknown; field_462: unknown; field_463: unknown; field_464: unknown };
                    method_242: () => unknown;
                };

                // 780 obf: bootstrap._sjl
                method_243: () => unknown;
            },
            arg2: number,
            arg3: number,
            arg4: unknown
        ): void {
            vec3.set(arg4 as unknown[], var54);
            var47.method_2620((var48 as { field_953: number[] }).field_953, var54, var49);
            const var1 = ((var25 / var47.field_3073) * MapConstants.field_937) / 2;
            const var2 = ((var26 / var47.field_3073) * MapConstants.field_937) / 2;
            const var3 = Math.atan(Math.abs(var54[2]) / Math.abs(var54[0]));
            const var4 = Math.atan(var2 / var1);
            let var5 = 0;
            let var6: number;
            if (var3 < var4) {
                var6 = var49 - arg0;
                var5 = var25 / 2;
            } else {
                var6 = Math.PI / 2 - var49 + arg0;
                var5 = var26 / 2;
            }
            let var7 = (var5 * Math.sin(Math.PI / 2)) / Math.sin(var6);
            var7 = Math.abs(var7);
            const var8 = var25 / 2 - arg2 / 2;
            const var9 = var26 / 2 - arg3 / 2 - var7 + arg3 / 2;
            const var10 = var25 / 2 + arg2 / 2;
            const var11 = var26 / 2 + arg3 / 2 - var7 + arg3 / 2;
            const var12 = arg1.method_240();
            const var13 = var12.method_241(arg1.method_243());
            var21.field_927.method_1225(
                var8,
                var9,
                var10,
                var11,
                0xffffffff,
                var13.field_461,
                var13.field_462,
                var13.field_463,
                var13.field_464,
                var12.method_242(),
                false,
                arg0 - var49,
                var25 / 2,
                var26 / 2
            );
        },

        // 780 obf: bootstrap.mf._hwv
        method_2620(arg0: number[], arg1: Float32Array, arg2: number): void {
            const var1 = Math.sin(arg2);
            const var2 = Math.cos(arg2);
            arg1[0] -= arg0[0];
            arg1[2] -= arg0[2];
            const var3 = arg1[0] * var2 - arg1[2] * var1;
            const var4 = arg1[0] * var1 + arg1[2] * var2;
            arg1[0] = var3;
            arg1[2] = var4;
        },

        // 780 obf: bootstrap.mf._hwx
        method_2621(arg0: unknown, arg1?: unknown): boolean {
            vec3.set(arg0 as unknown[], var54);
            var47.method_2620((var48 as { field_953: number[] }).field_953, var54, var49);
            const var1 = ((var25 / var47.field_3073) * MapConstants.field_937) / 2;
            if (var54[0] > var1 || var54[0] < -var1) {
                return false;
            }
            const var2 = ((var26 / var47.field_3073) * MapConstants.field_937) / 2;
            if (var54[2] > var2 || var54[2] < -var2) {
                return false;
            }
            return true;
        }
    } as MiniMap;
    const var48 = new (CoordFine as typeof CoordFine & (new () => unknown))();
    let var49 = 0;
    const var50 = new ViewTransforms(mat4.method_22(), mat4.method_22(), vec3.create(), vec3.create());
    const var51 = mat4.method_22();
    const var52 = mat4.method_22();
    const var53 = new ViewCamera();
    const var54 = new Float32Array(3);
    const var55 = new Float32Array(3);
    const var56 = quat4.create();
    const var57 = new Float32Array([1, 0, 0]);
    const var58 = new Float32Array([0, 0, 1]);
    const method_7641 = (arg0: number, arg1: number): number => {
        let var1 = Math.ceil(Math.max(arg0, arg1) / (MapConstants.field_948 * var47.field_3073));
        var1 = Math.ceil(Math.sqrt(var1 * var1 + var1 * var1));
        return var1 + 1;
    };
    const var60 = new Array<
        { field_3066: number; field_3069: { field_3070: number; field_3071: number; field_3072: number }[] } | undefined
    >();
    const var61 = new Array<
        { squareX: number; squareZ: number; field_3069: { field_3070: number; field_3071: number; field_3072: number }[] } | undefined
    >();
    if (arg0.field_266 !== undefined && arg0.field_1427 !== undefined && arg0.field_3064 !== undefined && arg0.field_3065 !== undefined) {
        var21 = arg0.field_266;
        var22 = arg0.field_1427;
        var25 = arg0.field_3064;
        var26 = arg0.field_3065;
        var23 = method_7641(var25, var26);
        var24 = var23 * MapConstants.field_948 * var47.field_3073;
        var40 = var24;
        var27 = var21.method_568(var24, var24, true, false, false);
        var27.method_574();
        var46 = var21.method_568(var25, var26, true, true, false);
        var46.method_574();
    } else {
        throw new Error('893 ');
    }
    method_7642 = (arg0: number): void => {
        var23 = arg0;
        if (!var41) {
            var40 = var24;
            if (var39 !== undefined) {
                var39.method_582();
            }
            var39 = var27;
        }
        var24 = var23 * MapConstants.field_948 * var47.field_3073;
        var27 = var21.method_568(var24, var24, true, false, false);
        var27.method_574();
        var41 = true;
    };

    const method_7643 = (arg0: unknown, arg1: CoordFine | undefined): void => {
        mat4.ortho(-var30 / 2, var30 / 2, -var30 / 2, var30 / 2, MapConstants.field_937, MapConstants.field_949, var50.projectionMatrix);
        mat4.ortho(-var30 / 2, var30 / 2, var30 / 2, -var30 / 2, MapConstants.field_937, MapConstants.field_949, var51);
        quat4.method_957(var57, -Math.PI / 2, var56);
        var53.setOrientation(var56);
        var53.setPosition(arg1!.field_953);
        var53.getViewMatrix(var50.field_1135);
        var53.method_1307(var50.field_1289);
        var21.bindOnscreenFramebuffer(var27);
        var21.method_572(0, 0, var24, var24);
        var21.method_750(0, 0, var24, var24);
    };

    method_7644 = (arg0, arg1: CoordFine) => {
        let var1: number;
        let var2: number;

        if (arg0.method_2604() === null) {
            return;
        }
        arg1.field_953[1] += MapConstants.field_949 / 2;
        arg1 = CoordFine(arg1);
        const var3 = var23;
        const var4 = var32;
        const var5 = var36;
        var30 = var23 * MapConstants.field_949;
        var31 = (arg1.field_953[2] + var30 / 2) / MapConstants.field_937;
        var32 = Math.floor(var31 / MapConstants.field_948);
        var33 = (arg1.field_953[2] - var30 / 2) / MapConstants.field_937;
        var34 = Math.floor(var33 / MapConstants.field_948);
        var35 = (arg1.field_953[0] + var30 / 2) / MapConstants.field_937;
        var36 = Math.floor(var35 / MapConstants.field_948);
        var37 = (arg1.field_953[0] - var30 / 2) / MapConstants.field_937;
        var38 = Math.floor(var37 / MapConstants.field_948);
        arg1.field_953[0] = (var38 + var23 / 2) * MapConstants.field_949;
        arg1.field_953[2] = (var34 + var23 / 2) * MapConstants.field_949;
        method_7643(arg0, arg1);
        var21.gl.clearColor(var13.field_1014, var13.field_1015, var13.b, var13.a);
        var21.gl.clear(var21.gl.COLOR_BUFFER_BIT | var21.gl.DEPTH_BUFFER_BIT);
        if (var39 !== undefined) {
            const var6 = ((arg1.field_953[0] - var28!.field_953[0]) / MapConstants.field_937) * var47.field_3073;
            const var7 = ((var28!.field_953[2] - arg1.field_953[2]) / MapConstants.field_937) * var47.field_3073;
            const var8 = var24 / 2 - var40 / 2 - var6;
            const var9 = var24 / 2 - var40 / 2 - var7;
            const var10 = var24 / 2 + var40 / 2 - var6;
            const var11 = var24 / 2 + var40 / 2 - var7;
            var21.field_927.method_1225(
                var8,
                var9,
                var10,
                var11,
                0xffffffff,
                0,
                0,
                1,
                1,
                var39.method_575(),
                true,
                0,
                var24 / 2,
                var24 / 2
            );
            var21.field_927.method_768();
            var21.gl.clear(var21.gl.DEPTH_BUFFER_BIT);
        }
        if (var3 !== var23 || var4 !== var32 || var5 !== var36 || var41) {
            var1 = arg1.field_953[0] / MapConstants.field_949;
            var2 = arg1.field_953[2] / MapConstants.field_949;
            (var61.push.apply as ((arg0: typeof var61, arg1: typeof var60) => number) & typeof var61.push.apply)(var61, var60);
            var60.length = 0;
            for (let var12 = var38; var12 < var36; var12++) {
                for (let var13_2 = var34; var13_2 < var32; var13_2++) {
                    let var14:
                        | {
                              // 780 obf: bootstrap.level
                              level: unknown;
                              // 780 obf: bootstrap._csz
                              squareX: number;
                              // 780 obf: bootstrap._ctb
                              squareZ: number;
                              // 780 obf: bootstrap._hwe
                              field_3066: number;
                              // 780 obf: bootstrap._hwf
                              field_3067: number;
                              // 780 obf: bootstrap._hwh
                              field_3069: { field_3070: number; field_3071: number; field_3072: number }[];
                          }
                        | undefined = undefined;
                    for (let var15 = 0; var15 != var61.length; ++var15) {
                        if (var61[var15]!.squareX === var12 && var61[var15]!.squareZ === var13_2 && !var41) {
                            var14 = var61[var15] as
                                | {
                                      // 780 obf: bootstrap.level
                                      level: unknown;
                                      // 780 obf: bootstrap._csz
                                      squareX: number;
                                      // 780 obf: bootstrap._ctb
                                      squareZ: number;
                                      // 780 obf: bootstrap._hwe
                                      field_3066: number;
                                      // 780 obf: bootstrap._hwf
                                      field_3067: number;
                                      // 780 obf: bootstrap._hwh
                                      field_3069: { field_3070: number; field_3071: number; field_3072: number }[];
                                  }
                                | undefined;
                            break;
                        }
                    }
                    if (var14 === undefined) {
                        var14 = {
                            level: arg1.level,
                            squareX: var12,
                            squareZ: var13_2,
                            field_3066: LODLevel.field_543,
                            field_3067: LODLevel.field_543,
                            field_3069: new Array<{ field_3070: number; field_3071: number; field_3072: number }>()
                        };
                    }
                    var60.push(var14);
                }
            }
            var61.length = 0;
            (
                var60.sort as ((
                    arg0: (
                        arg0: {
                            // 780 obf: bootstrap._csz
                            squareX: number;
                            // 780 obf: bootstrap._ctb
                            squareZ: number;
                            // 780 obf: bootstrap._hwe
                            field_3066: number;
                            // 780 obf: bootstrap._hwf
                            field_3067: number;
                        },
                        arg1: {
                            // 780 obf: bootstrap._csz
                            squareX: number;
                            // 780 obf: bootstrap._ctb
                            squareZ: number;
                            // 780 obf: bootstrap._hwe
                            field_3066: number;
                            // 780 obf: bootstrap._hwf
                            field_3067: number;
                        }
                    ) => number
                ) => ({ field_3066: number; field_3069: { field_3070: number; field_3071: number; field_3072: number }[] } | undefined)[]) &
                    typeof var60.sort
            )((arg0, arg1): number => {
                const var1_2 = Math.abs(arg0.squareX - var1) + Math.abs(arg0.squareZ - var2);
                const var2_2 = Math.abs(arg1.squareX - var1) + Math.abs(arg1.squareZ - var2);
                const var3 = (LODLevel.field_543 - arg0.field_3066) * LODLevel.field_543 + (LODLevel.field_543 - arg0.field_3067);
                const var4 = (LODLevel.field_543 - arg1.field_3066) * LODLevel.field_543 + (LODLevel.field_543 - arg1.field_3067);
                return (var3 - var4) * var23 + (var1_2 - var2_2);
            });
        }
        for (let var16 = 0; var16 != var60.length; ++var16) {
            var60[var16]!.field_3066 = LODLevel.field_543;
        }
        var44.length = 0;
        const var17 = arg0.method_2604();
        for (let var18 = 0; var18 < (var17 as { length: number }).length; var18++) {
            const var19 = (var17 as { field_1494: unknown }[])[var18].field_1494;
            if ((var19 as { level: number }).level !== arg1.level) {
                continue;
            }
            if ((var19 as { x: number }).x >= var37 && (var19 as { x: number }).x <= var35 && (var19 as { field_954: number }).field_954 >= var33 && (var19 as { field_954: number }).field_954 <= var31 && arg0.method_1519((var19 as { x: number }).x / MapConstants.field_948, (var19 as { field_954: number }).field_954 / MapConstants.field_948) !== undefined) {
                var44.push({
                    field_3070: (var17 as { field_3074: unknown }[])[var18].field_3074,
                    field_3071: (var19 as { x: number }).x * MapConstants.field_937,
                    field_3072: (var19 as { field_954: number }).field_954 * MapConstants.field_937
                });
            }
        }
        var41 = false;
        var42 = true;
        if (var28 === undefined) {
            var28 = CoordFine(arg1);
        } else {
            var28.set(arg1);
        }
    };

    method_7645 = (arg0, arg1: CoordFine | undefined, arg2) => {
        if (ShaderManager.isPreloadingShaders() || ShaderManager.isShaderDeferred()) {
            return true;
        }
        method_7643(arg0, var28);
        const var1 = EffectManager.method_889();
        (
            EffectManager.method_890 as ((arg0: null) => void) & typeof EffectManager.method_890 as ((arg0: unknown) => void) &
                (((arg0: null) => void) & typeof EffectManager.method_890)
        )(EffectManager.method_888());
        const var2 = var1!.method_732();
        var1!.method_734();
        var21.field_927.method_1228(var21.field_927.field_1217, var24, var24);
        var42 = var60.length > var7;
        var45.length = 0;
        var45.push.apply(var45, var44);
        for (let var3 = 0; var3 < Math.min(var60.length, var7); ++var3) {
            const var4 = var60.shift();
            if (
                !method_7646(
                    arg0,
                    var4 as
                        | {
                              // 780 obf: bootstrap._csz
                              squareX: number;
                              // 780 obf: bootstrap._ctb
                              squareZ: number;
                              // 780 obf: bootstrap._hwe
                              field_3066: number;
                              // 780 obf: bootstrap._hwf
                              field_3067: number;
                              // 780 obf: bootstrap._hwm
                              field_3068: Int8Array;
                              // 780 obf: bootstrap._hwh
                              field_3069: { field_3070: number; field_3071: number; field_3072: number }[];
                          }
                        | undefined,
                    arg1
                )
            ) {
                var42 = true;
                var60.push(var4);
            } else {
                (var61.push as ((arg0: typeof var4) => number) & typeof var61.push)(var4);
            }
        }
        for (let var5 = 0; var5 < var60.length; ++var5) {
            if (var60[var5]!.field_3069 !== undefined) {
                var45.push.apply(var45, var60[var5]!.field_3069);
            }
        }
        for (let var6 = 0; var6 < var61.length; ++var6) {
            if (var61[var6]!.field_3069 !== undefined) {
                var45.push.apply(var45, var61[var6]!.field_3069);
            }
        }
        var21.field_927.method_768();
        var21.bindOnscreenFramebuffer(null);
        if (var2) {
            var1!.method_733();
        }
        EffectManager.method_890(var1!);
        if (!var42) {
            if (var29 === undefined) {
                var29 = CoordFine(arg2);
            } else {
                var29.set(arg2);
            }
        }
    };

    const method_7646 = (
        arg0: {
            // 780 obf: bootstrap._trh
            method_1519: (
                arg0: number,
                arg1: number
            ) => {
                method_2606: () => {
                    method_1400: () => number;
                    method_2607: (arg0: unknown, arg1: unknown, arg2: number | undefined) => void;
                    method_1100: () => unknown;
                    method_1404: () => boolean;
                };
                method_2608: () => {
                    method_1400: () => number;
                    method_2607: (arg0: unknown, arg1: unknown) => void;
                    method_1100: () => unknown;
                };
                method_2609: () => boolean;
                method_2610: () => { method_1791: () => boolean; method_2611: () => unknown };
                method_1520: (
                    arg0: number,
                    arg1: number
                ) => { method_1400: () => number; method_1404: () => boolean; method_1100: () => unknown };
            };

            // 780 obf: bootstrap._trk
            method_1436: () => { method_2605: (arg0: number, arg1: unknown, arg2: number, arg3: number) => unknown };
        },
        arg1:
            | {
                  // 780 obf: bootstrap._csz
                  squareX: number;
                  // 780 obf: bootstrap._ctb
                  squareZ: number;
                  // 780 obf: bootstrap._hwe
                  field_3066: number;
                  // 780 obf: bootstrap._hwf
                  field_3067: number;
                  // 780 obf: bootstrap._hwm
                  field_3068: Int8Array;
                  // 780 obf: bootstrap._hwh
                  field_3069: { field_3070: number; field_3071: number; field_3072: number }[];
              }
            | undefined,
        arg2: CoordFine | undefined
    ): boolean => {
        let var1: {
            method_1400: () => number;
            method_2607: (arg0: unknown, arg1: unknown, arg2: number | undefined) => void;
            method_1100: () => unknown;
            method_1404: () => boolean;
        };

        let var2 = true;
        const var3 = arg1!.squareX;
        const var4 = arg1!.squareZ;
        const var5 = arg0.method_1519(var3, var4);
        if (var5 === undefined) {
            return false;
        }
        {
            var1 = var5.method_2606();
            if (var1 !== null) {
                const var6 = arg1!.field_3066 > var1.method_1400();
                if (var6) {
                    var21.method_702();
                    var1.method_2607(var50, (var1.method_1100() as { method_1533: () => unknown }).method_1533(), undefined);
                    var21.method_701();
                    arg1!.field_3066 = var1.method_1400();
                    arg1!.field_3067 = LODLevel.field_543;
                    if (arg1!.field_3068 !== undefined) {
                        for (let var7 = 0; var7 != arg1!.field_3068.length; ++var7) {
                            arg1!.field_3068[var7] = LODLevel.field_543;
                        }
                    }
                }
                if (!var1.method_1404()) {
                    var2 = false;
                }
            } else {
                return false;
            }
        }
        {
            if (arg1!.field_3066 < LODLevel.field_543) {
                const var8_2 = var5.method_2608();
                if (var8_2 !== null) {
                    if (arg1!.field_3067 > var8_2.method_1400()) {
                        var21.method_570();
                        var8_2.method_2607(var50, (var8_2.method_1100() as { method_1533: () => unknown }).method_1533());
                        var21.method_569();
                        arg1!.field_3067 = var8_2.method_1400();
                        if (arg1!.field_3068 !== undefined) {
                            for (let var9 = 0; var9 != arg1!.field_3068.length; ++var9) {
                                arg1!.field_3068[var9] = LODLevel.field_543;
                            }
                        }
                    }
                    if (arg1!.field_3067 === LODLevel.field_543 || !var1.method_1404()) {
                        var2 = false;
                    }
                } else if (var5.method_2609()) {
                    var2 = false;
                }
            }
        }
        {
            if (arg1!.field_3066 < LODLevel.field_543 && arg1!.field_3066 <= LODConstants.method_2268()) {
                const var10 = arg0.method_1436();
                const var11 = var5.method_2610();
                if (var11 === null) {
                    return false;
                }
                if (!var11.method_1791()) {
                    return false;
                }
                const var12 = var11.method_2611();
                if (var12 === null) {
                    return false;
                }
                if (arg1!.field_3068 === undefined) {
                    arg1!.field_3068 = new Int8Array(MapConstants.field_948 * MapConstants.field_948);
                    for (let var13 = 0; var13 != arg1!.field_3068.length; ++var13) {
                        arg1!.field_3068[var13] = LODLevel.field_543;
                    }
                }
                arg1!.field_3069.length = 0;
                let var14 = 0;
                for (let var15 = 0; var15 < (var12 as typeof var12 & { length: number }).length; var15++) {
                    const var16 = (var12 as typeof var12 & unknown[])[var15];
                    const var17 = (var16 as { x: number }).x + var3 * MapConstants.field_948;
                    const var18 = (var16 as { field_954: number }).field_954 + var4 * MapConstants.field_948;
                    const var19 = (var16 as { field_2585: { method_1941: () => number } }).field_2585.method_1941();
                    if (var19 !== -1) {
                        const var20_2 = (var16 as { x: number }).x + var3 * MapConstants.field_948;
                        const var21_2 = (var16 as { field_954: number }).field_954 + var4 * MapConstants.field_948;
                        if (var20_2 >= var37 && var20_2 <= var35 && var21_2 >= var33 && var21_2 <= var31) {
                            arg1!.field_3069.push({
                                field_3070: var19,
                                field_3071: var20_2 * MapConstants.field_937,
                                field_3072: var21_2 * MapConstants.field_937
                            });
                        }
                    }
                    if (var20) {
                        if (var14 < var8) {
                            const var22_2 = var17 % MapConstants.field_948;
                            const var23 = var18 % MapConstants.field_948;
                            const var24 = var5.method_1520(var22_2, var23);
                            if (var24 !== undefined && var24 !== null) {
                                const var25 = var22_2 + var23 * MapConstants.field_948;
                                if (arg1!.field_3068[var25] > var24.method_1400() && var24.method_1404()) {
                                    var21.method_570();
                                    const var26 = var24.method_1100();
                                    const var27 = (var26 as { method_1091: () => unknown }).method_1091();
                                    if (var27 !== undefined) {
                                        const var28 = (var26 as { method_1533: () => unknown }).method_1533();
                                        var14 += (var27 as typeof var27 & { length: number }).length;
                                        arg1!.field_3068[var25] = var24.method_1400();
                                        for (let var29 = 0; var29 < (var27 as typeof var27 & { length: number }).length; var29++) {
                                            const var30 = (var27 as typeof var27 & { method_1538: () => unknown }[])[var29].method_1538();
                                            if (var30 !== undefined) {
                                                (
                                                    var30 as typeof var30 & {
                                                        method_2622: (
                                                            arg0: number,
                                                            arg1: unknown,
                                                            arg2: Float32Array<ArrayBufferLike>,
                                                            arg3: Float32Array<ArrayBufferLike>,
                                                            arg4: number,
                                                            arg5: unknown
                                                        ) => void;
                                                    }
                                                ).method_2622(
                                                    0,
                                                    var28,
                                                    var50.field_1135,
                                                    var50.projectionMatrix,
                                                    0,
                                                    (var48 as { level: unknown }).level
                                                );
                                                (
                                                    var30 as typeof var30 & {
                                                        method_2607: (
                                                            arg0: ViewTransforms,
                                                            arg1: unknown,
                                                            arg2: number,
                                                            arg3: number
                                                        ) => void;
                                                    }
                                                ).method_2607(var50, var28, 0, 0);
                                            }
                                        }
                                        if (var14 >= var8) {
                                            var2 = false;
                                        }
                                    }
                                    var21.method_569();
                                }
                            } else {
                                var2 = false;
                            }
                        } else {
                            var2 = false;
                        }
                    } else {
                        if ((var16 as { level: number }).level !== arg2!.level || !var10.method_2605(arg2!.level, (var16 as { level: unknown }).level, var17, var18)) {
                            continue;
                        }
                        const var31_2 = (var16 as { field_2585: { method_1942: () => number } }).field_2585.method_1942();
                        if (var31_2 !== -1) {
                            const var32 = var22.method_1446(Js5ConfigGroup_.field_351.field_327, var31_2);
                            if (var32 === null) {
                                var2 = false;
                            }
                            let var33_2 = 0;
                            if ((var16 as { field_2585: { method_1943: () => unknown } }).field_2585.method_1943()) {
                                var33_2 =
                                    ((var16 as { angle: number }).angle +
                                        (var16 as { field_2585: { method_1944: () => number } }).field_2585.method_1944()) &
                                    3;
                            }
                            const var34 = var32.method_2164(
                                var21,
                                var33_2,
                                (var16 as { field_2585: { method_1945: () => unknown } }).field_2585.method_1945()
                            );
                            if (var34 === null) {
                                var2 = false;
                            } else if (var34 !== undefined) {
                                let var35_2 = (var32 as typeof var32 & { method_2227: () => number }).method_2227();
                                if (var35_2 === undefined || var35_2 === 0) {
                                    var35_2 = 0xffffffff;
                                } else {
                                    var35_2 = (var35_2 << 8) | 255;
                                }

                                var21.field_927.method_1226(
                                    var54,
                                    (var34.getWidth as () => unknown)(),
                                    (var34.getHeight as () => unknown)(),
                                    var51,
                                    var50.field_1135,
                                    var35_2,
                                    0,
                                    0,
                                    1,
                                    1,
                                    var34,
                                    false
                                );
                            }
                        }
                    }
                    if ((var16 as { level: number }).level !== arg2!.level || !var10.method_2605(arg2!.level, (var16 as { level: unknown }).level, var17, var18)) {
                        continue;
                    }
                    if ((var16 as { field_2585: { method_1942: () => number } }).field_2585.method_1942() !== -1) {
                        continue;
                    }
                    var54[0] = var17 * MapConstants.field_937;
                    var54[2] = var18 * MapConstants.field_937;
                    let var36 = 0xffffffff;
                    if ((var16 as { field_2585: { method_1936: () => unknown } }).field_2585.method_1936()) {
                        var36 = 0xff0000ff;
                    }
                    if ((var16 as { field_1498: number }).field_1498 === LocShape.field_1511 || (var16 as { field_1498: number }).field_1498 === LocShape.field_1513) {
                        if ((var16 as { angle: number }).angle === 0) {
                            var55[0] = var54[0];
                            var55[2] = var54[2] + MapConstants.field_937;
                        } else if ((var16 as { angle: number }).angle === 1) {
                            var55[0] = var54[0] + MapConstants.field_937;
                            var55[2] = var54[2] = var54[2] + MapConstants.field_937;
                        } else if ((var16 as { angle: number }).angle === 2) {
                            var55[0] = var54[0] = var54[0] + MapConstants.field_937;
                            var55[2] = var54[2] + MapConstants.field_937;
                        } else if ((var16 as { angle: number }).angle === 3) {
                            var55[0] = var54[0] + MapConstants.field_937;
                            var55[2] = var54[2];
                        }

                        var21.field_927.method_1227(var54, var55, 1, var51, var50.field_1135, var36, false);
                    }
                    if ((var16 as { field_1498: number }).field_1498 === LocShape.field_1514) {
                        if ((var16 as { angle: number }).angle === 0) {
                            var55[0] = var54[0];
                            var55[2] = var54[2];
                        } else if ((var16 as { angle: number }).angle === 1) {
                            var55[0] = var54[0] = var54[0] + MapConstants.field_937;
                            var55[2] = var54[2];
                        } else if ((var16 as { angle: number }).angle === 2) {
                            var55[0] = var54[0] = var54[0] + MapConstants.field_937;
                            var55[2] = var54[2] = var54[2] + MapConstants.field_937;
                        } else if ((var16 as { angle: number }).angle === 3) {
                            var55[0] = var54[0];
                            var55[2] = var54[2] = var54[2] + MapConstants.field_937;
                        }

                        var21.field_927.method_1227(var54, var55, 1, var51, var50.field_1135, var36, false);
                    }
                    if ((var16 as { field_1498: number }).field_1498 === LocShape.field_1515) {
                        if ((var16 as { angle: number }).angle === 0 || (var16 as { angle: number }).angle === 2) {
                            var55[0] = var54[0] + MapConstants.field_937;
                            var55[2] = var54[2] + MapConstants.field_937;
                        } else {
                            var55[0] = var54[0] + MapConstants.field_937;
                            var55[2] = var54[2];
                            var54[2] += MapConstants.field_937;
                        }
                        var21.field_927.method_1227(var54, var55, 1, var51, var50.field_1135, var36, false);
                    }
                }
            }
        }
        return var2;
    };

    method_7647 = (
        arg0,
        arg1,
        arg2: number,
        arg3: number,
        arg4?: (
            arg0: {
                field_3073: number;
                method_2612: () => unknown;
                method_2613: () => void;
                method_2614: () => unknown;
                method_607: () => void;
                method_2615: (arg0: number, arg1: number) => undefined;
                mainDraw: (
                    arg0: {
                        method_2604: () => unknown;
                        method_1519: (arg0: number, arg1: number) => MapSquare | undefined;
                        method_1436: () => { method_2605: unknown };
                    },
                    arg1: {
                        // 780 obf: bootstrap._gqs
                        field_953: number[];
                        // 780 obf: bootstrap.level
                        level: unknown;
                    },
                    arg2: number,
                    arg3: number,
                    arg4: (arg0: unknown, arg1: { field_953: unknown[] }) => void
                ) => unknown;
                method_2616: (arg0: unknown, arg1: number, arg2: number) => undefined;
                method_2617: (
                    arg0: {
                        // 780 obf: bootstrap._ege
                        getWidth: () => unknown;

                        // 780 obf: bootstrap._egg
                        getHeight: () => unknown;
                    },
                    arg1: number,
                    arg2: number
                ) => void;
                method_2618: (
                    arg0: { method_240: () => { method_241: unknown; method_242: unknown }; method_243: () => unknown },
                    arg1: number,
                    arg2: number
                ) => void;
                method_2619: (
                    arg0: number,
                    arg1: { method_240: () => { method_241: unknown; method_242: unknown }; method_243: () => unknown },
                    arg2: number,
                    arg3: number,
                    arg4: unknown
                ) => void;
                method_2620: (arg0: number[], arg1: Float32Array, arg2: number) => void;
                method_2621: (arg0: unknown, arg1?: unknown) => boolean;
            },
            arg1: {
                // 780 obf: bootstrap._gqs
                field_953: number[];
            }
        ) => void
    ): void => {
        var21.bindOnscreenFramebuffer(var46);
        var21.method_572(0, 0, var25, var26);
        var21.method_750(0, 0, var25, var26);
        var21.gl.clearColor(0, 0, 0, 0);
        var21.gl.clear(var21.gl.COLOR_BUFFER_BIT | var21.gl.DEPTH_BUFFER_BIT);
        var21.field_927.method_1228(var21.field_927.field_1217, var25, var26);
        {
            const var1 = ((arg1.field_953[0] - var28!.field_953[0]) / MapConstants.field_937) * var47.field_3073;
            const var2 = ((var28!.field_953[2] - arg1.field_953[2]) / MapConstants.field_937) * var47.field_3073;
            const var3 = (var25 / 2 - var24 / 2 - var1) * arg3;
            const var4 = (var26 / 2 - var24 / 2 - var2) * arg3;
            const var5_2 = (var25 / 2 + var24 / 2 - var1) * arg3;
            const var6 = (var26 / 2 + var24 / 2 - var2) * arg3;
            {
                var21.field_927.method_1225(
                    var3,
                    var4,
                    var5_2,
                    var6,
                    0xffffffff,
                    0,
                    0,
                    1,
                    1,
                    var27.method_575(),
                    true,
                    -arg2,
                    var25 / 2,
                    var26 / 2
                );
            }
            const var7 = ((var25 / var47.field_3073) * MapConstants.field_937) / 2;
            const var8 = ((var26 / var47.field_3073) * MapConstants.field_937) / 2;
            mat4.ortho(-var7, var7, var8, -var8, MapConstants.field_937, MapConstants.field_949, var50.projectionMatrix);
            quat4.method_957(var57, -Math.PI / 2, var56);
            var53.setOrientation(var56);
            quat4.method_957(var58, arg2, var56);
            var53.rotate(var56);
            arg1.field_953[1] += MapConstants.field_949 / 2;
            var53.setPosition(arg1.field_953);
            var53.getViewMatrix(var50.field_1135);
            var53.method_1307(var50.field_1289);
            const var9 = var25 * (MapConstants.field_937 * var47.field_3073);
            const var10 = var26 * (MapConstants.field_937 * var47.field_3073);
            const var11 = arg1.field_953[0] - var9;
            const var12 = arg1.field_953[0] + var9;
            const var13 = arg1.field_953[2] - var10;
            const var14 = arg1.field_953[2] + var10;
            for (let var15 = 0; var15 < var45.length; var15++) {
                const var16 = var45[var15];
                if (var16.field_3071 >= var11 && var16.field_3071 < var12) {
                    if (var16.field_3072 >= var13 && var16.field_3072 < var14) {
                        var5(var16.field_3070, var16.field_3071, var16.field_3072);
                    }
                }
            }
            {
                if (arg4 !== undefined) {
                    (arg4 as ((arg0: typeof var47, arg1_2: typeof arg1) => void) & typeof arg4)(var47, arg1);
                }
            }
        }
        var21.field_927.method_768();
        var21.bindOnscreenFramebuffer(null);
    };
    var5 = var47.method_2616;
    var6 = var47.method_2617;
    return var47;
};
