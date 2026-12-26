import type { Texture2D } from '../../../../hal/render/textures/Texture2D';
import type { MapSquare } from '../entities/MapSquare';
import type { Location } from '../entities/Location';
import type { class_3 } from '../../../../unidentified/class_3';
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

// 783 obf: bootstrap.bkj
export interface MiniMap {
    // 783 obf: bootstrap.bkj._huz
    field_3662: number;

    // 783 obf: bootstrap.bkj._hve
    method_3384: () => unknown;

    // 783 obf: bootstrap.bkj._hvg
    method_3385: () => void;

    // 783 obf: bootstrap.bkj._hvi
    method_3386: () => unknown;

    // 783 obf: bootstrap.bkj._it
    method_68: () => void;

    // 783 obf: bootstrap.bkj._hvn
    method_3387: (arg0: number, arg1: number) => undefined;

    // 783 obf: bootstrap.bkj._io
    mainDraw: (
        arg0: World,
        arg1: CoordFine,
        arg2: number,
        arg3: number,
        arg4: (
            arg0: {
                field_3662: number;
                method_3384: () => unknown;
                method_3385: () => void;
                method_3386: () => unknown;
                method_68: () => void;
                method_3387: (arg0: number, arg1: number) => undefined;
                mainDraw: (
                    arg0: {
                        method_3382: () => unknown[];
                        method_3312: (arg0: number, arg1: number) => MapSquare | undefined;
                        method_1669: () => { method_3383: unknown };
                    },
                    arg1: { field_1452: number[]; level: unknown },
                    arg2: number,
                    arg3: number,
                    arg4: unknown
                ) => unknown;
                method_3388: (arg0: unknown, arg1: number, arg2: number) => undefined;
                method_3389: (
                    arg0: {
                        // 783 obf: bootstrap._efr
                        getWidth: () => unknown;

                        // 783 obf: bootstrap._eft
                        getHeight: () => unknown;
                    },
                    arg1: number,
                    arg2: number
                ) => void;
                method_3390: (
                    arg0: { method_783: () => { method_755: unknown; method_749: unknown }; method_784: () => unknown },
                    arg1: number,
                    arg2: number
                ) => void;
                method_3391: (
                    arg0: number,
                    arg1: { method_783: () => { method_755: unknown; method_749: unknown }; method_784: () => unknown },
                    arg2: number,
                    arg3: number,
                    arg4: unknown
                ) => void;
                method_3392: (arg0: number[], arg1: Float32Array, arg2: number) => void;
                method_3393: (arg0: unknown, arg1?: unknown) => boolean;
            },
            arg1: {
                // 783 obf: bootstrap._gqk
                field_1452: number[];
            }
        ) => void
    ) => unknown;

    // 783 obf: bootstrap.bkj._hvy
    method_3388: (arg0: unknown, arg1: number, arg2: number) => undefined;

    // 783 obf: bootstrap.bkj._hvz
    method_3389: (
        arg0: {
            // 783 obf: bootstrap._efr
            getWidth: () => unknown;

            // 783 obf: bootstrap._eft
            getHeight: () => unknown;
        },
        arg1: number,
        arg2: number
    ) => void;

    // 783 obf: bootstrap.bkj._hwb
    method_3390: (
        arg0: {
            method_783: () => {
                method_755: (arg0: unknown) => {
                    field_945: unknown;
                    field_946: unknown;
                    field_907: unknown;
                    field_908: unknown;
                    field_909: unknown;
                    field_910: unknown;
                };
                method_749: () => Texture2D;
            };
            method_784: () => unknown;
        },
        arg1: number,
        arg2: number
    ) => void;

    // 783 obf: bootstrap.bkj._hwd
    method_3391: (arg0: number, arg1: class_3, arg2: number, arg3: number, arg4: unknown) => void;

    // 783 obf: bootstrap.bkj._hwh
    method_3392: (arg0: number[], arg1: Float32Array, arg2: number) => void;

    // 783 obf: bootstrap.bkj._hwj
    method_3393: (arg0: unknown, arg1?: unknown) => boolean;
}

// 783 obf: bootstrap.bkj.a
// 783 obf: bootstrap.bkj
export const MiniMap = (arg0: {
    // 783 obf: bootstrap._bh
    field_159: {
        method_709: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
        field_215: {
            method_1472: (arg0: unknown, arg1: number, arg2: number) => void;
            field_1565: unknown;
            method_1469: (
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
            method_1120: () => void;
            field_1566: unknown;
            method_1470: (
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
            method_1471: (
                arg0: Float32Array,
                arg1: Float32Array,
                arg2: number,
                arg3: unknown,
                arg4: unknown,
                arg5: number,
                arg6: boolean
            ) => void;
            method_1462: (arg0: number[], arg1: unknown, arg2: unknown, arg3: boolean) => void;
            method_1467: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown, arg6: boolean) => void;
        };
        bindOnscreenFramebuffer: (arg0: { method_718: () => unknown; method_65: () => void; method_66: () => void } | null) => void;
        method_710: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        method_808: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        gl: WebGLRenderingContext;
        method_1005: () => void;
        method_1004: () => void;
        method_712: () => void;
        method_711: () => void;
    };
    // 783 obf: bootstrap._ie
    field_2052: typeof ConfigProvider;
    // 783 obf: bootstrap._hvk
    field_3652: number;
    // 783 obf: bootstrap._hvm
    field_3653: number;
}) => {
    let method_7652: (arg0: number) => void;
    let method_7654: (arg0: World, arg1: CoordFine) => void;
    let method_7655: (
        arg0: {
            // 783 obf: bootstrap._tsj
            method_3312: (
                arg0: number,
                arg1: number
            ) => {
                method_3173: () => {
                    method_1634: () => number;
                    method_2009: (arg0: unknown, arg1: unknown, arg2: number | undefined) => unknown;
                    method_1337: () => unknown;
                    method_1638: () => boolean;
                };
                method_3175: () => {
                    method_1634: () => number;
                    method_2009: (arg0: unknown, arg1: unknown) => unknown;
                    method_1337: () => unknown;
                };
                method_3176: () => boolean;
                method_3178: () => LocationLoader;
                locationContainers: { field_2669: unknown }[][];
                method_3192: (
                    arg0: number,
                    arg1: number
                ) => { method_1638: () => boolean; method_1634: () => number; method_1337: () => unknown };
            };

            // 783 obf: bootstrap._tsm
            method_1669: () => { method_3383: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown };
        },
        arg1: CoordFine | undefined,
        arg2: CoordFine
    ) => true | undefined;
    let method_7659: (
        arg0: World,
        arg1: {
            // 783 obf: bootstrap._gqk
            field_1452: number[];
        },
        arg2: number,
        arg3: number,
        arg4?: (
            arg0: MiniMap,
            arg1: {
                // 783 obf: bootstrap._gqk
                field_1452: number[];
            }
        ) => void
    ) => void;
    let var5: (arg0: unknown, arg1: number, arg2: number) => undefined;
    let var6: (
        arg0: {
            // 783 obf: bootstrap._efr
            getWidth: () => unknown;

            // 783 obf: bootstrap._eft
            getHeight: () => unknown;
        },
        arg1: number,
        arg2: number
    ) => void;
    let method_7660: (
        arg0: {
            // 783 obf: bootstrap._puy
            field_3609: number[];
            // 783 obf: bootstrap._smg
            field_3613: unknown;
            // 783 obf: bootstrap._smc
            field_3610: unknown;
            // 783 obf: bootstrap._smd
            field_3611: unknown[];
            // 783 obf: bootstrap._smf
            field_3612: number[];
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
        field_1382: 0,
        field_1383: 0,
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
        // 783 obf: bootstrap._ltw
        method_709: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
        // 783 obf: bootstrap._lry
        field_215: {
            method_1472: (arg0: unknown, arg1: number, arg2: number) => void;
            field_1565: unknown;
            method_1469: (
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
            method_1120: () => void;
            field_1566: unknown;
            method_1470: (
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
            method_1471: (
                arg0: Float32Array,
                arg1: Float32Array,
                arg2: number,
                arg3: unknown,
                arg4: unknown,
                arg5: number,
                arg6: boolean
            ) => void;
            method_1462: (arg0: number[], arg1: unknown, arg2: unknown, arg3: boolean) => void;
            method_1467: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: unknown, arg6: boolean) => void;
        };

        // 783 obf: bootstrap._lty
        bindOnscreenFramebuffer: (arg0: { method_718: () => unknown; method_65: () => void; method_66: () => void } | null) => void;

        // 783 obf: bootstrap._lsm
        method_710: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

        // 783 obf: bootstrap._lsu
        method_808: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        // 783 obf: bootstrap.gl
        gl: WebGLRenderingContext;

        // 783 obf: bootstrap._ltk
        method_1005: () => void;

        // 783 obf: bootstrap._ltm
        method_1004: () => void;

        // 783 obf: bootstrap._ltd
        method_712: () => void;

        // 783 obf: bootstrap._ltf
        method_711: () => void;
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
    const var45 = new Array<{ field_3659: unknown; field_3660: number; field_3661: number }>();
    const var46 = new Array<{ field_3660: number; field_3661: number; field_3659: unknown }>();
    let var47: Framebuffer;
    const var48 = {
        field_3662: 4,

        // 783 obf: bootstrap.bkj._hve
        method_3384() {
            return var28.method_718();
        },

        // 783 obf: bootstrap.bkj._hvg
        method_3385(): void {
            method_7652(var24);
        },

        // 783 obf: bootstrap.bkj._hvi
        method_3386() {
            return var47.method_718();
        }
    } as MiniMap;
    const var49 = new (CoordFine as typeof CoordFine & (new () => unknown))();
    let var50 = 0;
    const var51 = new ViewTransforms(mat4.method_590(), mat4.method_590(), vec3.create(), vec3.create());
    const var52 = mat4.method_590();
    const var53 = mat4.method_590();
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
    const method_7651 = (arg0: number, arg1: number): number => {
        let var1 = Math.ceil(Math.max(arg0, arg1) / (MapConstants.field_1597 * var48.field_3662));
        var1 = Math.ceil(Math.sqrt(var1 * var1 + var1 * var1));
        return var1 + 1;
    };
    const var65 = new Array<
        { field_3655: number; field_3658: { field_3659: number; field_3660: number; field_3661: number }[] } | undefined
    >();
    const var66 = new Array<
        { squareX: number; squareZ: number; field_3658: { field_3659: number; field_3660: number; field_3661: number }[] } | undefined
    >();
    if (arg0.field_159 !== undefined && arg0.field_2052 !== undefined && arg0.field_3652 !== undefined && arg0.field_3653 !== undefined) {
        var22 = arg0.field_159;
        var23 = arg0.field_2052;
        var26 = arg0.field_3652;
        var27 = arg0.field_3653;
        var24 = method_7651(var26, var27);
        var25 = var24 * MapConstants.field_1597 * var48.field_3662;
        var41 = var25;
        var28 = var22.method_709(var25, var25, true, false, false);
        var28.method_65();
        var47 = var22.method_709(var26, var27, true, true, false);
        var47.method_65();
    } else {
        throw new Error('1169 ');
    }

    // 783 obf: bootstrap.bkj._it
    var48.method_68 = (): void => {
        var28.method_66();
        var47.method_66();
        if (var40 !== undefined) {
            var40.method_66();
        }
    };

    // 783 obf: bootstrap.bkj._hvn
    Object.defineProperty(var48, 'method_3387', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (arg0: number, arg1: number) => {
            if (arg0 === var26 && arg1 === var27) {
                return;
            }
            var51.method_1220();
            var26 = arg0;
            var27 = arg1;
            var47.method_66();
            var47 = var22.method_709(var26, var27, true, true, false);
            var47.method_65();
            const var1_2 = method_7651(var26, var27);
            if (var1_2 !== var24) {
                method_7652(var1_2);
            }
        }
    });

    // 783 obf: bootstrap.bkj._io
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
                    // 783 obf: bootstrap._gqk
                    field_1452: number[];
                }
            ) => void
        ) => {
            if (!(var49 as { method_1759: (arg0: CoordFine) => unknown }).method_1759(arg1)) {
                var51.method_1220();
            }
            (
                var49 as {
                    set: (arg0: CoordFine) => void;
                }
            ).set(arg1);
            var50 = arg2;
            if (var29 !== undefined) {
                const var1_2 = Math.abs(arg1.field_1452[0] - var29.field_1452[0]);
                const var2_2 = Math.abs(arg1.field_1452[2] - var29.field_1452[2]);
                if (arg1.level !== var29.level || var1_2 > MapConstants.field_1598 || var2_2 > MapConstants.field_1598 || var29.level !== arg1.level) {
                    method_7652(var24);
                }
            }
            if (var30 !== undefined) {
                const var3_2 = Math.abs(arg1.field_1452[0] - var30.field_1452[0]) / MapConstants.field_1586;
                const var4_2 = Math.abs(arg1.field_1452[2] - var30.field_1452[2]) / MapConstants.field_1586;
                if (var3_2 > MapSquareConstants.field_2495 || var4_2 > MapSquareConstants.field_2495) {
                    var43 = true;
                }
            }
            if (var42) {
                method_7654(arg0, arg1);
            }
            if (var29 !== undefined) {
                if (var43) {
                    (
                        method_7655 as ((arg0_2: typeof arg0, arg1_2: typeof var29, arg2: typeof arg1) => boolean | undefined) &
                            typeof method_7655
                    )(arg0, var29, arg1);
                }
                (
                    method_7659 as ((arg0_2: typeof arg0, arg1_2: typeof arg1, arg2: number, arg3: number, arg4_2: typeof arg4) => void) &
                        typeof method_7659
                )(arg0, arg1, arg2, arg3, arg4);
            }
            var22.field_215.method_1472(var22.field_215.field_1565, -1, -1);
            return var47.method_718();
        }
    });
    method_7652 = (arg0: number): void => {
        var24 = arg0;
        if (!var42) {
            var41 = var25;
            if (var40 !== undefined) {
                var40.method_66();
            }
            var40 = var28;
        }
        var25 = var24 * MapConstants.field_1597 * var48.field_3662;
        var28 = var22.method_709(var25, var25, true, false, false);
        var28.method_65();
        var42 = true;
    };

    const method_7653 = (arg0: unknown, arg1: CoordFine | undefined): void => {
        mat4.ortho(-var31 / 2, var31 / 2, -var31 / 2, var31 / 2, MapConstants.field_1586, MapConstants.field_1598, var51.projectionMatrix);
        mat4.ortho(-var31 / 2, var31 / 2, var31 / 2, -var31 / 2, MapConstants.field_1586, MapConstants.field_1598, var52);
        quat4.method_626(var62, -Math.PI / 2, var57);
        var54.setOrientation(var57);
        var54.setPosition(arg1!.field_1452);
        var54.getViewMatrix(var51.field_1357);
        var54.method_741(var51.field_1358);
        var22.bindOnscreenFramebuffer(var28);
        var22.method_710(0, 0, var25, var25);
        var22.method_808(0, 0, var25, var25);
    };

    method_7654 = (arg0: World, arg1: CoordFine) => {
        let var1: number;
        let var2: number;

        const var3 = arg0.method_3382();
        if (var3 === null) {
            return;
        }
        for (let var4 = 0; var4 < var3.length; var4++) {
            const var5: MapElementType = var23.method_2019(Js5ConfigGroup_.field_1142.field_634, var3[var4].field_3654) as MapElementType;
            if (var5 === null) {
                return;
            }
        }
        arg1.field_1452[1] += MapConstants.field_1598 / 2;
        arg1 = CoordFine(arg1);
        const var6 = var24;
        const var7 = var33;
        const var8 = var37;
        var31 = var24 * MapConstants.field_1598;
        var32 = (arg1.field_1452[2] + var31 / 2) / MapConstants.field_1586;
        var33 = Math.floor(var32 / MapConstants.field_1597);
        var34 = (arg1.field_1452[2] - var31 / 2) / MapConstants.field_1586;
        var35 = Math.floor(var34 / MapConstants.field_1597);
        var36 = (arg1.field_1452[0] + var31 / 2) / MapConstants.field_1586;
        var37 = Math.floor(var36 / MapConstants.field_1597);
        var38 = (arg1.field_1452[0] - var31 / 2) / MapConstants.field_1586;
        var39 = Math.floor(var38 / MapConstants.field_1597);
        arg1.field_1452[0] = (var39 + var24 / 2) * MapConstants.field_1598;
        arg1.field_1452[2] = (var35 + var24 / 2) * MapConstants.field_1598;
        method_7653(arg0, arg1);
        var22.gl.clearColor(var14.field_1382, var14.field_1383, var14.b, var14.a);
        var22.gl.clear(var22.gl.COLOR_BUFFER_BIT | var22.gl.DEPTH_BUFFER_BIT);
        if (var40 !== undefined) {
            const var9 = ((arg1.field_1452[0] - var29!.field_1452[0]) / MapConstants.field_1586) * var48.field_3662;
            const var10 = ((var29!.field_1452[2] - arg1.field_1452[2]) / MapConstants.field_1586) * var48.field_3662;
            const var11 = var25 / 2 - var41 / 2 - var9;
            const var12 = var25 / 2 - var41 / 2 - var10;
            const var13 = var25 / 2 + var41 / 2 - var9;
            const var14_2 = var25 / 2 + var41 / 2 - var10;
            var22.field_215.method_1469(
                var11,
                var12,
                var13,
                var14_2,
                0xffffffff,
                0,
                0,
                1,
                1,
                var40.method_718(),
                true,
                0,
                var25 / 2,
                var25 / 2
            );
            var22.field_215.method_1120();
            var22.gl.clear(var22.gl.DEPTH_BUFFER_BIT);
        }
        if (var6 !== var24 || var7 !== var33 || var8 !== var37 || var42) {
            var1 = arg1.field_1452[0] / MapConstants.field_1598;
            var2 = arg1.field_1452[2] / MapConstants.field_1598;
            (var66.push.apply as ((arg0: typeof var66, arg1: typeof var65) => number) & typeof var66.push.apply)(var66, var65);
            var65.length = 0;
            for (let var15 = var39; var15 < var37; var15++) {
                for (let var16 = var35; var16 < var33; var16++) {
                    let var17:
                        | {
                              // 783 obf: bootstrap.level
                              level: unknown;
                              // 783 obf: bootstrap._cst
                              squareX: number;
                              // 783 obf: bootstrap._csu
                              squareZ: number;
                              // 783 obf: bootstrap._hvp
                              field_3655: number;
                              // 783 obf: bootstrap._hvr
                              field_3656: number;
                              // 783 obf: bootstrap._hvs
                              field_3658: { field_3659: number; field_3660: number; field_3661: number }[];
                          }
                        | undefined = undefined;
                    for (let var18 = 0; var18 != var66.length; ++var18) {
                        if (var66[var18]!.squareX === var15 && var66[var18]!.squareZ === var16 && !var42) {
                            var17 = var66[var18] as
                                | {
                                      // 783 obf: bootstrap.level
                                      level: unknown;
                                      // 783 obf: bootstrap._cst
                                      squareX: number;
                                      // 783 obf: bootstrap._csu
                                      squareZ: number;
                                      // 783 obf: bootstrap._hvp
                                      field_3655: number;
                                      // 783 obf: bootstrap._hvr
                                      field_3656: number;
                                      // 783 obf: bootstrap._hvs
                                      field_3658: { field_3659: number; field_3660: number; field_3661: number }[];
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
                            field_3655: LODLevel.field_1522,
                            field_3656: LODLevel.field_1522,
                            field_3658: new Array<{ field_3659: number; field_3660: number; field_3661: number }>()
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
                            // 783 obf: bootstrap._cst
                            squareX: number;
                            // 783 obf: bootstrap._csu
                            squareZ: number;
                            // 783 obf: bootstrap._hvp
                            field_3655: number;
                            // 783 obf: bootstrap._hvr
                            field_3656: number;
                        },
                        arg1: {
                            // 783 obf: bootstrap._cst
                            squareX: number;
                            // 783 obf: bootstrap._csu
                            squareZ: number;
                            // 783 obf: bootstrap._hvp
                            field_3655: number;
                            // 783 obf: bootstrap._hvr
                            field_3656: number;
                        }
                    ) => number
                ) => ({ field_3655: number; field_3658: { field_3659: number; field_3660: number; field_3661: number }[] } | undefined)[]) &
                    typeof var65.sort
            )((arg0, arg1): number => {
                const var1_2 = Math.abs(arg0.squareX - var1) + Math.abs(arg0.squareZ - var2);
                const var2_2 = Math.abs(arg1.squareX - var1) + Math.abs(arg1.squareZ - var2);
                const var3 = (LODLevel.field_1522 - arg0.field_3655) * LODLevel.field_1522 + (LODLevel.field_1522 - arg0.field_3656);
                const var4 = (LODLevel.field_1522 - arg1.field_3655) * LODLevel.field_1522 + (LODLevel.field_1522 - arg1.field_3656);
                return (var3 - var4) * var24 + (var1_2 - var2_2);
            });
        }
        for (let var19 = 0; var19 != var65.length; ++var19) {
            var65[var19]!.field_3655 = LODLevel.field_1522;
        }
        var45.length = 0;
        for (let var20 = 0; var20 < var3.length; var20++) {
            const var21 = var3[var20].field_2292;
            if (var21.level !== arg1.level) {
                continue;
            }
            let var22_2 = false;
            if (var21.x >= var38 && var21.x <= var36 && var21.field_1784 >= var34 && var21.field_1784 <= var32 && arg0.method_3312(Math.floor(var21.x / MapConstants.field_1597), Math.floor(var21.field_1784 / MapConstants.field_1597)) !== undefined) {
                var22_2 = true;
            } else {
                const var23_2: MapElementType = var23.method_2019(
                    Js5ConfigGroup_.field_1142.field_634,
                    var3[var20].field_3654
                ) as MapElementType;
                const var24_2 = var23_2.method_3299();
                if (var24_2 !== undefined) {
                    if (var21.x + var24_2.field_3618 < var38 || var21.x + var24_2.field_3617 > var36 || var21.field_1784 + var24_2.field_3620 < var34 || var21.field_1784 + var24_2.field_3617 > var32) {
                        continue;
                    }
                    var22_2 = true;
                }
            }
            if (var22_2) {
                var45.push({
                    field_3659: var3[var20].field_3654,
                    field_3660: var21.x * MapConstants.field_1586,
                    field_3661: var21.field_1784 * MapConstants.field_1586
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

    method_7655 = (arg0, arg1: CoordFine | undefined, arg2) => {
        if (ShaderManager.isPreloadingShaders() || ShaderManager.isShaderDeferred()) {
            return true;
        }
        method_7653(arg0, var29);
        const var1 = EffectManager.method_1055();
        (
            EffectManager.method_1056 as ((arg0: null) => void) & typeof EffectManager.method_1056 as ((arg0: unknown) => void) &
                (((arg0: null) => void) & typeof EffectManager.method_1056)
        )(EffectManager.method_1054());
        const var2 = var1!.method_939();
        var1!.method_937();
        var22.field_215.method_1472(var22.field_215.field_1566, var25, var25);
        var43 = var65.length > var8;
        var46.length = 0;
        var46.push.apply(var46, var45);
        for (let var3 = 0; var3 < Math.min(var65.length, var8); ++var3) {
            const var4 = var65.shift();
            if (
                !method_7657(
                    arg0,
                    var4 as
                        | {
                              // 783 obf: bootstrap._cst
                              squareX: number;
                              // 783 obf: bootstrap._csu
                              squareZ: number;
                              // 783 obf: bootstrap._hvp
                              field_3655: number;
                              // 783 obf: bootstrap._hvr
                              field_3656: number;
                              // 783 obf: bootstrap._hvx
                              field_3657: Int8Array;
                              // 783 obf: bootstrap._hvs
                              field_3658: { field_3659: number; field_3660: number; field_3661: number }[];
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
            if (var65[var5]!.field_3658 !== undefined) {
                var46.push.apply(var46, var65[var5]!.field_3658);
            }
        }
        for (let var6 = 0; var6 < var66.length; ++var6) {
            if (var66[var6]!.field_3658 !== undefined) {
                var46.push.apply(var46, var66[var6]!.field_3658);
            }
        }
        var22.field_215.method_1120();
        var22.bindOnscreenFramebuffer(null);
        if (var2) {
            var1!.method_938();
        }
        EffectManager.method_1056(var1!);
        if (!var43) {
            if (var30 === undefined) {
                var30 = CoordFine(arg2);
            } else {
                var30.set(arg2);
            }
        }
    };

    const method_7656 = (arg0: number, arg1: number): void => {
        (var65.push.apply as ((arg0: typeof var65, arg1: typeof var66) => number) & typeof var65.push.apply)(var65, var66);
        var66.length = 0;
        for (let var1 = 0; var1 < var65.length; ++var1) {
            const var2 = var65[var1];
            if (Math.abs((var2 as typeof var2 & { squareX: number }).squareX - arg0) + Math.abs((var2 as typeof var2 & { squareZ: number }).squareZ - arg1) <= 1) {
                (var2 as typeof var2 & { field_3656: number }).field_3656 = LODLevel.field_1522;
                if ((var2 as typeof var2 & { field_3657: unknown }).field_3657 !== undefined) {
                    for (let var3 = 0; var3 != (var2 as typeof var2 & { field_3657: { length: number } }).field_3657.length; ++var3) {
                        (var2 as typeof var2 & { field_3657: number[] }).field_3657[var3] = LODLevel.field_1522;
                    }
                }
            }
        }
    };

    const method_7657 = (
        arg0: {
            // 783 obf: bootstrap._tsj
            method_3312: (
                arg0: number,
                arg1: number
            ) => {
                method_3173: () => {
                    method_1634: () => number;
                    method_2009: (arg0: unknown, arg1: unknown, arg2: number | undefined) => unknown;
                    method_1337: () => unknown;
                    method_1638: () => boolean;
                };
                method_3175: () => {
                    method_1634: () => number;
                    method_2009: (arg0: unknown, arg1: unknown) => unknown;
                    method_1337: () => unknown;
                };
                method_3176: () => boolean;
                method_3178: () => { method_3065: () => boolean; method_3135: () => unknown };
                locationContainers: { field_2669: unknown }[][];
                method_3192: (
                    arg0: number,
                    arg1: number
                ) => { method_1638: () => boolean; method_1634: () => number; method_1337: () => unknown };
            };

            // 783 obf: bootstrap._tsm
            method_1669: () => { method_3383: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown };
        },
        arg1:
            | {
                  // 783 obf: bootstrap._cst
                  squareX: number;
                  // 783 obf: bootstrap._csu
                  squareZ: number;
                  // 783 obf: bootstrap._hvp
                  field_3655: number;
                  // 783 obf: bootstrap._hvr
                  field_3656: number;
                  // 783 obf: bootstrap._hvx
                  field_3657: Int8Array;
                  // 783 obf: bootstrap._hvs
                  field_3658: { field_3659: number; field_3660: number; field_3661: number }[];
              }
            | undefined,
        arg2: CoordFine | undefined
    ): boolean => {
        let var1: {
            method_1634: () => number;
            method_2009: (arg0: unknown, arg1: unknown, arg2: number | undefined) => unknown;
            method_1337: () => unknown;
            method_1638: () => boolean;
        };

        let var2 = true;
        const var3 = arg1!.squareX;
        const var4 = arg1!.squareZ;
        const var5 = arg0.method_3312(var3, var4);
        if (var5 === undefined) {
            return false;
        }
        {
            var1 = var5.method_3173();
            if (var1 !== null) {
                const var6 = arg1!.field_3655 > var1.method_1634();
                if (var6) {
                    var22.method_1005();
                    var1.method_2009(var51, (var1.method_1337() as { method_1433: () => unknown }).method_1433(), undefined);
                    var22.method_1004();
                    arg1!.field_3655 = var1.method_1634();
                    method_7656(var3, var4);
                }
                if (!var1.method_1638()) {
                    var2 = false;
                }
            } else {
                return false;
            }
        }
        {
            if (arg1!.field_3655 < LODLevel.field_1522) {
                const var7 = var5.method_3175();
                if (var7 !== null) {
                    if (arg1!.field_3656 > var7.method_1634()) {
                        var22.method_712();
                        var7.method_2009(var51, (var7.method_1337() as { method_1433: () => unknown }).method_1433());
                        var22.method_711();
                        arg1!.field_3656 = var7.method_1634();
                        if (arg1!.field_3657 !== undefined) {
                            for (let var8 = 0; var8 != arg1!.field_3657.length; ++var8) {
                                arg1!.field_3657[var8] = LODLevel.field_1522;
                            }
                        }
                    }
                    if (arg1!.field_3656 === LODLevel.field_1522 || !var1.method_1638()) {
                        var2 = false;
                    }
                } else if (var5.method_3176()) {
                    var2 = false;
                }
            }
        }
        {
            if (arg1!.field_3655 < LODLevel.field_1522 && arg1!.field_3655 <= LODConstants.method_2631()) {
                const var9_2 = arg0.method_1669();
                const var10 = var5.method_3178();
                arg1!.field_3658.length = 0;
                if (var5.locationContainers !== null) {
                    for (let var11 = 0; var11 < var5.locationContainers.length; var11++) {
                        for (let var12 = 0; var12 < var5.locationContainers[var11].length; var12++) {
                            if ((var5.locationContainers[var11][var12].field_2669 as { length: number }).length > 0) {
                                if (!method_7658(var5.locationContainers[var11][var12].field_2669 as { field_2307: { method_1869: () => number }; field_2306: { x: number; field_1784: number }; }[], arg1, var3, var4, var9_2)) {
                                    return false;
                                }
                            }
                        }
                    }
                }
                if (var10 === null) {
                    return false;
                }
                if (!var10.method_3065()) {
                    return false;
                }
                const var13 = var10.method_3135();
                if (var13 === null) {
                    return false;
                }
                if (arg1!.field_3657 === undefined) {
                    arg1!.field_3657 = new Int8Array(MapConstants.field_1597 * MapConstants.field_1597);
                    for (let var14 = 0; var14 != arg1!.field_3657.length; ++var14) {
                        arg1!.field_3657[var14] = LODLevel.field_1522;
                    }
                }
                let var15 = 0;
                for (let var16 = 0; var16 < (var13 as typeof var13 & { length: number }).length; var16++) {
                    const var17 = (var13 as typeof var13 & unknown[])[var16];
                    const var18 = (var17 as { x: number }).x + var3 * MapConstants.field_1597;
                    const var19 = (var17 as { field_1784: number }).field_1784 + var4 * MapConstants.field_1597;
                    const var20 = (var17 as { field_2307: { method_1869: () => number } }).field_2307.method_1869();
                    if (var20 !== -1) {
                        const var21_2 = (var17 as { x: number }).x + var3 * MapConstants.field_1597;
                        const var22_2 = (var17 as { field_1784: number }).field_1784 + var4 * MapConstants.field_1597;
                        if (var21_2 >= var38 && var21_2 <= var36 && var22_2 >= var34 && var22_2 <= var32 && (var17 as { level: number }).level === arg2!.level) {
                            arg1!.field_3658.push({
                                field_3659: var20,
                                field_3660: var21_2 * MapConstants.field_1586,
                                field_3661: var22_2 * MapConstants.field_1586
                            });
                        }
                    }
                    if (var21) {
                        if (var15 < var9) {
                            const var23_2 = var18 % MapConstants.field_1597;
                            const var24 = var19 % MapConstants.field_1597;
                            const var25 = var5.method_3192(var23_2, var24);
                            if (var25 !== undefined && var25 !== null) {
                                const var26 = var23_2 + var24 * MapConstants.field_1597;
                                if (var25.method_1638()) {
                                    if (arg1!.field_3657[var26] > var25.method_1634()) {
                                        var22.method_712();
                                        const var27 = var25.method_1337();
                                        const var28 = (var27 as { method_1435: () => unknown }).method_1435();
                                        if (var28 !== undefined) {
                                            let var29 = (var27 as { method_1433: () => unknown }).method_1433();
                                            var15 += (var28 as typeof var28 & { length: number }).length;
                                            arg1!.field_3657[var26] = var25.method_1634();
                                            for (let var30 = 0; var30 < (var28 as typeof var28 & { length: number }).length; var30++) {
                                                var29 = (var27 as { method_1433: () => unknown }).method_1433();
                                                const var31 = (var28 as typeof var28 & { method_1441: () => Location }[])[
                                                    var30
                                                ].method_1441();
                                                if (var31 !== undefined) {
                                                    if (var31.field_2568 !== undefined) {
                                                        const var32_2 = mat4.create();
                                                        (
                                                            mat4.set as ((
                                                                arg0: typeof var29,
                                                                arg1: typeof var32_2
                                                            ) => number[] | Float32Array<ArrayBufferLike>) &
                                                                typeof mat4.set
                                                        )(var29, var32_2);
                                                        var32_2[12] +=
                                                            var31.field_2568 * MapConstants.field_1586 + MapConstants.field_1586 / 2;
                                                        var32_2[14] +=
                                                            var31.field_2567 * MapConstants.field_1586 + MapConstants.field_1586 / 2;
                                                        (
                                                            var31 as typeof var31 & {
                                                                method_2008: (
                                                                    arg0: number,
                                                                    arg1: Float32Array<ArrayBuffer>,
                                                                    arg2: Float32Array<ArrayBufferLike>,
                                                                    arg3: Float32Array<ArrayBufferLike>,
                                                                    arg4: number,
                                                                    arg5: unknown
                                                                ) => void;
                                                            }
                                                        ).method_2008(
                                                            0,
                                                            var32_2,
                                                            var51.field_1357,
                                                            var51.projectionMatrix,
                                                            0,
                                                            (var49 as { level: unknown }).level
                                                        );
                                                        var31.method_2009(var51, var32_2, 0, 0);
                                                    } else {
                                                        (
                                                            var31 as typeof var31 & {
                                                                method_2008: (
                                                                    arg0: number,
                                                                    arg1: unknown,
                                                                    arg2: Float32Array<ArrayBufferLike>,
                                                                    arg3: Float32Array<ArrayBufferLike>,
                                                                    arg4: number,
                                                                    arg5: unknown
                                                                ) => void;
                                                            }
                                                        ).method_2008(
                                                            0,
                                                            var29,
                                                            var51.field_1357,
                                                            var51.projectionMatrix,
                                                            0,
                                                            (var49 as { level: unknown }).level
                                                        );
                                                        var31.method_2009(var51, var29, 0, 0);
                                                    }
                                                }
                                            }
                                            if (var15 >= var9) {
                                                var2 = false;
                                            }
                                        }
                                        var22.method_711();
                                    }
                                } else {
                                    var2 = false;
                                    var22.method_711();
                                }
                            } else {
                                var2 = false;
                            }
                        } else {
                            var2 = false;
                        }
                    } else {
                        if ((var17 as { level: number }).level !== arg2!.level || !var9_2.method_3383(arg2!.level, (var17 as { level: unknown }).level, var18, var19)) {
                            continue;
                        }
                        const var33 = (var17 as { field_2307: { method_3394: () => number } }).field_2307.method_3394();
                        if (var33 !== -1) {
                            const var34_2 = var23.method_2019(Js5ConfigGroup_.field_1140.field_634, var33);
                            if (var34_2 === null) {
                                var2 = false;
                            }
                            let var35 = 0;
                            if ((var17 as { field_2307: { method_3395: () => unknown } }).field_2307.method_3395()) {
                                var35 =
                                    ((var17 as { angle: number }).angle +
                                        (var17 as { field_2307: { method_3396: () => number } }).field_2307.method_3396()) &
                                    3;
                            }
                            const var36_2 = (
                                var34_2 as {
                                    method_2890: (
                                        arg0: {
                                            // 783 obf: bootstrap._ltw
                                            method_709: (
                                                arg0: number,
                                                arg1: number,
                                                arg2: boolean,
                                                arg3: boolean,
                                                arg4: boolean
                                            ) => Framebuffer;
                                            // 783 obf: bootstrap._lry
                                            field_215: {
                                                method_1472: (arg0: unknown, arg1: number, arg2: number) => void;
                                                field_1565: unknown;
                                                method_1469: (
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
                                                method_1120: () => void;
                                                field_1566: unknown;
                                                method_1470: (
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
                                                method_1471: (
                                                    arg0: Float32Array,
                                                    arg1: Float32Array,
                                                    arg2: number,
                                                    arg3: unknown,
                                                    arg4: unknown,
                                                    arg5: number,
                                                    arg6: boolean
                                                ) => void;
                                                method_1462: (arg0: number[], arg1: unknown, arg2: unknown, arg3: boolean) => void;
                                                method_1467: (
                                                    arg0: number,
                                                    arg1: number,
                                                    arg2: number,
                                                    arg3: number,
                                                    arg4: number,
                                                    arg5: unknown,
                                                    arg6: boolean
                                                ) => void;
                                            };

                                            // 783 obf: bootstrap._lty
                                            bindOnscreenFramebuffer: (
                                                arg0: { method_718: () => unknown; method_65: () => void; method_66: () => void } | null
                                            ) => void;

                                            // 783 obf: bootstrap._lsm
                                            method_710: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

                                            // 783 obf: bootstrap._lsu
                                            method_808: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                                            // 783 obf: bootstrap.gl
                                            gl: WebGLRenderingContext;

                                            // 783 obf: bootstrap._ltk
                                            method_1005: () => void;

                                            // 783 obf: bootstrap._ltm
                                            method_1004: () => void;

                                            // 783 obf: bootstrap._ltd
                                            method_712: () => void;

                                            // 783 obf: bootstrap._ltf
                                            method_711: () => void;
                                        },
                                        arg1: number,
                                        arg2: unknown
                                    ) => unknown;
                                }
                            ).method_2890(var22, var35, (var17 as { field_2307: { method_3397: () => unknown } }).field_2307.method_3397());
                            if (var36_2 === null) {
                                var2 = false;
                            } else if (var36_2 !== undefined) {
                                let var37 = (var34_2 as { method_2889: () => number }).method_2889();
                                if (var37 === undefined || var37 === 0) {
                                    var37 = 0xffffffff;
                                } else {
                                    var37 = (var37 << 8) | 255;
                                }

                                var22.field_215.method_1470(
                                    var55,
                                    (var36_2 as typeof var36_2 & { getWidth: () => unknown }).getWidth(),
                                    (var36_2 as typeof var36_2 & { getHeight: () => unknown }).getHeight(),
                                    var52,
                                    var51.field_1357,
                                    var37,
                                    0,
                                    0,
                                    1,
                                    1,
                                    var36_2,
                                    false
                                );
                            }
                        }
                    }
                    if ((var17 as { level: number }).level !== arg2!.level || !var9_2.method_3383(arg2!.level, (var17 as { level: unknown }).level, var18, var19)) {
                        continue;
                    }
                    if ((var17 as { field_2307: { method_3394: () => number } }).field_2307.method_3394() !== -1) {
                        continue;
                    }
                    var55[0] = var18 * MapConstants.field_1586;
                    var55[2] = var19 * MapConstants.field_1586;
                    let var38_2 = 0xffffffff;
                    if ((var17 as { field_2307: { method_1864: () => unknown } }).field_2307.method_1864()) {
                        var38_2 = 0xff0000ff;
                    }
                    if ((var17 as { field_2308: number }).field_2308 === LocShape.field_2536 || (var17 as { field_2308: number }).field_2308 === LocShape.field_2538) {
                        if ((var17 as { angle: number }).angle === 0) {
                            var56[0] = var55[0];
                            var56[2] = var55[2] + MapConstants.field_1586;
                        } else if ((var17 as { angle: number }).angle === 1) {
                            var56[0] = var55[0] + MapConstants.field_1586;
                            var56[2] = var55[2] = var55[2] + MapConstants.field_1586;
                        } else if ((var17 as { angle: number }).angle === 2) {
                            var56[0] = var55[0] = var55[0] + MapConstants.field_1586;
                            var56[2] = var55[2] + MapConstants.field_1586;
                        } else if ((var17 as { angle: number }).angle === 3) {
                            var56[0] = var55[0] + MapConstants.field_1586;
                            var56[2] = var55[2];
                        }

                        var22.field_215.method_1471(var55, var56, 1, var52, var51.field_1357, var38_2, false);
                    }
                    if ((var17 as { field_2308: number }).field_2308 === LocShape.field_2539) {
                        if ((var17 as { angle: number }).angle === 0) {
                            var56[0] = var55[0];
                            var56[2] = var55[2];
                        } else if ((var17 as { angle: number }).angle === 1) {
                            var56[0] = var55[0] = var55[0] + MapConstants.field_1586;
                            var56[2] = var55[2];
                        } else if ((var17 as { angle: number }).angle === 2) {
                            var56[0] = var55[0] = var55[0] + MapConstants.field_1586;
                            var56[2] = var55[2] = var55[2] + MapConstants.field_1586;
                        } else if ((var17 as { angle: number }).angle === 3) {
                            var56[0] = var55[0];
                            var56[2] = var55[2] = var55[2] + MapConstants.field_1586;
                        }

                        var22.field_215.method_1471(var55, var56, 1, var52, var51.field_1357, var38_2, false);
                    }
                    if ((var17 as { field_2308: number }).field_2308 === LocShape.field_2540) {
                        if ((var17 as { angle: number }).angle === 0 || (var17 as { angle: number }).angle === 2) {
                            var56[0] = var55[0] + MapConstants.field_1586;
                            var56[2] = var55[2] + MapConstants.field_1586;
                        } else {
                            var56[0] = var55[0] + MapConstants.field_1586;
                            var56[2] = var55[2];
                            var55[2] += MapConstants.field_1586;
                        }
                        var22.field_215.method_1471(var55, var56, 1, var52, var51.field_1357, var38_2, false);
                    }
                }
            }
        }
        return var2;
    };

    const method_7658 = (
        arg0: { field_2307: { method_1869: () => number }; field_2306: { x: number; field_1784: number } }[],
        arg1:
            | {
                  // 783 obf: bootstrap._hvs
                  field_3658: { field_3659: number; field_3660: number; field_3661: number }[];
              }
            | undefined,
        arg2?: number,
        arg3?: number,
        arg4?: { method_3383: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown },
        arg5?: unknown
    ): boolean => {
        for (let var1 = 0; var1 < arg0.length; var1++) {
            const var2 = arg0[var1];
            if (var2.field_2307 === null) {
                return false;
            }
            const var3 = var2.field_2307.method_1869();
            if (var3 !== -1) {
                const var4 = var2.field_2306.x;
                const var5 = var2.field_2306.field_1784;
                if (var4 >= var38 && var4 <= var36 && var5 >= var34 && var5 <= var32) {
                    arg1!.field_3658.push({
                        field_3659: var3,
                        field_3660: var4 * MapConstants.field_1586,
                        field_3661: var5 * MapConstants.field_1586
                    });
                }
            }
        }
        return true;
    };

    method_7659 = (
        arg0: World,
        arg1,
        arg2: number,
        arg3: number,
        arg4?: (
            arg0: MiniMap,
            arg1: {
                // 783 obf: bootstrap._gqk
                field_1452: number[];
            }
        ) => void
    ): void => {
        var22.bindOnscreenFramebuffer(var47);
        var22.method_710(0, 0, var26, var27);
        var22.method_808(0, 0, var26, var27);
        var22.gl.clearColor(0, 0, 0, 0);
        var22.gl.clear(var22.gl.COLOR_BUFFER_BIT | var22.gl.DEPTH_BUFFER_BIT);
        var22.field_215.method_1472(var22.field_215.field_1566, var26, var27);
        {
            const var1 = ((arg1.field_1452[0] - var29!.field_1452[0]) / MapConstants.field_1586) * var48.field_3662;
            const var2 = ((var29!.field_1452[2] - arg1.field_1452[2]) / MapConstants.field_1586) * var48.field_3662;
            const var3 = (var26 / 2 - var25 / 2 - var1) * arg3;
            const var4 = (var27 / 2 - var25 / 2 - var2) * arg3;
            const var5_2 = (var26 / 2 + var25 / 2 - var1) * arg3;
            const var6 = (var27 / 2 + var25 / 2 - var2) * arg3;
            {
                var22.field_215.method_1469(
                    var3,
                    var4,
                    var5_2,
                    var6,
                    0xffffffff,
                    0,
                    0,
                    1,
                    1,
                    var28.method_718(),
                    true,
                    -arg2,
                    var26 / 2,
                    var27 / 2
                );
            }
            const var7 = ((var26 / var48.field_3662) * MapConstants.field_1586) / 2;
            const var8 = ((var27 / var48.field_3662) * MapConstants.field_1586) / 2;
            mat4.ortho(-var7, var7, var8, -var8, MapConstants.field_1586, MapConstants.field_1598, var51.projectionMatrix);
            quat4.method_626(var62, -Math.PI / 2, var57);
            var54.setOrientation(var57);
            quat4.method_626(var63, arg2, var57);
            var54.rotate(var57);
            arg1.field_1452[1] += MapConstants.field_1598 / 2;
            var54.setPosition(arg1.field_1452);
            var54.getViewMatrix(var51.field_1357);
            var54.method_741(var51.field_1358);
            const var9 = var26 * (MapConstants.field_1586 * var48.field_3662);
            const var10 = var27 * (MapConstants.field_1586 * var48.field_3662);
            const var11 = arg1.field_1452[0] - var9;
            const var12 = arg1.field_1452[0] + var9;
            const var13 = arg1.field_1452[2] - var10;
            const var14 = arg1.field_1452[2] + var10;
            for (let var15 = 0; var15 < var46.length; var15++) {
                const var16 = var46[var15];
                if (var16.field_3660 >= var11 && var16.field_3660 < var12) {
                    if (var16.field_3661 >= var13 && var16.field_3661 < var14) {
                        var5(
                            var16.field_3659,
                            var16.field_3660 + MapConstants.field_1586 / 2,
                            var16.field_3661 + MapConstants.field_1586 / 2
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
        var22.field_215.method_1120();
        var22.bindOnscreenFramebuffer(null);
    };

    var48.method_3388 = (arg0: unknown, arg1: number, arg2: number) => {
        const var1 = var23.method_2019(Js5ConfigGroup_.field_1142.field_634, arg0);
        if (var1 === null || !(var1 as typeof var1 & { method_1868: () => unknown }).method_1868()) {
            return;
        }
        if ((var1 as typeof var1 & { method_3299: () => unknown }).method_3299() !== undefined && (var1 as typeof var1 & { method_3303: () => boolean }).method_3303() === true) {
            method_7660(
                (
                    var1 as typeof var1 & {
                        method_3299: () => {
                            // 783 obf: bootstrap._puy
                            field_3609: number[];
                            // 783 obf: bootstrap._smg
                            field_3613: unknown;
                            // 783 obf: bootstrap._smc
                            field_3610: unknown;
                            // 783 obf: bootstrap._smd
                            field_3611: unknown[];
                            // 783 obf: bootstrap._smf
                            field_3612: number[];
                        };
                    }
                ).method_3299(),
                arg1,
                arg2
            );
            return;
        }
        const var2 = (
            var1 as typeof var1 & {
                method_2890: (arg0: {
                    // 783 obf: bootstrap._ltw
                    method_709: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
                    // 783 obf: bootstrap._lry
                    field_215: {
                        method_1472: (arg0: unknown, arg1: number, arg2: number) => void;
                        field_1565: unknown;
                        method_1469: (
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
                        method_1120: () => void;
                        field_1566: unknown;
                        method_1470: (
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
                        method_1471: (
                            arg0: Float32Array,
                            arg1: Float32Array,
                            arg2: number,
                            arg3: unknown,
                            arg4: unknown,
                            arg5: number,
                            arg6: boolean
                        ) => void;
                        method_1462: (arg0: number[], arg1: unknown, arg2: unknown, arg3: boolean) => void;
                        method_1467: (
                            arg0: number,
                            arg1: number,
                            arg2: number,
                            arg3: number,
                            arg4: number,
                            arg5: unknown,
                            arg6: boolean
                        ) => void;
                    };

                    // 783 obf: bootstrap._lty
                    bindOnscreenFramebuffer: (
                        arg0: { method_718: () => unknown; method_65: () => void; method_66: () => void } | null
                    ) => void;

                    // 783 obf: bootstrap._lsm
                    method_710: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

                    // 783 obf: bootstrap._lsu
                    method_808: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                    // 783 obf: bootstrap.gl
                    gl: WebGLRenderingContext;

                    // 783 obf: bootstrap._ltk
                    method_1005: () => void;

                    // 783 obf: bootstrap._ltm
                    method_1004: () => void;

                    // 783 obf: bootstrap._ltd
                    method_712: () => void;

                    // 783 obf: bootstrap._ltf
                    method_711: () => void;
                }) => unknown;
            }
        ).method_2890(var22);
        if (var2 === undefined || var2 === null) {
            return;
        }
        (var6 as ((arg0: typeof var2, arg1: number, arg2: number) => void) & typeof var6)(var2, arg1, arg2);
    };
    var5 = var48.method_3388;
    var48.method_3389 = (arg0, arg1: number, arg2: number): void => {
        var55[0] = arg1;
        var55[2] = arg2;
        var22.field_215.method_1470(
            var55,
            arg0.getWidth(),
            arg0.getHeight(),
            var51.projectionMatrix,
            var51.field_1357,
            0xffffffff,
            0,
            0,
            1,
            1,
            arg0,
            false
        );
    };
    var6 = var48.method_3389;
    var48.method_3390 = (arg0, arg1: number, arg2: number): void => {
        var55[0] = arg1;
        var55[2] = arg2;
        const var1 = arg0.method_783();
        const var2 = var1.method_755(arg0.method_784());
        var22.field_215.method_1470(
            var55,
            var2.field_945,
            var2.field_946,
            var51.projectionMatrix,
            var51.field_1357,
            0xffffffff,
            var2.field_907,
            var2.field_908,
            var2.field_909,
            var2.field_910,
            var1.method_749(),
            false
        );
    };

    method_7660 = (arg0, arg1: number, arg2: number): void => {
        mat4.method_598(var51.projectionMatrix, var51.field_1357, var59);
        var61.length = arg0.field_3609.length;
        for (let var1 = 0; var1 < var61.length; var1 += 2) {
            method_7661(arg0.field_3609[var1] + arg1, arg0.field_3609[var1 + 1] + arg2, var59);
            var61[var1] = var60.x;
            var61[var1 + 1] = var60.y;
        }
        var22.field_215.method_1462(var61, arg0.field_3613, arg0.field_3610, false);
        for (let var2 = 0; var2 < var61.length - 2; var2 += 2) {
            var22.field_215.method_1467(
                var61[var2],
                var61[var2 + 1],
                var61[var2 + 2],
                var61[var2 + 3],
                1,
                arg0.field_3611[arg0.field_3612[var2 / 2]],
                false
            );
        }
        var22.field_215.method_1467(
            var61[var61.length - 2],
            var61[var61.length - 1],
            var61[0],
            var61[1],
            1,
            arg0.field_3611[arg0.field_3612[var61.length / 2 - 1]],
            false
        );
    };

    const method_7661 = (arg0: number, arg1: number, arg2: Float32Array): void => {
        var58[0] = arg2[0] * arg0 + arg2[8] * arg1 + arg2[12];
        var58[1] = arg2[1] * arg0 + arg2[9] * arg1 + arg2[13];
        var58[3] = arg2[3] * arg0 + arg2[11] * arg1 + arg2[15];
        var60.x = ((var58[0] / var58[3] + 1) * var26) / 2;
        var60.y = ((var58[1] / var58[3] + 1) * var27) / 2;
    };

    // 783 obf: bootstrap.bkj._hwd
    Object.defineProperty(var48, 'method_3391', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (
            arg0: number,
            arg1: {
                // 783 obf: bootstrap._sjt
                method_783: () => {
                    method_755: (arg0: unknown) => { field_907: unknown; field_908: unknown; field_909: unknown; field_910: unknown };
                    method_749: () => unknown;
                };

                // 783 obf: bootstrap._sju
                method_784: () => unknown;
            },
            arg2: number,
            arg3: number,
            arg4: unknown
        ): void => {
            vec3.set(arg4 as unknown[], var55);
            var48.method_3392((var49 as { field_1452: number[] }).field_1452, var55, var50);
            const var1 = ((var26 / var48.field_3662) * MapConstants.field_1586) / 2;
            const var2 = ((var27 / var48.field_3662) * MapConstants.field_1586) / 2;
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
            const var12 = arg1.method_783();
            const var13 = var12.method_755(arg1.method_784());
            var22.field_215.method_1469(
                var8,
                var9,
                var10,
                var11,
                0xffffffff,
                var13.field_907,
                var13.field_908,
                var13.field_909,
                var13.field_910,
                var12.method_749(),
                false,
                arg0 - var50,
                var26 / 2,
                var27 / 2
            );
        }
    });

    // 783 obf: bootstrap.bkj._hwh
    var48.method_3392 = (arg0: number[], arg1: Float32Array, arg2: number): void => {
        const var1 = Math.sin(arg2);
        const var2 = Math.cos(arg2);
        arg1[0] -= arg0[0];
        arg1[2] -= arg0[2];
        const var3 = arg1[0] * var2 - arg1[2] * var1;
        const var4 = arg1[0] * var1 + arg1[2] * var2;
        arg1[0] = var3;
        arg1[2] = var4;
    };

    // 783 obf: bootstrap.bkj._hwj
    var48.method_3393 = (arg0: unknown, arg1?: unknown): boolean => {
        vec3.set(arg0 as unknown[], var55);
        var48.method_3392((var49 as { field_1452: number[] }).field_1452, var55, var50);
        const var1 = ((var26 / var48.field_3662) * MapConstants.field_1586) / 2;
        if (var55[0] > var1 || var55[0] < -var1) {
            return false;
        }
        const var2 = ((var27 / var48.field_3662) * MapConstants.field_1586) / 2;
        if (var55[2] > var2 || var55[2] < -var2) {
            return false;
        }
        return true;
    };
    return var48;
};
