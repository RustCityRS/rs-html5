import type { Texture2D } from '../../../../hal/render/textures/Texture2D';
import type { MapSquare } from '../entities/MapSquare';
import type { class_1 } from '../../../../unidentified/class_1';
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

// 822 obf: bootstrap.pj
export interface MiniMap {
    // 822 obf: bootstrap.pj._icf
    field_2910: number;

    // 822 obf: bootstrap.pj._ick
    method_2377: () => unknown;

    // 822 obf: bootstrap.pj._icm
    method_2378: () => void;

    // 822 obf: bootstrap.pj._icn
    method_2379: () => unknown;

    // 822 obf: bootstrap.pj._jk
    method_150: () => void;

    // 822 obf: bootstrap.pj._ics
    method_2380: (arg0: number, arg1: number) => undefined;

    // 822 obf: bootstrap.pj._jf
    mainDraw: (
        arg0: World,
        arg1: CoordFine,
        arg2: number,
        arg3: number,
        arg4: (
            arg0: {
                field_2910: number;
                method_2377: () => unknown;
                method_2378: () => void;
                method_2379: () => unknown;
                method_150: () => void;
                method_2380: (arg0: number, arg1: number) => undefined;
                mainDraw: (
                    arg0: {
                        method_2368: () => unknown[];
                        method_2369: (arg0: number, arg1: number) => MapSquare | undefined;
                        method_1672: () => { method_2370: unknown };
                    },
                    arg1: { level: unknown; field_1460: number[] },
                    arg2: number,
                    arg3: number,
                    arg4: unknown
                ) => unknown;
                method_2381: (arg0: unknown, arg1: number, arg2: number) => undefined;
                method_2382: (
                    arg0: {
                        // 822 obf: bootstrap.width
                        width: number;
                        // 822 obf: bootstrap.height
                        height: number;
                    },
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: number,
                    arg6: number
                ) => void;
                method_2383: (
                    arg0: { method_569: () => { method_403: unknown; method_180: unknown }; method_554: () => unknown },
                    arg1: number,
                    arg2: number
                ) => void;
                method_2384: (
                    arg0: number,
                    arg1: { method_569: () => { method_403: unknown; method_180: unknown }; method_554: () => unknown },
                    arg2: number,
                    arg3: number,
                    arg4: unknown
                ) => void;
                method_2385: (arg0: number[], arg1: Float32Array, arg2: number) => void;
                method_2386: (arg0: unknown, arg1?: unknown) => boolean;
            },
            arg1: {
                // 822 obf: bootstrap._gxd
                field_1460: number[];
            }
        ) => void
    ) => unknown;

    // 822 obf: bootstrap.pj._idc
    method_2381: (arg0: unknown, arg1: number, arg2: number) => undefined;

    // 822 obf: bootstrap.pj._idf
    method_2382: (
        arg0: {
            // 822 obf: bootstrap.width
            width: number;
            // 822 obf: bootstrap.height
            height: number;
        },
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: number
    ) => void;

    // 822 obf: bootstrap.pj._idh
    method_2383: (
        arg0: {
            method_569: () => {
                method_403: (arg0: unknown) => {
                    field_545: unknown;
                    field_546: unknown;
                    field_534: unknown;
                    field_535: unknown;
                    field_536: unknown;
                    field_537: unknown;
                };
                method_180: () => Texture2D;
            };
            method_554: () => unknown;
        },
        arg1: number,
        arg2: number
    ) => void;

    // 822 obf: bootstrap.pj._idj
    method_2384: (arg0: number, arg1: class_1, arg2: number, arg3: number, arg4: unknown) => void;

    // 822 obf: bootstrap.pj._idm
    method_2385: (arg0: number[], arg1: Float32Array, arg2: number) => void;

    // 822 obf: bootstrap.pj._idn
    method_2386: (arg0: unknown, arg1?: unknown) => boolean;
}

// 822 obf: bootstrap.pj.a
// 822 obf: bootstrap.pj
export const MiniMap = (arg0: {
    // 822 obf: bootstrap._bi
    field_236: {
        method_173: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
        field_844: {
            method_1217: (arg0: unknown, arg1: number, arg2: number) => void;
            field_1256: unknown;
            method_1214: (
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
            method_601: () => void;
            field_1257: unknown;
            method_1215: (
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
            method_1216: (
                arg0: Float32Array,
                arg1: Float32Array,
                arg2: number,
                arg3: unknown,
                arg4: unknown,
                arg5: number,
                arg6: boolean
            ) => void;
            method_762: (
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
            method_1207: (arg0: number[], arg1: unknown, arg2: unknown, arg3: boolean) => void;
            method_1212: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown, arg6: boolean) => void;
        };
        bindOnscreenFramebuffer: (arg0: { method_379: () => unknown; method_155: () => void; method_156: () => void } | null) => void;
        method_380: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        method_178: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        gl: WebGLRenderingContext;
        method_328: () => void;
        method_327: () => void;
        method_382: () => void;
        method_381: () => void;
    };
    // 822 obf: bootstrap._ir
    field_1488: typeof ConfigProvider;
    // 822 obf: bootstrap._ico
    field_2894: number;
    // 822 obf: bootstrap._icp
    field_2895: number;
    // 822 obf: bootstrap._icq
    field_2896: number;
}) => {
    let method_7862: (arg0: number) => void;
    let method_7864: (arg0: World, arg1: CoordFine) => void;
    let method_7865: (
        arg0: {
            // 822 obf: bootstrap._usr
            method_2369: (
                arg0: number,
                arg1: number
            ) => {
                method_2371: () => {
                    method_1636: () => number;
                    method_2002: (arg0: unknown, arg1: unknown, arg2: number | undefined) => unknown;
                    method_1355: () => unknown;
                    method_1640: () => boolean;
                };
                method_2372: () => {
                    method_1636: () => number;
                    method_2002: (arg0: unknown, arg1: unknown) => unknown;
                    method_1355: () => unknown;
                };
                method_2373: () => boolean;
                method_2374: () => LocationLoader;
                locationContainers: { field_2554: unknown }[][];
                method_2376: (
                    arg0: number,
                    arg1: number
                ) => { method_1640: () => boolean; method_1636: () => number; method_1355: () => unknown };
            };

            // 822 obf: bootstrap._usv
            method_1672: () => { method_2370: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown };
        },
        arg1: CoordFine | undefined,
        arg2: CoordFine
    ) => true | undefined;
    let method_7869: (
        arg0: World,
        arg1: {
            // 822 obf: bootstrap._gxd
            field_1460: number[];
        },
        arg2: number,
        arg3: number,
        arg4?: (
            arg0: MiniMap,
            arg1: {
                // 822 obf: bootstrap._gxd
                field_1460: number[];
            }
        ) => void
    ) => void;
    let var5: (arg0: unknown, arg1: number, arg2: number) => undefined;
    let var6: (
        arg0: {
            // 822 obf: bootstrap.width
            width: number;
            // 822 obf: bootstrap.height
            height: number;
        },
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: number
    ) => void;
    let method_7870: (
        arg0: {
            // 822 obf: bootstrap._qmp
            field_2905: number[];
            // 822 obf: bootstrap._tji
            field_2906: unknown;
            // 822 obf: bootstrap._tjf
            field_2907: unknown;
            // 822 obf: bootstrap._tjg
            field_2908: unknown[];
            // 822 obf: bootstrap._tjh
            field_2909: number[];
        },
        arg1: number,
        arg2: number
    ) => void;
    let method_7871: (arg0: number, arg1: number, arg2: Float32Array) => void;

    const var9 = 1;
    const var10 = 512;
    const var11 = false;
    const var12 = true;
    const var13 = true;
    const var14 = true;
    const var15 = {
        field_523: 0,
        field_524: 0,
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
        // 822 obf: bootstrap._mei
        method_173: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
        // 822 obf: bootstrap._mcp
        field_844: {
            method_1217: (arg0: unknown, arg1: number, arg2: number) => void;
            field_1256: unknown;
            method_1214: (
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
            method_601: () => void;
            field_1257: unknown;
            method_1215: (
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
            method_1216: (
                arg0: Float32Array,
                arg1: Float32Array,
                arg2: number,
                arg3: unknown,
                arg4: unknown,
                arg5: number,
                arg6: boolean
            ) => void;
            method_762: (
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
                    // 822 obf: bootstrap.width
                    width: number;
                    // 822 obf: bootstrap.height
                    height: number;
                },
                arg10: boolean
            ) => void;
            method_1207: (arg0: number[], arg1: unknown, arg2: unknown, arg3: boolean) => void;
            method_1212: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown, arg6: boolean) => void;
        };

        // 822 obf: bootstrap._meo
        bindOnscreenFramebuffer: (arg0: { method_379: () => unknown; method_155: () => void; method_156: () => void } | null) => void;

        // 822 obf: bootstrap._mdc
        method_380: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

        // 822 obf: bootstrap._mdk
        method_178: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        // 822 obf: bootstrap.gl
        gl: WebGLRenderingContext;

        // 822 obf: bootstrap._mdy
        method_328: () => void;

        // 822 obf: bootstrap._mdz
        method_327: () => void;

        // 822 obf: bootstrap._mdt
        method_382: () => void;

        // 822 obf: bootstrap._mdv
        method_381: () => void;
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
    const var48 = new Array<{ field_2902: unknown; field_2903: number; field_2904: number }>();
    const var49 = new Array<{ field_2903: number; field_2904: number; field_2902: unknown }>();
    const var50 = 100;
    let var51: Framebuffer;
    const var52 = {
        field_2910: 4,

        // 822 obf: bootstrap.pj._ick
        method_2377() {
            return var31.method_379();
        },

        // 822 obf: bootstrap.pj._icm
        method_2378(): void {
            method_7862(var26);
        },

        // 822 obf: bootstrap.pj._icn
        method_2379() {
            return var51.method_379();
        }
    } as MiniMap;
    const var53 = new (CoordFine as typeof CoordFine & (new () => unknown))();
    let var54 = 0;
    const var55 = new ViewTransforms(mat4.method_225(), mat4.method_225(), vec3.create(), vec3.create());
    const var56 = mat4.method_225();
    const var57 = mat4.method_225();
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
    const method_7861 = (arg0: number, arg1: number): number => {
        let var1 = Math.ceil(Math.max(arg0, arg1) / (MapConstants.field_1144 * var52.field_2910));
        var1 = Math.ceil(Math.sqrt(var1 * var1 + var1 * var1));
        return var1 + 1;
    };
    const var69 = new Array<
        { field_2898: number; field_2901: { field_2902: number; field_2903: number; field_2904: number }[] } | undefined
    >();
    const var70 = new Array<
        { squareX: number; squareZ: number; field_2901: { field_2902: number; field_2903: number; field_2904: number }[] } | undefined
    >();
    if (arg0.field_236 !== undefined && arg0.field_1488 !== undefined && arg0.field_2894 !== undefined && arg0.field_2895 !== undefined) {
        var24 = arg0.field_236;
        var25 = arg0.field_1488;
        var28 = arg0.field_2894;
        var29 = arg0.field_2895;
        var30 = arg0.field_2896;
        var26 = method_7861(var28, var29);
        var27 = var26 * MapConstants.field_1144 * var52.field_2910;
        var44 = var27;
        var31 = var24.method_173(var27, var27, true, false, false);
        var31.method_155();
        var51 = var24.method_173(var28, var29, true, true, false);
        var51.method_155();
    } else {
        throw new Error('1015 ');
    }

    // 822 obf: bootstrap.pj._jk
    var52.method_150 = (): void => {
        var31.method_156();
        var51.method_156();
        if (var43 !== undefined) {
            var43.method_156();
        }
    };

    // 822 obf: bootstrap.pj._ics
    Object.defineProperty(var52, 'method_2380', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (arg0: number, arg1: number) => {
            if (arg0 === var28 && arg1 === var29) {
                return;
            }
            var55.method_810();
            var28 = arg0;
            var29 = arg1;
            var51.method_156();
            var51 = var24.method_173(var28, var29, true, true, false);
            var51.method_155();
            const var1_2 = method_7861(var28, var29);
            if (var1_2 !== var26) {
                method_7862(var1_2);
            }
        }
    });

    // 822 obf: bootstrap.pj._jf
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
                    // 822 obf: bootstrap._gxd
                    field_1460: number[];
                }
            ) => void
        ) => {
            if (!(var53 as { method_1124: (arg0: CoordFine) => unknown }).method_1124(arg1)) {
                var55.method_810();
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
                const var1_2 = Math.abs(arg1.field_1460[0] - var32.field_1460[0]);
                const var2_2 = Math.abs(arg1.field_1460[2] - var32.field_1460[2]);
                if (arg1.level !== var32.level || var1_2 > MapConstants.field_1145 || var2_2 > MapConstants.field_1145 || var32.level !== arg1.level) {
                    method_7862(var26);
                }
            }
            if (var33 !== undefined) {
                const var3_2 = Math.abs(arg1.field_1460[0] - var33.field_1460[0]) / MapConstants.field_1133;
                const var4_2 = Math.abs(arg1.field_1460[2] - var33.field_1460[2]) / MapConstants.field_1133;
                if (var3_2 > MapSquareConstants.field_2095 || var4_2 > MapSquareConstants.field_2095) {
                    var46 = true;
                }
            }
            if (var45) {
                method_7864(arg0, arg1);
            }
            if (var32 !== undefined) {
                if (var46) {
                    (
                        method_7865 as ((arg0_2: typeof arg0, arg1_2: typeof var32, arg2: typeof arg1) => boolean | undefined) &
                            typeof method_7865
                    )(arg0, var32, arg1);
                }
                (
                    method_7869 as ((arg0_2: typeof arg0, arg1_2: typeof arg1, arg2: number, arg3: number, arg4_2: typeof arg4) => void) &
                        typeof method_7869
                )(arg0, arg1, arg2, arg3, arg4);
            }
            var24.field_844.method_1217(var24.field_844.field_1256, -1, -1);
            return var51.method_379();
        }
    });
    method_7862 = (arg0: number): void => {
        var26 = arg0;
        if (!var45) {
            var44 = var27;
            if (var43 !== undefined) {
                var43.method_156();
            }
            var43 = var31;
        }
        var27 = var26 * MapConstants.field_1144 * var52.field_2910;
        var31 = var24.method_173(var27, var27, true, false, false);
        var31.method_155();
        var45 = true;
    };

    const method_7863 = (arg0: unknown, arg1: CoordFine | undefined): void => {
        mat4.ortho(-var34 / 2, var34 / 2, -var34 / 2, var34 / 2, MapConstants.field_1133, MapConstants.field_1145, var55.projectionMatrix);
        mat4.ortho(-var34 / 2, var34 / 2, var34 / 2, -var34 / 2, MapConstants.field_1133, MapConstants.field_1145, var56);
        quat4.method_546(var66, -Math.PI / 2, var61);
        var58.setOrientation(var61);
        var58.setPosition(arg1!.field_1460);
        var58.getViewMatrix(var55.viewMatrix);
        var58.method_697(var55.field_962);
        var24.bindOnscreenFramebuffer(var31);
        var24.method_380(0, 0, var27, var27);
        var24.method_178(0, 0, var27, var27);
    };

    method_7864 = (arg0: World, arg1: CoordFine) => {
        let var1: number;
        let var2: number;

        const var3 = arg0.method_2368();
        if (var3 === null) {
            return;
        }
        for (let var4 = 0; var4 < var3.length; var4++) {
            const var5: MapElementType = var25.method_1505(Js5ConfigGroup_.field_640.field_614, var3[var4].field_2897) as MapElementType;
            if (var5 === null) {
                return;
            }
        }
        arg1.field_1460[1] += MapConstants.field_1145 / 2;
        arg1 = CoordFine(arg1);
        const var6 = var26;
        const var7 = var36;
        const var8 = var40;
        var34 = var26 * MapConstants.field_1145;
        var35 = (arg1.field_1460[2] + var34 / 2) / MapConstants.field_1133;
        var36 = Math.floor(var35 / MapConstants.field_1144);
        var37 = (arg1.field_1460[2] - var34 / 2) / MapConstants.field_1133;
        var38 = Math.floor(var37 / MapConstants.field_1144);
        var39 = (arg1.field_1460[0] + var34 / 2) / MapConstants.field_1133;
        var40 = Math.floor(var39 / MapConstants.field_1144);
        var41 = (arg1.field_1460[0] - var34 / 2) / MapConstants.field_1133;
        var42 = Math.floor(var41 / MapConstants.field_1144);
        arg1.field_1460[0] = (var42 + var26 / 2) * MapConstants.field_1145;
        arg1.field_1460[2] = (var38 + var26 / 2) * MapConstants.field_1145;
        method_7863(arg0, arg1);
        var24.gl.clearColor(var15.field_523, var15.field_524, var15.b, var15.a);
        var24.gl.clear(var24.gl.COLOR_BUFFER_BIT | var24.gl.DEPTH_BUFFER_BIT);
        if (var43 !== undefined) {
            const var9 = ((arg1.field_1460[0] - var32!.field_1460[0]) / MapConstants.field_1133) * var52.field_2910;
            const var10 = ((var32!.field_1460[2] - arg1.field_1460[2]) / MapConstants.field_1133) * var52.field_2910;
            const var11 = var27 / 2 - var44 / 2 - var9;
            const var12 = var27 / 2 - var44 / 2 - var10;
            const var13 = var27 / 2 + var44 / 2 - var9;
            const var14 = var27 / 2 + var44 / 2 - var10;
            var24.field_844.method_1214(
                var11,
                var12,
                var13,
                var14,
                0xffffffff,
                0,
                0,
                1,
                1,
                var43.method_379(),
                true,
                0,
                var27 / 2,
                var27 / 2
            );
            var24.field_844.method_601();
            var24.gl.clear(var24.gl.DEPTH_BUFFER_BIT);
        }
        if (var6 !== var26 || var7 !== var36 || var8 !== var40) {
            var1 = arg1.field_1460[0] / MapConstants.field_1145;
            var2 = arg1.field_1460[2] / MapConstants.field_1145;
            (var70.push.apply as ((arg0: typeof var70, arg1: typeof var69) => number) & typeof var70.push.apply)(var70, var69);
            var69.length = 0;
            for (let var15_2 = var42; var15_2 < var40; var15_2++) {
                for (let var16 = var38; var16 < var36; var16++) {
                    let var17:
                        | {
                              // 822 obf: bootstrap.level
                              level: unknown;
                              // 822 obf: bootstrap._cuk
                              squareX: number;
                              // 822 obf: bootstrap._cul
                              squareZ: number;
                              // 822 obf: bootstrap._ict
                              field_2898: number;
                              // 822 obf: bootstrap._icu
                              field_2899: number;
                              // 822 obf: bootstrap._icw
                              field_2901: { field_2902: number; field_2903: number; field_2904: number }[];
                          }
                        | undefined = undefined;
                    for (let var18 = 0; var18 != var70.length; ++var18) {
                        if (var70[var18]!.squareX === var15_2 && var70[var18]!.squareZ === var16) {
                            var17 = var70[var18] as
                                | {
                                      // 822 obf: bootstrap.level
                                      level: unknown;
                                      // 822 obf: bootstrap._cuk
                                      squareX: number;
                                      // 822 obf: bootstrap._cul
                                      squareZ: number;
                                      // 822 obf: bootstrap._ict
                                      field_2898: number;
                                      // 822 obf: bootstrap._icu
                                      field_2899: number;
                                      // 822 obf: bootstrap._icw
                                      field_2901: { field_2902: number; field_2903: number; field_2904: number }[];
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
                            field_2898: LODLevel.field_1573,
                            field_2899: LODLevel.field_1573,
                            field_2901: new Array<{ field_2902: number; field_2903: number; field_2904: number }>()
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
                            // 822 obf: bootstrap._cuk
                            squareX: number;
                            // 822 obf: bootstrap._cul
                            squareZ: number;
                            // 822 obf: bootstrap._ict
                            field_2898: number;
                            // 822 obf: bootstrap._icu
                            field_2899: number;
                        },
                        arg1: {
                            // 822 obf: bootstrap._cuk
                            squareX: number;
                            // 822 obf: bootstrap._cul
                            squareZ: number;
                            // 822 obf: bootstrap._ict
                            field_2898: number;
                            // 822 obf: bootstrap._icu
                            field_2899: number;
                        }
                    ) => number
                ) => ({ field_2898: number; field_2901: { field_2902: number; field_2903: number; field_2904: number }[] } | undefined)[]) &
                    typeof var69.sort
            )((arg0, arg1): number => {
                const var1_2 = Math.abs(arg0.squareX - var1) + Math.abs(arg0.squareZ - var2);
                const var2_2 = Math.abs(arg1.squareX - var1) + Math.abs(arg1.squareZ - var2);
                const var3 = (LODLevel.field_1573 - arg0.field_2898) * LODLevel.field_1573 + (LODLevel.field_1573 - arg0.field_2899);
                const var4 = (LODLevel.field_1573 - arg1.field_2898) * LODLevel.field_1573 + (LODLevel.field_1573 - arg1.field_2899);
                return (var3 - var4) * var26 + (var1_2 - var2_2);
            });
        }
        if (var22) {
            for (let var19 = 0; var19 != var69.length; ++var19) {
                var69[var19]!.field_2898 = LODLevel.field_1573;
            }
            var22 = false;
        }
        var48.length = 0;
        for (let var20 = 0; var20 < var3.length; var20++) {
            const var21 = var3[var20].field_1650;
            if (var21.level !== arg1.level) {
                continue;
            }
            let var22_2 = false;
            if (var21.x >= var41 && var21.x <= var39 && var21.field_1519 >= var37 && var21.field_1519 <= var35 && arg0.method_2369(Math.floor(var21.x / MapConstants.field_1144), Math.floor(var21.field_1519 / MapConstants.field_1144)) !== undefined) {
                var22_2 = true;
            } else {
                const var23: MapElementType = var25.method_1505(
                    Js5ConfigGroup_.field_640.field_614,
                    var3[var20].field_2897
                ) as MapElementType;
                const var24_2 = var23.method_2387();
                if (var24_2 !== undefined) {
                    if (var21.x + var24_2.field_2911 < var41 || var21.x + var24_2.field_2912 > var39 || var21.field_1519 + var24_2.field_2913 < var37 || var21.field_1519 + var24_2.field_2912 > var35) {
                        continue;
                    }
                    var22_2 = true;
                }
            }
            if (var22_2) {
                var48.push({
                    field_2902: var3[var20].field_2897,
                    field_2903: var21.x * MapConstants.field_1133,
                    field_2904: var21.field_1519 * MapConstants.field_1133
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

    method_7865 = (arg0, arg1: CoordFine | undefined, arg2) => {
        if (ShaderManager.isPreloadingShaders() || ShaderManager.isShaderDeferred()) {
            return true;
        }
        method_7863(arg0, var32);
        const var1 = EffectManager.getEffectState();
        (
            EffectManager.method_542 as ((arg0: null) => void) & typeof EffectManager.method_542 as ((arg0: unknown) => void) &
                (((arg0: null) => void) & typeof EffectManager.method_542)
        )(EffectManager.method_541());
        const var2 = var1!.method_535();
        var1!.method_537();
        var24.field_844.method_1217(var24.field_844.field_1257, var27, var27);
        var46 = var69.length > var9;
        var49.length = 0;
        var49.push.apply(var49, var48);
        for (let var3 = 0; var3 < Math.min(var69.length, var9); ++var3) {
            const var4 = var69.shift();
            if (
                !method_7867(
                    arg0,
                    var4 as
                        | {
                              // 822 obf: bootstrap._cuk
                              squareX: number;
                              // 822 obf: bootstrap._cul
                              squareZ: number;
                              // 822 obf: bootstrap._ict
                              field_2898: number;
                              // 822 obf: bootstrap._icu
                              field_2899: number;
                              // 822 obf: bootstrap._idb
                              field_2900: Int8Array;
                              // 822 obf: bootstrap._icw
                              field_2901: { field_2902: number; field_2903: number; field_2904: number }[];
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
            if (var69[var5]!.field_2901 !== undefined) {
                var49.push.apply(var49, var69[var5]!.field_2901);
            }
        }
        for (let var6 = 0; var6 < var70.length; ++var6) {
            if (var70[var6]!.field_2901 !== undefined) {
                var49.push.apply(var49, var70[var6]!.field_2901);
            }
        }
        var24.field_844.method_601();
        var24.bindOnscreenFramebuffer(null);
        if (var2) {
            var1!.method_536();
        }
        EffectManager.method_542(var1!);
        if (!var46) {
            if (var33 === undefined) {
                var33 = CoordFine(arg2);
            } else {
                var33.set(arg2);
            }
        }
    };

    const method_7866 = (arg0: number, arg1: number): void => {
        (var69.push.apply as ((arg0: typeof var69, arg1: typeof var70) => number) & typeof var69.push.apply)(var69, var70);
        var70.length = 0;
        for (let var1 = 0; var1 < var69.length; ++var1) {
            const var2 = var69[var1];
            if (Math.abs((var2 as typeof var2 & { squareX: number }).squareX - arg0) + Math.abs((var2 as typeof var2 & { squareZ: number }).squareZ - arg1) <= 1) {
                (var2 as typeof var2 & { field_2899: number }).field_2899 = LODLevel.field_1573;
                if ((var2 as typeof var2 & { field_2900: unknown }).field_2900 !== undefined) {
                    for (let var3 = 0; var3 != (var2 as typeof var2 & { field_2900: { length: number } }).field_2900.length; ++var3) {
                        (var2 as typeof var2 & { field_2900: number[] }).field_2900[var3] = LODLevel.field_1573;
                    }
                }
            }
        }
    };

    const method_7867 = (
        arg0: {
            // 822 obf: bootstrap._usr
            method_2369: (
                arg0: number,
                arg1: number
            ) => {
                method_2371: () => {
                    method_1636: () => number;
                    method_2002: (arg0: unknown, arg1: unknown, arg2: number | undefined) => unknown;
                    method_1355: () => unknown;
                    method_1640: () => boolean;
                };
                method_2372: () => {
                    method_1636: () => number;
                    method_2002: (arg0: unknown, arg1: unknown) => unknown;
                    method_1355: () => unknown;
                };
                method_2373: () => boolean;
                method_2374: () => { method_2250: () => boolean; method_2375: () => unknown };
                locationContainers: { field_2554: unknown }[][];
                method_2376: (
                    arg0: number,
                    arg1: number
                ) => { method_1640: () => boolean; method_1636: () => number; method_1355: () => unknown };
            };

            // 822 obf: bootstrap._usv
            method_1672: () => { method_2370: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown };
        },
        arg1:
            | {
                  // 822 obf: bootstrap._cuk
                  squareX: number;
                  // 822 obf: bootstrap._cul
                  squareZ: number;
                  // 822 obf: bootstrap._ict
                  field_2898: number;
                  // 822 obf: bootstrap._icu
                  field_2899: number;
                  // 822 obf: bootstrap._idb
                  field_2900: Int8Array;
                  // 822 obf: bootstrap._icw
                  field_2901: { field_2902: number; field_2903: number; field_2904: number }[];
              }
            | undefined,
        arg2: CoordFine | undefined
    ): boolean => {
        let var1: {
            method_1636: () => number;
            method_2002: (arg0: unknown, arg1: unknown, arg2: number | undefined) => unknown;
            method_1355: () => unknown;
            method_1640: () => boolean;
        };

        let var2 = true;
        const var3 = arg1!.squareX;
        const var4 = arg1!.squareZ;
        const var5 = arg0.method_2369(var3, var4);
        if (var5 === undefined) {
            return false;
        }
        {
            var1 = var5.method_2371();
            if (var1 !== null) {
                const var6 = arg1!.field_2898 > var1.method_1636();
                if (var6) {
                    var24.method_328();
                    var1.method_2002(var55, (var1.method_1355() as { method_1869: () => unknown }).method_1869(), undefined);
                    var24.method_327();
                    arg1!.field_2898 = var1.method_1636();
                    method_7866(var3, var4);
                }
                if (!var1.method_1640()) {
                    var2 = false;
                }
            } else {
                return false;
            }
        }
        {
            if (arg1!.field_2898 < LODLevel.field_1573) {
                const var7 = var5.method_2372();
                if (var7 !== null) {
                    if (arg1!.field_2899 > var7.method_1636()) {
                        var24.method_382();
                        var7.method_2002(var55, (var7.method_1355() as { method_1869: () => unknown }).method_1869());
                        var24.method_381();
                        arg1!.field_2899 = var7.method_1636();
                        if (arg1!.field_2900 !== undefined) {
                            for (let var8 = 0; var8 != arg1!.field_2900.length; ++var8) {
                                arg1!.field_2900[var8] = LODLevel.field_1573;
                            }
                        }
                    }
                    if (arg1!.field_2899 === LODLevel.field_1573 || !var1.method_1640()) {
                        var2 = false;
                    }
                } else if (var5.method_2373()) {
                    var2 = false;
                }
            }
        }
        {
            if (arg1!.field_2898 < LODLevel.field_1573 && arg1!.field_2898 <= LODConstants.method_2358()) {
                const var9 = arg0.method_1672();
                const var10_2 = var5.method_2374();
                arg1!.field_2901.length = 0;
                if (var5.locationContainers !== null) {
                    for (let var11 = 0; var11 < var5.locationContainers.length; var11++) {
                        for (let var12 = 0; var12 < var5.locationContainers[var11].length; var12++) {
                            if (var5.locationContainers[var11][var12] === null) {
                                return false;
                            }
                            if ((var5.locationContainers[var11][var12].field_2554 as { length: number }).length > 0) {
                                if (!method_7868(var5.locationContainers[var11][var12].field_2554 as { field_1870: { method_2388: () => number }; field_1869: { x: number; field_1519: number }; }[], arg1, var3, var4, var9)) {
                                    return false;
                                }
                            }
                        }
                    }
                }
                if (var10_2 === null) {
                    return false;
                }
                if (!var10_2.method_2250()) {
                    return false;
                }
                const var13 = var10_2.method_2375();
                if (var13 === null) {
                    return false;
                }
                if (arg1!.field_2900 === undefined) {
                    arg1!.field_2900 = new Int8Array(MapConstants.field_1144 * MapConstants.field_1144);
                    for (let var14 = 0; var14 != arg1!.field_2900.length; ++var14) {
                        arg1!.field_2900[var14] = LODLevel.field_1573;
                    }
                }
                let var15 = 0;
                for (let var16 = 0; var16 < (var13 as typeof var13 & { length: number }).length; var16++) {
                    const var17 = (var13 as typeof var13 & unknown[])[var16];
                    const var18 = (var17 as { x: number }).x + var3 * MapConstants.field_1144;
                    const var19 = (var17 as { field_1519: number }).field_1519 + var4 * MapConstants.field_1144;
                    const var20 = (var17 as { field_1870: { method_2388: () => number } }).field_1870.method_2388();
                    if (var20 !== -1) {
                        const var21 = (var17 as { x: number }).x + var3 * MapConstants.field_1144;
                        const var22 = (var17 as { field_1519: number }).field_1519 + var4 * MapConstants.field_1144;
                        if (var21 >= var41 && var21 <= var39 && var22 >= var37 && var22 <= var35 && (var17 as { level: number }).level === arg2!.level) {
                            arg1!.field_2901.push({
                                field_2902: var20,
                                field_2903: var21 * MapConstants.field_1133,
                                field_2904: var22 * MapConstants.field_1133
                            });
                        }
                    }
                    if (var23) {
                        if (var15 < var10) {
                            const var23_2 = var18 % MapConstants.field_1144;
                            const var24_2 = var19 % MapConstants.field_1144;
                            const var25_2 = var5.method_2376(var23_2, var24_2);
                            if (var25_2 !== undefined && var25_2 !== null) {
                                const var26 = var23_2 + var24_2 * MapConstants.field_1144;
                                if (var25_2.method_1640()) {
                                    if (arg1!.field_2900[var26] > var25_2.method_1636()) {
                                        var24.method_382();
                                        const var27 = var25_2.method_1355();
                                        const var28 = (var27 as { method_1236: () => unknown }).method_1236();
                                        if (var28 !== undefined) {
                                            let var29 = (var27 as { method_1869: () => unknown }).method_1869();
                                            var15 += (var28 as typeof var28 & { length: number }).length;
                                            arg1!.field_2900[var26] = var25_2.method_1636();
                                            for (let var30 = 0; var30 < (var28 as typeof var28 & { length: number }).length; var30++) {
                                                var29 = (var27 as { method_1869: () => unknown }).method_1869();
                                                const var31 = (var28 as typeof var28 & { method_1873: () => unknown }[])[
                                                    var30
                                                ].method_1873();
                                                if (var31 !== undefined) {
                                                    if ((var31 as typeof var31 & { field_2053: unknown }).field_2053 !== undefined) {
                                                        const var32 = mat4.create();
                                                        (
                                                            mat4.set as ((
                                                                arg0: typeof var29,
                                                                arg1: typeof var32
                                                            ) => number[] | Float32Array<ArrayBufferLike>) &
                                                                typeof mat4.set
                                                        )(var29, var32);
                                                        if ((var31 as typeof var31 & { method_1960: () => unknown }).method_1960() === null) {
                                                            return false;
                                                        }
                                                        const var33 =
                                                            (
                                                                var31 as typeof var31 & {
                                                                    method_1960: () => { method_1970: (arg0: unknown) => number };
                                                                }
                                                            )
                                                                .method_1960()
                                                                .method_1970((var31 as typeof var31 & { angle: unknown }).angle) *
                                                            MapConstants.field_1133;
                                                        const var34 =
                                                            (
                                                                var31 as typeof var31 & {
                                                                    method_1960: () => { method_1971: (arg0: unknown) => number };
                                                                }
                                                            )
                                                                .method_1960()
                                                                .method_1971((var31 as typeof var31 & { angle: unknown }).angle) *
                                                            MapConstants.field_1133;
                                                        var32[12] +=
                                                            (var31 as typeof var31 & { field_2053: number }).field_2053 *
                                                                MapConstants.field_1133 +
                                                            var33 / 2;
                                                        var32[14] +=
                                                            (var31 as typeof var31 & { field_2052: number }).field_2052 *
                                                                MapConstants.field_1133 +
                                                            var34 / 2;
                                                        (
                                                            var31 as typeof var31 & {
                                                                method_2003: (
                                                                    arg0: number,
                                                                    arg1: Float32Array<ArrayBuffer>,
                                                                    arg2: Float32Array<ArrayBufferLike>,
                                                                    arg3: Float32Array<ArrayBufferLike>,
                                                                    arg4: number,
                                                                    arg5: unknown
                                                                ) => void;
                                                            }
                                                        ).method_2003(
                                                            0,
                                                            var32,
                                                            var55.viewMatrix,
                                                            var55.projectionMatrix,
                                                            0,
                                                            (var53 as { level: unknown }).level
                                                        );
                                                        (
                                                            var31 as typeof var31 & {
                                                                method_2002: (
                                                                    arg0: ViewTransforms,
                                                                    arg1: Float32Array<ArrayBuffer>,
                                                                    arg2: number,
                                                                    arg3: number
                                                                ) => void;
                                                            }
                                                        ).method_2002(var55, var32, 0, 0);
                                                    } else {
                                                        (
                                                            var31 as typeof var31 & {
                                                                method_2003: (
                                                                    arg0: number,
                                                                    arg1: unknown,
                                                                    arg2: Float32Array<ArrayBufferLike>,
                                                                    arg3: Float32Array<ArrayBufferLike>,
                                                                    arg4: number,
                                                                    arg5: unknown
                                                                ) => void;
                                                            }
                                                        ).method_2003(
                                                            0,
                                                            var29,
                                                            var55.viewMatrix,
                                                            var55.projectionMatrix,
                                                            0,
                                                            (var53 as { level: unknown }).level
                                                        );
                                                        (
                                                            var31 as typeof var31 & {
                                                                method_2002: (
                                                                    arg0: ViewTransforms,
                                                                    arg1: unknown,
                                                                    arg2: number,
                                                                    arg3: number
                                                                ) => void;
                                                            }
                                                        ).method_2002(var55, var29, 0, 0);
                                                    }
                                                }
                                            }
                                            if (var15 >= var10) {
                                                var2 = false;
                                            }
                                        }
                                        var24.method_381();
                                    }
                                } else {
                                    var2 = false;
                                    var24.method_381();
                                }
                            } else {
                                var2 = false;
                            }
                        } else {
                            var2 = false;
                        }
                    } else {
                        if ((var17 as { level: number }).level !== arg2!.level || !var9.method_2370(arg2!.level, (var17 as { level: unknown }).level, var18, var19)) {
                            continue;
                        }
                        const var35_2 = (var17 as { field_1870: { method_2389: () => number } }).field_1870.method_2389();
                        if (var35_2 !== -1) {
                            const var36 = var25.method_1505(Js5ConfigGroup_.field_638.field_614, var35_2);
                            if (var36 === null) {
                                var2 = false;
                            }
                            let var37_2 = 0;
                            if ((var17 as { field_1870: { method_2390: () => unknown } }).field_1870.method_2390()) {
                                var37_2 =
                                    ((var17 as { angle: number }).angle +
                                        (var17 as { field_1870: { method_2391: () => number } }).field_1870.method_2391()) &
                                    3;
                            }
                            const var38 = (
                                var36 as {
                                    method_2392: (
                                        arg0: {
                                            // 822 obf: bootstrap._mei
                                            method_173: (
                                                arg0: number,
                                                arg1: number,
                                                arg2: boolean,
                                                arg3: boolean,
                                                arg4: boolean
                                            ) => Framebuffer;
                                            // 822 obf: bootstrap._mcp
                                            field_844: {
                                                method_1217: (arg0: unknown, arg1: number, arg2: number) => void;
                                                field_1256: unknown;
                                                method_1214: (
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
                                                method_601: () => void;
                                                field_1257: unknown;
                                                method_1215: (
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
                                                method_1216: (
                                                    arg0: Float32Array,
                                                    arg1: Float32Array,
                                                    arg2: number,
                                                    arg3: unknown,
                                                    arg4: unknown,
                                                    arg5: number,
                                                    arg6: boolean
                                                ) => void;
                                                method_762: (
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
                                                        // 822 obf: bootstrap.width
                                                        width: number;
                                                        // 822 obf: bootstrap.height
                                                        height: number;
                                                    },
                                                    arg10: boolean
                                                ) => void;
                                                method_1207: (arg0: number[], arg1: unknown, arg2: unknown, arg3: boolean) => void;
                                                method_1212: (
                                                    arg0: number,
                                                    arg1: number,
                                                    arg2: number,
                                                    arg3: number,
                                                    arg4: number,
                                                    arg5: unknown,
                                                    arg6: boolean
                                                ) => void;
                                            };

                                            // 822 obf: bootstrap._meo
                                            bindOnscreenFramebuffer: (
                                                arg0: { method_379: () => unknown; method_155: () => void; method_156: () => void } | null
                                            ) => void;

                                            // 822 obf: bootstrap._mdc
                                            method_380: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

                                            // 822 obf: bootstrap._mdk
                                            method_178: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                                            // 822 obf: bootstrap.gl
                                            gl: WebGLRenderingContext;

                                            // 822 obf: bootstrap._mdy
                                            method_328: () => void;

                                            // 822 obf: bootstrap._mdz
                                            method_327: () => void;

                                            // 822 obf: bootstrap._mdt
                                            method_382: () => void;

                                            // 822 obf: bootstrap._mdv
                                            method_381: () => void;
                                        },
                                        arg1: number,
                                        arg2: unknown
                                    ) => unknown;
                                }
                            ).method_2392(
                                var24,
                                var37_2,
                                (var17 as { field_1870: { method_2393: () => unknown } }).field_1870.method_2393()
                            );
                            if (var38 === null) {
                                var2 = false;
                            } else if (var38 !== undefined) {
                                let var39_2 = (var36 as { method_2394: () => number }).method_2394();
                                if (var39_2 === undefined || var39_2 === 0) {
                                    var39_2 = 0xffffffff;
                                } else {
                                    var39_2 = (var39_2 << 8) | 255;
                                }

                                var24.field_844.method_1215(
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
                    if ((var17 as { level: number }).level !== arg2!.level || !var9.method_2370(arg2!.level, (var17 as { level: unknown }).level, var18, var19)) {
                        continue;
                    }
                    if ((var17 as { field_1870: { method_2389: () => number } }).field_1870.method_2389() !== -1) {
                        continue;
                    }
                    var59[0] = var18 * MapConstants.field_1133;
                    var59[2] = var19 * MapConstants.field_1133;
                    let var40 = 0xffffffff;
                    if ((var17 as { field_1870: { method_2006: () => unknown } }).field_1870.method_2006()) {
                        var40 = 0xff0000ff;
                    }
                    if ((var17 as { field_1871: number }).field_1871 === LocShape.field_1878 || (var17 as { field_1871: number }).field_1871 === LocShape.field_1880) {
                        if ((var17 as { angle: number }).angle === 0) {
                            var60[0] = var59[0];
                            var60[2] = var59[2] + MapConstants.field_1133;
                        } else if ((var17 as { angle: number }).angle === 1) {
                            var60[0] = var59[0] + MapConstants.field_1133;
                            var60[2] = var59[2] = var59[2] + MapConstants.field_1133;
                        } else if ((var17 as { angle: number }).angle === 2) {
                            var60[0] = var59[0] = var59[0] + MapConstants.field_1133;
                            var60[2] = var59[2] + MapConstants.field_1133;
                        } else if ((var17 as { angle: number }).angle === 3) {
                            var60[0] = var59[0] + MapConstants.field_1133;
                            var60[2] = var59[2];
                        }

                        var24.field_844.method_1216(var59, var60, 1, var56, var55.viewMatrix, var40, false);
                    }
                    if ((var17 as { field_1871: number }).field_1871 === LocShape.field_1881) {
                        if ((var17 as { angle: number }).angle === 0) {
                            var60[0] = var59[0];
                            var60[2] = var59[2];
                        } else if ((var17 as { angle: number }).angle === 1) {
                            var60[0] = var59[0] = var59[0] + MapConstants.field_1133;
                            var60[2] = var59[2];
                        } else if ((var17 as { angle: number }).angle === 2) {
                            var60[0] = var59[0] = var59[0] + MapConstants.field_1133;
                            var60[2] = var59[2] = var59[2] + MapConstants.field_1133;
                        } else if ((var17 as { angle: number }).angle === 3) {
                            var60[0] = var59[0];
                            var60[2] = var59[2] = var59[2] + MapConstants.field_1133;
                        }

                        var24.field_844.method_1216(var59, var60, 1, var56, var55.viewMatrix, var40, false);
                    }
                    if ((var17 as { field_1871: number }).field_1871 === LocShape.field_1882) {
                        if ((var17 as { angle: number }).angle === 0 || (var17 as { angle: number }).angle === 2) {
                            var60[0] = var59[0] + MapConstants.field_1133;
                            var60[2] = var59[2] + MapConstants.field_1133;
                        } else {
                            var60[0] = var59[0] + MapConstants.field_1133;
                            var60[2] = var59[2];
                            var59[2] += MapConstants.field_1133;
                        }
                        var24.field_844.method_1216(var59, var60, 1, var56, var55.viewMatrix, var40, false);
                    }
                }
            }
        }
        return var2;
    };

    const method_7868 = (
        arg0: { field_1870: { method_2388: () => number }; field_1869: { x: number; field_1519: number } }[],
        arg1:
            | {
                  // 822 obf: bootstrap._icw
                  field_2901: { field_2902: number; field_2903: number; field_2904: number }[];
              }
            | undefined,
        arg2?: number,
        arg3?: number,
        arg4?: { method_2370: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown },
        arg5?: unknown
    ): boolean => {
        for (let var1 = 0; var1 < arg0.length; var1++) {
            const var2 = arg0[var1];
            if (var2.field_1870 === null) {
                return false;
            }
            if (var2.field_1870 === undefined) {
                continue;
            }
            const var3 = var2.field_1870.method_2388();
            if (var3 !== -1) {
                const var4 = var2.field_1869.x;
                const var5 = var2.field_1869.field_1519;
                if (var4 >= var41 && var4 <= var39 && var5 >= var37 && var5 <= var35) {
                    arg1!.field_2901.push({
                        field_2902: var3,
                        field_2903: var4 * MapConstants.field_1133,
                        field_2904: var5 * MapConstants.field_1133
                    });
                }
            }
        }
        return true;
    };

    method_7869 = (
        arg0: World,
        arg1,
        arg2: number,
        arg3: number,
        arg4?: (
            arg0: MiniMap,
            arg1: {
                // 822 obf: bootstrap._gxd
                field_1460: number[];
            }
        ) => void
    ): void => {
        var24.bindOnscreenFramebuffer(var51);
        var24.method_380(0, 0, var28, var29);
        var24.method_178(0, 0, var28, var29);
        var24.gl.clearColor(0, 0, 0, 0);
        var24.gl.clear(var24.gl.COLOR_BUFFER_BIT | var24.gl.DEPTH_BUFFER_BIT);
        var24.field_844.method_1217(var24.field_844.field_1257, var28, var29);
        {
            const var1 = ((arg1.field_1460[0] - var32!.field_1460[0]) / MapConstants.field_1133) * var52.field_2910;
            const var2 = ((var32!.field_1460[2] - arg1.field_1460[2]) / MapConstants.field_1133) * var52.field_2910;
            const var3 = (var28 / 2 - var27 / 2 - var1) * arg3;
            const var4 = (var29 / 2 - var27 / 2 - var2) * arg3;
            const var5_2 = (var28 / 2 + var27 / 2 - var1) * arg3;
            const var6 = (var29 / 2 + var27 / 2 - var2) * arg3;
            {
                var24.field_844.method_1214(
                    var3,
                    var4,
                    var5_2,
                    var6,
                    0xffffffff,
                    0,
                    0,
                    1,
                    1,
                    var31.method_379(),
                    true,
                    -arg2,
                    var28 / 2,
                    var29 / 2
                );
            }
            const var7 = ((var28 / var52.field_2910) * MapConstants.field_1133) / 2;
            const var8 = ((var29 / var52.field_2910) * MapConstants.field_1133) / 2;
            mat4.ortho(-var7, var7, var8, -var8, MapConstants.field_1133, MapConstants.field_1145, var55.projectionMatrix);
            quat4.method_546(var66, -Math.PI / 2, var61);
            var58.setOrientation(var61);
            quat4.method_546(var67, arg2, var61);
            var58.rotate(var61);
            arg1.field_1460[1] += MapConstants.field_1145 / 2;
            var58.setPosition(arg1.field_1460);
            var58.getViewMatrix(var55.viewMatrix);
            var58.method_697(var55.field_962);
            const var9 = var28 * (MapConstants.field_1133 * var52.field_2910);
            const var10 = var29 * (MapConstants.field_1133 * var52.field_2910);
            const var11 = arg1.field_1460[0] - var9;
            const var12 = arg1.field_1460[0] + var9;
            const var13 = arg1.field_1460[2] - var10;
            const var14 = arg1.field_1460[2] + var10;
            mat4.method_227(var55.projectionMatrix, var55.viewMatrix, var63);
            for (let var15 = 0; var15 < var49.length; var15++) {
                const var16 = var49[var15];
                if (var16.field_2903 >= var11 && var16.field_2903 < var12) {
                    if (var16.field_2904 >= var13 && var16.field_2904 < var14) {
                        var5(
                            var16.field_2902,
                            var16.field_2903 + MapConstants.field_1133 / 2,
                            var16.field_2904 + MapConstants.field_1133 / 2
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
        var24.field_844.method_601();
        var24.bindOnscreenFramebuffer(null);
    };

    var52.method_2381 = (arg0: unknown, arg1: number, arg2: number) => {
        let var1 = var25.method_1505(Js5ConfigGroup_.field_640.field_614, arg0);
        if (var1 === null) {
            return;
        }
        if (!(var1 as typeof var1 & { method_2395: () => unknown }).method_2395()) {
            return;
        }
        if ((var1 as typeof var1 & { method_2396: () => unknown }).method_2396()) {
            var1 = (var1 as typeof var1 & { method_2397: () => unknown }).method_2397();
            if (var1 === undefined || var1 === null || !(var1 as typeof var1 & { method_2395: () => unknown }).method_2395()) {
                return;
            }
        }
        if (!(var1 as typeof var1 & { method_2398: () => unknown }).method_2398()) {
            return;
        }
        if ((var1 as typeof var1 & { method_2387: () => unknown }).method_2387() !== undefined) {
            method_7870(
                (
                    var1 as typeof var1 & {
                        method_2387: () => {
                            // 822 obf: bootstrap._qmp
                            field_2905: number[];
                            // 822 obf: bootstrap._tji
                            field_2906: unknown;
                            // 822 obf: bootstrap._tjf
                            field_2907: unknown;
                            // 822 obf: bootstrap._tjg
                            field_2908: unknown[];
                            // 822 obf: bootstrap._tjh
                            field_2909: number[];
                        };
                    }
                ).method_2387(),
                arg1,
                arg2
            );
            return;
        }
        const var2 = (
            var1 as typeof var1 & {
                method_2392: (arg0: {
                    // 822 obf: bootstrap._mei
                    method_173: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
                    // 822 obf: bootstrap._mcp
                    field_844: {
                        method_1217: (arg0: unknown, arg1: number, arg2: number) => void;
                        field_1256: unknown;
                        method_1214: (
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
                        method_601: () => void;
                        field_1257: unknown;
                        method_1215: (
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
                        method_1216: (
                            arg0: Float32Array,
                            arg1: Float32Array,
                            arg2: number,
                            arg3: unknown,
                            arg4: unknown,
                            arg5: number,
                            arg6: boolean
                        ) => void;
                        method_762: (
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
                                // 822 obf: bootstrap.width
                                width: number;
                                // 822 obf: bootstrap.height
                                height: number;
                            },
                            arg10: boolean
                        ) => void;
                        method_1207: (arg0: number[], arg1: unknown, arg2: unknown, arg3: boolean) => void;
                        method_1212: (
                            arg0: number,
                            arg1: number,
                            arg2: number,
                            arg3: number,
                            arg4: number,
                            arg5: unknown,
                            arg6: boolean
                        ) => void;
                    };

                    // 822 obf: bootstrap._meo
                    bindOnscreenFramebuffer: (
                        arg0: { method_379: () => unknown; method_155: () => void; method_156: () => void } | null
                    ) => void;

                    // 822 obf: bootstrap._mdc
                    method_380: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

                    // 822 obf: bootstrap._mdk
                    method_178: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                    // 822 obf: bootstrap.gl
                    gl: WebGLRenderingContext;

                    // 822 obf: bootstrap._mdy
                    method_328: () => void;

                    // 822 obf: bootstrap._mdz
                    method_327: () => void;

                    // 822 obf: bootstrap._mdt
                    method_382: () => void;

                    // 822 obf: bootstrap._mdv
                    method_381: () => void;
                }) => unknown;
            }
        ).method_2392(var24);
        if (var2 === undefined || var2 === null) {
            return;
        }
        let var3 = var30;
        if ((var1 as typeof var1 & { method_2399: () => number }).method_2399() > 0) {
            var3 = (var1 as typeof var1 & { method_2399: () => number }).method_2399();
        }
        const var4 = var3 / var50;
        let var5 = 0;
        let var6_2 = 0;
        let var7_2 = 0;
        let var8 = 0;
        const selector = (var1 as typeof var1 & { method_2400: () => number }).method_2400();
        if (selector === MapElementHorizontalAlignment.field_2888) {
            var5 = 0;
            var6_2 = (var2 as typeof var2 & { width: number }).width * var4;
        } else if (selector === MapElementHorizontalAlignment.field_2889) {
            var5 = Math.floor((var2 as typeof var2 & { width: number }).width / 2) * var4;
            var6_2 = Math.ceil((var2 as typeof var2 & { width: number }).width / 2) * var4;
        } else if (selector === MapElementHorizontalAlignment.field_2890) {
            var5 = (var2 as typeof var2 & { width: number }).width * var4;
            var6_2 = 0;
        }
        const selector2 = (var1 as typeof var1 & { method_2401: () => number }).method_2401();
        if (selector2 === MapElementVerticalAlignment.field_2891) {
            var7_2 = 0;
            var8 = (var2 as typeof var2 & { height: number }).height * var4;
        } else if (selector2 === MapElementVerticalAlignment.field_2892) {
            var7_2 = Math.floor((var2 as typeof var2 & { height: number }).height / 2) * var4;
            var8 = Math.ceil((var2 as typeof var2 & { height: number }).height / 2) * var4;
        } else if (selector2 === MapElementVerticalAlignment.field_2893) {
            var7_2 = (var2 as typeof var2 & { height: number }).height * var4;
            var8 = 0;
        }
        (
            var6 as ((arg0: typeof var2, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number) => void) &
                typeof var6
        )(var2, arg1, arg2, var5, var7_2, var6_2, var8);
    };
    var5 = var52.method_2381;
    var52.method_2382 = (arg0, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number): void => {
        method_7871(arg1, arg2, var63);
        var24.field_844.method_762(var64.x - arg3, var64.y - arg4, var64.x + arg5, var64.y + arg6, 0xffffffff, 0, 0, 1, 1, arg0, false);
    };
    var6 = var52.method_2382;
    var52.method_2383 = (arg0, arg1: number, arg2: number): void => {
        var59[0] = arg1;
        var59[2] = arg2;
        const var1 = arg0.method_569();
        const var2 = var1.method_403(arg0.method_554());
        var24.field_844.method_1215(
            var59,
            var2.field_545,
            var2.field_546,
            var55.projectionMatrix,
            var55.viewMatrix,
            0xffffffff,
            var2.field_534,
            var2.field_535,
            var2.field_536,
            var2.field_537,
            var1.method_180(),
            false
        );
    };

    method_7870 = (arg0, arg1: number, arg2: number): void => {
        var65.length = arg0.field_2905.length;
        for (let var1 = 0; var1 < var65.length; var1 += 2) {
            method_7871(arg0.field_2905[var1] + arg1, arg0.field_2905[var1 + 1] + arg2, var63);
            var65[var1] = var64.x;
            var65[var1 + 1] = var64.y;
        }
        var24.field_844.method_1207(var65, arg0.field_2906, arg0.field_2907, false);
        for (let var2 = 0; var2 < var65.length - 2; var2 += 2) {
            var24.field_844.method_1212(
                var65[var2],
                var65[var2 + 1],
                var65[var2 + 2],
                var65[var2 + 3],
                1,
                arg0.field_2908[arg0.field_2909[var2 / 2]],
                false
            );
        }
        var24.field_844.method_1212(
            var65[var65.length - 2],
            var65[var65.length - 1],
            var65[0],
            var65[1],
            1,
            arg0.field_2908[arg0.field_2909[var65.length / 2 - 1]],
            false
        );
    };

    method_7871 = (arg0: number, arg1: number, arg2: Float32Array): void => {
        var62[0] = arg2[0] * arg0 + arg2[8] * arg1 + arg2[12];
        var62[1] = arg2[1] * arg0 + arg2[9] * arg1 + arg2[13];
        var62[3] = arg2[3] * arg0 + arg2[11] * arg1 + arg2[15];
        var64.x = ((var62[0] / var62[3] + 1) * var28) / 2;
        var64.y = ((var62[1] / var62[3] + 1) * var29) / 2;
    };

    // 822 obf: bootstrap.pj._idj
    Object.defineProperty(var52, 'method_2384', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (
            arg0: number,
            arg1: {
                // 822 obf: bootstrap._tgh
                method_569: () => {
                    method_403: (arg0: unknown) => { field_534: unknown; field_535: unknown; field_536: unknown; field_537: unknown };
                    method_180: () => unknown;
                };

                // 822 obf: bootstrap._tgi
                method_554: () => unknown;
            },
            arg2: number,
            arg3: number,
            arg4: unknown
        ): void => {
            vec3.set(arg4 as unknown[], var59);
            var52.method_2385((var53 as { field_1460: number[] }).field_1460, var59, var54);
            const var1 = ((var28 / var52.field_2910) * MapConstants.field_1133) / 2;
            const var2 = ((var29 / var52.field_2910) * MapConstants.field_1133) / 2;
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
            const var12 = arg1.method_569();
            const var13 = var12.method_403(arg1.method_554());
            var24.field_844.method_1214(
                var8,
                var9,
                var10,
                var11,
                0xffffffff,
                var13.field_534,
                var13.field_535,
                var13.field_536,
                var13.field_537,
                var12.method_180(),
                false,
                arg0 - var54,
                var28 / 2,
                var29 / 2
            );
        }
    });

    // 822 obf: bootstrap.pj._idm
    var52.method_2385 = (arg0: number[], arg1: Float32Array, arg2: number): void => {
        const var1 = Math.sin(arg2);
        const var2 = Math.cos(arg2);
        arg1[0] -= arg0[0];
        arg1[2] -= arg0[2];
        const var3 = arg1[0] * var2 - arg1[2] * var1;
        const var4 = arg1[0] * var1 + arg1[2] * var2;
        arg1[0] = var3;
        arg1[2] = var4;
    };

    // 822 obf: bootstrap.pj._idn
    var52.method_2386 = (arg0: unknown, arg1?: unknown): boolean => {
        vec3.set(arg0 as unknown[], var59);
        var52.method_2385((var53 as { field_1460: number[] }).field_1460, var59, var54);
        const var1 = ((var28 / var52.field_2910) * MapConstants.field_1133) / 2;
        if (var59[0] > var1 || var59[0] < -var1) {
            return false;
        }
        const var2 = ((var29 / var52.field_2910) * MapConstants.field_1133) / 2;
        if (var59[2] > var2 || var59[2] < -var2) {
            return false;
        }
        return true;
    };
    return var52;
};
