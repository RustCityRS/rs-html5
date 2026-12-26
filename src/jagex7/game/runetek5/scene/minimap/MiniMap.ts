import type { Texture2D } from '../../../../hal/render/textures/Texture2D';
import type { MapSquare } from '../entities/MapSquare';
import type { SpriteAtlasReference } from '../../../../graphics/runetek7/materials/sprites/SpriteAtlasReference';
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

// 858 obf: bootstrap.ge
export interface MiniMap {
    // 858 obf: bootstrap.ge._ify
    field_1990: number;

    // 858 obf: bootstrap.ge._igc
    method_2358: () => unknown;

    // 858 obf: bootstrap.ge._igd
    method_2359: () => void;

    // 858 obf: bootstrap.ge._igf
    method_2360: () => unknown;

    // 858 obf: bootstrap.ge._iv
    destroy: () => void;

    // 858 obf: bootstrap.ge._igk
    method_2361: (arg0: number, arg1: number) => undefined;

    // 858 obf: bootstrap.ge._il
    mainDraw: (
        arg0: World,
        arg1: CoordFine,
        arg2: number,
        arg3: number,
        arg4: (
            arg0: {
                field_1990: number;
                method_2358: () => unknown;
                method_2359: () => void;
                method_2360: () => unknown;
                destroy: () => void;
                method_2361: (arg0: number, arg1: number) => undefined;
                mainDraw: (
                    arg0: {
                        method_2036: () => unknown[];
                        getSquare: (arg0: number, arg1: number) => MapSquare | undefined;
                        method_1125: () => { isVisibleFrom: unknown };
                    },
                    arg1: { level: unknown; field_851: number[] },
                    arg2: number,
                    arg3: number,
                    arg4: unknown
                ) => unknown;
                method_2362: (arg0: unknown, arg1: number, arg2: number) => undefined;
                method_2363: (
                    arg0: {
                        // 858 obf: bootstrap.width
                        width: number;
                        // 858 obf: bootstrap.height
                        height: number;
                    },
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: number,
                    arg6: number
                ) => void;
                method_2364: (
                    arg0: { method_409: () => { method_321: unknown; method_315: unknown }; method_394: () => unknown },
                    arg1: number,
                    arg2: number
                ) => void;
                method_2365: (
                    arg0: number,
                    arg1: { method_409: () => { method_321: unknown; method_315: unknown }; method_394: () => unknown },
                    arg2: number,
                    arg3: number,
                    arg4: unknown
                ) => void;
                method_2366: (arg0: number[], arg1: Float32Array, arg2: number) => void;
                method_2367: (arg0: unknown, arg1?: unknown) => boolean;
            },
            arg1: {
                // 858 obf: bootstrap._gwe
                field_851: number[];
            }
        ) => void
    ) => unknown;

    // 858 obf: bootstrap.ge._igu
    method_2362: (arg0: unknown, arg1: number, arg2: number) => undefined;

    // 858 obf: bootstrap.ge._igw
    method_2363: (
        arg0: {
            // 858 obf: bootstrap.width
            width: number;
            // 858 obf: bootstrap.height
            height: number;
        },
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: number
    ) => void;

    // 858 obf: bootstrap.ge._igx
    method_2364: (
        arg0: {
            method_409: () => {
                method_321: (arg0: unknown) => {
                    field_406: unknown;
                    field_407: unknown;
                    field_314: unknown;
                    field_315: unknown;
                    field_316: unknown;
                    field_317: unknown;
                };
                method_315: () => Texture2D;
            };
            method_394: () => unknown;
        },
        arg1: number,
        arg2: number
    ) => void;

    // 858 obf: bootstrap.ge._igz
    method_2365: (arg0: number, arg1: SpriteAtlasReference, arg2: number, arg3: number, arg4: unknown) => void;

    // 858 obf: bootstrap.ge._ihc
    method_2366: (arg0: number[], arg1: Float32Array, arg2: number) => void;

    // 858 obf: bootstrap.ge._ihd
    method_2367: (arg0: unknown, arg1?: unknown) => boolean;
}

// 858 obf: bootstrap.ge.a
// 858 obf: bootstrap.ge
export const MiniMap = (arg0: {
    // 858 obf: bootstrap._bg
    field_33: {
        method_193: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
        field_930: {
            method_990: (arg0: unknown, arg1: number, arg2: number) => void;
            field_1015: unknown;
            method_987: (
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
            method_486: () => void;
            field_1016: unknown;
            method_988: (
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
            method_989: (
                arg0: Float32Array,
                arg1: Float32Array,
                arg2: number,
                arg3: unknown,
                arg4: unknown,
                arg5: number,
                arg6: boolean
            ) => void;
            method_882: (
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
            method_980: (arg0: number[], arg1: unknown, arg2: unknown, arg3: boolean) => void;
            method_985: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown, arg6: boolean) => void;
        };
        bindOnscreenFramebuffer: (
            arg0: { getColorTexture: () => unknown; incRefCount: () => void; decRefCount: () => void } | null
        ) => void;
        setViewport: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        setClipping: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        gl: WebGLRenderingContext;
        enableDepthMask: () => void;
        disableDepthMask: () => void;
        disableDepth: () => void;
        enableDepth: () => void;
    };
    // 858 obf: bootstrap._ib
    configProvider: typeof ConfigProvider;
    // 858 obf: bootstrap._igg
    field_1975: number;
    // 858 obf: bootstrap._igh
    field_1976: number;
    // 858 obf: bootstrap._igj
    field_1977: number;
}) => {
    let method_6652: (arg0: number) => void;
    let method_6654: (arg0: World, arg1: CoordFine) => void;
    let method_6655: (
        arg0: {
            // 858 obf: bootstrap._vef
            getSquare: (
                arg0: number,
                arg1: number
            ) => {
                getTerrain: () => {
                    method_1096: () => number;
                    method_1150: (arg0: unknown, arg1: unknown, arg2: number | undefined) => unknown;
                    getNode: () => unknown;
                    method_1099: () => boolean;
                };
                getWaterContainer: () => {
                    method_1096: () => number;
                    method_1150: (arg0: unknown, arg1: unknown) => unknown;
                    getNode: () => unknown;
                };
                method_1400: () => boolean;
                method_1402: () => LocationLoader;
                locationContainers: { field_1332: unknown }[][];
                getLocationContainer: (
                    arg0: number,
                    arg1: number
                ) => { method_1099: () => boolean; method_1096: () => number; getNode: () => unknown };
            };

            // 858 obf: bootstrap._vei
            method_1125: () => { isVisibleFrom: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown };
        },
        arg1: CoordFine | undefined,
        arg2: CoordFine
    ) => true | undefined;
    let method_6659: (
        arg0: World,
        arg1: {
            // 858 obf: bootstrap._gwe
            field_851: number[];
        },
        arg2: number,
        arg3: number,
        arg4?: (
            arg0: MiniMap,
            arg1: {
                // 858 obf: bootstrap._gwe
                field_851: number[];
            }
        ) => void
    ) => void;
    let var5: (arg0: unknown, arg1: number, arg2: number) => undefined;
    let var6: (
        arg0: {
            // 858 obf: bootstrap.width
            width: number;
            // 858 obf: bootstrap.height
            height: number;
        },
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: number
    ) => void;
    let method_6660: (
        arg0: {
            // 858 obf: bootstrap._quq
            field_1985: number[];
            // 858 obf: bootstrap._ttq
            field_1986: unknown;
            // 858 obf: bootstrap._ttl
            field_1987: unknown;
            // 858 obf: bootstrap._ttn
            field_1988: unknown[];
            // 858 obf: bootstrap._tto
            field_1989: number[];
        },
        arg1: number,
        arg2: number
    ) => void;
    let method_6661: (arg0: number, arg1: number, arg2: Float32Array) => void;

    const var9 = 1;
    const var10 = 512;
    const var11 = false;
    const var12 = true;
    const var13 = true;
    const var14 = true;
    const var15 = {
        field_461: 0,
        field_462: 0,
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
        // 858 obf: bootstrap._mjd
        method_193: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
        // 858 obf: bootstrap._mhf
        field_930: {
            method_990: (arg0: unknown, arg1: number, arg2: number) => void;
            field_1015: unknown;
            method_987: (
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
            method_486: () => void;
            field_1016: unknown;
            method_988: (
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
            method_989: (
                arg0: Float32Array,
                arg1: Float32Array,
                arg2: number,
                arg3: unknown,
                arg4: unknown,
                arg5: number,
                arg6: boolean
            ) => void;
            method_882: (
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
                    // 858 obf: bootstrap.width
                    width: number;
                    // 858 obf: bootstrap.height
                    height: number;
                },
                arg10: boolean
            ) => void;
            method_980: (arg0: number[], arg1: unknown, arg2: unknown, arg3: boolean) => void;
            method_985: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown, arg6: boolean) => void;
        };

        // 858 obf: bootstrap._mjh
        bindOnscreenFramebuffer: (
            arg0: { getColorTexture: () => unknown; incRefCount: () => void; decRefCount: () => void } | null
        ) => void;

        // 858 obf: bootstrap._mhu
        setViewport: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

        // 858 obf: bootstrap._mic
        setClipping: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        // 858 obf: bootstrap.gl
        gl: WebGLRenderingContext;

        // 858 obf: bootstrap._miq
        enableDepthMask: () => void;

        // 858 obf: bootstrap._mis
        disableDepthMask: () => void;

        // 858 obf: bootstrap._mij
        disableDepth: () => void;

        // 858 obf: bootstrap._mil
        enableDepth: () => void;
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
    const var48 = new Array<{ field_1982: unknown; field_1983: number; field_1984: number }>();
    const var49 = new Array<{ field_1983: number; field_1984: number; field_1982: unknown }>();
    const var50 = 100;
    let var51: Framebuffer;
    const var52 = {
        field_1990: 4,

        // 858 obf: bootstrap.ge._igc
        method_2358() {
            return var31.getColorTexture();
        },

        // 858 obf: bootstrap.ge._igd
        method_2359(): void {
            method_6652(var26);
        },

        // 858 obf: bootstrap.ge._igf
        method_2360() {
            return var51.getColorTexture();
        }
    } as MiniMap;
    const var53 = new (CoordFine as typeof CoordFine & (new () => unknown))();
    let var54 = 0;
    const var55 = new ViewTransforms(mat4.identity(), mat4.identity(), vec3.create(), vec3.create());
    const var56 = mat4.identity();
    const var57 = mat4.identity();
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
    const method_6651 = (arg0: number, arg1: number): number => {
        let var1 = Math.ceil(Math.max(arg0, arg1) / (MapConstants.TILES_PER_SQUARE * var52.field_1990));
        var1 = Math.ceil(Math.sqrt(var1 * var1 + var1 * var1));
        return var1 + 1;
    };
    const var69 = new Array<
        { field_1978: number; field_1981: { field_1982: number; field_1983: number; field_1984: number }[] } | undefined
    >();
    const var70 = new Array<
        { squareX: number; squareZ: number; field_1981: { field_1982: number; field_1983: number; field_1984: number }[] } | undefined
    >();
    if (arg0.field_33 !== undefined && arg0.configProvider !== undefined && arg0.field_1975 !== undefined && arg0.field_1976 !== undefined) {
        var24 = arg0.field_33;
        var25 = arg0.configProvider;
        var28 = arg0.field_1975;
        var29 = arg0.field_1976;
        var30 = arg0.field_1977;
        var26 = method_6651(var28, var29);
        var27 = var26 * MapConstants.TILES_PER_SQUARE * var52.field_1990;
        var44 = var27;
        var31 = var24.method_193(var27, var27, true, false, false);
        var31.incRefCount();
        var51 = var24.method_193(var28, var29, true, true, false);
        var51.incRefCount();
    } else {
        throw new Error('1143 ');
    }

    // 858 obf: bootstrap.ge._iv
    var52.destroy = (): void => {
        var31.decRefCount();
        var51.decRefCount();
        if (var43 !== undefined) {
            var43.decRefCount();
        }
    };

    // 858 obf: bootstrap.ge._igk
    Object.defineProperty(var52, 'method_2361', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (arg0: number, arg1: number) => {
            if (arg0 === var28 && arg1 === var29) {
                return;
            }
            var55.method_827();
            var28 = arg0;
            var29 = arg1;
            var51.decRefCount();
            var51 = var24.method_193(var28, var29, true, true, false);
            var51.incRefCount();
            const var1_2 = method_6651(var28, var29);
            if (var1_2 !== var26) {
                method_6652(var1_2);
            }
        }
    });

    // 858 obf: bootstrap.ge._il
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
                    // 858 obf: bootstrap._gwe
                    field_851: number[];
                }
            ) => void
        ) => {
            if (!(var53 as { equals: (arg0: CoordFine) => unknown }).equals(arg1)) {
                var55.method_827();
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
                const var1_2 = Math.abs(arg1.field_851[0] - var32.field_851[0]);
                const var2_2 = Math.abs(arg1.field_851[2] - var32.field_851[2]);
                if (arg1.level !== var32.level || var1_2 > MapConstants.FINE_PER_SQUARE || var2_2 > MapConstants.FINE_PER_SQUARE || var32.level !== arg1.level) {
                    method_6652(var26);
                }
            }
            if (var33 !== undefined) {
                const var3_2 = Math.abs(arg1.field_851[0] - var33.field_851[0]) / MapConstants.FINE_PER_TILE;
                const var4_2 = Math.abs(arg1.field_851[2] - var33.field_851[2]) / MapConstants.FINE_PER_TILE;
                if (var3_2 > MapSquareConstants.field_1322 || var4_2 > MapSquareConstants.field_1322) {
                    var46 = true;
                }
            }
            if (var45) {
                method_6654(arg0, arg1);
            }
            if (var32 !== undefined) {
                if (var46) {
                    (
                        method_6655 as ((arg0_2: typeof arg0, arg1_2: typeof var32, arg2: typeof arg1) => boolean | undefined) &
                            typeof method_6655
                    )(arg0, var32, arg1);
                }
                (
                    method_6659 as ((arg0_2: typeof arg0, arg1_2: typeof arg1, arg2: number, arg3: number, arg4_2: typeof arg4) => void) &
                        typeof method_6659
                )(arg0, arg1, arg2, arg3, arg4);
            }
            var24.field_930.method_990(var24.field_930.field_1015, -1, -1);
            return var51.getColorTexture();
        }
    });
    method_6652 = (arg0: number): void => {
        var26 = arg0;
        if (!var45) {
            var44 = var27;
            if (var43 !== undefined) {
                var43.decRefCount();
            }
            var43 = var31;
        }
        var27 = var26 * MapConstants.TILES_PER_SQUARE * var52.field_1990;
        var31 = var24.method_193(var27, var27, true, false, false);
        var31.incRefCount();
        var45 = true;
    };

    const method_6653 = (arg0: unknown, arg1: CoordFine | undefined): void => {
        mat4.ortho(
            -var34 / 2,
            var34 / 2,
            -var34 / 2,
            var34 / 2,
            MapConstants.FINE_PER_TILE,
            MapConstants.FINE_PER_SQUARE,
            var55.projectionMatrix
        );
        mat4.ortho(-var34 / 2, var34 / 2, var34 / 2, -var34 / 2, MapConstants.FINE_PER_TILE, MapConstants.FINE_PER_SQUARE, var56);
        quat4.fromAngleAxis(var66, -Math.PI / 2, var61);
        var58.setOrientation(var61);
        var58.setPosition(arg1!.field_851);
        var58.getViewMatrix(var55.viewMatrix);
        var58.method_915(var55.field_856);
        var24.bindOnscreenFramebuffer(var31);
        var24.setViewport(0, 0, var27, var27);
        var24.setClipping(0, 0, var27, var27);
    };

    method_6654 = (arg0: World, arg1: CoordFine) => {
        let var1: number;
        let var2: number;

        const var3 = arg0.method_2036();
        if (var3 === null) {
            return;
        }
        for (let var4 = 0; var4 < var3.length; var4++) {
            const var5: MapElementType = var25.getConfigType(Js5ConfigGroup_.MELTYPE.groupId, var3[var4].field_1778) as MapElementType;
            if (var5 === null) {
                return;
            }
        }
        arg1.field_851[1] += MapConstants.FINE_PER_SQUARE / 2;
        arg1 = CoordFine(arg1);
        const var6 = var26;
        const var7 = var36;
        const var8 = var40;
        var34 = var26 * MapConstants.FINE_PER_SQUARE;
        var35 = (arg1.field_851[2] + var34 / 2) / MapConstants.FINE_PER_TILE;
        var36 = Math.floor(var35 / MapConstants.TILES_PER_SQUARE);
        var37 = (arg1.field_851[2] - var34 / 2) / MapConstants.FINE_PER_TILE;
        var38 = Math.floor(var37 / MapConstants.TILES_PER_SQUARE);
        var39 = (arg1.field_851[0] + var34 / 2) / MapConstants.FINE_PER_TILE;
        var40 = Math.floor(var39 / MapConstants.TILES_PER_SQUARE);
        var41 = (arg1.field_851[0] - var34 / 2) / MapConstants.FINE_PER_TILE;
        var42 = Math.floor(var41 / MapConstants.TILES_PER_SQUARE);
        arg1.field_851[0] = (var42 + var26 / 2) * MapConstants.FINE_PER_SQUARE;
        arg1.field_851[2] = (var38 + var26 / 2) * MapConstants.FINE_PER_SQUARE;
        method_6653(arg0, arg1);
        var24.gl.clearColor(var15.field_461, var15.field_462, var15.b, var15.a);
        var24.gl.clear(var24.gl.COLOR_BUFFER_BIT | var24.gl.DEPTH_BUFFER_BIT);
        if (var43 !== undefined) {
            const var9 = ((arg1.field_851[0] - var32!.field_851[0]) / MapConstants.FINE_PER_TILE) * var52.field_1990;
            const var10 = ((var32!.field_851[2] - arg1.field_851[2]) / MapConstants.FINE_PER_TILE) * var52.field_1990;
            const var11 = var27 / 2 - var44 / 2 - var9;
            const var12 = var27 / 2 - var44 / 2 - var10;
            const var13 = var27 / 2 + var44 / 2 - var9;
            const var14 = var27 / 2 + var44 / 2 - var10;
            var24.field_930.method_987(
                var11,
                var12,
                var13,
                var14,
                0xffffffff,
                0,
                0,
                1,
                1,
                var43.getColorTexture(),
                true,
                0,
                var27 / 2,
                var27 / 2
            );
            var24.field_930.method_486();
            var24.gl.clear(var24.gl.DEPTH_BUFFER_BIT);
        }
        if (var6 !== var26 || var7 !== var36 || var8 !== var40) {
            var1 = arg1.field_851[0] / MapConstants.FINE_PER_SQUARE;
            var2 = arg1.field_851[2] / MapConstants.FINE_PER_SQUARE;
            (var70.push.apply as ((arg0: typeof var70, arg1: typeof var69) => number) & typeof var70.push.apply)(var70, var69);
            var69.length = 0;
            for (let var15_2 = var42; var15_2 < var40; var15_2++) {
                for (let var16 = var38; var16 < var36; var16++) {
                    let var17:
                        | {
                              // 858 obf: bootstrap.level
                              level: unknown;
                              // 858 obf: bootstrap._cvc
                              squareX: number;
                              // 858 obf: bootstrap._cvd
                              squareZ: number;
                              // 858 obf: bootstrap._igm
                              field_1978: number;
                              // 858 obf: bootstrap._ign
                              field_1979: number;
                              // 858 obf: bootstrap._igo
                              field_1981: { field_1982: number; field_1983: number; field_1984: number }[];
                          }
                        | undefined = undefined;
                    for (let var18 = 0; var18 != var70.length; ++var18) {
                        if (var70[var18]!.squareX === var15_2 && var70[var18]!.squareZ === var16) {
                            var17 = var70[var18] as
                                | {
                                      // 858 obf: bootstrap.level
                                      level: unknown;
                                      // 858 obf: bootstrap._cvc
                                      squareX: number;
                                      // 858 obf: bootstrap._cvd
                                      squareZ: number;
                                      // 858 obf: bootstrap._igm
                                      field_1978: number;
                                      // 858 obf: bootstrap._ign
                                      field_1979: number;
                                      // 858 obf: bootstrap._igo
                                      field_1981: { field_1982: number; field_1983: number; field_1984: number }[];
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
                            field_1978: LODLevel.NONE,
                            field_1979: LODLevel.NONE,
                            field_1981: new Array<{ field_1982: number; field_1983: number; field_1984: number }>()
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
                            // 858 obf: bootstrap._cvc
                            squareX: number;
                            // 858 obf: bootstrap._cvd
                            squareZ: number;
                            // 858 obf: bootstrap._igm
                            field_1978: number;
                            // 858 obf: bootstrap._ign
                            field_1979: number;
                        },
                        arg1: {
                            // 858 obf: bootstrap._cvc
                            squareX: number;
                            // 858 obf: bootstrap._cvd
                            squareZ: number;
                            // 858 obf: bootstrap._igm
                            field_1978: number;
                            // 858 obf: bootstrap._ign
                            field_1979: number;
                        }
                    ) => number
                ) => ({ field_1978: number; field_1981: { field_1982: number; field_1983: number; field_1984: number }[] } | undefined)[]) &
                    typeof var69.sort
            )((arg0, arg1): number => {
                const var1_2 = Math.abs(arg0.squareX - var1) + Math.abs(arg0.squareZ - var2);
                const var2_2 = Math.abs(arg1.squareX - var1) + Math.abs(arg1.squareZ - var2);
                const var3 = (LODLevel.NONE - arg0.field_1978) * LODLevel.NONE + (LODLevel.NONE - arg0.field_1979);
                const var4 = (LODLevel.NONE - arg1.field_1978) * LODLevel.NONE + (LODLevel.NONE - arg1.field_1979);
                return (var3 - var4) * var26 + (var1_2 - var2_2);
            });
        }
        if (var22) {
            for (let var19 = 0; var19 != var69.length; ++var19) {
                var69[var19]!.field_1978 = LODLevel.NONE;
            }
            var22 = false;
        }
        var48.length = 0;
        for (let var20 = 0; var20 < var3.length; var20++) {
            const var21 = var3[var20].field_854;
            if (var21.level !== arg1.level) {
                continue;
            }
            let var22_2 = false;
            if (var21.x >= var41 && var21.x <= var39 && var21.z >= var37 && var21.z <= var35 && arg0.getSquare(Math.floor(var21.x / MapConstants.TILES_PER_SQUARE), Math.floor(var21.z / MapConstants.TILES_PER_SQUARE)) !== undefined) {
                var22_2 = true;
            } else {
                const var23: MapElementType = var25.getConfigType(
                    Js5ConfigGroup_.MELTYPE.groupId,
                    var3[var20].field_1778
                ) as MapElementType;
                const var24_2 = var23.method_2368();
                if (var24_2 !== undefined) {
                    if (var21.x + var24_2.field_1991 < var41 || var21.x + var24_2.field_1992 > var39 || var21.z + var24_2.field_1993 < var37 || var21.z + var24_2.field_1992 > var35) {
                        continue;
                    }
                    var22_2 = true;
                }
            }
            if (var22_2) {
                var48.push({
                    field_1982: var3[var20].field_1778,
                    field_1983: var21.x * MapConstants.FINE_PER_TILE,
                    field_1984: var21.z * MapConstants.FINE_PER_TILE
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

    method_6655 = (arg0, arg1: CoordFine | undefined, arg2) => {
        if (ShaderManager.isPreloadingShaders() || ShaderManager.isShaderDeferred()) {
            return true;
        }
        method_6653(arg0, var32);
        const var1 = EffectManager.getEffectState();
        (
            EffectManager.method_449 as ((arg0: null) => void) & typeof EffectManager.method_449 as ((arg0: unknown) => void) &
                (((arg0: null) => void) & typeof EffectManager.method_449)
        )(EffectManager.method_448());
        const var2 = var1!.method_272();
        var1!.method_270();
        var24.field_930.method_990(var24.field_930.field_1016, var27, var27);
        var46 = var69.length > var9;
        var49.length = 0;
        var49.push.apply(var49, var48);
        for (let var3 = 0; var3 < Math.min(var69.length, var9); ++var3) {
            const var4 = var69.shift();
            if (
                !method_6657(
                    arg0,
                    var4 as
                        | {
                              // 858 obf: bootstrap._cvc
                              squareX: number;
                              // 858 obf: bootstrap._cvd
                              squareZ: number;
                              // 858 obf: bootstrap._igm
                              field_1978: number;
                              // 858 obf: bootstrap._ign
                              field_1979: number;
                              // 858 obf: bootstrap._igt
                              field_1980: Int8Array;
                              // 858 obf: bootstrap._igo
                              field_1981: { field_1982: number; field_1983: number; field_1984: number }[];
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
            if (var69[var5]!.field_1981 !== undefined) {
                var49.push.apply(var49, var69[var5]!.field_1981);
            }
        }
        for (let var6 = 0; var6 < var70.length; ++var6) {
            if (var70[var6]!.field_1981 !== undefined) {
                var49.push.apply(var49, var70[var6]!.field_1981);
            }
        }
        var24.field_930.method_486();
        var24.bindOnscreenFramebuffer(null);
        if (var2) {
            var1!.method_271();
        }
        EffectManager.method_449(var1!);
        if (!var46) {
            if (var33 === undefined) {
                var33 = CoordFine(arg2);
            } else {
                var33.set(arg2);
            }
        }
    };

    const method_6656 = (arg0: number, arg1: number): void => {
        (var69.push.apply as ((arg0: typeof var69, arg1: typeof var70) => number) & typeof var69.push.apply)(var69, var70);
        var70.length = 0;
        for (let var1 = 0; var1 < var69.length; ++var1) {
            const var2 = var69[var1];
            if (Math.abs((var2 as typeof var2 & { squareX: number }).squareX - arg0) + Math.abs((var2 as typeof var2 & { squareZ: number }).squareZ - arg1) <= 1) {
                (var2 as typeof var2 & { field_1979: number }).field_1979 = LODLevel.NONE;
                if ((var2 as typeof var2 & { field_1980: unknown }).field_1980 !== undefined) {
                    for (let var3 = 0; var3 != (var2 as typeof var2 & { field_1980: { length: number } }).field_1980.length; ++var3) {
                        (var2 as typeof var2 & { field_1980: number[] }).field_1980[var3] = LODLevel.NONE;
                    }
                }
            }
        }
    };

    const method_6657 = (
        arg0: {
            // 858 obf: bootstrap._vef
            getSquare: (
                arg0: number,
                arg1: number
            ) => {
                getTerrain: () => {
                    method_1096: () => number;
                    method_1150: (arg0: unknown, arg1: unknown, arg2: number | undefined) => unknown;
                    getNode: () => unknown;
                    method_1099: () => boolean;
                };
                getWaterContainer: () => {
                    method_1096: () => number;
                    method_1150: (arg0: unknown, arg1: unknown) => unknown;
                    getNode: () => unknown;
                };
                method_1400: () => boolean;
                method_1402: () => { method_699: () => boolean; method_1342: () => unknown };
                locationContainers: { field_1332: unknown }[][];
                getLocationContainer: (
                    arg0: number,
                    arg1: number
                ) => { method_1099: () => boolean; method_1096: () => number; getNode: () => unknown };
            };

            // 858 obf: bootstrap._vei
            method_1125: () => { isVisibleFrom: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown };
        },
        arg1:
            | {
                  // 858 obf: bootstrap._cvc
                  squareX: number;
                  // 858 obf: bootstrap._cvd
                  squareZ: number;
                  // 858 obf: bootstrap._igm
                  field_1978: number;
                  // 858 obf: bootstrap._ign
                  field_1979: number;
                  // 858 obf: bootstrap._igt
                  field_1980: Int8Array;
                  // 858 obf: bootstrap._igo
                  field_1981: { field_1982: number; field_1983: number; field_1984: number }[];
              }
            | undefined,
        arg2: CoordFine | undefined
    ): boolean => {
        let var1: {
            method_1096: () => number;
            method_1150: (arg0: unknown, arg1: unknown, arg2: number | undefined) => unknown;
            getNode: () => unknown;
            method_1099: () => boolean;
        };

        let var2 = true;
        const var3 = arg1!.squareX;
        const var4 = arg1!.squareZ;
        const var5 = arg0.getSquare(var3, var4);
        if (var5 === undefined) {
            return false;
        }
        {
            var1 = var5.getTerrain();
            if (var1 !== null) {
                const var6 = arg1!.field_1978 > var1.method_1096();
                if (var6) {
                    var24.enableDepthMask();
                    var1.method_1150(var55, (var1.getNode() as { getWorldTransform: () => unknown }).getWorldTransform(), undefined);
                    var24.disableDepthMask();
                    arg1!.field_1978 = var1.method_1096();
                    method_6656(var3, var4);
                }
                if (!var1.method_1099()) {
                    var2 = false;
                }
            } else {
                return false;
            }
        }
        {
            if (arg1!.field_1978 < LODLevel.NONE) {
                const var7 = var5.getWaterContainer();
                if (var7 !== null) {
                    if (arg1!.field_1979 > var7.method_1096()) {
                        var24.disableDepth();
                        var7.method_1150(var55, (var7.getNode() as { getWorldTransform: () => unknown }).getWorldTransform());
                        var24.enableDepth();
                        arg1!.field_1979 = var7.method_1096();
                        if (arg1!.field_1980 !== undefined) {
                            for (let var8 = 0; var8 != arg1!.field_1980.length; ++var8) {
                                arg1!.field_1980[var8] = LODLevel.NONE;
                            }
                        }
                    }
                    if (arg1!.field_1979 === LODLevel.NONE || !var1.method_1099()) {
                        var2 = false;
                    }
                } else if (var5.method_1400()) {
                    var2 = false;
                }
            }
        }
        {
            if (arg1!.field_1978 < LODLevel.NONE && arg1!.field_1978 <= LODConstants.method_1394()) {
                const var9 = arg0.method_1125();
                const var10_2 = var5.method_1402();
                arg1!.field_1981.length = 0;
                if (var5.locationContainers !== null) {
                    for (let var11 = 0; var11 < var5.locationContainers.length; var11++) {
                        for (let var12 = 0; var12 < var5.locationContainers[var11].length; var12++) {
                            if (var5.locationContainers[var11][var12] === null) {
                                return false;
                            }
                            if ((var5.locationContainers[var11][var12].field_1332 as { length: number }).length > 0) {
                                if (!method_6658(var5.locationContainers[var11][var12].field_1332 as { config: { getMapElement: () => number }; coord: { x: number; z: number }; }[], arg1, var3, var4, var9)) {
                                    return false;
                                }
                            }
                        }
                    }
                }
                if (var10_2 === null) {
                    return false;
                }
                if (!var10_2.method_699()) {
                    return false;
                }
                const var13 = var10_2.method_1342();
                if (var13 === null) {
                    return false;
                }
                if (arg1!.field_1980 === undefined) {
                    arg1!.field_1980 = new Int8Array(MapConstants.TILES_PER_SQUARE * MapConstants.TILES_PER_SQUARE);
                    for (let var14 = 0; var14 != arg1!.field_1980.length; ++var14) {
                        arg1!.field_1980[var14] = LODLevel.NONE;
                    }
                }
                let var15 = 0;
                for (let var16 = 0; var16 < (var13 as typeof var13 & { length: number }).length; var16++) {
                    const var17 = (var13 as typeof var13 & unknown[])[var16];
                    const var18 = (var17 as { x: number }).x + var3 * MapConstants.TILES_PER_SQUARE;
                    const var19 = (var17 as { z: number }).z + var4 * MapConstants.TILES_PER_SQUARE;
                    const var20 = (var17 as { config: { getMapElement: () => number } }).config.getMapElement();
                    if (var20 !== -1) {
                        const var21 = (var17 as { x: number }).x + var3 * MapConstants.TILES_PER_SQUARE;
                        const var22 = (var17 as { z: number }).z + var4 * MapConstants.TILES_PER_SQUARE;
                        if (var21 >= var41 && var21 <= var39 && var22 >= var37 && var22 <= var35 && (var17 as { level: number }).level === arg2!.level) {
                            arg1!.field_1981.push({
                                field_1982: var20,
                                field_1983: var21 * MapConstants.FINE_PER_TILE,
                                field_1984: var22 * MapConstants.FINE_PER_TILE
                            });
                        }
                    }
                    if (var23) {
                        if (var15 < var10) {
                            const var23_2 = var18 % MapConstants.TILES_PER_SQUARE;
                            const var24_2 = var19 % MapConstants.TILES_PER_SQUARE;
                            const var25_2 = var5.getLocationContainer(var23_2, var24_2);
                            if (var25_2 !== undefined && var25_2 !== null) {
                                const var26 = var23_2 + var24_2 * MapConstants.TILES_PER_SQUARE;
                                if (var25_2.method_1099()) {
                                    if (arg1!.field_1980[var26] > var25_2.method_1096()) {
                                        var24.disableDepth();
                                        const var27 = var25_2.getNode();
                                        const var28 = (var27 as { getChildren: () => unknown }).getChildren();
                                        if (var28 !== undefined) {
                                            let var29 = (var27 as { getWorldTransform: () => unknown }).getWorldTransform();
                                            var15 += (var28 as typeof var28 & { length: number }).length;
                                            arg1!.field_1980[var26] = var25_2.method_1096();
                                            for (let var30 = 0; var30 < (var28 as typeof var28 & { length: number }).length; var30++) {
                                                var29 = (var27 as { getWorldTransform: () => unknown }).getWorldTransform();
                                                const var31 = (var28 as typeof var28 & { getEntity: () => unknown }[])[var30].getEntity();
                                                if (var31 !== undefined) {
                                                    if ((var31 as typeof var31 & { field_1218: unknown }).field_1218 !== undefined) {
                                                        const var32 = mat4.create();
                                                        (
                                                            mat4.set as ((
                                                                arg0: typeof var29,
                                                                arg1: typeof var32
                                                            ) => number[] | Float32Array<ArrayBufferLike>) &
                                                                typeof mat4.set
                                                        )(var29, var32);
                                                        if ((var31 as typeof var31 & { method_1129: () => unknown }).method_1129() === null) {
                                                            return false;
                                                        }
                                                        const var33 =
                                                            (
                                                                var31 as typeof var31 & {
                                                                    method_1129: () => { getLocWidth: (arg0: unknown) => number };
                                                                }
                                                            )
                                                                .method_1129()
                                                                .getLocWidth((var31 as typeof var31 & { angle: unknown }).angle) *
                                                            MapConstants.FINE_PER_TILE;
                                                        const var34 =
                                                            (
                                                                var31 as typeof var31 & {
                                                                    method_1129: () => { getLocLength: (arg0: unknown) => number };
                                                                }
                                                            )
                                                                .method_1129()
                                                                .getLocLength((var31 as typeof var31 & { angle: unknown }).angle) *
                                                            MapConstants.FINE_PER_TILE;
                                                        var32[12] +=
                                                            (var31 as typeof var31 & { field_1218: number }).field_1218 *
                                                                MapConstants.FINE_PER_TILE +
                                                            var33 / 2;
                                                        var32[14] +=
                                                            (var31 as typeof var31 & { field_1217: number }).field_1217 *
                                                                MapConstants.FINE_PER_TILE +
                                                            var34 / 2;
                                                        (
                                                            var31 as typeof var31 & {
                                                                method_1149: (
                                                                    arg0: number,
                                                                    arg1: Float32Array<ArrayBuffer>,
                                                                    arg2: Float32Array<ArrayBufferLike>,
                                                                    arg3: Float32Array<ArrayBufferLike>,
                                                                    arg4: number,
                                                                    arg5: unknown
                                                                ) => void;
                                                            }
                                                        ).method_1149(
                                                            0,
                                                            var32,
                                                            var55.viewMatrix,
                                                            var55.projectionMatrix,
                                                            0,
                                                            (var53 as { level: unknown }).level
                                                        );
                                                        (
                                                            var31 as typeof var31 & {
                                                                method_1150: (
                                                                    arg0: ViewTransforms,
                                                                    arg1: Float32Array<ArrayBuffer>,
                                                                    arg2: number,
                                                                    arg3: number
                                                                ) => void;
                                                            }
                                                        ).method_1150(var55, var32, 0, 0);
                                                    } else {
                                                        (
                                                            var31 as typeof var31 & {
                                                                method_1149: (
                                                                    arg0: number,
                                                                    arg1: unknown,
                                                                    arg2: Float32Array<ArrayBufferLike>,
                                                                    arg3: Float32Array<ArrayBufferLike>,
                                                                    arg4: number,
                                                                    arg5: unknown
                                                                ) => void;
                                                            }
                                                        ).method_1149(
                                                            0,
                                                            var29,
                                                            var55.viewMatrix,
                                                            var55.projectionMatrix,
                                                            0,
                                                            (var53 as { level: unknown }).level
                                                        );
                                                        (
                                                            var31 as typeof var31 & {
                                                                method_1150: (
                                                                    arg0: ViewTransforms,
                                                                    arg1: unknown,
                                                                    arg2: number,
                                                                    arg3: number
                                                                ) => void;
                                                            }
                                                        ).method_1150(var55, var29, 0, 0);
                                                    }
                                                }
                                            }
                                            if (var15 >= var10) {
                                                var2 = false;
                                            }
                                        }
                                        var24.enableDepth();
                                    }
                                } else {
                                    var2 = false;
                                    var24.enableDepth();
                                }
                            } else {
                                var2 = false;
                            }
                        } else {
                            var2 = false;
                        }
                    } else {
                        if ((var17 as { level: number }).level !== arg2!.level || !var9.isVisibleFrom(arg2!.level, (var17 as { level: unknown }).level, var18, var19)) {
                            continue;
                        }
                        const var35_2 = (var17 as { config: { getMSI: () => number } }).config.getMSI();
                        if (var35_2 !== -1) {
                            const var36 = var25.getConfigType(Js5ConfigGroup_.MSITYPE.groupId, var35_2);
                            if (var36 === null) {
                                var2 = false;
                            }
                            let var37_2 = 0;
                            if ((var17 as { config: { getMSIRotate: () => unknown } }).config.getMSIRotate()) {
                                var37_2 =
                                    ((var17 as { angle: number }).angle +
                                        (var17 as { config: { getMSIAngle: () => number } }).config.getMSIAngle()) &
                                    3;
                            }
                            const var38 = (
                                var36 as {
                                    getSprite: (
                                        arg0: {
                                            // 858 obf: bootstrap._mjd
                                            method_193: (
                                                arg0: number,
                                                arg1: number,
                                                arg2: boolean,
                                                arg3: boolean,
                                                arg4: boolean
                                            ) => Framebuffer;
                                            // 858 obf: bootstrap._mhf
                                            field_930: {
                                                method_990: (arg0: unknown, arg1: number, arg2: number) => void;
                                                field_1015: unknown;
                                                method_987: (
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
                                                method_486: () => void;
                                                field_1016: unknown;
                                                method_988: (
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
                                                method_989: (
                                                    arg0: Float32Array,
                                                    arg1: Float32Array,
                                                    arg2: number,
                                                    arg3: unknown,
                                                    arg4: unknown,
                                                    arg5: number,
                                                    arg6: boolean
                                                ) => void;
                                                method_882: (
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
                                                        // 858 obf: bootstrap.width
                                                        width: number;
                                                        // 858 obf: bootstrap.height
                                                        height: number;
                                                    },
                                                    arg10: boolean
                                                ) => void;
                                                method_980: (arg0: number[], arg1: unknown, arg2: unknown, arg3: boolean) => void;
                                                method_985: (
                                                    arg0: number,
                                                    arg1: number,
                                                    arg2: number,
                                                    arg3: number,
                                                    arg4: number,
                                                    arg5: unknown,
                                                    arg6: boolean
                                                ) => void;
                                            };

                                            // 858 obf: bootstrap._mjh
                                            bindOnscreenFramebuffer: (
                                                arg0: {
                                                    getColorTexture: () => unknown;
                                                    incRefCount: () => void;
                                                    decRefCount: () => void;
                                                } | null
                                            ) => void;

                                            // 858 obf: bootstrap._mhu
                                            setViewport: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

                                            // 858 obf: bootstrap._mic
                                            setClipping: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                                            // 858 obf: bootstrap.gl
                                            gl: WebGLRenderingContext;

                                            // 858 obf: bootstrap._miq
                                            enableDepthMask: () => void;

                                            // 858 obf: bootstrap._mis
                                            disableDepthMask: () => void;

                                            // 858 obf: bootstrap._mij
                                            disableDepth: () => void;

                                            // 858 obf: bootstrap._mil
                                            enableDepth: () => void;
                                        },
                                        arg1: number,
                                        arg2: unknown
                                    ) => unknown;
                                }
                            ).getSprite(var24, var37_2, (var17 as { config: { getMSIMirror: () => unknown } }).config.getMSIMirror());
                            if (var38 === null) {
                                var2 = false;
                            } else if (var38 !== undefined) {
                                let var39_2 = (var36 as { method_2175: () => number }).method_2175();
                                if (var39_2 === undefined || var39_2 === 0) {
                                    var39_2 = 0xffffffff;
                                } else {
                                    var39_2 = (var39_2 << 8) | 255;
                                }

                                var24.field_930.method_988(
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
                    if ((var17 as { level: number }).level !== arg2!.level || !var9.isVisibleFrom(arg2!.level, (var17 as { level: unknown }).level, var18, var19)) {
                        continue;
                    }
                    if ((var17 as { config: { getMSI: () => number } }).config.getMSI() !== -1) {
                        continue;
                    }
                    var59[0] = var18 * MapConstants.FINE_PER_TILE;
                    var59[2] = var19 * MapConstants.FINE_PER_TILE;
                    let var40 = 0xffffffff;
                    if ((var17 as { config: { getActive: () => unknown } }).config.getActive()) {
                        var40 = 0xff0000ff;
                    }
                    if ((var17 as { shape: number }).shape === LocShape.WALL_STRAIGHT || (var17 as { shape: number }).shape === LocShape.WALL_L) {
                        if ((var17 as { angle: number }).angle === 0) {
                            var60[0] = var59[0];
                            var60[2] = var59[2] + MapConstants.FINE_PER_TILE;
                        } else if ((var17 as { angle: number }).angle === 1) {
                            var60[0] = var59[0] + MapConstants.FINE_PER_TILE;
                            var60[2] = var59[2] = var59[2] + MapConstants.FINE_PER_TILE;
                        } else if ((var17 as { angle: number }).angle === 2) {
                            var60[0] = var59[0] = var59[0] + MapConstants.FINE_PER_TILE;
                            var60[2] = var59[2] + MapConstants.FINE_PER_TILE;
                        } else if ((var17 as { angle: number }).angle === 3) {
                            var60[0] = var59[0] + MapConstants.FINE_PER_TILE;
                            var60[2] = var59[2];
                        }

                        var24.field_930.method_989(var59, var60, 1, var56, var55.viewMatrix, var40, false);
                    }
                    if ((var17 as { shape: number }).shape === LocShape.WALL_SQUARECORNER) {
                        if ((var17 as { angle: number }).angle === 0) {
                            var60[0] = var59[0];
                            var60[2] = var59[2];
                        } else if ((var17 as { angle: number }).angle === 1) {
                            var60[0] = var59[0] = var59[0] + MapConstants.FINE_PER_TILE;
                            var60[2] = var59[2];
                        } else if ((var17 as { angle: number }).angle === 2) {
                            var60[0] = var59[0] = var59[0] + MapConstants.FINE_PER_TILE;
                            var60[2] = var59[2] = var59[2] + MapConstants.FINE_PER_TILE;
                        } else if ((var17 as { angle: number }).angle === 3) {
                            var60[0] = var59[0];
                            var60[2] = var59[2] = var59[2] + MapConstants.FINE_PER_TILE;
                        }

                        var24.field_930.method_989(var59, var60, 1, var56, var55.viewMatrix, var40, false);
                    }
                    if ((var17 as { shape: number }).shape === LocShape.WALL_DIAGONAL) {
                        if ((var17 as { angle: number }).angle === 0 || (var17 as { angle: number }).angle === 2) {
                            var60[0] = var59[0] + MapConstants.FINE_PER_TILE;
                            var60[2] = var59[2] + MapConstants.FINE_PER_TILE;
                        } else {
                            var60[0] = var59[0] + MapConstants.FINE_PER_TILE;
                            var60[2] = var59[2];
                            var59[2] += MapConstants.FINE_PER_TILE;
                        }
                        var24.field_930.method_989(var59, var60, 1, var56, var55.viewMatrix, var40, false);
                    }
                }
            }
        }
        return var2;
    };

    const method_6658 = (
        arg0: { config: { getMapElement: () => number }; coord: { x: number; z: number } }[],
        arg1:
            | {
                  // 858 obf: bootstrap._igo
                  field_1981: { field_1982: number; field_1983: number; field_1984: number }[];
              }
            | undefined,
        arg2?: number,
        arg3?: number,
        arg4?: { isVisibleFrom: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown },
        arg5?: unknown
    ): boolean => {
        for (let var1 = 0; var1 < arg0.length; var1++) {
            const var2 = arg0[var1];
            if (var2.config === null) {
                return false;
            }
            if (var2.config === undefined) {
                continue;
            }
            const var3 = var2.config.getMapElement();
            if (var3 !== -1) {
                const var4 = var2.coord.x;
                const var5 = var2.coord.z;
                if (var4 >= var41 && var4 <= var39 && var5 >= var37 && var5 <= var35) {
                    arg1!.field_1981.push({
                        field_1982: var3,
                        field_1983: var4 * MapConstants.FINE_PER_TILE,
                        field_1984: var5 * MapConstants.FINE_PER_TILE
                    });
                }
            }
        }
        return true;
    };

    method_6659 = (
        arg0: World,
        arg1,
        arg2: number,
        arg3: number,
        arg4?: (
            arg0: MiniMap,
            arg1: {
                // 858 obf: bootstrap._gwe
                field_851: number[];
            }
        ) => void
    ): void => {
        var24.bindOnscreenFramebuffer(var51);
        var24.setViewport(0, 0, var28, var29);
        var24.setClipping(0, 0, var28, var29);
        var24.gl.clearColor(0, 0, 0, 0);
        var24.gl.clear(var24.gl.COLOR_BUFFER_BIT | var24.gl.DEPTH_BUFFER_BIT);
        var24.field_930.method_990(var24.field_930.field_1016, var28, var29);
        {
            const var1 = ((arg1.field_851[0] - var32!.field_851[0]) / MapConstants.FINE_PER_TILE) * var52.field_1990;
            const var2 = ((var32!.field_851[2] - arg1.field_851[2]) / MapConstants.FINE_PER_TILE) * var52.field_1990;
            const var3 = (var28 / 2 - var27 / 2 - var1) * arg3;
            const var4 = (var29 / 2 - var27 / 2 - var2) * arg3;
            const var5_2 = (var28 / 2 + var27 / 2 - var1) * arg3;
            const var6 = (var29 / 2 + var27 / 2 - var2) * arg3;
            {
                var24.field_930.method_987(
                    var3,
                    var4,
                    var5_2,
                    var6,
                    0xffffffff,
                    0,
                    0,
                    1,
                    1,
                    var31.getColorTexture(),
                    true,
                    -arg2,
                    var28 / 2,
                    var29 / 2
                );
            }
            const var7 = ((var28 / var52.field_1990) * MapConstants.FINE_PER_TILE) / 2;
            const var8 = ((var29 / var52.field_1990) * MapConstants.FINE_PER_TILE) / 2;
            mat4.ortho(-var7, var7, var8, -var8, MapConstants.FINE_PER_TILE, MapConstants.FINE_PER_SQUARE, var55.projectionMatrix);
            quat4.fromAngleAxis(var66, -Math.PI / 2, var61);
            var58.setOrientation(var61);
            quat4.fromAngleAxis(var67, arg2, var61);
            var58.rotate(var61);
            arg1.field_851[1] += MapConstants.FINE_PER_SQUARE / 2;
            var58.setPosition(arg1.field_851);
            var58.getViewMatrix(var55.viewMatrix);
            var58.method_915(var55.field_856);
            const var9 = var28 * (MapConstants.FINE_PER_TILE * var52.field_1990);
            const var10 = var29 * (MapConstants.FINE_PER_TILE * var52.field_1990);
            const var11 = arg1.field_851[0] - var9;
            const var12 = arg1.field_851[0] + var9;
            const var13 = arg1.field_851[2] - var10;
            const var14 = arg1.field_851[2] + var10;
            mat4.multiply(var55.projectionMatrix, var55.viewMatrix, var63);
            for (let var15 = 0; var15 < var49.length; var15++) {
                const var16 = var49[var15];
                if (var16.field_1983 >= var11 && var16.field_1983 < var12) {
                    if (var16.field_1984 >= var13 && var16.field_1984 < var14) {
                        var5(
                            var16.field_1982,
                            var16.field_1983 + MapConstants.FINE_PER_TILE / 2,
                            var16.field_1984 + MapConstants.FINE_PER_TILE / 2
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
        var24.field_930.method_486();
        var24.bindOnscreenFramebuffer(null);
    };

    var52.method_2362 = (arg0: unknown, arg1: number, arg2: number) => {
        let var1 = var25.getConfigType(Js5ConfigGroup_.MELTYPE.groupId, arg0);
        if (var1 === null) {
            return;
        }
        if ((var1 as typeof var1 & { method_2369: () => unknown }).method_2369()) {
            var1 = (var1 as typeof var1 & { method_2370: () => unknown }).method_2370();
            if (var1 === undefined || var1 === null) {
                return;
            }
        }
        if (!(var1 as typeof var1 & { method_2371: () => unknown }).method_2371()) {
            return;
        }
        if (!(var1 as typeof var1 & { getMinimap: () => unknown }).getMinimap()) {
            return;
        }
        if ((var1 as typeof var1 & { method_2368: () => unknown }).method_2368() !== undefined) {
            method_6660(
                (
                    var1 as typeof var1 & {
                        method_2368: () => {
                            // 858 obf: bootstrap._quq
                            field_1985: number[];
                            // 858 obf: bootstrap._ttq
                            field_1986: unknown;
                            // 858 obf: bootstrap._ttl
                            field_1987: unknown;
                            // 858 obf: bootstrap._ttn
                            field_1988: unknown[];
                            // 858 obf: bootstrap._tto
                            field_1989: number[];
                        };
                    }
                ).method_2368(),
                arg1,
                arg2
            );
            return;
        }
        const var2 = (
            var1 as typeof var1 & {
                getSprite: (arg0: {
                    // 858 obf: bootstrap._mjd
                    method_193: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
                    // 858 obf: bootstrap._mhf
                    field_930: {
                        method_990: (arg0: unknown, arg1: number, arg2: number) => void;
                        field_1015: unknown;
                        method_987: (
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
                        method_486: () => void;
                        field_1016: unknown;
                        method_988: (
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
                        method_989: (
                            arg0: Float32Array,
                            arg1: Float32Array,
                            arg2: number,
                            arg3: unknown,
                            arg4: unknown,
                            arg5: number,
                            arg6: boolean
                        ) => void;
                        method_882: (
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
                                // 858 obf: bootstrap.width
                                width: number;
                                // 858 obf: bootstrap.height
                                height: number;
                            },
                            arg10: boolean
                        ) => void;
                        method_980: (arg0: number[], arg1: unknown, arg2: unknown, arg3: boolean) => void;
                        method_985: (
                            arg0: number,
                            arg1: number,
                            arg2: number,
                            arg3: number,
                            arg4: number,
                            arg5: unknown,
                            arg6: boolean
                        ) => void;
                    };

                    // 858 obf: bootstrap._mjh
                    bindOnscreenFramebuffer: (
                        arg0: { getColorTexture: () => unknown; incRefCount: () => void; decRefCount: () => void } | null
                    ) => void;

                    // 858 obf: bootstrap._mhu
                    setViewport: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

                    // 858 obf: bootstrap._mic
                    setClipping: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                    // 858 obf: bootstrap.gl
                    gl: WebGLRenderingContext;

                    // 858 obf: bootstrap._miq
                    enableDepthMask: () => void;

                    // 858 obf: bootstrap._mis
                    disableDepthMask: () => void;

                    // 858 obf: bootstrap._mij
                    disableDepth: () => void;

                    // 858 obf: bootstrap._mil
                    enableDepth: () => void;
                }) => unknown;
            }
        ).getSprite(var24);
        if (var2 === undefined || var2 === null) {
            return;
        }
        let var3 = var30;
        if ((var1 as typeof var1 & { method_2372: () => number }).method_2372() > 0) {
            var3 = (var1 as typeof var1 & { method_2372: () => number }).method_2372();
        }
        const var4 = var3 / var50;
        let var5 = 0;
        let var6_2 = 0;
        let var7_2 = 0;
        let var8 = 0;
        const selector = (var1 as typeof var1 & { method_2373: () => number }).method_2373();
        if (selector === MapElementHorizontalAlignment.field_1446) {
            var5 = 0;
            var6_2 = (var2 as typeof var2 & { width: number }).width * var4;
        } else if (selector === MapElementHorizontalAlignment.field_1447) {
            var5 = Math.floor((var2 as typeof var2 & { width: number }).width / 2) * var4;
            var6_2 = Math.ceil((var2 as typeof var2 & { width: number }).width / 2) * var4;
        } else if (selector === MapElementHorizontalAlignment.field_1448) {
            var5 = (var2 as typeof var2 & { width: number }).width * var4;
            var6_2 = 0;
        }
        const selector2 = (var1 as typeof var1 & { method_2374: () => number }).method_2374();
        if (selector2 === MapElementVerticalAlignment.field_1972) {
            var7_2 = 0;
            var8 = (var2 as typeof var2 & { height: number }).height * var4;
        } else if (selector2 === MapElementVerticalAlignment.field_1973) {
            var7_2 = Math.floor((var2 as typeof var2 & { height: number }).height / 2) * var4;
            var8 = Math.ceil((var2 as typeof var2 & { height: number }).height / 2) * var4;
        } else if (selector2 === MapElementVerticalAlignment.field_1974) {
            var7_2 = (var2 as typeof var2 & { height: number }).height * var4;
            var8 = 0;
        }
        (
            var6 as ((arg0: typeof var2, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number) => void) &
                typeof var6
        )(var2, arg1, arg2, var5, var7_2, var6_2, var8);
    };
    var5 = var52.method_2362;
    var52.method_2363 = (arg0, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number): void => {
        method_6661(arg1, arg2, var63);
        var24.field_930.method_882(var64.x - arg3, var64.y - arg4, var64.x + arg5, var64.y + arg6, 0xffffffff, 0, 0, 1, 1, arg0, false);
    };
    var6 = var52.method_2363;
    var52.method_2364 = (arg0, arg1: number, arg2: number): void => {
        var59[0] = arg1;
        var59[2] = arg2;
        const var1 = arg0.method_409();
        const var2 = var1.method_321(arg0.method_394());
        var24.field_930.method_988(
            var59,
            var2.field_406,
            var2.field_407,
            var55.projectionMatrix,
            var55.viewMatrix,
            0xffffffff,
            var2.field_314,
            var2.field_315,
            var2.field_316,
            var2.field_317,
            var1.method_315(),
            false
        );
    };

    method_6660 = (arg0, arg1: number, arg2: number): void => {
        var65.length = arg0.field_1985.length;
        for (let var1 = 0; var1 < var65.length; var1 += 2) {
            method_6661(arg0.field_1985[var1] + arg1, arg0.field_1985[var1 + 1] + arg2, var63);
            var65[var1] = var64.x;
            var65[var1 + 1] = var64.y;
        }
        var24.field_930.method_980(var65, arg0.field_1986, arg0.field_1987, false);
        for (let var2 = 0; var2 < var65.length - 2; var2 += 2) {
            var24.field_930.method_985(
                var65[var2],
                var65[var2 + 1],
                var65[var2 + 2],
                var65[var2 + 3],
                1,
                arg0.field_1988[arg0.field_1989[var2 / 2]],
                false
            );
        }
        var24.field_930.method_985(
            var65[var65.length - 2],
            var65[var65.length - 1],
            var65[0],
            var65[1],
            1,
            arg0.field_1988[arg0.field_1989[var65.length / 2 - 1]],
            false
        );
    };

    method_6661 = (arg0: number, arg1: number, arg2: Float32Array): void => {
        var62[0] = arg2[0] * arg0 + arg2[8] * arg1 + arg2[12];
        var62[1] = arg2[1] * arg0 + arg2[9] * arg1 + arg2[13];
        var62[3] = arg2[3] * arg0 + arg2[11] * arg1 + arg2[15];
        var64.x = ((var62[0] / var62[3] + 1) * var28) / 2;
        var64.y = ((var62[1] / var62[3] + 1) * var29) / 2;
    };

    // 858 obf: bootstrap.ge._igz
    Object.defineProperty(var52, 'method_2365', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (
            arg0: number,
            arg1: {
                // 858 obf: bootstrap._tqw
                method_409: () => {
                    method_321: (arg0: unknown) => { field_314: unknown; field_315: unknown; field_316: unknown; field_317: unknown };
                    method_315: () => unknown;
                };

                // 858 obf: bootstrap._tqx
                method_394: () => unknown;
            },
            arg2: number,
            arg3: number,
            arg4: number[] | Float32Array<ArrayBufferLike>
        ): void => {
            vec3.set(arg4, var59);
            var52.method_2366((var53 as { field_851: number[] }).field_851, var59, var54);
            const var1 = ((var28 / var52.field_1990) * MapConstants.FINE_PER_TILE) / 2;
            const var2 = ((var29 / var52.field_1990) * MapConstants.FINE_PER_TILE) / 2;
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
            const var12 = arg1.method_409();
            const var13 = var12.method_321(arg1.method_394());
            var24.field_930.method_987(
                var8,
                var9,
                var10,
                var11,
                0xffffffff,
                var13.field_314,
                var13.field_315,
                var13.field_316,
                var13.field_317,
                var12.method_315(),
                false,
                arg0 - var54,
                var28 / 2,
                var29 / 2
            );
        }
    });

    // 858 obf: bootstrap.ge._ihc
    var52.method_2366 = (arg0: number[], arg1: Float32Array, arg2: number): void => {
        const var1 = Math.sin(arg2);
        const var2 = Math.cos(arg2);
        arg1[0] -= arg0[0];
        arg1[2] -= arg0[2];
        const var3 = arg1[0] * var2 - arg1[2] * var1;
        const var4 = arg1[0] * var1 + arg1[2] * var2;
        arg1[0] = var3;
        arg1[2] = var4;
    };

    // 858 obf: bootstrap.ge._ihd
    Object.defineProperty(var52, 'method_2367', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (arg0: number[] | Float32Array<ArrayBufferLike>, arg1?: unknown): boolean => {
            vec3.set(arg0, var59);
            var52.method_2366((var53 as { field_851: number[] }).field_851, var59, var54);
            const var1 = ((var28 / var52.field_1990) * MapConstants.FINE_PER_TILE) / 2;
            if (var59[0] > var1 || var59[0] < -var1) {
                return false;
            }
            const var2 = ((var29 / var52.field_1990) * MapConstants.FINE_PER_TILE) / 2;
            if (var59[2] > var2 || var59[2] < -var2) {
                return false;
            }
            return true;
        }
    });
    return var52;
};
