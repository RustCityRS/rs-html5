import type { Texture2D } from '../../../../hal/render/textures/Texture2D';
import type { MapSquare } from '../entities/MapSquare';
import type { class_11 } from '../../../../unidentified/class_11';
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

// 831 obf: bootstrap.lk
export interface MiniMap {
    // 831 obf: bootstrap.lk._ihq
    field_3464: number;

    // 831 obf: bootstrap.lk._ihw
    method_2863: () => unknown;

    // 831 obf: bootstrap.lk._ihy
    method_2864: () => void;

    // 831 obf: bootstrap.lk._ihz
    method_2865: () => unknown;

    // 831 obf: bootstrap.lk._je
    method_420: () => void;

    // 831 obf: bootstrap.lk._iig
    method_2866: (arg0: number, arg1: number) => undefined;

    // 831 obf: bootstrap.lk._iv
    mainDraw: (
        arg0: World,
        arg1: CoordFine,
        arg2: number,
        arg3: number,
        arg4: (
            arg0: {
                field_3464: number;
                method_2863: () => unknown;
                method_2864: () => void;
                method_2865: () => unknown;
                method_420: () => void;
                method_2866: (arg0: number, arg1: number) => undefined;
                mainDraw: (
                    arg0: {
                        method_2428: () => unknown[];
                        method_2425: (arg0: number, arg1: number) => MapSquare | undefined;
                        method_1679: () => { method_2859: unknown };
                    },
                    arg1: { level: unknown; field_1920: number[] },
                    arg2: number,
                    arg3: number,
                    arg4: unknown
                ) => unknown;
                method_2867: (arg0: unknown, arg1: number, arg2: number) => undefined;
                method_2868: (
                    arg0: {
                        // 831 obf: bootstrap.width
                        width: number;
                        // 831 obf: bootstrap.height
                        height: number;
                    },
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: number,
                    arg6: number
                ) => void;
                method_2869: (
                    arg0: { method_814: () => { method_791: unknown; method_767: unknown }; method_798: () => unknown },
                    arg1: number,
                    arg2: number
                ) => void;
                method_2870: (
                    arg0: number,
                    arg1: { method_814: () => { method_791: unknown; method_767: unknown }; method_798: () => unknown },
                    arg2: number,
                    arg3: number,
                    arg4: unknown
                ) => void;
                method_2871: (arg0: number[], arg1: Float32Array, arg2: number) => void;
                method_2872: (arg0: unknown, arg1?: unknown) => boolean;
            },
            arg1: {
                // 831 obf: bootstrap._gzb
                field_1920: number[];
            }
        ) => void
    ) => unknown;

    // 831 obf: bootstrap.lk._iir
    method_2867: (arg0: unknown, arg1: number, arg2: number) => undefined;

    // 831 obf: bootstrap.lk._iiv
    method_2868: (
        arg0: {
            // 831 obf: bootstrap.width
            width: number;
            // 831 obf: bootstrap.height
            height: number;
        },
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: number
    ) => void;

    // 831 obf: bootstrap.lk._iiw
    method_2869: (
        arg0: {
            method_814: () => {
                method_791: (arg0: unknown) => {
                    field_1260: unknown;
                    field_1261: unknown;
                    field_1094: unknown;
                    field_1095: unknown;
                    field_1096: unknown;
                    field_1097: unknown;
                };
                method_767: () => Texture2D;
            };
            method_798: () => unknown;
        },
        arg1: number,
        arg2: number
    ) => void;

    // 831 obf: bootstrap.lk._iix
    method_2870: (arg0: number, arg1: class_11, arg2: number, arg3: number, arg4: unknown) => void;

    // 831 obf: bootstrap.lk._iiz
    method_2871: (arg0: number[], arg1: Float32Array, arg2: number) => void;

    // 831 obf: bootstrap.lk._ija
    method_2872: (arg0: unknown, arg1?: unknown) => boolean;
}

// 831 obf: bootstrap.lk.a
// 831 obf: bootstrap.lk
export const MiniMap = (arg0: {
    // 831 obf: bootstrap._bh
    field_936: {
        method_450: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
        field_1543: {
            method_1079: (arg0: unknown, arg1: number, arg2: number) => void;
            field_1521: unknown;
            method_1074: (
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
            method_844: () => void;
            field_1522: unknown;
            method_1077: (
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
            method_1078: (
                arg0: Float32Array,
                arg1: Float32Array,
                arg2: number,
                arg3: unknown,
                arg4: unknown,
                arg5: number,
                arg6: boolean
            ) => void;
            method_1072: (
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
            method_1064: (arg0: number[], arg1: unknown, arg2: unknown, arg3: boolean) => void;
            method_1071: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown, arg6: boolean) => void;
        };
        bindOnscreenFramebuffer: (arg0: { method_451: () => unknown; method_417: () => void; method_418: () => void } | null) => void;
        method_452: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        method_766: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        gl: WebGLRenderingContext;
        method_565: () => void;
        method_564: () => void;
        method_479: () => void;
        method_478: () => void;
    };
    // 831 obf: bootstrap._il
    field_1946: typeof ConfigProvider;
    // 831 obf: bootstrap._iib
    field_3455: number;
    // 831 obf: bootstrap._iid
    field_3456: number;
    // 831 obf: bootstrap._iie
    field_3457: number;
}) => {
    let method_7893: (arg0: number) => void;
    let method_7895: (arg0: World, arg1: CoordFine) => void;
    let method_7896: (
        arg0: {
            // 831 obf: bootstrap._vda
            method_2425: (
                arg0: number,
                arg1: number
            ) => {
                method_2860: () => {
                    method_1643: () => number;
                    method_2590: (arg0: unknown, arg1: unknown, arg2: number | undefined) => unknown;
                    method_1290: () => unknown;
                    method_1647: () => boolean;
                };
                method_2861: () => {
                    method_1643: () => number;
                    method_2590: (arg0: unknown, arg1: unknown) => unknown;
                    method_1290: () => unknown;
                };
                method_2862: () => boolean;
                method_2435: () => LocationLoader;
                locationContainers: { field_3460: unknown }[][];
                method_2775: (
                    arg0: number,
                    arg1: number
                ) => { method_1647: () => boolean; method_1643: () => number; method_1290: () => unknown };
            };

            // 831 obf: bootstrap._vdd
            method_1679: () => { method_2859: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown };
        },
        arg1: CoordFine | undefined,
        arg2: CoordFine
    ) => true | undefined;
    let method_7900: (
        arg0: World,
        arg1: {
            // 831 obf: bootstrap._gzb
            field_1920: number[];
        },
        arg2: number,
        arg3: number,
        arg4?: (
            arg0: MiniMap,
            arg1: {
                // 831 obf: bootstrap._gzb
                field_1920: number[];
            }
        ) => void
    ) => void;
    let var5: (arg0: unknown, arg1: number, arg2: number) => undefined;
    let var6: (
        arg0: {
            // 831 obf: bootstrap.width
            width: number;
            // 831 obf: bootstrap.height
            height: number;
        },
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: number
    ) => void;
    let method_7901: (
        arg0: {
            // 831 obf: bootstrap._qui
            field_2858: number[];
            // 831 obf: bootstrap._tsz
            field_2862: unknown;
            // 831 obf: bootstrap._tsu
            field_2859: unknown;
            // 831 obf: bootstrap._tsv
            field_2860: unknown[];
            // 831 obf: bootstrap._tsx
            field_2861: number[];
        },
        arg1: number,
        arg2: number
    ) => void;
    let method_7902: (arg0: number, arg1: number, arg2: Float32Array) => void;

    const var9 = 1;
    const var10 = 512;
    const var11 = false;
    const var12 = true;
    const var13 = true;
    const var14 = true;
    const var15 = {
        field_1446: 0,
        field_1447: 0,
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
        // 831 obf: bootstrap._mko
        method_450: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
        // 831 obf: bootstrap._mit
        field_1543: {
            method_1079: (arg0: unknown, arg1: number, arg2: number) => void;
            field_1521: unknown;
            method_1074: (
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
            method_844: () => void;
            field_1522: unknown;
            method_1077: (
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
            method_1078: (
                arg0: Float32Array,
                arg1: Float32Array,
                arg2: number,
                arg3: unknown,
                arg4: unknown,
                arg5: number,
                arg6: boolean
            ) => void;
            method_1072: (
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
                    // 831 obf: bootstrap.width
                    width: number;
                    // 831 obf: bootstrap.height
                    height: number;
                },
                arg10: boolean
            ) => void;
            method_1064: (arg0: number[], arg1: unknown, arg2: unknown, arg3: boolean) => void;
            method_1071: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown, arg6: boolean) => void;
        };

        // 831 obf: bootstrap._mkr
        bindOnscreenFramebuffer: (arg0: { method_451: () => unknown; method_417: () => void; method_418: () => void } | null) => void;

        // 831 obf: bootstrap._mji
        method_452: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

        // 831 obf: bootstrap._mjp
        method_766: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        // 831 obf: bootstrap.gl
        gl: WebGLRenderingContext;

        // 831 obf: bootstrap._mke
        method_565: () => void;

        // 831 obf: bootstrap._mkf
        method_564: () => void;

        // 831 obf: bootstrap._mjx
        method_479: () => void;

        // 831 obf: bootstrap._mjz
        method_478: () => void;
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
    const var48 = new Array<{ field_3463: unknown; field_2894: number; field_2895: number }>();
    const var49 = new Array<{ field_2894: number; field_2895: number; field_3463: unknown }>();
    const var50 = 100;
    let var51: Framebuffer;
    const var52 = {
        field_3464: 4,

        // 831 obf: bootstrap.lk._ihw
        method_2863() {
            return var31.method_451();
        },

        // 831 obf: bootstrap.lk._ihy
        method_2864(): void {
            method_7893(var26);
        },

        // 831 obf: bootstrap.lk._ihz
        method_2865() {
            return var51.method_451();
        }
    } as MiniMap;
    const var53 = new (CoordFine as typeof CoordFine & (new () => unknown))();
    let var54 = 0;
    const var55 = new ViewTransforms(mat4.method_168(), mat4.method_168(), vec3.create(), vec3.create());
    const var56 = mat4.method_168();
    const var57 = mat4.method_168();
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
    const method_7892 = (arg0: number, arg1: number): number => {
        let var1 = Math.ceil(Math.max(arg0, arg1) / (MapConstants.field_923 * var52.field_3464));
        var1 = Math.ceil(Math.sqrt(var1 * var1 + var1 * var1));
        return var1 + 1;
    };
    const var69 = new Array<
        { field_3458: number; field_3462: { field_3463: number; field_2894: number; field_2895: number }[] } | undefined
    >();
    const var70 = new Array<
        { squareX: number; squareZ: number; field_3462: { field_3463: number; field_2894: number; field_2895: number }[] } | undefined
    >();
    if (arg0.field_936 !== undefined && arg0.field_1946 !== undefined && arg0.field_3455 !== undefined && arg0.field_3456 !== undefined) {
        var24 = arg0.field_936;
        var25 = arg0.field_1946;
        var28 = arg0.field_3455;
        var29 = arg0.field_3456;
        var30 = arg0.field_3457;
        var26 = method_7892(var28, var29);
        var27 = var26 * MapConstants.field_923 * var52.field_3464;
        var44 = var27;
        var31 = var24.method_450(var27, var27, true, false, false);
        var31.method_417();
        var51 = var24.method_450(var28, var29, true, true, false);
        var51.method_417();
    } else {
        throw new Error('278 ');
    }

    // 831 obf: bootstrap.lk._je
    var52.method_420 = (): void => {
        var31.method_418();
        var51.method_418();
        if (var43 !== undefined) {
            var43.method_418();
        }
    };

    // 831 obf: bootstrap.lk._iig
    Object.defineProperty(var52, 'method_2866', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (arg0: number, arg1: number) => {
            if (arg0 === var28 && arg1 === var29) {
                return;
            }
            var55.method_1415();
            var28 = arg0;
            var29 = arg1;
            var51.method_418();
            var51 = var24.method_450(var28, var29, true, true, false);
            var51.method_417();
            const var1_2 = method_7892(var28, var29);
            if (var1_2 !== var26) {
                method_7893(var1_2);
            }
        }
    });

    // 831 obf: bootstrap.lk._iv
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
                    // 831 obf: bootstrap._gzb
                    field_1920: number[];
                }
            ) => void
        ) => {
            if (!(var53 as { method_336: (arg0: CoordFine) => unknown }).method_336(arg1)) {
                var55.method_1415();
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
                const var1_2 = Math.abs(arg1.field_1920[0] - var32.field_1920[0]);
                const var2_2 = Math.abs(arg1.field_1920[2] - var32.field_1920[2]);
                if (arg1.level !== var32.level || var1_2 > MapConstants.field_924 || var2_2 > MapConstants.field_924 || var32.level !== arg1.level) {
                    method_7893(var26);
                }
            }
            if (var33 !== undefined) {
                const var3_2 = Math.abs(arg1.field_1920[0] - var33.field_1920[0]) / MapConstants.field_912;
                const var4_2 = Math.abs(arg1.field_1920[2] - var33.field_1920[2]) / MapConstants.field_912;
                if (var3_2 > MapSquareConstants.field_3453 || var4_2 > MapSquareConstants.field_3453) {
                    var46 = true;
                }
            }
            if (var45) {
                method_7895(arg0, arg1);
            }
            if (var32 !== undefined) {
                if (var46) {
                    (
                        method_7896 as ((arg0_2: typeof arg0, arg1_2: typeof var32, arg2: typeof arg1) => boolean | undefined) &
                            typeof method_7896
                    )(arg0, var32, arg1);
                }
                (
                    method_7900 as ((arg0_2: typeof arg0, arg1_2: typeof arg1, arg2: number, arg3: number, arg4_2: typeof arg4) => void) &
                        typeof method_7900
                )(arg0, arg1, arg2, arg3, arg4);
            }
            var24.field_1543.method_1079(var24.field_1543.field_1521, -1, -1);
            return var51.method_451();
        }
    });
    method_7893 = (arg0: number): void => {
        var26 = arg0;
        if (!var45) {
            var44 = var27;
            if (var43 !== undefined) {
                var43.method_418();
            }
            var43 = var31;
        }
        var27 = var26 * MapConstants.field_923 * var52.field_3464;
        var31 = var24.method_450(var27, var27, true, false, false);
        var31.method_417();
        var45 = true;
    };

    const method_7894 = (arg0: unknown, arg1: CoordFine | undefined): void => {
        mat4.ortho(-var34 / 2, var34 / 2, -var34 / 2, var34 / 2, MapConstants.field_912, MapConstants.field_924, var55.projectionMatrix);
        mat4.ortho(-var34 / 2, var34 / 2, var34 / 2, -var34 / 2, MapConstants.field_912, MapConstants.field_924, var56);
        quat4.method_605(var66, -Math.PI / 2, var61);
        var58.setOrientation(var61);
        var58.setPosition(arg1!.field_1920);
        var58.getViewMatrix(var55.field_1500);
        var58.method_1277(var55.field_1857);
        var24.bindOnscreenFramebuffer(var31);
        var24.method_452(0, 0, var27, var27);
        var24.method_766(0, 0, var27, var27);
    };

    method_7895 = (arg0: World, arg1: CoordFine) => {
        let var1: number;
        let var2: number;

        const var3 = arg0.method_2428();
        if (var3 === null) {
            return;
        }
        for (let var4 = 0; var4 < var3.length; var4++) {
            const var5: MapElementType = var25.method_1483(Js5ConfigGroup_.field_1293.field_1267, var3[var4].field_2901) as MapElementType;
            if (var5 === null) {
                return;
            }
        }
        arg1.field_1920[1] += MapConstants.field_924 / 2;
        arg1 = CoordFine(arg1);
        const var6 = var26;
        const var7 = var36;
        const var8 = var40;
        var34 = var26 * MapConstants.field_924;
        var35 = (arg1.field_1920[2] + var34 / 2) / MapConstants.field_912;
        var36 = Math.floor(var35 / MapConstants.field_923);
        var37 = (arg1.field_1920[2] - var34 / 2) / MapConstants.field_912;
        var38 = Math.floor(var37 / MapConstants.field_923);
        var39 = (arg1.field_1920[0] + var34 / 2) / MapConstants.field_912;
        var40 = Math.floor(var39 / MapConstants.field_923);
        var41 = (arg1.field_1920[0] - var34 / 2) / MapConstants.field_912;
        var42 = Math.floor(var41 / MapConstants.field_923);
        arg1.field_1920[0] = (var42 + var26 / 2) * MapConstants.field_924;
        arg1.field_1920[2] = (var38 + var26 / 2) * MapConstants.field_924;
        method_7894(arg0, arg1);
        var24.gl.clearColor(var15.field_1446, var15.field_1447, var15.b, var15.a);
        var24.gl.clear(var24.gl.COLOR_BUFFER_BIT | var24.gl.DEPTH_BUFFER_BIT);
        if (var43 !== undefined) {
            const var9 = ((arg1.field_1920[0] - var32!.field_1920[0]) / MapConstants.field_912) * var52.field_3464;
            const var10 = ((var32!.field_1920[2] - arg1.field_1920[2]) / MapConstants.field_912) * var52.field_3464;
            const var11 = var27 / 2 - var44 / 2 - var9;
            const var12 = var27 / 2 - var44 / 2 - var10;
            const var13 = var27 / 2 + var44 / 2 - var9;
            const var14 = var27 / 2 + var44 / 2 - var10;
            var24.field_1543.method_1074(
                var11,
                var12,
                var13,
                var14,
                0xffffffff,
                0,
                0,
                1,
                1,
                var43.method_451(),
                true,
                0,
                var27 / 2,
                var27 / 2
            );
            var24.field_1543.method_844();
            var24.gl.clear(var24.gl.DEPTH_BUFFER_BIT);
        }
        if (var6 !== var26 || var7 !== var36 || var8 !== var40) {
            var1 = arg1.field_1920[0] / MapConstants.field_924;
            var2 = arg1.field_1920[2] / MapConstants.field_924;
            (var70.push.apply as ((arg0: typeof var70, arg1: typeof var69) => number) & typeof var70.push.apply)(var70, var69);
            var69.length = 0;
            for (let var15_2 = var42; var15_2 < var40; var15_2++) {
                for (let var16 = var38; var16 < var36; var16++) {
                    let var17:
                        | {
                              // 831 obf: bootstrap.level
                              level: unknown;
                              // 831 obf: bootstrap._cux
                              squareX: number;
                              // 831 obf: bootstrap._cuy
                              squareZ: number;
                              // 831 obf: bootstrap._iih
                              field_3458: number;
                              // 831 obf: bootstrap._iij
                              field_3459: number;
                              // 831 obf: bootstrap._iil
                              field_3462: { field_3463: number; field_2894: number; field_2895: number }[];
                          }
                        | undefined = undefined;
                    for (let var18 = 0; var18 != var70.length; ++var18) {
                        if (var70[var18]!.squareX === var15_2 && var70[var18]!.squareZ === var16) {
                            var17 = var70[var18] as
                                | {
                                      // 831 obf: bootstrap.level
                                      level: unknown;
                                      // 831 obf: bootstrap._cux
                                      squareX: number;
                                      // 831 obf: bootstrap._cuy
                                      squareZ: number;
                                      // 831 obf: bootstrap._iih
                                      field_3458: number;
                                      // 831 obf: bootstrap._iij
                                      field_3459: number;
                                      // 831 obf: bootstrap._iil
                                      field_3462: { field_3463: number; field_2894: number; field_2895: number }[];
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
                            field_3458: LODLevel.field_288,
                            field_3459: LODLevel.field_288,
                            field_3462: new Array<{ field_3463: number; field_2894: number; field_2895: number }>()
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
                            // 831 obf: bootstrap._cux
                            squareX: number;
                            // 831 obf: bootstrap._cuy
                            squareZ: number;
                            // 831 obf: bootstrap._iih
                            field_3458: number;
                            // 831 obf: bootstrap._iij
                            field_3459: number;
                        },
                        arg1: {
                            // 831 obf: bootstrap._cux
                            squareX: number;
                            // 831 obf: bootstrap._cuy
                            squareZ: number;
                            // 831 obf: bootstrap._iih
                            field_3458: number;
                            // 831 obf: bootstrap._iij
                            field_3459: number;
                        }
                    ) => number
                ) => ({ field_3458: number; field_3462: { field_3463: number; field_2894: number; field_2895: number }[] } | undefined)[]) &
                    typeof var69.sort
            )((arg0, arg1): number => {
                const var1_2 = Math.abs(arg0.squareX - var1) + Math.abs(arg0.squareZ - var2);
                const var2_2 = Math.abs(arg1.squareX - var1) + Math.abs(arg1.squareZ - var2);
                const var3 = (LODLevel.field_288 - arg0.field_3458) * LODLevel.field_288 + (LODLevel.field_288 - arg0.field_3459);
                const var4 = (LODLevel.field_288 - arg1.field_3458) * LODLevel.field_288 + (LODLevel.field_288 - arg1.field_3459);
                return (var3 - var4) * var26 + (var1_2 - var2_2);
            });
        }
        if (var22) {
            for (let var19 = 0; var19 != var69.length; ++var19) {
                var69[var19]!.field_3458 = LODLevel.field_288;
            }
            var22 = false;
        }
        var48.length = 0;
        for (let var20 = 0; var20 < var3.length; var20++) {
            const var21 = var3[var20].field_2171;
            if (var21.level !== arg1.level) {
                continue;
            }
            let var22_2 = false;
            if (var21.x >= var41 && var21.x <= var39 && var21.field_1989 >= var37 && var21.field_1989 <= var35 && arg0.method_2425(Math.floor(var21.x / MapConstants.field_923), Math.floor(var21.field_1989 / MapConstants.field_923)) !== undefined) {
                var22_2 = true;
            } else {
                const var23: MapElementType = var25.method_1483(
                    Js5ConfigGroup_.field_1293.field_1267,
                    var3[var20].field_2901
                ) as MapElementType;
                const var24_2 = var23.method_2406();
                if (var24_2 !== undefined) {
                    if (var21.x + var24_2.field_2867 < var41 || var21.x + var24_2.field_2866 > var39 || var21.field_1989 + var24_2.field_2869 < var37 || var21.field_1989 + var24_2.field_2866 > var35) {
                        continue;
                    }
                    var22_2 = true;
                }
            }
            if (var22_2) {
                var48.push({
                    field_3463: var3[var20].field_2901,
                    field_2894: var21.x * MapConstants.field_912,
                    field_2895: var21.field_1989 * MapConstants.field_912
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

    method_7896 = (arg0, arg1: CoordFine | undefined, arg2) => {
        if (ShaderManager.isPreloadingShaders() || ShaderManager.isShaderDeferred()) {
            return true;
        }
        method_7894(arg0, var32);
        const var1 = EffectManager.method_758();
        (
            EffectManager.method_759 as ((arg0: null) => void) & typeof EffectManager.method_759 as ((arg0: unknown) => void) &
                (((arg0: null) => void) & typeof EffectManager.method_759)
        )(EffectManager.method_757());
        const var2 = var1!.method_597();
        var1!.method_599();
        var24.field_1543.method_1079(var24.field_1543.field_1522, var27, var27);
        var46 = var69.length > var9;
        var49.length = 0;
        var49.push.apply(var49, var48);
        for (let var3 = 0; var3 < Math.min(var69.length, var9); ++var3) {
            const var4 = var69.shift();
            if (
                !method_7898(
                    arg0,
                    var4 as
                        | {
                              // 831 obf: bootstrap._cux
                              squareX: number;
                              // 831 obf: bootstrap._cuy
                              squareZ: number;
                              // 831 obf: bootstrap._iih
                              field_3458: number;
                              // 831 obf: bootstrap._iij
                              field_3459: number;
                              // 831 obf: bootstrap._iiq
                              field_3461: Int8Array;
                              // 831 obf: bootstrap._iil
                              field_3462: { field_3463: number; field_2894: number; field_2895: number }[];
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
            if (var69[var5]!.field_3462 !== undefined) {
                var49.push.apply(var49, var69[var5]!.field_3462);
            }
        }
        for (let var6 = 0; var6 < var70.length; ++var6) {
            if (var70[var6]!.field_3462 !== undefined) {
                var49.push.apply(var49, var70[var6]!.field_3462);
            }
        }
        var24.field_1543.method_844();
        var24.bindOnscreenFramebuffer(null);
        if (var2) {
            var1!.method_598();
        }
        EffectManager.method_759(var1!);
        if (!var46) {
            if (var33 === undefined) {
                var33 = CoordFine(arg2);
            } else {
                var33.set(arg2);
            }
        }
    };

    const method_7897 = (arg0: number, arg1: number): void => {
        (var69.push.apply as ((arg0: typeof var69, arg1: typeof var70) => number) & typeof var69.push.apply)(var69, var70);
        var70.length = 0;
        for (let var1 = 0; var1 < var69.length; ++var1) {
            const var2 = var69[var1];
            if (Math.abs((var2 as typeof var2 & { squareX: number }).squareX - arg0) + Math.abs((var2 as typeof var2 & { squareZ: number }).squareZ - arg1) <= 1) {
                (var2 as typeof var2 & { field_3459: number }).field_3459 = LODLevel.field_288;
                if ((var2 as typeof var2 & { field_3461: unknown }).field_3461 !== undefined) {
                    for (let var3 = 0; var3 != (var2 as typeof var2 & { field_3461: { length: number } }).field_3461.length; ++var3) {
                        (var2 as typeof var2 & { field_3461: number[] }).field_3461[var3] = LODLevel.field_288;
                    }
                }
            }
        }
    };

    const method_7898 = (
        arg0: {
            // 831 obf: bootstrap._vda
            method_2425: (
                arg0: number,
                arg1: number
            ) => {
                method_2860: () => {
                    method_1643: () => number;
                    method_2590: (arg0: unknown, arg1: unknown, arg2: number | undefined) => unknown;
                    method_1290: () => unknown;
                    method_1647: () => boolean;
                };
                method_2861: () => {
                    method_1643: () => number;
                    method_2590: (arg0: unknown, arg1: unknown) => unknown;
                    method_1290: () => unknown;
                };
                method_2862: () => boolean;
                method_2435: () => { method_1906: () => boolean; method_2465: () => unknown };
                locationContainers: { field_3460: unknown }[][];
                method_2775: (
                    arg0: number,
                    arg1: number
                ) => { method_1647: () => boolean; method_1643: () => number; method_1290: () => unknown };
            };

            // 831 obf: bootstrap._vdd
            method_1679: () => { method_2859: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown };
        },
        arg1:
            | {
                  // 831 obf: bootstrap._cux
                  squareX: number;
                  // 831 obf: bootstrap._cuy
                  squareZ: number;
                  // 831 obf: bootstrap._iih
                  field_3458: number;
                  // 831 obf: bootstrap._iij
                  field_3459: number;
                  // 831 obf: bootstrap._iiq
                  field_3461: Int8Array;
                  // 831 obf: bootstrap._iil
                  field_3462: { field_3463: number; field_2894: number; field_2895: number }[];
              }
            | undefined,
        arg2: CoordFine | undefined
    ): boolean => {
        let var1: {
            method_1643: () => number;
            method_2590: (arg0: unknown, arg1: unknown, arg2: number | undefined) => unknown;
            method_1290: () => unknown;
            method_1647: () => boolean;
        };

        let var2 = true;
        const var3 = arg1!.squareX;
        const var4 = arg1!.squareZ;
        const var5 = arg0.method_2425(var3, var4);
        if (var5 === undefined) {
            return false;
        }
        {
            var1 = var5.method_2860();
            if (var1 !== null) {
                const var6 = arg1!.field_3458 > var1.method_1643();
                if (var6) {
                    var24.method_565();
                    var1.method_2590(var55, (var1.method_1290() as { method_1883: () => unknown }).method_1883(), undefined);
                    var24.method_564();
                    arg1!.field_3458 = var1.method_1643();
                    method_7897(var3, var4);
                }
                if (!var1.method_1647()) {
                    var2 = false;
                }
            } else {
                return false;
            }
        }
        {
            if (arg1!.field_3458 < LODLevel.field_288) {
                const var7 = var5.method_2861();
                if (var7 !== null) {
                    if (arg1!.field_3459 > var7.method_1643()) {
                        var24.method_479();
                        var7.method_2590(var55, (var7.method_1290() as { method_1883: () => unknown }).method_1883());
                        var24.method_478();
                        arg1!.field_3459 = var7.method_1643();
                        if (arg1!.field_3461 !== undefined) {
                            for (let var8 = 0; var8 != arg1!.field_3461.length; ++var8) {
                                arg1!.field_3461[var8] = LODLevel.field_288;
                            }
                        }
                    }
                    if (arg1!.field_3459 === LODLevel.field_288 || !var1.method_1647()) {
                        var2 = false;
                    }
                } else if (var5.method_2862()) {
                    var2 = false;
                }
            }
        }
        {
            if (arg1!.field_3458 < LODLevel.field_288 && arg1!.field_3458 <= LODConstants.method_2847()) {
                const var9 = arg0.method_1679();
                const var10_2 = var5.method_2435();
                arg1!.field_3462.length = 0;
                if (var5.locationContainers !== null) {
                    for (let var11 = 0; var11 < var5.locationContainers.length; var11++) {
                        for (let var12 = 0; var12 < var5.locationContainers[var11].length; var12++) {
                            if (var5.locationContainers[var11][var12] === null) {
                                return false;
                            }
                            if ((var5.locationContainers[var11][var12].field_3460 as { length: number }).length > 0) {
                                if (!method_7899(var5.locationContainers[var11][var12].field_3460 as { field_2934: { method_2473: () => number }; field_3465: { x: number; field_1989: number }; }[], arg1, var3, var4, var9)) {
                                    return false;
                                }
                            }
                        }
                    }
                }
                if (var10_2 === null) {
                    return false;
                }
                if (!var10_2.method_1906()) {
                    return false;
                }
                const var13 = var10_2.method_2465();
                if (var13 === null) {
                    return false;
                }
                if (arg1!.field_3461 === undefined) {
                    arg1!.field_3461 = new Int8Array(MapConstants.field_923 * MapConstants.field_923);
                    for (let var14 = 0; var14 != arg1!.field_3461.length; ++var14) {
                        arg1!.field_3461[var14] = LODLevel.field_288;
                    }
                }
                let var15 = 0;
                for (let var16 = 0; var16 < (var13 as typeof var13 & { length: number }).length; var16++) {
                    const var17 = (var13 as typeof var13 & unknown[])[var16];
                    const var18 = (var17 as { x: number }).x + var3 * MapConstants.field_923;
                    const var19 = (var17 as { field_1989: number }).field_1989 + var4 * MapConstants.field_923;
                    const var20 = (var17 as { field_2934: { method_2473: () => number } }).field_2934.method_2473();
                    if (var20 !== -1) {
                        const var21 = (var17 as { x: number }).x + var3 * MapConstants.field_923;
                        const var22 = (var17 as { field_1989: number }).field_1989 + var4 * MapConstants.field_923;
                        if (var21 >= var41 && var21 <= var39 && var22 >= var37 && var22 <= var35 && (var17 as { level: number }).level === arg2!.level) {
                            arg1!.field_3462.push({
                                field_3463: var20,
                                field_2894: var21 * MapConstants.field_912,
                                field_2895: var22 * MapConstants.field_912
                            });
                        }
                    }
                    if (var23) {
                        if (var15 < var10) {
                            const var23_2 = var18 % MapConstants.field_923;
                            const var24_2 = var19 % MapConstants.field_923;
                            const var25_2 = var5.method_2775(var23_2, var24_2);
                            if (var25_2 !== undefined && var25_2 !== null) {
                                const var26 = var23_2 + var24_2 * MapConstants.field_923;
                                if (var25_2.method_1647()) {
                                    if (arg1!.field_3461[var26] > var25_2.method_1643()) {
                                        var24.method_479();
                                        const var27 = var25_2.method_1290();
                                        const var28 = (var27 as { method_1058: () => unknown }).method_1058();
                                        if (var28 !== undefined) {
                                            let var29 = (var27 as { method_1883: () => unknown }).method_1883();
                                            var15 += (var28 as typeof var28 & { length: number }).length;
                                            arg1!.field_3461[var26] = var25_2.method_1643();
                                            for (let var30 = 0; var30 < (var28 as typeof var28 & { length: number }).length; var30++) {
                                                var29 = (var27 as { method_1883: () => unknown }).method_1883();
                                                const var31 = (var28 as typeof var28 & { method_1887: () => unknown }[])[
                                                    var30
                                                ].method_1887();
                                                if (var31 !== undefined) {
                                                    if ((var31 as typeof var31 & { field_3466: unknown }).field_3466 !== undefined) {
                                                        const var32 = mat4.create();
                                                        (
                                                            mat4.set as ((
                                                                arg0: typeof var29,
                                                                arg1: typeof var32
                                                            ) => number[] | Float32Array<ArrayBufferLike>) &
                                                                typeof mat4.set
                                                        )(var29, var32);
                                                        if ((var31 as typeof var31 & { method_2873: () => unknown }).method_2873() === null) {
                                                            return false;
                                                        }
                                                        const var33 =
                                                            (
                                                                var31 as typeof var31 & {
                                                                    method_2873: () => { method_2470: (arg0: unknown) => number };
                                                                }
                                                            )
                                                                .method_2873()
                                                                .method_2470((var31 as typeof var31 & { angle: unknown }).angle) *
                                                            MapConstants.field_912;
                                                        const var34 =
                                                            (
                                                                var31 as typeof var31 & {
                                                                    method_2873: () => { method_2471: (arg0: unknown) => number };
                                                                }
                                                            )
                                                                .method_2873()
                                                                .method_2471((var31 as typeof var31 & { angle: unknown }).angle) *
                                                            MapConstants.field_912;
                                                        var32[12] +=
                                                            (var31 as typeof var31 & { field_3466: number }).field_3466 *
                                                                MapConstants.field_912 +
                                                            var33 / 2;
                                                        var32[14] +=
                                                            (var31 as typeof var31 & { field_3467: number }).field_3467 *
                                                                MapConstants.field_912 +
                                                            var34 / 2;
                                                        (
                                                            var31 as typeof var31 & {
                                                                method_2874: (
                                                                    arg0: number,
                                                                    arg1: Float32Array<ArrayBuffer>,
                                                                    arg2: Float32Array<ArrayBufferLike>,
                                                                    arg3: Float32Array<ArrayBufferLike>,
                                                                    arg4: number,
                                                                    arg5: unknown
                                                                ) => void;
                                                            }
                                                        ).method_2874(
                                                            0,
                                                            var32,
                                                            var55.field_1500,
                                                            var55.projectionMatrix,
                                                            0,
                                                            (var53 as { level: unknown }).level
                                                        );
                                                        (
                                                            var31 as typeof var31 & {
                                                                method_2590: (
                                                                    arg0: ViewTransforms,
                                                                    arg1: Float32Array<ArrayBuffer>,
                                                                    arg2: number,
                                                                    arg3: number
                                                                ) => void;
                                                            }
                                                        ).method_2590(var55, var32, 0, 0);
                                                    } else {
                                                        (
                                                            var31 as typeof var31 & {
                                                                method_2874: (
                                                                    arg0: number,
                                                                    arg1: unknown,
                                                                    arg2: Float32Array<ArrayBufferLike>,
                                                                    arg3: Float32Array<ArrayBufferLike>,
                                                                    arg4: number,
                                                                    arg5: unknown
                                                                ) => void;
                                                            }
                                                        ).method_2874(
                                                            0,
                                                            var29,
                                                            var55.field_1500,
                                                            var55.projectionMatrix,
                                                            0,
                                                            (var53 as { level: unknown }).level
                                                        );
                                                        (
                                                            var31 as typeof var31 & {
                                                                method_2590: (
                                                                    arg0: ViewTransforms,
                                                                    arg1: unknown,
                                                                    arg2: number,
                                                                    arg3: number
                                                                ) => void;
                                                            }
                                                        ).method_2590(var55, var29, 0, 0);
                                                    }
                                                }
                                            }
                                            if (var15 >= var10) {
                                                var2 = false;
                                            }
                                        }
                                        var24.method_478();
                                    }
                                } else {
                                    var2 = false;
                                    var24.method_478();
                                }
                            } else {
                                var2 = false;
                            }
                        } else {
                            var2 = false;
                        }
                    } else {
                        if ((var17 as { level: number }).level !== arg2!.level || !var9.method_2859(arg2!.level, (var17 as { level: unknown }).level, var18, var19)) {
                            continue;
                        }
                        const var35_2 = (var17 as { field_2934: { method_2466: () => number } }).field_2934.method_2466();
                        if (var35_2 !== -1) {
                            const var36 = var25.method_1483(Js5ConfigGroup_.field_1291.field_1267, var35_2);
                            if (var36 === null) {
                                var2 = false;
                            }
                            let var37_2 = 0;
                            if ((var17 as { field_2934: { method_2467: () => unknown } }).field_2934.method_2467()) {
                                var37_2 =
                                    ((var17 as { angle: number }).angle +
                                        (var17 as { field_2934: { method_2468: () => number } }).field_2934.method_2468()) &
                                    3;
                            }
                            const var38 = (
                                var36 as {
                                    method_2416: (
                                        arg0: {
                                            // 831 obf: bootstrap._mko
                                            method_450: (
                                                arg0: number,
                                                arg1: number,
                                                arg2: boolean,
                                                arg3: boolean,
                                                arg4: boolean
                                            ) => Framebuffer;
                                            // 831 obf: bootstrap._mit
                                            field_1543: {
                                                method_1079: (arg0: unknown, arg1: number, arg2: number) => void;
                                                field_1521: unknown;
                                                method_1074: (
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
                                                method_844: () => void;
                                                field_1522: unknown;
                                                method_1077: (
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
                                                method_1078: (
                                                    arg0: Float32Array,
                                                    arg1: Float32Array,
                                                    arg2: number,
                                                    arg3: unknown,
                                                    arg4: unknown,
                                                    arg5: number,
                                                    arg6: boolean
                                                ) => void;
                                                method_1072: (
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
                                                        // 831 obf: bootstrap.width
                                                        width: number;
                                                        // 831 obf: bootstrap.height
                                                        height: number;
                                                    },
                                                    arg10: boolean
                                                ) => void;
                                                method_1064: (arg0: number[], arg1: unknown, arg2: unknown, arg3: boolean) => void;
                                                method_1071: (
                                                    arg0: number,
                                                    arg1: number,
                                                    arg2: number,
                                                    arg3: number,
                                                    arg4: number,
                                                    arg5: unknown,
                                                    arg6: boolean
                                                ) => void;
                                            };

                                            // 831 obf: bootstrap._mkr
                                            bindOnscreenFramebuffer: (
                                                arg0: { method_451: () => unknown; method_417: () => void; method_418: () => void } | null
                                            ) => void;

                                            // 831 obf: bootstrap._mji
                                            method_452: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

                                            // 831 obf: bootstrap._mjp
                                            method_766: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                                            // 831 obf: bootstrap.gl
                                            gl: WebGLRenderingContext;

                                            // 831 obf: bootstrap._mke
                                            method_565: () => void;

                                            // 831 obf: bootstrap._mkf
                                            method_564: () => void;

                                            // 831 obf: bootstrap._mjx
                                            method_479: () => void;

                                            // 831 obf: bootstrap._mjz
                                            method_478: () => void;
                                        },
                                        arg1: number,
                                        arg2: unknown
                                    ) => unknown;
                                }
                            ).method_2416(
                                var24,
                                var37_2,
                                (var17 as { field_2934: { method_2469: () => unknown } }).field_2934.method_2469()
                            );
                            if (var38 === null) {
                                var2 = false;
                            } else if (var38 !== undefined) {
                                let var39_2 = (var36 as { method_2875: () => number }).method_2875();
                                if (var39_2 === undefined || var39_2 === 0) {
                                    var39_2 = 0xffffffff;
                                } else {
                                    var39_2 = (var39_2 << 8) | 255;
                                }

                                var24.field_1543.method_1077(
                                    var59,
                                    (var38 as typeof var38 & { getWidth: () => unknown }).getWidth(),
                                    (var38 as typeof var38 & { getHeight: () => unknown }).getHeight(),
                                    var56,
                                    var55.field_1500,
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
                    if ((var17 as { level: number }).level !== arg2!.level || !var9.method_2859(arg2!.level, (var17 as { level: unknown }).level, var18, var19)) {
                        continue;
                    }
                    if ((var17 as { field_2934: { method_2466: () => number } }).field_2934.method_2466() !== -1) {
                        continue;
                    }
                    var59[0] = var18 * MapConstants.field_912;
                    var59[2] = var19 * MapConstants.field_912;
                    let var40 = 0xffffffff;
                    if ((var17 as { field_2934: { method_2472: () => unknown } }).field_2934.method_2472()) {
                        var40 = 0xff0000ff;
                    }
                    if ((var17 as { field_2381: number }).field_2381 === LocShape.field_2388 || (var17 as { field_2381: number }).field_2381 === LocShape.field_2390) {
                        if ((var17 as { angle: number }).angle === 0) {
                            var60[0] = var59[0];
                            var60[2] = var59[2] + MapConstants.field_912;
                        } else if ((var17 as { angle: number }).angle === 1) {
                            var60[0] = var59[0] + MapConstants.field_912;
                            var60[2] = var59[2] = var59[2] + MapConstants.field_912;
                        } else if ((var17 as { angle: number }).angle === 2) {
                            var60[0] = var59[0] = var59[0] + MapConstants.field_912;
                            var60[2] = var59[2] + MapConstants.field_912;
                        } else if ((var17 as { angle: number }).angle === 3) {
                            var60[0] = var59[0] + MapConstants.field_912;
                            var60[2] = var59[2];
                        }

                        var24.field_1543.method_1078(var59, var60, 1, var56, var55.field_1500, var40, false);
                    }
                    if ((var17 as { field_2381: number }).field_2381 === LocShape.field_2391) {
                        if ((var17 as { angle: number }).angle === 0) {
                            var60[0] = var59[0];
                            var60[2] = var59[2];
                        } else if ((var17 as { angle: number }).angle === 1) {
                            var60[0] = var59[0] = var59[0] + MapConstants.field_912;
                            var60[2] = var59[2];
                        } else if ((var17 as { angle: number }).angle === 2) {
                            var60[0] = var59[0] = var59[0] + MapConstants.field_912;
                            var60[2] = var59[2] = var59[2] + MapConstants.field_912;
                        } else if ((var17 as { angle: number }).angle === 3) {
                            var60[0] = var59[0];
                            var60[2] = var59[2] = var59[2] + MapConstants.field_912;
                        }

                        var24.field_1543.method_1078(var59, var60, 1, var56, var55.field_1500, var40, false);
                    }
                    if ((var17 as { field_2381: number }).field_2381 === LocShape.field_2392) {
                        if ((var17 as { angle: number }).angle === 0 || (var17 as { angle: number }).angle === 2) {
                            var60[0] = var59[0] + MapConstants.field_912;
                            var60[2] = var59[2] + MapConstants.field_912;
                        } else {
                            var60[0] = var59[0] + MapConstants.field_912;
                            var60[2] = var59[2];
                            var59[2] += MapConstants.field_912;
                        }
                        var24.field_1543.method_1078(var59, var60, 1, var56, var55.field_1500, var40, false);
                    }
                }
            }
        }
        return var2;
    };

    const method_7899 = (
        arg0: { field_2934: { method_2473: () => number }; field_3465: { x: number; field_1989: number } }[],
        arg1:
            | {
                  // 831 obf: bootstrap._iil
                  field_3462: { field_3463: number; field_2894: number; field_2895: number }[];
              }
            | undefined,
        arg2?: number,
        arg3?: number,
        arg4?: { method_2859: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown },
        arg5?: unknown
    ): boolean => {
        for (let var1 = 0; var1 < arg0.length; var1++) {
            const var2 = arg0[var1];
            if (var2.field_2934 === null) {
                return false;
            }
            if (var2.field_2934 === undefined) {
                continue;
            }
            const var3 = var2.field_2934.method_2473();
            if (var3 !== -1) {
                const var4 = var2.field_3465.x;
                const var5 = var2.field_3465.field_1989;
                if (var4 >= var41 && var4 <= var39 && var5 >= var37 && var5 <= var35) {
                    arg1!.field_3462.push({
                        field_3463: var3,
                        field_2894: var4 * MapConstants.field_912,
                        field_2895: var5 * MapConstants.field_912
                    });
                }
            }
        }
        return true;
    };

    method_7900 = (
        arg0: World,
        arg1,
        arg2: number,
        arg3: number,
        arg4?: (
            arg0: MiniMap,
            arg1: {
                // 831 obf: bootstrap._gzb
                field_1920: number[];
            }
        ) => void
    ): void => {
        var24.bindOnscreenFramebuffer(var51);
        var24.method_452(0, 0, var28, var29);
        var24.method_766(0, 0, var28, var29);
        var24.gl.clearColor(0, 0, 0, 0);
        var24.gl.clear(var24.gl.COLOR_BUFFER_BIT | var24.gl.DEPTH_BUFFER_BIT);
        var24.field_1543.method_1079(var24.field_1543.field_1522, var28, var29);
        {
            const var1 = ((arg1.field_1920[0] - var32!.field_1920[0]) / MapConstants.field_912) * var52.field_3464;
            const var2 = ((var32!.field_1920[2] - arg1.field_1920[2]) / MapConstants.field_912) * var52.field_3464;
            const var3 = (var28 / 2 - var27 / 2 - var1) * arg3;
            const var4 = (var29 / 2 - var27 / 2 - var2) * arg3;
            const var5_2 = (var28 / 2 + var27 / 2 - var1) * arg3;
            const var6 = (var29 / 2 + var27 / 2 - var2) * arg3;
            {
                var24.field_1543.method_1074(
                    var3,
                    var4,
                    var5_2,
                    var6,
                    0xffffffff,
                    0,
                    0,
                    1,
                    1,
                    var31.method_451(),
                    true,
                    -arg2,
                    var28 / 2,
                    var29 / 2
                );
            }
            const var7 = ((var28 / var52.field_3464) * MapConstants.field_912) / 2;
            const var8 = ((var29 / var52.field_3464) * MapConstants.field_912) / 2;
            mat4.ortho(-var7, var7, var8, -var8, MapConstants.field_912, MapConstants.field_924, var55.projectionMatrix);
            quat4.method_605(var66, -Math.PI / 2, var61);
            var58.setOrientation(var61);
            quat4.method_605(var67, arg2, var61);
            var58.rotate(var61);
            arg1.field_1920[1] += MapConstants.field_924 / 2;
            var58.setPosition(arg1.field_1920);
            var58.getViewMatrix(var55.field_1500);
            var58.method_1277(var55.field_1857);
            const var9 = var28 * (MapConstants.field_912 * var52.field_3464);
            const var10 = var29 * (MapConstants.field_912 * var52.field_3464);
            const var11 = arg1.field_1920[0] - var9;
            const var12 = arg1.field_1920[0] + var9;
            const var13 = arg1.field_1920[2] - var10;
            const var14 = arg1.field_1920[2] + var10;
            mat4.method_185(var55.projectionMatrix, var55.field_1500, var63);
            for (let var15 = 0; var15 < var49.length; var15++) {
                const var16 = var49[var15];
                if (var16.field_2894 >= var11 && var16.field_2894 < var12) {
                    if (var16.field_2895 >= var13 && var16.field_2895 < var14) {
                        var5(
                            var16.field_3463,
                            var16.field_2894 + MapConstants.field_912 / 2,
                            var16.field_2895 + MapConstants.field_912 / 2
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
        var24.field_1543.method_844();
        var24.bindOnscreenFramebuffer(null);
    };

    var52.method_2867 = (arg0: unknown, arg1: number, arg2: number) => {
        let var1 = var25.method_1483(Js5ConfigGroup_.field_1293.field_1267, arg0);
        if (var1 === null) {
            return;
        }
        if (!(var1 as typeof var1 & { method_2418: () => unknown }).method_2418()) {
            return;
        }
        if ((var1 as typeof var1 & { method_2414: () => unknown }).method_2414()) {
            var1 = (var1 as typeof var1 & { method_2417: () => unknown }).method_2417();
            if (var1 === undefined || var1 === null || !(var1 as typeof var1 & { method_2418: () => unknown }).method_2418()) {
                return;
            }
        }
        if (!(var1 as typeof var1 & { method_2403: () => unknown }).method_2403()) {
            return;
        }
        if ((var1 as typeof var1 & { method_2406: () => unknown }).method_2406() !== undefined) {
            method_7901(
                (
                    var1 as typeof var1 & {
                        method_2406: () => {
                            // 831 obf: bootstrap._qui
                            field_2858: number[];
                            // 831 obf: bootstrap._tsz
                            field_2862: unknown;
                            // 831 obf: bootstrap._tsu
                            field_2859: unknown;
                            // 831 obf: bootstrap._tsv
                            field_2860: unknown[];
                            // 831 obf: bootstrap._tsx
                            field_2861: number[];
                        };
                    }
                ).method_2406(),
                arg1,
                arg2
            );
            return;
        }
        const var2 = (
            var1 as typeof var1 & {
                method_2416: (arg0: {
                    // 831 obf: bootstrap._mko
                    method_450: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
                    // 831 obf: bootstrap._mit
                    field_1543: {
                        method_1079: (arg0: unknown, arg1: number, arg2: number) => void;
                        field_1521: unknown;
                        method_1074: (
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
                        method_844: () => void;
                        field_1522: unknown;
                        method_1077: (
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
                        method_1078: (
                            arg0: Float32Array,
                            arg1: Float32Array,
                            arg2: number,
                            arg3: unknown,
                            arg4: unknown,
                            arg5: number,
                            arg6: boolean
                        ) => void;
                        method_1072: (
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
                                // 831 obf: bootstrap.width
                                width: number;
                                // 831 obf: bootstrap.height
                                height: number;
                            },
                            arg10: boolean
                        ) => void;
                        method_1064: (arg0: number[], arg1: unknown, arg2: unknown, arg3: boolean) => void;
                        method_1071: (
                            arg0: number,
                            arg1: number,
                            arg2: number,
                            arg3: number,
                            arg4: number,
                            arg5: unknown,
                            arg6: boolean
                        ) => void;
                    };

                    // 831 obf: bootstrap._mkr
                    bindOnscreenFramebuffer: (
                        arg0: { method_451: () => unknown; method_417: () => void; method_418: () => void } | null
                    ) => void;

                    // 831 obf: bootstrap._mji
                    method_452: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

                    // 831 obf: bootstrap._mjp
                    method_766: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                    // 831 obf: bootstrap.gl
                    gl: WebGLRenderingContext;

                    // 831 obf: bootstrap._mke
                    method_565: () => void;

                    // 831 obf: bootstrap._mkf
                    method_564: () => void;

                    // 831 obf: bootstrap._mjx
                    method_479: () => void;

                    // 831 obf: bootstrap._mjz
                    method_478: () => void;
                }) => unknown;
            }
        ).method_2416(var24);
        if (var2 === undefined || var2 === null) {
            return;
        }
        let var3 = var30;
        if ((var1 as typeof var1 & { method_2411: () => number }).method_2411() > 0) {
            var3 = (var1 as typeof var1 & { method_2411: () => number }).method_2411();
        }
        const var4 = var3 / var50;
        let var5 = 0;
        let var6_2 = 0;
        let var7_2 = 0;
        let var8 = 0;
        const selector = (var1 as typeof var1 & { method_2412: () => number }).method_2412();
        if (selector === MapElementHorizontalAlignment.field_2830) {
            var5 = 0;
            var6_2 = (var2 as typeof var2 & { width: number }).width * var4;
        } else if (selector === MapElementHorizontalAlignment.field_2831) {
            var5 = Math.floor((var2 as typeof var2 & { width: number }).width / 2) * var4;
            var6_2 = Math.ceil((var2 as typeof var2 & { width: number }).width / 2) * var4;
        } else if (selector === MapElementHorizontalAlignment.field_2832) {
            var5 = (var2 as typeof var2 & { width: number }).width * var4;
            var6_2 = 0;
        }
        const selector2 = (var1 as typeof var1 & { method_2413: () => number }).method_2413();
        if (selector2 === MapElementVerticalAlignment.field_2834) {
            var7_2 = 0;
            var8 = (var2 as typeof var2 & { height: number }).height * var4;
        } else if (selector2 === MapElementVerticalAlignment.field_2835) {
            var7_2 = Math.floor((var2 as typeof var2 & { height: number }).height / 2) * var4;
            var8 = Math.ceil((var2 as typeof var2 & { height: number }).height / 2) * var4;
        } else if (selector2 === MapElementVerticalAlignment.field_2836) {
            var7_2 = (var2 as typeof var2 & { height: number }).height * var4;
            var8 = 0;
        }
        (
            var6 as ((arg0: typeof var2, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number) => void) &
                typeof var6
        )(var2, arg1, arg2, var5, var7_2, var6_2, var8);
    };
    var5 = var52.method_2867;
    var52.method_2868 = (arg0, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number): void => {
        method_7902(arg1, arg2, var63);
        var24.field_1543.method_1072(var64.x - arg3, var64.y - arg4, var64.x + arg5, var64.y + arg6, 0xffffffff, 0, 0, 1, 1, arg0, false);
    };
    var6 = var52.method_2868;
    var52.method_2869 = (arg0, arg1: number, arg2: number): void => {
        var59[0] = arg1;
        var59[2] = arg2;
        const var1 = arg0.method_814();
        const var2 = var1.method_791(arg0.method_798());
        var24.field_1543.method_1077(
            var59,
            var2.field_1260,
            var2.field_1261,
            var55.projectionMatrix,
            var55.field_1500,
            0xffffffff,
            var2.field_1094,
            var2.field_1095,
            var2.field_1096,
            var2.field_1097,
            var1.method_767(),
            false
        );
    };

    method_7901 = (arg0, arg1: number, arg2: number): void => {
        var65.length = arg0.field_2858.length;
        for (let var1 = 0; var1 < var65.length; var1 += 2) {
            method_7902(arg0.field_2858[var1] + arg1, arg0.field_2858[var1 + 1] + arg2, var63);
            var65[var1] = var64.x;
            var65[var1 + 1] = var64.y;
        }
        var24.field_1543.method_1064(var65, arg0.field_2862, arg0.field_2859, false);
        for (let var2 = 0; var2 < var65.length - 2; var2 += 2) {
            var24.field_1543.method_1071(
                var65[var2],
                var65[var2 + 1],
                var65[var2 + 2],
                var65[var2 + 3],
                1,
                arg0.field_2860[arg0.field_2861[var2 / 2]],
                false
            );
        }
        var24.field_1543.method_1071(
            var65[var65.length - 2],
            var65[var65.length - 1],
            var65[0],
            var65[1],
            1,
            arg0.field_2860[arg0.field_2861[var65.length / 2 - 1]],
            false
        );
    };

    method_7902 = (arg0: number, arg1: number, arg2: Float32Array): void => {
        var62[0] = arg2[0] * arg0 + arg2[8] * arg1 + arg2[12];
        var62[1] = arg2[1] * arg0 + arg2[9] * arg1 + arg2[13];
        var62[3] = arg2[3] * arg0 + arg2[11] * arg1 + arg2[15];
        var64.x = ((var62[0] / var62[3] + 1) * var28) / 2;
        var64.y = ((var62[1] / var62[3] + 1) * var29) / 2;
    };

    // 831 obf: bootstrap.lk._iix
    Object.defineProperty(var52, 'method_2870', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (
            arg0: number,
            arg1: {
                // 831 obf: bootstrap._tqc
                method_814: () => {
                    method_791: (arg0: unknown) => { field_1094: unknown; field_1095: unknown; field_1096: unknown; field_1097: unknown };
                    method_767: () => unknown;
                };

                // 831 obf: bootstrap._tqd
                method_798: () => unknown;
            },
            arg2: number,
            arg3: number,
            arg4: unknown
        ): void => {
            vec3.set(arg4 as unknown[], var59);
            var52.method_2871((var53 as { field_1920: number[] }).field_1920, var59, var54);
            const var1 = ((var28 / var52.field_3464) * MapConstants.field_912) / 2;
            const var2 = ((var29 / var52.field_3464) * MapConstants.field_912) / 2;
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
            const var12 = arg1.method_814();
            const var13 = var12.method_791(arg1.method_798());
            var24.field_1543.method_1074(
                var8,
                var9,
                var10,
                var11,
                0xffffffff,
                var13.field_1094,
                var13.field_1095,
                var13.field_1096,
                var13.field_1097,
                var12.method_767(),
                false,
                arg0 - var54,
                var28 / 2,
                var29 / 2
            );
        }
    });

    // 831 obf: bootstrap.lk._iiz
    var52.method_2871 = (arg0: number[], arg1: Float32Array, arg2: number): void => {
        const var1 = Math.sin(arg2);
        const var2 = Math.cos(arg2);
        arg1[0] -= arg0[0];
        arg1[2] -= arg0[2];
        const var3 = arg1[0] * var2 - arg1[2] * var1;
        const var4 = arg1[0] * var1 + arg1[2] * var2;
        arg1[0] = var3;
        arg1[2] = var4;
    };

    // 831 obf: bootstrap.lk._ija
    var52.method_2872 = (arg0: unknown, arg1?: unknown): boolean => {
        vec3.set(arg0 as unknown[], var59);
        var52.method_2871((var53 as { field_1920: number[] }).field_1920, var59, var54);
        const var1 = ((var28 / var52.field_3464) * MapConstants.field_912) / 2;
        if (var59[0] > var1 || var59[0] < -var1) {
            return false;
        }
        const var2 = ((var29 / var52.field_3464) * MapConstants.field_912) / 2;
        if (var59[2] > var2 || var59[2] < -var2) {
            return false;
        }
        return true;
    };
    return var52;
};
