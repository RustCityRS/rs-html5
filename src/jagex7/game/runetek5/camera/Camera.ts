import type { Packet } from '../../../bytepacking/Packet';
import { MapConstants } from '../../../constants/MapConstants';
import { mat4 } from '../../../glMatrix/mat4';
import { quat4 } from '../../../glMatrix/quat4';
import { vec3 } from '../../../glMatrix/vec3';
import { CameraBase } from '../../../graphics/view/CameraBase';
import { AngleConversion } from '../../../math/conversion/AngleConversion';
import { class_51 } from '../../../unidentified/class_51';
import { class_120 } from '../../../unidentified/class_120';
import { class_82 } from '../../../unidentified/class_82';
import { class_126 } from '../../../unidentified/class_126';
import { class_122 } from '../../../unidentified/class_122';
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

// 831 obf: bootstrap.brq

// 831 obf: bootstrap.brq.a
// 831 obf: bootstrap.brq
export class Camera_ extends CameraBase {
    readonly method_3001: () => number;

    readonly method_3002: (arg0: number) => void;

    readonly method_2986: () => boolean;

    readonly method_2987: () => void;

    readonly method_2988: () => void;

    readonly method_3003: () => boolean;

    readonly method_3004: (arg0: boolean) => void;

    readonly method_3005: () => number;

    readonly method_1079: (arg0: number) => void;

    readonly method_3006: () => unknown;

    readonly method_2808: () => unknown;

    readonly method_3007: () => number;

    readonly method_3008: (arg0: number, arg1?: boolean) => void;

    readonly method_3009: () => number;

    readonly method_3010: (arg0: number, arg1?: boolean) => void;

    readonly method_3011: () => boolean;

    readonly method_2737: (arg0: {
        method_2389: () => number;
        method_1367: (arg0: number) => void;
        apply: (arg0: unknown) => void;
        method_2391: (arg0: Packet) => void;
    }) => void;

    readonly method_3012: (arg0: number) => void;

    readonly method_144;

    readonly method_3013: () => void;

    readonly method_3014: () => number;

    readonly method_3015: (arg0: boolean, arg1: boolean) => void;

    readonly method_3016: () => number;

    readonly method_3017: (arg0: number) => void;

    readonly method_3018: (arg0: number, arg1: number) => void;

    readonly method_3019: (arg0: number, arg1: number, arg2: number) => void;

    readonly method_3020: () => void;

    readonly method_3021: (arg0: number, arg1: number) => void;

    readonly method_3022: () => number;

    readonly method_3023: () => number;

    readonly method_3024: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

    readonly method_3025: () => { width: number; height: number };

    readonly method_3026: (arg0: number, arg1: number) => void;

    override readonly getFieldOfView;

    override readonly getAspectRatio;

    readonly getNear: () => number;

    readonly method_1413: (arg0: number) => void;

    readonly getDistanceForLOD: () => number;

    readonly method_3027: () => void;

    readonly method_3028: () => void;

    readonly method_1367: (arg0: number, arg1: unknown, arg2: unknown, arg3: number, arg4: number) => void;

    readonly ready: () => boolean;

    override readonly method_1277;

    override readonly method_1278;

    readonly method_3029: (arg0: unknown) => void;

    readonly method_3030: (arg0: unknown) => void;

    readonly method_3031: (arg0: unknown) => void;

    readonly method_2732: (arg0: Float32Array | Float64Array) => void;

    readonly method_3032: (arg0: unknown) => void;

    readonly method_3033: (arg0: unknown) => void;

    override readonly getViewMatrix;

    readonly method_3034;

    readonly method_2991;

    readonly method_1784: (arg0?: CoordFine) => CoordFine;

    readonly method_2971: (arg0?: CoordFine) => CoordFine;

    readonly method_2996: (arg0?: number[]) => number;

    readonly method_3035: (arg0: number) => void;

    readonly method_3036: (arg0: number) => void;

    readonly method_3037: (arg0: unknown) => void;

    readonly method_3038: (arg0: unknown) => void;

    readonly method_3039: (arg0: unknown) => void;

    readonly method_3040: (arg0: unknown) => void;

    readonly method_3041: (arg0: unknown, arg1: number) => void;

    readonly method_3042: (arg0: unknown, arg1: number) => void;

    readonly method_3043: (arg0: unknown, arg1: number) => void;

    readonly method_3044: (arg0: unknown) => void;

    readonly method_3045: (arg0: unknown) => void;

    readonly method_2391: (arg0: Packet, arg1: number, arg2: unknown) => void;

    readonly method_3046: () => number;

    readonly method_3047: (arg0: number) => void;

    readonly method_3048: () => number;

    readonly method_3049: (arg0: number) => void;

    readonly method_3050: (arg0: number, arg1: number) => void;

    readonly method_3051: () => number;

    readonly method_3052: () => number;

    readonly method_3053: () => void;

    readonly method_3054: () => void;

    readonly method_3055: () => void;

    readonly method_3056: () => void;

    readonly method_3057: () => boolean;

    readonly method_3058: (arg0: boolean) => void;

    readonly rotate;

    readonly method_2735: (arg0: unknown, arg1: unknown, arg2?: unknown) => void;

    readonly method_3059: (
        arg0: {
            // 831 obf: bootstrap.node
            node: { field_1920: unknown };
        },
        arg1?: boolean
    ) => void;

    readonly method_3060: (
        arg0: {
            // 831 obf: bootstrap.node
            node: { field_1920: unknown };
        },
        arg1: number
    ) => void;

    readonly method_3061: (arg0: unknown) => void;

    readonly method_2993: (
        arg0: unknown,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: unknown,
        arg7: unknown
    ) => void;

    readonly method_2967: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: unknown) => void;

    readonly moveTo: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean, arg6: unknown) => void;

    readonly method_381: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean, arg6: unknown) => void;

    readonly method_2736: (
        arg0: {
            // 831 obf: bootstrap.node
            node: { field_1920: unknown };
        },
        arg1: number,
        arg2?: number
    ) => void;

    readonly method_3062: (arg0: unknown, arg1: unknown, arg2: number, arg3?: number) => void;

    readonly method_3063: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown) => void;

    // 831 obf: bootstrap.brq.<init>
    constructor(arg0?: {
        // 831 obf: bootstrap._lsx
        field_3533: boolean;
    }) {
        let var1: LookatPoint;
        let var2: number;
        let var3: PositionPoint;
        let var4: boolean;
        let method_7910: () => boolean;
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
        let method_7911: (arg0: boolean, arg1: boolean) => void;
        let method_7912: () => void;

        super();
        let var19: number = CameraState.field_3521;

        // 831 obf: bootstrap.brq._ksl
        this.method_3001 = (): number => {
            return var19;
        };

        // 831 obf: bootstrap.brq._ksn
        this.method_3002 = (arg0: number): void => {
            if (var19 === CameraState.field_3521) {
                if (arg0 !== CameraState.field_3521) {
                    throw new Error('357 ' + arg0);
                }
            } else {
                if (arg0 === CameraState.field_3521) {
                    throw new Error('358 ');
                }
                var19 = arg0;
            }
        };
        const var20 = this.method_3002;
        const var21 = quat4.create();
        const var22 = quat4.create();
        const var23 = new Float64Array(3);
        const var24 = new Float64Array(3);
        const var25 = new Float64Array(3);
        const var26 = new Float64Array(3);
        const var27 = new Float64Array(3);
        const var28 = CoordFine();
        const var29 = mat4.method_168();
        const var30 = new Float32Array([1, 1, -1]);
        const var31 = [1, 0, 0];
        const var32 = [0, 1, 0];
        const var33 = [0, 0, 1];
        const var34 = [0, 0, 0, 1];
        const var35 = [CameraMovement.field_3511, 0, 0];

        // 831 obf: bootstrap.brq._fde
        this.method_2986 = (): boolean => {
            return var2 === PositionMode.field_2130 && (var3 as typeof var3 & { method_2986: () => boolean }).method_2986();
        };

        // 831 obf: bootstrap.brq._fdf
        this.method_2987 = () => {
            if (var2 !== PositionMode.field_2130) {
                return;
            }
            (var3 as typeof var3 & { method_2987: () => void }).method_2987();
            CameraHelpers.method_2728(256, 0, 0, var21);
            (var3 as typeof var3 & { method_2735: (arg0: Float32Array<ArrayBuffer>) => void }).method_2735(var21);
        };

        // 831 obf: bootstrap.brq._fdh
        this.method_2988 = () => {
            if (var2 !== PositionMode.field_2130) {
                return;
            }
            (var3 as typeof var3 & { method_2988: () => void }).method_2988();
        };
        let var36 = true;

        // 831 obf: bootstrap.brq._kso
        this.method_3003 = (): boolean => {
            return var36;
        };

        // 831 obf: bootstrap.brq._ksp
        this.method_3004 = (arg0: boolean): void => {
            var36 = arg0;
        };
        let var37: number = class_126.field_3530;

        // 831 obf: bootstrap.brq._ksq
        this.method_3005 = (): number => {
            return var37;
        };

        // 831 obf: bootstrap.brq._ksr
        this.method_1079 = (arg0: number): void => {
            if (arg0 !== class_126.field_3530) {
                throw new Error('359 ');
            }
            var37 = arg0;
        };

        // 831 obf: bootstrap.brq._kss
        this.method_3006 = () => {
            return var1;
        };

        // 831 obf: bootstrap.brq._ksu
        this.method_2808 = () => {
            return var3;
        };
        let var38: number;

        // 831 obf: bootstrap.brq._ksv
        this.method_3007 = (): number => {
            return var38;
        };

        // 831 obf: bootstrap.brq._ksw
        this.method_3008 = (arg0: number, arg1?: boolean): void => {
            if (!arg1 && !var36) {
                throw new Error('360 ');
            }
            const selector = arg0;
            if (selector === LookatMode.field_3420) {
                var1 = new LookatPoint();
            } else if (selector === LookatMode.field_2130) {
                (var1 as typeof var1 | LookatEntity) = LookatEntity();
            } else if (selector === LookatMode.field_3421) {
                (var1 as typeof var1 | class_122) = new class_122({ field_3515: SplineMovement.field_3513 });
            } else if (selector === LookatMode.field_3422) {
                (var1 as typeof var1 | LookatOrientation) = new LookatOrientation();
            } else if (selector === LookatMode.field_3423) {
                (var1 as typeof var1 | class_122) = new class_122({ field_3515: SplineMovement.field_3512 });
            } else if (selector === LookatMode._not) {
                (var1 as typeof var1 | LookatSplineMatchPosition) = new LookatSplineMatchPosition();
            } else if (selector === LookatMode.field_3424) {
                (var1 as typeof var1 | class_122) = new class_122({ field_3515: SplineMovement.field_3514 });
            } else {
                throw new Error('361 ' + arg0);
            }
            var38 = arg0;
        };
        const var39 = this.method_3008;

        // 831 obf: bootstrap.brq._ksx
        this.method_3009 = (): number => {
            return var2;
        };

        // 831 obf: bootstrap.brq._ksy
        this.method_3010 = (arg0: number, arg1?: boolean): void => {
            if (!arg1 && !var36) {
                throw new Error('362 ');
            }
            const selector2 = arg0;
            if (selector2 === PositionMode.field_3420) {
                var3 = new PositionPoint();
            } else if (selector2 === PositionMode.field_2130) {
                (var3 as typeof var3 | PositionEntity) = PositionEntity();
            } else if (selector2 === PositionMode.field_3421) {
                (var3 as typeof var3 | class_82) = new class_82({ field_3515: SplineMovement.field_3513 });
            } else if (selector2 === PositionMode.field_3423) {
                (var3 as typeof var3 | class_82) = new class_82({ field_3515: SplineMovement.field_3512 });
            } else if (selector2 === PositionMode.field_3424) {
                (var3 as typeof var3 | class_82) = new class_82({ field_3515: SplineMovement.field_3514 });
            } else {
                throw new Error('363 ' + arg0);
            }
            var2 = arg0;
        };
        const var40 = this.method_3010;
        let var41: typeof var3 | undefined = undefined;
        let var42: typeof var1 | undefined = undefined;
        let var43: Float64Array | Float32Array | undefined = undefined;
        let var44: Float64Array | Float32Array | undefined = undefined;
        let var45 = false;
        this.method_3011 = (): boolean => {
            const var1 = var45;
            var45 = false;
            return var1;
        };
        const var46: {
            method_1367: (arg0: number) => void;
            apply: (arg0: unknown) => void;
            method_2389: () => number;
            method_2391: (arg0: Packet) => void;
        }[] = [];
        this.method_2737 = (arg0): void => {
            var46[arg0.method_2389()] = arg0;
        };
        const var47 = this.method_2737;
        this.method_3012 = (arg0: number): void => {
            delete var46[arg0];
        };
        const var48 = this.method_3012;

        // 831 obf: bootstrap.brq._kte
        this.method_144 = (arg0: number) => {
            return var46[arg0];
        };

        // 831 obf: bootstrap.brq._ktf
        this.method_3013 = (): void => {
            var46.length = 0;
        };
        const var49 = this.method_3013;
        let var50 = 0;
        this.method_3014 = (): number => {
            var50++;
            if (var50 === 126) {
                var50 = 0;
            }
            return var50;
        };
        let var51 = true;
        let var52 = true;
        this.method_3015 = (arg0: boolean, arg1: boolean): void => {
            var51 = arg0;
            var52 = arg1;
        };
        let var53 = CameraMovement.field_3509;

        // 831 obf: bootstrap.brq._ktj
        this.method_3016 = (): number => {
            return var53;
        };

        // 831 obf: bootstrap.brq._ktk
        this.method_3017 = (arg0: number): void => {
            var53 = arg0;
        };
        let var54 = 0.05;
        const method_7908 = () => {
            if (var19 === CameraState.field_3521) {
                return var54;
            } else {
                return 1;
            }
        };
        let var56 = 0.05;
        const method_7909 = () => {
            if (var19 === CameraState.field_3521) {
                return var56;
            } else {
                return 1;
            }
        };
        let var58 = 0;
        let var59 = 1;
        this.method_3018 = (arg0: number, arg1: number): void => {
            var58 = arg0;
            var59 = arg1;
        };
        const var60 = 10 * MapConstants.field_912;
        let var61 = var60;
        const var62 = 10;
        let var63 = var62;
        const var64 = 1;
        let var65 = var64;

        // 831 obf: bootstrap.brq._kto
        this.method_3019 = (arg0: number, arg1: number, arg2: number): void => {
            var61 = arg0;
            var63 = arg1;
            var65 = arg2;
        };

        // 831 obf: bootstrap.brq._ktp
        this.method_3020 = (): void => {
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
        let var84 = CameraHelpers.field_3188;
        let var85 = CameraHelpers.field_3188;

        // 831 obf: bootstrap.brq._ktr
        this.method_3021 = (arg0: number, arg1: number): void => {
            var84 = arg0;
            var85 = arg1;
        };

        // 831 obf: bootstrap.brq._kts
        this.method_3022 = (): number => {
            return var84;
        };

        // 831 obf: bootstrap.brq._ktu
        this.method_3023 = (): number => {
            return var85;
        };
        let var86 = CameraHelpers.field_3188;
        let var87 = CameraHelpers.field_3189;
        let var88: number | undefined;
        let var89: number | undefined;
        let var90: number | undefined;
        let var91: number | undefined;
        this.method_3024 = (arg0: number, arg1: number, arg2: number, arg3: number): void => {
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
        this.method_3025 = () => var92;
        let var93 = (2 * CameraHelpers.field_3188 * Math.PI) / 180;
        let var94 = (2 * CameraHelpers.field_3189 * Math.PI) / 180;

        // 831 obf: bootstrap.brq._ktz
        this.method_3026 = (arg0: number, arg1: number): void => {
            var93 = arg0;
            var94 = arg1;
        };

        // 831 obf: bootstrap.brq._kub
        this.getFieldOfView = () => {
            if (var19 === CameraState.field_3521) {
                return (var93 * 180) / Math.PI;
            } else {
                return var86;
            }
        };

        // 831 obf: bootstrap.brq._kud
        this.getAspectRatio = () => {
            if (var19 === CameraState.field_3521) {
                return Math.tan(var94 / 4) / Math.tan(var93 / 4);
            } else {
                return var87 / var86;
            }
        };
        let var95 = CameraHelpers.field_3192;

        // 831 obf: bootstrap.brq._kue
        this.getNear = (): number => {
            return var95;
        };

        // 831 obf: bootstrap.brq._kuf
        this.method_1413 = (arg0: number): void => {
            var95 = arg0;
            if (var95 < 1) {
                var95 = CameraHelpers.field_3192;
            }
            var4 = true;
        };
        let var96: number;
        var4 = true;

        // 831 obf: bootstrap.brq._kug
        this.getDistanceForLOD = (): number => {
            if (var4) {
                var96 = LODConstants.getDistanceForLOD();
                var96 = Math.min(var96, var95 * CameraHelpers.field_3193 + MapConstants.field_912 / 2);
                var4 = false;
            }
            return var96;
        };

        // 831 obf: bootstrap.brq._kui
        this.method_3027 = (): void => {
            var4 = true;
        };
        let var97 = -1;

        // 831 obf: bootstrap.brq._kuk
        this.method_3028 = (): void => {
            var97 = -1;
        };

        // 831 obf: bootstrap.brq._kc
        this.method_1367 = (arg0: number, arg1: unknown, arg2: unknown, arg3: number, arg4: number): void => {
            let var1_2: number;
            if (var97 === -1) {
                var1_2 = 1;
            } else {
                var1_2 = arg0 - var97;
            }
            var97 = arg0;
            let var2 = arg3 - CameraHelpers.field_3186;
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
            if (!method_7910()) {
                quat4.set(var34, var21);
            } else {
                var1.method_2969(var26);
                var3.method_942(var27);
                (vec3.method_187 as ((arg0: typeof var26, arg1: typeof var27, arg2: typeof var23) => number[]) & typeof vec3.method_187)(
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
                    ) + (vec3.method_189 as ((arg0: typeof var26, arg1: typeof var27) => number) & typeof vec3.method_189)(var26, var27);
                quat4.normalize(var21);
                if (quat4.method_611(var21) === 0) {
                    var21[3] = 1;
                }
            }
            if (var1 !== undefined) {
                if (var19 === CameraState.field_3518 || (var1 as typeof var1 & { method_2960: unknown }).method_2960 !== undefined) {
                    (
                        var1 as typeof var1 & {
                            method_1367: (arg0: number, arg1: Float32Array<ArrayBufferLike>, arg2: Float32Array<ArrayBufferLike>) => void;
                        }
                    ).method_1367(var1_2, var66, var68);
                } else {
                    const var4 = var1.method_2968();
                    if (var4 !== undefined) {
                        if (var19 === CameraState.field_3517) {
                            if (var3 !== undefined) {
                                const var5_2: {
                                    // 831 obf: bootstrap._cct
                                    field_2174: number[];
                                    // 831 obf: bootstrap._feb
                                    field_3527: number[];
                                    // 831 obf: bootstrap._dyc
                                    field_3526: number[];
                                } = (
                                    var3.method_2976 as ((
                                        arg0: number
                                    ) => { field_2174: Float32Array; field_3527: Float32Array; field_3526: Float32Array } | undefined) &
                                        typeof var3.method_2976
                                )(method_7909()) as ReturnType<typeof var3.method_2976> & {
                                    // 831 obf: bootstrap._cct
                                    field_2174: number[];
                                    // 831 obf: bootstrap._feb
                                    field_3527: number[];
                                    // 831 obf: bootstrap._dyc
                                    field_3526: number[];
                                };
                                if (var5_2 !== undefined) {
                                    LegacyCameraMovement.method_2941(
                                        var1_2,
                                        var5_2.field_2174,
                                        var4.field_3524 as typeof var4.field_3524 & number[],
                                        (var4 as typeof var4 & { field_3525: number[] }).field_3525,
                                        var74,
                                        var76
                                    );
                                }
                                (
                                    vec3.method_184 as ((arg0: number[], arg1: number[], arg2: typeof var23) => number[]) &
                                        typeof vec3.method_184
                                )(var4.field_3524 as typeof var4.field_3524 & number[], var5_2.field_2174, var23);
                                let var6_2 = -var23[1];
                                const var7 = Math.sqrt(var23[0] * var23[0] + var23[2] * var23[2]);
                                const var8_2 = Math.atan(var6_2 / var7);
                                if (var8_2 < CameraHelpers.field_3184) {
                                    var6_2 = Math.tan(CameraHelpers.field_3184) * var7;
                                    var4.field_3524[1] = var5_2.field_2174[1] - var6_2;
                                } else if (var8_2 > CameraHelpers.field_3185) {
                                    if (var7 === 0) {
                                        var4.field_3524[2] =
                                            var5_2.field_2174[2] + var6_2 * Math.tan(Math.PI / 2 - CameraHelpers.field_3185);
                                    } else {
                                        var6_2 = Math.tan(CameraHelpers.field_3185) * var7;
                                        var4.field_3524[1] = var5_2.field_2174[1] - var6_2;
                                    }
                                }
                            }
                        } else if (var19 === CameraState.field_3520 || var83) {
                            var1.method_2969(var23);
                            var1.method_2970(var24);
                            const var9_2 = DeceleratingMovement.method_2998(arg0 - var81, var79, var44, var23, var24);
                            (var1 as typeof var1 & { method_2964: (arg0: Float64Array<ArrayBuffer>) => void }).method_2964(var24);
                            (
                                vec3.method_184 as ((
                                    arg0: typeof var23,
                                    arg1: typeof var24,
                                    arg2: Float32Array<ArrayBufferLike>
                                ) => number[]) &
                                    typeof vec3.method_184
                            )(var23, var24, var4.field_3524);
                            if (var9_2) {
                                var43 = undefined;
                                var44 = undefined;
                                var83 = false;
                                if (var19 === CameraState.field_3520) {
                                    var19 = CameraState.field_3516;
                                }
                            }
                        } else {
                            if (var53 === CameraMovement.field_3508) {
                                (
                                    CameraMovement.method_2954 as ((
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
                                    ) => ReturnType<typeof CameraMovement.method_2954>) &
                                        typeof CameraMovement.method_2954
                                )(
                                    var1_2,
                                    var4.field_3524,
                                    var4.field_3525,
                                    (var4 as typeof var4 & { field_3526: number[] }).field_3526,
                                    var68,
                                    var66,
                                    var58,
                                    var59,
                                    var61,
                                    var63
                                );
                            }
                            if (var53 === CameraMovement.field_3509) {
                                (
                                    CameraMovement.method_2955 as ((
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
                                    ) => ReturnType<typeof CameraMovement.method_2955>) &
                                        typeof CameraMovement.method_2955
                                )(
                                    var1_2,
                                    var4.field_3524,
                                    var21,
                                    var4.field_3525,
                                    var4.field_3526,
                                    var68,
                                    var66,
                                    var58,
                                    var59,
                                    var61,
                                    var63
                                );
                            }
                            if (var53 === CameraMovement.field_3510) {
                                (
                                    CameraMovement.method_2956 as ((
                                        arg0: number,
                                        arg1: Float32Array<ArrayBufferLike>,
                                        arg2: typeof var21,
                                        arg3: Float32Array<ArrayBufferLike>,
                                        arg4: Float32Array<ArrayBufferLike>,
                                        arg5: typeof var70,
                                        arg6: number,
                                        arg7: number,
                                        arg8: number
                                    ) => ReturnType<typeof CameraMovement.method_2956>) &
                                        typeof CameraMovement.method_2956
                                )(var1_2, var4.field_3524, var21, var4.field_3525, var4.field_3526, var70, var72, var61, var65);
                            }
                        }
                    }
                }
            }
            if (var3 !== undefined) {
                if (var3.method_2977 !== undefined) {
                    (
                        var3.method_2977 as ((
                            arg0: typeof arg1,
                            arg1_2: typeof arg2,
                            arg2_2: boolean,
                            arg3: boolean
                        ) => ReturnType<typeof var3.method_2977>) &
                            typeof var3.method_2977
                    )(arg1, arg2, var52, var51);
                }
                if (var19 === CameraState.field_3518 || (var3 as typeof var3 & { method_2960: unknown }).method_2960 !== undefined) {
                    (
                        var3 as typeof var3 & {
                            method_1367: (arg0: number, arg1: Float32Array<ArrayBufferLike>, arg2: Float32Array<ArrayBufferLike>) => void;
                        }
                    ).method_1367(var1_2, var67, var69);
                    if ((var3 as typeof var3 & { method_2962: () => unknown }).method_2962()) {
                        var45 = true;
                    }
                } else {
                    method_7912();
                    const var10_2: {
                        // 831 obf: bootstrap._cct
                        field_2174: number[];
                        // 831 obf: bootstrap._feb
                        field_3527: number[];
                        // 831 obf: bootstrap._dyc
                        field_3526: number[];
                    } = (
                        var3.method_2976 as ((
                            arg0: number
                        ) => { field_2174: Float32Array; field_3527: Float32Array; field_3526: Float32Array } | undefined) &
                            typeof var3.method_2976
                    )(method_7909()) as ReturnType<typeof var3.method_2976> & {
                        // 831 obf: bootstrap._cct
                        field_2174: number[];
                        // 831 obf: bootstrap._feb
                        field_3527: number[];
                        // 831 obf: bootstrap._dyc
                        field_3526: number[];
                    };
                    if (var10_2 !== undefined) {
                        if (var19 === CameraState.field_3517) {
                            LegacyCameraMovement.method_2940(var1_2, var10_2.field_2174, var10_2.field_3527, var75, var77);
                        } else if (var19 === CameraState.field_3520 || var83) {
                            var3.method_942(var23);
                            (var3.method_2974 as ((arg0: typeof var24) => void) & typeof var3.method_2974)(var24);
                            const var11_2 = DeceleratingMovement.method_2998(arg0 - var82, var80, var43, var23, var24);
                            (var3 as typeof var3 & { method_2989: (arg0: Float64Array<ArrayBuffer>) => void }).method_2989(var24);
                            (var3 as typeof var3 & { method_2991: (arg0: Float32Array<ArrayBuffer>) => void }).method_2991(var21);
                            quat4.method_368(var21, var24);
                            (
                                vec3.method_184 as ((arg0: typeof var23, arg1: typeof var24, arg2: number[]) => number[]) &
                                    typeof vec3.method_184
                            )(var23, var24, var10_2.field_2174);
                            if (var11_2) {
                                var43 = undefined;
                                var44 = undefined;
                                var83 = false;
                                if (var19 === CameraState.field_3520) {
                                    var19 = CameraState.field_3516;
                                }
                            }
                        } else {
                            if (var53 === CameraMovement.field_3508) {
                                (
                                    CameraMovement.method_2954 as ((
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
                                    ) => ReturnType<typeof CameraMovement.method_2954>) &
                                        typeof CameraMovement.method_2954
                                )(
                                    var1_2,
                                    var10_2.field_2174,
                                    var10_2.field_3527,
                                    var10_2.field_3526,
                                    var69,
                                    var67,
                                    var58,
                                    var59,
                                    var61,
                                    var63
                                );
                            }
                            if (var53 === CameraMovement.field_3509) {
                                (
                                    CameraMovement.method_2955 as ((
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
                                    ) => ReturnType<typeof CameraMovement.method_2955>) &
                                        typeof CameraMovement.method_2955
                                )(
                                    var1_2,
                                    var10_2.field_2174,
                                    var21,
                                    var10_2.field_3527,
                                    var10_2.field_3526,
                                    var69,
                                    var67,
                                    var58,
                                    var59,
                                    var61,
                                    var63
                                );
                            }
                            if (var53 === CameraMovement.field_3510) {
                                (
                                    CameraMovement.method_2956 as ((
                                        arg0: number,
                                        arg1: number[],
                                        arg2: typeof var21,
                                        arg3: unknown,
                                        arg4: unknown,
                                        arg5: typeof var71,
                                        arg6: number,
                                        arg7: number,
                                        arg8: number
                                    ) => ReturnType<typeof CameraMovement.method_2956>) &
                                        typeof CameraMovement.method_2956
                                )(var1_2, var10_2.field_2174, var21, var10_2.field_3527, var10_2.field_3526, var71, var73, var61, var65);
                            }
                        }
                    }
                    if (var19 === CameraState.field_3516 || var19 === CameraState.field_3519 || var19 === CameraState.field_3520) {
                        var2 = arg3 - CameraHelpers.field_3186;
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
                        (var3 as typeof var3 & { method_2990: (arg0: Float32Array<ArrayBufferLike>) => void }).method_2990(var11);
                    }
                }
            }
            for (let var14 = 0; var14 < var46.length; var14++) {
                if (var46[var14] !== undefined) {
                    var46[var14].method_1367(var1_2);
                }
            }
        };

        // 831 obf: bootstrap.brq._kb
        this.ready = (): boolean => {
            return method_7910();
        };
        const var98 = this.ready;
        method_7910 = (): boolean => var1 !== undefined && var1.ready() && var3 !== undefined && var3.ready();

        this.method_1277 = (arg0: Float64Array): void => {
            if (!var1.ready() || !var3.ready()) {
                throw new Error('364 ');
            }
            var1.method_2969(var23);
            var3.method_942(var24);
            vec3.normalize(
                (vec3.method_184 as ((arg0_2: typeof var23, arg1: typeof var24, arg2: typeof arg0) => number[]) & typeof vec3.method_184)(
                    var23,
                    var24,
                    arg0
                )
            );
        };
        const var99 = this.method_1277;

        // 831 obf: bootstrap.brq._kuw
        this.method_1278 = (arg0: unknown): void => {
            if (!var3.ready()) {
                throw new Error('365 ');
            }
            var3.method_942(arg0);
        };

        // 831 obf: bootstrap.brq._kuy
        this.method_3029 = (arg0: unknown): void => {
            if (!var3.ready()) {
                throw new Error('366 ');
            }
            var3.method_2963(arg0);
        };

        // 831 obf: bootstrap.brq._kuz
        this.method_3030 = (arg0: unknown): void => {
            if (!var3.ready()) {
                throw new Error('367 ');
            }
            (var3 as typeof var3 & { method_2992: (arg0: unknown) => void }).method_2992(arg0);
        };

        // 831 obf: bootstrap.brq._kva
        this.method_3031 = (arg0: unknown): void => {
            if (!var3.ready()) {
                throw new Error('368 ');
            }
            (var3 as typeof var3 & { method_2989: (arg0: unknown) => void }).method_2989(arg0);
        };

        // 831 obf: bootstrap.brq._kvc
        this.method_2732 = (arg0: Float32Array | Float64Array): void => {
            if (!var1.ready()) {
                throw new Error('369 ');
            }
            var1.method_2969(arg0);
        };

        // 831 obf: bootstrap.brq._kvd
        this.method_3032 = (arg0: unknown): void => {
            if (!var1.ready()) {
                throw new Error('370 ');
            }
            var1.method_2965(arg0);
        };

        // 831 obf: bootstrap.brq._kvf
        this.method_3033 = (arg0: unknown): void => {
            if (!var1.ready()) {
                throw new Error('371 ');
            }
            (var1 as typeof var1 & { method_2964: (arg0: unknown) => void }).method_2964(arg0);
        };

        // 831 obf: bootstrap.brq._kvg
        this.getViewMatrix = (arg0: number[] | Float32Array<ArrayBufferLike>): void => {
            if (!var1.ready() || !var3.ready()) {
                throw new Error('372 ');
            }
            if (var38 === LookatMode.field_3422) {
                this.method_3034(arg0);
            } else {
                const var1_2 = var1.method_2972();
                var99(var23);
                quat4.method_605(var23, var1_2, var21);
                quat4.method_368(var21, var32, var24);
                const var2 = Math.abs(
                    (vec3.method_189 as ((arg0: typeof var23, arg1: typeof var24) => number) & typeof vec3.method_189)(var23, var24)
                );
                if (var2 === 1) {
                    (vec3.set as ((arg0: typeof var33, arg1: typeof var24) => unknown[]) & typeof vec3.set)(var33, var24);
                }
                var3.method_942(var27);
                var1.method_2969(var26);
                mat4.method_381(var27, var26, var24, arg0);
            }
            mat4.scale(arg0, var30);
            for (let var3_2 = 0; var3_2 < var46.length; var3_2++) {
                if (var46[var3_2] !== undefined) {
                    var46[var3_2].apply(arg0);
                }
            }
            mat4.inverse(arg0);
        };

        // 831 obf: bootstrap.brq._kvh
        this.method_3034 = (arg0: number[] | Float32Array<ArrayBufferLike>): void => {
            var3.method_942(var27);
            (var1 as typeof var1 & { method_2981: (arg0: Float64Array<ArrayBuffer>) => void }).method_2981(var27);
            if ((var1 as typeof var1 & { service: () => unknown }).service() && var2 === PositionMode.field_3420) {
                var3.method_1784(var28);
                var1.method_2970(var28.field_1920);
                var3.setDestination(var28);
            }

            quat4.method_366((var1 as typeof var1 & { method_2978: () => Float32Array<ArrayBufferLike> | number[] }).method_2978(), arg0);
            mat4.method_168(var29);
            (vec3.method_168 as ((arg0: typeof var23) => number[]) & typeof vec3.method_168)(var23);
            var3.method_942(var23);
            mat4.translate(var29, var23);

            mat4.method_185(var29, arg0, arg0);
        };

        // 831 obf: bootstrap.brq._fdm
        this.method_2991 = (arg0: number[] | Float32Array<ArrayBufferLike>, arg1?: unknown) => {
            if ((var3 as typeof var3 & { method_2991: unknown }).method_2991 === undefined) {
                quat4.set(var34, arg0);
                return;
            }
            (var3 as typeof var3 & { method_2991: (arg0: unknown, arg1: unknown) => void }).method_2991(arg0, arg1);
        };

        // 831 obf: bootstrap.brq._fee
        this.method_1784 = (arg0?: CoordFine) => {
            if (!var3.ready()) {
                throw new Error('373 ');
            }
            if (arg0 === undefined) {
                arg0 = CoordFine();
            }
            var3.method_1784(arg0);
            return arg0;
        };

        // 831 obf: bootstrap.brq._dyf
        this.method_2971 = (arg0?: CoordFine) => {
            if (!var1.ready()) {
                throw new Error('374 ');
            }
            if (arg0 === undefined) {
                arg0 = CoordFine();
            }
            var1.method_2971(arg0);
            return arg0;
        };

        // 831 obf: bootstrap.brq._fej
        this.method_2996 = (arg0?: number[]): number => {
            if (!var98()) {
                return 0;
            }
            if ((var3 as typeof var3 & { method_2996: unknown }).method_2996 === undefined) {
                if (arg0 !== undefined) {
                    arg0[0] = 0;
                    arg0[1] = 0;
                }
                return 0;
            }
            return (var3 as typeof var3 & { method_2996: (arg0: number[]) => number }).method_2996(arg0!);
        };

        // 831 obf: bootstrap.brq._kvi
        this.method_3035 = (arg0: number): void => {
            if (!var36) {
                throw new Error('375 ');
            }
            if (var19 !== CameraState.field_3521) {
                throw new Error('376 ');
            }
            var54 = arg0;
        };

        // 831 obf: bootstrap.brq._kvj
        this.method_3036 = (arg0: number): void => {
            if (!var36) {
                throw new Error('377 ');
            }
            if (var19 !== CameraState.field_3521) {
                throw new Error('378 ');
            }
            var56 = arg0;
        };

        // 831 obf: bootstrap.brq._ktk
        this.method_3017 = (arg0: number): void => {
            if (!var36) {
                throw new Error('379 ');
            }
            if (var19 !== CameraState.field_3521) {
                throw new Error('380 ');
            }
            var53 = arg0;
        };

        // 831 obf: bootstrap.brq._kvl
        this.method_3037 = (arg0: unknown): void => {
            if (!var36 || !CameraMovement.method_2952(var53)) {
                throw new Error('381 ');
            }
            if (var19 !== CameraState.field_3521) {
                throw new Error('382 ');
            }
            vec3.set(arg0 as unknown[], var68);
        };

        // 831 obf: bootstrap.brq._kvn
        this.method_3038 = (arg0: unknown): void => {
            if (!var36 || !CameraMovement.method_2952(var53)) {
                throw new Error('383 ');
            }
            if (var19 !== CameraState.field_3521) {
                throw new Error('384 ');
            }
            vec3.set(arg0 as unknown[], var69);
        };

        // 831 obf: bootstrap.brq._kvo
        this.method_3039 = (arg0: unknown): void => {
            if (!var36 || !CameraMovement.method_2952(var53)) {
                throw new Error('385 ');
            }
            if (var19 !== CameraState.field_3521) {
                throw new Error('386 ');
            }
            vec3.set(arg0 as unknown[], var66);
        };

        // 831 obf: bootstrap.brq._kvq
        this.method_3040 = (arg0: unknown): void => {
            if (!var36 || !CameraMovement.method_2952(var53)) {
                throw new Error('387 ');
            }
            if (var19 !== CameraState.field_3521) {
                throw new Error('388 ');
            }
            vec3.set(arg0 as unknown[], var67);
        };

        // 831 obf: bootstrap.brq._kvr
        this.method_3041 = (arg0: unknown, arg1: number): void => {
            if (!var36 || CameraMovement.method_2952(var53)) {
                throw new Error('389 ');
            }
            if (var19 !== CameraState.field_3521) {
                throw new Error('390 ');
            }
            vec3.set(arg0 as unknown[], var70);
            vec3.set(arg0 as unknown[], var71);
            var72 = arg1;
            var73 = arg1;
        };

        // 831 obf: bootstrap.brq._kvs
        this.method_3042 = (arg0: unknown, arg1: number): void => {
            if (!var36 || CameraMovement.method_2952(var53)) {
                throw new Error('391 ');
            }
            if (var19 !== CameraState.field_3521) {
                throw new Error('392 ');
            }
            vec3.set(arg0 as unknown[], var70);
            var72 = arg1;
        };

        // 831 obf: bootstrap.brq._kvu
        this.method_3043 = (arg0: unknown, arg1: number): void => {
            if (!var36 || CameraMovement.method_2952(var53)) {
                throw new Error('393 ');
            }
            if (var19 !== CameraState.field_3521) {
                throw new Error('394 ');
            }
            vec3.set(arg0 as unknown[], var71);
            var73 = arg1;
        };

        // 831 obf: bootstrap.brq._kvw
        this.method_3044 = (arg0: unknown): void => {
            if (!var36) {
                throw new Error('395 ');
            }
            if (var19 !== CameraState.field_3521) {
                throw new Error('396 ');
            }
            if (var1 === undefined) {
                throw new Error('397 ');
            }
            (var1.method_2999 as ((arg0_2: typeof arg0) => void) & typeof var1.method_2999)(arg0);
        };

        // 831 obf: bootstrap.brq._kvy
        this.method_3045 = (arg0: unknown): void => {
            if (!var36) {
                throw new Error('398 ');
            }
            if (var19 !== CameraState.field_3521) {
                throw new Error('399 ');
            }
            if (var3 === undefined) {
                throw new Error('400 ');
            }
            (var3.setDestination as ((arg0_2: typeof arg0) => void) & typeof var3.setDestination)(arg0);
        };

        // 831 obf: bootstrap.brq._kj
        this.method_2391 = (arg0: Packet, arg1: number, arg2: unknown): void => {
            let var1_2: typeof Shake | typeof class_120;

            if (var19 !== CameraState.field_3521) {
                throw new Error('401 ');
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
                const var6 = arg0.method_226();
                if (((var6 >> CameraUpdateFlags.field_3026) & 1) === 1) {
                    arg0.method_240(var66);
                }
                if (((var6 >> CameraUpdateFlags.field_3027) & 1) === 1) {
                    arg0.method_240(var67);
                }
                if (((var6 >> CameraUpdateFlags.field_3028) & 1) === 1) {
                    arg0.method_240(var68);
                }
                if (((var6 >> CameraUpdateFlags.field_3029) & 1) === 1) {
                    arg0.method_240(var69);
                }
                if (((var6 >> CameraUpdateFlags.field_3030) & 1) === 1) {
                    arg0.method_182();
                    arg0.method_182();
                }
                if (((var6 >> CameraUpdateFlags.field_3031) & 1) === 1) {
                    var94 = arg0.method_182() * 2;
                    var93 = arg0.method_182() * 2;
                }
                if (((var6 >> CameraUpdateFlags.field_3032) & 1) === 1) {
                    var37 = arg0.g1();
                }
                if (((var6 >> CameraUpdateFlags.field_3033) & 1) === 1) {
                    arg0.g3();
                    arg0.g1();
                }
                if (((var6 >> CameraUpdateFlags.field_3034) & 1) === 1) {
                    const var7 = arg0.g1();
                    var51 = (var7 & 1) === 1;
                    var52 = (var7 & 2) === 2;
                }
                if (((var6 >> CameraUpdateFlags.field_3035) & 1) === 1) {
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
                                    if (var46[var14_2].method_2389() === var11) {
                                        var46[var14_2].method_2391(arg0);
                                        var13_2 = false;
                                        break;
                                    }
                                }
                            }
                            if (var13_2) {
                                if (var12_2 === class_51.field_2819) {
                                    var1_2 = Shake;
                                }
                                if (var12_2 === class_51.field_2820) {
                                    var1_2 = class_120;
                                }
                                const var15_2 = (
                                    var1_2! as ((arg0: { field_2821: number; field_1991: Packet }) => unknown) & typeof var1_2
                                )({
                                    field_2821: var11,
                                    field_1991: arg0
                                });
                                (var47 as ((arg0: typeof var15_2) => void) & typeof var47)(var15_2);
                            }
                        }
                    }
                }
                if (((var6 >> CameraUpdateFlags.field_3036) & 1) === 1) {
                    var58 = arg0.method_226();
                    var59 = arg0.method_182();
                }
                if (((var6 >> CameraUpdateFlags.field_3037) & 1) === 1) {
                    var53 = arg0.g1();
                }
                if (((var6 >> CameraUpdateFlags.field_3038) & 1) === 1) {
                    arg0.method_240(var70);
                    arg0.method_240(var71);
                    var72 = arg0.method_182();
                    var73 = arg0.method_182();
                }
                if (((var6 >> CameraUpdateFlags.field_3039) & 1) === 1) {
                    var54 = arg0.method_182();
                }
                if (((var6 >> CameraUpdateFlags.field_3040) & 1) === 1) {
                    var56 = arg0.method_182();
                }
            }
            if (var1 !== undefined && ((var3_2 >> 5) & 1) === 1) {
                (var1.method_2391 as ((arg0_2: typeof arg0, arg1: typeof arg2) => void) & typeof var1.method_2391)(arg0, arg2);
            }
            if (var3 !== undefined && ((var3_2 >> 6) & 1) === 1) {
                (var3.method_2391 as ((arg0_2: typeof arg0, arg1: typeof arg2) => void) & typeof var3.method_2391)(arg0, arg2);
            }
            if (arg0.getPos() - var2_2 !== arg1) {
                throw new Error('402 ');
            }
        };
        let var100 = 400;

        // 831 obf: bootstrap.brq._kvz
        this.method_3046 = (): number => {
            return var100;
        };

        // 831 obf: bootstrap.brq._kwb
        this.method_3047 = (arg0: number): void => {
            var100 = arg0;
            var8 = [0, var100, var6];
            var7 = [0, var100, 0];
        };
        var6 = -4500;

        // 831 obf: bootstrap.brq._kwc
        this.method_3048 = (): number => {
            return var6;
        };

        // 831 obf: bootstrap.brq._kwd
        this.method_3049 = (arg0: number): void => {
            var6 = arg0;
            var8 = [0, var100, var6];
        };
        var7 = [0, var100, 0];
        var8 = [0, var100, var6];
        const var101 = quat4.create();
        quat4.method_605(var31, Math.PI / 4, var101);
        var9 = 256;
        var10 = 320;

        // 831 obf: bootstrap.brq._kwe
        this.method_3050 = (arg0: number, arg1: number): void => {
            var9 = arg0;
            var10 = arg1;
        };

        // 831 obf: bootstrap.brq._kwf
        this.method_3051 = (): number => {
            return var9;
        };

        // 831 obf: bootstrap.brq._kwg
        this.method_3052 = (): number => {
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

        // 831 obf: bootstrap.brq._kwi
        this.method_3053 = (): void => {
            method_7911(true, true);
        };

        // 831 obf: bootstrap.brq._kwk
        this.method_3054 = (): void => {
            method_7911(true, false);
        };

        // 831 obf: bootstrap.brq._kwm
        this.method_3055 = (): void => {
            method_7911(false, true);
        };

        // 831 obf: bootstrap.brq._kwo
        this.method_3056 = (): void => {
            method_7911(false, false);
        };
        let var105 = true;

        // 831 obf: bootstrap.brq._kwp
        this.method_3057 = (): boolean => {
            return var105;
        };

        // 831 obf: bootstrap.brq._kwr
        this.method_3058 = (arg0: boolean): void => {
            var105 = arg0;
        };
        method_7911 = (arg0: boolean, arg1: boolean) => {
            if (!var36 || (var19 !== CameraState.field_3516 && var19 !== CameraState.field_3519)) {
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

        // 831 obf: bootstrap.brq.rotate
        this.rotate = (arg0: number[] | Float32Array<ArrayBufferLike>) => {
            if (!var36 || !method_7910()) {
                return;
            }
            (var3 as typeof var3 & { method_2991: (arg0: Float32Array<ArrayBuffer>) => void }).method_2991(var21);
            quat4.method_185(arg0, var21, var21);
            (var3 as typeof var3 & { method_2735: (arg0: Float32Array<ArrayBuffer>) => void }).method_2735(var21);
        };

        // 831 obf: bootstrap.brq._fdo
        this.method_2735 = (arg0: unknown, arg1: unknown, arg2?: unknown) => {
            if (!var36 || (var19 !== CameraState.field_3516 && var19 !== CameraState.field_3519) || !method_7910()) {
                return;
            }
            (var3 as typeof var3 & { method_2735: (arg0: unknown, arg1: unknown, arg2: unknown) => void }).method_2735(arg0, arg1, arg2);
            var105 = true;
        };

        // 831 obf: bootstrap.brq._kws
        this.method_3059 = (
            arg0: {
                // 831 obf: bootstrap.node
                node: { field_1920: unknown };
            },
            arg1?: boolean
        ): void => {
            if (var19 === CameraState.field_3521) {
                throw new Error('403 ');
            }
            if (arg1 !== undefined && arg1 && var42 !== undefined) {
                var1 = var42;
            } else if (var38 !== LookatMode.field_2130 || var1 === undefined || (var1 as typeof var1 & { method_2966: () => unknown }).method_2966() !== arg0) {
                if (var1 === undefined || var38 !== LookatMode.field_2130) {
                    var39(LookatMode.field_2130);
                    (vec3.set as ((arg0: typeof var7, arg1: typeof var23) => unknown[]) & typeof vec3.set)(var7, var23);
                } else {
                    (var1 as typeof var1 & { method_2964: (arg0: Float64Array<ArrayBuffer>) => void }).method_2964(var23);
                }
                (
                    var1 as typeof var1 & {
                        method_2967: (arg0: {
                            entity: {
                                // 831 obf: bootstrap.node
                                node: { field_1920: unknown };
                            };
                            field_3522: Float64Array<ArrayBuffer>;
                            field_3523: boolean;
                        }) => void;
                    }
                ).method_2967({
                    entity: arg0,
                    field_3522: var23,
                    field_3523: false
                });
            }

            if (arg1 !== undefined && arg1 && var41 !== undefined) {
                var3 = var41;
            } else if (var2 !== PositionMode.field_2130 || var3 === undefined || (var3 as typeof var3 & { method_2994: () => unknown }).method_2994() !== arg0) {
                if (var3 === undefined || var2 !== PositionMode.field_2130) {
                    var40(PositionMode.field_2130);
                    (vec3.set as ((arg0: typeof var8, arg1: typeof var23) => unknown[]) & typeof vec3.set)(var8, var23);
                    quat4.set(var101, var21);
                } else {
                    (var3 as typeof var3 & { method_2989: (arg0: Float64Array<ArrayBuffer>) => void }).method_2989(var23);
                    (var3 as typeof var3 & { method_2991: (arg0: Float32Array<ArrayBuffer>) => void }).method_2991(var21);
                }
                (
                    var3 as typeof var3 & {
                        method_2993: (arg0: {
                            entity: {
                                // 831 obf: bootstrap.node
                                node: { field_1920: unknown };
                            };
                            field_3522: Float64Array<ArrayBuffer>;
                            field_3528: Float32Array<ArrayBuffer>;
                            field_3523: boolean;
                            field_3529: number;
                        }) => void;
                    }
                ).method_2993({
                    entity: arg0,
                    field_3522: var23,
                    field_3528: var21,
                    field_3523: false,
                    field_3529: 200
                });
            }

            if (var19 !== CameraState.field_3519) {
                vec3.set(arg0.node.field_1920 as unknown[], var1.method_2968()!.field_3524);
                vec3.set(
                    arg0.node.field_1920 as unknown[],
                    (var3.method_2976() as ReturnType<typeof var3.method_2976> & { field_2174: unknown[] }).field_2174
                );
            }
            var41 = undefined;
            var42 = undefined;
            var19 = CameraState.field_3516;
        };
        const var106 = this.method_3059;

        // 831 obf: bootstrap.brq._kwx
        this.method_3060 = (
            arg0: {
                // 831 obf: bootstrap.node
                node: { field_1920: unknown };
            },
            arg1: number
        ): void => {
            if (var19 === CameraState.field_3521) {
                throw new Error('404 ');
            }
            if (!method_7910()) {
                throw new Error('405 ');
            }
            if (var43 === undefined) {
                var43 = new Float64Array(3);
            }
            if (var44 === undefined) {
                var44 = new Float64Array(3);
            }
            var3.method_942(var43);
            var1.method_2969(var44);
            var106(arg0, false);
            var81 = arg1;
            var82 = arg1;
            var79 = var78;
            var80 = var78;
            var49();
            var19 = CameraState.field_3519;
            var83 = true;
        };

        // 831 obf: bootstrap.brq._kwz
        this.method_3061 = (arg0: unknown) => {
            if (var19 !== CameraState.field_3521 || var38 !== LookatMode.field_2130 || var2 !== PositionMode.field_2130) {
                return;
            }
            if ((var1 as typeof var1 & { method_2973: unknown }).method_2973 !== undefined) {
                (var1 as typeof var1 & { method_2973: (arg0: unknown) => void }).method_2973(arg0);
            }
            if ((var3 as typeof var3 & { method_2973: unknown }).method_2973 !== undefined) {
                (var3 as typeof var3 & { method_2973: (arg0: unknown) => void }).method_2973(arg0);
            }
        };
        method_7912 = () => {
            if ((var19 !== CameraState.field_3516 && var19 !== CameraState.field_3519) || !method_7910()) {
                return;
            }
            if (var13 !== 0) {
                quat4.method_605(var32, var13 / var102, var21);
                (var3 as typeof var3 & { method_2995: (arg0: number[] | Float32Array<ArrayBufferLike>) => void }).method_2995(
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
                (var3 as typeof var3 & { method_2991: (arg0: Float32Array<ArrayBuffer>) => void }).method_2991(var21);
                quat4.method_368(var21, var31, var23);
                quat4.method_605(var23, var12 / var102, var21);
                (var3 as typeof var3 & { method_2995: (arg0: number[] | Float32Array<ArrayBufferLike>) => void }).method_2995(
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
            // 831 obf: bootstrap.brq._fdt
            entity: unknown;
            // 831 obf: bootstrap.brq._kwu
            field_3522: Float64Array;
            // 831 obf: bootstrap.brq._kwv
            field_3528: Float32Array;
            // 831 obf: bootstrap.brq._fdv
            field_3523: unknown;
            // 831 obf: bootstrap.brq._fdx
            field_3529: unknown;
        };
        this.method_2993 = (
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
            quat4.method_605(var32, AngleConversion.method_1630(arg5), var21);
            quat4.method_368(var21, var31, var24);
            (vec3.method_186 as ((arg0: typeof var24) => number[]) & typeof vec3.method_186)(var24);
            quat4.method_605(var24, AngleConversion.method_1630(arg4), var22);
            quat4.method_185(var22, var21, var21);
            if (var2 !== PositionMode.field_2130) {
                var2 = PositionMode.field_2130;
                (var3 as typeof var3 | PositionEntity) = PositionEntity();
            }
            var107.entity = arg0;
            var107.field_3522 = var23;
            var107.field_3528 = var21;
            var107.field_3523 = arg6;
            var107.field_3529 = arg7;
            (
                var3 as typeof var3 & {
                    method_2993: (arg0: {
                        // 831 obf: bootstrap.brq._fdt
                        entity: unknown;
                        // 831 obf: bootstrap.brq._kwu
                        field_3522: Float64Array;
                        // 831 obf: bootstrap.brq._kwv
                        field_3528: Float32Array;
                        // 831 obf: bootstrap.brq._fdv
                        field_3523: unknown;
                        // 831 obf: bootstrap.brq._fdx
                        field_3529: unknown;
                    }) => void;
                }
            ).method_2993(var107);
        };
        const var108 = {} as {
            // 831 obf: bootstrap._fdt
            entity: unknown;
            // 831 obf: bootstrap._kwu
            field_3522: Float64Array;
            // 831 obf: bootstrap._fdv
            field_3523: unknown;
        };

        // 831 obf: bootstrap.brq._ihp
        this.method_2967 = (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: unknown): void => {
            var23[0] = arg1;
            var23[1] = arg2;
            var23[2] = arg3;
            if (var38 !== LookatMode.field_2130) {
                var38 = LookatMode.field_2130;
                (var1 as typeof var1 | LookatEntity) = LookatEntity();
            }
            var108.entity = arg0;
            var108.field_3522 = var23;
            var108.field_3523 = arg4;
            (
                var1 as typeof var1 & {
                    method_2967: (arg0: {
                        // 831 obf: bootstrap._fdt
                        entity: unknown;
                        // 831 obf: bootstrap._kwu
                        field_3522: Float64Array;
                        // 831 obf: bootstrap._fdv
                        field_3523: unknown;
                    }) => void;
                }
            ).method_2967(var108);
        };

        // 831 obf: bootstrap.brq.moveTo
        this.moveTo = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean, arg6: unknown): void => {
            if (var19 === CameraState.field_3521) {
                throw new Error('406 ');
            }
            if (!method_7910()) {
                throw new Error('407 ');
            }
            if (var19 === CameraState.field_3516) {
                if (var41 !== undefined) {
                }
                var41 = var3;
            }
            if (var2 !== PositionMode.field_3420) {
                var40(PositionMode.field_3420, arg5);
            }
            var24[0] = arg0;
            var24[1] = arg2;
            var24[2] = arg1;
            var3.setDestination(
                CoordFine({
                    field_1920: var24,
                    level: 0
                })
            );
            if (arg5 && arg4 >= CameraHelpers.field_3191) {
                (vec3.set as ((arg0: typeof var24, arg1: unknown[]) => unknown[]) & typeof vec3.set)(
                    var24,
                    (var3.method_2976() as ReturnType<typeof var3.method_2976> & { field_2174: unknown[] }).field_2174
                );
            } else {
                vec3.set(
                    arg6 as unknown[],
                    (var3.method_2976() as ReturnType<typeof var3.method_2976> & { field_2174: unknown[] }).field_2174
                );
            }
            var75 = arg3;
            var77 = arg4;
            var19 = CameraState.field_3517;
        };

        // 831 obf: bootstrap.brq._kxb
        this.method_381 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean, arg6: unknown): void => {
            if (var19 === CameraState.field_3521) {
                throw new Error('408 ');
            }
            if (!method_7910()) {
                throw new Error('409 ');
            }
            if (var19 === CameraState.field_3516) {
                if (var42 !== undefined) {
                }
                var42 = var1;
            }
            if (var38 !== LookatMode.field_3420) {
                var39(LookatMode.field_3420, arg5);
            }
            var24[0] = arg0;
            var24[1] = arg2;
            var24[2] = arg1;
            var1.method_2999(
                CoordFine({
                    field_1920: var24,
                    level: 0
                })
            );
            if (arg4 >= CameraHelpers.field_3191) {
                vec3.set(var24, var1.method_2968()!.field_3524);
            } else {
                vec3.set(arg6 as unknown[], var1.method_2968()!.field_3524);
            }
            var74 = arg3;
            var76 = arg4;
            var19 = CameraState.field_3517;
        };

        // 831 obf: bootstrap.brq._kxc
        this.method_2736 = (
            arg0: {
                // 831 obf: bootstrap.node
                node: { field_1920: unknown };
            },
            arg1: number,
            arg2?: number
        ): void => {
            if (var19 === CameraState.field_3521) {
                throw new Error('410 ');
            }
            if (!method_7910()) {
                throw new Error('411 ');
            }
            if (var43 === undefined) {
                var43 = new Float64Array(3);
            }
            if (var44 === undefined) {
                var44 = new Float64Array(3);
            }
            var3.method_942(var43);
            var1.method_2969(var44);
            var106(arg0, true);
            const var1_2 = var3.method_2976();
            const var2 = var1.method_2968();
            (vec3.set as ((arg0: typeof var43, arg1: unknown[]) => unknown[]) & typeof vec3.set)(
                var43,
                (var1_2 as typeof var1_2 & { field_2174: unknown[] }).field_2174
            );
            vec3.set(var44, var2!.field_3524);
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
            var19 = CameraState.field_3520;
        };

        // 831 obf: bootstrap.brq._kxd
        this.method_3062 = (arg0: unknown, arg1: unknown, arg2: number, arg3?: number): void => {
            if (var19 !== CameraState.field_3521) {
                throw new Error('412 ');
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

        // 831 obf: bootstrap.brq._kxe
        this.method_3063 = (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown): void => {
            if (!method_7910()) {
                throw new Error('413 ');
            }
            var20(CameraState.field_3518);
            var40(PositionMode.field_3424, true);
            var39(LookatMode.field_3424, true);
            (var3 as typeof var3 & { method_2959: (arg0: unknown, arg1: number) => void }).method_2959(arg0, 0);
            (var3 as typeof var3 & { method_2960: (arg0: unknown, arg1: unknown) => void }).method_2960(arg1, arg2);
            (var1 as typeof var1 & { method_2959: (arg0: unknown, arg1: number) => void }).method_2959(arg3, 0);
            (var1 as typeof var1 & { method_2960: (arg0: unknown, arg1: unknown) => void }).method_2960(arg4, arg5);
        };
        if (arg0 !== undefined && arg0.field_3533 !== undefined) {
            var19 = CameraState.field_3516;
        }
    }
}
