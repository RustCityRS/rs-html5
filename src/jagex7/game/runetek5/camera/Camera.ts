import type { Packet } from '../../../bytepacking/Packet';
import { MapConstants } from '../../../constants/MapConstants';
import { mat4 } from '../../../glMatrix/mat4';
import { quat4 } from '../../../glMatrix/quat4';
import { vec3 } from '../../../glMatrix/vec3';
import { CameraBase } from '../../../graphics/view/CameraBase';
import { AngleConversion } from '../../../math/conversion/AngleConversion';
import { class_9 } from '../../../unidentified/class_9';
import { class_35 } from '../../../unidentified/class_35';
import { class_44 } from '../../../unidentified/class_44';
import { class_65 } from '../../../unidentified/class_65';
import { class_118 } from '../../../unidentified/class_118';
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

// 854 obf: bootstrap.bhi

// 854 obf: bootstrap.bhi.a
// 854 obf: bootstrap.bhi
export class Camera_ extends CameraBase {
    readonly method_2358: () => number;

    readonly method_3401: (arg0: number) => void;

    readonly method_2361: () => boolean;

    readonly method_3391: () => void;

    readonly method_3392: () => void;

    readonly method_2412: () => boolean;

    readonly method_3402: (arg0: boolean) => void;

    readonly method_3403: () => number;

    readonly method_1260: (arg0: number) => void;

    readonly method_2419: () => unknown;

    readonly method_2414: () => unknown;

    readonly method_2397: () => number;

    readonly method_2389: (arg0: number, arg1?: boolean) => void;

    readonly method_2400: () => number;

    readonly method_2390: (arg0: number, arg1?: boolean) => void;

    readonly method_3404: () => boolean;

    readonly method_2427: (arg0: {
        method_2354: () => number;
        method_87: (arg0: number) => void;
        apply: (arg0: unknown) => void;
        method_2288: (arg0: Packet) => void;
    }) => void;

    readonly method_2428: (arg0: number) => void;

    readonly method_608;

    readonly method_2429: () => void;

    readonly method_2426: () => number;

    readonly method_2413: (arg0: boolean, arg1: boolean) => void;

    readonly method_3405: () => number;

    readonly method_2408: (arg0: number) => void;

    readonly method_2416: (arg0: number, arg1: number) => void;

    readonly method_2417: (arg0: number, arg1: number, arg2: number) => void;

    readonly method_2418: () => void;

    readonly method_2371: (arg0: number, arg1: number) => void;

    readonly method_2374: () => number;

    readonly method_2375: () => number;

    readonly method_2373: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

    readonly method_3406: () => { width: number; height: number };

    readonly method_2399: (arg0: number, arg1: number) => void;

    override readonly getFieldOfView;

    override readonly getAspectRatio;

    readonly getNear: () => number;

    readonly method_1241: (arg0: number) => void;

    readonly getDistanceForLOD: () => number;

    readonly method_2997: () => void;

    readonly method_3407: () => void;

    readonly method_87: (arg0: number, arg1: unknown, arg2: unknown, arg3: number, arg4: number) => void;

    readonly ready: () => boolean;

    override readonly method_1238;

    override readonly method_1239;

    readonly method_2403: (arg0: unknown) => void;

    readonly method_3408: (arg0: unknown) => void;

    readonly method_2404: (arg0: unknown) => void;

    readonly method_2359: (arg0: Float32Array | Float64Array) => void;

    readonly method_2405: (arg0: unknown) => void;

    readonly method_3409: (arg0: unknown) => void;

    override readonly getViewMatrix;

    readonly method_3410;

    readonly method_2363;

    readonly method_2402: (arg0?: CoordFine) => CoordFine;

    readonly method_3381: (arg0?: CoordFine) => CoordFine;

    readonly method_3334: (arg0?: number[]) => number;

    readonly method_2392: (arg0: number) => void;

    readonly method_2394: (arg0: number) => void;

    readonly method_2391: (arg0: unknown) => void;

    readonly method_2393: (arg0: unknown) => void;

    readonly method_2395: (arg0: unknown) => void;

    readonly method_2396: (arg0: unknown) => void;

    readonly method_2409: (arg0: unknown, arg1: number) => void;

    readonly method_2410: (arg0: unknown, arg1: number) => void;

    readonly method_2411: (arg0: unknown, arg1: number) => void;

    readonly method_2398: (arg0: unknown) => void;

    readonly method_2401: (arg0: unknown) => void;

    readonly method_2288: (arg0: Packet, arg1: number, arg2: unknown) => void;

    readonly method_3411: () => number;

    readonly method_3412: (arg0: number) => void;

    readonly method_3413: () => number;

    readonly method_3414: (arg0: number) => void;

    readonly method_2372: (arg0: number, arg1: number) => void;

    readonly method_2376: () => number;

    readonly method_2377: () => number;

    readonly method_2367: () => void;

    readonly method_2368: () => void;

    readonly method_2370: () => void;

    readonly method_2369: () => void;

    readonly method_3415: () => boolean;

    readonly method_3416: (arg0: boolean) => void;

    readonly rotate;

    readonly method_2362: (arg0: unknown, arg1: unknown, arg2?: unknown) => void;

    readonly method_3417: (
        arg0: {
            // 854 obf: bootstrap.node
            node: { field_1468: unknown };
        },
        arg1?: boolean
    ) => void;

    readonly method_2364: (
        arg0: {
            // 854 obf: bootstrap.node
            node: { field_1468: unknown };
        },
        arg1: number
    ) => void;

    readonly method_3418: (arg0: unknown) => void;

    readonly method_2406: (
        arg0: unknown,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: unknown,
        arg7: unknown
    ) => void;

    readonly method_2407: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: unknown) => void;

    readonly moveTo: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean, arg6: unknown) => void;

    readonly method_54: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean, arg6: unknown) => void;

    readonly method_2365: (
        arg0: {
            // 854 obf: bootstrap.node
            node: { field_1468: unknown };
        },
        arg1: number,
        arg2?: number
    ) => void;

    readonly method_3419: (arg0: unknown, arg1: unknown, arg2: number, arg3?: number) => void;

    readonly method_2366: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown) => void;

    // 854 obf: bootstrap.bhi.<init>
    constructor(arg0?: {
        // 854 obf: bootstrap._lrw
        field_3694: boolean;
    }) {
        let var1: LookatPoint;
        let var2: number;
        let var3: PositionPoint;
        let var4: boolean;
        let method_7937: () => boolean;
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
        let method_7938: (arg0: boolean, arg1: boolean) => void;
        let method_7939: () => void;

        super();
        let var19: number = CameraState.field_2925;

        // 854 obf: bootstrap.bhi._kqh
        this.method_2358 = (): number => {
            return var19;
        };

        // 854 obf: bootstrap.bhi._kqi
        this.method_3401 = (arg0: number): void => {
            if (var19 === CameraState.field_2925) {
                if (arg0 !== CameraState.field_2925) {
                    throw new Error('1358 ' + arg0);
                }
            } else {
                if (arg0 === CameraState.field_2925) {
                    throw new Error('1359 ');
                }
                var19 = arg0;
            }
        };
        const var20 = this.method_3401;
        const var21 = quat4.create();
        const var22 = quat4.create();
        const var23 = new Float64Array(3);
        const var24 = new Float64Array(3);
        const var25 = new Float64Array(3);
        const var26 = new Float64Array(3);
        const var27 = new Float64Array(3);
        const var28 = CoordFine();
        const var29 = mat4.method_22();
        const var30 = new Float32Array([1, 1, -1]);
        const var31 = [1, 0, 0];
        const var32 = [0, 1, 0];
        const var33 = [0, 0, 1];
        const var34 = [0, 0, 0, 1];
        const var35 = [CameraMovement.field_1909, 0, 0];

        // 854 obf: bootstrap.bhi._fad
        this.method_2361 = (): boolean => {
            return var2 === PositionMode.field_2906 && (var3 as typeof var3 & { method_2361: () => boolean }).method_2361();
        };

        // 854 obf: bootstrap.bhi._faf
        this.method_3391 = () => {
            if (var2 !== PositionMode.field_2906) {
                return;
            }
            (var3 as typeof var3 & { method_3391: () => void }).method_3391();
            CameraHelpers.method_1940(256, 0, 0, var21);
            (var3 as typeof var3 & { method_2362: (arg0: Float32Array<ArrayBuffer>) => void }).method_2362(var21);
        };

        // 854 obf: bootstrap.bhi._fag
        this.method_3392 = () => {
            if (var2 !== PositionMode.field_2906) {
                return;
            }
            (var3 as typeof var3 & { method_3392: () => void }).method_3392();
        };
        let var36 = true;

        // 854 obf: bootstrap.bhi._kqk
        this.method_2412 = (): boolean => {
            return var36;
        };

        // 854 obf: bootstrap.bhi._kqm
        this.method_3402 = (arg0: boolean): void => {
            var36 = arg0;
        };
        let var37: number = class_118.field_3689;

        // 854 obf: bootstrap.bhi._kqo
        this.method_3403 = (): number => {
            return var37;
        };

        // 854 obf: bootstrap.bhi._kqp
        this.method_1260 = (arg0: number): void => {
            if (arg0 !== class_118.field_3689) {
                throw new Error('1360 ');
            }
            var37 = arg0;
        };

        // 854 obf: bootstrap.bhi._kqq
        this.method_2419 = () => {
            return var1;
        };

        // 854 obf: bootstrap.bhi._kqs
        this.method_2414 = () => {
            return var3;
        };
        let var38: number;

        // 854 obf: bootstrap.bhi._kqu
        this.method_2397 = (): number => {
            return var38;
        };

        // 854 obf: bootstrap.bhi._kqw
        this.method_2389 = (arg0: number, arg1?: boolean): void => {
            if (!arg1 && !var36) {
                throw new Error('1361 ');
            }
            const selector = arg0;
            if (selector === LookatMode.field_2905) {
                var1 = new LookatPoint();
            } else if (selector === LookatMode.field_2906) {
                (var1 as typeof var1 | LookatEntity) = LookatEntity();
            } else if (selector === LookatMode.field_2907) {
                (var1 as typeof var1 | class_9) = new class_9({ field_2717: SplineMovement.field_1911 });
            } else if (selector === LookatMode.field_2910) {
                (var1 as typeof var1 | LookatOrientation) = new LookatOrientation();
            } else if (selector === LookatMode.field_2908) {
                (var1 as typeof var1 | class_9) = new class_9({ field_2717: SplineMovement.field_1910 });
            } else if (selector === LookatMode.field_2911) {
                (var1 as typeof var1 | LookatSplineMatchPosition) = new LookatSplineMatchPosition();
            } else if (selector === LookatMode.field_2909) {
                (var1 as typeof var1 | class_9) = new class_9({ field_2717: SplineMovement.field_1912 });
            } else {
                throw new Error('1362 ' + arg0);
            }
            var38 = arg0;
        };
        const var39 = this.method_2389;

        // 854 obf: bootstrap.bhi._kqy
        this.method_2400 = (): number => {
            return var2;
        };

        // 854 obf: bootstrap.bhi._kra
        this.method_2390 = (arg0: number, arg1?: boolean): void => {
            if (!arg1 && !var36) {
                throw new Error('1363 ');
            }
            const selector2 = arg0;
            if (selector2 === PositionMode.field_2905) {
                var3 = new PositionPoint();
            } else if (selector2 === PositionMode.field_2906) {
                (var3 as typeof var3 | PositionEntity) = PositionEntity();
            } else if (selector2 === PositionMode.field_2907) {
                (var3 as typeof var3 | class_65) = new class_65({ field_2717: SplineMovement.field_1911 });
            } else if (selector2 === PositionMode.field_2908) {
                (var3 as typeof var3 | class_65) = new class_65({ field_2717: SplineMovement.field_1910 });
            } else if (selector2 === PositionMode.field_2909) {
                (var3 as typeof var3 | class_65) = new class_65({ field_2717: SplineMovement.field_1912 });
            } else {
                throw new Error('1364 ' + arg0);
            }
            var2 = arg0;
        };
        const var40 = this.method_2390;
        let var41: typeof var3 | undefined = undefined;
        let var42: typeof var1 | undefined = undefined;
        let var43: Float64Array | Float32Array | undefined = undefined;
        let var44: Float64Array | Float32Array | undefined = undefined;
        let var45 = false;
        this.method_3404 = (): boolean => {
            const var1 = var45;
            var45 = false;
            return var1;
        };
        const var46: {
            method_87: (arg0: number) => void;
            apply: (arg0: unknown) => void;
            method_2354: () => number;
            method_2288: (arg0: Packet) => void;
        }[] = [];
        this.method_2427 = (arg0): void => {
            var46[arg0.method_2354()] = arg0;
        };
        const var47 = this.method_2427;
        this.method_2428 = (arg0: number): void => {
            delete var46[arg0];
        };
        const var48 = this.method_2428;

        // 854 obf: bootstrap.bhi._krg
        this.method_608 = (arg0: number) => {
            return var46[arg0];
        };

        // 854 obf: bootstrap.bhi._krh
        this.method_2429 = (): void => {
            var46.length = 0;
        };
        const var49 = this.method_2429;
        let var50 = 0;
        this.method_2426 = (): number => {
            var50++;
            if (var50 === 126) {
                var50 = 0;
            }
            return var50;
        };
        let var51 = true;
        let var52 = true;
        this.method_2413 = (arg0: boolean, arg1: boolean): void => {
            var51 = arg0;
            var52 = arg1;
        };
        let var53 = CameraMovement.field_1907;

        // 854 obf: bootstrap.bhi._krk
        this.method_3405 = (): number => {
            return var53;
        };

        // 854 obf: bootstrap.bhi._krm
        this.method_2408 = (arg0: number): void => {
            var53 = arg0;
        };
        let var54 = 0.05;
        const method_7935 = () => {
            if (var19 === CameraState.field_2925) {
                return var54;
            } else {
                return 1;
            }
        };
        let var56 = 0.05;
        const method_7936 = () => {
            if (var19 === CameraState.field_2925) {
                return var56;
            } else {
                return 1;
            }
        };
        let var58 = 0;
        let var59 = 1;
        this.method_2416 = (arg0: number, arg1: number): void => {
            var58 = arg0;
            var59 = arg1;
        };
        const var60 = 10 * MapConstants.field_982;
        let var61 = var60;
        const var62 = 10;
        let var63 = var62;
        const var64 = 1;
        let var65 = var64;

        // 854 obf: bootstrap.bhi._krp
        this.method_2417 = (arg0: number, arg1: number, arg2: number): void => {
            var61 = arg0;
            var63 = arg1;
            var65 = arg2;
        };

        // 854 obf: bootstrap.bhi._krr
        this.method_2418 = (): void => {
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
        let var84 = CameraHelpers.field_1875;
        let var85 = CameraHelpers.field_1875;

        // 854 obf: bootstrap.bhi._krs
        this.method_2371 = (arg0: number, arg1: number): void => {
            var84 = arg0;
            var85 = arg1;
        };

        // 854 obf: bootstrap.bhi._krt
        this.method_2374 = (): number => {
            return var84;
        };

        // 854 obf: bootstrap.bhi._krv
        this.method_2375 = (): number => {
            return var85;
        };
        let var86 = CameraHelpers.field_1875;
        let var87 = CameraHelpers.field_1876;
        let var88: number | undefined;
        let var89: number | undefined;
        let var90: number | undefined;
        let var91: number | undefined;
        this.method_2373 = (arg0: number, arg1: number, arg2: number, arg3: number): void => {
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
        this.method_3406 = () => var92;
        let var93 = (2 * CameraHelpers.field_1875 * Math.PI) / 180;
        let var94 = (2 * CameraHelpers.field_1876 * Math.PI) / 180;

        // 854 obf: bootstrap.bhi._ksa
        this.method_2399 = (arg0: number, arg1: number): void => {
            var93 = arg0;
            var94 = arg1;
        };

        // 854 obf: bootstrap.bhi._ksc
        this.getFieldOfView = () => {
            if (var19 === CameraState.field_2925) {
                return (var93 * 180) / Math.PI;
            } else {
                return var86;
            }
        };

        // 854 obf: bootstrap.bhi._ksd
        this.getAspectRatio = () => {
            if (var19 === CameraState.field_2925) {
                return Math.tan(var94 / 4) / Math.tan(var93 / 4);
            } else {
                return var87 / var86;
            }
        };
        let var95 = CameraHelpers.field_1879;

        // 854 obf: bootstrap.bhi._ksf
        this.getNear = (): number => {
            return var95;
        };

        // 854 obf: bootstrap.bhi._ksg
        this.method_1241 = (arg0: number): void => {
            var95 = arg0;
            if (var95 < 1) {
                var95 = CameraHelpers.field_1879;
            }
            var4 = true;
        };
        let var96: number;
        var4 = true;

        // 854 obf: bootstrap.bhi._ksh
        this.getDistanceForLOD = (): number => {
            if (var4) {
                var96 = LODConstants.getDistanceForLOD();
                var96 = Math.min(var96, var95 * CameraHelpers.field_1880 + MapConstants.field_982 / 2);
                var4 = false;
            }
            return var96;
        };

        // 854 obf: bootstrap.bhi._ksj
        this.method_2997 = (): void => {
            var4 = true;
        };
        let var97 = -1;

        // 854 obf: bootstrap.bhi._ksk
        this.method_3407 = (): void => {
            var97 = -1;
        };

        // 854 obf: bootstrap.bhi._kf
        this.method_87 = (arg0: number, arg1: unknown, arg2: unknown, arg3: number, arg4: number): void => {
            let var1_2: number;
            if (var97 === -1) {
                var1_2 = 1;
            } else {
                var1_2 = arg0 - var97;
            }
            var97 = arg0;
            let var2 = arg3 - CameraHelpers.field_1873;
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
            if (!method_7937()) {
                quat4.set(var34, var21);
            } else {
                var1.method_2285(var26);
                var3.method_828(var27);
                (vec3.method_26 as ((arg0: typeof var26, arg1: typeof var27, arg2: typeof var23) => number[]) & typeof vec3.method_26)(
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
                    ) + (vec3.method_28 as ((arg0: typeof var26, arg1: typeof var27) => number) & typeof vec3.method_28)(var26, var27);
                quat4.normalize(var21);
                if (quat4.method_711(var21) === 0) {
                    var21[3] = 1;
                }
            }
            if (var1 !== undefined) {
                if (var19 === CameraState.field_2922 || (var1 as typeof var1 & { method_2283: unknown }).method_2283 !== undefined) {
                    (
                        var1 as typeof var1 & {
                            method_87: (arg0: number, arg1: Float32Array<ArrayBufferLike>, arg2: Float32Array<ArrayBufferLike>) => void;
                        }
                    ).method_87(var1_2, var66, var68);
                } else {
                    const var4 = var1.method_3379();
                    if (var4 !== undefined) {
                        if (var19 === CameraState.field_2921) {
                            if (var3 !== undefined) {
                                const var5_2: {
                                    // 854 obf: bootstrap._cbv
                                    field_3687: number[];
                                    // 854 obf: bootstrap._fbb
                                    field_3688: number[];
                                    // 854 obf: bootstrap._dvm
                                    field_3686: number[];
                                } = (
                                    var3.method_3384 as ((
                                        arg0: number
                                    ) => { field_3687: Float32Array; field_3688: Float32Array; field_3686: Float32Array } | undefined) &
                                        typeof var3.method_3384
                                )(method_7936()) as ReturnType<typeof var3.method_3384> & {
                                    // 854 obf: bootstrap._cbv
                                    field_3687: number[];
                                    // 854 obf: bootstrap._fbb
                                    field_3688: number[];
                                    // 854 obf: bootstrap._dvm
                                    field_3686: number[];
                                };
                                if (var5_2 !== undefined) {
                                    LegacyCameraMovement.method_3400(
                                        var1_2,
                                        var5_2.field_3687,
                                        var4.field_3684 as typeof var4.field_3684 & number[],
                                        (var4 as typeof var4 & { field_3685: number[] }).field_3685,
                                        var74,
                                        var76
                                    );
                                }
                                (
                                    vec3.method_23 as ((arg0: number[], arg1: number[], arg2: typeof var23) => number[]) &
                                        typeof vec3.method_23
                                )(var4.field_3684 as typeof var4.field_3684 & number[], var5_2.field_3687, var23);
                                let var6_2 = -var23[1];
                                const var7 = Math.sqrt(var23[0] * var23[0] + var23[2] * var23[2]);
                                const var8_2 = Math.atan(var6_2 / var7);
                                if (var8_2 < CameraHelpers.field_1871) {
                                    var6_2 = Math.tan(CameraHelpers.field_1871) * var7;
                                    var4.field_3684[1] = var5_2.field_3687[1] - var6_2;
                                } else if (var8_2 > CameraHelpers.field_1872) {
                                    if (var7 === 0) {
                                        var4.field_3684[2] =
                                            var5_2.field_3687[2] + var6_2 * Math.tan(Math.PI / 2 - CameraHelpers.field_1872);
                                    } else {
                                        var6_2 = Math.tan(CameraHelpers.field_1872) * var7;
                                        var4.field_3684[1] = var5_2.field_3687[1] - var6_2;
                                    }
                                }
                            }
                        } else if (var19 === CameraState.field_2924 || var83) {
                            var1.method_2285(var23);
                            var1.method_3380(var24);
                            const var9_2 = DeceleratingMovement.method_3389(arg0 - var81, var79, var44, var23, var24);
                            (var1 as typeof var1 & { method_3377: (arg0: Float64Array<ArrayBuffer>) => void }).method_3377(var24);
                            (
                                vec3.method_23 as ((
                                    arg0: typeof var23,
                                    arg1: typeof var24,
                                    arg2: Float32Array<ArrayBufferLike>
                                ) => number[]) &
                                    typeof vec3.method_23
                            )(var23, var24, var4.field_3684);
                            if (var9_2) {
                                var43 = undefined;
                                var44 = undefined;
                                var83 = false;
                                if (var19 === CameraState.field_2924) {
                                    var19 = CameraState.field_2920;
                                }
                            }
                        } else {
                            if (var53 === CameraMovement.field_1906) {
                                (
                                    CameraMovement.method_1995 as ((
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
                                    ) => ReturnType<typeof CameraMovement.method_1995>) &
                                        typeof CameraMovement.method_1995
                                )(
                                    var1_2,
                                    var4.field_3684,
                                    var4.field_3685,
                                    (var4 as typeof var4 & { field_3686: number[] }).field_3686,
                                    var68,
                                    var66,
                                    var58,
                                    var59,
                                    var61,
                                    var63
                                );
                            }
                            if (var53 === CameraMovement.field_1907) {
                                (
                                    CameraMovement.method_1996 as ((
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
                                    ) => ReturnType<typeof CameraMovement.method_1996>) &
                                        typeof CameraMovement.method_1996
                                )(
                                    var1_2,
                                    var4.field_3684,
                                    var21,
                                    var4.field_3685,
                                    var4.field_3686,
                                    var68,
                                    var66,
                                    var58,
                                    var59,
                                    var61,
                                    var63
                                );
                            }
                            if (var53 === CameraMovement.field_1908) {
                                (
                                    CameraMovement.method_1997 as ((
                                        arg0: number,
                                        arg1: Float32Array<ArrayBufferLike>,
                                        arg2: typeof var21,
                                        arg3: Float32Array<ArrayBufferLike>,
                                        arg4: Float32Array<ArrayBufferLike>,
                                        arg5: typeof var70,
                                        arg6: number,
                                        arg7: number,
                                        arg8: number
                                    ) => ReturnType<typeof CameraMovement.method_1997>) &
                                        typeof CameraMovement.method_1997
                                )(var1_2, var4.field_3684, var21, var4.field_3685, var4.field_3686, var70, var72, var61, var65);
                            }
                        }
                    }
                }
            }
            if (var3 !== undefined) {
                if (var3.method_3385 !== undefined) {
                    (
                        var3.method_3385 as ((
                            arg0: typeof arg1,
                            arg1_2: typeof arg2,
                            arg2_2: boolean,
                            arg3: boolean
                        ) => ReturnType<typeof var3.method_3385>) &
                            typeof var3.method_3385
                    )(arg1, arg2, var52, var51);
                }
                if (var19 === CameraState.field_2922 || (var3 as typeof var3 & { method_2283: unknown }).method_2283 !== undefined) {
                    (
                        var3 as typeof var3 & {
                            method_87: (arg0: number, arg1: Float32Array<ArrayBufferLike>, arg2: Float32Array<ArrayBufferLike>) => void;
                        }
                    ).method_87(var1_2, var67, var69);
                    if ((var3 as typeof var3 & { method_3375: () => unknown }).method_3375()) {
                        var45 = true;
                    }
                } else {
                    method_7939();
                    const var10_2: {
                        // 854 obf: bootstrap._cbv
                        field_3687: number[];
                        // 854 obf: bootstrap._fbb
                        field_3688: number[];
                        // 854 obf: bootstrap._dvm
                        field_3686: number[];
                    } = (
                        var3.method_3384 as ((
                            arg0: number
                        ) => { field_3687: Float32Array; field_3688: Float32Array; field_3686: Float32Array } | undefined) &
                            typeof var3.method_3384
                    )(method_7936()) as ReturnType<typeof var3.method_3384> & {
                        // 854 obf: bootstrap._cbv
                        field_3687: number[];
                        // 854 obf: bootstrap._fbb
                        field_3688: number[];
                        // 854 obf: bootstrap._dvm
                        field_3686: number[];
                    };
                    if (var10_2 !== undefined) {
                        if (var19 === CameraState.field_2921) {
                            LegacyCameraMovement.method_3399(var1_2, var10_2.field_3687, var10_2.field_3688, var75, var77);
                        } else if (var19 === CameraState.field_2924 || var83) {
                            var3.method_828(var23);
                            (var3.method_3383 as ((arg0: typeof var24) => void) & typeof var3.method_3383)(var24);
                            const var11_2 = DeceleratingMovement.method_3389(arg0 - var82, var80, var43, var23, var24);
                            (var3 as typeof var3 & { method_3393: (arg0: Float64Array<ArrayBuffer>) => void }).method_3393(var24);
                            (var3 as typeof var3 & { method_2363: (arg0: Float32Array<ArrayBuffer>) => void }).method_2363(var21);
                            quat4.method_40(var21, var24);
                            (
                                vec3.method_23 as ((arg0: typeof var23, arg1: typeof var24, arg2: number[]) => number[]) &
                                    typeof vec3.method_23
                            )(var23, var24, var10_2.field_3687);
                            if (var11_2) {
                                var43 = undefined;
                                var44 = undefined;
                                var83 = false;
                                if (var19 === CameraState.field_2924) {
                                    var19 = CameraState.field_2920;
                                }
                            }
                        } else {
                            if (var53 === CameraMovement.field_1906) {
                                (
                                    CameraMovement.method_1995 as ((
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
                                    ) => ReturnType<typeof CameraMovement.method_1995>) &
                                        typeof CameraMovement.method_1995
                                )(
                                    var1_2,
                                    var10_2.field_3687,
                                    var10_2.field_3688,
                                    var10_2.field_3686,
                                    var69,
                                    var67,
                                    var58,
                                    var59,
                                    var61,
                                    var63
                                );
                            }
                            if (var53 === CameraMovement.field_1907) {
                                (
                                    CameraMovement.method_1996 as ((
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
                                    ) => ReturnType<typeof CameraMovement.method_1996>) &
                                        typeof CameraMovement.method_1996
                                )(
                                    var1_2,
                                    var10_2.field_3687,
                                    var21,
                                    var10_2.field_3688,
                                    var10_2.field_3686,
                                    var69,
                                    var67,
                                    var58,
                                    var59,
                                    var61,
                                    var63
                                );
                            }
                            if (var53 === CameraMovement.field_1908) {
                                (
                                    CameraMovement.method_1997 as ((
                                        arg0: number,
                                        arg1: number[],
                                        arg2: typeof var21,
                                        arg3: unknown,
                                        arg4: unknown,
                                        arg5: typeof var71,
                                        arg6: number,
                                        arg7: number,
                                        arg8: number
                                    ) => ReturnType<typeof CameraMovement.method_1997>) &
                                        typeof CameraMovement.method_1997
                                )(var1_2, var10_2.field_3687, var21, var10_2.field_3688, var10_2.field_3686, var71, var73, var61, var65);
                            }
                        }
                    }
                    if (var19 === CameraState.field_2920 || var19 === CameraState.field_2923 || var19 === CameraState.field_2924) {
                        var2 = arg3 - CameraHelpers.field_1873;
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
                        (var3 as typeof var3 & { method_3394: (arg0: Float32Array<ArrayBufferLike>) => void }).method_3394(var11);
                    }
                }
            }
            for (let var14 = 0; var14 < var46.length; var14++) {
                if (var46[var14] !== undefined) {
                    var46[var14].method_87(var1_2);
                }
            }
        };

        // 854 obf: bootstrap.bhi._kd
        this.ready = (): boolean => {
            return method_7937();
        };
        const var98 = this.ready;
        method_7937 = (): boolean => var1 !== undefined && var1.ready() && var3 !== undefined && var3.ready();

        this.method_1238 = (arg0: Float64Array): void => {
            if (!var1.ready() || !var3.ready()) {
                throw new Error('1365 ');
            }
            var1.method_2285(var23);
            var3.method_828(var24);
            vec3.normalize(
                (vec3.method_23 as ((arg0_2: typeof var23, arg1: typeof var24, arg2: typeof arg0) => number[]) & typeof vec3.method_23)(
                    var23,
                    var24,
                    arg0
                )
            );
        };
        const var99 = this.method_1238;

        // 854 obf: bootstrap.bhi._ksz
        this.method_1239 = (arg0: unknown): void => {
            if (!var3.ready()) {
                throw new Error('1366 ');
            }
            var3.method_828(arg0);
        };

        // 854 obf: bootstrap.bhi._kta
        this.method_2403 = (arg0: unknown): void => {
            if (!var3.ready()) {
                throw new Error('1367 ');
            }
            var3.method_3376(arg0);
        };

        // 854 obf: bootstrap.bhi._ktc
        this.method_3408 = (arg0: unknown): void => {
            if (!var3.ready()) {
                throw new Error('1368 ');
            }
            (var3 as typeof var3 & { method_3395: (arg0: unknown) => void }).method_3395(arg0);
        };

        // 854 obf: bootstrap.bhi._kte
        this.method_2404 = (arg0: unknown): void => {
            if (!var3.ready()) {
                throw new Error('1369 ');
            }
            (var3 as typeof var3 & { method_3393: (arg0: unknown) => void }).method_3393(arg0);
        };

        // 854 obf: bootstrap.bhi._ktf
        this.method_2359 = (arg0: Float32Array | Float64Array): void => {
            if (!var1.ready()) {
                throw new Error('1370 ');
            }
            var1.method_2285(arg0);
        };

        // 854 obf: bootstrap.bhi._kth
        this.method_2405 = (arg0: unknown): void => {
            if (!var1.ready()) {
                throw new Error('1371 ');
            }
            var1.method_2286(arg0);
        };

        // 854 obf: bootstrap.bhi._kti
        this.method_3409 = (arg0: unknown): void => {
            if (!var1.ready()) {
                throw new Error('1372 ');
            }
            (var1 as typeof var1 & { method_3377: (arg0: unknown) => void }).method_3377(arg0);
        };

        // 854 obf: bootstrap.bhi._ktk
        this.getViewMatrix = (arg0: number[] | Float32Array<ArrayBufferLike>): void => {
            if (!var1.ready() || !var3.ready()) {
                throw new Error('1373 ');
            }
            if (var38 === LookatMode.field_2910) {
                this.method_3410(arg0);
            } else {
                const var1_2 = var1.method_2287();
                var99(var23);
                quat4.method_705(var23, var1_2, var21);
                quat4.method_40(var21, var32, var24);
                const var2 = Math.abs(
                    (vec3.method_28 as ((arg0: typeof var23, arg1: typeof var24) => number) & typeof vec3.method_28)(var23, var24)
                );
                if (var2 === 1) {
                    (vec3.set as ((arg0: typeof var33, arg1: typeof var24) => unknown[]) & typeof vec3.set)(var33, var24);
                }
                var3.method_828(var27);
                var1.method_2285(var26);
                mat4.method_54(var27, var26, var24, arg0);
            }
            mat4.scale(arg0, var30);
            for (let var3_2 = 0; var3_2 < var46.length; var3_2++) {
                if (var46[var3_2] !== undefined) {
                    var46[var3_2].apply(arg0);
                }
            }
            mat4.inverse(arg0);
        };

        // 854 obf: bootstrap.bhi._ktl
        this.method_3410 = (arg0: number[] | Float32Array<ArrayBufferLike>): void => {
            var3.method_828(var27);
            (var1 as typeof var1 & { method_3387: (arg0: Float64Array<ArrayBuffer>) => void }).method_3387(var27);
            if ((var1 as typeof var1 & { service: () => unknown }).service() && var2 === PositionMode.field_2905) {
                var3.method_2402(var28);
                var1.method_3380(var28.field_1468);
                var3.setDestination(var28);
            }

            quat4.method_38((var1 as typeof var1 & { method_3386: () => Float32Array<ArrayBufferLike> | number[] }).method_3386(), arg0);
            mat4.method_22(var29);
            (vec3.method_22 as ((arg0: typeof var23) => number[]) & typeof vec3.method_22)(var23);
            var3.method_828(var23);
            mat4.translate(var29, var23);

            mat4.method_24(var29, arg0, arg0);
        };

        // 854 obf: bootstrap.bhi._fam
        this.method_2363 = (arg0: number[] | Float32Array<ArrayBufferLike>, arg1?: unknown) => {
            if ((var3 as typeof var3 & { method_2363: unknown }).method_2363 === undefined) {
                quat4.set(var34, arg0);
                return;
            }
            (var3 as typeof var3 & { method_2363: (arg0: unknown, arg1: unknown) => void }).method_2363(arg0, arg1);
        };

        // 854 obf: bootstrap.bhi._fbe
        this.method_2402 = (arg0?: CoordFine) => {
            if (!var3.ready()) {
                throw new Error('1374 ');
            }
            if (arg0 === undefined) {
                arg0 = CoordFine();
            }
            var3.method_2402(arg0);
            return arg0;
        };

        // 854 obf: bootstrap.bhi._dvp
        this.method_3381 = (arg0?: CoordFine) => {
            if (!var1.ready()) {
                throw new Error('1375 ');
            }
            if (arg0 === undefined) {
                arg0 = CoordFine();
            }
            var1.method_3381(arg0);
            return arg0;
        };

        // 854 obf: bootstrap.bhi._fbj
        this.method_3334 = (arg0?: number[]): number => {
            if (!var98()) {
                return 0;
            }
            if ((var3 as typeof var3 & { method_3334: unknown }).method_3334 === undefined) {
                if (arg0 !== undefined) {
                    arg0[0] = 0;
                    arg0[1] = 0;
                }
                return 0;
            }
            return (var3 as typeof var3 & { method_3334: (arg0: number[]) => number }).method_3334(arg0!);
        };

        // 854 obf: bootstrap.bhi._ktm
        this.method_2392 = (arg0: number): void => {
            if (!var36) {
                throw new Error('1376 ');
            }
            if (var19 !== CameraState.field_2925) {
                throw new Error('1377 ');
            }
            var54 = arg0;
        };

        // 854 obf: bootstrap.bhi._kto
        this.method_2394 = (arg0: number): void => {
            if (!var36) {
                throw new Error('1378 ');
            }
            if (var19 !== CameraState.field_2925) {
                throw new Error('1379 ');
            }
            var56 = arg0;
        };

        // 854 obf: bootstrap.bhi._krm
        this.method_2408 = (arg0: number): void => {
            if (!var36) {
                throw new Error('1380 ');
            }
            if (var19 !== CameraState.field_2925) {
                throw new Error('1381 ');
            }
            var53 = arg0;
        };

        // 854 obf: bootstrap.bhi._ktp
        this.method_2391 = (arg0: unknown): void => {
            if (!var36 || !CameraMovement.method_1993(var53)) {
                throw new Error('1382 ');
            }
            if (var19 !== CameraState.field_2925) {
                throw new Error('1383 ');
            }
            vec3.set(arg0 as unknown[], var68);
        };

        // 854 obf: bootstrap.bhi._ktr
        this.method_2393 = (arg0: unknown): void => {
            if (!var36 || !CameraMovement.method_1993(var53)) {
                throw new Error('1384 ');
            }
            if (var19 !== CameraState.field_2925) {
                throw new Error('1385 ');
            }
            vec3.set(arg0 as unknown[], var69);
        };

        // 854 obf: bootstrap.bhi._ktt
        this.method_2395 = (arg0: unknown): void => {
            if (!var36 || !CameraMovement.method_1993(var53)) {
                throw new Error('1386 ');
            }
            if (var19 !== CameraState.field_2925) {
                throw new Error('1387 ');
            }
            vec3.set(arg0 as unknown[], var66);
        };

        // 854 obf: bootstrap.bhi._ktv
        this.method_2396 = (arg0: unknown): void => {
            if (!var36 || !CameraMovement.method_1993(var53)) {
                throw new Error('1388 ');
            }
            if (var19 !== CameraState.field_2925) {
                throw new Error('1389 ');
            }
            vec3.set(arg0 as unknown[], var67);
        };

        // 854 obf: bootstrap.bhi._ktx
        this.method_2409 = (arg0: unknown, arg1: number): void => {
            if (!var36 || CameraMovement.method_1993(var53)) {
                throw new Error('1390 ');
            }
            if (var19 !== CameraState.field_2925) {
                throw new Error('1391 ');
            }
            vec3.set(arg0 as unknown[], var70);
            vec3.set(arg0 as unknown[], var71);
            var72 = arg1;
            var73 = arg1;
        };

        // 854 obf: bootstrap.bhi._ktz
        this.method_2410 = (arg0: unknown, arg1: number): void => {
            if (!var36 || CameraMovement.method_1993(var53)) {
                throw new Error('1392 ');
            }
            if (var19 !== CameraState.field_2925) {
                throw new Error('1393 ');
            }
            vec3.set(arg0 as unknown[], var70);
            var72 = arg1;
        };

        // 854 obf: bootstrap.bhi._kub
        this.method_2411 = (arg0: unknown, arg1: number): void => {
            if (!var36 || CameraMovement.method_1993(var53)) {
                throw new Error('1394 ');
            }
            if (var19 !== CameraState.field_2925) {
                throw new Error('1395 ');
            }
            vec3.set(arg0 as unknown[], var71);
            var73 = arg1;
        };

        // 854 obf: bootstrap.bhi._kud
        this.method_2398 = (arg0: unknown): void => {
            if (!var36) {
                throw new Error('1396 ');
            }
            if (var19 !== CameraState.field_2925) {
                throw new Error('1397 ');
            }
            if (var1 === undefined) {
                throw new Error('1398 ');
            }
            (var1.method_3390 as ((arg0_2: typeof arg0) => void) & typeof var1.method_3390)(arg0);
        };

        // 854 obf: bootstrap.bhi._kue
        this.method_2401 = (arg0: unknown): void => {
            if (!var36) {
                throw new Error('1399 ');
            }
            if (var19 !== CameraState.field_2925) {
                throw new Error('1400 ');
            }
            if (var3 === undefined) {
                throw new Error('1401 ');
            }
            (var3.setDestination as ((arg0_2: typeof arg0) => void) & typeof var3.setDestination)(arg0);
        };

        // 854 obf: bootstrap.bhi._kl
        this.method_2288 = (arg0: Packet, arg1: number, arg2: unknown): void => {
            let var1_2: typeof Shake | typeof class_44;

            if (var19 !== CameraState.field_2925) {
                throw new Error('1402 ');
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
                const var6 = arg0.method_112();
                if (((var6 >> CameraUpdateFlags.field_2792) & 1) === 1) {
                    arg0.method_174(var66);
                }
                if (((var6 >> CameraUpdateFlags.field_2793) & 1) === 1) {
                    arg0.method_174(var67);
                }
                if (((var6 >> CameraUpdateFlags.field_2794) & 1) === 1) {
                    arg0.method_174(var68);
                }
                if (((var6 >> CameraUpdateFlags.field_2795) & 1) === 1) {
                    arg0.method_174(var69);
                }
                if (((var6 >> CameraUpdateFlags.field_2796) & 1) === 1) {
                    arg0.method_20();
                    arg0.method_20();
                }
                if (((var6 >> CameraUpdateFlags.field_2797) & 1) === 1) {
                    var94 = arg0.method_20() * 2;
                    var93 = arg0.method_20() * 2;
                }
                if (((var6 >> CameraUpdateFlags.field_2798) & 1) === 1) {
                    var37 = arg0.g1();
                }
                if (((var6 >> CameraUpdateFlags.field_2799) & 1) === 1) {
                    arg0.g3();
                    arg0.g1();
                }
                if (((var6 >> CameraUpdateFlags.field_2800) & 1) === 1) {
                    const var7 = arg0.g1();
                    var51 = (var7 & 1) === 1;
                    var52 = (var7 & 2) === 2;
                }
                if (((var6 >> CameraUpdateFlags.field_2801) & 1) === 1) {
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
                                    if (var46[var14_2].method_2354() === var11) {
                                        var46[var14_2].method_2288(arg0);
                                        var13_2 = false;
                                        break;
                                    }
                                }
                            }
                            if (var13_2) {
                                if (var12_2 === class_35.field_2725) {
                                    var1_2 = Shake;
                                }
                                if (var12_2 === class_35.field_2726) {
                                    var1_2 = class_44;
                                }
                                const var15_2 = (
                                    var1_2! as ((arg0: { field_2926: number; field_1519: Packet }) => unknown) & typeof var1_2
                                )({
                                    field_2926: var11,
                                    field_1519: arg0
                                });
                                (var47 as ((arg0: typeof var15_2) => void) & typeof var47)(var15_2);
                            }
                        }
                    }
                }
                if (((var6 >> CameraUpdateFlags.field_2802) & 1) === 1) {
                    var58 = arg0.method_112();
                    var59 = arg0.method_20();
                }
                if (((var6 >> CameraUpdateFlags.field_2803) & 1) === 1) {
                    var53 = arg0.g1();
                }
                if (((var6 >> CameraUpdateFlags.field_2804) & 1) === 1) {
                    arg0.method_174(var70);
                    arg0.method_174(var71);
                    var72 = arg0.method_20();
                    var73 = arg0.method_20();
                }
                if (((var6 >> CameraUpdateFlags.field_2805) & 1) === 1) {
                    var54 = arg0.method_20();
                }
                if (((var6 >> CameraUpdateFlags.field_2806) & 1) === 1) {
                    var56 = arg0.method_20();
                }
            }
            if (var1 !== undefined && ((var3_2 >> 5) & 1) === 1) {
                (var1.method_2288 as ((arg0_2: typeof arg0, arg1: typeof arg2) => void) & typeof var1.method_2288)(arg0, arg2);
            }
            if (var3 !== undefined && ((var3_2 >> 6) & 1) === 1) {
                (var3.method_2288 as ((arg0_2: typeof arg0, arg1: typeof arg2) => void) & typeof var3.method_2288)(arg0, arg2);
            }
            if (arg0.getPos() - var2_2 !== arg1) {
                throw new Error('1403 ');
            }
        };
        let var100 = 400;

        // 854 obf: bootstrap.bhi._kug
        this.method_3411 = (): number => {
            return var100;
        };

        // 854 obf: bootstrap.bhi._kuh
        this.method_3412 = (arg0: number): void => {
            var100 = arg0;
            var8 = [0, var100, var6];
            var7 = [0, var100, 0];
        };
        var6 = -4500;

        // 854 obf: bootstrap.bhi._kuj
        this.method_3413 = (): number => {
            return var6;
        };

        // 854 obf: bootstrap.bhi._kuk
        this.method_3414 = (arg0: number): void => {
            var6 = arg0;
            var8 = [0, var100, var6];
        };
        var7 = [0, var100, 0];
        var8 = [0, var100, var6];
        const var101 = quat4.create();
        quat4.method_705(var31, Math.PI / 4, var101);
        var9 = 256;
        var10 = 320;

        // 854 obf: bootstrap.bhi._kul
        this.method_2372 = (arg0: number, arg1: number): void => {
            var9 = arg0;
            var10 = arg1;
        };

        // 854 obf: bootstrap.bhi._kum
        this.method_2376 = (): number => {
            return var9;
        };

        // 854 obf: bootstrap.bhi._kuo
        this.method_2377 = (): number => {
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

        // 854 obf: bootstrap.bhi._kuq
        this.method_2367 = (): void => {
            method_7938(true, true);
        };

        // 854 obf: bootstrap.bhi._kus
        this.method_2368 = (): void => {
            method_7938(true, false);
        };

        // 854 obf: bootstrap.bhi._kuu
        this.method_2370 = (): void => {
            method_7938(false, true);
        };

        // 854 obf: bootstrap.bhi._kuw
        this.method_2369 = (): void => {
            method_7938(false, false);
        };
        let var105 = true;

        // 854 obf: bootstrap.bhi._kux
        this.method_3415 = (): boolean => {
            return var105;
        };

        // 854 obf: bootstrap.bhi._kuz
        this.method_3416 = (arg0: boolean): void => {
            var105 = arg0;
        };
        method_7938 = (arg0: boolean, arg1: boolean) => {
            if (!var36 || (var19 !== CameraState.field_2920 && var19 !== CameraState.field_2923)) {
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

        // 854 obf: bootstrap.bhi.rotate
        this.rotate = (arg0: number[] | Float32Array<ArrayBufferLike>) => {
            if (!var36 || !method_7937()) {
                return;
            }
            (var3 as typeof var3 & { method_2363: (arg0: Float32Array<ArrayBuffer>) => void }).method_2363(var21);
            quat4.method_24(arg0, var21, var21);
            (var3 as typeof var3 & { method_2362: (arg0: Float32Array<ArrayBuffer>) => void }).method_2362(var21);
        };

        // 854 obf: bootstrap.bhi._fao
        this.method_2362 = (arg0: unknown, arg1: unknown, arg2?: unknown) => {
            if (!var36 || (var19 !== CameraState.field_2920 && var19 !== CameraState.field_2923) || !method_7937()) {
                return;
            }
            (var3 as typeof var3 & { method_2362: (arg0: unknown, arg1: unknown, arg2: unknown) => void }).method_2362(arg0, arg1, arg2);
            var105 = true;
        };

        // 854 obf: bootstrap.bhi._kvb
        this.method_3417 = (
            arg0: {
                // 854 obf: bootstrap.node
                node: { field_1468: unknown };
            },
            arg1?: boolean
        ): void => {
            if (var19 === CameraState.field_2925) {
                throw new Error('1404 ');
            }
            if (arg1 !== undefined && arg1 && var42 !== undefined) {
                var1 = var42;
            } else if (var38 !== LookatMode.field_2906 || var1 === undefined || (var1 as typeof var1 & { method_3378: () => unknown }).method_3378() !== arg0) {
                if (var1 === undefined || var38 !== LookatMode.field_2906) {
                    var39(LookatMode.field_2906);
                    (vec3.set as ((arg0: typeof var7, arg1: typeof var23) => unknown[]) & typeof vec3.set)(var7, var23);
                } else {
                    (var1 as typeof var1 & { method_3377: (arg0: Float64Array<ArrayBuffer>) => void }).method_3377(var23);
                }
                (
                    var1 as typeof var1 & {
                        method_2407: (arg0: {
                            entity: {
                                // 854 obf: bootstrap.node
                                node: { field_1468: unknown };
                            };
                            field_3682: Float64Array<ArrayBuffer>;
                            field_3683: boolean;
                        }) => void;
                    }
                ).method_2407({
                    entity: arg0,
                    field_3682: var23,
                    field_3683: false
                });
            }

            if (arg1 !== undefined && arg1 && var41 !== undefined) {
                var3 = var41;
            } else if (var2 !== PositionMode.field_2906 || var3 === undefined || (var3 as typeof var3 & { method_3396: () => unknown }).method_3396() !== arg0) {
                if (var3 === undefined || var2 !== PositionMode.field_2906) {
                    var40(PositionMode.field_2906);
                    (vec3.set as ((arg0: typeof var8, arg1: typeof var23) => unknown[]) & typeof vec3.set)(var8, var23);
                    quat4.set(var101, var21);
                } else {
                    (var3 as typeof var3 & { method_3393: (arg0: Float64Array<ArrayBuffer>) => void }).method_3393(var23);
                    (var3 as typeof var3 & { method_2363: (arg0: Float32Array<ArrayBuffer>) => void }).method_2363(var21);
                }
                (
                    var3 as typeof var3 & {
                        method_2406: (arg0: {
                            entity: {
                                // 854 obf: bootstrap.node
                                node: { field_1468: unknown };
                            };
                            field_3682: Float64Array<ArrayBuffer>;
                            field_3692: Float32Array<ArrayBuffer>;
                            field_3683: boolean;
                            field_3693: number;
                        }) => void;
                    }
                ).method_2406({
                    entity: arg0,
                    field_3682: var23,
                    field_3692: var21,
                    field_3683: false,
                    field_3693: 200
                });
            }

            if (var19 !== CameraState.field_2923) {
                vec3.set(arg0.node.field_1468 as unknown[], var1.method_3379()!.field_3684);
                vec3.set(
                    arg0.node.field_1468 as unknown[],
                    (var3.method_3384() as ReturnType<typeof var3.method_3384> & { field_3687: unknown[] }).field_3687
                );
            }
            var41 = undefined;
            var42 = undefined;
            var19 = CameraState.field_2920;
        };
        const var106 = this.method_3417;

        // 854 obf: bootstrap.bhi._kve
        this.method_2364 = (
            arg0: {
                // 854 obf: bootstrap.node
                node: { field_1468: unknown };
            },
            arg1: number
        ): void => {
            if (var19 === CameraState.field_2925) {
                throw new Error('1405 ');
            }
            if (!method_7937()) {
                throw new Error('1406 ');
            }
            if (var43 === undefined) {
                var43 = new Float64Array(3);
            }
            if (var44 === undefined) {
                var44 = new Float64Array(3);
            }
            var3.method_828(var43);
            var1.method_2285(var44);
            var106(arg0, false);
            var81 = arg1;
            var82 = arg1;
            var79 = var78;
            var80 = var78;
            var49();
            var19 = CameraState.field_2923;
            var83 = true;
        };

        // 854 obf: bootstrap.bhi._kvf
        this.method_3418 = (arg0: unknown) => {
            if (var19 !== CameraState.field_2925 || var38 !== LookatMode.field_2906 || var2 !== PositionMode.field_2906) {
                return;
            }
            if ((var1 as typeof var1 & { method_3382: unknown }).method_3382 !== undefined) {
                (var1 as typeof var1 & { method_3382: (arg0: unknown) => void }).method_3382(arg0);
            }
            if ((var3 as typeof var3 & { method_3382: unknown }).method_3382 !== undefined) {
                (var3 as typeof var3 & { method_3382: (arg0: unknown) => void }).method_3382(arg0);
            }
        };
        method_7939 = () => {
            if ((var19 !== CameraState.field_2920 && var19 !== CameraState.field_2923) || !method_7937()) {
                return;
            }
            if (var13 !== 0) {
                quat4.method_705(var32, var13 / var102, var21);
                (var3 as typeof var3 & { method_3397: (arg0: number[] | Float32Array<ArrayBufferLike>) => void }).method_3397(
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
                (var3 as typeof var3 & { method_2363: (arg0: Float32Array<ArrayBuffer>) => void }).method_2363(var21);
                quat4.method_40(var21, var31, var23);
                quat4.method_705(var23, var12 / var102, var21);
                (var3 as typeof var3 & { method_3397: (arg0: number[] | Float32Array<ArrayBufferLike>) => void }).method_3397(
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
            // 854 obf: bootstrap.bhi._fau
            entity: unknown;
            // 854 obf: bootstrap.bhi._kvc
            field_3682: Float64Array;
            // 854 obf: bootstrap.bhi._kvd
            field_3692: Float32Array;
            // 854 obf: bootstrap.bhi._fav
            field_3683: unknown;
            // 854 obf: bootstrap.bhi._fax
            field_3693: unknown;
        };
        this.method_2406 = (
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
            quat4.method_705(var32, AngleConversion.method_1848(arg5), var21);
            quat4.method_40(var21, var31, var24);
            (vec3.method_25 as ((arg0: typeof var24) => number[]) & typeof vec3.method_25)(var24);
            quat4.method_705(var24, AngleConversion.method_1848(arg4), var22);
            quat4.method_24(var22, var21, var21);
            if (var2 !== PositionMode.field_2906) {
                var2 = PositionMode.field_2906;
                (var3 as typeof var3 | PositionEntity) = PositionEntity();
            }
            var107.entity = arg0;
            var107.field_3682 = var23;
            var107.field_3692 = var21;
            var107.field_3683 = arg6;
            var107.field_3693 = arg7;
            (
                var3 as typeof var3 & {
                    method_2406: (arg0: {
                        // 854 obf: bootstrap.bhi._fau
                        entity: unknown;
                        // 854 obf: bootstrap.bhi._kvc
                        field_3682: Float64Array;
                        // 854 obf: bootstrap.bhi._kvd
                        field_3692: Float32Array;
                        // 854 obf: bootstrap.bhi._fav
                        field_3683: unknown;
                        // 854 obf: bootstrap.bhi._fax
                        field_3693: unknown;
                    }) => void;
                }
            ).method_2406(var107);
        };
        const var108 = {} as {
            // 854 obf: bootstrap._fau
            entity: unknown;
            // 854 obf: bootstrap._kvc
            field_3682: Float64Array;
            // 854 obf: bootstrap._fav
            field_3683: unknown;
        };

        // 854 obf: bootstrap.bhi._ifu
        this.method_2407 = (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: unknown): void => {
            var23[0] = arg1;
            var23[1] = arg2;
            var23[2] = arg3;
            if (var38 !== LookatMode.field_2906) {
                var38 = LookatMode.field_2906;
                (var1 as typeof var1 | LookatEntity) = LookatEntity();
            }
            var108.entity = arg0;
            var108.field_3682 = var23;
            var108.field_3683 = arg4;
            (
                var1 as typeof var1 & {
                    method_2407: (arg0: {
                        // 854 obf: bootstrap._fau
                        entity: unknown;
                        // 854 obf: bootstrap._kvc
                        field_3682: Float64Array;
                        // 854 obf: bootstrap._fav
                        field_3683: unknown;
                    }) => void;
                }
            ).method_2407(var108);
        };

        // 854 obf: bootstrap.bhi.moveTo
        this.moveTo = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean, arg6: unknown): void => {
            if (var19 === CameraState.field_2925) {
                throw new Error('1407 ');
            }
            if (!method_7937()) {
                throw new Error('1408 ');
            }
            if (var19 === CameraState.field_2920) {
                if (var41 !== undefined) {
                }
                var41 = var3;
            }
            if (var2 !== PositionMode.field_2905) {
                var40(PositionMode.field_2905, arg5);
            }
            var24[0] = arg0;
            var24[1] = arg2;
            var24[2] = arg1;
            var3.setDestination(
                CoordFine({
                    field_1468: var24,
                    level: 0
                })
            );
            if (arg5 && arg4 >= CameraHelpers.field_1878) {
                (vec3.set as ((arg0: typeof var24, arg1: unknown[]) => unknown[]) & typeof vec3.set)(
                    var24,
                    (var3.method_3384() as ReturnType<typeof var3.method_3384> & { field_3687: unknown[] }).field_3687
                );
            } else {
                vec3.set(
                    arg6 as unknown[],
                    (var3.method_3384() as ReturnType<typeof var3.method_3384> & { field_3687: unknown[] }).field_3687
                );
            }
            var75 = arg3;
            var77 = arg4;
            var19 = CameraState.field_2921;
        };

        // 854 obf: bootstrap.bhi._kvh
        this.method_54 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean, arg6: unknown): void => {
            if (var19 === CameraState.field_2925) {
                throw new Error('1409 ');
            }
            if (!method_7937()) {
                throw new Error('1410 ');
            }
            if (var19 === CameraState.field_2920) {
                if (var42 !== undefined) {
                }
                var42 = var1;
            }
            if (var38 !== LookatMode.field_2905) {
                var39(LookatMode.field_2905, arg5);
            }
            var24[0] = arg0;
            var24[1] = arg2;
            var24[2] = arg1;
            var1.method_3390(
                CoordFine({
                    field_1468: var24,
                    level: 0
                })
            );
            if (arg4 >= CameraHelpers.field_1878) {
                vec3.set(var24, var1.method_3379()!.field_3684);
            } else {
                vec3.set(arg6 as unknown[], var1.method_3379()!.field_3684);
            }
            var74 = arg3;
            var76 = arg4;
            var19 = CameraState.field_2921;
        };

        // 854 obf: bootstrap.bhi._kvj
        this.method_2365 = (
            arg0: {
                // 854 obf: bootstrap.node
                node: { field_1468: unknown };
            },
            arg1: number,
            arg2?: number
        ): void => {
            if (var19 === CameraState.field_2925) {
                throw new Error('1411 ');
            }
            if (!method_7937()) {
                throw new Error('1412 ');
            }
            if (var43 === undefined) {
                var43 = new Float64Array(3);
            }
            if (var44 === undefined) {
                var44 = new Float64Array(3);
            }
            var3.method_828(var43);
            var1.method_2285(var44);
            var106(arg0, true);
            const var1_2 = var3.method_3384();
            const var2 = var1.method_3379();
            (vec3.set as ((arg0: typeof var43, arg1: unknown[]) => unknown[]) & typeof vec3.set)(
                var43,
                (var1_2 as typeof var1_2 & { field_3687: unknown[] }).field_3687
            );
            vec3.set(var44, var2!.field_3684);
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
            var19 = CameraState.field_2924;
        };

        // 854 obf: bootstrap.bhi._kvk
        this.method_3419 = (arg0: unknown, arg1: unknown, arg2: number, arg3?: number): void => {
            if (var19 !== CameraState.field_2925) {
                throw new Error('1413 ');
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

        // 854 obf: bootstrap.bhi._kvl
        this.method_2366 = (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown): void => {
            if (!method_7937()) {
                throw new Error('1414 ');
            }
            var20(CameraState.field_2922);
            var40(PositionMode.field_2909, true);
            var39(LookatMode.field_2909, true);
            (var3 as typeof var3 & { method_2282: (arg0: unknown, arg1: number) => void }).method_2282(arg0, 0);
            (var3 as typeof var3 & { method_2283: (arg0: unknown, arg1: unknown) => void }).method_2283(arg1, arg2);
            (var1 as typeof var1 & { method_2282: (arg0: unknown, arg1: number) => void }).method_2282(arg3, 0);
            (var1 as typeof var1 & { method_2283: (arg0: unknown, arg1: unknown) => void }).method_2283(arg4, arg5);
        };
        if (arg0 !== undefined && arg0.field_3694 !== undefined) {
            var19 = CameraState.field_2920;
        }
    }
}
