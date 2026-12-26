import type { Texture2D } from '../../../../hal/render/textures/Texture2D';
import type { MapSquare } from '../entities/MapSquare';
import type { class_62 } from '../../../../unidentified/class_62';
import type { LocationLoader } from '../loaders/LocationLoader';
import type { Framebuffer } from '../../../../hal/render/rendertargets/Framebuffer';
import type { ConfigProvider } from '../../../../client/config/ConfigProvider';
import type { MapElementType } from '../../config/meltype/MapElementType';
import type { World } from '../World';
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
import { MapElementHorizontalAlignment } from '../../config/meltype/MapElementHorizontalAlignment';
import { MapElementVerticalAlignment } from '../../config/meltype/MapElementVerticalAlignment';
import { LODConstants } from '../../lod/LODConstants';
import { LODLevel } from '../../lod/LODLevel';
import { MapSquareConstants } from '../MapSquareConstants';

// 855 obf: bootstrap.bhy
export interface MiniMap {
    // 855 obf: bootstrap.bhy._igg
    field_3429: number;

    // 855 obf: bootstrap.bhy._igm
    method_3195: () => unknown;

    // 855 obf: bootstrap.bhy._ign
    method_3196: () => void;

    // 855 obf: bootstrap.bhy._igo
    method_3197: () => unknown;

    // 855 obf: bootstrap.bhy._jd
    method_93: () => void;

    // 855 obf: bootstrap.bhy._igu
    method_3198: (arg0: number, arg1: number) => undefined;

    // 855 obf: bootstrap.bhy._iu
    mainDraw: (
        arg0: World,
        arg1: CoordFine,
        arg2: number,
        arg3: number,
        arg4: (
            arg0: {
                field_3429: number;
                method_3195: () => unknown;
                method_3196: () => void;
                method_3197: () => unknown;
                method_93: () => void;
                method_3198: (arg0: number, arg1: number) => undefined;
                mainDraw: (
                    arg0: {
                        method_3193: () => unknown[];
                        method_2908: (arg0: number, arg1: number) => MapSquare | undefined;
                        method_1328: () => { method_3194: unknown };
                    },
                    arg1: { level: unknown; field_1638: number[] },
                    arg2: number,
                    arg3: number,
                    arg4: unknown
                ) => unknown;
                method_3199: (arg0: unknown, arg1: number, arg2: number) => undefined;
                method_3200: (
                    arg0: {
                        // 855 obf: bootstrap.width
                        width: number;
                        // 855 obf: bootstrap.height
                        height: number;
                    },
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: number,
                    arg6: number
                ) => void;
                method_3201: (
                    arg0: { method_491: () => { method_120: unknown; method_114: unknown }; method_204: () => unknown },
                    arg1: number,
                    arg2: number
                ) => void;
                method_3202: (
                    arg0: number,
                    arg1: { method_491: () => { method_120: unknown; method_114: unknown }; method_204: () => unknown },
                    arg2: number,
                    arg3: number,
                    arg4: unknown
                ) => void;
                method_3203: (arg0: number[], arg1: Float32Array, arg2: number) => void;
                method_3204: (arg0: unknown, arg1?: unknown) => boolean;
            },
            arg1: {
                // 855 obf: bootstrap._gxm
                field_1638: number[];
            }
        ) => void
    ) => unknown;

    // 855 obf: bootstrap.bhy._ihe
    method_3199: (arg0: unknown, arg1: number, arg2: number) => undefined;

    // 855 obf: bootstrap.bhy._ihh
    method_3200: (
        arg0: {
            // 855 obf: bootstrap.width
            width: number;
            // 855 obf: bootstrap.height
            height: number;
        },
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: number
    ) => void;

    // 855 obf: bootstrap.bhy._ihj
    method_3201: (
        arg0: {
            method_491: () => {
                method_120: (arg0: unknown) => {
                    field_142: unknown;
                    field_143: unknown;
                    field_144: unknown;
                    field_146: unknown;
                    field_145: unknown;
                    field_147: unknown;
                };
                method_114: () => Texture2D;
            };
            method_204: () => unknown;
        },
        arg1: number,
        arg2: number
    ) => void;

    // 855 obf: bootstrap.bhy._ihk
    method_3202: (arg0: number, arg1: class_62, arg2: number, arg3: number, arg4: unknown) => void;

    // 855 obf: bootstrap.bhy._ihn
    method_3203: (arg0: number[], arg1: Float32Array, arg2: number) => void;

    // 855 obf: bootstrap.bhy._ihp
    method_3204: (arg0: unknown, arg1?: unknown) => boolean;
}

// 855 obf: bootstrap.bhy.a
// 855 obf: bootstrap.bhy
export const MiniMap = (arg0: {
    // 855 obf: bootstrap._bi
    field_129: {
        method_180: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
        field_1107: {
            method_486: (arg0: unknown, arg1: number, arg2: number) => void;
            field_803: unknown;
            method_480: (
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
            method_485: () => void;
            field_804: unknown;
            method_483: (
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
            method_484: (
                arg0: Float32Array,
                arg1: Float32Array,
                arg2: number,
                arg3: unknown,
                arg4: unknown,
                arg5: number,
                arg6: boolean
            ) => void;
            method_478: (
                arg0: number,
                arg1: number,
                arg2: number,
                arg3: number,
                arg4: number,
                arg5: number,
                arg6: number,
                arg7: number,
                arg8: number,
                arg9: { width: unknown; height: unknown },
                arg10: boolean
            ) => void;
            method_470: (arg0: number[], arg1: unknown, arg2: unknown, arg3: boolean) => void;
            method_477: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown, arg6: boolean) => void;
        };
        bindOnscreenFramebuffer: (arg0: { method_428: () => unknown; method_90: () => void; method_91: () => void } | null) => void;
        method_203: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        method_185: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        gl: WebGLRenderingContext;
        method_556: () => void;
        method_555: () => void;
        method_430: () => void;
        method_429: () => void;
    };
    // 855 obf: bootstrap._il
    field_1634: typeof ConfigProvider;
    // 855 obf: bootstrap._igq
    field_3413: number;
    // 855 obf: bootstrap._igr
    field_3414: number;
    // 855 obf: bootstrap._igs
    field_3415: number;
}) => {
    let method_7897: (arg0: number) => void;
    let method_7899: (arg0: World, arg1: CoordFine) => void;
    let method_7900: (
        arg0: {
            // 855 obf: bootstrap._vfi
            method_2908: (
                arg0: number,
                arg1: number
            ) => {
                method_2730: () => {
                    method_1816: () => number;
                    method_1865: (arg0: unknown, arg1: unknown, arg2: number | undefined) => unknown;
                    method_1336: () => unknown;
                    method_1820: () => boolean;
                };
                method_2732: () => {
                    method_1816: () => number;
                    method_1865: (arg0: unknown, arg1: unknown) => unknown;
                    method_1336: () => unknown;
                };
                method_2733: () => boolean;
                method_2735: () => LocationLoader;
                locationContainers: { field_2953: unknown }[][];
                method_2749: (
                    arg0: number,
                    arg1: number
                ) => { method_1820: () => boolean; method_1816: () => number; method_1336: () => unknown };
            };

            // 855 obf: bootstrap._vfm
            method_1328: () => { method_3194: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown };
        },
        arg1: CoordFine | undefined,
        arg2: CoordFine
    ) => true | undefined;
    let method_7904: (
        arg0: World,
        arg1: {
            // 855 obf: bootstrap._gxm
            field_1638: number[];
        },
        arg2: number,
        arg3: number,
        arg4?: (
            arg0: MiniMap,
            arg1: {
                // 855 obf: bootstrap._gxm
                field_1638: number[];
            }
        ) => void
    ) => void;
    let var5: (arg0: unknown, arg1: number, arg2: number) => undefined;
    let var6: (
        arg0: {
            // 855 obf: bootstrap.width
            width: number;
            // 855 obf: bootstrap.height
            height: number;
        },
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: number
    ) => void;
    let method_7905: (
        arg0: {
            // 855 obf: bootstrap._qvo
            field_3424: number[];
            // 855 obf: bootstrap._tuq
            field_3425: unknown;
            // 855 obf: bootstrap._tul
            field_3426: unknown;
            // 855 obf: bootstrap._tun
            field_3427: unknown[];
            // 855 obf: bootstrap._tup
            field_3428: number[];
        },
        arg1: number,
        arg2: number
    ) => void;
    let method_7906: (arg0: number, arg1: number, arg2: Float32Array) => void;

    const var9 = 1;
    const var10 = 512;
    const var11 = false;
    const var12 = true;
    const var13 = true;
    const var14 = true;
    const var15 = {
        field_955: 0,
        field_956: 0,
        b: 0,
        a: 0
    };
    const var16 = true;
    const var17 = true;
    const var18 = false;
    const var19 = false;
    const var20 = false;
    const var21 = false;
    let var22 = false;
    const var23 = true;
    let var24: {
        // 855 obf: bootstrap._mjo
        method_180: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
        // 855 obf: bootstrap._mhp
        field_1107: {
            method_486: (arg0: unknown, arg1: number, arg2: number) => void;
            field_803: unknown;
            method_480: (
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
            method_485: () => void;
            field_804: unknown;
            method_483: (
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
            method_484: (
                arg0: Float32Array,
                arg1: Float32Array,
                arg2: number,
                arg3: unknown,
                arg4: unknown,
                arg5: number,
                arg6: boolean
            ) => void;
            method_478: (
                arg0: number,
                arg1: number,
                arg2: number,
                arg3: number,
                arg4: number,
                arg5: number,
                arg6: number,
                arg7: number,
                arg8: number,
                arg9: {
                    // 855 obf: bootstrap.width
                    width: number;
                    // 855 obf: bootstrap.height
                    height: number;
                },
                arg10: boolean
            ) => void;
            method_470: (arg0: number[], arg1: unknown, arg2: unknown, arg3: boolean) => void;
            method_477: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown, arg6: boolean) => void;
        };

        // 855 obf: bootstrap._mjs
        bindOnscreenFramebuffer: (arg0: { method_428: () => unknown; method_90: () => void; method_91: () => void } | null) => void;

        // 855 obf: bootstrap._mie
        method_203: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

        // 855 obf: bootstrap._mil
        method_185: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        // 855 obf: bootstrap.gl
        gl: WebGLRenderingContext;

        // 855 obf: bootstrap._mjb
        method_556: () => void;

        // 855 obf: bootstrap._mjd
        method_555: () => void;

        // 855 obf: bootstrap._miv
        method_430: () => void;

        // 855 obf: bootstrap._mix
        method_429: () => void;
    };
    let var25: typeof ConfigProvider;
    let var26: number;
    let var27: number;
    let var28: number;
    let var29: number;
    let var30: number;
    let var31: Framebuffer;

    let var32: CoordFine | undefined = undefined;
    let var33: CoordFine | undefined = undefined;
    let var34: number;
    let var35: number;
    let var36: number;
    let var37: number;
    let var38: number;
    let var39: number;
    let var40: number;
    let var41: number;
    let var42: number;
    let var43: Framebuffer | undefined = undefined;
    let var44: number;
    let var45 = true;
    let var46 = false;

    const var47 = false;
    const var48 = new Array<{ field_3421: unknown; field_3422: number; field_3423: number }>();
    const var49 = new Array<{ field_3422: number; field_3423: number; field_3421: unknown }>();
    const var50 = 100;
    let var51: Framebuffer;
    const var52 = {
        field_3429: 4,

        // 855 obf: bootstrap.bhy._igm
        method_3195() {
            return var31.method_428();
        },

        // 855 obf: bootstrap.bhy._ign
        method_3196(): void {
            method_7897(var26);
        },

        // 855 obf: bootstrap.bhy._igo
        method_3197() {
            return var51.method_428();
        }
    } as MiniMap;
    const var53 = new (CoordFine as typeof CoordFine & (new () => unknown))();
    let var54 = 0;
    const var55 = new ViewTransforms(mat4.method_316(), mat4.method_316(), vec3.create(), vec3.create());
    const var56 = mat4.method_316();
    const var57 = mat4.method_316();
    const var58 = new ViewCamera();
    const var59 = new Float32Array(3);
    const var60 = new Float32Array(3);
    const var61 = quat4.create();
    const var62 = new Float32Array(4);
    const var63 = mat4.create();
    const var64 = {
        x: 0,
        y: 0
    };
    const var65 = new Array<number>(0);
    const var66 = new Float32Array([1, 0, 0]);
    const var67 = new Float32Array([0, 0, 1]);
    const method_7896 = (arg0: number, arg1: number): number => {
        let var1 = Math.ceil(Math.max(arg0, arg1) / (MapConstants.field_1429 * var52.field_3429));
        var1 = Math.ceil(Math.sqrt(var1 * var1 + var1 * var1));
        return var1 + 1;
    };
    const var69 = new Array<
        { field_3417: number; field_3420: { field_3421: number; field_3422: number; field_3423: number }[] } | undefined
    >();
    const var70 = new Array<
        { squareX: number; squareZ: number; field_3420: { field_3421: number; field_3422: number; field_3423: number }[] } | undefined
    >();
    if (arg0.field_129 !== undefined && arg0.field_1634 !== undefined && arg0.field_3413 !== undefined && arg0.field_3414 !== undefined) {
        var24 = arg0.field_129;
        var25 = arg0.field_1634;
        var28 = arg0.field_3413;
        var29 = arg0.field_3414;
        var30 = arg0.field_3415;
        var26 = method_7896(var28, var29);
        var27 = var26 * MapConstants.field_1429 * var52.field_3429;
        var44 = var27;
        var31 = var24.method_180(var27, var27, true, false, false);
        var31.method_90();
        var51 = var24.method_180(var28, var29, true, true, false);
        var51.method_90();
    } else {
        throw new Error('1070 ');
    }

    // 855 obf: bootstrap.bhy._jd
    var52.method_93 = (): void => {
        var31.method_91();
        var51.method_91();
        if (var43 !== undefined) {
            var43.method_91();
        }
    };

    // 855 obf: bootstrap.bhy._igu
    Object.defineProperty(var52, 'method_3198', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (arg0: number, arg1: number) => {
            if (arg0 === var28 && arg1 === var29) {
                return;
            }
            var55.method_1626();
            var28 = arg0;
            var29 = arg1;
            var51.method_91();
            var51 = var24.method_180(var28, var29, true, true, false);
            var51.method_90();
            const var1_2 = method_7896(var28, var29);
            if (var1_2 !== var26) {
                method_7897(var1_2);
            }
        }
    });

    // 855 obf: bootstrap.bhy._iu
    Object.defineProperty(var52, 'mainDraw', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (
            arg0: World,
            arg1: CoordFine,
            arg2: number,
            arg3: number,
            arg4: (
                arg0: MiniMap,
                arg1: {
                    // 855 obf: bootstrap._gxm
                    field_1638: number[];
                }
            ) => void
        ) => {
            if (!(var53 as { method_1781: (arg0: CoordFine) => unknown }).method_1781(arg1)) {
                var55.method_1626();
            }
            if ((var53 as { level: unknown }).level !== arg1.level) {
                var22 = true;
            }
            (
                var53 as {
                    set: (arg0: CoordFine) => void;
                }
            ).set(arg1);
            var54 = arg2;
            if (var32 !== undefined) {
                const var1_2 = Math.abs(arg1.field_1638[0] - var32.field_1638[0]);
                const var2_2 = Math.abs(arg1.field_1638[2] - var32.field_1638[2]);
                if (arg1.level !== var32.level || var1_2 > MapConstants.field_1430 || var2_2 > MapConstants.field_1430 || var32.level !== arg1.level) {
                    method_7897(var26);
                }
            }
            if (var33 !== undefined) {
                const var3_2 = Math.abs(arg1.field_1638[0] - var33.field_1638[0]) / MapConstants.field_1418;
                const var4_2 = Math.abs(arg1.field_1638[2] - var33.field_1638[2]) / MapConstants.field_1418;
                if (var3_2 > MapSquareConstants.field_2794 || var4_2 > MapSquareConstants.field_2794) {
                    var46 = true;
                }
            }
            if (var45) {
                method_7899(arg0, arg1);
            }
            if (var32 !== undefined) {
                if (var46) {
                    (
                        method_7900 as ((arg0_2: typeof arg0, arg1_2: typeof var32, arg2: typeof arg1) => boolean | undefined) &
                            typeof method_7900
                    )(arg0, var32, arg1);
                }
                (
                    method_7904 as ((arg0_2: typeof arg0, arg1_2: typeof arg1, arg2: number, arg3: number, arg4_2: typeof arg4) => void) &
                        typeof method_7904
                )(arg0, arg1, arg2, arg3, arg4);
            }
            var24.field_1107.method_486(var24.field_1107.field_803, -1, -1);
            return var51.method_428();
        }
    });
    method_7897 = (arg0: number): void => {
        var26 = arg0;
        if (!var45) {
            var44 = var27;
            if (var43 !== undefined) {
                var43.method_91();
            }
            var43 = var31;
        }
        var27 = var26 * MapConstants.field_1429 * var52.field_3429;
        var31 = var24.method_180(var27, var27, true, false, false);
        var31.method_90();
        var45 = true;
    };

    const method_7898 = (arg0: unknown, arg1: CoordFine | undefined): void => {
        mat4.ortho(-var34 / 2, var34 / 2, -var34 / 2, var34 / 2, MapConstants.field_1418, MapConstants.field_1430, var55.projectionMatrix);
        mat4.ortho(-var34 / 2, var34 / 2, var34 / 2, -var34 / 2, MapConstants.field_1418, MapConstants.field_1430, var56);
        quat4.method_781(var66, -Math.PI / 2, var61);
        var58.setOrientation(var61);
        var58.setPosition(arg1!.field_1638);
        var58.getViewMatrix(var55.viewMatrix);
        var58.method_1512(var55.field_1886);
        var24.bindOnscreenFramebuffer(var31);
        var24.method_203(0, 0, var27, var27);
        var24.method_185(0, 0, var27, var27);
    };

    method_7899 = (arg0: World, arg1: CoordFine) => {
        let var1: number;
        let var2: number;

        const var3 = arg0.method_3193();
        if (var3 === null) {
            return;
        }
        for (let var4 = 0; var4 < var3.length; var4++) {
            const var5: MapElementType = var25.method_1317(Js5ConfigGroup_.field_356.field_330, var3[var4].field_3416) as MapElementType;
            if (var5 === null) {
                return;
            }
        }
        arg1.field_1638[1] += MapConstants.field_1430 / 2;
        arg1 = CoordFine(arg1);
        const var6 = var26;
        const var7 = var36;
        const var8 = var40;
        var34 = var26 * MapConstants.field_1430;
        var35 = (arg1.field_1638[2] + var34 / 2) / MapConstants.field_1418;
        var36 = Math.floor(var35 / MapConstants.field_1429);
        var37 = (arg1.field_1638[2] - var34 / 2) / MapConstants.field_1418;
        var38 = Math.floor(var37 / MapConstants.field_1429);
        var39 = (arg1.field_1638[0] + var34 / 2) / MapConstants.field_1418;
        var40 = Math.floor(var39 / MapConstants.field_1429);
        var41 = (arg1.field_1638[0] - var34 / 2) / MapConstants.field_1418;
        var42 = Math.floor(var41 / MapConstants.field_1429);
        arg1.field_1638[0] = (var42 + var26 / 2) * MapConstants.field_1430;
        arg1.field_1638[2] = (var38 + var26 / 2) * MapConstants.field_1430;
        method_7898(arg0, arg1);
        var24.gl.clearColor(var15.field_955, var15.field_956, var15.b, var15.a);
        var24.gl.clear(var24.gl.COLOR_BUFFER_BIT | var24.gl.DEPTH_BUFFER_BIT);
        if (var43 !== undefined) {
            const var9 = ((arg1.field_1638[0] - var32!.field_1638[0]) / MapConstants.field_1418) * var52.field_3429;
            const var10 = ((var32!.field_1638[2] - arg1.field_1638[2]) / MapConstants.field_1418) * var52.field_3429;
            const var11 = var27 / 2 - var44 / 2 - var9;
            const var12 = var27 / 2 - var44 / 2 - var10;
            const var13 = var27 / 2 + var44 / 2 - var9;
            const var14 = var27 / 2 + var44 / 2 - var10;
            var24.field_1107.method_480(
                var11,
                var12,
                var13,
                var14,
                0xffffffff,
                0,
                0,
                1,
                1,
                var43.method_428(),
                true,
                0,
                var27 / 2,
                var27 / 2
            );
            var24.field_1107.method_485();
            var24.gl.clear(var24.gl.DEPTH_BUFFER_BIT);
        }
        if (var6 !== var26 || var7 !== var36 || var8 !== var40) {
            var1 = arg1.field_1638[0] / MapConstants.field_1430;
            var2 = arg1.field_1638[2] / MapConstants.field_1430;
            (var70.push.apply as ((arg0: typeof var70, arg1: typeof var69) => number) & typeof var70.push.apply)(var70, var69);
            var69.length = 0;
            for (let var15_2 = var42; var15_2 < var40; var15_2++) {
                for (let var16 = var38; var16 < var36; var16++) {
                    let var17:
                        | {
                              // 855 obf: bootstrap.level
                              level: unknown;
                              // 855 obf: bootstrap._cui
                              squareX: number;
                              // 855 obf: bootstrap._cuj
                              squareZ: number;
                              // 855 obf: bootstrap._igv
                              field_3417: number;
                              // 855 obf: bootstrap._igx
                              field_3418: number;
                              // 855 obf: bootstrap._igz
                              field_3420: { field_3421: number; field_3422: number; field_3423: number }[];
                          }
                        | undefined = undefined;
                    for (let var18 = 0; var18 != var70.length; ++var18) {
                        if (var70[var18]!.squareX === var15_2 && var70[var18]!.squareZ === var16) {
                            var17 = var70[var18] as
                                | {
                                      // 855 obf: bootstrap.level
                                      level: unknown;
                                      // 855 obf: bootstrap._cui
                                      squareX: number;
                                      // 855 obf: bootstrap._cuj
                                      squareZ: number;
                                      // 855 obf: bootstrap._igv
                                      field_3417: number;
                                      // 855 obf: bootstrap._igx
                                      field_3418: number;
                                      // 855 obf: bootstrap._igz
                                      field_3420: { field_3421: number; field_3422: number; field_3423: number }[];
                                  }
                                | undefined;
                            break;
                        }
                    }
                    if (var17 === undefined) {
                        var17 = {
                            level: arg1.level,
                            squareX: var15_2,
                            squareZ: var16,
                            field_3417: LODLevel.field_326,
                            field_3418: LODLevel.field_326,
                            field_3420: new Array<{ field_3421: number; field_3422: number; field_3423: number }>()
                        };
                    }
                    var69.push(var17);
                }
            }
            var70.length = 0;
            (
                var69.sort as ((
                    arg0: (
                        arg0: {
                            // 855 obf: bootstrap._cui
                            squareX: number;
                            // 855 obf: bootstrap._cuj
                            squareZ: number;
                            // 855 obf: bootstrap._igv
                            field_3417: number;
                            // 855 obf: bootstrap._igx
                            field_3418: number;
                        },
                        arg1: {
                            // 855 obf: bootstrap._cui
                            squareX: number;
                            // 855 obf: bootstrap._cuj
                            squareZ: number;
                            // 855 obf: bootstrap._igv
                            field_3417: number;
                            // 855 obf: bootstrap._igx
                            field_3418: number;
                        }
                    ) => number
                ) => ({ field_3417: number; field_3420: { field_3421: number; field_3422: number; field_3423: number }[] } | undefined)[]) &
                    typeof var69.sort
            )((arg0, arg1): number => {
                const var1_2 = Math.abs(arg0.squareX - var1) + Math.abs(arg0.squareZ - var2);
                const var2_2 = Math.abs(arg1.squareX - var1) + Math.abs(arg1.squareZ - var2);
                const var3 = (LODLevel.field_326 - arg0.field_3417) * LODLevel.field_326 + (LODLevel.field_326 - arg0.field_3418);
                const var4 = (LODLevel.field_326 - arg1.field_3417) * LODLevel.field_326 + (LODLevel.field_326 - arg1.field_3418);
                return (var3 - var4) * var26 + (var1_2 - var2_2);
            });
        }
        if (var22) {
            for (let var19 = 0; var19 != var69.length; ++var19) {
                var69[var19]!.field_3417 = LODLevel.field_326;
            }
            var22 = false;
        }
        var48.length = 0;
        for (let var20 = 0; var20 < var3.length; var20++) {
            const var21 = var3[var20].field_2091;
            if (var21.level !== arg1.level) {
                continue;
            }
            let var22_2 = false;
            if (var21.x >= var41 && var21.x <= var39 && var21.field_1636 >= var37 && var21.field_1636 <= var35 && arg0.method_2908(Math.floor(var21.x / MapConstants.field_1429), Math.floor(var21.field_1636 / MapConstants.field_1429)) !== undefined) {
                var22_2 = true;
            } else {
                const var23: MapElementType = var25.method_1317(
                    Js5ConfigGroup_.field_356.field_330,
                    var3[var20].field_3416
                ) as MapElementType;
                const var24_2 = var23.method_3205();
                if (var24_2 !== undefined) {
                    if (var21.x + var24_2.field_3430 < var41 || var21.x + var24_2.field_3431 > var39 || var21.field_1636 + var24_2.field_3432 < var37 || var21.field_1636 + var24_2.field_3431 > var35) {
                        continue;
                    }
                    var22_2 = true;
                }
            }
            if (var22_2) {
                var48.push({
                    field_3421: var3[var20].field_3416,
                    field_3422: var21.x * MapConstants.field_1418,
                    field_3423: var21.field_1636 * MapConstants.field_1418
                });
            }
        }
        var45 = false;
        var46 = true;
        if (var32 === undefined) {
            var32 = CoordFine(arg1);
        } else {
            var32.set(arg1);
        }
    };

    method_7900 = (arg0, arg1: CoordFine | undefined, arg2) => {
        if (ShaderManager.isPreloadingShaders() || ShaderManager.isShaderDeferred()) {
            return true;
        }
        method_7898(arg0, var32);
        const var1 = EffectManager.method_753();
        (
            EffectManager.method_754 as ((arg0: null) => void) & typeof EffectManager.method_754 as ((arg0: unknown) => void) &
                (((arg0: null) => void) & typeof EffectManager.method_754)
        )(EffectManager.method_752());
        const var2 = var1!.method_613();
        var1!.method_615();
        var24.field_1107.method_486(var24.field_1107.field_804, var27, var27);
        var46 = var69.length > var9;
        var49.length = 0;
        var49.push.apply(var49, var48);
        for (let var3 = 0; var3 < Math.min(var69.length, var9); ++var3) {
            const var4 = var69.shift();
            if (
                !method_7902(
                    arg0,
                    var4 as
                        | {
                              // 855 obf: bootstrap._cui
                              squareX: number;
                              // 855 obf: bootstrap._cuj
                              squareZ: number;
                              // 855 obf: bootstrap._igv
                              field_3417: number;
                              // 855 obf: bootstrap._igx
                              field_3418: number;
                              // 855 obf: bootstrap._ihd
                              field_3419: Int8Array;
                              // 855 obf: bootstrap._igz
                              field_3420: { field_3421: number; field_3422: number; field_3423: number }[];
                          }
                        | undefined,
                    arg1
                )
            ) {
                var46 = true;
                var69.push(var4);
            } else {
                (var70.push as ((arg0: typeof var4) => number) & typeof var70.push)(var4);
            }
        }
        for (let var5 = 0; var5 < var69.length; ++var5) {
            if (var69[var5]!.field_3420 !== undefined) {
                var49.push.apply(var49, var69[var5]!.field_3420);
            }
        }
        for (let var6 = 0; var6 < var70.length; ++var6) {
            if (var70[var6]!.field_3420 !== undefined) {
                var49.push.apply(var49, var70[var6]!.field_3420);
            }
        }
        var24.field_1107.method_485();
        var24.bindOnscreenFramebuffer(null);
        if (var2) {
            var1!.method_614();
        }
        EffectManager.method_754(var1!);
        if (!var46) {
            if (var33 === undefined) {
                var33 = CoordFine(arg2);
            } else {
                var33.set(arg2);
            }
        }
    };

    const method_7901 = (arg0: number, arg1: number): void => {
        (var69.push.apply as ((arg0: typeof var69, arg1: typeof var70) => number) & typeof var69.push.apply)(var69, var70);
        var70.length = 0;
        for (let var1 = 0; var1 < var69.length; ++var1) {
            const var2 = var69[var1];
            if (Math.abs((var2 as typeof var2 & { squareX: number }).squareX - arg0) + Math.abs((var2 as typeof var2 & { squareZ: number }).squareZ - arg1) <= 1) {
                (var2 as typeof var2 & { field_3418: number }).field_3418 = LODLevel.field_326;
                if ((var2 as typeof var2 & { field_3419: unknown }).field_3419 !== undefined) {
                    for (let var3 = 0; var3 != (var2 as typeof var2 & { field_3419: { length: number } }).field_3419.length; ++var3) {
                        (var2 as typeof var2 & { field_3419: number[] }).field_3419[var3] = LODLevel.field_326;
                    }
                }
            }
        }
    };

    const method_7902 = (
        arg0: {
            // 855 obf: bootstrap._vfi
            method_2908: (
                arg0: number,
                arg1: number
            ) => {
                method_2730: () => {
                    method_1816: () => number;
                    method_1865: (arg0: unknown, arg1: unknown, arg2: number | undefined) => unknown;
                    method_1336: () => unknown;
                    method_1820: () => boolean;
                };
                method_2732: () => {
                    method_1816: () => number;
                    method_1865: (arg0: unknown, arg1: unknown) => unknown;
                    method_1336: () => unknown;
                };
                method_2733: () => boolean;
                method_2735: () => { method_2680: () => boolean; method_2689: () => unknown };
                locationContainers: { field_2953: unknown }[][];
                method_2749: (
                    arg0: number,
                    arg1: number
                ) => { method_1820: () => boolean; method_1816: () => number; method_1336: () => unknown };
            };

            // 855 obf: bootstrap._vfm
            method_1328: () => { method_3194: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown };
        },
        arg1:
            | {
                  // 855 obf: bootstrap._cui
                  squareX: number;
                  // 855 obf: bootstrap._cuj
                  squareZ: number;
                  // 855 obf: bootstrap._igv
                  field_3417: number;
                  // 855 obf: bootstrap._igx
                  field_3418: number;
                  // 855 obf: bootstrap._ihd
                  field_3419: Int8Array;
                  // 855 obf: bootstrap._igz
                  field_3420: { field_3421: number; field_3422: number; field_3423: number }[];
              }
            | undefined,
        arg2: CoordFine | undefined
    ): boolean => {
        let var1: {
            method_1816: () => number;
            method_1865: (arg0: unknown, arg1: unknown, arg2: number | undefined) => unknown;
            method_1336: () => unknown;
            method_1820: () => boolean;
        };

        let var2 = true;
        const var3 = arg1!.squareX;
        const var4 = arg1!.squareZ;
        const var5 = arg0.method_2908(var3, var4);
        if (var5 === undefined) {
            return false;
        }
        {
            var1 = var5.method_2730();
            if (var1 !== null) {
                const var6 = arg1!.field_3417 > var1.method_1816();
                if (var6) {
                    var24.method_556();
                    var1.method_1865(var55, (var1.method_1336() as { method_2187: () => unknown }).method_2187(), undefined);
                    var24.method_555();
                    arg1!.field_3417 = var1.method_1816();
                    method_7901(var3, var4);
                }
                if (!var1.method_1820()) {
                    var2 = false;
                }
            } else {
                return false;
            }
        }
        {
            if (arg1!.field_3417 < LODLevel.field_326) {
                const var7 = var5.method_2732();
                if (var7 !== null) {
                    if (arg1!.field_3418 > var7.method_1816()) {
                        var24.method_430();
                        var7.method_1865(var55, (var7.method_1336() as { method_2187: () => unknown }).method_2187());
                        var24.method_429();
                        arg1!.field_3418 = var7.method_1816();
                        if (arg1!.field_3419 !== undefined) {
                            for (let var8 = 0; var8 != arg1!.field_3419.length; ++var8) {
                                arg1!.field_3419[var8] = LODLevel.field_326;
                            }
                        }
                    }
                    if (arg1!.field_3418 === LODLevel.field_326 || !var1.method_1820()) {
                        var2 = false;
                    }
                } else if (var5.method_2733()) {
                    var2 = false;
                }
            }
        }
        {
            if (arg1!.field_3417 < LODLevel.field_326 && arg1!.field_3417 <= LODConstants.method_2295()) {
                const var9 = arg0.method_1328();
                const var10_2 = var5.method_2735();
                arg1!.field_3420.length = 0;
                if (var5.locationContainers !== null) {
                    for (let var11 = 0; var11 < var5.locationContainers.length; var11++) {
                        for (let var12 = 0; var12 < var5.locationContainers[var11].length; var12++) {
                            if (var5.locationContainers[var11][var12] === null) {
                                return false;
                            }
                            if ((var5.locationContainers[var11][var12].field_2953 as { length: number }).length > 0) {
                                if (!method_7903(var5.locationContainers[var11][var12].field_2953 as { field_2094: { method_1988: () => number }; field_2120: { x: number; field_1636: number }; }[], arg1, var3, var4, var9)) {
                                    return false;
                                }
                            }
                        }
                    }
                }
                if (var10_2 === null) {
                    return false;
                }
                if (!var10_2.method_2680()) {
                    return false;
                }
                const var13 = var10_2.method_2689();
                if (var13 === null) {
                    return false;
                }
                if (arg1!.field_3419 === undefined) {
                    arg1!.field_3419 = new Int8Array(MapConstants.field_1429 * MapConstants.field_1429);
                    for (let var14 = 0; var14 != arg1!.field_3419.length; ++var14) {
                        arg1!.field_3419[var14] = LODLevel.field_326;
                    }
                }
                let var15 = 0;
                for (let var16 = 0; var16 < (var13 as typeof var13 & { length: number }).length; var16++) {
                    const var17 = (var13 as typeof var13 & unknown[])[var16];
                    const var18 = (var17 as { x: number }).x + var3 * MapConstants.field_1429;
                    const var19 = (var17 as { field_1636: number }).field_1636 + var4 * MapConstants.field_1429;
                    const var20 = (var17 as { field_2094: { method_1988: () => number } }).field_2094.method_1988();
                    if (var20 !== -1) {
                        const var21 = (var17 as { x: number }).x + var3 * MapConstants.field_1429;
                        const var22 = (var17 as { field_1636: number }).field_1636 + var4 * MapConstants.field_1429;
                        if (var21 >= var41 && var21 <= var39 && var22 >= var37 && var22 <= var35 && (var17 as { level: number }).level === arg2!.level) {
                            arg1!.field_3420.push({
                                field_3421: var20,
                                field_3422: var21 * MapConstants.field_1418,
                                field_3423: var22 * MapConstants.field_1418
                            });
                        }
                    }
                    if (var23) {
                        if (var15 < var10) {
                            const var23_2 = var18 % MapConstants.field_1429;
                            const var24_2 = var19 % MapConstants.field_1429;
                            const var25_2 = var5.method_2749(var23_2, var24_2);
                            if (var25_2 !== undefined && var25_2 !== null) {
                                const var26 = var23_2 + var24_2 * MapConstants.field_1429;
                                if (var25_2.method_1820()) {
                                    if (arg1!.field_3419[var26] > var25_2.method_1816()) {
                                        var24.method_430();
                                        const var27 = var25_2.method_1336();
                                        const var28 = (var27 as { method_1021: () => unknown }).method_1021();
                                        if (var28 !== undefined) {
                                            let var29 = (var27 as { method_2187: () => unknown }).method_2187();
                                            var15 += (var28 as typeof var28 & { length: number }).length;
                                            arg1!.field_3419[var26] = var25_2.method_1816();
                                            for (let var30 = 0; var30 < (var28 as typeof var28 & { length: number }).length; var30++) {
                                                var29 = (var27 as { method_2187: () => unknown }).method_2187();
                                                const var31 = (var28 as typeof var28 & { method_2191: () => unknown }[])[
                                                    var30
                                                ].method_2191();
                                                if (var31 !== undefined) {
                                                    if ((var31 as typeof var31 & { field_2122: unknown }).field_2122 !== undefined) {
                                                        const var32 = mat4.create();
                                                        (
                                                            mat4.set as ((
                                                                arg0: typeof var29,
                                                                arg1: typeof var32
                                                            ) => number[] | Float32Array<ArrayBufferLike>) &
                                                                typeof mat4.set
                                                        )(var29, var32);
                                                        if ((var31 as typeof var31 & { method_1353: () => unknown }).method_1353() === null) {
                                                            return false;
                                                        }
                                                        const var33 =
                                                            (
                                                                var31 as typeof var31 & {
                                                                    method_1353: () => { method_1802: (arg0: unknown) => number };
                                                                }
                                                            )
                                                                .method_1353()
                                                                .method_1802((var31 as typeof var31 & { angle: unknown }).angle) *
                                                            MapConstants.field_1418;
                                                        const var34 =
                                                            (
                                                                var31 as typeof var31 & {
                                                                    method_1353: () => { method_1803: (arg0: unknown) => number };
                                                                }
                                                            )
                                                                .method_1353()
                                                                .method_1803((var31 as typeof var31 & { angle: unknown }).angle) *
                                                            MapConstants.field_1418;
                                                        var32[12] +=
                                                            (var31 as typeof var31 & { field_2122: number }).field_2122 *
                                                                MapConstants.field_1418 +
                                                            var33 / 2;
                                                        var32[14] +=
                                                            (var31 as typeof var31 & { field_2121: number }).field_2121 *
                                                                MapConstants.field_1418 +
                                                            var34 / 2;
                                                        (
                                                            var31 as typeof var31 & {
                                                                method_1866: (
                                                                    arg0: number,
                                                                    arg1: Float32Array<ArrayBuffer>,
                                                                    arg2: Float32Array<ArrayBufferLike>,
                                                                    arg3: Float32Array<ArrayBufferLike>,
                                                                    arg4: number,
                                                                    arg5: unknown
                                                                ) => void;
                                                            }
                                                        ).method_1866(
                                                            0,
                                                            var32,
                                                            var55.viewMatrix,
                                                            var55.projectionMatrix,
                                                            0,
                                                            (var53 as { level: unknown }).level
                                                        );
                                                        (
                                                            var31 as typeof var31 & {
                                                                method_1865: (
                                                                    arg0: ViewTransforms,
                                                                    arg1: Float32Array<ArrayBuffer>,
                                                                    arg2: number,
                                                                    arg3: number
                                                                ) => void;
                                                            }
                                                        ).method_1865(var55, var32, 0, 0);
                                                    } else {
                                                        (
                                                            var31 as typeof var31 & {
                                                                method_1866: (
                                                                    arg0: number,
                                                                    arg1: unknown,
                                                                    arg2: Float32Array<ArrayBufferLike>,
                                                                    arg3: Float32Array<ArrayBufferLike>,
                                                                    arg4: number,
                                                                    arg5: unknown
                                                                ) => void;
                                                            }
                                                        ).method_1866(
                                                            0,
                                                            var29,
                                                            var55.viewMatrix,
                                                            var55.projectionMatrix,
                                                            0,
                                                            (var53 as { level: unknown }).level
                                                        );
                                                        (
                                                            var31 as typeof var31 & {
                                                                method_1865: (
                                                                    arg0: ViewTransforms,
                                                                    arg1: unknown,
                                                                    arg2: number,
                                                                    arg3: number
                                                                ) => void;
                                                            }
                                                        ).method_1865(var55, var29, 0, 0);
                                                    }
                                                }
                                            }
                                            if (var15 >= var10) {
                                                var2 = false;
                                            }
                                        }
                                        var24.method_429();
                                    }
                                } else {
                                    var2 = false;
                                    var24.method_429();
                                }
                            } else {
                                var2 = false;
                            }
                        } else {
                            var2 = false;
                        }
                    } else {
                        if ((var17 as { level: number }).level !== arg2!.level || !var9.method_3194(arg2!.level, (var17 as { level: unknown }).level, var18, var19)) {
                            continue;
                        }
                        const var35_2 = (var17 as { field_2094: { method_1989: () => number } }).field_2094.method_1989();
                        if (var35_2 !== -1) {
                            const var36 = var25.method_1317(Js5ConfigGroup_.field_354.field_330, var35_2);
                            if (var36 === null) {
                                var2 = false;
                            }
                            let var37_2 = 0;
                            if ((var17 as { field_2094: { method_1990: () => unknown } }).field_2094.method_1990()) {
                                var37_2 =
                                    ((var17 as { angle: number }).angle +
                                        (var17 as { field_2094: { method_1991: () => number } }).field_2094.method_1991()) &
                                    3;
                            }
                            const var38 = (
                                var36 as {
                                    method_245: (
                                        arg0: {
                                            // 855 obf: bootstrap._mjo
                                            method_180: (
                                                arg0: number,
                                                arg1: number,
                                                arg2: boolean,
                                                arg3: boolean,
                                                arg4: boolean
                                            ) => Framebuffer;
                                            // 855 obf: bootstrap._mhp
                                            field_1107: {
                                                method_486: (arg0: unknown, arg1: number, arg2: number) => void;
                                                field_803: unknown;
                                                method_480: (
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
                                                method_485: () => void;
                                                field_804: unknown;
                                                method_483: (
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
                                                method_484: (
                                                    arg0: Float32Array,
                                                    arg1: Float32Array,
                                                    arg2: number,
                                                    arg3: unknown,
                                                    arg4: unknown,
                                                    arg5: number,
                                                    arg6: boolean
                                                ) => void;
                                                method_478: (
                                                    arg0: number,
                                                    arg1: number,
                                                    arg2: number,
                                                    arg3: number,
                                                    arg4: number,
                                                    arg5: number,
                                                    arg6: number,
                                                    arg7: number,
                                                    arg8: number,
                                                    arg9: {
                                                        // 855 obf: bootstrap.width
                                                        width: number;
                                                        // 855 obf: bootstrap.height
                                                        height: number;
                                                    },
                                                    arg10: boolean
                                                ) => void;
                                                method_470: (arg0: number[], arg1: unknown, arg2: unknown, arg3: boolean) => void;
                                                method_477: (
                                                    arg0: number,
                                                    arg1: number,
                                                    arg2: number,
                                                    arg3: number,
                                                    arg4: number,
                                                    arg5: unknown,
                                                    arg6: boolean
                                                ) => void;
                                            };

                                            // 855 obf: bootstrap._mjs
                                            bindOnscreenFramebuffer: (
                                                arg0: { method_428: () => unknown; method_90: () => void; method_91: () => void } | null
                                            ) => void;

                                            // 855 obf: bootstrap._mie
                                            method_203: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

                                            // 855 obf: bootstrap._mil
                                            method_185: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                                            // 855 obf: bootstrap.gl
                                            gl: WebGLRenderingContext;

                                            // 855 obf: bootstrap._mjb
                                            method_556: () => void;

                                            // 855 obf: bootstrap._mjd
                                            method_555: () => void;

                                            // 855 obf: bootstrap._miv
                                            method_430: () => void;

                                            // 855 obf: bootstrap._mix
                                            method_429: () => void;
                                        },
                                        arg1: number,
                                        arg2: unknown
                                    ) => unknown;
                                }
                            ).method_245(
                                var24,
                                var37_2,
                                (var17 as { field_2094: { method_1992: () => unknown } }).field_2094.method_1992()
                            );
                            if (var38 === null) {
                                var2 = false;
                            } else if (var38 !== undefined) {
                                let var39_2 = (var36 as { method_3206: () => number }).method_3206();
                                if (var39_2 === undefined || var39_2 === 0) {
                                    var39_2 = 0xffffffff;
                                } else {
                                    var39_2 = (var39_2 << 8) | 255;
                                }

                                var24.field_1107.method_483(
                                    var59,
                                    (var38 as typeof var38 & { getWidth: () => unknown }).getWidth(),
                                    (var38 as typeof var38 & { getHeight: () => unknown }).getHeight(),
                                    var56,
                                    var55.viewMatrix,
                                    var39_2,
                                    0,
                                    0,
                                    1,
                                    1,
                                    var38,
                                    false
                                );
                            }
                        }
                    }
                    if ((var17 as { level: number }).level !== arg2!.level || !var9.method_3194(arg2!.level, (var17 as { level: unknown }).level, var18, var19)) {
                        continue;
                    }
                    if ((var17 as { field_2094: { method_1989: () => number } }).field_2094.method_1989() !== -1) {
                        continue;
                    }
                    var59[0] = var18 * MapConstants.field_1418;
                    var59[2] = var19 * MapConstants.field_1418;
                    let var40 = 0xffffffff;
                    if ((var17 as { field_2094: { method_1347: () => unknown } }).field_2094.method_1347()) {
                        var40 = 0xff0000ff;
                    }
                    if ((var17 as { field_2116: number }).field_2116 === LocShape.field_2039 || (var17 as { field_2116: number }).field_2116 === LocShape.field_2041) {
                        if ((var17 as { angle: number }).angle === 0) {
                            var60[0] = var59[0];
                            var60[2] = var59[2] + MapConstants.field_1418;
                        } else if ((var17 as { angle: number }).angle === 1) {
                            var60[0] = var59[0] + MapConstants.field_1418;
                            var60[2] = var59[2] = var59[2] + MapConstants.field_1418;
                        } else if ((var17 as { angle: number }).angle === 2) {
                            var60[0] = var59[0] = var59[0] + MapConstants.field_1418;
                            var60[2] = var59[2] + MapConstants.field_1418;
                        } else if ((var17 as { angle: number }).angle === 3) {
                            var60[0] = var59[0] + MapConstants.field_1418;
                            var60[2] = var59[2];
                        }

                        var24.field_1107.method_484(var59, var60, 1, var56, var55.viewMatrix, var40, false);
                    }
                    if ((var17 as { field_2116: number }).field_2116 === LocShape.field_2042) {
                        if ((var17 as { angle: number }).angle === 0) {
                            var60[0] = var59[0];
                            var60[2] = var59[2];
                        } else if ((var17 as { angle: number }).angle === 1) {
                            var60[0] = var59[0] = var59[0] + MapConstants.field_1418;
                            var60[2] = var59[2];
                        } else if ((var17 as { angle: number }).angle === 2) {
                            var60[0] = var59[0] = var59[0] + MapConstants.field_1418;
                            var60[2] = var59[2] = var59[2] + MapConstants.field_1418;
                        } else if ((var17 as { angle: number }).angle === 3) {
                            var60[0] = var59[0];
                            var60[2] = var59[2] = var59[2] + MapConstants.field_1418;
                        }

                        var24.field_1107.method_484(var59, var60, 1, var56, var55.viewMatrix, var40, false);
                    }
                    if ((var17 as { field_2116: number }).field_2116 === LocShape.field_2043) {
                        if ((var17 as { angle: number }).angle === 0 || (var17 as { angle: number }).angle === 2) {
                            var60[0] = var59[0] + MapConstants.field_1418;
                            var60[2] = var59[2] + MapConstants.field_1418;
                        } else {
                            var60[0] = var59[0] + MapConstants.field_1418;
                            var60[2] = var59[2];
                            var59[2] += MapConstants.field_1418;
                        }
                        var24.field_1107.method_484(var59, var60, 1, var56, var55.viewMatrix, var40, false);
                    }
                }
            }
        }
        return var2;
    };

    const method_7903 = (
        arg0: { field_2094: { method_1988: () => number }; field_2120: { x: number; field_1636: number } }[],
        arg1:
            | {
                  // 855 obf: bootstrap._igz
                  field_3420: { field_3421: number; field_3422: number; field_3423: number }[];
              }
            | undefined,
        arg2?: number,
        arg3?: number,
        arg4?: { method_3194: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown },
        arg5?: unknown
    ): boolean => {
        for (let var1 = 0; var1 < arg0.length; var1++) {
            const var2 = arg0[var1];
            if (var2.field_2094 === null) {
                return false;
            }
            if (var2.field_2094 === undefined) {
                continue;
            }
            const var3 = var2.field_2094.method_1988();
            if (var3 !== -1) {
                const var4 = var2.field_2120.x;
                const var5 = var2.field_2120.field_1636;
                if (var4 >= var41 && var4 <= var39 && var5 >= var37 && var5 <= var35) {
                    arg1!.field_3420.push({
                        field_3421: var3,
                        field_3422: var4 * MapConstants.field_1418,
                        field_3423: var5 * MapConstants.field_1418
                    });
                }
            }
        }
        return true;
    };

    method_7904 = (
        arg0: World,
        arg1,
        arg2: number,
        arg3: number,
        arg4?: (
            arg0: MiniMap,
            arg1: {
                // 855 obf: bootstrap._gxm
                field_1638: number[];
            }
        ) => void
    ): void => {
        var24.bindOnscreenFramebuffer(var51);
        var24.method_203(0, 0, var28, var29);
        var24.method_185(0, 0, var28, var29);
        var24.gl.clearColor(0, 0, 0, 0);
        var24.gl.clear(var24.gl.COLOR_BUFFER_BIT | var24.gl.DEPTH_BUFFER_BIT);
        var24.field_1107.method_486(var24.field_1107.field_804, var28, var29);
        {
            const var1 = ((arg1.field_1638[0] - var32!.field_1638[0]) / MapConstants.field_1418) * var52.field_3429;
            const var2 = ((var32!.field_1638[2] - arg1.field_1638[2]) / MapConstants.field_1418) * var52.field_3429;
            const var3 = (var28 / 2 - var27 / 2 - var1) * arg3;
            const var4 = (var29 / 2 - var27 / 2 - var2) * arg3;
            const var5_2 = (var28 / 2 + var27 / 2 - var1) * arg3;
            const var6 = (var29 / 2 + var27 / 2 - var2) * arg3;
            {
                var24.field_1107.method_480(
                    var3,
                    var4,
                    var5_2,
                    var6,
                    0xffffffff,
                    0,
                    0,
                    1,
                    1,
                    var31.method_428(),
                    true,
                    -arg2,
                    var28 / 2,
                    var29 / 2
                );
            }
            const var7 = ((var28 / var52.field_3429) * MapConstants.field_1418) / 2;
            const var8 = ((var29 / var52.field_3429) * MapConstants.field_1418) / 2;
            mat4.ortho(-var7, var7, var8, -var8, MapConstants.field_1418, MapConstants.field_1430, var55.projectionMatrix);
            quat4.method_781(var66, -Math.PI / 2, var61);
            var58.setOrientation(var61);
            quat4.method_781(var67, arg2, var61);
            var58.rotate(var61);
            arg1.field_1638[1] += MapConstants.field_1430 / 2;
            var58.setPosition(arg1.field_1638);
            var58.getViewMatrix(var55.viewMatrix);
            var58.method_1512(var55.field_1886);
            const var9 = var28 * (MapConstants.field_1418 * var52.field_3429);
            const var10 = var29 * (MapConstants.field_1418 * var52.field_3429);
            const var11 = arg1.field_1638[0] - var9;
            const var12 = arg1.field_1638[0] + var9;
            const var13 = arg1.field_1638[2] - var10;
            const var14 = arg1.field_1638[2] + var10;
            mat4.method_326(var55.projectionMatrix, var55.viewMatrix, var63);
            for (let var15 = 0; var15 < var49.length; var15++) {
                const var16 = var49[var15];
                if (var16.field_3422 >= var11 && var16.field_3422 < var12) {
                    if (var16.field_3423 >= var13 && var16.field_3423 < var14) {
                        var5(
                            var16.field_3421,
                            var16.field_3422 + MapConstants.field_1418 / 2,
                            var16.field_3423 + MapConstants.field_1418 / 2
                        );
                    }
                }
            }
            {
                if (arg4 !== undefined) {
                    arg4(var52, arg1);
                }
            }
        }
        var24.field_1107.method_485();
        var24.bindOnscreenFramebuffer(null);
    };

    var52.method_3199 = (arg0: unknown, arg1: number, arg2: number) => {
        let var1 = var25.method_1317(Js5ConfigGroup_.field_356.field_330, arg0);
        if (var1 === null) {
            return;
        }
        if ((var1 as typeof var1 & { method_3207: () => unknown }).method_3207()) {
            var1 = (var1 as typeof var1 & { method_3208: () => unknown }).method_3208();
            if (var1 === undefined || var1 === null) {
                return;
            }
        }
        if (!(var1 as typeof var1 & { method_3209: () => unknown }).method_3209()) {
            return;
        }
        if (!(var1 as typeof var1 & { method_3210: () => unknown }).method_3210()) {
            return;
        }
        if ((var1 as typeof var1 & { method_3205: () => unknown }).method_3205() !== undefined) {
            method_7905(
                (
                    var1 as typeof var1 & {
                        method_3205: () => {
                            // 855 obf: bootstrap._qvo
                            field_3424: number[];
                            // 855 obf: bootstrap._tuq
                            field_3425: unknown;
                            // 855 obf: bootstrap._tul
                            field_3426: unknown;
                            // 855 obf: bootstrap._tun
                            field_3427: unknown[];
                            // 855 obf: bootstrap._tup
                            field_3428: number[];
                        };
                    }
                ).method_3205(),
                arg1,
                arg2
            );
            return;
        }
        const var2 = (
            var1 as typeof var1 & {
                method_245: (arg0: {
                    // 855 obf: bootstrap._mjo
                    method_180: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
                    // 855 obf: bootstrap._mhp
                    field_1107: {
                        method_486: (arg0: unknown, arg1: number, arg2: number) => void;
                        field_803: unknown;
                        method_480: (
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
                        method_485: () => void;
                        field_804: unknown;
                        method_483: (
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
                        method_484: (
                            arg0: Float32Array,
                            arg1: Float32Array,
                            arg2: number,
                            arg3: unknown,
                            arg4: unknown,
                            arg5: number,
                            arg6: boolean
                        ) => void;
                        method_478: (
                            arg0: number,
                            arg1: number,
                            arg2: number,
                            arg3: number,
                            arg4: number,
                            arg5: number,
                            arg6: number,
                            arg7: number,
                            arg8: number,
                            arg9: {
                                // 855 obf: bootstrap.width
                                width: number;
                                // 855 obf: bootstrap.height
                                height: number;
                            },
                            arg10: boolean
                        ) => void;
                        method_470: (arg0: number[], arg1: unknown, arg2: unknown, arg3: boolean) => void;
                        method_477: (
                            arg0: number,
                            arg1: number,
                            arg2: number,
                            arg3: number,
                            arg4: number,
                            arg5: unknown,
                            arg6: boolean
                        ) => void;
                    };

                    // 855 obf: bootstrap._mjs
                    bindOnscreenFramebuffer: (
                        arg0: { method_428: () => unknown; method_90: () => void; method_91: () => void } | null
                    ) => void;

                    // 855 obf: bootstrap._mie
                    method_203: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

                    // 855 obf: bootstrap._mil
                    method_185: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                    // 855 obf: bootstrap.gl
                    gl: WebGLRenderingContext;

                    // 855 obf: bootstrap._mjb
                    method_556: () => void;

                    // 855 obf: bootstrap._mjd
                    method_555: () => void;

                    // 855 obf: bootstrap._miv
                    method_430: () => void;

                    // 855 obf: bootstrap._mix
                    method_429: () => void;
                }) => unknown;
            }
        ).method_245(var24);
        if (var2 === undefined || var2 === null) {
            return;
        }
        let var3 = var30;
        if ((var1 as typeof var1 & { method_3211: () => number }).method_3211() > 0) {
            var3 = (var1 as typeof var1 & { method_3211: () => number }).method_3211();
        }
        const var4 = var3 / var50;
        let var5 = 0;
        let var6_2 = 0;
        let var7_2 = 0;
        let var8 = 0;
        const selector = (var1 as typeof var1 & { method_3212: () => number }).method_3212();
        if (selector === MapElementHorizontalAlignment.field_800) {
            var5 = 0;
            var6_2 = (var2 as typeof var2 & { width: number }).width * var4;
        } else if (selector === MapElementHorizontalAlignment.field_801) {
            var5 = Math.floor((var2 as typeof var2 & { width: number }).width / 2) * var4;
            var6_2 = Math.ceil((var2 as typeof var2 & { width: number }).width / 2) * var4;
        } else if (selector === MapElementHorizontalAlignment.field_802) {
            var5 = (var2 as typeof var2 & { width: number }).width * var4;
            var6_2 = 0;
        }
        const selector2 = (var1 as typeof var1 & { method_3213: () => number }).method_3213();
        if (selector2 === MapElementVerticalAlignment.field_3410) {
            var7_2 = 0;
            var8 = (var2 as typeof var2 & { height: number }).height * var4;
        } else if (selector2 === MapElementVerticalAlignment.field_3411) {
            var7_2 = Math.floor((var2 as typeof var2 & { height: number }).height / 2) * var4;
            var8 = Math.ceil((var2 as typeof var2 & { height: number }).height / 2) * var4;
        } else if (selector2 === MapElementVerticalAlignment.field_3412) {
            var7_2 = (var2 as typeof var2 & { height: number }).height * var4;
            var8 = 0;
        }
        (
            var6 as ((arg0: typeof var2, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number) => void) &
                typeof var6
        )(var2, arg1, arg2, var5, var7_2, var6_2, var8);
    };
    var5 = var52.method_3199;
    var52.method_3200 = (arg0, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number): void => {
        method_7906(arg1, arg2, var63);
        var24.field_1107.method_478(var64.x - arg3, var64.y - arg4, var64.x + arg5, var64.y + arg6, 0xffffffff, 0, 0, 1, 1, arg0, false);
    };
    var6 = var52.method_3200;
    var52.method_3201 = (arg0, arg1: number, arg2: number): void => {
        var59[0] = arg1;
        var59[2] = arg2;
        const var1 = arg0.method_491();
        const var2 = var1.method_120(arg0.method_204());
        var24.field_1107.method_483(
            var59,
            var2.field_142,
            var2.field_143,
            var55.projectionMatrix,
            var55.viewMatrix,
            0xffffffff,
            var2.field_144,
            var2.field_146,
            var2.field_145,
            var2.field_147,
            var1.method_114(),
            false
        );
    };

    method_7905 = (arg0, arg1: number, arg2: number): void => {
        var65.length = arg0.field_3424.length;
        for (let var1 = 0; var1 < var65.length; var1 += 2) {
            method_7906(arg0.field_3424[var1] + arg1, arg0.field_3424[var1 + 1] + arg2, var63);
            var65[var1] = var64.x;
            var65[var1 + 1] = var64.y;
        }
        var24.field_1107.method_470(var65, arg0.field_3425, arg0.field_3426, false);
        for (let var2 = 0; var2 < var65.length - 2; var2 += 2) {
            var24.field_1107.method_477(
                var65[var2],
                var65[var2 + 1],
                var65[var2 + 2],
                var65[var2 + 3],
                1,
                arg0.field_3427[arg0.field_3428[var2 / 2]],
                false
            );
        }
        var24.field_1107.method_477(
            var65[var65.length - 2],
            var65[var65.length - 1],
            var65[0],
            var65[1],
            1,
            arg0.field_3427[arg0.field_3428[var65.length / 2 - 1]],
            false
        );
    };

    method_7906 = (arg0: number, arg1: number, arg2: Float32Array): void => {
        var62[0] = arg2[0] * arg0 + arg2[8] * arg1 + arg2[12];
        var62[1] = arg2[1] * arg0 + arg2[9] * arg1 + arg2[13];
        var62[3] = arg2[3] * arg0 + arg2[11] * arg1 + arg2[15];
        var64.x = ((var62[0] / var62[3] + 1) * var28) / 2;
        var64.y = ((var62[1] / var62[3] + 1) * var29) / 2;
    };

    // 855 obf: bootstrap.bhy._ihk
    Object.defineProperty(var52, 'method_3202', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (
            arg0: number,
            arg1: {
                // 855 obf: bootstrap._trk
                method_491: () => {
                    method_120: (arg0: unknown) => { field_144: unknown; field_146: unknown; field_145: unknown; field_147: unknown };
                    method_114: () => unknown;
                };

                // 855 obf: bootstrap._trm
                method_204: () => unknown;
            },
            arg2: number,
            arg3: number,
            arg4: unknown
        ): void => {
            vec3.set(arg4 as unknown[], var59);
            var52.method_3203((var53 as { field_1638: number[] }).field_1638, var59, var54);
            const var1 = ((var28 / var52.field_3429) * MapConstants.field_1418) / 2;
            const var2 = ((var29 / var52.field_3429) * MapConstants.field_1418) / 2;
            const var3 = Math.atan(Math.abs(var59[2]) / Math.abs(var59[0]));
            const var4 = Math.atan(var2 / var1);
            let var5 = 0;
            let var6: number;
            if (var3 < var4) {
                var6 = var54 - arg0;
                var5 = var28 / 2;
            } else {
                var6 = Math.PI / 2 - var54 + arg0;
                var5 = var29 / 2;
            }
            let var7 = (var5 * Math.sin(Math.PI / 2)) / Math.sin(var6);
            var7 = Math.abs(var7);
            const var8 = var28 / 2 - arg2 / 2;
            const var9 = var29 / 2 - arg3 / 2 - var7 + arg3 / 2;
            const var10 = var28 / 2 + arg2 / 2;
            const var11 = var29 / 2 + arg3 / 2 - var7 + arg3 / 2;
            const var12 = arg1.method_491();
            const var13 = var12.method_120(arg1.method_204());
            var24.field_1107.method_480(
                var8,
                var9,
                var10,
                var11,
                0xffffffff,
                var13.field_144,
                var13.field_146,
                var13.field_145,
                var13.field_147,
                var12.method_114(),
                false,
                arg0 - var54,
                var28 / 2,
                var29 / 2
            );
        }
    });

    // 855 obf: bootstrap.bhy._ihn
    var52.method_3203 = (arg0: number[], arg1: Float32Array, arg2: number): void => {
        const var1 = Math.sin(arg2);
        const var2 = Math.cos(arg2);
        arg1[0] -= arg0[0];
        arg1[2] -= arg0[2];
        const var3 = arg1[0] * var2 - arg1[2] * var1;
        const var4 = arg1[0] * var1 + arg1[2] * var2;
        arg1[0] = var3;
        arg1[2] = var4;
    };

    // 855 obf: bootstrap.bhy._ihp
    var52.method_3204 = (arg0: unknown, arg1?: unknown): boolean => {
        vec3.set(arg0 as unknown[], var59);
        var52.method_3203((var53 as { field_1638: number[] }).field_1638, var59, var54);
        const var1 = ((var28 / var52.field_3429) * MapConstants.field_1418) / 2;
        if (var59[0] > var1 || var59[0] < -var1) {
            return false;
        }
        const var2 = ((var29 / var52.field_3429) * MapConstants.field_1418) / 2;
        if (var59[2] > var2 || var59[2] < -var2) {
            return false;
        }
        return true;
    };
    return var52;
};
