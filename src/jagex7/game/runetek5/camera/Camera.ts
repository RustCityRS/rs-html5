import type { Packet } from '../../../bytepacking/Packet';
import { MapConstants } from '../../../constants/MapConstants';
import { mat4 } from '../../../glMatrix/mat4';
import { quat4 } from '../../../glMatrix/quat4';
import { vec3 } from '../../../glMatrix/vec3';
import { CameraBase } from '../../../graphics/view/CameraBase';
import { AngleConversion } from '../../../math/conversion/AngleConversion';
import { class_160 } from '../../../unidentified/class_160';
import { class_109 } from '../../../unidentified/class_109';
import { class_10 } from '../../../unidentified/class_10';
import { class_7 } from '../../../unidentified/class_7';
import { class_115 } from '../../../unidentified/class_115';
import { class_28 } from '../../../unidentified/class_28';
import { class_31 } from '../../../unidentified/class_31';
import { CoordFine } from '../../shared/movement/CoordFine';
import { LODConstants } from '../lod/LODConstants';
import { CameraHelpers } from './CameraHelpers';
import { CameraMovement } from './CameraMovement';
import { CameraState } from './CameraState';
import { CameraUpdateFlags } from './CameraUpdateFlags';
import { DeceleratingMovement } from './DeceleratingMovement';
import { LegacyCameraMovement } from './LegacyCameraMovement';
import { LookatMode } from './LookatMode';
import { PositionMode } from './PositionMode';
import { SplineMovement } from './SplineMovement';
import { Shake } from './effects/Shake';
import { LookatEntity } from './lookat/LookatEntity';
import { LookatSplineMatchPosition } from './lookat/LookatSplineMatchPosition';
import { PositionEntity } from './position/PositionEntity';

// 780 obf: bootstrap.bkd

// 780 obf: bootstrap.bkd.a
// 780 obf: bootstrap.bkd
export class Camera extends CameraBase {
    readonly method_2339: () => number;

    readonly method_2340: (arg0: number) => void;

    readonly method_2324: () => boolean;

    readonly method_2325: () => void;

    readonly method_2326: () => void;

    readonly method_2341: () => boolean;

    readonly method_2342: (arg0: boolean) => void;

    readonly method_2343: () => number;

    readonly method_1228: (arg0: number) => void;

    readonly method_2344: () => number;

    readonly method_2345: (arg0: number, arg1?: boolean) => void;

    readonly method_2346: () => number;

    readonly method_2347: (arg0: number, arg1?: boolean) => void;

    readonly method_2348: () => boolean;

    readonly method_2349: (arg0: {
        method_58: () => number;
        method_60: (arg0: number) => void;
        apply: (arg0: unknown) => void;
        method_61: (arg0: Packet) => void;
    }) => void;

    readonly method_2350: (arg0: number) => void;

    readonly method_703;

    readonly method_2351: () => void;

    readonly method_2352: () => number;

    readonly method_2353: (arg0: boolean, arg1: boolean) => void;

    readonly method_2354: () => number;

    readonly method_2355: (arg0: number) => void;

    readonly method_2356: (arg0: number, arg1: number) => void;

    readonly method_2357: (arg0: number, arg1: number, arg2: number) => void;

    readonly method_2358: () => void;

    readonly method_2359: (arg0: number, arg1: number) => void;

    readonly method_2360: () => number;

    readonly method_2361: () => number;

    readonly method_2362: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

    readonly method_2363: () => { width: number; height: number };

    readonly method_2364: (arg0: number, arg1: number) => void;

    override readonly method_1309;

    override readonly method_1310;

    readonly method_2365: () => number;

    readonly method_2366: (arg0: number) => void;

    readonly method_2273: () => number;

    readonly method_2367: () => void;

    readonly method_2368: () => void;

    readonly method_60: (arg0: number, arg1: unknown, arg2: unknown, arg3: number, arg4: number) => void;

    readonly ready: () => boolean;

    override readonly method_1307;

    override readonly method_1308;

    readonly method_2369: (arg0: unknown) => void;

    readonly method_2370: (arg0: unknown) => void;

    readonly method_2371: (arg0: unknown) => void;

    readonly method_2372: (arg0: Float32Array | Float64Array) => void;

    readonly method_2373: (arg0: unknown) => void;

    readonly method_2374: (arg0: unknown) => void;

    override readonly getViewMatrix;

    readonly method_2329;

    readonly method_2308: (arg0?: CoordFine) => unknown;

    readonly method_2319: (arg0?: CoordFine) => unknown;

    readonly method_2337: (arg0?: number[]) => number;

    readonly method_2375: (arg0: number) => void;

    readonly method_2376: (arg0: number) => void;

    readonly method_2377: (arg0: unknown) => void;

    readonly method_2378: (arg0: unknown) => void;

    readonly method_2379: (arg0: unknown) => void;

    readonly method_2380: (arg0: unknown) => void;

    readonly method_2381: (arg0: unknown, arg1: number) => void;

    readonly method_2382: (arg0: unknown, arg1: number) => void;

    readonly method_2383: (arg0: unknown, arg1: number) => void;

    readonly method_2384: (arg0: unknown) => void;

    readonly method_2385: (arg0: unknown) => void;

    readonly method_61: (arg0: Packet, arg1: number, arg2: unknown) => void;

    readonly method_2386: () => number;

    readonly method_2387: (arg0: number) => void;

    readonly method_2388: () => number;

    readonly method_2389: (arg0: number) => void;

    readonly method_2390: (arg0: number, arg1: number) => void;

    readonly method_2391: () => number;

    readonly method_2392: () => number;

    readonly field_1455: number;

    readonly method_2393: () => void;

    readonly method_2394: () => void;

    readonly method_2395: () => void;

    readonly method_2396: () => void;

    readonly method_2397: () => boolean;

    readonly method_2398: (arg0: boolean) => void;

    readonly rotate;

    readonly method_2330: (arg0: unknown, arg1: unknown, arg2?: unknown) => void;

    readonly method_2399: (
        arg0: {
            // 780 obf: bootstrap.node
            node: { field_953: unknown };
        },
        arg1?: boolean
    ) => void;

    readonly method_2400: (
        arg0: {
            // 780 obf: bootstrap.node
            node: { field_953: unknown };
        },
        arg1: number
    ) => void;

    readonly method_2401: (arg0: unknown) => void;

    readonly method_2332: (
        arg0: unknown,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: unknown,
        arg7: unknown
    ) => void;

    readonly method_2316: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: unknown) => void;

    readonly moveTo: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean, arg6: unknown) => void;

    readonly method_52: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean, arg6: unknown) => void;

    readonly method_2402: (
        arg0: {
            // 780 obf: bootstrap.node
            node: { field_953: unknown };
        },
        arg1: number,
        arg2?: number
    ) => void;

    readonly method_2403: (arg0: unknown, arg1: unknown, arg2: number, arg3?: number) => void;

    readonly method_2404: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown) => void;

    // 780 obf: bootstrap.bkd.<init>
    constructor(arg0?: {
        // 780 obf: bootstrap._lea
        field_2934: boolean;
    }) {
        let var1: number;
        let var2: class_109;
        let var3: boolean;
        let method_7638: () => boolean;
        let var5: number;
        let var6: number[];
        let var7: number[];
        let var8: number;
        let var9: number;
        let var10: Float32Array<ArrayBufferLike>;
        let var11: number;
        let var12: number;
        let var13: boolean;
        let var14: boolean;
        let method_7639: (arg0: boolean, arg1: boolean) => void;
        let method_7640: () => void;

        super();
        let var18: number = CameraState.field_2925;

        // 780 obf: bootstrap.bkd._kek
        this.method_2339 = (): number => {
            return var18;
        };

        // 780 obf: bootstrap.bkd._kel
        this.method_2340 = (arg0: number): void => {
            if (var18 === CameraState.field_2925) {
                if (arg0 !== CameraState.field_2925) {
                    throw new Error('971 ' + arg0);
                }
            } else {
                if (arg0 === CameraState.field_2925) {
                    throw new Error('972 ');
                }
                var18 = arg0;
            }
        };
        const var19 = this.method_2340;
        const var20 = quat4.create();
        const var21 = quat4.create();
        const var22 = new Float64Array(3);
        const var23 = new Float64Array(3);
        const var24 = new Float64Array(3);
        const var25 = new Float64Array(3);
        const var26 = new Float64Array(3);
        const var27 = new Float32Array([1, 1, -1]);
        const var28 = [1, 0, 0];
        const var29 = [0, 1, 0];
        const var30 = [0, 0, 1];
        const var31 = [0, 0, 0, 1];
        const var32 = [CameraMovement.field_2876, 0, 0];

        // 780 obf: bootstrap.bkd._exo
        this.method_2324 = (): boolean => {
            return var1 === PositionMode.field_2321 && (var2 as typeof var2 & { method_2324: () => boolean }).method_2324();
        };

        // 780 obf: bootstrap.bkd._exp
        this.method_2325 = () => {
            if (var1 !== PositionMode.field_2321) {
                return;
            }
            (var2 as typeof var2 & { method_2325: () => void }).method_2325();
            CameraHelpers.method_2263(256, 0, 0, var20);
            (var2 as typeof var2 & { method_2330: (arg0: Float32Array<ArrayBuffer>) => void }).method_2330(var20);
        };

        // 780 obf: bootstrap.bkd._exq
        this.method_2326 = () => {
            if (var1 !== PositionMode.field_2321) {
                return;
            }
            (var2 as typeof var2 & { method_2326: () => void }).method_2326();
        };
        let var33 = true;

        // 780 obf: bootstrap.bkd._kem
        this.method_2341 = (): boolean => {
            return var33;
        };

        // 780 obf: bootstrap.bkd._keo
        this.method_2342 = (arg0: boolean): void => {
            var33 = arg0;
        };
        let var34: number = class_160.field_2900;

        // 780 obf: bootstrap.bkd._kep
        this.method_2343 = (): number => {
            return var34;
        };

        // 780 obf: bootstrap.bkd._ker
        this.method_1228 = (arg0: number): void => {
            if (arg0 !== class_160.field_2900) {
                throw new Error('973 ');
            }
            var34 = arg0;
        };
        let var35: number;
        let var36: class_115;

        // 780 obf: bootstrap.bkd._ket
        this.method_2344 = (): number => {
            return var35;
        };

        // 780 obf: bootstrap.bkd._kev
        this.method_2345 = (arg0: number, arg1?: boolean): void => {
            if (!arg1 && !var33) {
                throw new Error('974 ');
            }
            const selector = arg0;
            if (selector === LookatMode.field_2926) {
                var36 = new class_115();
            } else if (selector === LookatMode.field_2321) {
                (var36 as typeof var36 | LookatEntity) = LookatEntity();
            } else if (selector === LookatMode.field_2927) {
                (var36 as typeof var36 | class_7) = new class_7({ field_2905: SplineMovement.field_2878 });
            } else if (selector === LookatMode.field_2928) {
                (var36 as typeof var36 | class_7) = new class_7({ field_2905: SplineMovement.field_2877 });
            } else if (selector === LookatMode.field_2933) {
                (var36 as typeof var36 | LookatSplineMatchPosition) = new LookatSplineMatchPosition();
            } else if (selector === LookatMode.field_2929) {
                (var36 as typeof var36 | class_7) = new class_7({ field_2905: SplineMovement.field_2879 });
            } else {
                throw new Error('975 ' + arg0);
            }
            var35 = arg0;
        };
        const var37 = this.method_2345;

        // 780 obf: bootstrap.bkd._kew
        this.method_2346 = (): number => {
            return var1;
        };

        // 780 obf: bootstrap.bkd._kex
        this.method_2347 = (arg0: number, arg1?: boolean): void => {
            if (!arg1 && !var33) {
                throw new Error('976 ');
            }
            const selector2 = arg0;
            if (selector2 === PositionMode.field_2926) {
                var2 = new class_109();
            } else if (selector2 === PositionMode.field_2321) {
                (var2 as typeof var2 | PositionEntity) = PositionEntity();
            } else if (selector2 === PositionMode.field_2927) {
                (var2 as typeof var2 | class_10) = new class_10({ field_2905: SplineMovement.field_2878 });
            } else if (selector2 === PositionMode.field_2928) {
                (var2 as typeof var2 | class_10) = new class_10({ field_2905: SplineMovement.field_2877 });
            } else if (selector2 === PositionMode.field_2929) {
                (var2 as typeof var2 | class_10) = new class_10({ field_2905: SplineMovement.field_2879 });
            } else {
                throw new Error('977 ' + arg0);
            }
            var1 = arg0;
        };
        const var38 = this.method_2347;
        let var39: typeof var2 | undefined = undefined;
        let var40: typeof var36 | undefined = undefined;
        let var41: Float64Array | Float32Array | undefined = undefined;
        let var42: Float64Array | Float32Array | undefined = undefined;
        let var43 = false;
        this.method_2348 = (): boolean => {
            const var1 = var43;
            var43 = false;
            return var1;
        };
        const var44: {
            method_60: (arg0: number) => void;
            apply: (arg0: unknown) => void;
            method_58: () => number;
            method_61: (arg0: Packet) => void;
        }[] = [];
        this.method_2349 = (arg0): void => {
            var44[arg0.method_58()] = arg0;
        };
        const var45 = this.method_2349;
        this.method_2350 = (arg0: number): void => {
            delete var44[arg0];
        };
        const var46 = this.method_2350;

        // 780 obf: bootstrap.bkd._kff
        this.method_703 = (arg0: number) => {
            return var44[arg0];
        };

        // 780 obf: bootstrap.bkd._kfh
        this.method_2351 = (): void => {
            var44.length = 0;
        };
        const var47 = this.method_2351;
        let var48 = 0;
        this.method_2352 = (): number => {
            var48++;
            if (var48 === 126) {
                var48 = 0;
            }
            return var48;
        };
        let var49 = true;
        let var50 = true;
        this.method_2353 = (arg0: boolean, arg1: boolean): void => {
            var49 = arg0;
            var50 = arg1;
        };
        let var51 = CameraMovement.field_2874;

        // 780 obf: bootstrap.bkd._kfl
        this.method_2354 = (): number => {
            return var51;
        };

        // 780 obf: bootstrap.bkd._kfn
        this.method_2355 = (arg0: number): void => {
            var51 = arg0;
        };
        let var52 = 0.05;
        const method_7636 = () => {
            if (var18 === CameraState.field_2925) {
                return var52;
            } else {
                return 1;
            }
        };
        let var54 = 0.05;
        const method_7637 = () => {
            if (var18 === CameraState.field_2925) {
                return var54;
            } else {
                return 1;
            }
        };
        let var56 = 0;
        let var57 = 1;
        this.method_2356 = (arg0: number, arg1: number): void => {
            var56 = arg0;
            var57 = arg1;
        };
        const var58 = 10 * MapConstants.field_937;
        let var59 = var58;
        const var60 = 10;
        let var61 = var60;
        const var62 = 1;
        let var63 = var62;

        // 780 obf: bootstrap.bkd._kfr
        this.method_2357 = (arg0: number, arg1: number, arg2: number): void => {
            var59 = arg0;
            var61 = arg1;
            var63 = arg2;
        };

        // 780 obf: bootstrap.bkd._kft
        this.method_2358 = (): void => {
            var59 = var58;
            var61 = var60;
            var63 = var62;
        };
        const var64 = vec3.create();
        const var65 = vec3.create();
        const var66 = vec3.create();
        vec3.set(var32, var66);
        const var67 = vec3.create();
        vec3.set(var32, var67);
        const var68 = vec3.create();
        const var69 = vec3.create();
        let var70: number;
        let var71: number;
        let var72 = 0;
        let var73 = 0;
        let var74 = 0;
        let var75 = 0;
        const var76 = 100;
        let var77 = var76;
        let var78 = var76;
        let var79 = 0;
        let var80 = 0;
        let var81 = false;
        let var82 = CameraHelpers.field_2865;
        let var83 = CameraHelpers.field_2865;

        // 780 obf: bootstrap.bkd._kfu
        this.method_2359 = (arg0: number, arg1: number): void => {
            var82 = arg0;
            var83 = arg1;
        };

        // 780 obf: bootstrap.bkd._kfv
        this.method_2360 = (): number => {
            return var82;
        };

        // 780 obf: bootstrap.bkd._kfw
        this.method_2361 = (): number => {
            return var83;
        };
        let var84 = CameraHelpers.field_2865;
        let var85 = CameraHelpers.field_2866;
        let var86: number | undefined;
        let var87: number | undefined;
        let var88: number | undefined;
        let var89: number | undefined;
        this.method_2362 = (arg0: number, arg1: number, arg2: number, arg3: number): void => {
            if (arg0 === 0) {
                var86 = undefined;
                var87 = undefined;
                var88 = undefined;
                var89 = undefined;
            } else {
                var86 = arg0;
                var87 = arg1;
                var88 = arg2;
                var89 = arg3;
            }
        };
        const var90 = {
            width: 0,
            height: 0
        };
        this.method_2363 = () => var90;
        let var91 = (2 * CameraHelpers.field_2865 * Math.PI) / 180;
        let var92 = (2 * CameraHelpers.field_2866 * Math.PI) / 180;

        // 780 obf: bootstrap.bkd._kgb
        this.method_2364 = (arg0: number, arg1: number): void => {
            var91 = arg0;
            var92 = arg1;
        };

        // 780 obf: bootstrap.bkd._kgd
        this.method_1309 = () => {
            if (var18 === CameraState.field_2925) {
                return (var91 * 180) / Math.PI;
            } else {
                return var84;
            }
        };

        // 780 obf: bootstrap.bkd._kgf
        this.method_1310 = () => {
            if (var18 === CameraState.field_2925) {
                return Math.tan(var92 / 4) / Math.tan(var91 / 4);
            } else {
                return var85 / var84;
            }
        };
        let var93 = CameraHelpers.field_2869;

        // 780 obf: bootstrap.bkd._kgh
        this.method_2365 = (): number => {
            return var93;
        };

        // 780 obf: bootstrap.bkd._kgi
        this.method_2366 = (arg0: number): void => {
            var93 = arg0;
            if (var93 < 1) {
                var93 = CameraHelpers.field_2869;
            }
            var3 = true;
        };
        let var94: number;
        var3 = true;

        // 780 obf: bootstrap.bkd._kgk
        this.method_2273 = (): number => {
            if (var3) {
                var94 = LODConstants.method_2273();
                var94 = Math.min(var94, var93 * CameraHelpers.field_2870 + MapConstants.field_937 / 2);
                var3 = false;
            }
            return var94;
        };

        // 780 obf: bootstrap.bkd._kgl
        this.method_2367 = (): void => {
            var3 = true;
        };
        let var95 = -1;

        // 780 obf: bootstrap.bkd._kgn
        this.method_2368 = (): void => {
            var95 = -1;
        };

        // 780 obf: bootstrap.bkd._jl
        this.method_60 = (arg0: number, arg1: unknown, arg2: unknown, arg3: number, arg4: number): void => {
            let var1: number;
            if (var95 === -1) {
                var1 = 1;
            } else {
                var1 = arg0 - var95;
            }
            var95 = arg0;
            let var2_2 = arg3 - CameraHelpers.field_2863;
            if (var2_2 < 0) {
                var2_2 = 0;
            }
            if (var2_2 > 100) {
                var2_2 = 100;
            }
            var84 = var82 + ((var83 - var82) * var2_2) / 100;
            var85 = (var84 * arg4) / arg3;
            var90.width = arg4;
            var90.height = arg3;
            if (var86 !== undefined) {
                if (var85 < (var88 as number)) {
                    var85 = var88 as number;
                    var84 = (var85 * arg3) / arg4;
                    if (var84 > (var87 as number)) {
                        var84 = var87 as number;
                        var90.height = (var84 * arg4) / var85;
                    }
                }
                if (var85 > (var89 as number)) {
                    var85 = var89 as number;
                    var84 = (var85 * arg3) / arg4;
                    if (var84 < var86) {
                        var84 = var86;
                        var90.width = (var85 * arg3) / var84;
                    }
                }
            }
            if (!method_7638()) {
                quat4.set(var31, var20);
            } else {
                var36.method_2303(var25);
                var2.method_842(var26);
                (vec3.method_26 as ((arg0: typeof var25, arg1: typeof var26, arg2: typeof var22) => number[]) & typeof vec3.method_26)(
                    var25,
                    var26,
                    var22
                );
                for (let var3 = 0; var3 < 3; var3++) {
                    var20[var3] = var22[var3];
                }
                var20[3] =
                    Math.sqrt(
                        (vec3.length as ((arg0: typeof var25) => number) & typeof vec3.length)(var25) *
                            (vec3.length as ((arg0: typeof var26) => number) & typeof vec3.length)(var26)
                    ) + (vec3.method_28 as ((arg0: typeof var25, arg1: typeof var26) => number) & typeof vec3.method_28)(var25, var26);
                quat4.normalize(var20);
                if (quat4.method_962(var20) === 0) {
                    var20[3] = 1;
                }
            }
            if (var36 !== undefined) {
                if (var18 === CameraState.field_2922 || (var36 as typeof var36 & { method_2311: unknown }).method_2311 !== undefined) {
                    (
                        var36 as typeof var36 & {
                            method_60: (arg0: number, arg1: Float32Array<ArrayBufferLike>, arg2: Float32Array<ArrayBufferLike>) => void;
                        }
                    ).method_60(var1, var64, var66);
                } else {
                    const var4_2 = var36.method_2317();
                    if (var4_2 !== undefined) {
                        if (var18 === CameraState.field_2921) {
                            if (var2 !== undefined) {
                                const var5_2: {
                                    // 780 obf: bootstrap._cbq
                                    field_2330: number[];
                                    // 780 obf: bootstrap._eyl
                                    field_2903: number[];
                                    // 780 obf: bootstrap._dvp
                                    field_2904: number[];
                                } = (
                                    var2.method_2307 as ((
                                        arg0: number
                                    ) => { field_2330: Float32Array; field_2903: Float32Array; field_2904: Float32Array } | undefined) &
                                        typeof var2.method_2307
                                )(method_7637()) as ReturnType<typeof var2.method_2307> & {
                                    // 780 obf: bootstrap._cbq
                                    field_2330: number[];
                                    // 780 obf: bootstrap._eyl
                                    field_2903: number[];
                                    // 780 obf: bootstrap._dvp
                                    field_2904: number[];
                                };
                                if (var5_2 !== undefined) {
                                    LegacyCameraMovement.method_2322(
                                        var1,
                                        var5_2.field_2330,
                                        var4_2.field_2916 as typeof var4_2.field_2916 & number[],
                                        (var4_2 as typeof var4_2 & { field_2917: number[] }).field_2917,
                                        var72,
                                        var74
                                    );
                                }
                                (
                                    vec3.method_23 as ((arg0: number[], arg1: number[], arg2: typeof var22) => number[]) &
                                        typeof vec3.method_23
                                )(var4_2.field_2916 as typeof var4_2.field_2916 & number[], var5_2.field_2330, var22);
                                let var6 = -var22[1];
                                const var7_2 = Math.sqrt(var22[0] * var22[0] + var22[2] * var22[2]);
                                const var8_2 = Math.atan(var6 / var7_2);
                                if (var8_2 < CameraHelpers.field_2861) {
                                    var6 = Math.tan(CameraHelpers.field_2861) * var7_2;
                                    var4_2.field_2916[1] = var5_2.field_2330[1] - var6;
                                } else if (var8_2 > CameraHelpers.field_2862) {
                                    if (var7_2 === 0) {
                                        var4_2.field_2916[2] =
                                            var5_2.field_2330[2] + var6 * Math.tan(Math.PI / 2 - CameraHelpers.field_2862);
                                    } else {
                                        var6 = Math.tan(CameraHelpers.field_2862) * var7_2;
                                        var4_2.field_2916[1] = var5_2.field_2330[1] - var6;
                                    }
                                }
                            }
                        } else if (var18 === CameraState.field_2924 || var81) {
                            var36.method_2303(var22);
                            var36.method_2318(var23);
                            const var9_2 = DeceleratingMovement.method_2309(arg0 - var79, var77, var42, var22, var23);
                            (var36 as typeof var36 & { method_2314: (arg0: Float64Array<ArrayBuffer>) => void }).method_2314(var23);
                            (
                                vec3.method_23 as ((
                                    arg0: typeof var22,
                                    arg1: typeof var23,
                                    arg2: Float32Array<ArrayBufferLike>
                                ) => number[]) &
                                    typeof vec3.method_23
                            )(var22, var23, var4_2.field_2916);
                            if (var9_2) {
                                var41 = undefined;
                                var42 = undefined;
                                var81 = false;
                                if (var18 === CameraState.field_2924) {
                                    var18 = CameraState.field_2920;
                                }
                            }
                        } else {
                            if (var51 === CameraMovement.field_2873) {
                                (
                                    CameraMovement.method_2281 as ((
                                        arg0: number,
                                        arg1: Float32Array<ArrayBufferLike>,
                                        arg2: Float32Array<ArrayBufferLike>,
                                        arg3: Float32Array<ArrayBufferLike> & number[],
                                        arg4: typeof var66,
                                        arg5: typeof var64,
                                        arg6: number,
                                        arg7: number,
                                        arg8: number,
                                        arg9: number
                                    ) => ReturnType<typeof CameraMovement.method_2281>) &
                                        typeof CameraMovement.method_2281
                                )(
                                    var1,
                                    var4_2.field_2916,
                                    var4_2.field_2917,
                                    (var4_2 as typeof var4_2 & { field_2904: number[] }).field_2904,
                                    var66,
                                    var64,
                                    var56,
                                    var57,
                                    var59,
                                    var61
                                );
                            }
                            if (var51 === CameraMovement.field_2874) {
                                (
                                    CameraMovement.method_2282 as ((
                                        arg0: number,
                                        arg1: Float32Array<ArrayBufferLike>,
                                        arg2: typeof var20,
                                        arg3: Float32Array<ArrayBufferLike>,
                                        arg4: Float32Array<ArrayBufferLike>,
                                        arg5: typeof var66,
                                        arg6: typeof var64,
                                        arg7: number,
                                        arg8: number,
                                        arg9: number,
                                        arg10: number
                                    ) => ReturnType<typeof CameraMovement.method_2282>) &
                                        typeof CameraMovement.method_2282
                                )(
                                    var1,
                                    var4_2.field_2916,
                                    var20,
                                    var4_2.field_2917,
                                    var4_2.field_2904,
                                    var66,
                                    var64,
                                    var56,
                                    var57,
                                    var59,
                                    var61
                                );
                            }
                            if (var51 === CameraMovement.field_2875) {
                                (
                                    CameraMovement.method_2283 as ((
                                        arg0: number,
                                        arg1: Float32Array<ArrayBufferLike>,
                                        arg2: typeof var20,
                                        arg3: Float32Array<ArrayBufferLike>,
                                        arg4: Float32Array<ArrayBufferLike>,
                                        arg5: typeof var68,
                                        arg6: number,
                                        arg7: number,
                                        arg8: number
                                    ) => ReturnType<typeof CameraMovement.method_2283>) &
                                        typeof CameraMovement.method_2283
                                )(var1, var4_2.field_2916, var20, var4_2.field_2917, var4_2.field_2904, var68, var70, var59, var63);
                            }
                        }
                    }
                }
            }
            if (var2 !== undefined) {
                if ((var2 as typeof var2 & { method_2336: unknown }).method_2336 !== undefined) {
                    (
                        var2 as typeof var2 & { method_2336: (arg0: unknown, arg1: unknown, arg2: boolean, arg3: boolean) => void }
                    ).method_2336(arg1, arg2, var50, var49);
                }
                if (var18 === CameraState.field_2922 || (var2 as typeof var2 & { method_2311: unknown }).method_2311 !== undefined) {
                    (
                        var2 as typeof var2 & {
                            method_60: (arg0: number, arg1: Float32Array<ArrayBufferLike>, arg2: Float32Array<ArrayBufferLike>) => void;
                        }
                    ).method_60(var1, var65, var67);
                    if ((var2 as typeof var2 & { method_2313: () => unknown }).method_2313()) {
                        var43 = true;
                    }
                } else {
                    method_7640();
                    const var10_2: {
                        // 780 obf: bootstrap._cbq
                        field_2330: number[];
                        // 780 obf: bootstrap._eyl
                        field_2903: number[];
                        // 780 obf: bootstrap._dvp
                        field_2904: number[];
                    } = (
                        var2.method_2307 as ((
                            arg0: number
                        ) => { field_2330: Float32Array; field_2903: Float32Array; field_2904: Float32Array } | undefined) &
                            typeof var2.method_2307
                    )(method_7637()) as ReturnType<typeof var2.method_2307> & {
                        // 780 obf: bootstrap._cbq
                        field_2330: number[];
                        // 780 obf: bootstrap._eyl
                        field_2903: number[];
                        // 780 obf: bootstrap._dvp
                        field_2904: number[];
                    };
                    if (var10_2 !== undefined) {
                        if (var18 === CameraState.field_2921) {
                            LegacyCameraMovement.method_2321(var1, var10_2.field_2330, var10_2.field_2903, var73, var75);
                        } else if (var18 === CameraState.field_2924 || var81) {
                            var2.method_842(var22);
                            (var2 as typeof var2 & { method_2334: (arg0: Float64Array<ArrayBuffer>) => void }).method_2334(var23);
                            const var11 = DeceleratingMovement.method_2309(arg0 - var80, var78, var41, var22, var23);
                            (var2 as typeof var2 & { method_2327: (arg0: Float64Array<ArrayBuffer>) => void }).method_2327(var23);
                            (var2 as typeof var2 & { method_2329: (arg0: Float32Array<ArrayBuffer>) => void }).method_2329(var20);
                            quat4.method_38(var20, var23);
                            (
                                vec3.method_23 as ((arg0: typeof var22, arg1: typeof var23, arg2: number[]) => number[]) &
                                    typeof vec3.method_23
                            )(var22, var23, var10_2.field_2330);
                            if (var11) {
                                var41 = undefined;
                                var42 = undefined;
                                var81 = false;
                                if (var18 === CameraState.field_2924) {
                                    var18 = CameraState.field_2920;
                                }
                            }
                        } else {
                            if (var51 === CameraMovement.field_2873) {
                                (
                                    CameraMovement.method_2281 as ((
                                        arg0: number,
                                        arg1: number[],
                                        arg2: unknown,
                                        arg3: number[],
                                        arg4: typeof var67,
                                        arg5: typeof var65,
                                        arg6: number,
                                        arg7: number,
                                        arg8: number,
                                        arg9: number
                                    ) => ReturnType<typeof CameraMovement.method_2281>) &
                                        typeof CameraMovement.method_2281
                                )(
                                    var1,
                                    var10_2.field_2330,
                                    var10_2.field_2903,
                                    var10_2.field_2904,
                                    var67,
                                    var65,
                                    var56,
                                    var57,
                                    var59,
                                    var61
                                );
                            }
                            if (var51 === CameraMovement.field_2874) {
                                (
                                    CameraMovement.method_2282 as ((
                                        arg0: number,
                                        arg1: number[],
                                        arg2: typeof var20,
                                        arg3: unknown,
                                        arg4: unknown,
                                        arg5: typeof var67,
                                        arg6: typeof var65,
                                        arg7: number,
                                        arg8: number,
                                        arg9: number,
                                        arg10: number
                                    ) => ReturnType<typeof CameraMovement.method_2282>) &
                                        typeof CameraMovement.method_2282
                                )(
                                    var1,
                                    var10_2.field_2330,
                                    var20,
                                    var10_2.field_2903,
                                    var10_2.field_2904,
                                    var67,
                                    var65,
                                    var56,
                                    var57,
                                    var59,
                                    var61
                                );
                            }
                            if (var51 === CameraMovement.field_2875) {
                                (
                                    CameraMovement.method_2283 as ((
                                        arg0: number,
                                        arg1: number[],
                                        arg2: typeof var20,
                                        arg3: unknown,
                                        arg4: unknown,
                                        arg5: typeof var69,
                                        arg6: number,
                                        arg7: number,
                                        arg8: number
                                    ) => ReturnType<typeof CameraMovement.method_2283>) &
                                        typeof CameraMovement.method_2283
                                )(var1, var10_2.field_2330, var20, var10_2.field_2903, var10_2.field_2904, var69, var71, var59, var63);
                            }
                        }
                    }
                    if (var18 === CameraState.field_2920 || var18 === CameraState.field_2923 || var18 === CameraState.field_2924) {
                        var2_2 = arg3 - CameraHelpers.field_2863;
                        if (var2_2 < 0) {
                            var2_2 = 0;
                        }
                        if (var2_2 > 100) {
                            var2_2 = 100;
                        }
                        const var12 = var8 + ((var9 - var8) * var2_2) / 100;
                        const var13 = (var5 * var12) / 256;
                        vec3.set(var7, var10);
                        var10[2] = var13;
                        (var2 as typeof var2 & { method_2328: (arg0: Float32Array<ArrayBufferLike>) => void }).method_2328(var10);
                    }
                }
            }
            for (let var14 = 0; var14 < var44.length; var14++) {
                if (var44[var14] !== undefined) {
                    var44[var14].method_60(var1);
                }
            }
        };

        // 780 obf: bootstrap.bkd._ji
        this.ready = (): boolean => {
            return method_7638();
        };
        const var96 = this.ready;
        method_7638 = (): boolean => var36 !== undefined && var36.ready() && var2 !== undefined && var2.ready();

        this.method_1307 = (arg0: Float64Array): void => {
            if (!var36.ready() || !var2.ready()) {
                throw new Error('978 ');
            }
            var36.method_2303(var22);
            var2.method_842(var23);
            vec3.normalize(
                (vec3.method_23 as ((arg0_2: typeof var22, arg1: typeof var23, arg2: typeof arg0) => number[]) & typeof vec3.method_23)(
                    var22,
                    var23,
                    arg0
                )
            );
        };
        const var97 = this.method_1307;

        // 780 obf: bootstrap.bkd._khb
        this.method_1308 = (arg0: unknown): void => {
            if (!var2.ready()) {
                throw new Error('979 ');
            }
            var2.method_842(arg0);
        };

        // 780 obf: bootstrap.bkd._khd
        this.method_2369 = (arg0: unknown): void => {
            if (!var2.ready()) {
                throw new Error('980 ');
            }
            var2.method_2306(arg0);
        };

        // 780 obf: bootstrap.bkd._khe
        this.method_2370 = (arg0: unknown): void => {
            if (!var2.ready()) {
                throw new Error('981 ');
            }
            (var2 as typeof var2 & { method_2331: (arg0: unknown) => void }).method_2331(arg0);
        };

        // 780 obf: bootstrap.bkd._khg
        this.method_2371 = (arg0: unknown): void => {
            if (!var2.ready()) {
                throw new Error('982 ');
            }
            (var2 as typeof var2 & { method_2327: (arg0: unknown) => void }).method_2327(arg0);
        };

        // 780 obf: bootstrap.bkd._khh
        this.method_2372 = (arg0: Float32Array | Float64Array): void => {
            if (!var36.ready()) {
                throw new Error('983 ');
            }
            var36.method_2303(arg0);
        };

        // 780 obf: bootstrap.bkd._khj
        this.method_2373 = (arg0: unknown): void => {
            if (!var36.ready()) {
                throw new Error('984 ');
            }
            var36.method_2304(arg0);
        };

        // 780 obf: bootstrap.bkd._khl
        this.method_2374 = (arg0: unknown): void => {
            if (!var36.ready()) {
                throw new Error('985 ');
            }
            (var36 as typeof var36 & { method_2314: (arg0: unknown) => void }).method_2314(arg0);
        };

        // 780 obf: bootstrap.bkd._khm
        this.getViewMatrix = (arg0: number[] | Float32Array<ArrayBufferLike>): void => {
            if (!var36.ready() || !var2.ready()) {
                throw new Error('986 ');
            }
            const var1 = var36.method_2305();
            var97(var22);
            quat4.method_957(var22, var1, var20);
            quat4.method_38(var20, var29, var23);
            const var2_2 = Math.abs(
                (vec3.method_28 as ((arg0: typeof var22, arg1: typeof var23) => number) & typeof vec3.method_28)(var22, var23)
            );
            if (var2_2 === 1) {
                (vec3.set as ((arg0: typeof var30, arg1: typeof var23) => unknown[]) & typeof vec3.set)(var30, var23);
            }
            var2.method_842(var26);
            var36.method_2303(var25);
            mat4.method_52(var26, var25, var23, arg0);
            mat4.scale(arg0, var27);
            for (let var3 = 0; var3 < var44.length; var3++) {
                if (var44[var3] !== undefined) {
                    var44[var3].apply(arg0);
                }
            }
            mat4.inverse(arg0);
        };

        // 780 obf: bootstrap.bkd._exw
        this.method_2329 = (arg0: number[] | Float32Array<ArrayBufferLike>, arg1?: unknown) => {
            if ((var2 as typeof var2 & { method_2329: unknown }).method_2329 === undefined) {
                quat4.set(var31, arg0);
                return;
            }
            (var2 as typeof var2 & { method_2329: (arg0: unknown, arg1: unknown) => void }).method_2329(arg0, arg1);
        };

        // 780 obf: bootstrap.bkd._eyn
        this.method_2308 = (arg0?: CoordFine) => {
            if (!var2.ready()) {
                throw new Error('987 ');
            }
            if (arg0 === undefined) {
                arg0 = CoordFine();
            }
            return var2.method_2308(arg0);
        };

        // 780 obf: bootstrap.bkd._dvr
        this.method_2319 = (arg0?: CoordFine) => {
            if (!var36.ready()) {
                throw new Error('988 ');
            }
            if (arg0 === undefined) {
                arg0 = CoordFine();
            }
            return var36.method_2319(arg0);
        };

        // 780 obf: bootstrap.bkd._eyr
        this.method_2337 = (arg0?: number[]): number => {
            if (!var96()) {
                return 0;
            }
            if ((var2 as typeof var2 & { method_2337: unknown }).method_2337 === undefined) {
                if (arg0 !== undefined) {
                    arg0[0] = 0;
                    arg0[1] = 0;
                }
                return 0;
            }
            return (var2 as typeof var2 & { method_2337: (arg0: number[]) => number }).method_2337(arg0!);
        };

        // 780 obf: bootstrap.bkd._khn
        this.method_2375 = (arg0: number): void => {
            if (!var33) {
                throw new Error('989 ');
            }
            if (var18 !== CameraState.field_2925) {
                throw new Error('990 ');
            }
            var52 = arg0;
        };

        // 780 obf: bootstrap.bkd._kho
        this.method_2376 = (arg0: number): void => {
            if (!var33) {
                throw new Error('991 ');
            }
            if (var18 !== CameraState.field_2925) {
                throw new Error('992 ');
            }
            var54 = arg0;
        };

        // 780 obf: bootstrap.bkd._kfn
        this.method_2355 = (arg0: number): void => {
            if (!var33) {
                throw new Error('993 ');
            }
            if (var18 !== CameraState.field_2925) {
                throw new Error('994 ');
            }
            var51 = arg0;
        };

        // 780 obf: bootstrap.bkd._khp
        this.method_2377 = (arg0: unknown): void => {
            if (!var33 || !CameraMovement.method_2279(var51)) {
                throw new Error('995 ');
            }
            if (var18 !== CameraState.field_2925) {
                throw new Error('996 ');
            }
            vec3.set(arg0 as unknown[], var66);
        };

        // 780 obf: bootstrap.bkd._khr
        this.method_2378 = (arg0: unknown): void => {
            if (!var33 || !CameraMovement.method_2279(var51)) {
                throw new Error('997 ');
            }
            if (var18 !== CameraState.field_2925) {
                throw new Error('998 ');
            }
            vec3.set(arg0 as unknown[], var67);
        };

        // 780 obf: bootstrap.bkd._kht
        this.method_2379 = (arg0: unknown): void => {
            if (!var33 || !CameraMovement.method_2279(var51)) {
                throw new Error('999 ');
            }
            if (var18 !== CameraState.field_2925) {
                throw new Error('1000 ');
            }
            vec3.set(arg0 as unknown[], var64);
        };

        // 780 obf: bootstrap.bkd._khu
        this.method_2380 = (arg0: unknown): void => {
            if (!var33 || !CameraMovement.method_2279(var51)) {
                throw new Error('1001 ');
            }
            if (var18 !== CameraState.field_2925) {
                throw new Error('1002 ');
            }
            vec3.set(arg0 as unknown[], var65);
        };

        // 780 obf: bootstrap.bkd._khv
        this.method_2381 = (arg0: unknown, arg1: number): void => {
            if (!var33 || CameraMovement.method_2279(var51)) {
                throw new Error('1003 ');
            }
            if (var18 !== CameraState.field_2925) {
                throw new Error('1004 ');
            }
            vec3.set(arg0 as unknown[], var68);
            vec3.set(arg0 as unknown[], var69);
            var70 = arg1;
            var71 = arg1;
        };

        // 780 obf: bootstrap.bkd._khx
        this.method_2382 = (arg0: unknown, arg1: number): void => {
            if (!var33 || CameraMovement.method_2279(var51)) {
                throw new Error('1005 ');
            }
            if (var18 !== CameraState.field_2925) {
                throw new Error('1006 ');
            }
            vec3.set(arg0 as unknown[], var68);
            var70 = arg1;
        };

        // 780 obf: bootstrap.bkd._khz
        this.method_2383 = (arg0: unknown, arg1: number): void => {
            if (!var33 || CameraMovement.method_2279(var51)) {
                throw new Error('1007 ');
            }
            if (var18 !== CameraState.field_2925) {
                throw new Error('1008 ');
            }
            vec3.set(arg0 as unknown[], var69);
            var71 = arg1;
        };

        // 780 obf: bootstrap.bkd._kib
        this.method_2384 = (arg0: unknown): void => {
            if (!var33) {
                throw new Error('1009 ');
            }
            if (var18 !== CameraState.field_2925) {
                throw new Error('1010 ');
            }
            if (var36 === undefined) {
                throw new Error('1011 ');
            }
            (var36.method_2323 as ((arg0_2: typeof arg0) => void) & typeof var36.method_2323)(arg0);
        };

        // 780 obf: bootstrap.bkd._kid
        this.method_2385 = (arg0: unknown): void => {
            if (!var33) {
                throw new Error('1012 ');
            }
            if (var18 !== CameraState.field_2925) {
                throw new Error('1013 ');
            }
            if (var2 === undefined) {
                throw new Error('1014 ');
            }
            (var2.setDestination as ((arg0_2: typeof arg0) => void) & typeof var2.setDestination)(arg0);
        };

        // 780 obf: bootstrap.bkd._js
        this.method_61 = (arg0: Packet, arg1: number, arg2: unknown): void => {
            let var1_2: typeof Shake | typeof class_31;

            if (var18 !== CameraState.field_2925) {
                throw new Error('1015 ');
            }
            const var2_2 = arg0.getPos();
            const var3 = arg0.g1();
            var33 = (var3 & 1) === 1;
            if (!var33) {
                var11 = 0;
                var13 = false;
                var12 = 0;
                var14 = false;
            }
            if ((var3 & 8) !== 0) {
                const var4 = arg0.g1();
                if (var4 !== var35) {
                    var37(var4, true);
                }
            }
            if ((var3 & 16) !== 0) {
                const var5 = arg0.g1();
                if (var5 !== var1) {
                    var38(var5, true);
                }
            }
            if ((var3 >> 7) & Number(true)) {
                const var6 = arg0.method_69();
                if (((var6 >> CameraUpdateFlags.field_2885) & 1) === 1) {
                    arg0.method_314(var64);
                }
                if (((var6 >> CameraUpdateFlags.field_2886) & 1) === 1) {
                    arg0.method_314(var65);
                }
                if (((var6 >> CameraUpdateFlags.field_2887) & 1) === 1) {
                    arg0.method_314(var66);
                }
                if (((var6 >> CameraUpdateFlags.field_2888) & 1) === 1) {
                    arg0.method_314(var67);
                }
                if (((var6 >> CameraUpdateFlags.field_2889) & 1) === 1) {
                    arg0.method_20();
                    arg0.method_20();
                }
                if (((var6 >> CameraUpdateFlags.field_2890) & 1) === 1) {
                    var92 = arg0.method_20() * 2;
                    var91 = arg0.method_20() * 2;
                }
                if (((var6 >> CameraUpdateFlags.field_2891) & 1) === 1) {
                    var34 = arg0.g1();
                }
                if (((var6 >> CameraUpdateFlags.field_2892) & 1) === 1) {
                    arg0.g3();
                    arg0.g1();
                }
                if (((var6 >> CameraUpdateFlags.field_2893) & 1) === 1) {
                    const var7 = arg0.g1();
                    var49 = (var7 & 1) === 1;
                    var50 = (var7 & 2) === 2;
                }
                if (((var6 >> CameraUpdateFlags.field_2894) & 1) === 1) {
                    const var8 = arg0.g1();
                    for (let var9 = 0; var9 < var8; var9++) {
                        const var10 = arg0.g1();
                        const var11_2 = arg0.g1();
                        if (var10 === 0) {
                            var46(var11_2);
                        } else {
                            const var12_2 = arg0.g1();
                            let var13_2 = true;
                            for (let var14_2 = 0; var14_2 < var44.length; var14_2++) {
                                if (var44[var14_2] !== undefined) {
                                    if (var44[var14_2].method_58() === var11_2) {
                                        var44[var14_2].method_61(arg0);
                                        var13_2 = false;
                                        break;
                                    }
                                }
                            }
                            if (var13_2) {
                                if (var12_2 === class_28.field_40) {
                                    var1_2 = Shake;
                                }
                                if (var12_2 === class_28.field_41) {
                                    var1_2 = class_31;
                                }
                                const var15 = (var1_2! as ((arg0: { field_47: number; field_49: Packet }) => unknown) & typeof var1_2)({
                                    field_47: var11_2,
                                    field_49: arg0
                                });
                                (var45 as ((arg0: typeof var15) => void) & typeof var45)(var15);
                            }
                        }
                    }
                }
                if (((var6 >> CameraUpdateFlags.field_2895) & 1) === 1) {
                    var56 = arg0.method_69();
                    var57 = arg0.method_20();
                }
                if (((var6 >> CameraUpdateFlags.field_2896) & 1) === 1) {
                    var51 = arg0.g1();
                }
                if (((var6 >> CameraUpdateFlags.field_2897) & 1) === 1) {
                    arg0.method_314(var68);
                    arg0.method_314(var69);
                    var70 = arg0.method_20();
                    var71 = arg0.method_20();
                }
                if (((var6 >> CameraUpdateFlags.field_2898) & 1) === 1) {
                    var52 = arg0.method_20();
                }
                if (((var6 >> CameraUpdateFlags.field_2899) & 1) === 1) {
                    var54 = arg0.method_20();
                }
            }
            if (var36 !== undefined && ((var3 >> 5) & 1) === 1) {
                (var36.method_61 as ((arg0_2: typeof arg0, arg1: typeof arg2) => void) & typeof var36.method_61)(arg0, arg2);
            }
            if (var2 !== undefined && ((var3 >> 6) & 1) === 1) {
                (var2.method_61 as ((arg0_2: typeof arg0, arg1: typeof arg2) => void) & typeof var2.method_61)(arg0, arg2);
            }
            if (arg0.getPos() - var2_2 !== arg1) {
                throw new Error('1016 ');
            }
        };
        let var98 = 400;

        // 780 obf: bootstrap.bkd._kif
        this.method_2386 = (): number => {
            return var98;
        };

        // 780 obf: bootstrap.bkd._kig
        this.method_2387 = (arg0: number): void => {
            var98 = arg0;
            var7 = [0, var98, var5];
            var6 = [0, var98, 0];
        };
        var5 = -4500;

        // 780 obf: bootstrap.bkd._kii
        this.method_2388 = (): number => {
            return var5;
        };

        // 780 obf: bootstrap.bkd._kik
        this.method_2389 = (arg0: number): void => {
            var5 = arg0;
            var7 = [0, var98, var5];
        };
        var6 = [0, var98, 0];
        var7 = [0, var98, var5];
        const var99 = quat4.create();
        quat4.method_957(var28, Math.PI / 4, var99);
        var8 = 256;
        var9 = 320;

        // 780 obf: bootstrap.bkd._kil
        this.method_2390 = (arg0: number, arg1: number): void => {
            var8 = arg0;
            var9 = arg1;
        };

        // 780 obf: bootstrap.bkd._kim
        this.method_2391 = (): number => {
            return var8;
        };

        // 780 obf: bootstrap.bkd._kio
        this.method_2392 = (): number => {
            return var9;
        };
        var10 = vec3.create();
        this.field_1455 = 3;
        const var100 = 600;
        const var101 = 12;
        const var102 = 24;
        var11 = 0;
        var12 = 0;
        var13 = false;
        var14 = false;

        // 780 obf: bootstrap.bkd._kir
        this.method_2393 = (): void => {
            method_7639(true, true);
        };

        // 780 obf: bootstrap.bkd._kit
        this.method_2394 = (): void => {
            method_7639(true, false);
        };

        // 780 obf: bootstrap.bkd._kiu
        this.method_2395 = (): void => {
            method_7639(false, true);
        };

        // 780 obf: bootstrap.bkd._kiw
        this.method_2396 = (): void => {
            method_7639(false, false);
        };
        let var103 = true;

        // 780 obf: bootstrap.bkd._kix
        this.method_2397 = (): boolean => {
            return var103;
        };

        // 780 obf: bootstrap.bkd._kiz
        this.method_2398 = (arg0: boolean): void => {
            var103 = arg0;
        };
        method_7639 = (arg0: boolean, arg1: boolean) => {
            if (!var33 || (var18 !== CameraState.field_2920 && var18 !== CameraState.field_2923)) {
                return;
            }
            if (arg0 && !var13) {
                if (arg1) {
                    var11 += (var101 - var11) / 2;
                } else {
                    var11 += (-var101 - var11) / 2;
                }
                var13 = true;
                var103 = true;
            }
            if (!arg0 && !var14) {
                if (arg1) {
                    var12 += (var102 - var12) / 2;
                } else {
                    var12 += (-var102 - var12) / 2;
                }
                var14 = true;
                var103 = true;
            }
        };

        // 780 obf: bootstrap.bkd.rotate
        this.rotate = (arg0: number[] | Float32Array<ArrayBufferLike>) => {
            if (!var33 || (var18 !== CameraState.field_2920 && var18 !== CameraState.field_2923) || !method_7638()) {
                return;
            }
            (var2 as typeof var2 & { method_2329: (arg0: Float32Array<ArrayBuffer>) => void }).method_2329(var20);
            quat4.method_24(arg0, var20, var20);
            (var2 as typeof var2 & { method_2330: (arg0: Float32Array<ArrayBuffer>) => void }).method_2330(var20);
        };

        // 780 obf: bootstrap.bkd._exx
        this.method_2330 = (arg0: unknown, arg1: unknown, arg2?: unknown) => {
            if (!var33 || (var18 !== CameraState.field_2920 && var18 !== CameraState.field_2923) || !method_7638()) {
                return;
            }
            (var2 as typeof var2 & { method_2330: (arg0: unknown, arg1: unknown, arg2: unknown) => void }).method_2330(arg0, arg1, arg2);
            var103 = true;
        };

        // 780 obf: bootstrap.bkd._kjb
        this.method_2399 = (
            arg0: {
                // 780 obf: bootstrap.node
                node: { field_953: unknown };
            },
            arg1?: boolean
        ): void => {
            if (var18 === CameraState.field_2925) {
                throw new Error('1017 ');
            }
            if (arg1 !== undefined && arg1 && var40 !== undefined) {
                var36 = var40;
            } else if (var35 !== LookatMode.field_2321 || var36 === undefined || (var36 as typeof var36 & { method_2315: () => unknown }).method_2315() !== arg0) {
                if (var36 === undefined || var35 !== LookatMode.field_2321) {
                    var37(LookatMode.field_2321);
                    (vec3.set as ((arg0: typeof var6, arg1: typeof var22) => unknown[]) & typeof vec3.set)(var6, var22);
                } else {
                    (var36 as typeof var36 & { method_2314: (arg0: Float64Array<ArrayBuffer>) => void }).method_2314(var22);
                }
                (
                    var36 as typeof var36 & {
                        method_2316: (arg0: {
                            entity: {
                                // 780 obf: bootstrap.node
                                node: { field_953: unknown };
                            };
                            field_2914: Float64Array<ArrayBuffer>;
                            field_2915: boolean;
                        }) => void;
                    }
                ).method_2316({
                    entity: arg0,
                    field_2914: var22,
                    field_2915: false
                });
            }

            if (arg1 !== undefined && arg1 && var39 !== undefined) {
                var2 = var39;
            } else if (var1 !== PositionMode.field_2321 || var2 === undefined || (var2 as typeof var2 & { method_2333: () => unknown }).method_2333() !== arg0) {
                if (var2 === undefined || var1 !== PositionMode.field_2321) {
                    var38(PositionMode.field_2321);
                    (vec3.set as ((arg0: typeof var7, arg1: typeof var22) => unknown[]) & typeof vec3.set)(var7, var22);
                    quat4.set(var99, var20);
                } else {
                    (var2 as typeof var2 & { method_2327: (arg0: Float64Array<ArrayBuffer>) => void }).method_2327(var22);
                    (var2 as typeof var2 & { method_2329: (arg0: Float32Array<ArrayBuffer>) => void }).method_2329(var20);
                }
                (
                    var2 as typeof var2 & {
                        method_2332: (arg0: {
                            entity: {
                                // 780 obf: bootstrap.node
                                node: { field_953: unknown };
                            };
                            field_2914: Float64Array<ArrayBuffer>;
                            field_2930: Float32Array<ArrayBuffer>;
                            field_2915: boolean;
                            field_2931: number;
                        }) => void;
                    }
                ).method_2332({
                    entity: arg0,
                    field_2914: var22,
                    field_2930: var20,
                    field_2915: false,
                    field_2931: 200
                });
            }

            vec3.set(arg0.node.field_953 as unknown[], var36.method_2317()!.field_2916);
            vec3.set(
                arg0.node.field_953 as unknown[],
                (var2.method_2307() as ReturnType<typeof var2.method_2307> & { field_2330: unknown[] }).field_2330
            );
            var39 = undefined;
            var40 = undefined;
            var18 = CameraState.field_2920;
        };
        const var104 = this.method_2399;

        // 780 obf: bootstrap.bkd._kjg
        this.method_2400 = (
            arg0: {
                // 780 obf: bootstrap.node
                node: { field_953: unknown };
            },
            arg1: number
        ): void => {
            if (var18 === CameraState.field_2925) {
                throw new Error('1018 ');
            }
            if (!method_7638()) {
                throw new Error('1019 ');
            }
            if (var41 === undefined) {
                var41 = new Float64Array(3);
            }
            if (var42 === undefined) {
                var42 = new Float64Array(3);
            }
            var2.method_842(var41);
            var36.method_2303(var42);
            var104(arg0, false);
            vec3.set(var42, var36.method_2317()!.field_2916);
            (vec3.set as ((arg0: typeof var41, arg1: unknown[]) => unknown[]) & typeof vec3.set)(
                var41,
                (var2.method_2307() as ReturnType<typeof var2.method_2307> & { field_2330: unknown[] }).field_2330
            );
            var79 = arg1;
            var80 = arg1;
            var77 = var76;
            var78 = var76;
            var47();
            var18 = CameraState.field_2923;
            var81 = true;
        };

        // 780 obf: bootstrap.bkd._kji
        this.method_2401 = (arg0: unknown) => {
            if (var18 !== CameraState.field_2925 || var35 !== LookatMode.field_2321 || var1 !== PositionMode.field_2321) {
                return;
            }
            if ((var36 as typeof var36 & { method_2320: unknown }).method_2320 !== undefined) {
                (var36 as typeof var36 & { method_2320: (arg0: unknown) => void }).method_2320(arg0);
            }
            if ((var2 as typeof var2 & { method_2320: unknown }).method_2320 !== undefined) {
                (var2 as typeof var2 & { method_2320: (arg0: unknown) => void }).method_2320(arg0);
            }
        };
        method_7640 = () => {
            if ((var18 !== CameraState.field_2920 && var18 !== CameraState.field_2923) || !method_7638()) {
                return;
            }
            if (var12 !== 0) {
                quat4.method_957(var29, var12 / var100, var20);
                (var2 as typeof var2 & { method_2335: (arg0: number[] | Float32Array<ArrayBufferLike>) => void }).method_2335(
                    quat4.normalize(var20)
                );
                if (var14) {
                    var14 = false;
                } else {
                    var12 = var12 / 2;
                    if (Math.abs(var12) < 1) {
                        var12 = 0;
                    }
                }
            } else if (var14) {
                var14 = false;
            }

            if (var11 !== 0) {
                (var2 as typeof var2 & { method_2329: (arg0: Float32Array<ArrayBuffer>) => void }).method_2329(var20);
                quat4.method_38(var20, var28, var22);
                quat4.method_957(var22, var11 / var100, var20);
                (var2 as typeof var2 & { method_2335: (arg0: number[] | Float32Array<ArrayBufferLike>) => void }).method_2335(
                    quat4.normalize(var20)
                );
                if (var13) {
                    var13 = false;
                } else {
                    var11 = var11 / 2;
                    if (Math.abs(var11) < 1) {
                        var11 = 0;
                    }
                }
            } else if (var13) {
                var13 = false;
            }
        };
        const var105 = {} as {
            // 780 obf: bootstrap.bkd._eyc
            entity: unknown;
            // 780 obf: bootstrap.bkd._kjc
            field_2914: Float64Array;
            // 780 obf: bootstrap.bkd._kje
            field_2930: Float32Array;
            // 780 obf: bootstrap.bkd._eyg
            field_2915: unknown;
            // 780 obf: bootstrap.bkd._eyh
            field_2931: unknown;
        };
        this.method_2332 = (
            arg0: unknown,
            arg1: number,
            arg2: number,
            arg3: number,
            arg4: number,
            arg5: number,
            arg6: unknown,
            arg7: unknown
        ): void => {
            var22[0] = arg1;
            var22[1] = arg2;
            var22[2] = arg3;
            quat4.method_957(var29, AngleConversion.method_1821(arg5), var20);
            quat4.method_38(var20, var28, var23);
            (vec3.method_25 as ((arg0: typeof var23) => number[]) & typeof vec3.method_25)(var23);
            quat4.method_957(var23, AngleConversion.method_1821(arg4), var21);
            quat4.method_24(var21, var20, var20);
            if (var1 !== PositionMode.field_2321) {
                var1 = PositionMode.field_2321;
                (var2 as typeof var2 | PositionEntity) = PositionEntity();
            }
            var105.entity = arg0;
            var105.field_2914 = var22;
            var105.field_2930 = var20;
            var105.field_2915 = arg6;
            var105.field_2931 = arg7;
            (
                var2 as typeof var2 & {
                    method_2332: (arg0: {
                        // 780 obf: bootstrap.bkd._eyc
                        entity: unknown;
                        // 780 obf: bootstrap.bkd._kjc
                        field_2914: Float64Array;
                        // 780 obf: bootstrap.bkd._kje
                        field_2930: Float32Array;
                        // 780 obf: bootstrap.bkd._eyg
                        field_2915: unknown;
                        // 780 obf: bootstrap.bkd._eyh
                        field_2931: unknown;
                    }) => void;
                }
            ).method_2332(var105);
        };
        const var106 = {} as {
            // 780 obf: bootstrap._eyc
            entity: unknown;
            // 780 obf: bootstrap._kjc
            field_2914: Float64Array;
            // 780 obf: bootstrap._eyg
            field_2915: unknown;
        };

        // 780 obf: bootstrap.bkd._hvo
        this.method_2316 = (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: unknown): void => {
            var22[0] = arg1;
            var22[1] = arg2;
            var22[2] = arg3;
            if (var35 !== LookatMode.field_2321) {
                var35 = LookatMode.field_2321;
                (var36 as typeof var36 | LookatEntity) = LookatEntity();
            }
            var106.entity = arg0;
            var106.field_2914 = var22;
            var106.field_2915 = arg4;
            (
                var36 as typeof var36 & {
                    method_2316: (arg0: {
                        // 780 obf: bootstrap._eyc
                        entity: unknown;
                        // 780 obf: bootstrap._kjc
                        field_2914: Float64Array;
                        // 780 obf: bootstrap._eyg
                        field_2915: unknown;
                    }) => void;
                }
            ).method_2316(var106);
        };

        // 780 obf: bootstrap.bkd.moveTo
        this.moveTo = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean, arg6: unknown): void => {
            if (var18 === CameraState.field_2925) {
                throw new Error('1020 ');
            }
            if (!method_7638()) {
                throw new Error('1021 ');
            }
            if (var18 === CameraState.field_2920) {
                if (var39 !== undefined) {
                }
                var39 = var2;
            }
            if (var1 !== PositionMode.field_2926) {
                var38(PositionMode.field_2926, arg5);
            }
            var23[0] = arg0;
            var23[1] = arg2;
            var23[2] = arg1;
            var2.setDestination(
                CoordFine({
                    field_953: var23,
                    level: 0
                })
            );
            if (arg5 && arg4 >= CameraHelpers.field_2868) {
                (vec3.set as ((arg0: typeof var23, arg1: unknown[]) => unknown[]) & typeof vec3.set)(
                    var23,
                    (var2.method_2307() as ReturnType<typeof var2.method_2307> & { field_2330: unknown[] }).field_2330
                );
            } else {
                vec3.set(
                    arg6 as unknown[],
                    (var2.method_2307() as ReturnType<typeof var2.method_2307> & { field_2330: unknown[] }).field_2330
                );
            }
            var73 = arg3;
            var75 = arg4;
            var18 = CameraState.field_2921;
        };

        // 780 obf: bootstrap.bkd._kjj
        this.method_52 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean, arg6: unknown): void => {
            if (var18 === CameraState.field_2925) {
                throw new Error('1022 ');
            }
            if (!method_7638()) {
                throw new Error('1023 ');
            }
            if (var18 === CameraState.field_2920) {
                if (var40 !== undefined) {
                }
                var40 = var36;
            }
            if (var35 !== LookatMode.field_2926) {
                var37(LookatMode.field_2926, arg5);
            }
            var23[0] = arg0;
            var23[1] = arg2;
            var23[2] = arg1;
            var36.method_2323(
                CoordFine({
                    field_953: var23,
                    level: 0
                })
            );
            if (arg4 >= CameraHelpers.field_2868) {
                vec3.set(var23, var36.method_2317()!.field_2916);
            } else {
                vec3.set(arg6 as unknown[], var36.method_2317()!.field_2916);
            }
            var72 = arg3;
            var74 = arg4;
            var18 = CameraState.field_2921;
        };

        // 780 obf: bootstrap.bkd._kjk
        this.method_2402 = (
            arg0: {
                // 780 obf: bootstrap.node
                node: { field_953: unknown };
            },
            arg1: number,
            arg2?: number
        ): void => {
            if (var18 === CameraState.field_2925) {
                throw new Error('1024 ');
            }
            if (!method_7638()) {
                throw new Error('1025 ');
            }
            if (var41 === undefined) {
                var41 = new Float64Array(3);
            }
            if (var42 === undefined) {
                var42 = new Float64Array(3);
            }
            var2.method_842(var41);
            var36.method_2303(var42);
            var104(arg0, true);
            const var1 = var2.method_2307();
            const var2_2 = var36.method_2317();
            (vec3.set as ((arg0: typeof var41, arg1: unknown[]) => unknown[]) & typeof vec3.set)(
                var41,
                (var1 as typeof var1 & { field_2330: unknown[] }).field_2330
            );
            vec3.set(var42, var2_2!.field_2916);
            var79 = arg1;
            var80 = arg1;
            if (arg2 !== undefined) {
                var77 = arg2;
                var78 = arg2;
            } else {
                var77 = var76;
                var78 = var76;
            }
            var47();
            var18 = CameraState.field_2924;
        };

        // 780 obf: bootstrap.bkd._kjl
        this.method_2403 = (arg0: unknown, arg1: unknown, arg2: number, arg3?: number): void => {
            if (var18 !== CameraState.field_2925) {
                throw new Error('1026 ');
            }
            if (var41 === undefined) {
                var41 = vec3.create();
            }
            if (var42 === undefined) {
                var42 = vec3.create();
            }
            (vec3.set as ((arg0: unknown[], arg1: typeof var41) => unknown[]) & typeof vec3.set)(arg0 as unknown[], var41);
            (vec3.set as ((arg0: unknown[], arg1: typeof var42) => unknown[]) & typeof vec3.set)(arg1 as unknown[], var42);
            var79 = arg2;
            var80 = arg2;
            var81 = true;
            if (arg3 !== undefined) {
                var77 = arg3;
                var78 = arg3;
            } else {
                var77 = var76;
                var78 = var76;
            }
            var47();
        };

        // 780 obf: bootstrap.bkd._kjm
        this.method_2404 = (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown): void => {
            if (!method_7638()) {
                throw new Error('1027 ');
            }
            var19(CameraState.field_2922);
            var38(PositionMode.field_2929, true);
            var37(LookatMode.field_2929, true);
            (var2 as typeof var2 & { method_2310: (arg0: unknown, arg1: number) => void }).method_2310(arg0, 0);
            (var2 as typeof var2 & { method_2311: (arg0: unknown, arg1: unknown) => void }).method_2311(arg1, arg2);
            (var36 as typeof var36 & { method_2310: (arg0: unknown, arg1: number) => void }).method_2310(arg3, 0);
            (var36 as typeof var36 & { method_2311: (arg0: unknown, arg1: unknown) => void }).method_2311(arg4, arg5);
        };
        if (arg0 !== undefined && arg0.field_2934 !== undefined) {
            var18 = CameraState.field_2920;
        }
    }
}
