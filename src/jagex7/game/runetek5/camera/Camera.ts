import type { Packet } from '../../../bytepacking/Packet';
import { MapConstants } from '../../../constants/MapConstants';
import { mat4 } from '../../../glMatrix/mat4';
import { quat4 } from '../../../glMatrix/quat4';
import { vec3 } from '../../../glMatrix/vec3';
import { CameraBase } from '../../../graphics/view/CameraBase';
import { AngleConversion } from '../../../math/conversion/AngleConversion';
import { class_14 } from '../../../unidentified/class_14';
import { class_58 } from '../../../unidentified/class_58';
import { class_6 } from '../../../unidentified/class_6';
import { class_34 } from '../../../unidentified/class_34';
import { class_108 } from '../../../unidentified/class_108';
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
import { LookatOrientation } from './lookat/LookatOrientation';
import { LookatPoint } from './lookat/LookatPoint';
import { LookatSplineMatchPosition } from './lookat/LookatSplineMatchPosition';
import { PositionEntity } from './position/PositionEntity';
import { PositionPoint } from './position/PositionPoint';

// 855 obf: bootstrap.bob

// 855 obf: bootstrap.bob.a
// 855 obf: bootstrap.bob
export class Camera extends CameraBase {
    readonly method_2302: () => number;

    readonly method_2303: (arg0: number) => void;

    readonly method_2203: () => boolean;

    readonly method_2204: () => void;

    readonly method_2205: () => void;

    readonly method_2304: () => boolean;

    readonly method_2305: (arg0: boolean) => void;

    readonly method_2306: () => number;

    readonly method_486: (arg0: number) => void;

    readonly method_2307: () => unknown;

    readonly method_2308: () => unknown;

    readonly method_2309: () => number;

    readonly method_2310: (arg0: number, arg1?: boolean) => void;

    readonly method_2311: () => number;

    readonly method_2312: (arg0: number, arg1?: boolean) => void;

    readonly method_2313: () => boolean;

    readonly method_2314: (arg0: {
        method_355: () => number;
        method_356: (arg0: number) => void;
        apply: (arg0: unknown) => void;
        method_2009: (arg0: Packet) => void;
    }) => void;

    readonly method_2315: (arg0: number) => void;

    readonly method_557;

    readonly method_2316: () => void;

    readonly method_2317: () => number;

    readonly method_2318: (arg0: boolean, arg1: boolean) => void;

    readonly method_2319: () => number;

    readonly method_2320: (arg0: number) => void;

    readonly method_2321: (arg0: number, arg1: number) => void;

    readonly method_2322: (arg0: number, arg1: number, arg2: number) => void;

    readonly method_2323: () => void;

    readonly method_2324: (arg0: number, arg1: number) => void;

    readonly method_2325: () => number;

    readonly method_2326: () => number;

    readonly method_2327: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

    readonly method_2328: () => { width: number; height: number };

    readonly method_2329: (arg0: number, arg1: number) => void;

    override readonly getFieldOfView;

    override readonly getAspectRatio;

    readonly getNear: () => number;

    readonly method_1632: (arg0: number) => void;

    readonly getDistanceForLOD: () => number;

    readonly method_2330: () => void;

    readonly method_2331: () => void;

    readonly method_356: (arg0: number, arg1: unknown, arg2: unknown, arg3: number, arg4: number) => void;

    readonly ready: () => boolean;

    override readonly method_1512;

    override readonly method_1513;

    readonly method_2332: (arg0: unknown) => void;

    readonly method_2333: (arg0: unknown) => void;

    readonly method_2334: (arg0: unknown) => void;

    readonly method_2335: (arg0: Float32Array | Float64Array) => void;

    readonly method_2336: (arg0: unknown) => void;

    readonly method_2337: (arg0: unknown) => void;

    override readonly getViewMatrix;

    readonly method_2338;

    readonly method_2208;

    readonly method_2215: (arg0?: CoordFine) => CoordFine;

    readonly method_2018: (arg0?: CoordFine) => CoordFine;

    readonly method_2218: (arg0?: number[]) => number;

    readonly method_2339: (arg0: number) => void;

    readonly method_2340: (arg0: number) => void;

    readonly method_2341: (arg0: unknown) => void;

    readonly method_2342: (arg0: unknown) => void;

    readonly method_2343: (arg0: unknown) => void;

    readonly method_2344: (arg0: unknown) => void;

    readonly method_2345: (arg0: unknown, arg1: number) => void;

    readonly method_2346: (arg0: unknown, arg1: number) => void;

    readonly method_2347: (arg0: unknown, arg1: number) => void;

    readonly method_2348: (arg0: unknown) => void;

    readonly method_2349: (arg0: unknown) => void;

    readonly method_2009: (arg0: Packet, arg1: number, arg2: unknown) => void;

    readonly method_2350: () => number;

    readonly method_2351: (arg0: number) => void;

    readonly method_2352: () => number;

    readonly method_2353: (arg0: number) => void;

    readonly method_2354: (arg0: number, arg1: number) => void;

    readonly method_2355: () => number;

    readonly method_2356: () => number;

    readonly method_2357: () => void;

    readonly method_2358: () => void;

    readonly method_2359: () => void;

    readonly method_2360: () => void;

    readonly method_2361: () => boolean;

    readonly method_2362: (arg0: boolean) => void;

    readonly rotate;

    readonly method_2209: (arg0: unknown, arg1: unknown, arg2?: unknown) => void;

    readonly method_2363: (
        arg0: {
            // 855 obf: bootstrap.node
            node: { field_1638: unknown };
        },
        arg1?: boolean
    ) => void;

    readonly method_2364: (
        arg0: {
            // 855 obf: bootstrap.node
            node: { field_1638: unknown };
        },
        arg1: number
    ) => void;

    readonly method_2365: (arg0: unknown) => void;

    readonly method_2211: (
        arg0: unknown,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: unknown,
        arg7: unknown
    ) => void;

    readonly method_2014: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: unknown) => void;

    readonly moveTo: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean, arg6: unknown) => void;

    readonly method_349: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean, arg6: unknown) => void;

    readonly method_2366: (
        arg0: {
            // 855 obf: bootstrap.node
            node: { field_1638: unknown };
        },
        arg1: number,
        arg2?: number
    ) => void;

    readonly method_2367: (arg0: unknown, arg1: unknown, arg2: number, arg3?: number) => void;

    readonly method_2368: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown) => void;

    // 855 obf: bootstrap.bob.<init>
    constructor(arg0?: {
        // 855 obf: bootstrap._lrz
        field_2482: boolean;
    }) {
        let var1: LookatPoint;
        let var2: number;
        let var3: PositionPoint;
        let var4: boolean;
        let method_7840: () => boolean;
        let var6: number;
        let var7: number[];
        let var8: number[];
        let var9: number;
        let var10: number;
        let var11: Float32Array<ArrayBufferLike>;
        let var12: number;
        let var13: number;
        let var14: boolean;
        let var15: boolean;
        let method_7841: (arg0: boolean, arg1: boolean) => void;
        let method_7842: () => void;

        super();
        let var19: number = CameraState.field_2481;

        // 855 obf: bootstrap.bob._kqy
        this.method_2302 = (): number => {
            return var19;
        };

        // 855 obf: bootstrap.bob._kra
        this.method_2303 = (arg0: number): void => {
            if (var19 === CameraState.field_2481) {
                if (arg0 !== CameraState.field_2481) {
                    throw new Error('1149 ' + arg0);
                }
            } else {
                if (arg0 === CameraState.field_2481) {
                    throw new Error('1150 ');
                }
                var19 = arg0;
            }
        };
        const var20 = this.method_2303;
        const var21 = quat4.create();
        const var22 = quat4.create();
        const var23 = new Float64Array(3);
        const var24 = new Float64Array(3);
        const var25 = new Float64Array(3);
        const var26 = new Float64Array(3);
        const var27 = new Float64Array(3);
        const var28 = CoordFine();
        const var29 = mat4.method_316();
        const var30 = new Float32Array([1, 1, -1]);
        const var31 = [1, 0, 0];
        const var32 = [0, 1, 0];
        const var33 = [0, 0, 1];
        const var34 = [0, 0, 0, 1];
        const var35 = [CameraMovement.field_2326, 0, 0];

        // 855 obf: bootstrap.bob._ezi
        this.method_2203 = (): boolean => {
            return var2 === PositionMode.field_2308 && (var3 as typeof var3 & { method_2203: () => boolean }).method_2203();
        };

        // 855 obf: bootstrap.bob._ezk
        this.method_2204 = () => {
            if (var2 !== PositionMode.field_2308) {
                return;
            }
            (var3 as typeof var3 & { method_2204: () => void }).method_2204();
            CameraHelpers.method_2200(256, 0, 0, var21);
            (var3 as typeof var3 & { method_2209: (arg0: Float32Array<ArrayBuffer>) => void }).method_2209(var21);
        };

        // 855 obf: bootstrap.bob._ezm
        this.method_2205 = () => {
            if (var2 !== PositionMode.field_2308) {
                return;
            }
            (var3 as typeof var3 & { method_2205: () => void }).method_2205();
        };
        let var36 = true;

        // 855 obf: bootstrap.bob._krc
        this.method_2304 = (): boolean => {
            return var36;
        };

        // 855 obf: bootstrap.bob._krd
        this.method_2305 = (arg0: boolean): void => {
            var36 = arg0;
        };
        let var37: number = class_34.field_2473;

        // 855 obf: bootstrap.bob._kre
        this.method_2306 = (): number => {
            return var37;
        };

        // 855 obf: bootstrap.bob._krg
        this.method_486 = (arg0: number): void => {
            if (arg0 !== class_34.field_2473) {
                throw new Error('1151 ');
            }
            var37 = arg0;
        };

        // 855 obf: bootstrap.bob._kri
        this.method_2307 = () => {
            return var1;
        };

        // 855 obf: bootstrap.bob._krk
        this.method_2308 = () => {
            return var3;
        };
        let var38: number;

        // 855 obf: bootstrap.bob._krm
        this.method_2309 = (): number => {
            return var38;
        };

        // 855 obf: bootstrap.bob._krn
        this.method_2310 = (arg0: number, arg1?: boolean): void => {
            if (!arg1 && !var36) {
                throw new Error('1152 ');
            }
            const selector = arg0;
            if (selector === LookatMode.field_2307) {
                var1 = new LookatPoint();
            } else if (selector === LookatMode.field_2308) {
                (var1 as typeof var1 | LookatEntity) = LookatEntity();
            } else if (selector === LookatMode.field_2309) {
                (var1 as typeof var1 | class_6) = new class_6({ field_2407: SplineMovement.field_2328 });
            } else if (selector === LookatMode.field_2310) {
                (var1 as typeof var1 | LookatOrientation) = new LookatOrientation();
            } else if (selector === LookatMode.field_2311) {
                (var1 as typeof var1 | class_6) = new class_6({ field_2407: SplineMovement.field_2327 });
            } else if (selector === LookatMode.field_2312) {
                (var1 as typeof var1 | LookatSplineMatchPosition) = new LookatSplineMatchPosition();
            } else if (selector === LookatMode.field_2313) {
                (var1 as typeof var1 | class_6) = new class_6({ field_2407: SplineMovement.field_2329 });
            } else {
                throw new Error('1153 ' + arg0);
            }
            var38 = arg0;
        };
        const var39 = this.method_2310;

        // 855 obf: bootstrap.bob._kro
        this.method_2311 = (): number => {
            return var2;
        };

        // 855 obf: bootstrap.bob._krp
        this.method_2312 = (arg0: number, arg1?: boolean): void => {
            if (!arg1 && !var36) {
                throw new Error('1154 ');
            }
            const selector2 = arg0;
            if (selector2 === PositionMode.field_2307) {
                var3 = new PositionPoint();
            } else if (selector2 === PositionMode.field_2308) {
                (var3 as typeof var3 | PositionEntity) = PositionEntity();
            } else if (selector2 === PositionMode.field_2309) {
                (var3 as typeof var3 | class_58) = new class_58({ field_2407: SplineMovement.field_2328 });
            } else if (selector2 === PositionMode.field_2311) {
                (var3 as typeof var3 | class_58) = new class_58({ field_2407: SplineMovement.field_2327 });
            } else if (selector2 === PositionMode.field_2313) {
                (var3 as typeof var3 | class_58) = new class_58({ field_2407: SplineMovement.field_2329 });
            } else {
                throw new Error('1155 ' + arg0);
            }
            var2 = arg0;
        };
        const var40 = this.method_2312;
        let var41: typeof var3 | undefined = undefined;
        let var42: typeof var1 | undefined = undefined;
        let var43: Float64Array | Float32Array | undefined = undefined;
        let var44: Float64Array | Float32Array | undefined = undefined;
        let var45 = false;
        this.method_2313 = (): boolean => {
            const var1 = var45;
            var45 = false;
            return var1;
        };
        const var46: {
            method_356: (arg0: number) => void;
            apply: (arg0: unknown) => void;
            method_355: () => number;
            method_2009: (arg0: Packet) => void;
        }[] = [];
        this.method_2314 = (arg0): void => {
            var46[arg0.method_355()] = arg0;
        };
        const var47 = this.method_2314;
        this.method_2315 = (arg0: number): void => {
            delete var46[arg0];
        };
        const var48 = this.method_2315;

        // 855 obf: bootstrap.bob._krv
        this.method_557 = (arg0: number) => {
            return var46[arg0];
        };

        // 855 obf: bootstrap.bob._krx
        this.method_2316 = (): void => {
            var46.length = 0;
        };
        const var49 = this.method_2316;
        let var50 = 0;
        this.method_2317 = (): number => {
            var50++;
            if (var50 === 126) {
                var50 = 0;
            }
            return var50;
        };
        let var51 = true;
        let var52 = true;
        this.method_2318 = (arg0: boolean, arg1: boolean): void => {
            var51 = arg0;
            var52 = arg1;
        };
        let var53 = CameraMovement.field_2324;

        // 855 obf: bootstrap.bob._ksc
        this.method_2319 = (): number => {
            return var53;
        };

        // 855 obf: bootstrap.bob._kse
        this.method_2320 = (arg0: number): void => {
            var53 = arg0;
        };
        let var54 = 0.05;
        const method_7838 = () => {
            if (var19 === CameraState.field_2481) {
                return var54;
            } else {
                return 1;
            }
        };
        let var56 = 0.05;
        const method_7839 = () => {
            if (var19 === CameraState.field_2481) {
                return var56;
            } else {
                return 1;
            }
        };
        let var58 = 0;
        let var59 = 1;
        this.method_2321 = (arg0: number, arg1: number): void => {
            var58 = arg0;
            var59 = arg1;
        };
        const var60 = 10 * MapConstants.field_1418;
        let var61 = var60;
        const var62 = 10;
        let var63 = var62;
        const var64 = 1;
        let var65 = var64;

        // 855 obf: bootstrap.bob._ksi
        this.method_2322 = (arg0: number, arg1: number, arg2: number): void => {
            var61 = arg0;
            var63 = arg1;
            var65 = arg2;
        };

        // 855 obf: bootstrap.bob._ksk
        this.method_2323 = (): void => {
            var61 = var60;
            var63 = var62;
            var65 = var64;
        };
        const var66 = vec3.create();
        const var67 = vec3.create();
        const var68 = vec3.create();
        vec3.set(var35, var68);
        const var69 = vec3.create();
        vec3.set(var35, var69);
        const var70 = vec3.create();
        const var71 = vec3.create();
        let var72: number;
        let var73: number;
        let var74 = 0;
        let var75 = 0;
        let var76 = 0;
        let var77 = 0;
        const var78 = 100;
        let var79 = var78;
        let var80 = var78;
        let var81 = 0;
        let var82 = 0;
        let var83 = false;
        let var84 = CameraHelpers.field_2427;
        let var85 = CameraHelpers.field_2427;

        // 855 obf: bootstrap.bob._ksl
        this.method_2324 = (arg0: number, arg1: number): void => {
            var84 = arg0;
            var85 = arg1;
        };

        // 855 obf: bootstrap.bob._ksm
        this.method_2325 = (): number => {
            return var84;
        };

        // 855 obf: bootstrap.bob._kso
        this.method_2326 = (): number => {
            return var85;
        };
        let var86 = CameraHelpers.field_2427;
        let var87 = CameraHelpers.field_2428;
        let var88: number | undefined;
        let var89: number | undefined;
        let var90: number | undefined;
        let var91: number | undefined;
        this.method_2327 = (arg0: number, arg1: number, arg2: number, arg3: number): void => {
            if (arg0 === 0) {
                var88 = undefined;
                var89 = undefined;
                var90 = undefined;
                var91 = undefined;
            } else {
                var88 = arg0;
                var89 = arg1;
                var90 = arg2;
                var91 = arg3;
            }
        };
        const var92 = {
            width: 0,
            height: 0
        };
        this.method_2328 = () => var92;
        let var93 = (2 * CameraHelpers.field_2427 * Math.PI) / 180;
        let var94 = (2 * CameraHelpers.field_2428 * Math.PI) / 180;

        // 855 obf: bootstrap.bob._kst
        this.method_2329 = (arg0: number, arg1: number): void => {
            var93 = arg0;
            var94 = arg1;
        };

        // 855 obf: bootstrap.bob._ksv
        this.getFieldOfView = () => {
            if (var19 === CameraState.field_2481) {
                return (var93 * 180) / Math.PI;
            } else {
                return var86;
            }
        };

        // 855 obf: bootstrap.bob._ksw
        this.getAspectRatio = () => {
            if (var19 === CameraState.field_2481) {
                return Math.tan(var94 / 4) / Math.tan(var93 / 4);
            } else {
                return var87 / var86;
            }
        };
        let var95 = CameraHelpers.field_2431;

        // 855 obf: bootstrap.bob._ksx
        this.getNear = (): number => {
            return var95;
        };

        // 855 obf: bootstrap.bob._ksz
        this.method_1632 = (arg0: number): void => {
            var95 = arg0;
            if (var95 < 1) {
                var95 = CameraHelpers.field_2431;
            }
            var4 = true;
        };
        let var96: number;
        var4 = true;

        // 855 obf: bootstrap.bob._ktb
        this.getDistanceForLOD = (): number => {
            if (var4) {
                var96 = LODConstants.getDistanceForLOD();
                var96 = Math.min(var96, var95 * CameraHelpers.field_2432 + MapConstants.field_1418 / 2);
                var4 = false;
            }
            return var96;
        };

        // 855 obf: bootstrap.bob._ktd
        this.method_2330 = (): void => {
            var4 = true;
        };
        let var97 = -1;

        // 855 obf: bootstrap.bob._ktf
        this.method_2331 = (): void => {
            var97 = -1;
        };

        // 855 obf: bootstrap.bob._jz
        this.method_356 = (arg0: number, arg1: unknown, arg2: unknown, arg3: number, arg4: number): void => {
            let var1_2: number;
            if (var97 === -1) {
                var1_2 = 1;
            } else {
                var1_2 = arg0 - var97;
            }
            var97 = arg0;
            let var2 = arg3 - CameraHelpers.field_2425;
            if (var2 < 0) {
                var2 = 0;
            }
            if (var2 > 100) {
                var2 = 100;
            }
            var86 = var84 + ((var85 - var84) * var2) / 100;
            var87 = (var86 * arg4) / arg3;
            var92.width = arg4;
            var92.height = arg3;
            if (var88 !== undefined) {
                if (var87 < (var90 as number)) {
                    var87 = var90 as number;
                    var86 = (var87 * arg3) / arg4;
                    if (var86 > (var89 as number)) {
                        var86 = var89 as number;
                        var92.height = (var86 * arg4) / var87;
                    }
                }
                if (var87 > (var91 as number)) {
                    var87 = var91 as number;
                    var86 = (var87 * arg3) / arg4;
                    if (var86 < var88) {
                        var86 = var88;
                        var92.width = (var87 * arg3) / var86;
                    }
                }
            }
            if (!method_7840()) {
                quat4.set(var34, var21);
            } else {
                var1.method_2016(var26);
                var3.method_229(var27);
                (vec3.method_328 as ((arg0: typeof var26, arg1: typeof var27, arg2: typeof var23) => number[]) & typeof vec3.method_328)(
                    var26,
                    var27,
                    var23
                );
                for (let var3_2 = 0; var3_2 < 3; var3_2++) {
                    var21[var3_2] = var23[var3_2];
                }
                var21[3] =
                    Math.sqrt(
                        (vec3.length as ((arg0: typeof var26) => number) & typeof vec3.length)(var26) *
                            (vec3.length as ((arg0: typeof var27) => number) & typeof vec3.length)(var27)
                    ) + (vec3.method_330 as ((arg0: typeof var26, arg1: typeof var27) => number) & typeof vec3.method_330)(var26, var27);
                quat4.normalize(var21);
                if (quat4.method_787(var21) === 0) {
                    var21[3] = 1;
                }
            }
            if (var1 !== undefined) {
                if (var19 === CameraState.field_2478 || (var1 as typeof var1 & { method_2179: unknown }).method_2179 !== undefined) {
                    (
                        var1 as typeof var1 & {
                            method_356: (arg0: number, arg1: Float32Array<ArrayBufferLike>, arg2: Float32Array<ArrayBufferLike>) => void;
                        }
                    ).method_356(var1_2, var66, var68);
                } else {
                    const var4 = var1.method_2015();
                    if (var4 !== undefined) {
                        if (var19 === CameraState.field_2477) {
                            if (var3 !== undefined) {
                                const var5_2: {
                                    // 855 obf: bootstrap._cbk
                                    field_2437: number[];
                                    // 855 obf: bootstrap._faf
                                    field_2438: number[];
                                    // 855 obf: bootstrap._dut
                                    field_2321: number[];
                                } = (
                                    var3.method_2213 as ((
                                        arg0: number
                                    ) => { field_2437: Float32Array; field_2438: Float32Array; field_2321: Float32Array } | undefined) &
                                        typeof var3.method_2213
                                )(method_7839()) as ReturnType<typeof var3.method_2213> & {
                                    // 855 obf: bootstrap._cbk
                                    field_2437: number[];
                                    // 855 obf: bootstrap._faf
                                    field_2438: number[];
                                    // 855 obf: bootstrap._dut
                                    field_2321: number[];
                                };
                                if (var5_2 !== undefined) {
                                    LegacyCameraMovement.method_2007(
                                        var1_2,
                                        var5_2.field_2437,
                                        var4.field_2319 as typeof var4.field_2319 & number[],
                                        (var4 as typeof var4 & { field_2320: number[] }).field_2320,
                                        var74,
                                        var76
                                    );
                                }
                                (
                                    vec3.method_325 as ((arg0: number[], arg1: number[], arg2: typeof var23) => number[]) &
                                        typeof vec3.method_325
                                )(var4.field_2319 as typeof var4.field_2319 & number[], var5_2.field_2437, var23);
                                let var6_2 = -var23[1];
                                const var7 = Math.sqrt(var23[0] * var23[0] + var23[2] * var23[2]);
                                const var8_2 = Math.atan(var6_2 / var7);
                                if (var8_2 < CameraHelpers.field_2423) {
                                    var6_2 = Math.tan(CameraHelpers.field_2423) * var7;
                                    var4.field_2319[1] = var5_2.field_2437[1] - var6_2;
                                } else if (var8_2 > CameraHelpers.field_2424) {
                                    if (var7 === 0) {
                                        var4.field_2319[2] =
                                            var5_2.field_2437[2] + var6_2 * Math.tan(Math.PI / 2 - CameraHelpers.field_2424);
                                    } else {
                                        var6_2 = Math.tan(CameraHelpers.field_2424) * var7;
                                        var4.field_2319[1] = var5_2.field_2437[1] - var6_2;
                                    }
                                }
                            }
                        } else if (var19 === CameraState.field_2480 || var83) {
                            var1.method_2016(var23);
                            var1.method_2017(var24);
                            const var9_2 = DeceleratingMovement.method_2301(arg0 - var81, var79, var44, var23, var24);
                            (var1 as typeof var1 & { method_2011: (arg0: Float64Array<ArrayBuffer>) => void }).method_2011(var24);
                            (
                                vec3.method_325 as ((
                                    arg0: typeof var23,
                                    arg1: typeof var24,
                                    arg2: Float32Array<ArrayBufferLike>
                                ) => number[]) &
                                    typeof vec3.method_325
                            )(var23, var24, var4.field_2319);
                            if (var9_2) {
                                var43 = undefined;
                                var44 = undefined;
                                var83 = false;
                                if (var19 === CameraState.field_2480) {
                                    var19 = CameraState.field_2476;
                                }
                            }
                        } else {
                            if (var53 === CameraMovement.field_2323) {
                                (
                                    CameraMovement.method_2028 as ((
                                        arg0: number,
                                        arg1: Float32Array<ArrayBufferLike>,
                                        arg2: Float32Array<ArrayBufferLike>,
                                        arg3: Float32Array<ArrayBufferLike> & number[],
                                        arg4: typeof var68,
                                        arg5: typeof var66,
                                        arg6: number,
                                        arg7: number,
                                        arg8: number,
                                        arg9: number
                                    ) => ReturnType<typeof CameraMovement.method_2028>) &
                                        typeof CameraMovement.method_2028
                                )(
                                    var1_2,
                                    var4.field_2319,
                                    var4.field_2320,
                                    (var4 as typeof var4 & { field_2321: number[] }).field_2321,
                                    var68,
                                    var66,
                                    var58,
                                    var59,
                                    var61,
                                    var63
                                );
                            }
                            if (var53 === CameraMovement.field_2324) {
                                (
                                    CameraMovement.method_2029 as ((
                                        arg0: number,
                                        arg1: Float32Array<ArrayBufferLike>,
                                        arg2: typeof var21,
                                        arg3: Float32Array<ArrayBufferLike>,
                                        arg4: Float32Array<ArrayBufferLike>,
                                        arg5: typeof var68,
                                        arg6: typeof var66,
                                        arg7: number,
                                        arg8: number,
                                        arg9: number,
                                        arg10: number
                                    ) => ReturnType<typeof CameraMovement.method_2029>) &
                                        typeof CameraMovement.method_2029
                                )(
                                    var1_2,
                                    var4.field_2319,
                                    var21,
                                    var4.field_2320,
                                    var4.field_2321,
                                    var68,
                                    var66,
                                    var58,
                                    var59,
                                    var61,
                                    var63
                                );
                            }
                            if (var53 === CameraMovement.field_2325) {
                                (
                                    CameraMovement.method_2030 as ((
                                        arg0: number,
                                        arg1: Float32Array<ArrayBufferLike>,
                                        arg2: typeof var21,
                                        arg3: Float32Array<ArrayBufferLike>,
                                        arg4: Float32Array<ArrayBufferLike>,
                                        arg5: typeof var70,
                                        arg6: number,
                                        arg7: number,
                                        arg8: number
                                    ) => ReturnType<typeof CameraMovement.method_2030>) &
                                        typeof CameraMovement.method_2030
                                )(var1_2, var4.field_2319, var21, var4.field_2320, var4.field_2321, var70, var72, var61, var65);
                            }
                        }
                    }
                }
            }
            if (var3 !== undefined) {
                if (var3.method_2217 !== undefined) {
                    (
                        var3.method_2217 as ((
                            arg0: typeof arg1,
                            arg1_2: typeof arg2,
                            arg2_2: boolean,
                            arg3: boolean
                        ) => ReturnType<typeof var3.method_2217>) &
                            typeof var3.method_2217
                    )(arg1, arg2, var52, var51);
                }
                if (var19 === CameraState.field_2478 || (var3 as typeof var3 & { method_2179: unknown }).method_2179 !== undefined) {
                    (
                        var3 as typeof var3 & {
                            method_356: (arg0: number, arg1: Float32Array<ArrayBufferLike>, arg2: Float32Array<ArrayBufferLike>) => void;
                        }
                    ).method_356(var1_2, var67, var69);
                    if ((var3 as typeof var3 & { method_2181: () => unknown }).method_2181()) {
                        var45 = true;
                    }
                } else {
                    method_7842();
                    const var10_2: {
                        // 855 obf: bootstrap._cbk
                        field_2437: number[];
                        // 855 obf: bootstrap._faf
                        field_2438: number[];
                        // 855 obf: bootstrap._dut
                        field_2321: number[];
                    } = (
                        var3.method_2213 as ((
                            arg0: number
                        ) => { field_2437: Float32Array; field_2438: Float32Array; field_2321: Float32Array } | undefined) &
                            typeof var3.method_2213
                    )(method_7839()) as ReturnType<typeof var3.method_2213> & {
                        // 855 obf: bootstrap._cbk
                        field_2437: number[];
                        // 855 obf: bootstrap._faf
                        field_2438: number[];
                        // 855 obf: bootstrap._dut
                        field_2321: number[];
                    };
                    if (var10_2 !== undefined) {
                        if (var19 === CameraState.field_2477) {
                            LegacyCameraMovement.method_2006(var1_2, var10_2.field_2437, var10_2.field_2438, var75, var77);
                        } else if (var19 === CameraState.field_2480 || var83) {
                            var3.method_229(var23);
                            (var3.method_2214 as ((arg0: typeof var24) => void) & typeof var3.method_2214)(var24);
                            const var11_2 = DeceleratingMovement.method_2301(arg0 - var82, var80, var43, var23, var24);
                            (var3 as typeof var3 & { method_2206: (arg0: Float64Array<ArrayBuffer>) => void }).method_2206(var24);
                            (var3 as typeof var3 & { method_2208: (arg0: Float32Array<ArrayBuffer>) => void }).method_2208(var21);
                            quat4.method_322(var21, var24);
                            (
                                vec3.method_325 as ((arg0: typeof var23, arg1: typeof var24, arg2: number[]) => number[]) &
                                    typeof vec3.method_325
                            )(var23, var24, var10_2.field_2437);
                            if (var11_2) {
                                var43 = undefined;
                                var44 = undefined;
                                var83 = false;
                                if (var19 === CameraState.field_2480) {
                                    var19 = CameraState.field_2476;
                                }
                            }
                        } else {
                            if (var53 === CameraMovement.field_2323) {
                                (
                                    CameraMovement.method_2028 as ((
                                        arg0: number,
                                        arg1: number[],
                                        arg2: unknown,
                                        arg3: number[],
                                        arg4: typeof var69,
                                        arg5: typeof var67,
                                        arg6: number,
                                        arg7: number,
                                        arg8: number,
                                        arg9: number
                                    ) => ReturnType<typeof CameraMovement.method_2028>) &
                                        typeof CameraMovement.method_2028
                                )(
                                    var1_2,
                                    var10_2.field_2437,
                                    var10_2.field_2438,
                                    var10_2.field_2321,
                                    var69,
                                    var67,
                                    var58,
                                    var59,
                                    var61,
                                    var63
                                );
                            }
                            if (var53 === CameraMovement.field_2324) {
                                (
                                    CameraMovement.method_2029 as ((
                                        arg0: number,
                                        arg1: number[],
                                        arg2: typeof var21,
                                        arg3: unknown,
                                        arg4: unknown,
                                        arg5: typeof var69,
                                        arg6: typeof var67,
                                        arg7: number,
                                        arg8: number,
                                        arg9: number,
                                        arg10: number
                                    ) => ReturnType<typeof CameraMovement.method_2029>) &
                                        typeof CameraMovement.method_2029
                                )(
                                    var1_2,
                                    var10_2.field_2437,
                                    var21,
                                    var10_2.field_2438,
                                    var10_2.field_2321,
                                    var69,
                                    var67,
                                    var58,
                                    var59,
                                    var61,
                                    var63
                                );
                            }
                            if (var53 === CameraMovement.field_2325) {
                                (
                                    CameraMovement.method_2030 as ((
                                        arg0: number,
                                        arg1: number[],
                                        arg2: typeof var21,
                                        arg3: unknown,
                                        arg4: unknown,
                                        arg5: typeof var71,
                                        arg6: number,
                                        arg7: number,
                                        arg8: number
                                    ) => ReturnType<typeof CameraMovement.method_2030>) &
                                        typeof CameraMovement.method_2030
                                )(var1_2, var10_2.field_2437, var21, var10_2.field_2438, var10_2.field_2321, var71, var73, var61, var65);
                            }
                        }
                    }
                    if (var19 === CameraState.field_2476 || var19 === CameraState.field_2479 || var19 === CameraState.field_2480) {
                        var2 = arg3 - CameraHelpers.field_2425;
                        if (var2 < 0) {
                            var2 = 0;
                        }
                        if (var2 > 100) {
                            var2 = 100;
                        }
                        const var12 = var9 + ((var10 - var9) * var2) / 100;
                        const var13 = (var6 * var12) / 256;
                        vec3.set(var8, var11);
                        var11[2] = var13;
                        (var3 as typeof var3 & { method_2207: (arg0: Float32Array<ArrayBufferLike>) => void }).method_2207(var11);
                    }
                }
            }
            for (let var14 = 0; var14 < var46.length; var14++) {
                if (var46[var14] !== undefined) {
                    var46[var14].method_356(var1_2);
                }
            }
        };

        // 855 obf: bootstrap.bob._jw
        this.ready = (): boolean => {
            return method_7840();
        };
        const var98 = this.ready;
        method_7840 = (): boolean => var1 !== undefined && var1.ready() && var3 !== undefined && var3.ready();

        this.method_1512 = (arg0: Float64Array): void => {
            if (!var1.ready() || !var3.ready()) {
                throw new Error('1156 ');
            }
            var1.method_2016(var23);
            var3.method_229(var24);
            vec3.normalize(
                (vec3.method_325 as ((arg0_2: typeof var23, arg1: typeof var24, arg2: typeof arg0) => number[]) & typeof vec3.method_325)(
                    var23,
                    var24,
                    arg0
                )
            );
        };
        const var99 = this.method_1512;

        // 855 obf: bootstrap.bob._ktt
        this.method_1513 = (arg0: unknown): void => {
            if (!var3.ready()) {
                throw new Error('1157 ');
            }
            var3.method_229(arg0);
        };

        // 855 obf: bootstrap.bob._ktu
        this.method_2332 = (arg0: unknown): void => {
            if (!var3.ready()) {
                throw new Error('1158 ');
            }
            var3.method_2182(arg0);
        };

        // 855 obf: bootstrap.bob._ktw
        this.method_2333 = (arg0: unknown): void => {
            if (!var3.ready()) {
                throw new Error('1159 ');
            }
            (var3 as typeof var3 & { method_2210: (arg0: unknown) => void }).method_2210(arg0);
        };

        // 855 obf: bootstrap.bob._ktx
        this.method_2334 = (arg0: unknown): void => {
            if (!var3.ready()) {
                throw new Error('1160 ');
            }
            (var3 as typeof var3 & { method_2206: (arg0: unknown) => void }).method_2206(arg0);
        };

        // 855 obf: bootstrap.bob._kty
        this.method_2335 = (arg0: Float32Array | Float64Array): void => {
            if (!var1.ready()) {
                throw new Error('1161 ');
            }
            var1.method_2016(arg0);
        };

        // 855 obf: bootstrap.bob._kua
        this.method_2336 = (arg0: unknown): void => {
            if (!var1.ready()) {
                throw new Error('1162 ');
            }
            var1.method_2012(arg0);
        };

        // 855 obf: bootstrap.bob._kub
        this.method_2337 = (arg0: unknown): void => {
            if (!var1.ready()) {
                throw new Error('1163 ');
            }
            (var1 as typeof var1 & { method_2011: (arg0: unknown) => void }).method_2011(arg0);
        };

        // 855 obf: bootstrap.bob._kuc
        this.getViewMatrix = (arg0: number[] | Float32Array<ArrayBufferLike>): void => {
            if (!var1.ready() || !var3.ready()) {
                throw new Error('1164 ');
            }
            if (var38 === LookatMode.field_2310) {
                this.method_2338(arg0);
            } else {
                const var1_2 = var1.method_2019();
                var99(var23);
                quat4.method_781(var23, var1_2, var21);
                quat4.method_322(var21, var32, var24);
                const var2 = Math.abs(
                    (vec3.method_330 as ((arg0: typeof var23, arg1: typeof var24) => number) & typeof vec3.method_330)(var23, var24)
                );
                if (var2 === 1) {
                    (vec3.set as ((arg0: typeof var33, arg1: typeof var24) => unknown[]) & typeof vec3.set)(var33, var24);
                }
                var3.method_229(var27);
                var1.method_2016(var26);
                mat4.method_349(var27, var26, var24, arg0);
            }
            mat4.scale(arg0, var30);
            for (let var3_2 = 0; var3_2 < var46.length; var3_2++) {
                if (var46[var3_2] !== undefined) {
                    var46[var3_2].apply(arg0);
                }
            }
            mat4.inverse(arg0);
        };

        // 855 obf: bootstrap.bob._kue
        this.method_2338 = (arg0: number[] | Float32Array<ArrayBufferLike>): void => {
            var3.method_229(var27);
            (var1 as typeof var1 & { method_2048: (arg0: Float64Array<ArrayBuffer>) => void }).method_2048(var27);
            if ((var1 as typeof var1 & { service: () => unknown }).service() && var2 === PositionMode.field_2307) {
                var3.method_2215(var28);
                var1.method_2017(var28.field_1638);
                var3.setDestination(var28);
            }

            quat4.method_319((var1 as typeof var1 & { method_2045: () => Float32Array<ArrayBufferLike> | number[] }).method_2045(), arg0);
            mat4.method_316(var29);
            (vec3.method_316 as ((arg0: typeof var23) => number[]) & typeof vec3.method_316)(var23);
            var3.method_229(var23);
            mat4.translate(var29, var23);

            mat4.method_326(var29, arg0, arg0);
        };

        // 855 obf: bootstrap.bob._ezs
        this.method_2208 = (arg0: number[] | Float32Array<ArrayBufferLike>, arg1?: unknown) => {
            if ((var3 as typeof var3 & { method_2208: unknown }).method_2208 === undefined) {
                quat4.set(var34, arg0);
                return;
            }
            (var3 as typeof var3 & { method_2208: (arg0: unknown, arg1: unknown) => void }).method_2208(arg0, arg1);
        };

        // 855 obf: bootstrap.bob._fai
        this.method_2215 = (arg0?: CoordFine) => {
            if (!var3.ready()) {
                throw new Error('1165 ');
            }
            if (arg0 === undefined) {
                arg0 = CoordFine();
            }
            var3.method_2215(arg0);
            return arg0;
        };

        // 855 obf: bootstrap.bob._duw
        this.method_2018 = (arg0?: CoordFine) => {
            if (!var1.ready()) {
                throw new Error('1166 ');
            }
            if (arg0 === undefined) {
                arg0 = CoordFine();
            }
            var1.method_2018(arg0);
            return arg0;
        };

        // 855 obf: bootstrap.bob._fam
        this.method_2218 = (arg0?: number[]): number => {
            if (!var98()) {
                return 0;
            }
            if ((var3 as typeof var3 & { method_2218: unknown }).method_2218 === undefined) {
                if (arg0 !== undefined) {
                    arg0[0] = 0;
                    arg0[1] = 0;
                }
                return 0;
            }
            return (var3 as typeof var3 & { method_2218: (arg0: number[]) => number }).method_2218(arg0!);
        };

        // 855 obf: bootstrap.bob._kug
        this.method_2339 = (arg0: number): void => {
            if (!var36) {
                throw new Error('1167 ');
            }
            if (var19 !== CameraState.field_2481) {
                throw new Error('1168 ');
            }
            var54 = arg0;
        };

        // 855 obf: bootstrap.bob._kui
        this.method_2340 = (arg0: number): void => {
            if (!var36) {
                throw new Error('1169 ');
            }
            if (var19 !== CameraState.field_2481) {
                throw new Error('1170 ');
            }
            var56 = arg0;
        };

        // 855 obf: bootstrap.bob._kse
        this.method_2320 = (arg0: number): void => {
            if (!var36) {
                throw new Error('1171 ');
            }
            if (var19 !== CameraState.field_2481) {
                throw new Error('1172 ');
            }
            var53 = arg0;
        };

        // 855 obf: bootstrap.bob._kuj
        this.method_2341 = (arg0: unknown): void => {
            if (!var36 || !CameraMovement.method_2026(var53)) {
                throw new Error('1173 ');
            }
            if (var19 !== CameraState.field_2481) {
                throw new Error('1174 ');
            }
            vec3.set(arg0 as unknown[], var68);
        };

        // 855 obf: bootstrap.bob._kuk
        this.method_2342 = (arg0: unknown): void => {
            if (!var36 || !CameraMovement.method_2026(var53)) {
                throw new Error('1175 ');
            }
            if (var19 !== CameraState.field_2481) {
                throw new Error('1176 ');
            }
            vec3.set(arg0 as unknown[], var69);
        };

        // 855 obf: bootstrap.bob._kum
        this.method_2343 = (arg0: unknown): void => {
            if (!var36 || !CameraMovement.method_2026(var53)) {
                throw new Error('1177 ');
            }
            if (var19 !== CameraState.field_2481) {
                throw new Error('1178 ');
            }
            vec3.set(arg0 as unknown[], var66);
        };

        // 855 obf: bootstrap.bob._kun
        this.method_2344 = (arg0: unknown): void => {
            if (!var36 || !CameraMovement.method_2026(var53)) {
                throw new Error('1179 ');
            }
            if (var19 !== CameraState.field_2481) {
                throw new Error('1180 ');
            }
            vec3.set(arg0 as unknown[], var67);
        };

        // 855 obf: bootstrap.bob._kup
        this.method_2345 = (arg0: unknown, arg1: number): void => {
            if (!var36 || CameraMovement.method_2026(var53)) {
                throw new Error('1181 ');
            }
            if (var19 !== CameraState.field_2481) {
                throw new Error('1182 ');
            }
            vec3.set(arg0 as unknown[], var70);
            vec3.set(arg0 as unknown[], var71);
            var72 = arg1;
            var73 = arg1;
        };

        // 855 obf: bootstrap.bob._kur
        this.method_2346 = (arg0: unknown, arg1: number): void => {
            if (!var36 || CameraMovement.method_2026(var53)) {
                throw new Error('1183 ');
            }
            if (var19 !== CameraState.field_2481) {
                throw new Error('1184 ');
            }
            vec3.set(arg0 as unknown[], var70);
            var72 = arg1;
        };

        // 855 obf: bootstrap.bob._kut
        this.method_2347 = (arg0: unknown, arg1: number): void => {
            if (!var36 || CameraMovement.method_2026(var53)) {
                throw new Error('1185 ');
            }
            if (var19 !== CameraState.field_2481) {
                throw new Error('1186 ');
            }
            vec3.set(arg0 as unknown[], var71);
            var73 = arg1;
        };

        // 855 obf: bootstrap.bob._kuv
        this.method_2348 = (arg0: unknown): void => {
            if (!var36) {
                throw new Error('1187 ');
            }
            if (var19 !== CameraState.field_2481) {
                throw new Error('1188 ');
            }
            if (var1 === undefined) {
                throw new Error('1189 ');
            }
            (var1.method_2053 as ((arg0_2: typeof arg0) => void) & typeof var1.method_2053)(arg0);
        };

        // 855 obf: bootstrap.bob._kuw
        this.method_2349 = (arg0: unknown): void => {
            if (!var36) {
                throw new Error('1190 ');
            }
            if (var19 !== CameraState.field_2481) {
                throw new Error('1191 ');
            }
            if (var3 === undefined) {
                throw new Error('1192 ');
            }
            (var3.setDestination as ((arg0_2: typeof arg0) => void) & typeof var3.setDestination)(arg0);
        };

        // 855 obf: bootstrap.bob._kh
        this.method_2009 = (arg0: Packet, arg1: number, arg2: unknown): void => {
            let var1_2: typeof Shake | typeof class_14;

            if (var19 !== CameraState.field_2481) {
                throw new Error('1193 ');
            }
            const var2_2 = arg0.getPos();
            const var3_2 = arg0.g1();
            var36 = (var3_2 & 1) === 1;
            if (!var36) {
                var12 = 0;
                var14 = false;
                var13 = 0;
                var15 = false;
            }
            if ((var3_2 & 8) !== 0) {
                const var4 = arg0.g1();
                if (var4 !== var38) {
                    var39(var4, true);
                }
            }
            if ((var3_2 & 16) !== 0) {
                const var5 = arg0.g1();
                if (var5 !== var2) {
                    var40(var5, true);
                }
            }
            if ((var3_2 >> 7) & Number(true)) {
                const var6 = arg0.method_142();
                if (((var6 >> CameraUpdateFlags.field_2337) & 1) === 1) {
                    arg0.method_660(var66);
                }
                if (((var6 >> CameraUpdateFlags.field_2338) & 1) === 1) {
                    arg0.method_660(var67);
                }
                if (((var6 >> CameraUpdateFlags.field_2339) & 1) === 1) {
                    arg0.method_660(var68);
                }
                if (((var6 >> CameraUpdateFlags.field_2340) & 1) === 1) {
                    arg0.method_660(var69);
                }
                if (((var6 >> CameraUpdateFlags.field_2341) & 1) === 1) {
                    arg0.method_144();
                    arg0.method_144();
                }
                if (((var6 >> CameraUpdateFlags.field_2342) & 1) === 1) {
                    var94 = arg0.method_144() * 2;
                    var93 = arg0.method_144() * 2;
                }
                if (((var6 >> CameraUpdateFlags.field_2343) & 1) === 1) {
                    var37 = arg0.g1();
                }
                if (((var6 >> CameraUpdateFlags.field_2344) & 1) === 1) {
                    arg0.g3();
                    arg0.g1();
                }
                if (((var6 >> CameraUpdateFlags.field_2345) & 1) === 1) {
                    const var7 = arg0.g1();
                    var51 = (var7 & 1) === 1;
                    var52 = (var7 & 2) === 2;
                }
                if (((var6 >> CameraUpdateFlags.field_2346) & 1) === 1) {
                    const var8 = arg0.g1();
                    for (let var9 = 0; var9 < var8; var9++) {
                        const var10 = arg0.g1();
                        const var11 = arg0.g1();
                        if (var10 === 0) {
                            var48(var11);
                        } else {
                            const var12_2 = arg0.g1();
                            let var13_2 = true;
                            for (let var14_2 = 0; var14_2 < var46.length; var14_2++) {
                                if (var46[var14_2] !== undefined) {
                                    if (var46[var14_2].method_355() === var11) {
                                        var46[var14_2].method_2009(arg0);
                                        var13_2 = false;
                                        break;
                                    }
                                }
                            }
                            if (var13_2) {
                                if (var12_2 === class_108.field_444) {
                                    var1_2 = Shake;
                                }
                                if (var12_2 === class_108.field_445) {
                                    var1_2 = class_14;
                                }
                                const var15_2 = (
                                    var1_2! as ((arg0: { field_2314: number; field_2063: Packet }) => unknown) & typeof var1_2
                                )({
                                    field_2314: var11,
                                    field_2063: arg0
                                });
                                (var47 as ((arg0: typeof var15_2) => void) & typeof var47)(var15_2);
                            }
                        }
                    }
                }
                if (((var6 >> CameraUpdateFlags.field_2347) & 1) === 1) {
                    var58 = arg0.method_142();
                    var59 = arg0.method_144();
                }
                if (((var6 >> CameraUpdateFlags.field_2348) & 1) === 1) {
                    var53 = arg0.g1();
                }
                if (((var6 >> CameraUpdateFlags.field_2349) & 1) === 1) {
                    arg0.method_660(var70);
                    arg0.method_660(var71);
                    var72 = arg0.method_144();
                    var73 = arg0.method_144();
                }
                if (((var6 >> CameraUpdateFlags.field_2350) & 1) === 1) {
                    var54 = arg0.method_144();
                }
                if (((var6 >> CameraUpdateFlags.field_2351) & 1) === 1) {
                    var56 = arg0.method_144();
                }
            }
            if (var1 !== undefined && ((var3_2 >> 5) & 1) === 1) {
                (var1.method_2009 as ((arg0_2: typeof arg0, arg1: typeof arg2) => void) & typeof var1.method_2009)(arg0, arg2);
            }
            if (var3 !== undefined && ((var3_2 >> 6) & 1) === 1) {
                (var3.method_2009 as ((arg0_2: typeof arg0, arg1: typeof arg2) => void) & typeof var3.method_2009)(arg0, arg2);
            }
            if (arg0.getPos() - var2_2 !== arg1) {
                throw new Error('1194 ');
            }
        };
        let var100 = 400;

        // 855 obf: bootstrap.bob._kux
        this.method_2350 = (): number => {
            return var100;
        };

        // 855 obf: bootstrap.bob._kuy
        this.method_2351 = (arg0: number): void => {
            var100 = arg0;
            var8 = [0, var100, var6];
            var7 = [0, var100, 0];
        };
        var6 = -4500;

        // 855 obf: bootstrap.bob._kuz
        this.method_2352 = (): number => {
            return var6;
        };

        // 855 obf: bootstrap.bob._kva
        this.method_2353 = (arg0: number): void => {
            var6 = arg0;
            var8 = [0, var100, var6];
        };
        var7 = [0, var100, 0];
        var8 = [0, var100, var6];
        const var101 = quat4.create();
        quat4.method_781(var31, Math.PI / 4, var101);
        var9 = 256;
        var10 = 320;

        // 855 obf: bootstrap.bob._kvb
        this.method_2354 = (arg0: number, arg1: number): void => {
            var9 = arg0;
            var10 = arg1;
        };

        // 855 obf: bootstrap.bob._kvd
        this.method_2355 = (): number => {
            return var9;
        };

        // 855 obf: bootstrap.bob._kvf
        this.method_2356 = (): number => {
            return var10;
        };
        var11 = vec3.create();
        const var102 = 600;
        const var103 = 12;
        const var104 = 24;
        var12 = 0;
        var13 = 0;
        var14 = false;
        var15 = false;

        // 855 obf: bootstrap.bob._kvg
        this.method_2357 = (): void => {
            method_7841(true, true);
        };

        // 855 obf: bootstrap.bob._kvh
        this.method_2358 = (): void => {
            method_7841(true, false);
        };

        // 855 obf: bootstrap.bob._kvj
        this.method_2359 = (): void => {
            method_7841(false, true);
        };

        // 855 obf: bootstrap.bob._kvk
        this.method_2360 = (): void => {
            method_7841(false, false);
        };
        let var105 = true;

        // 855 obf: bootstrap.bob._kvl
        this.method_2361 = (): boolean => {
            return var105;
        };

        // 855 obf: bootstrap.bob._kvm
        this.method_2362 = (arg0: boolean): void => {
            var105 = arg0;
        };
        method_7841 = (arg0: boolean, arg1: boolean) => {
            if (!var36 || (var19 !== CameraState.field_2476 && var19 !== CameraState.field_2479)) {
                return;
            }
            if (arg0 && !var14) {
                if (arg1) {
                    var12 += (var103 - var12) / 2;
                } else {
                    var12 += (-var103 - var12) / 2;
                }
                var14 = true;
                var105 = true;
            }
            if (!arg0 && !var15) {
                if (arg1) {
                    var13 += (var104 - var13) / 2;
                } else {
                    var13 += (-var104 - var13) / 2;
                }
                var15 = true;
                var105 = true;
            }
        };

        // 855 obf: bootstrap.bob.rotate
        this.rotate = (arg0: number[] | Float32Array<ArrayBufferLike>) => {
            if (!var36 || !method_7840()) {
                return;
            }
            (var3 as typeof var3 & { method_2208: (arg0: Float32Array<ArrayBuffer>) => void }).method_2208(var21);
            quat4.method_326(arg0, var21, var21);
            (var3 as typeof var3 & { method_2209: (arg0: Float32Array<ArrayBuffer>) => void }).method_2209(var21);
        };

        // 855 obf: bootstrap.bob._ezt
        this.method_2209 = (arg0: unknown, arg1: unknown, arg2?: unknown) => {
            if (!var36 || (var19 !== CameraState.field_2476 && var19 !== CameraState.field_2479) || !method_7840()) {
                return;
            }
            (var3 as typeof var3 & { method_2209: (arg0: unknown, arg1: unknown, arg2: unknown) => void }).method_2209(arg0, arg1, arg2);
            var105 = true;
        };

        // 855 obf: bootstrap.bob._kvo
        this.method_2363 = (
            arg0: {
                // 855 obf: bootstrap.node
                node: { field_1638: unknown };
            },
            arg1?: boolean
        ): void => {
            if (var19 === CameraState.field_2481) {
                throw new Error('1195 ');
            }
            if (arg1 !== undefined && arg1 && var42 !== undefined) {
                var1 = var42;
            } else if (var38 !== LookatMode.field_2308 || var1 === undefined || (var1 as typeof var1 & { method_2013: () => unknown }).method_2013() !== arg0) {
                if (var1 === undefined || var38 !== LookatMode.field_2308) {
                    var39(LookatMode.field_2308);
                    (vec3.set as ((arg0: typeof var7, arg1: typeof var23) => unknown[]) & typeof vec3.set)(var7, var23);
                } else {
                    (var1 as typeof var1 & { method_2011: (arg0: Float64Array<ArrayBuffer>) => void }).method_2011(var23);
                }
                (
                    var1 as typeof var1 & {
                        method_2014: (arg0: {
                            entity: {
                                // 855 obf: bootstrap.node
                                node: { field_1638: unknown };
                            };
                            field_2316: Float64Array<ArrayBuffer>;
                            field_2317: boolean;
                        }) => void;
                    }
                ).method_2014({
                    entity: arg0,
                    field_2316: var23,
                    field_2317: false
                });
            }

            if (arg1 !== undefined && arg1 && var41 !== undefined) {
                var3 = var41;
            } else if (var2 !== PositionMode.field_2308 || var3 === undefined || (var3 as typeof var3 & { method_2212: () => unknown }).method_2212() !== arg0) {
                if (var3 === undefined || var2 !== PositionMode.field_2308) {
                    var40(PositionMode.field_2308);
                    (vec3.set as ((arg0: typeof var8, arg1: typeof var23) => unknown[]) & typeof vec3.set)(var8, var23);
                    quat4.set(var101, var21);
                } else {
                    (var3 as typeof var3 & { method_2206: (arg0: Float64Array<ArrayBuffer>) => void }).method_2206(var23);
                    (var3 as typeof var3 & { method_2208: (arg0: Float32Array<ArrayBuffer>) => void }).method_2208(var21);
                }
                (
                    var3 as typeof var3 & {
                        method_2211: (arg0: {
                            entity: {
                                // 855 obf: bootstrap.node
                                node: { field_1638: unknown };
                            };
                            field_2316: Float64Array<ArrayBuffer>;
                            field_2435: Float32Array<ArrayBuffer>;
                            field_2317: boolean;
                            field_2436: number;
                        }) => void;
                    }
                ).method_2211({
                    entity: arg0,
                    field_2316: var23,
                    field_2435: var21,
                    field_2317: false,
                    field_2436: 200
                });
            }

            if (var19 !== CameraState.field_2479) {
                vec3.set(arg0.node.field_1638 as unknown[], var1.method_2015()!.field_2319);
                vec3.set(
                    arg0.node.field_1638 as unknown[],
                    (var3.method_2213() as ReturnType<typeof var3.method_2213> & { field_2437: unknown[] }).field_2437
                );
            }
            var41 = undefined;
            var42 = undefined;
            var19 = CameraState.field_2476;
        };
        const var106 = this.method_2363;

        // 855 obf: bootstrap.bob._kvs
        this.method_2364 = (
            arg0: {
                // 855 obf: bootstrap.node
                node: { field_1638: unknown };
            },
            arg1: number
        ): void => {
            if (var19 === CameraState.field_2481) {
                throw new Error('1196 ');
            }
            if (!method_7840()) {
                throw new Error('1197 ');
            }
            if (var43 === undefined) {
                var43 = new Float64Array(3);
            }
            if (var44 === undefined) {
                var44 = new Float64Array(3);
            }
            var3.method_229(var43);
            var1.method_2016(var44);
            var106(arg0, false);
            var81 = arg1;
            var82 = arg1;
            var79 = var78;
            var80 = var78;
            var49();
            var19 = CameraState.field_2479;
            var83 = true;
        };

        // 855 obf: bootstrap.bob._kvu
        this.method_2365 = (arg0: unknown) => {
            if (var19 !== CameraState.field_2481 || var38 !== LookatMode.field_2308 || var2 !== PositionMode.field_2308) {
                return;
            }
            if ((var1 as typeof var1 & { method_2020: unknown }).method_2020 !== undefined) {
                (var1 as typeof var1 & { method_2020: (arg0: unknown) => void }).method_2020(arg0);
            }
            if ((var3 as typeof var3 & { method_2020: unknown }).method_2020 !== undefined) {
                (var3 as typeof var3 & { method_2020: (arg0: unknown) => void }).method_2020(arg0);
            }
        };
        method_7842 = () => {
            if ((var19 !== CameraState.field_2476 && var19 !== CameraState.field_2479) || !method_7840()) {
                return;
            }
            if (var13 !== 0) {
                quat4.method_781(var32, var13 / var102, var21);
                (var3 as typeof var3 & { method_2216: (arg0: number[] | Float32Array<ArrayBufferLike>) => void }).method_2216(
                    quat4.normalize(var21)
                );
                if (var15) {
                    var15 = false;
                } else {
                    var13 = var13 / 2;
                    if (Math.abs(var13) < 1) {
                        var13 = 0;
                    }
                }
            } else if (var15) {
                var15 = false;
            }

            if (var12 !== 0) {
                (var3 as typeof var3 & { method_2208: (arg0: Float32Array<ArrayBuffer>) => void }).method_2208(var21);
                quat4.method_322(var21, var31, var23);
                quat4.method_781(var23, var12 / var102, var21);
                (var3 as typeof var3 & { method_2216: (arg0: number[] | Float32Array<ArrayBufferLike>) => void }).method_2216(
                    quat4.normalize(var21)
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
        };
        const var107 = {} as {
            // 855 obf: bootstrap.bob._ezx
            entity: unknown;
            // 855 obf: bootstrap.bob._kvp
            field_2316: Float64Array;
            // 855 obf: bootstrap.bob._kvr
            field_2435: Float32Array;
            // 855 obf: bootstrap.bob._ezz
            field_2317: unknown;
            // 855 obf: bootstrap.bob._faa
            field_2436: unknown;
        };
        this.method_2211 = (
            arg0: unknown,
            arg1: number,
            arg2: number,
            arg3: number,
            arg4: number,
            arg5: number,
            arg6: unknown,
            arg7: unknown
        ): void => {
            var23[0] = arg1;
            var23[1] = arg2;
            var23[2] = arg3;
            quat4.method_781(var32, AngleConversion.method_311(arg5), var21);
            quat4.method_322(var21, var31, var24);
            (vec3.method_327 as ((arg0: typeof var24) => number[]) & typeof vec3.method_327)(var24);
            quat4.method_781(var24, AngleConversion.method_311(arg4), var22);
            quat4.method_326(var22, var21, var21);
            if (var2 !== PositionMode.field_2308) {
                var2 = PositionMode.field_2308;
                (var3 as typeof var3 | PositionEntity) = PositionEntity();
            }
            var107.entity = arg0;
            var107.field_2316 = var23;
            var107.field_2435 = var21;
            var107.field_2317 = arg6;
            var107.field_2436 = arg7;
            (
                var3 as typeof var3 & {
                    method_2211: (arg0: {
                        // 855 obf: bootstrap.bob._ezx
                        entity: unknown;
                        // 855 obf: bootstrap.bob._kvp
                        field_2316: Float64Array;
                        // 855 obf: bootstrap.bob._kvr
                        field_2435: Float32Array;
                        // 855 obf: bootstrap.bob._ezz
                        field_2317: unknown;
                        // 855 obf: bootstrap.bob._faa
                        field_2436: unknown;
                    }) => void;
                }
            ).method_2211(var107);
        };
        const var108 = {} as {
            // 855 obf: bootstrap._ezx
            entity: unknown;
            // 855 obf: bootstrap._kvp
            field_2316: Float64Array;
            // 855 obf: bootstrap._ezz
            field_2317: unknown;
        };

        // 855 obf: bootstrap.bob._igf
        this.method_2014 = (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: unknown): void => {
            var23[0] = arg1;
            var23[1] = arg2;
            var23[2] = arg3;
            if (var38 !== LookatMode.field_2308) {
                var38 = LookatMode.field_2308;
                (var1 as typeof var1 | LookatEntity) = LookatEntity();
            }
            var108.entity = arg0;
            var108.field_2316 = var23;
            var108.field_2317 = arg4;
            (
                var1 as typeof var1 & {
                    method_2014: (arg0: {
                        // 855 obf: bootstrap._ezx
                        entity: unknown;
                        // 855 obf: bootstrap._kvp
                        field_2316: Float64Array;
                        // 855 obf: bootstrap._ezz
                        field_2317: unknown;
                    }) => void;
                }
            ).method_2014(var108);
        };

        // 855 obf: bootstrap.bob.moveTo
        this.moveTo = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean, arg6: unknown): void => {
            if (var19 === CameraState.field_2481) {
                throw new Error('1198 ');
            }
            if (!method_7840()) {
                throw new Error('1199 ');
            }
            if (var19 === CameraState.field_2476) {
                if (var41 !== undefined) {
                }
                var41 = var3;
            }
            if (var2 !== PositionMode.field_2307) {
                var40(PositionMode.field_2307, arg5);
            }
            var24[0] = arg0;
            var24[1] = arg2;
            var24[2] = arg1;
            var3.setDestination(
                CoordFine({
                    field_1638: var24,
                    level: 0
                })
            );
            if (arg5 && arg4 >= CameraHelpers.field_2430) {
                (vec3.set as ((arg0: typeof var24, arg1: unknown[]) => unknown[]) & typeof vec3.set)(
                    var24,
                    (var3.method_2213() as ReturnType<typeof var3.method_2213> & { field_2437: unknown[] }).field_2437
                );
            } else {
                vec3.set(
                    arg6 as unknown[],
                    (var3.method_2213() as ReturnType<typeof var3.method_2213> & { field_2437: unknown[] }).field_2437
                );
            }
            var75 = arg3;
            var77 = arg4;
            var19 = CameraState.field_2477;
        };

        // 855 obf: bootstrap.bob._kvv
        this.method_349 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean, arg6: unknown): void => {
            if (var19 === CameraState.field_2481) {
                throw new Error('1200 ');
            }
            if (!method_7840()) {
                throw new Error('1201 ');
            }
            if (var19 === CameraState.field_2476) {
                if (var42 !== undefined) {
                }
                var42 = var1;
            }
            if (var38 !== LookatMode.field_2307) {
                var39(LookatMode.field_2307, arg5);
            }
            var24[0] = arg0;
            var24[1] = arg2;
            var24[2] = arg1;
            var1.method_2053(
                CoordFine({
                    field_1638: var24,
                    level: 0
                })
            );
            if (arg4 >= CameraHelpers.field_2430) {
                vec3.set(var24, var1.method_2015()!.field_2319);
            } else {
                vec3.set(arg6 as unknown[], var1.method_2015()!.field_2319);
            }
            var74 = arg3;
            var76 = arg4;
            var19 = CameraState.field_2477;
        };

        // 855 obf: bootstrap.bob._kvx
        this.method_2366 = (
            arg0: {
                // 855 obf: bootstrap.node
                node: { field_1638: unknown };
            },
            arg1: number,
            arg2?: number
        ): void => {
            if (var19 === CameraState.field_2481) {
                throw new Error('1202 ');
            }
            if (!method_7840()) {
                throw new Error('1203 ');
            }
            if (var43 === undefined) {
                var43 = new Float64Array(3);
            }
            if (var44 === undefined) {
                var44 = new Float64Array(3);
            }
            var3.method_229(var43);
            var1.method_2016(var44);
            var106(arg0, true);
            const var1_2 = var3.method_2213();
            const var2 = var1.method_2015();
            (vec3.set as ((arg0: typeof var43, arg1: unknown[]) => unknown[]) & typeof vec3.set)(
                var43,
                (var1_2 as typeof var1_2 & { field_2437: unknown[] }).field_2437
            );
            vec3.set(var44, var2!.field_2319);
            var81 = arg1;
            var82 = arg1;
            if (arg2 !== undefined) {
                var79 = arg2;
                var80 = arg2;
            } else {
                var79 = var78;
                var80 = var78;
            }
            var49();
            var19 = CameraState.field_2480;
        };

        // 855 obf: bootstrap.bob._kvy
        this.method_2367 = (arg0: unknown, arg1: unknown, arg2: number, arg3?: number): void => {
            if (var19 !== CameraState.field_2481) {
                throw new Error('1204 ');
            }
            if (var43 === undefined) {
                var43 = vec3.create();
            }
            if (var44 === undefined) {
                var44 = vec3.create();
            }
            (vec3.set as ((arg0: unknown[], arg1: typeof var43) => unknown[]) & typeof vec3.set)(arg0 as unknown[], var43);
            (vec3.set as ((arg0: unknown[], arg1: typeof var44) => unknown[]) & typeof vec3.set)(arg1 as unknown[], var44);
            var81 = arg2;
            var82 = arg2;
            var83 = true;
            if (arg3 !== undefined) {
                var79 = arg3;
                var80 = arg3;
            } else {
                var79 = var78;
                var80 = var78;
            }
            var49();
        };

        // 855 obf: bootstrap.bob._kwa
        this.method_2368 = (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown): void => {
            if (!method_7840()) {
                throw new Error('1205 ');
            }
            var20(CameraState.field_2478);
            var40(PositionMode.field_2313, true);
            var39(LookatMode.field_2313, true);
            (var3 as typeof var3 & { method_2178: (arg0: unknown, arg1: number) => void }).method_2178(arg0, 0);
            (var3 as typeof var3 & { method_2179: (arg0: unknown, arg1: unknown) => void }).method_2179(arg1, arg2);
            (var1 as typeof var1 & { method_2178: (arg0: unknown, arg1: number) => void }).method_2178(arg3, 0);
            (var1 as typeof var1 & { method_2179: (arg0: unknown, arg1: unknown) => void }).method_2179(arg4, arg5);
        };
        if (arg0 !== undefined && arg0.field_2482 !== undefined) {
            var19 = CameraState.field_2476;
        }
    }
}
