import type { Texture2D } from '../../../../hal/render/textures/Texture2D';
import type { MapSquare } from '../entities/MapSquare';
import type { class_101 } from '../../../../unidentified/class_101';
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

// 854 obf: bootstrap.is
export interface MiniMap {
    // 854 obf: bootstrap.is._ifw
    field_3658: number;

    // 854 obf: bootstrap.is._iga
    method_3326: () => unknown;

    // 854 obf: bootstrap.is._igc
    method_3327: () => void;

    // 854 obf: bootstrap.is._igd
    method_3328: () => unknown;

    // 854 obf: bootstrap.is._jl
    method_302: () => void;

    // 854 obf: bootstrap.is._igk
    method_3329: (arg0: number, arg1: number) => undefined;

    // 854 obf: bootstrap.is._jg
    mainDraw: (
        arg0: World,
        arg1: CoordFine,
        arg2: number,
        arg3: number,
        arg4: (
            arg0: {
                field_3658: number;
                method_3326: () => unknown;
                method_3327: () => void;
                method_3328: () => unknown;
                method_302: () => void;
                method_3329: (arg0: number, arg1: number) => undefined;
                mainDraw: (
                    arg0: {
                        method_2192: () => unknown[];
                        method_2197: (arg0: number, arg1: number) => MapSquare | undefined;
                        method_1489: () => { method_2188: unknown };
                    },
                    arg1: { level: unknown; field_1468: number[] },
                    arg2: number,
                    arg3: number,
                    arg4: unknown
                ) => unknown;
                method_2554: (arg0: unknown, arg1: number, arg2: number) => undefined;
                method_3330: (
                    arg0: {
                        // 854 obf: bootstrap.width
                        width: number;
                        // 854 obf: bootstrap.height
                        height: number;
                    },
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: number,
                    arg6: number
                ) => void;
                method_2551: (
                    arg0: { method_586: () => { method_564: unknown; method_558: unknown }; method_571: () => unknown },
                    arg1: number,
                    arg2: number
                ) => void;
                method_2553: (
                    arg0: number,
                    arg1: { method_586: () => { method_564: unknown; method_558: unknown }; method_571: () => unknown },
                    arg2: number,
                    arg3: number,
                    arg4: unknown
                ) => void;
                method_3331: (arg0: number[], arg1: Float32Array, arg2: number) => void;
                method_2552: (arg0: unknown, arg1?: unknown) => boolean;
            },
            arg1: {
                // 854 obf: bootstrap._gxi
                field_1468: number[];
            }
        ) => void
    ) => unknown;

    // 854 obf: bootstrap.is._igt
    method_2554: (arg0: unknown, arg1: number, arg2: number) => undefined;

    // 854 obf: bootstrap.is._igx
    method_3330: (
        arg0: {
            // 854 obf: bootstrap.width
            width: number;
            // 854 obf: bootstrap.height
            height: number;
        },
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: number
    ) => void;

    // 854 obf: bootstrap.is._igz
    method_2551: (
        arg0: {
            method_586: () => {
                method_564: (arg0: unknown) => {
                    field_693: unknown;
                    field_694: unknown;
                    field_570: unknown;
                    field_571: unknown;
                    field_572: unknown;
                    field_573: unknown;
                };
                method_558: () => Texture2D;
            };
            method_571: () => unknown;
        },
        arg1: number,
        arg2: number
    ) => void;

    // 854 obf: bootstrap.is._ihb
    method_2553: (arg0: number, arg1: class_101, arg2: number, arg3: number, arg4: unknown) => void;

    // 854 obf: bootstrap.is._ihd
    method_3331: (arg0: number[], arg1: Float32Array, arg2: number) => void;

    // 854 obf: bootstrap.is._ihe
    method_2552: (arg0: unknown, arg1?: unknown) => boolean;
}

// 854 obf: bootstrap.is.a
// 854 obf: bootstrap.is
export const MiniMap = (arg0: {
    // 854 obf: bootstrap._bi
    field_261: {
        method_320: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
        field_1369: {
            method_1260: (arg0: unknown, arg1: number, arg2: number) => void;
            field_1346: unknown;
            method_1255: (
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
            method_755: () => void;
            field_1347: unknown;
            method_1258: (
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
            method_1259: (
                arg0: Float32Array,
                arg1: Float32Array,
                arg2: number,
                arg3: unknown,
                arg4: unknown,
                arg5: number,
                arg6: boolean
            ) => void;
            method_1253: (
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
            method_1245: (arg0: number[], arg1: unknown, arg2: unknown, arg3: boolean) => void;
            method_1252: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown, arg6: boolean) => void;
        };
        bindOnscreenFramebuffer: (arg0: { method_322: () => unknown; method_129: () => void; method_128: () => void } | null) => void;
        method_323: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        method_432: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        gl: WebGLRenderingContext;
        method_607: () => void;
        method_606: () => void;
        method_325: () => void;
        method_324: () => void;
    };
    // 854 obf: bootstrap._iv
    field_1662: typeof ConfigProvider;
    // 854 obf: bootstrap._igf
    field_3650: number;
    // 854 obf: bootstrap._igh
    field_3651: number;
    // 854 obf: bootstrap._igj
    field_3652: number;
}) => {
    let method_7921: (arg0: number) => void;
    let method_7923: (arg0: World, arg1: CoordFine) => void;
    let method_7924: (
        arg0: {
            // 854 obf: bootstrap._vfo
            method_2197: (
                arg0: number,
                arg1: number
            ) => {
                method_1960: () => {
                    method_1452: () => number;
                    method_1673: (arg0: unknown, arg1: unknown, arg2: number | undefined) => unknown;
                    method_1079: () => unknown;
                    method_1456: () => boolean;
                };
                method_1962: () => {
                    method_1452: () => number;
                    method_1673: (arg0: unknown, arg1: unknown) => unknown;
                    method_1079: () => unknown;
                };
                method_1963: () => boolean;
                method_1965: () => LocationLoader;
                locationContainers: { field_1830: unknown }[][];
                method_1979: (
                    arg0: number,
                    arg1: number
                ) => { method_1456: () => boolean; method_1452: () => number; method_1079: () => unknown };
            };

            // 854 obf: bootstrap._vfr
            method_1489: () => { method_2188: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown };
        },
        arg1: CoordFine | undefined,
        arg2: CoordFine
    ) => true | undefined;
    let method_7928: (
        arg0: World,
        arg1: {
            // 854 obf: bootstrap._gxi
            field_1468: number[];
        },
        arg2: number,
        arg3: number,
        arg4?: (
            arg0: MiniMap,
            arg1: {
                // 854 obf: bootstrap._gxi
                field_1468: number[];
            }
        ) => void
    ) => void;
    let var5: (arg0: unknown, arg1: number, arg2: number) => undefined;
    let var6: (
        arg0: {
            // 854 obf: bootstrap.width
            width: number;
            // 854 obf: bootstrap.height
            height: number;
        },
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: number
    ) => void;
    let method_7929: (
        arg0: {
            // 854 obf: bootstrap._qvp
            field_3081: number[];
            // 854 obf: bootstrap._tva
            field_3085: unknown;
            // 854 obf: bootstrap._tuv
            field_3082: unknown;
            // 854 obf: bootstrap._tux
            field_3083: unknown[];
            // 854 obf: bootstrap._tuz
            field_3084: number[];
        },
        arg1: number,
        arg2: number
    ) => void;
    let method_7930: (arg0: number, arg1: number, arg2: Float32Array) => void;

    const var9 = 1;
    const var10 = 512;
    const var11 = false;
    const var12 = true;
    const var13 = true;
    const var14 = true;
    const var15 = {
        field_870: 0,
        field_871: 0,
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
        // 854 obf: bootstrap._mjh
        method_320: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
        // 854 obf: bootstrap._mhi
        field_1369: {
            method_1260: (arg0: unknown, arg1: number, arg2: number) => void;
            field_1346: unknown;
            method_1255: (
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
            method_755: () => void;
            field_1347: unknown;
            method_1258: (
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
            method_1259: (
                arg0: Float32Array,
                arg1: Float32Array,
                arg2: number,
                arg3: unknown,
                arg4: unknown,
                arg5: number,
                arg6: boolean
            ) => void;
            method_1253: (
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
                    // 854 obf: bootstrap.width
                    width: number;
                    // 854 obf: bootstrap.height
                    height: number;
                },
                arg10: boolean
            ) => void;
            method_1245: (arg0: number[], arg1: unknown, arg2: unknown, arg3: boolean) => void;
            method_1252: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown, arg6: boolean) => void;
        };

        // 854 obf: bootstrap._mjl
        bindOnscreenFramebuffer: (arg0: { method_322: () => unknown; method_129: () => void; method_128: () => void } | null) => void;

        // 854 obf: bootstrap._mhx
        method_323: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

        // 854 obf: bootstrap._mif
        method_432: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        // 854 obf: bootstrap.gl
        gl: WebGLRenderingContext;

        // 854 obf: bootstrap._miv
        method_607: () => void;

        // 854 obf: bootstrap._mix
        method_606: () => void;

        // 854 obf: bootstrap._mip
        method_325: () => void;

        // 854 obf: bootstrap._miq
        method_324: () => void;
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
    const var48 = new Array<{ field_3657: unknown; field_3132: number; field_3133: number }>();
    const var49 = new Array<{ field_3132: number; field_3133: number; field_3657: unknown }>();
    const var50 = 100;
    let var51: Framebuffer;
    const var52 = {
        field_3658: 4,

        // 854 obf: bootstrap.is._iga
        method_3326() {
            return var31.method_322();
        },

        // 854 obf: bootstrap.is._igc
        method_3327(): void {
            method_7921(var26);
        },

        // 854 obf: bootstrap.is._igd
        method_3328() {
            return var51.method_322();
        }
    } as MiniMap;
    const var53 = new (CoordFine as typeof CoordFine & (new () => unknown))();
    let var54 = 0;
    const var55 = new ViewTransforms(mat4.method_22(), mat4.method_22(), vec3.create(), vec3.create());
    const var56 = mat4.method_22();
    const var57 = mat4.method_22();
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
    const method_7920 = (arg0: number, arg1: number): number => {
        let var1 = Math.ceil(Math.max(arg0, arg1) / (MapConstants.field_993 * var52.field_3658));
        var1 = Math.ceil(Math.sqrt(var1 * var1 + var1 * var1));
        return var1 + 1;
    };
    const var69 = new Array<
        { field_3653: number; field_3656: { field_3657: number; field_3132: number; field_3133: number }[] } | undefined
    >();
    const var70 = new Array<
        { squareX: number; squareZ: number; field_3656: { field_3657: number; field_3132: number; field_3133: number }[] } | undefined
    >();
    if (arg0.field_261 !== undefined && arg0.field_1662 !== undefined && arg0.field_3650 !== undefined && arg0.field_3651 !== undefined) {
        var24 = arg0.field_261;
        var25 = arg0.field_1662;
        var28 = arg0.field_3650;
        var29 = arg0.field_3651;
        var30 = arg0.field_3652;
        var26 = method_7920(var28, var29);
        var27 = var26 * MapConstants.field_993 * var52.field_3658;
        var44 = var27;
        var31 = var24.method_320(var27, var27, true, false, false);
        var31.method_129();
        var51 = var24.method_320(var28, var29, true, true, false);
        var51.method_129();
    } else {
        throw new Error('1279 ');
    }

    // 854 obf: bootstrap.is._jl
    var52.method_302 = (): void => {
        var31.method_128();
        var51.method_128();
        if (var43 !== undefined) {
            var43.method_128();
        }
    };

    // 854 obf: bootstrap.is._igk
    Object.defineProperty(var52, 'method_3329', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (arg0: number, arg1: number) => {
            if (arg0 === var28 && arg1 === var29) {
                return;
            }
            var55.method_1347();
            var28 = arg0;
            var29 = arg1;
            var51.method_128();
            var51 = var24.method_320(var28, var29, true, true, false);
            var51.method_129();
            const var1_2 = method_7920(var28, var29);
            if (var1_2 !== var26) {
                method_7921(var1_2);
            }
        }
    });

    // 854 obf: bootstrap.is._jg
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
                    // 854 obf: bootstrap._gxi
                    field_1468: number[];
                }
            ) => void
        ) => {
            if (!(var53 as { method_1494: (arg0: CoordFine) => unknown }).method_1494(arg1)) {
                var55.method_1347();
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
                const var1_2 = Math.abs(arg1.field_1468[0] - var32.field_1468[0]);
                const var2_2 = Math.abs(arg1.field_1468[2] - var32.field_1468[2]);
                if (arg1.level !== var32.level || var1_2 > MapConstants.field_994 || var2_2 > MapConstants.field_994 || var32.level !== arg1.level) {
                    method_7921(var26);
                }
            }
            if (var33 !== undefined) {
                const var3_2 = Math.abs(arg1.field_1468[0] - var33.field_1468[0]) / MapConstants.field_982;
                const var4_2 = Math.abs(arg1.field_1468[2] - var33.field_1468[2]) / MapConstants.field_982;
                if (var3_2 > MapSquareConstants.field_1808 || var4_2 > MapSquareConstants.field_1808) {
                    var46 = true;
                }
            }
            if (var45) {
                method_7923(arg0, arg1);
            }
            if (var32 !== undefined) {
                if (var46) {
                    (
                        method_7924 as ((arg0_2: typeof arg0, arg1_2: typeof var32, arg2: typeof arg1) => boolean | undefined) &
                            typeof method_7924
                    )(arg0, var32, arg1);
                }
                (
                    method_7928 as ((arg0_2: typeof arg0, arg1_2: typeof arg1, arg2: number, arg3: number, arg4_2: typeof arg4) => void) &
                        typeof method_7928
                )(arg0, arg1, arg2, arg3, arg4);
            }
            var24.field_1369.method_1260(var24.field_1369.field_1346, -1, -1);
            return var51.method_322();
        }
    });
    method_7921 = (arg0: number): void => {
        var26 = arg0;
        if (!var45) {
            var44 = var27;
            if (var43 !== undefined) {
                var43.method_128();
            }
            var43 = var31;
        }
        var27 = var26 * MapConstants.field_993 * var52.field_3658;
        var31 = var24.method_320(var27, var27, true, false, false);
        var31.method_129();
        var45 = true;
    };

    const method_7922 = (arg0: unknown, arg1: CoordFine | undefined): void => {
        mat4.ortho(-var34 / 2, var34 / 2, -var34 / 2, var34 / 2, MapConstants.field_982, MapConstants.field_994, var55.projectionMatrix);
        mat4.ortho(-var34 / 2, var34 / 2, var34 / 2, -var34 / 2, MapConstants.field_982, MapConstants.field_994, var56);
        quat4.method_705(var66, -Math.PI / 2, var61);
        var58.setOrientation(var61);
        var58.setPosition(arg1!.field_1468);
        var58.getViewMatrix(var55.viewMatrix);
        var58.method_1238(var55.field_1396);
        var24.bindOnscreenFramebuffer(var31);
        var24.method_323(0, 0, var27, var27);
        var24.method_432(0, 0, var27, var27);
    };

    method_7923 = (arg0: World, arg1: CoordFine) => {
        let var1: number;
        let var2: number;

        const var3 = arg0.method_2192();
        if (var3 === null) {
            return;
        }
        for (let var4 = 0; var4 < var3.length; var4++) {
            const var5: MapElementType = var25.method_1522(Js5ConfigGroup_.field_613.field_587, var3[var4].field_2682) as MapElementType;
            if (var5 === null) {
                return;
            }
        }
        arg1.field_1468[1] += MapConstants.field_994 / 2;
        arg1 = CoordFine(arg1);
        const var6 = var26;
        const var7 = var36;
        const var8 = var40;
        var34 = var26 * MapConstants.field_994;
        var35 = (arg1.field_1468[2] + var34 / 2) / MapConstants.field_982;
        var36 = Math.floor(var35 / MapConstants.field_993);
        var37 = (arg1.field_1468[2] - var34 / 2) / MapConstants.field_982;
        var38 = Math.floor(var37 / MapConstants.field_993);
        var39 = (arg1.field_1468[0] + var34 / 2) / MapConstants.field_982;
        var40 = Math.floor(var39 / MapConstants.field_993);
        var41 = (arg1.field_1468[0] - var34 / 2) / MapConstants.field_982;
        var42 = Math.floor(var41 / MapConstants.field_993);
        arg1.field_1468[0] = (var42 + var26 / 2) * MapConstants.field_994;
        arg1.field_1468[2] = (var38 + var26 / 2) * MapConstants.field_994;
        method_7922(arg0, arg1);
        var24.gl.clearColor(var15.field_870, var15.field_871, var15.b, var15.a);
        var24.gl.clear(var24.gl.COLOR_BUFFER_BIT | var24.gl.DEPTH_BUFFER_BIT);
        if (var43 !== undefined) {
            const var9 = ((arg1.field_1468[0] - var32!.field_1468[0]) / MapConstants.field_982) * var52.field_3658;
            const var10 = ((var32!.field_1468[2] - arg1.field_1468[2]) / MapConstants.field_982) * var52.field_3658;
            const var11 = var27 / 2 - var44 / 2 - var9;
            const var12 = var27 / 2 - var44 / 2 - var10;
            const var13 = var27 / 2 + var44 / 2 - var9;
            const var14 = var27 / 2 + var44 / 2 - var10;
            var24.field_1369.method_1255(
                var11,
                var12,
                var13,
                var14,
                0xffffffff,
                0,
                0,
                1,
                1,
                var43.method_322(),
                true,
                0,
                var27 / 2,
                var27 / 2
            );
            var24.field_1369.method_755();
            var24.gl.clear(var24.gl.DEPTH_BUFFER_BIT);
        }
        if (var6 !== var26 || var7 !== var36 || var8 !== var40) {
            var1 = arg1.field_1468[0] / MapConstants.field_994;
            var2 = arg1.field_1468[2] / MapConstants.field_994;
            (var70.push.apply as ((arg0: typeof var70, arg1: typeof var69) => number) & typeof var70.push.apply)(var70, var69);
            var69.length = 0;
            for (let var15_2 = var42; var15_2 < var40; var15_2++) {
                for (let var16 = var38; var16 < var36; var16++) {
                    let var17:
                        | {
                              // 854 obf: bootstrap.level
                              level: unknown;
                              // 854 obf: bootstrap._cut
                              squareX: number;
                              // 854 obf: bootstrap._cuv
                              squareZ: number;
                              // 854 obf: bootstrap._igm
                              field_3653: number;
                              // 854 obf: bootstrap._ign
                              field_3654: number;
                              // 854 obf: bootstrap._igo
                              field_3656: { field_3657: number; field_3132: number; field_3133: number }[];
                          }
                        | undefined = undefined;
                    for (let var18 = 0; var18 != var70.length; ++var18) {
                        if (var70[var18]!.squareX === var15_2 && var70[var18]!.squareZ === var16) {
                            var17 = var70[var18] as
                                | {
                                      // 854 obf: bootstrap.level
                                      level: unknown;
                                      // 854 obf: bootstrap._cut
                                      squareX: number;
                                      // 854 obf: bootstrap._cuv
                                      squareZ: number;
                                      // 854 obf: bootstrap._igm
                                      field_3653: number;
                                      // 854 obf: bootstrap._ign
                                      field_3654: number;
                                      // 854 obf: bootstrap._igo
                                      field_3656: { field_3657: number; field_3132: number; field_3133: number }[];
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
                            field_3653: LODLevel.field_648,
                            field_3654: LODLevel.field_648,
                            field_3656: new Array<{ field_3657: number; field_3132: number; field_3133: number }>()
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
                            // 854 obf: bootstrap._cut
                            squareX: number;
                            // 854 obf: bootstrap._cuv
                            squareZ: number;
                            // 854 obf: bootstrap._igm
                            field_3653: number;
                            // 854 obf: bootstrap._ign
                            field_3654: number;
                        },
                        arg1: {
                            // 854 obf: bootstrap._cut
                            squareX: number;
                            // 854 obf: bootstrap._cuv
                            squareZ: number;
                            // 854 obf: bootstrap._igm
                            field_3653: number;
                            // 854 obf: bootstrap._ign
                            field_3654: number;
                        }
                    ) => number
                ) => ({ field_3653: number; field_3656: { field_3657: number; field_3132: number; field_3133: number }[] } | undefined)[]) &
                    typeof var69.sort
            )((arg0, arg1): number => {
                const var1_2 = Math.abs(arg0.squareX - var1) + Math.abs(arg0.squareZ - var2);
                const var2_2 = Math.abs(arg1.squareX - var1) + Math.abs(arg1.squareZ - var2);
                const var3 = (LODLevel.field_648 - arg0.field_3653) * LODLevel.field_648 + (LODLevel.field_648 - arg0.field_3654);
                const var4 = (LODLevel.field_648 - arg1.field_3653) * LODLevel.field_648 + (LODLevel.field_648 - arg1.field_3654);
                return (var3 - var4) * var26 + (var1_2 - var2_2);
            });
        }
        if (var22) {
            for (let var19 = 0; var19 != var69.length; ++var19) {
                var69[var19]!.field_3653 = LODLevel.field_648;
            }
            var22 = false;
        }
        var48.length = 0;
        for (let var20 = 0; var20 < var3.length; var20++) {
            const var21 = var3[var20].field_1577;
            if (var21.level !== arg1.level) {
                continue;
            }
            let var22_2 = false;
            if (var21.x >= var41 && var21.x <= var39 && var21.field_948 >= var37 && var21.field_948 <= var35 && arg0.method_2197(Math.floor(var21.x / MapConstants.field_993), Math.floor(var21.field_948 / MapConstants.field_993)) !== undefined) {
                var22_2 = true;
            } else {
                const var23: MapElementType = var25.method_1522(
                    Js5ConfigGroup_.field_613.field_587,
                    var3[var20].field_2682
                ) as MapElementType;
                const var24_2 = var23.method_2451();
                if (var24_2 !== undefined) {
                    if (var21.x + var24_2.field_3090 < var41 || var21.x + var24_2.field_3089 > var39 || var21.field_948 + var24_2.field_3092 < var37 || var21.field_948 + var24_2.field_3089 > var35) {
                        continue;
                    }
                    var22_2 = true;
                }
            }
            if (var22_2) {
                var48.push({
                    field_3657: var3[var20].field_2682,
                    field_3132: var21.x * MapConstants.field_982,
                    field_3133: var21.field_948 * MapConstants.field_982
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

    method_7924 = (arg0, arg1: CoordFine | undefined, arg2) => {
        if (ShaderManager.isPreloadingShaders() || ShaderManager.isShaderDeferred()) {
            return true;
        }
        method_7922(arg0, var32);
        const var1 = EffectManager.method_703();
        (
            EffectManager.method_704 as ((arg0: null) => void) & typeof EffectManager.method_704 as ((arg0: unknown) => void) &
                (((arg0: null) => void) & typeof EffectManager.method_704)
        )(EffectManager.method_702());
        const var2 = var1!.method_340();
        var1!.method_338();
        var24.field_1369.method_1260(var24.field_1369.field_1347, var27, var27);
        var46 = var69.length > var9;
        var49.length = 0;
        var49.push.apply(var49, var48);
        for (let var3 = 0; var3 < Math.min(var69.length, var9); ++var3) {
            const var4 = var69.shift();
            if (
                !method_7926(
                    arg0,
                    var4 as
                        | {
                              // 854 obf: bootstrap._cut
                              squareX: number;
                              // 854 obf: bootstrap._cuv
                              squareZ: number;
                              // 854 obf: bootstrap._igm
                              field_3653: number;
                              // 854 obf: bootstrap._ign
                              field_3654: number;
                              // 854 obf: bootstrap._igs
                              field_3655: Int8Array;
                              // 854 obf: bootstrap._igo
                              field_3656: { field_3657: number; field_3132: number; field_3133: number }[];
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
            if (var69[var5]!.field_3656 !== undefined) {
                var49.push.apply(var49, var69[var5]!.field_3656);
            }
        }
        for (let var6 = 0; var6 < var70.length; ++var6) {
            if (var70[var6]!.field_3656 !== undefined) {
                var49.push.apply(var49, var70[var6]!.field_3656);
            }
        }
        var24.field_1369.method_755();
        var24.bindOnscreenFramebuffer(null);
        if (var2) {
            var1!.method_339();
        }
        EffectManager.method_704(var1!);
        if (!var46) {
            if (var33 === undefined) {
                var33 = CoordFine(arg2);
            } else {
                var33.set(arg2);
            }
        }
    };

    const method_7925 = (arg0: number, arg1: number): void => {
        (var69.push.apply as ((arg0: typeof var69, arg1: typeof var70) => number) & typeof var69.push.apply)(var69, var70);
        var70.length = 0;
        for (let var1 = 0; var1 < var69.length; ++var1) {
            const var2 = var69[var1];
            if (Math.abs((var2 as typeof var2 & { squareX: number }).squareX - arg0) + Math.abs((var2 as typeof var2 & { squareZ: number }).squareZ - arg1) <= 1) {
                (var2 as typeof var2 & { field_3654: number }).field_3654 = LODLevel.field_648;
                if ((var2 as typeof var2 & { field_3655: unknown }).field_3655 !== undefined) {
                    for (let var3 = 0; var3 != (var2 as typeof var2 & { field_3655: { length: number } }).field_3655.length; ++var3) {
                        (var2 as typeof var2 & { field_3655: number[] }).field_3655[var3] = LODLevel.field_648;
                    }
                }
            }
        }
    };

    const method_7926 = (
        arg0: {
            // 854 obf: bootstrap._vfo
            method_2197: (
                arg0: number,
                arg1: number
            ) => {
                method_1960: () => {
                    method_1452: () => number;
                    method_1673: (arg0: unknown, arg1: unknown, arg2: number | undefined) => unknown;
                    method_1079: () => unknown;
                    method_1456: () => boolean;
                };
                method_1962: () => {
                    method_1452: () => number;
                    method_1673: (arg0: unknown, arg1: unknown) => unknown;
                    method_1079: () => unknown;
                };
                method_1963: () => boolean;
                method_1965: () => { method_1528: () => boolean; method_1853: () => unknown };
                locationContainers: { field_1830: unknown }[][];
                method_1979: (
                    arg0: number,
                    arg1: number
                ) => { method_1456: () => boolean; method_1452: () => number; method_1079: () => unknown };
            };

            // 854 obf: bootstrap._vfr
            method_1489: () => { method_2188: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown };
        },
        arg1:
            | {
                  // 854 obf: bootstrap._cut
                  squareX: number;
                  // 854 obf: bootstrap._cuv
                  squareZ: number;
                  // 854 obf: bootstrap._igm
                  field_3653: number;
                  // 854 obf: bootstrap._ign
                  field_3654: number;
                  // 854 obf: bootstrap._igs
                  field_3655: Int8Array;
                  // 854 obf: bootstrap._igo
                  field_3656: { field_3657: number; field_3132: number; field_3133: number }[];
              }
            | undefined,
        arg2: CoordFine | undefined
    ): boolean => {
        let var1: {
            method_1452: () => number;
            method_1673: (arg0: unknown, arg1: unknown, arg2: number | undefined) => unknown;
            method_1079: () => unknown;
            method_1456: () => boolean;
        };

        let var2 = true;
        const var3 = arg1!.squareX;
        const var4 = arg1!.squareZ;
        const var5 = arg0.method_2197(var3, var4);
        if (var5 === undefined) {
            return false;
        }
        {
            var1 = var5.method_1960();
            if (var1 !== null) {
                const var6 = arg1!.field_3653 > var1.method_1452();
                if (var6) {
                    var24.method_607();
                    var1.method_1673(var55, (var1.method_1079() as { method_1758: () => unknown }).method_1758(), undefined);
                    var24.method_606();
                    arg1!.field_3653 = var1.method_1452();
                    method_7925(var3, var4);
                }
                if (!var1.method_1456()) {
                    var2 = false;
                }
            } else {
                return false;
            }
        }
        {
            if (arg1!.field_3653 < LODLevel.field_648) {
                const var7 = var5.method_1962();
                if (var7 !== null) {
                    if (arg1!.field_3654 > var7.method_1452()) {
                        var24.method_325();
                        var7.method_1673(var55, (var7.method_1079() as { method_1758: () => unknown }).method_1758());
                        var24.method_324();
                        arg1!.field_3654 = var7.method_1452();
                        if (arg1!.field_3655 !== undefined) {
                            for (let var8 = 0; var8 != arg1!.field_3655.length; ++var8) {
                                arg1!.field_3655[var8] = LODLevel.field_648;
                            }
                        }
                    }
                    if (arg1!.field_3654 === LODLevel.field_648 || !var1.method_1456()) {
                        var2 = false;
                    }
                } else if (var5.method_1963()) {
                    var2 = false;
                }
            }
        }
        {
            if (arg1!.field_3653 < LODLevel.field_648 && arg1!.field_3653 <= LODConstants.method_1946()) {
                const var9 = arg0.method_1489();
                const var10_2 = var5.method_1965();
                arg1!.field_3656.length = 0;
                if (var5.locationContainers !== null) {
                    for (let var11 = 0; var11 < var5.locationContainers.length; var11++) {
                        for (let var12 = 0; var12 < var5.locationContainers[var11].length; var12++) {
                            if (var5.locationContainers[var11][var12] === null) {
                                return false;
                            }
                            if ((var5.locationContainers[var11][var12].field_1830 as { length: number }).length > 0) {
                                if (!method_7927(var5.locationContainers[var11][var12].field_1830 as { field_1579: { method_2049: () => number }; field_1578: { x: number; field_948: number }; }[], arg1, var3, var4, var9)) {
                                    return false;
                                }
                            }
                        }
                    }
                }
                if (var10_2 === null) {
                    return false;
                }
                if (!var10_2.method_1528()) {
                    return false;
                }
                const var13 = var10_2.method_1853();
                if (var13 === null) {
                    return false;
                }
                if (arg1!.field_3655 === undefined) {
                    arg1!.field_3655 = new Int8Array(MapConstants.field_993 * MapConstants.field_993);
                    for (let var14 = 0; var14 != arg1!.field_3655.length; ++var14) {
                        arg1!.field_3655[var14] = LODLevel.field_648;
                    }
                }
                let var15 = 0;
                for (let var16 = 0; var16 < (var13 as typeof var13 & { length: number }).length; var16++) {
                    const var17 = (var13 as typeof var13 & unknown[])[var16];
                    const var18 = (var17 as { x: number }).x + var3 * MapConstants.field_993;
                    const var19 = (var17 as { field_948: number }).field_948 + var4 * MapConstants.field_993;
                    const var20 = (var17 as { field_1579: { method_2049: () => number } }).field_1579.method_2049();
                    if (var20 !== -1) {
                        const var21 = (var17 as { x: number }).x + var3 * MapConstants.field_993;
                        const var22 = (var17 as { field_948: number }).field_948 + var4 * MapConstants.field_993;
                        if (var21 >= var41 && var21 <= var39 && var22 >= var37 && var22 <= var35 && (var17 as { level: number }).level === arg2!.level) {
                            arg1!.field_3656.push({
                                field_3657: var20,
                                field_3132: var21 * MapConstants.field_982,
                                field_3133: var22 * MapConstants.field_982
                            });
                        }
                    }
                    if (var23) {
                        if (var15 < var10) {
                            const var23_2 = var18 % MapConstants.field_993;
                            const var24_2 = var19 % MapConstants.field_993;
                            const var25_2 = var5.method_1979(var23_2, var24_2);
                            if (var25_2 !== undefined && var25_2 !== null) {
                                const var26 = var23_2 + var24_2 * MapConstants.field_993;
                                if (var25_2.method_1456()) {
                                    if (arg1!.field_3655[var26] > var25_2.method_1452()) {
                                        var24.method_325();
                                        const var27 = var25_2.method_1079();
                                        const var28 = (var27 as { method_853: () => unknown }).method_853();
                                        if (var28 !== undefined) {
                                            let var29 = (var27 as { method_1758: () => unknown }).method_1758();
                                            var15 += (var28 as typeof var28 & { length: number }).length;
                                            arg1!.field_3655[var26] = var25_2.method_1452();
                                            for (let var30 = 0; var30 < (var28 as typeof var28 & { length: number }).length; var30++) {
                                                var29 = (var27 as { method_1758: () => unknown }).method_1758();
                                                const var31 = (var28 as typeof var28 & { method_1762: () => unknown }[])[
                                                    var30
                                                ].method_1762();
                                                if (var31 !== undefined) {
                                                    if ((var31 as typeof var31 & { field_1702: unknown }).field_1702 !== undefined) {
                                                        const var32 = mat4.create();
                                                        (
                                                            mat4.set as ((
                                                                arg0: typeof var29,
                                                                arg1: typeof var32
                                                            ) => number[] | Float32Array<ArrayBufferLike>) &
                                                                typeof mat4.set
                                                        )(var29, var32);
                                                        if ((var31 as typeof var31 & { method_1545: () => unknown }).method_1545() === null) {
                                                            return false;
                                                        }
                                                        const var33 =
                                                            (
                                                                var31 as typeof var31 & {
                                                                    method_1545: () => { method_1555: (arg0: unknown) => number };
                                                                }
                                                            )
                                                                .method_1545()
                                                                .method_1555((var31 as typeof var31 & { angle: unknown }).angle) *
                                                            MapConstants.field_982;
                                                        const var34 =
                                                            (
                                                                var31 as typeof var31 & {
                                                                    method_1545: () => { method_1556: (arg0: unknown) => number };
                                                                }
                                                            )
                                                                .method_1545()
                                                                .method_1556((var31 as typeof var31 & { angle: unknown }).angle) *
                                                            MapConstants.field_982;
                                                        var32[12] +=
                                                            (var31 as typeof var31 & { field_1702: number }).field_1702 *
                                                                MapConstants.field_982 +
                                                            var33 / 2;
                                                        var32[14] +=
                                                            (var31 as typeof var31 & { field_1701: number }).field_1701 *
                                                                MapConstants.field_982 +
                                                            var34 / 2;
                                                        (
                                                            var31 as typeof var31 & {
                                                                method_1674: (
                                                                    arg0: number,
                                                                    arg1: Float32Array<ArrayBuffer>,
                                                                    arg2: Float32Array<ArrayBufferLike>,
                                                                    arg3: Float32Array<ArrayBufferLike>,
                                                                    arg4: number,
                                                                    arg5: unknown
                                                                ) => void;
                                                            }
                                                        ).method_1674(
                                                            0,
                                                            var32,
                                                            var55.viewMatrix,
                                                            var55.projectionMatrix,
                                                            0,
                                                            (var53 as { level: unknown }).level
                                                        );
                                                        (
                                                            var31 as typeof var31 & {
                                                                method_1673: (
                                                                    arg0: ViewTransforms,
                                                                    arg1: Float32Array<ArrayBuffer>,
                                                                    arg2: number,
                                                                    arg3: number
                                                                ) => void;
                                                            }
                                                        ).method_1673(var55, var32, 0, 0);
                                                    } else {
                                                        (
                                                            var31 as typeof var31 & {
                                                                method_1674: (
                                                                    arg0: number,
                                                                    arg1: unknown,
                                                                    arg2: Float32Array<ArrayBufferLike>,
                                                                    arg3: Float32Array<ArrayBufferLike>,
                                                                    arg4: number,
                                                                    arg5: unknown
                                                                ) => void;
                                                            }
                                                        ).method_1674(
                                                            0,
                                                            var29,
                                                            var55.viewMatrix,
                                                            var55.projectionMatrix,
                                                            0,
                                                            (var53 as { level: unknown }).level
                                                        );
                                                        (
                                                            var31 as typeof var31 & {
                                                                method_1673: (
                                                                    arg0: ViewTransforms,
                                                                    arg1: unknown,
                                                                    arg2: number,
                                                                    arg3: number
                                                                ) => void;
                                                            }
                                                        ).method_1673(var55, var29, 0, 0);
                                                    }
                                                }
                                            }
                                            if (var15 >= var10) {
                                                var2 = false;
                                            }
                                        }
                                        var24.method_324();
                                    }
                                } else {
                                    var2 = false;
                                    var24.method_324();
                                }
                            } else {
                                var2 = false;
                            }
                        } else {
                            var2 = false;
                        }
                    } else {
                        if ((var17 as { level: number }).level !== arg2!.level || !var9.method_2188(arg2!.level, (var17 as { level: unknown }).level, var18, var19)) {
                            continue;
                        }
                        const var35_2 = (var17 as { field_1579: { method_2496: () => number } }).field_1579.method_2496();
                        if (var35_2 !== -1) {
                            const var36 = var25.method_1522(Js5ConfigGroup_.field_611.field_587, var35_2);
                            if (var36 === null) {
                                var2 = false;
                            }
                            let var37_2 = 0;
                            if ((var17 as { field_1579: { method_2497: () => unknown } }).field_1579.method_2497()) {
                                var37_2 =
                                    ((var17 as { angle: number }).angle +
                                        (var17 as { field_1579: { method_2498: () => number } }).field_1579.method_2498()) &
                                    3;
                            }
                            const var38 = (
                                var36 as {
                                    method_2145: (
                                        arg0: {
                                            // 854 obf: bootstrap._mjh
                                            method_320: (
                                                arg0: number,
                                                arg1: number,
                                                arg2: boolean,
                                                arg3: boolean,
                                                arg4: boolean
                                            ) => Framebuffer;
                                            // 854 obf: bootstrap._mhi
                                            field_1369: {
                                                method_1260: (arg0: unknown, arg1: number, arg2: number) => void;
                                                field_1346: unknown;
                                                method_1255: (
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
                                                method_755: () => void;
                                                field_1347: unknown;
                                                method_1258: (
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
                                                method_1259: (
                                                    arg0: Float32Array,
                                                    arg1: Float32Array,
                                                    arg2: number,
                                                    arg3: unknown,
                                                    arg4: unknown,
                                                    arg5: number,
                                                    arg6: boolean
                                                ) => void;
                                                method_1253: (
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
                                                        // 854 obf: bootstrap.width
                                                        width: number;
                                                        // 854 obf: bootstrap.height
                                                        height: number;
                                                    },
                                                    arg10: boolean
                                                ) => void;
                                                method_1245: (arg0: number[], arg1: unknown, arg2: unknown, arg3: boolean) => void;
                                                method_1252: (
                                                    arg0: number,
                                                    arg1: number,
                                                    arg2: number,
                                                    arg3: number,
                                                    arg4: number,
                                                    arg5: unknown,
                                                    arg6: boolean
                                                ) => void;
                                            };

                                            // 854 obf: bootstrap._mjl
                                            bindOnscreenFramebuffer: (
                                                arg0: { method_322: () => unknown; method_129: () => void; method_128: () => void } | null
                                            ) => void;

                                            // 854 obf: bootstrap._mhx
                                            method_323: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

                                            // 854 obf: bootstrap._mif
                                            method_432: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                                            // 854 obf: bootstrap.gl
                                            gl: WebGLRenderingContext;

                                            // 854 obf: bootstrap._miv
                                            method_607: () => void;

                                            // 854 obf: bootstrap._mix
                                            method_606: () => void;

                                            // 854 obf: bootstrap._mip
                                            method_325: () => void;

                                            // 854 obf: bootstrap._miq
                                            method_324: () => void;
                                        },
                                        arg1: number,
                                        arg2: unknown
                                    ) => unknown;
                                }
                            ).method_2145(
                                var24,
                                var37_2,
                                (var17 as { field_1579: { method_2499: () => unknown } }).field_1579.method_2499()
                            );
                            if (var38 === null) {
                                var2 = false;
                            } else if (var38 !== undefined) {
                                let var39_2 = (var36 as { method_3332: () => number }).method_3332();
                                if (var39_2 === undefined || var39_2 === 0) {
                                    var39_2 = 0xffffffff;
                                } else {
                                    var39_2 = (var39_2 << 8) | 255;
                                }

                                var24.field_1369.method_1258(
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
                    if ((var17 as { level: number }).level !== arg2!.level || !var9.method_2188(arg2!.level, (var17 as { level: unknown }).level, var18, var19)) {
                        continue;
                    }
                    if ((var17 as { field_1579: { method_2496: () => number } }).field_1579.method_2496() !== -1) {
                        continue;
                    }
                    var59[0] = var18 * MapConstants.field_982;
                    var59[2] = var19 * MapConstants.field_982;
                    let var40 = 0xffffffff;
                    if ((var17 as { field_1579: { method_1557: () => unknown } }).field_1579.method_1557()) {
                        var40 = 0xff0000ff;
                    }
                    if ((var17 as { field_1580: number }).field_1580 === LocShape.field_1587 || (var17 as { field_1580: number }).field_1580 === LocShape.field_1589) {
                        if ((var17 as { angle: number }).angle === 0) {
                            var60[0] = var59[0];
                            var60[2] = var59[2] + MapConstants.field_982;
                        } else if ((var17 as { angle: number }).angle === 1) {
                            var60[0] = var59[0] + MapConstants.field_982;
                            var60[2] = var59[2] = var59[2] + MapConstants.field_982;
                        } else if ((var17 as { angle: number }).angle === 2) {
                            var60[0] = var59[0] = var59[0] + MapConstants.field_982;
                            var60[2] = var59[2] + MapConstants.field_982;
                        } else if ((var17 as { angle: number }).angle === 3) {
                            var60[0] = var59[0] + MapConstants.field_982;
                            var60[2] = var59[2];
                        }

                        var24.field_1369.method_1259(var59, var60, 1, var56, var55.viewMatrix, var40, false);
                    }
                    if ((var17 as { field_1580: number }).field_1580 === LocShape.field_1590) {
                        if ((var17 as { angle: number }).angle === 0) {
                            var60[0] = var59[0];
                            var60[2] = var59[2];
                        } else if ((var17 as { angle: number }).angle === 1) {
                            var60[0] = var59[0] = var59[0] + MapConstants.field_982;
                            var60[2] = var59[2];
                        } else if ((var17 as { angle: number }).angle === 2) {
                            var60[0] = var59[0] = var59[0] + MapConstants.field_982;
                            var60[2] = var59[2] = var59[2] + MapConstants.field_982;
                        } else if ((var17 as { angle: number }).angle === 3) {
                            var60[0] = var59[0];
                            var60[2] = var59[2] = var59[2] + MapConstants.field_982;
                        }

                        var24.field_1369.method_1259(var59, var60, 1, var56, var55.viewMatrix, var40, false);
                    }
                    if ((var17 as { field_1580: number }).field_1580 === LocShape.field_1591) {
                        if ((var17 as { angle: number }).angle === 0 || (var17 as { angle: number }).angle === 2) {
                            var60[0] = var59[0] + MapConstants.field_982;
                            var60[2] = var59[2] + MapConstants.field_982;
                        } else {
                            var60[0] = var59[0] + MapConstants.field_982;
                            var60[2] = var59[2];
                            var59[2] += MapConstants.field_982;
                        }
                        var24.field_1369.method_1259(var59, var60, 1, var56, var55.viewMatrix, var40, false);
                    }
                }
            }
        }
        return var2;
    };

    const method_7927 = (
        arg0: { field_1579: { method_2049: () => number }; field_1578: { x: number; field_948: number } }[],
        arg1:
            | {
                  // 854 obf: bootstrap._igo
                  field_3656: { field_3657: number; field_3132: number; field_3133: number }[];
              }
            | undefined,
        arg2?: number,
        arg3?: number,
        arg4?: { method_2188: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown },
        arg5?: unknown
    ): boolean => {
        for (let var1 = 0; var1 < arg0.length; var1++) {
            const var2 = arg0[var1];
            if (var2.field_1579 === null) {
                return false;
            }
            if (var2.field_1579 === undefined) {
                continue;
            }
            const var3 = var2.field_1579.method_2049();
            if (var3 !== -1) {
                const var4 = var2.field_1578.x;
                const var5 = var2.field_1578.field_948;
                if (var4 >= var41 && var4 <= var39 && var5 >= var37 && var5 <= var35) {
                    arg1!.field_3656.push({
                        field_3657: var3,
                        field_3132: var4 * MapConstants.field_982,
                        field_3133: var5 * MapConstants.field_982
                    });
                }
            }
        }
        return true;
    };

    method_7928 = (
        arg0: World,
        arg1,
        arg2: number,
        arg3: number,
        arg4?: (
            arg0: MiniMap,
            arg1: {
                // 854 obf: bootstrap._gxi
                field_1468: number[];
            }
        ) => void
    ): void => {
        var24.bindOnscreenFramebuffer(var51);
        var24.method_323(0, 0, var28, var29);
        var24.method_432(0, 0, var28, var29);
        var24.gl.clearColor(0, 0, 0, 0);
        var24.gl.clear(var24.gl.COLOR_BUFFER_BIT | var24.gl.DEPTH_BUFFER_BIT);
        var24.field_1369.method_1260(var24.field_1369.field_1347, var28, var29);
        {
            const var1 = ((arg1.field_1468[0] - var32!.field_1468[0]) / MapConstants.field_982) * var52.field_3658;
            const var2 = ((var32!.field_1468[2] - arg1.field_1468[2]) / MapConstants.field_982) * var52.field_3658;
            const var3 = (var28 / 2 - var27 / 2 - var1) * arg3;
            const var4 = (var29 / 2 - var27 / 2 - var2) * arg3;
            const var5_2 = (var28 / 2 + var27 / 2 - var1) * arg3;
            const var6 = (var29 / 2 + var27 / 2 - var2) * arg3;
            {
                var24.field_1369.method_1255(
                    var3,
                    var4,
                    var5_2,
                    var6,
                    0xffffffff,
                    0,
                    0,
                    1,
                    1,
                    var31.method_322(),
                    true,
                    -arg2,
                    var28 / 2,
                    var29 / 2
                );
            }
            const var7 = ((var28 / var52.field_3658) * MapConstants.field_982) / 2;
            const var8 = ((var29 / var52.field_3658) * MapConstants.field_982) / 2;
            mat4.ortho(-var7, var7, var8, -var8, MapConstants.field_982, MapConstants.field_994, var55.projectionMatrix);
            quat4.method_705(var66, -Math.PI / 2, var61);
            var58.setOrientation(var61);
            quat4.method_705(var67, arg2, var61);
            var58.rotate(var61);
            arg1.field_1468[1] += MapConstants.field_994 / 2;
            var58.setPosition(arg1.field_1468);
            var58.getViewMatrix(var55.viewMatrix);
            var58.method_1238(var55.field_1396);
            const var9 = var28 * (MapConstants.field_982 * var52.field_3658);
            const var10 = var29 * (MapConstants.field_982 * var52.field_3658);
            const var11 = arg1.field_1468[0] - var9;
            const var12 = arg1.field_1468[0] + var9;
            const var13 = arg1.field_1468[2] - var10;
            const var14 = arg1.field_1468[2] + var10;
            mat4.method_24(var55.projectionMatrix, var55.viewMatrix, var63);
            for (let var15 = 0; var15 < var49.length; var15++) {
                const var16 = var49[var15];
                if (var16.field_3132 >= var11 && var16.field_3132 < var12) {
                    if (var16.field_3133 >= var13 && var16.field_3133 < var14) {
                        var5(
                            var16.field_3657,
                            var16.field_3132 + MapConstants.field_982 / 2,
                            var16.field_3133 + MapConstants.field_982 / 2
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
        var24.field_1369.method_755();
        var24.bindOnscreenFramebuffer(null);
    };

    var52.method_2554 = (arg0: unknown, arg1: number, arg2: number) => {
        let var1 = var25.method_1522(Js5ConfigGroup_.field_613.field_587, arg0);
        if (var1 === null) {
            return;
        }
        if ((var1 as typeof var1 & { method_2459: () => unknown }).method_2459()) {
            var1 = (var1 as typeof var1 & { method_2461: () => unknown }).method_2461();
            if (var1 === undefined || var1 === null) {
                return;
            }
        }
        if (!(var1 as typeof var1 & { method_2462: () => unknown }).method_2462()) {
            return;
        }
        if (!(var1 as typeof var1 & { method_2048: () => unknown }).method_2048()) {
            return;
        }
        if ((var1 as typeof var1 & { method_2451: () => unknown }).method_2451() !== undefined) {
            method_7929(
                (
                    var1 as typeof var1 & {
                        method_2451: () => {
                            // 854 obf: bootstrap._qvp
                            field_3081: number[];
                            // 854 obf: bootstrap._tva
                            field_3085: unknown;
                            // 854 obf: bootstrap._tuv
                            field_3082: unknown;
                            // 854 obf: bootstrap._tux
                            field_3083: unknown[];
                            // 854 obf: bootstrap._tuz
                            field_3084: number[];
                        };
                    }
                ).method_2451(),
                arg1,
                arg2
            );
            return;
        }
        const var2 = (
            var1 as typeof var1 & {
                method_2145: (arg0: {
                    // 854 obf: bootstrap._mjh
                    method_320: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
                    // 854 obf: bootstrap._mhi
                    field_1369: {
                        method_1260: (arg0: unknown, arg1: number, arg2: number) => void;
                        field_1346: unknown;
                        method_1255: (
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
                        method_755: () => void;
                        field_1347: unknown;
                        method_1258: (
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
                        method_1259: (
                            arg0: Float32Array,
                            arg1: Float32Array,
                            arg2: number,
                            arg3: unknown,
                            arg4: unknown,
                            arg5: number,
                            arg6: boolean
                        ) => void;
                        method_1253: (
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
                                // 854 obf: bootstrap.width
                                width: number;
                                // 854 obf: bootstrap.height
                                height: number;
                            },
                            arg10: boolean
                        ) => void;
                        method_1245: (arg0: number[], arg1: unknown, arg2: unknown, arg3: boolean) => void;
                        method_1252: (
                            arg0: number,
                            arg1: number,
                            arg2: number,
                            arg3: number,
                            arg4: number,
                            arg5: unknown,
                            arg6: boolean
                        ) => void;
                    };

                    // 854 obf: bootstrap._mjl
                    bindOnscreenFramebuffer: (
                        arg0: { method_322: () => unknown; method_129: () => void; method_128: () => void } | null
                    ) => void;

                    // 854 obf: bootstrap._mhx
                    method_323: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

                    // 854 obf: bootstrap._mif
                    method_432: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                    // 854 obf: bootstrap.gl
                    gl: WebGLRenderingContext;

                    // 854 obf: bootstrap._miv
                    method_607: () => void;

                    // 854 obf: bootstrap._mix
                    method_606: () => void;

                    // 854 obf: bootstrap._mip
                    method_325: () => void;

                    // 854 obf: bootstrap._miq
                    method_324: () => void;
                }) => unknown;
            }
        ).method_2145(var24);
        if (var2 === undefined || var2 === null) {
            return;
        }
        let var3 = var30;
        if ((var1 as typeof var1 & { method_2456: () => number }).method_2456() > 0) {
            var3 = (var1 as typeof var1 & { method_2456: () => number }).method_2456();
        }
        const var4 = var3 / var50;
        let var5 = 0;
        let var6_2 = 0;
        let var7_2 = 0;
        let var8 = 0;
        const selector = (var1 as typeof var1 & { method_2457: () => number }).method_2457();
        if (selector === MapElementHorizontalAlignment.field_3057) {
            var5 = 0;
            var6_2 = (var2 as typeof var2 & { width: number }).width * var4;
        } else if (selector === MapElementHorizontalAlignment.field_3058) {
            var5 = Math.floor((var2 as typeof var2 & { width: number }).width / 2) * var4;
            var6_2 = Math.ceil((var2 as typeof var2 & { width: number }).width / 2) * var4;
        } else if (selector === MapElementHorizontalAlignment.field_3059) {
            var5 = (var2 as typeof var2 & { width: number }).width * var4;
            var6_2 = 0;
        }
        const selector2 = (var1 as typeof var1 & { method_2458: () => number }).method_2458();
        if (selector2 === MapElementVerticalAlignment.field_3053) {
            var7_2 = 0;
            var8 = (var2 as typeof var2 & { height: number }).height * var4;
        } else if (selector2 === MapElementVerticalAlignment.field_3054) {
            var7_2 = Math.floor((var2 as typeof var2 & { height: number }).height / 2) * var4;
            var8 = Math.ceil((var2 as typeof var2 & { height: number }).height / 2) * var4;
        } else if (selector2 === MapElementVerticalAlignment.field_3055) {
            var7_2 = (var2 as typeof var2 & { height: number }).height * var4;
            var8 = 0;
        }
        (
            var6 as ((arg0: typeof var2, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number) => void) &
                typeof var6
        )(var2, arg1, arg2, var5, var7_2, var6_2, var8);
    };
    var5 = var52.method_2554;
    var52.method_3330 = (arg0, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number): void => {
        method_7930(arg1, arg2, var63);
        var24.field_1369.method_1253(var64.x - arg3, var64.y - arg4, var64.x + arg5, var64.y + arg6, 0xffffffff, 0, 0, 1, 1, arg0, false);
    };
    var6 = var52.method_3330;
    var52.method_2551 = (arg0, arg1: number, arg2: number): void => {
        var59[0] = arg1;
        var59[2] = arg2;
        const var1 = arg0.method_586();
        const var2 = var1.method_564(arg0.method_571());
        var24.field_1369.method_1258(
            var59,
            var2.field_693,
            var2.field_694,
            var55.projectionMatrix,
            var55.viewMatrix,
            0xffffffff,
            var2.field_570,
            var2.field_571,
            var2.field_572,
            var2.field_573,
            var1.method_558(),
            false
        );
    };

    method_7929 = (arg0, arg1: number, arg2: number): void => {
        var65.length = arg0.field_3081.length;
        for (let var1 = 0; var1 < var65.length; var1 += 2) {
            method_7930(arg0.field_3081[var1] + arg1, arg0.field_3081[var1 + 1] + arg2, var63);
            var65[var1] = var64.x;
            var65[var1 + 1] = var64.y;
        }
        var24.field_1369.method_1245(var65, arg0.field_3085, arg0.field_3082, false);
        for (let var2 = 0; var2 < var65.length - 2; var2 += 2) {
            var24.field_1369.method_1252(
                var65[var2],
                var65[var2 + 1],
                var65[var2 + 2],
                var65[var2 + 3],
                1,
                arg0.field_3083[arg0.field_3084[var2 / 2]],
                false
            );
        }
        var24.field_1369.method_1252(
            var65[var65.length - 2],
            var65[var65.length - 1],
            var65[0],
            var65[1],
            1,
            arg0.field_3083[arg0.field_3084[var65.length / 2 - 1]],
            false
        );
    };

    method_7930 = (arg0: number, arg1: number, arg2: Float32Array): void => {
        var62[0] = arg2[0] * arg0 + arg2[8] * arg1 + arg2[12];
        var62[1] = arg2[1] * arg0 + arg2[9] * arg1 + arg2[13];
        var62[3] = arg2[3] * arg0 + arg2[11] * arg1 + arg2[15];
        var64.x = ((var62[0] / var62[3] + 1) * var28) / 2;
        var64.y = ((var62[1] / var62[3] + 1) * var29) / 2;
    };

    // 854 obf: bootstrap.is._ihb
    Object.defineProperty(var52, 'method_2553', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (
            arg0: number,
            arg1: {
                // 854 obf: bootstrap._tse
                method_586: () => {
                    method_564: (arg0: unknown) => { field_570: unknown; field_571: unknown; field_572: unknown; field_573: unknown };
                    method_558: () => unknown;
                };

                // 854 obf: bootstrap._tsg
                method_571: () => unknown;
            },
            arg2: number,
            arg3: number,
            arg4: unknown
        ): void => {
            vec3.set(arg4 as unknown[], var59);
            var52.method_3331((var53 as { field_1468: number[] }).field_1468, var59, var54);
            const var1 = ((var28 / var52.field_3658) * MapConstants.field_982) / 2;
            const var2 = ((var29 / var52.field_3658) * MapConstants.field_982) / 2;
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
            const var12 = arg1.method_586();
            const var13 = var12.method_564(arg1.method_571());
            var24.field_1369.method_1255(
                var8,
                var9,
                var10,
                var11,
                0xffffffff,
                var13.field_570,
                var13.field_571,
                var13.field_572,
                var13.field_573,
                var12.method_558(),
                false,
                arg0 - var54,
                var28 / 2,
                var29 / 2
            );
        }
    });

    // 854 obf: bootstrap.is._ihd
    var52.method_3331 = (arg0: number[], arg1: Float32Array, arg2: number): void => {
        const var1 = Math.sin(arg2);
        const var2 = Math.cos(arg2);
        arg1[0] -= arg0[0];
        arg1[2] -= arg0[2];
        const var3 = arg1[0] * var2 - arg1[2] * var1;
        const var4 = arg1[0] * var1 + arg1[2] * var2;
        arg1[0] = var3;
        arg1[2] = var4;
    };

    // 854 obf: bootstrap.is._ihe
    var52.method_2552 = (arg0: unknown, arg1?: unknown): boolean => {
        vec3.set(arg0 as unknown[], var59);
        var52.method_3331((var53 as { field_1468: number[] }).field_1468, var59, var54);
        const var1 = ((var28 / var52.field_3658) * MapConstants.field_982) / 2;
        if (var59[0] > var1 || var59[0] < -var1) {
            return false;
        }
        const var2 = ((var29 / var52.field_3658) * MapConstants.field_982) / 2;
        if (var59[2] > var2 || var59[2] < -var2) {
            return false;
        }
        return true;
    };
    return var52;
};
