import type { Texture2D } from '../../../../hal/render/textures/Texture2D';
import type { MapSquare } from '../entities/MapSquare';
import type { class_73 } from '../../../../unidentified/class_73';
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
import { LODConstants } from '../../lod/LODConstants';
import { LODLevel } from '../../lod/LODLevel';
import { MapSquareConstants } from '../MapSquareConstants';

// 789 obf: bootstrap.nk
export interface MiniMap {
    // 789 obf: bootstrap.nk._hxv
    field_2217: number;

    // 789 obf: bootstrap.nk._hxy
    method_2053: () => unknown;

    // 789 obf: bootstrap.nk._hxz
    method_2054: () => void;

    // 789 obf: bootstrap.nk._hyb
    method_2055: () => unknown;

    // 789 obf: bootstrap.nk._jc
    method_135: () => void;

    // 789 obf: bootstrap.nk._hyf
    method_2056: (arg0: number, arg1: number) => undefined;

    // 789 obf: bootstrap.nk._it
    mainDraw: (
        arg0: World,
        arg1: CoordFine,
        arg2: number,
        arg3: number,
        arg4: (
            arg0: {
                field_2217: number;
                method_2053: () => unknown;
                method_2054: () => void;
                method_2055: () => unknown;
                method_135: () => void;
                method_2056: (arg0: number, arg1: number) => undefined;
                mainDraw: (
                    arg0: {
                        method_1902: () => unknown[];
                        method_1899: (arg0: number, arg1: number) => MapSquare | undefined;
                        method_1436: () => { method_2046: unknown };
                    },
                    arg1: { field_117: number[]; level: unknown },
                    arg2: number,
                    arg3: number,
                    arg4: unknown
                ) => unknown;
                method_2057: (arg0: unknown, arg1: number, arg2: number) => undefined;
                method_2058: (
                    arg0: {
                        // 789 obf: bootstrap._eif
                        getWidth: () => unknown;

                        // 789 obf: bootstrap._eih
                        getHeight: () => unknown;
                    },
                    arg1: number,
                    arg2: number
                ) => void;
                method_2059: (
                    arg0: { method_824: () => { method_237: unknown; method_195: unknown }; method_249: () => unknown },
                    arg1: number,
                    arg2: number
                ) => void;
                method_2060: (
                    arg0: number,
                    arg1: { method_824: () => { method_237: unknown; method_195: unknown }; method_249: () => unknown },
                    arg2: number,
                    arg3: number,
                    arg4: unknown
                ) => void;
                method_2061: (arg0: number[], arg1: Float32Array, arg2: number) => void;
                method_2062: (arg0: unknown, arg1?: unknown) => boolean;
            },
            arg1: {
                // 789 obf: bootstrap._gsz
                field_117: number[];
            }
        ) => void
    ) => unknown;

    // 789 obf: bootstrap.nk._hyq
    method_2057: (arg0: unknown, arg1: number, arg2: number) => undefined;

    // 789 obf: bootstrap.nk._hys
    method_2058: (
        arg0: {
            // 789 obf: bootstrap._eif
            getWidth: () => unknown;

            // 789 obf: bootstrap._eih
            getHeight: () => unknown;
        },
        arg1: number,
        arg2: number
    ) => void;

    // 789 obf: bootstrap.nk._hyu
    method_2059: (
        arg0: {
            method_824: () => {
                method_237: (arg0: unknown) => {
                    field_317: unknown;
                    field_318: unknown;
                    field_319: unknown;
                    field_321: unknown;
                    field_320: unknown;
                    field_322: unknown;
                };
                method_195: () => Texture2D;
            };
            method_249: () => unknown;
        },
        arg1: number,
        arg2: number
    ) => void;

    // 789 obf: bootstrap.nk._hyv
    method_2060: (arg0: number, arg1: class_73, arg2: number, arg3: number, arg4: unknown) => void;

    // 789 obf: bootstrap.nk._hyy
    method_2061: (arg0: number[], arg1: Float32Array, arg2: number) => void;

    // 789 obf: bootstrap.nk._hyz
    method_2062: (arg0: unknown, arg1?: unknown) => boolean;
}

// 789 obf: bootstrap.nk.a
// 789 obf: bootstrap.nk
export const MiniMap = (arg0: {
    // 789 obf: bootstrap._bj
    field_259: {
        method_188: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
        field_928: {
            method_1202: (arg0: unknown, arg1: number, arg2: number) => void;
            field_1297: unknown;
            method_1199: (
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
            method_870: () => void;
            field_1298: unknown;
            method_1200: (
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
            method_1201: (
                arg0: Float32Array,
                arg1: Float32Array,
                arg2: number,
                arg3: unknown,
                arg4: unknown,
                arg5: number,
                arg6: boolean
            ) => void;
            method_1192: (arg0: number[], arg1: unknown, arg2: unknown, arg3: boolean) => void;
            method_1197: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown, arg6: boolean) => void;
        };
        bindOnscreenFramebuffer: (arg0: { method_518: () => unknown; method_166: () => void; method_167: () => void } | null) => void;
        method_248: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        method_193: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        gl: WebGLRenderingContext;
        method_642: () => void;
        method_641: () => void;
        method_512: () => void;
        method_510: () => void;
    };
    // 789 obf: bootstrap._ih
    field_1523: typeof ConfigProvider;
    // 789 obf: bootstrap._hyc
    field_2209: number;
    // 789 obf: bootstrap._hye
    field_2210: number;
}) => {
    let method_7686: (arg0: number) => void;
    let method_7688: (arg0: World, arg1: CoordFine) => void;
    let method_7689: (
        arg0: {
            // 789 obf: bootstrap._udf
            method_1899: (
                arg0: number,
                arg1: number
            ) => {
                method_2047: () => {
                    method_1399: () => number;
                    method_2048: (arg0: unknown, arg1: unknown, arg2: number | undefined) => unknown;
                    method_1266: () => unknown;
                    method_1403: () => boolean;
                };
                method_2049: () => {
                    method_1399: () => number;
                    method_2048: (arg0: unknown, arg1: unknown) => unknown;
                    method_1266: () => unknown;
                };
                method_2050: () => boolean;
                method_1907: () => LocationLoader;
                locationContainers: { field_2213: unknown }[][];
                method_2052: (
                    arg0: number,
                    arg1: number
                ) => { method_1403: () => boolean; method_1399: () => number; method_1266: () => unknown };
            };

            // 789 obf: bootstrap._udh
            method_1436: () => { method_2046: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown };
        },
        arg1: CoordFine | undefined,
        arg2: CoordFine
    ) => true | undefined;
    let method_7693: (
        arg0: World,
        arg1: {
            // 789 obf: bootstrap._gsz
            field_117: number[];
        },
        arg2: number,
        arg3: number,
        arg4?: (
            arg0: MiniMap,
            arg1: {
                // 789 obf: bootstrap._gsz
                field_117: number[];
            }
        ) => void
    ) => void;
    let var5: (arg0: unknown, arg1: number, arg2: number) => undefined;
    let var6: (
        arg0: {
            // 789 obf: bootstrap._eif
            getWidth: () => unknown;

            // 789 obf: bootstrap._eih
            getHeight: () => unknown;
        },
        arg1: number,
        arg2: number
    ) => void;
    let method_7694: (
        arg0: {
            // 789 obf: bootstrap._qdg
            field_1921: number[];
            // 789 obf: bootstrap._svu
            field_1925: unknown;
            // 789 obf: bootstrap._svq
            field_1922: unknown;
            // 789 obf: bootstrap._svs
            field_1923: unknown[];
            // 789 obf: bootstrap._svt
            field_1924: number[];
        },
        arg1: number,
        arg2: number
    ) => void;

    const var8 = 1;
    const var9 = 512;
    const var10 = false;
    const var11 = true;
    const var12 = true;
    const var13 = true;
    const var14 = {
        field_847: 0,
        field_848: 0,
        b: 0,
        a: 0
    };
    const var15 = true;
    const var16 = true;
    const var17 = false;
    const var18 = false;
    const var19 = false;
    const var20 = false;
    const var21 = true;
    let var22: {
        // 789 obf: bootstrap._lyp
        method_188: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
        // 789 obf: bootstrap._lxa
        field_928: {
            method_1202: (arg0: unknown, arg1: number, arg2: number) => void;
            field_1297: unknown;
            method_1199: (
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
            method_870: () => void;
            field_1298: unknown;
            method_1200: (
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
            method_1201: (
                arg0: Float32Array,
                arg1: Float32Array,
                arg2: number,
                arg3: unknown,
                arg4: unknown,
                arg5: number,
                arg6: boolean
            ) => void;
            method_1192: (arg0: number[], arg1: unknown, arg2: unknown, arg3: boolean) => void;
            method_1197: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown, arg6: boolean) => void;
        };

        // 789 obf: bootstrap._lyt
        bindOnscreenFramebuffer: (arg0: { method_518: () => unknown; method_166: () => void; method_167: () => void } | null) => void;

        // 789 obf: bootstrap._lxm
        method_248: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

        // 789 obf: bootstrap._lxt
        method_193: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        // 789 obf: bootstrap.gl
        gl: WebGLRenderingContext;

        // 789 obf: bootstrap._lyg
        method_642: () => void;

        // 789 obf: bootstrap._lyh
        method_641: () => void;

        // 789 obf: bootstrap._lyc
        method_512: () => void;

        // 789 obf: bootstrap._lyd
        method_510: () => void;
    };
    let var23: typeof ConfigProvider;
    let var24: number;
    let var25: number;
    let var26: number;
    let var27: number;
    let var28: Framebuffer;

    let var29: CoordFine | undefined = undefined;
    let var30: CoordFine | undefined = undefined;
    let var31: number;
    let var32: number;
    let var33: number;
    let var34: number;
    let var35: number;
    let var36: number;
    let var37: number;
    let var38: number;
    let var39: number;
    let var40: Framebuffer | undefined = undefined;
    let var41: number;
    let var42 = true;
    let var43 = false;

    const var44 = false;
    const var45 = new Array<{ field_2216: unknown; field_1974: number; field_1975: number }>();
    const var46 = new Array<{ field_1974: number; field_1975: number; field_2216: unknown }>();
    let var47: Framebuffer;
    const var48 = {
        field_2217: 4,

        // 789 obf: bootstrap.nk._hxy
        method_2053() {
            return var28.method_518();
        },

        // 789 obf: bootstrap.nk._hxz
        method_2054(): void {
            method_7686(var24);
        },

        // 789 obf: bootstrap.nk._hyb
        method_2055() {
            return var47.method_518();
        }
    } as MiniMap;
    const var49 = new (CoordFine as typeof CoordFine & (new () => unknown))();
    let var50 = 0;
    const var51 = new ViewTransforms(mat4.method_369(), mat4.method_369(), vec3.create(), vec3.create());
    const var52 = mat4.method_369();
    const var53 = mat4.method_369();
    const var54 = new ViewCamera();
    const var55 = new Float32Array(3);
    const var56 = new Float32Array(3);
    const var57 = quat4.create();
    const var58 = new Float32Array(4);
    const var59 = mat4.create();
    const var60 = {
        x: 0,
        y: 0
    };
    const var61 = new Array<number>(0);
    const var62 = new Float32Array([1, 0, 0]);
    const var63 = new Float32Array([0, 0, 1]);
    const method_7685 = (arg0: number, arg1: number): number => {
        let var1 = Math.ceil(Math.max(arg0, arg1) / (MapConstants.field_112 * var48.field_2217));
        var1 = Math.ceil(Math.sqrt(var1 * var1 + var1 * var1));
        return var1 + 1;
    };
    const var65 = new Array<
        { field_2211: number; field_2215: { field_2216: number; field_1974: number; field_1975: number }[] } | undefined
    >();
    const var66 = new Array<
        { squareX: number; squareZ: number; field_2215: { field_2216: number; field_1974: number; field_1975: number }[] } | undefined
    >();
    if (arg0.field_259 !== undefined && arg0.field_1523 !== undefined && arg0.field_2209 !== undefined && arg0.field_2210 !== undefined) {
        var22 = arg0.field_259;
        var23 = arg0.field_1523;
        var26 = arg0.field_2209;
        var27 = arg0.field_2210;
        var24 = method_7685(var26, var27);
        var25 = var24 * MapConstants.field_112 * var48.field_2217;
        var41 = var25;
        var28 = var22.method_188(var25, var25, true, false, false);
        var28.method_166();
        var47 = var22.method_188(var26, var27, true, true, false);
        var47.method_166();
    } else {
        throw new Error('707 ');
    }

    // 789 obf: bootstrap.nk._jc
    var48.method_135 = (): void => {
        var28.method_167();
        var47.method_167();
        if (var40 !== undefined) {
            var40.method_167();
        }
    };

    // 789 obf: bootstrap.nk._hyf
    Object.defineProperty(var48, 'method_2056', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (arg0: number, arg1: number) => {
            if (arg0 === var26 && arg1 === var27) {
                return;
            }
            var51.method_936();
            var26 = arg0;
            var27 = arg1;
            var47.method_167();
            var47 = var22.method_188(var26, var27, true, true, false);
            var47.method_166();
            const var1_2 = method_7685(var26, var27);
            if (var1_2 !== var24) {
                method_7686(var1_2);
            }
        }
    });

    // 789 obf: bootstrap.nk._it
    Object.defineProperty(var48, 'mainDraw', {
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
                    // 789 obf: bootstrap._gsz
                    field_117: number[];
                }
            ) => void
        ) => {
            if (!(var49 as { method_41: (arg0: CoordFine) => unknown }).method_41(arg1)) {
                var51.method_936();
            }
            (
                var49 as {
                    set: (arg0: CoordFine) => void;
                }
            ).set(arg1);
            var50 = arg2;
            if (var29 !== undefined) {
                const var1_2 = Math.abs(arg1.field_117[0] - var29.field_117[0]);
                const var2_2 = Math.abs(arg1.field_117[2] - var29.field_117[2]);
                if (arg1.level !== var29.level || var1_2 > MapConstants.field_113 || var2_2 > MapConstants.field_113 || var29.level !== arg1.level) {
                    method_7686(var24);
                }
            }
            if (var30 !== undefined) {
                const var3_2 = Math.abs(arg1.field_117[0] - var30.field_117[0]) / MapConstants.field_101;
                const var4_2 = Math.abs(arg1.field_117[2] - var30.field_117[2]) / MapConstants.field_101;
                if (var3_2 > MapSquareConstants.field_2207 || var4_2 > MapSquareConstants.field_2207) {
                    var43 = true;
                }
            }
            if (var42) {
                method_7688(arg0, arg1);
            }
            if (var29 !== undefined) {
                if (var43) {
                    (
                        method_7689 as ((arg0_2: typeof arg0, arg1_2: typeof var29, arg2: typeof arg1) => boolean | undefined) &
                            typeof method_7689
                    )(arg0, var29, arg1);
                }
                (
                    method_7693 as ((arg0_2: typeof arg0, arg1_2: typeof arg1, arg2: number, arg3: number, arg4_2: typeof arg4) => void) &
                        typeof method_7693
                )(arg0, arg1, arg2, arg3, arg4);
            }
            var22.field_928.method_1202(var22.field_928.field_1297, -1, -1);
            return var47.method_518();
        }
    });
    method_7686 = (arg0: number): void => {
        var24 = arg0;
        if (!var42) {
            var41 = var25;
            if (var40 !== undefined) {
                var40.method_167();
            }
            var40 = var28;
        }
        var25 = var24 * MapConstants.field_112 * var48.field_2217;
        var28 = var22.method_188(var25, var25, true, false, false);
        var28.method_166();
        var42 = true;
    };

    const method_7687 = (arg0: unknown, arg1: CoordFine | undefined): void => {
        mat4.ortho(-var31 / 2, var31 / 2, -var31 / 2, var31 / 2, MapConstants.field_101, MapConstants.field_113, var51.projectionMatrix);
        mat4.ortho(-var31 / 2, var31 / 2, var31 / 2, -var31 / 2, MapConstants.field_101, MapConstants.field_113, var52);
        quat4.method_567(var62, -Math.PI / 2, var57);
        var54.setOrientation(var57);
        var54.setPosition(arg1!.field_117);
        var54.getViewMatrix(var51.field_943);
        var54.method_563(var51.field_944);
        var22.bindOnscreenFramebuffer(var28);
        var22.method_248(0, 0, var25, var25);
        var22.method_193(0, 0, var25, var25);
    };

    method_7688 = (arg0: World, arg1: CoordFine) => {
        let var1: number;
        let var2: number;

        const var3 = arg0.method_1902();
        if (var3 === null) {
            return;
        }
        for (let var4 = 0; var4 < var3.length; var4++) {
            const var5: MapElementType = var23.method_1493(Js5ConfigGroup_.field_506.field_480, var3[var4].field_1980) as MapElementType;
            if (var5 === null) {
                return;
            }
        }
        arg1.field_117[1] += MapConstants.field_113 / 2;
        arg1 = CoordFine(arg1);
        const var6 = var24;
        const var7 = var33;
        const var8 = var37;
        var31 = var24 * MapConstants.field_113;
        var32 = (arg1.field_117[2] + var31 / 2) / MapConstants.field_101;
        var33 = Math.floor(var32 / MapConstants.field_112);
        var34 = (arg1.field_117[2] - var31 / 2) / MapConstants.field_101;
        var35 = Math.floor(var34 / MapConstants.field_112);
        var36 = (arg1.field_117[0] + var31 / 2) / MapConstants.field_101;
        var37 = Math.floor(var36 / MapConstants.field_112);
        var38 = (arg1.field_117[0] - var31 / 2) / MapConstants.field_101;
        var39 = Math.floor(var38 / MapConstants.field_112);
        arg1.field_117[0] = (var39 + var24 / 2) * MapConstants.field_113;
        arg1.field_117[2] = (var35 + var24 / 2) * MapConstants.field_113;
        method_7687(arg0, arg1);
        var22.gl.clearColor(var14.field_847, var14.field_848, var14.b, var14.a);
        var22.gl.clear(var22.gl.COLOR_BUFFER_BIT | var22.gl.DEPTH_BUFFER_BIT);
        if (var40 !== undefined) {
            const var9 = ((arg1.field_117[0] - var29!.field_117[0]) / MapConstants.field_101) * var48.field_2217;
            const var10 = ((var29!.field_117[2] - arg1.field_117[2]) / MapConstants.field_101) * var48.field_2217;
            const var11 = var25 / 2 - var41 / 2 - var9;
            const var12 = var25 / 2 - var41 / 2 - var10;
            const var13 = var25 / 2 + var41 / 2 - var9;
            const var14_2 = var25 / 2 + var41 / 2 - var10;
            var22.field_928.method_1199(
                var11,
                var12,
                var13,
                var14_2,
                0xffffffff,
                0,
                0,
                1,
                1,
                var40.method_518(),
                true,
                0,
                var25 / 2,
                var25 / 2
            );
            var22.field_928.method_870();
            var22.gl.clear(var22.gl.DEPTH_BUFFER_BIT);
        }
        if (var6 !== var24 || var7 !== var33 || var8 !== var37 || var42) {
            var1 = arg1.field_117[0] / MapConstants.field_113;
            var2 = arg1.field_117[2] / MapConstants.field_113;
            (var66.push.apply as ((arg0: typeof var66, arg1: typeof var65) => number) & typeof var66.push.apply)(var66, var65);
            var65.length = 0;
            for (let var15 = var39; var15 < var37; var15++) {
                for (let var16 = var35; var16 < var33; var16++) {
                    let var17:
                        | {
                              // 789 obf: bootstrap.level
                              level: unknown;
                              // 789 obf: bootstrap._ctn
                              squareX: number;
                              // 789 obf: bootstrap._ctp
                              squareZ: number;
                              // 789 obf: bootstrap._hyh
                              field_2211: number;
                              // 789 obf: bootstrap._hyi
                              field_2212: number;
                              // 789 obf: bootstrap._hyk
                              field_2215: { field_2216: number; field_1974: number; field_1975: number }[];
                          }
                        | undefined = undefined;
                    for (let var18 = 0; var18 != var66.length; ++var18) {
                        if (var66[var18]!.squareX === var15 && var66[var18]!.squareZ === var16 && !var42) {
                            var17 = var66[var18] as
                                | {
                                      // 789 obf: bootstrap.level
                                      level: unknown;
                                      // 789 obf: bootstrap._ctn
                                      squareX: number;
                                      // 789 obf: bootstrap._ctp
                                      squareZ: number;
                                      // 789 obf: bootstrap._hyh
                                      field_2211: number;
                                      // 789 obf: bootstrap._hyi
                                      field_2212: number;
                                      // 789 obf: bootstrap._hyk
                                      field_2215: { field_2216: number; field_1974: number; field_1975: number }[];
                                  }
                                | undefined;
                            break;
                        }
                    }
                    if (var17 === undefined) {
                        var17 = {
                            level: arg1.level,
                            squareX: var15,
                            squareZ: var16,
                            field_2211: LODLevel.field_1405,
                            field_2212: LODLevel.field_1405,
                            field_2215: new Array<{ field_2216: number; field_1974: number; field_1975: number }>()
                        };
                    }
                    var65.push(var17);
                }
            }
            var66.length = 0;
            (
                var65.sort as ((
                    arg0: (
                        arg0: {
                            // 789 obf: bootstrap._ctn
                            squareX: number;
                            // 789 obf: bootstrap._ctp
                            squareZ: number;
                            // 789 obf: bootstrap._hyh
                            field_2211: number;
                            // 789 obf: bootstrap._hyi
                            field_2212: number;
                        },
                        arg1: {
                            // 789 obf: bootstrap._ctn
                            squareX: number;
                            // 789 obf: bootstrap._ctp
                            squareZ: number;
                            // 789 obf: bootstrap._hyh
                            field_2211: number;
                            // 789 obf: bootstrap._hyi
                            field_2212: number;
                        }
                    ) => number
                ) => ({ field_2211: number; field_2215: { field_2216: number; field_1974: number; field_1975: number }[] } | undefined)[]) &
                    typeof var65.sort
            )((arg0, arg1): number => {
                const var1_2 = Math.abs(arg0.squareX - var1) + Math.abs(arg0.squareZ - var2);
                const var2_2 = Math.abs(arg1.squareX - var1) + Math.abs(arg1.squareZ - var2);
                const var3 = (LODLevel.field_1405 - arg0.field_2211) * LODLevel.field_1405 + (LODLevel.field_1405 - arg0.field_2212);
                const var4 = (LODLevel.field_1405 - arg1.field_2211) * LODLevel.field_1405 + (LODLevel.field_1405 - arg1.field_2212);
                return (var3 - var4) * var24 + (var1_2 - var2_2);
            });
        }
        for (let var19 = 0; var19 != var65.length; ++var19) {
            var65[var19]!.field_2211 = LODLevel.field_1405;
        }
        var45.length = 0;
        for (let var20 = 0; var20 < var3.length; var20++) {
            const var21 = var3[var20].field_121;
            if (var21.level !== arg1.level) {
                continue;
            }
            let var22_2 = false;
            if (var21.x >= var38 && var21.x <= var36 && var21.field_118 >= var34 && var21.field_118 <= var32 && arg0.method_1899(Math.floor(var21.x / MapConstants.field_112), Math.floor(var21.field_118 / MapConstants.field_112)) !== undefined) {
                var22_2 = true;
            } else {
                const var23_2: MapElementType = var23.method_1493(
                    Js5ConfigGroup_.field_506.field_480,
                    var3[var20].field_1980
                ) as MapElementType;
                const var24_2 = var23_2.method_1883();
                if (var24_2 !== undefined) {
                    if (var21.x + var24_2.field_1930 < var38 || var21.x + var24_2.field_1929 > var36 || var21.field_118 + var24_2.field_1932 < var34 || var21.field_118 + var24_2.field_1929 > var32) {
                        continue;
                    }
                    var22_2 = true;
                }
            }
            if (var22_2) {
                var45.push({
                    field_2216: var3[var20].field_1980,
                    field_1974: var21.x * MapConstants.field_101,
                    field_1975: var21.field_118 * MapConstants.field_101
                });
            }
        }
        var42 = false;
        var43 = true;
        if (var29 === undefined) {
            var29 = CoordFine(arg1);
        } else {
            var29.set(arg1);
        }
    };

    method_7689 = (arg0, arg1: CoordFine | undefined, arg2) => {
        if (ShaderManager.isPreloadingShaders() || ShaderManager.isShaderDeferred()) {
            return true;
        }
        method_7687(arg0, var29);
        const var1 = EffectManager.method_715();
        (
            EffectManager.method_716 as ((arg0: null) => void) & typeof EffectManager.method_716 as ((arg0: unknown) => void) &
                (((arg0: null) => void) & typeof EffectManager.method_716)
        )(EffectManager.method_714());
        const var2 = var1!.method_708();
        var1!.method_710();
        var22.field_928.method_1202(var22.field_928.field_1298, var25, var25);
        var43 = var65.length > var8;
        var46.length = 0;
        var46.push.apply(var46, var45);
        for (let var3 = 0; var3 < Math.min(var65.length, var8); ++var3) {
            const var4 = var65.shift();
            if (
                !method_7691(
                    arg0,
                    var4 as
                        | {
                              // 789 obf: bootstrap._ctn
                              squareX: number;
                              // 789 obf: bootstrap._ctp
                              squareZ: number;
                              // 789 obf: bootstrap._hyh
                              field_2211: number;
                              // 789 obf: bootstrap._hyi
                              field_2212: number;
                              // 789 obf: bootstrap._hyo
                              field_2214: Int8Array;
                              // 789 obf: bootstrap._hyk
                              field_2215: { field_2216: number; field_1974: number; field_1975: number }[];
                          }
                        | undefined,
                    arg1
                )
            ) {
                var43 = true;
                var65.push(var4);
            } else {
                (var66.push as ((arg0: typeof var4) => number) & typeof var66.push)(var4);
            }
        }
        for (let var5 = 0; var5 < var65.length; ++var5) {
            if (var65[var5]!.field_2215 !== undefined) {
                var46.push.apply(var46, var65[var5]!.field_2215);
            }
        }
        for (let var6 = 0; var6 < var66.length; ++var6) {
            if (var66[var6]!.field_2215 !== undefined) {
                var46.push.apply(var46, var66[var6]!.field_2215);
            }
        }
        var22.field_928.method_870();
        var22.bindOnscreenFramebuffer(null);
        if (var2) {
            var1!.method_709();
        }
        EffectManager.method_716(var1!);
        if (!var43) {
            if (var30 === undefined) {
                var30 = CoordFine(arg2);
            } else {
                var30.set(arg2);
            }
        }
    };

    const method_7690 = (arg0: number, arg1: number): void => {
        (var65.push.apply as ((arg0: typeof var65, arg1: typeof var66) => number) & typeof var65.push.apply)(var65, var66);
        var66.length = 0;
        for (let var1 = 0; var1 < var65.length; ++var1) {
            const var2 = var65[var1];
            if (Math.abs((var2 as typeof var2 & { squareX: number }).squareX - arg0) + Math.abs((var2 as typeof var2 & { squareZ: number }).squareZ - arg1) <= 1) {
                (var2 as typeof var2 & { field_2212: number }).field_2212 = LODLevel.field_1405;
                if ((var2 as typeof var2 & { field_2214: unknown }).field_2214 !== undefined) {
                    for (let var3 = 0; var3 != (var2 as typeof var2 & { field_2214: { length: number } }).field_2214.length; ++var3) {
                        (var2 as typeof var2 & { field_2214: number[] }).field_2214[var3] = LODLevel.field_1405;
                    }
                }
            }
        }
    };

    const method_7691 = (
        arg0: {
            // 789 obf: bootstrap._udf
            method_1899: (
                arg0: number,
                arg1: number
            ) => {
                method_2047: () => {
                    method_1399: () => number;
                    method_2048: (arg0: unknown, arg1: unknown, arg2: number | undefined) => unknown;
                    method_1266: () => unknown;
                    method_1403: () => boolean;
                };
                method_2049: () => {
                    method_1399: () => number;
                    method_2048: (arg0: unknown, arg1: unknown) => unknown;
                    method_1266: () => unknown;
                };
                method_2050: () => boolean;
                method_1907: () => { method_2051: () => boolean; method_1935: () => unknown };
                locationContainers: { field_2213: unknown }[][];
                method_2052: (
                    arg0: number,
                    arg1: number
                ) => { method_1403: () => boolean; method_1399: () => number; method_1266: () => unknown };
            };

            // 789 obf: bootstrap._udh
            method_1436: () => { method_2046: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown };
        },
        arg1:
            | {
                  // 789 obf: bootstrap._ctn
                  squareX: number;
                  // 789 obf: bootstrap._ctp
                  squareZ: number;
                  // 789 obf: bootstrap._hyh
                  field_2211: number;
                  // 789 obf: bootstrap._hyi
                  field_2212: number;
                  // 789 obf: bootstrap._hyo
                  field_2214: Int8Array;
                  // 789 obf: bootstrap._hyk
                  field_2215: { field_2216: number; field_1974: number; field_1975: number }[];
              }
            | undefined,
        arg2: CoordFine | undefined
    ): boolean => {
        let var1: {
            method_1399: () => number;
            method_2048: (arg0: unknown, arg1: unknown, arg2: number | undefined) => unknown;
            method_1266: () => unknown;
            method_1403: () => boolean;
        };

        let var2 = true;
        const var3 = arg1!.squareX;
        const var4 = arg1!.squareZ;
        const var5 = arg0.method_1899(var3, var4);
        if (var5 === undefined) {
            return false;
        }
        {
            var1 = var5.method_2047();
            if (var1 !== null) {
                const var6 = arg1!.field_2211 > var1.method_1399();
                if (var6) {
                    var22.method_642();
                    var1.method_2048(var51, (var1.method_1266() as { method_1949: () => unknown }).method_1949(), undefined);
                    var22.method_641();
                    arg1!.field_2211 = var1.method_1399();
                    method_7690(var3, var4);
                }
                if (!var1.method_1403()) {
                    var2 = false;
                }
            } else {
                return false;
            }
        }
        {
            if (arg1!.field_2211 < LODLevel.field_1405) {
                const var7 = var5.method_2049();
                if (var7 !== null) {
                    if (arg1!.field_2212 > var7.method_1399()) {
                        var22.method_512();
                        var7.method_2048(var51, (var7.method_1266() as { method_1949: () => unknown }).method_1949());
                        var22.method_510();
                        arg1!.field_2212 = var7.method_1399();
                        if (arg1!.field_2214 !== undefined) {
                            for (let var8 = 0; var8 != arg1!.field_2214.length; ++var8) {
                                arg1!.field_2214[var8] = LODLevel.field_1405;
                            }
                        }
                    }
                    if (arg1!.field_2212 === LODLevel.field_1405 || !var1.method_1403()) {
                        var2 = false;
                    }
                } else if (var5.method_2050()) {
                    var2 = false;
                }
            }
        }
        {
            if (arg1!.field_2211 < LODLevel.field_1405 && arg1!.field_2211 <= LODConstants.method_1977()) {
                const var9_2 = arg0.method_1436();
                const var10 = var5.method_1907();
                arg1!.field_2215.length = 0;
                if (var5.locationContainers !== null) {
                    for (let var11 = 0; var11 < var5.locationContainers.length; var11++) {
                        for (let var12 = 0; var12 < var5.locationContainers[var11].length; var12++) {
                            if (var5.locationContainers[var11][var12] === null) {
                                return false;
                            }
                            if ((var5.locationContainers[var11][var12].field_2213 as { length: number }).length > 0) {
                                if (!method_7692(var5.locationContainers[var11][var12].field_2213 as { field_2010: { method_1943: () => number }; field_2218: { x: number; field_118: number }; }[], arg1, var3, var4, var9_2)) {
                                    return false;
                                }
                            }
                        }
                    }
                }
                if (var10 === null) {
                    return false;
                }
                if (!var10.method_2051()) {
                    return false;
                }
                const var13 = var10.method_1935();
                if (var13 === null) {
                    return false;
                }
                if (arg1!.field_2214 === undefined) {
                    arg1!.field_2214 = new Int8Array(MapConstants.field_112 * MapConstants.field_112);
                    for (let var14 = 0; var14 != arg1!.field_2214.length; ++var14) {
                        arg1!.field_2214[var14] = LODLevel.field_1405;
                    }
                }
                let var15 = 0;
                for (let var16 = 0; var16 < (var13 as typeof var13 & { length: number }).length; var16++) {
                    const var17 = (var13 as typeof var13 & unknown[])[var16];
                    const var18 = (var17 as { x: number }).x + var3 * MapConstants.field_112;
                    const var19 = (var17 as { field_118: number }).field_118 + var4 * MapConstants.field_112;
                    const var20 = (var17 as { field_2010: { method_1943: () => number } }).field_2010.method_1943();
                    if (var20 !== -1) {
                        const var21_2 = (var17 as { x: number }).x + var3 * MapConstants.field_112;
                        const var22_2 = (var17 as { field_118: number }).field_118 + var4 * MapConstants.field_112;
                        if (var21_2 >= var38 && var21_2 <= var36 && var22_2 >= var34 && var22_2 <= var32 && (var17 as { level: number }).level === arg2!.level) {
                            arg1!.field_2215.push({
                                field_2216: var20,
                                field_1974: var21_2 * MapConstants.field_101,
                                field_1975: var22_2 * MapConstants.field_101
                            });
                        }
                    }
                    if (var21) {
                        if (var15 < var9) {
                            const var23_2 = var18 % MapConstants.field_112;
                            const var24 = var19 % MapConstants.field_112;
                            const var25 = var5.method_2052(var23_2, var24);
                            if (var25 !== undefined && var25 !== null) {
                                const var26 = var23_2 + var24 * MapConstants.field_112;
                                if (var25.method_1403()) {
                                    if (arg1!.field_2214[var26] > var25.method_1399()) {
                                        var22.method_512();
                                        const var27 = var25.method_1266();
                                        const var28 = (var27 as { method_436: () => unknown }).method_436();
                                        if (var28 !== undefined) {
                                            let var29 = (var27 as { method_1949: () => unknown }).method_1949();
                                            var15 += (var28 as typeof var28 & { length: number }).length;
                                            arg1!.field_2214[var26] = var25.method_1399();
                                            for (let var30 = 0; var30 < (var28 as typeof var28 & { length: number }).length; var30++) {
                                                var29 = (var27 as { method_1949: () => unknown }).method_1949();
                                                const var31 = (var28 as typeof var28 & { method_1952: () => unknown }[])[
                                                    var30
                                                ].method_1952();
                                                if (var31 !== undefined) {
                                                    if ((var31 as typeof var31 & { field_2219: unknown }).field_2219 !== undefined) {
                                                        const var32_2 = mat4.create();
                                                        (
                                                            mat4.set as ((
                                                                arg0: typeof var29,
                                                                arg1: typeof var32_2
                                                            ) => number[] | Float32Array<ArrayBufferLike>) &
                                                                typeof mat4.set
                                                        )(var29, var32_2);
                                                        if ((var31 as typeof var31 & { method_2063: () => unknown }).method_2063() === null) {
                                                            return false;
                                                        }
                                                        const var33 =
                                                            (
                                                                var31 as typeof var31 & {
                                                                    method_2063: () => { method_1940: (arg0: unknown) => number };
                                                                }
                                                            )
                                                                .method_2063()
                                                                .method_1940((var31 as typeof var31 & { angle: unknown }).angle) *
                                                            MapConstants.field_101;
                                                        const var34_2 =
                                                            (
                                                                var31 as typeof var31 & {
                                                                    method_2063: () => { method_1941: (arg0: unknown) => number };
                                                                }
                                                            )
                                                                .method_2063()
                                                                .method_1941((var31 as typeof var31 & { angle: unknown }).angle) *
                                                            MapConstants.field_101;
                                                        var32_2[12] +=
                                                            (var31 as typeof var31 & { field_2219: number }).field_2219 *
                                                                MapConstants.field_101 +
                                                            var33 / 2;
                                                        var32_2[14] +=
                                                            (var31 as typeof var31 & { field_2220: number }).field_2220 *
                                                                MapConstants.field_101 +
                                                            var34_2 / 2;
                                                        (
                                                            var31 as typeof var31 & {
                                                                method_2064: (
                                                                    arg0: number,
                                                                    arg1: Float32Array<ArrayBuffer>,
                                                                    arg2: Float32Array<ArrayBufferLike>,
                                                                    arg3: Float32Array<ArrayBufferLike>,
                                                                    arg4: number,
                                                                    arg5: unknown
                                                                ) => void;
                                                            }
                                                        ).method_2064(
                                                            0,
                                                            var32_2,
                                                            var51.field_943,
                                                            var51.projectionMatrix,
                                                            0,
                                                            (var49 as { level: unknown }).level
                                                        );
                                                        (
                                                            var31 as typeof var31 & {
                                                                method_2048: (
                                                                    arg0: ViewTransforms,
                                                                    arg1: Float32Array<ArrayBuffer>,
                                                                    arg2: number,
                                                                    arg3: number
                                                                ) => void;
                                                            }
                                                        ).method_2048(var51, var32_2, 0, 0);
                                                    } else {
                                                        (
                                                            var31 as typeof var31 & {
                                                                method_2064: (
                                                                    arg0: number,
                                                                    arg1: unknown,
                                                                    arg2: Float32Array<ArrayBufferLike>,
                                                                    arg3: Float32Array<ArrayBufferLike>,
                                                                    arg4: number,
                                                                    arg5: unknown
                                                                ) => void;
                                                            }
                                                        ).method_2064(
                                                            0,
                                                            var29,
                                                            var51.field_943,
                                                            var51.projectionMatrix,
                                                            0,
                                                            (var49 as { level: unknown }).level
                                                        );
                                                        (
                                                            var31 as typeof var31 & {
                                                                method_2048: (
                                                                    arg0: ViewTransforms,
                                                                    arg1: unknown,
                                                                    arg2: number,
                                                                    arg3: number
                                                                ) => void;
                                                            }
                                                        ).method_2048(var51, var29, 0, 0);
                                                    }
                                                }
                                            }
                                            if (var15 >= var9) {
                                                var2 = false;
                                            }
                                        }
                                        var22.method_510();
                                    }
                                } else {
                                    var2 = false;
                                    var22.method_510();
                                }
                            } else {
                                var2 = false;
                            }
                        } else {
                            var2 = false;
                        }
                    } else {
                        if ((var17 as { level: number }).level !== arg2!.level || !var9_2.method_2046(arg2!.level, (var17 as { level: unknown }).level, var18, var19)) {
                            continue;
                        }
                        const var35 = (var17 as { field_2010: { method_1936: () => number } }).field_2010.method_1936();
                        if (var35 !== -1) {
                            const var36_2 = var23.method_1493(Js5ConfigGroup_.field_504.field_480, var35);
                            if (var36_2 === null) {
                                var2 = false;
                            }
                            let var37 = 0;
                            if ((var17 as { field_2010: { method_1937: () => unknown } }).field_2010.method_1937()) {
                                var37 =
                                    ((var17 as { angle: number }).angle +
                                        (var17 as { field_2010: { method_1938: () => number } }).field_2010.method_1938()) &
                                    3;
                            }
                            const var38_2 = (
                                var36_2 as {
                                    method_1889: (
                                        arg0: {
                                            // 789 obf: bootstrap._lyp
                                            method_188: (
                                                arg0: number,
                                                arg1: number,
                                                arg2: boolean,
                                                arg3: boolean,
                                                arg4: boolean
                                            ) => Framebuffer;
                                            // 789 obf: bootstrap._lxa
                                            field_928: {
                                                method_1202: (arg0: unknown, arg1: number, arg2: number) => void;
                                                field_1297: unknown;
                                                method_1199: (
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
                                                method_870: () => void;
                                                field_1298: unknown;
                                                method_1200: (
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
                                                method_1201: (
                                                    arg0: Float32Array,
                                                    arg1: Float32Array,
                                                    arg2: number,
                                                    arg3: unknown,
                                                    arg4: unknown,
                                                    arg5: number,
                                                    arg6: boolean
                                                ) => void;
                                                method_1192: (arg0: number[], arg1: unknown, arg2: unknown, arg3: boolean) => void;
                                                method_1197: (
                                                    arg0: number,
                                                    arg1: number,
                                                    arg2: number,
                                                    arg3: number,
                                                    arg4: number,
                                                    arg5: unknown,
                                                    arg6: boolean
                                                ) => void;
                                            };

                                            // 789 obf: bootstrap._lyt
                                            bindOnscreenFramebuffer: (
                                                arg0: { method_518: () => unknown; method_166: () => void; method_167: () => void } | null
                                            ) => void;

                                            // 789 obf: bootstrap._lxm
                                            method_248: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

                                            // 789 obf: bootstrap._lxt
                                            method_193: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                                            // 789 obf: bootstrap.gl
                                            gl: WebGLRenderingContext;

                                            // 789 obf: bootstrap._lyg
                                            method_642: () => void;

                                            // 789 obf: bootstrap._lyh
                                            method_641: () => void;

                                            // 789 obf: bootstrap._lyc
                                            method_512: () => void;

                                            // 789 obf: bootstrap._lyd
                                            method_510: () => void;
                                        },
                                        arg1: number,
                                        arg2: unknown
                                    ) => unknown;
                                }
                            ).method_1889(var22, var37, (var17 as { field_2010: { method_1939: () => unknown } }).field_2010.method_1939());
                            if (var38_2 === null) {
                                var2 = false;
                            } else if (var38_2 !== undefined) {
                                let var39 = (var36_2 as { method_2000: () => number }).method_2000();
                                if (var39 === undefined || var39 === 0) {
                                    var39 = 0xffffffff;
                                } else {
                                    var39 = (var39 << 8) | 255;
                                }

                                var22.field_928.method_1200(
                                    var55,
                                    (var38_2 as typeof var38_2 & { getWidth: () => unknown }).getWidth(),
                                    (var38_2 as typeof var38_2 & { getHeight: () => unknown }).getHeight(),
                                    var52,
                                    var51.field_943,
                                    var39,
                                    0,
                                    0,
                                    1,
                                    1,
                                    var38_2,
                                    false
                                );
                            }
                        }
                    }
                    if ((var17 as { level: number }).level !== arg2!.level || !var9_2.method_2046(arg2!.level, (var17 as { level: unknown }).level, var18, var19)) {
                        continue;
                    }
                    if ((var17 as { field_2010: { method_1936: () => number } }).field_2010.method_1936() !== -1) {
                        continue;
                    }
                    var55[0] = var18 * MapConstants.field_101;
                    var55[2] = var19 * MapConstants.field_101;
                    let var40 = 0xffffffff;
                    if ((var17 as { field_2010: { method_1942: () => unknown } }).field_2010.method_1942()) {
                        var40 = 0xff0000ff;
                    }
                    if ((var17 as { field_2011: number }).field_2011 === LocShape.field_1941 || (var17 as { field_2011: number }).field_2011 === LocShape.field_1943) {
                        if ((var17 as { angle: number }).angle === 0) {
                            var56[0] = var55[0];
                            var56[2] = var55[2] + MapConstants.field_101;
                        } else if ((var17 as { angle: number }).angle === 1) {
                            var56[0] = var55[0] + MapConstants.field_101;
                            var56[2] = var55[2] = var55[2] + MapConstants.field_101;
                        } else if ((var17 as { angle: number }).angle === 2) {
                            var56[0] = var55[0] = var55[0] + MapConstants.field_101;
                            var56[2] = var55[2] + MapConstants.field_101;
                        } else if ((var17 as { angle: number }).angle === 3) {
                            var56[0] = var55[0] + MapConstants.field_101;
                            var56[2] = var55[2];
                        }

                        var22.field_928.method_1201(var55, var56, 1, var52, var51.field_943, var40, false);
                    }
                    if ((var17 as { field_2011: number }).field_2011 === LocShape.field_1944) {
                        if ((var17 as { angle: number }).angle === 0) {
                            var56[0] = var55[0];
                            var56[2] = var55[2];
                        } else if ((var17 as { angle: number }).angle === 1) {
                            var56[0] = var55[0] = var55[0] + MapConstants.field_101;
                            var56[2] = var55[2];
                        } else if ((var17 as { angle: number }).angle === 2) {
                            var56[0] = var55[0] = var55[0] + MapConstants.field_101;
                            var56[2] = var55[2] = var55[2] + MapConstants.field_101;
                        } else if ((var17 as { angle: number }).angle === 3) {
                            var56[0] = var55[0];
                            var56[2] = var55[2] = var55[2] + MapConstants.field_101;
                        }

                        var22.field_928.method_1201(var55, var56, 1, var52, var51.field_943, var40, false);
                    }
                    if ((var17 as { field_2011: number }).field_2011 === LocShape.field_1945) {
                        if ((var17 as { angle: number }).angle === 0 || (var17 as { angle: number }).angle === 2) {
                            var56[0] = var55[0] + MapConstants.field_101;
                            var56[2] = var55[2] + MapConstants.field_101;
                        } else {
                            var56[0] = var55[0] + MapConstants.field_101;
                            var56[2] = var55[2];
                            var55[2] += MapConstants.field_101;
                        }
                        var22.field_928.method_1201(var55, var56, 1, var52, var51.field_943, var40, false);
                    }
                }
            }
        }
        return var2;
    };

    const method_7692 = (
        arg0: { field_2010: { method_1943: () => number }; field_2218: { x: number; field_118: number } }[],
        arg1:
            | {
                  // 789 obf: bootstrap._hyk
                  field_2215: { field_2216: number; field_1974: number; field_1975: number }[];
              }
            | undefined,
        arg2?: number,
        arg3?: number,
        arg4?: { method_2046: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown },
        arg5?: unknown
    ): boolean => {
        for (let var1 = 0; var1 < arg0.length; var1++) {
            const var2 = arg0[var1];
            if (var2.field_2010 === null) {
                return false;
            }
            const var3 = var2.field_2010.method_1943();
            if (var3 !== -1) {
                const var4 = var2.field_2218.x;
                const var5 = var2.field_2218.field_118;
                if (var4 >= var38 && var4 <= var36 && var5 >= var34 && var5 <= var32) {
                    arg1!.field_2215.push({
                        field_2216: var3,
                        field_1974: var4 * MapConstants.field_101,
                        field_1975: var5 * MapConstants.field_101
                    });
                }
            }
        }
        return true;
    };

    method_7693 = (
        arg0: World,
        arg1,
        arg2: number,
        arg3: number,
        arg4?: (
            arg0: MiniMap,
            arg1: {
                // 789 obf: bootstrap._gsz
                field_117: number[];
            }
        ) => void
    ): void => {
        var22.bindOnscreenFramebuffer(var47);
        var22.method_248(0, 0, var26, var27);
        var22.method_193(0, 0, var26, var27);
        var22.gl.clearColor(0, 0, 0, 0);
        var22.gl.clear(var22.gl.COLOR_BUFFER_BIT | var22.gl.DEPTH_BUFFER_BIT);
        var22.field_928.method_1202(var22.field_928.field_1298, var26, var27);
        {
            const var1 = ((arg1.field_117[0] - var29!.field_117[0]) / MapConstants.field_101) * var48.field_2217;
            const var2 = ((var29!.field_117[2] - arg1.field_117[2]) / MapConstants.field_101) * var48.field_2217;
            const var3 = (var26 / 2 - var25 / 2 - var1) * arg3;
            const var4 = (var27 / 2 - var25 / 2 - var2) * arg3;
            const var5_2 = (var26 / 2 + var25 / 2 - var1) * arg3;
            const var6 = (var27 / 2 + var25 / 2 - var2) * arg3;
            {
                var22.field_928.method_1199(
                    var3,
                    var4,
                    var5_2,
                    var6,
                    0xffffffff,
                    0,
                    0,
                    1,
                    1,
                    var28.method_518(),
                    true,
                    -arg2,
                    var26 / 2,
                    var27 / 2
                );
            }
            const var7 = ((var26 / var48.field_2217) * MapConstants.field_101) / 2;
            const var8 = ((var27 / var48.field_2217) * MapConstants.field_101) / 2;
            mat4.ortho(-var7, var7, var8, -var8, MapConstants.field_101, MapConstants.field_113, var51.projectionMatrix);
            quat4.method_567(var62, -Math.PI / 2, var57);
            var54.setOrientation(var57);
            quat4.method_567(var63, arg2, var57);
            var54.rotate(var57);
            arg1.field_117[1] += MapConstants.field_113 / 2;
            var54.setPosition(arg1.field_117);
            var54.getViewMatrix(var51.field_943);
            var54.method_563(var51.field_944);
            const var9 = var26 * (MapConstants.field_101 * var48.field_2217);
            const var10 = var27 * (MapConstants.field_101 * var48.field_2217);
            const var11 = arg1.field_117[0] - var9;
            const var12 = arg1.field_117[0] + var9;
            const var13 = arg1.field_117[2] - var10;
            const var14 = arg1.field_117[2] + var10;
            for (let var15 = 0; var15 < var46.length; var15++) {
                const var16 = var46[var15];
                if (var16.field_1974 >= var11 && var16.field_1974 < var12) {
                    if (var16.field_1975 >= var13 && var16.field_1975 < var14) {
                        var5(
                            var16.field_2216,
                            var16.field_1974 + MapConstants.field_101 / 2,
                            var16.field_1975 + MapConstants.field_101 / 2
                        );
                    }
                }
            }
            {
                if (arg4 !== undefined) {
                    arg4(var48, arg1);
                }
            }
        }
        var22.field_928.method_870();
        var22.bindOnscreenFramebuffer(null);
    };

    var48.method_2057 = (arg0: unknown, arg1: number, arg2: number) => {
        const var1 = var23.method_1493(Js5ConfigGroup_.field_506.field_480, arg0);
        if (var1 === null || !(var1 as typeof var1 & { method_1880: () => unknown }).method_1880()) {
            return;
        }
        if ((var1 as typeof var1 & { method_1883: () => unknown }).method_1883() !== undefined && (var1 as typeof var1 & { method_1890: () => boolean }).method_1890() === true) {
            method_7694(
                (
                    var1 as typeof var1 & {
                        method_1883: () => {
                            // 789 obf: bootstrap._qdg
                            field_1921: number[];
                            // 789 obf: bootstrap._svu
                            field_1925: unknown;
                            // 789 obf: bootstrap._svq
                            field_1922: unknown;
                            // 789 obf: bootstrap._svs
                            field_1923: unknown[];
                            // 789 obf: bootstrap._svt
                            field_1924: number[];
                        };
                    }
                ).method_1883(),
                arg1,
                arg2
            );
            return;
        }
        const var2 = (
            var1 as typeof var1 & {
                method_1889: (arg0: {
                    // 789 obf: bootstrap._lyp
                    method_188: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
                    // 789 obf: bootstrap._lxa
                    field_928: {
                        method_1202: (arg0: unknown, arg1: number, arg2: number) => void;
                        field_1297: unknown;
                        method_1199: (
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
                        method_870: () => void;
                        field_1298: unknown;
                        method_1200: (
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
                        method_1201: (
                            arg0: Float32Array,
                            arg1: Float32Array,
                            arg2: number,
                            arg3: unknown,
                            arg4: unknown,
                            arg5: number,
                            arg6: boolean
                        ) => void;
                        method_1192: (arg0: number[], arg1: unknown, arg2: unknown, arg3: boolean) => void;
                        method_1197: (
                            arg0: number,
                            arg1: number,
                            arg2: number,
                            arg3: number,
                            arg4: number,
                            arg5: unknown,
                            arg6: boolean
                        ) => void;
                    };

                    // 789 obf: bootstrap._lyt
                    bindOnscreenFramebuffer: (
                        arg0: { method_518: () => unknown; method_166: () => void; method_167: () => void } | null
                    ) => void;

                    // 789 obf: bootstrap._lxm
                    method_248: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

                    // 789 obf: bootstrap._lxt
                    method_193: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                    // 789 obf: bootstrap.gl
                    gl: WebGLRenderingContext;

                    // 789 obf: bootstrap._lyg
                    method_642: () => void;

                    // 789 obf: bootstrap._lyh
                    method_641: () => void;

                    // 789 obf: bootstrap._lyc
                    method_512: () => void;

                    // 789 obf: bootstrap._lyd
                    method_510: () => void;
                }) => unknown;
            }
        ).method_1889(var22);
        if (var2 === undefined || var2 === null) {
            return;
        }
        (var6 as ((arg0: typeof var2, arg1: number, arg2: number) => void) & typeof var6)(var2, arg1, arg2);
    };
    var5 = var48.method_2057;
    var48.method_2058 = (arg0, arg1: number, arg2: number): void => {
        var55[0] = arg1;
        var55[2] = arg2;
        var22.field_928.method_1200(
            var55,
            arg0.getWidth(),
            arg0.getHeight(),
            var51.projectionMatrix,
            var51.field_943,
            0xffffffff,
            0,
            0,
            1,
            1,
            arg0,
            false
        );
    };
    var6 = var48.method_2058;
    var48.method_2059 = (arg0, arg1: number, arg2: number): void => {
        var55[0] = arg1;
        var55[2] = arg2;
        const var1 = arg0.method_824();
        const var2 = var1.method_237(arg0.method_249());
        var22.field_928.method_1200(
            var55,
            var2.field_317,
            var2.field_318,
            var51.projectionMatrix,
            var51.field_943,
            0xffffffff,
            var2.field_319,
            var2.field_321,
            var2.field_320,
            var2.field_322,
            var1.method_195(),
            false
        );
    };

    method_7694 = (arg0, arg1: number, arg2: number): void => {
        mat4.method_371(var51.projectionMatrix, var51.field_943, var59);
        var61.length = arg0.field_1921.length;
        for (let var1 = 0; var1 < var61.length; var1 += 2) {
            method_7695(arg0.field_1921[var1] + arg1, arg0.field_1921[var1 + 1] + arg2, var59);
            var61[var1] = var60.x;
            var61[var1 + 1] = var60.y;
        }
        var22.field_928.method_1192(var61, arg0.field_1925, arg0.field_1922, false);
        for (let var2 = 0; var2 < var61.length - 2; var2 += 2) {
            var22.field_928.method_1197(
                var61[var2],
                var61[var2 + 1],
                var61[var2 + 2],
                var61[var2 + 3],
                1,
                arg0.field_1923[arg0.field_1924[var2 / 2]],
                false
            );
        }
        var22.field_928.method_1197(
            var61[var61.length - 2],
            var61[var61.length - 1],
            var61[0],
            var61[1],
            1,
            arg0.field_1923[arg0.field_1924[var61.length / 2 - 1]],
            false
        );
    };

    const method_7695 = (arg0: number, arg1: number, arg2: Float32Array): void => {
        var58[0] = arg2[0] * arg0 + arg2[8] * arg1 + arg2[12];
        var58[1] = arg2[1] * arg0 + arg2[9] * arg1 + arg2[13];
        var58[3] = arg2[3] * arg0 + arg2[11] * arg1 + arg2[15];
        var60.x = ((var58[0] / var58[3] + 1) * var26) / 2;
        var60.y = ((var58[1] / var58[3] + 1) * var27) / 2;
    };

    // 789 obf: bootstrap.nk._hyv
    Object.defineProperty(var48, 'method_2060', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (
            arg0: number,
            arg1: {
                // 789 obf: bootstrap._stk
                method_824: () => {
                    method_237: (arg0: unknown) => { field_319: unknown; field_321: unknown; field_320: unknown; field_322: unknown };
                    method_195: () => unknown;
                };

                // 789 obf: bootstrap._stl
                method_249: () => unknown;
            },
            arg2: number,
            arg3: number,
            arg4: unknown
        ): void => {
            vec3.set(arg4 as unknown[], var55);
            var48.method_2061((var49 as { field_117: number[] }).field_117, var55, var50);
            const var1 = ((var26 / var48.field_2217) * MapConstants.field_101) / 2;
            const var2 = ((var27 / var48.field_2217) * MapConstants.field_101) / 2;
            const var3 = Math.atan(Math.abs(var55[2]) / Math.abs(var55[0]));
            const var4 = Math.atan(var2 / var1);
            let var5 = 0;
            let var6: number;
            if (var3 < var4) {
                var6 = var50 - arg0;
                var5 = var26 / 2;
            } else {
                var6 = Math.PI / 2 - var50 + arg0;
                var5 = var27 / 2;
            }
            let var7 = (var5 * Math.sin(Math.PI / 2)) / Math.sin(var6);
            var7 = Math.abs(var7);
            const var8 = var26 / 2 - arg2 / 2;
            const var9 = var27 / 2 - arg3 / 2 - var7 + arg3 / 2;
            const var10 = var26 / 2 + arg2 / 2;
            const var11 = var27 / 2 + arg3 / 2 - var7 + arg3 / 2;
            const var12 = arg1.method_824();
            const var13 = var12.method_237(arg1.method_249());
            var22.field_928.method_1199(
                var8,
                var9,
                var10,
                var11,
                0xffffffff,
                var13.field_319,
                var13.field_321,
                var13.field_320,
                var13.field_322,
                var12.method_195(),
                false,
                arg0 - var50,
                var26 / 2,
                var27 / 2
            );
        }
    });

    // 789 obf: bootstrap.nk._hyy
    var48.method_2061 = (arg0: number[], arg1: Float32Array, arg2: number): void => {
        const var1 = Math.sin(arg2);
        const var2 = Math.cos(arg2);
        arg1[0] -= arg0[0];
        arg1[2] -= arg0[2];
        const var3 = arg1[0] * var2 - arg1[2] * var1;
        const var4 = arg1[0] * var1 + arg1[2] * var2;
        arg1[0] = var3;
        arg1[2] = var4;
    };

    // 789 obf: bootstrap.nk._hyz
    var48.method_2062 = (arg0: unknown, arg1?: unknown): boolean => {
        vec3.set(arg0 as unknown[], var55);
        var48.method_2061((var49 as { field_117: number[] }).field_117, var55, var50);
        const var1 = ((var26 / var48.field_2217) * MapConstants.field_101) / 2;
        if (var55[0] > var1 || var55[0] < -var1) {
            return false;
        }
        const var2 = ((var27 / var48.field_2217) * MapConstants.field_101) / 2;
        if (var55[2] > var2 || var55[2] < -var2) {
            return false;
        }
        return true;
    };
    return var48;
};
