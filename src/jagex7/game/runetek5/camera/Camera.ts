import type { Packet } from '../../../bytepacking/Packet';
import { MapConstants } from '../../../constants/MapConstants';
import { mat4 } from '../../../glMatrix/mat4';
import { quat4 } from '../../../glMatrix/quat4';
import { vec3 } from '../../../glMatrix/vec3';
import { CameraBase } from '../../../graphics/view/CameraBase';
import { AngleConversion } from '../../../math/conversion/AngleConversion';
import { class_19 } from '../../../unidentified/class_19';
import { class_116 } from '../../../unidentified/class_116';
import { class_51 } from '../../../unidentified/class_51';
import { class_6 } from '../../../unidentified/class_6';
import { class_78 } from '../../../unidentified/class_78';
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

// 822 obf: bootstrap.bej

// 822 obf: bootstrap.bej.a
// 822 obf: bootstrap.bej
export class Camera extends CameraBase {
    readonly method_2580: () => number;

    readonly method_2581: (arg0: number) => void;

    readonly method_2513: () => boolean;

    readonly method_2514: () => void;

    readonly method_2515: () => void;

    readonly method_2582: () => boolean;

    readonly method_2583: (arg0: boolean) => void;

    readonly method_2584: () => number;

    readonly method_1217: (arg0: number) => void;

    readonly method_2585: () => unknown;

    readonly method_2586: () => unknown;

    readonly method_2587: () => number;

    readonly method_2588: (arg0: number, arg1?: boolean) => void;

    readonly method_2589: () => number;

    readonly method_2590: (arg0: number, arg1?: boolean) => void;

    readonly method_2591: () => boolean;

    readonly method_2592: (arg0: {
        method_1935: () => number;
        method_1052: (arg0: number) => void;
        apply: (arg0: unknown) => void;
        method_1936: (arg0: Packet) => void;
    }) => void;

    readonly method_2593: (arg0: number) => void;

    readonly method_212;

    readonly method_2594: () => void;

    readonly method_2595: () => number;

    readonly method_2596: (arg0: boolean, arg1: boolean) => void;

    readonly method_2597: () => number;

    readonly method_2598: (arg0: number) => void;

    readonly method_2599: (arg0: number, arg1: number) => void;

    readonly method_2600: (arg0: number, arg1: number, arg2: number) => void;

    readonly method_2601: () => void;

    readonly method_2602: (arg0: number, arg1: number) => void;

    readonly method_2603: () => number;

    readonly method_2604: () => number;

    readonly method_2605: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

    readonly method_2606: () => { width: number; height: number };

    readonly method_2607: (arg0: number, arg1: number) => void;

    override readonly getFieldOfView;

    override readonly getAspectRatio;

    readonly getNear: () => number;

    readonly method_700: (arg0: number) => void;

    readonly getDistanceForLOD: () => number;

    readonly method_2608: () => void;

    readonly method_2609: () => void;

    readonly method_1052: (arg0: number, arg1: unknown, arg2: unknown, arg3: number, arg4: number) => void;

    readonly ready: () => boolean;

    override readonly method_697;

    override readonly method_698;

    readonly method_2610: (arg0: unknown) => void;

    readonly method_2611: (arg0: unknown) => void;

    readonly method_2612: (arg0: unknown) => void;

    readonly method_2613: (arg0: Float32Array | Float64Array) => void;

    readonly method_2614: (arg0: unknown) => void;

    readonly method_2615: (arg0: unknown) => void;

    override readonly getViewMatrix;

    readonly method_2171;

    readonly method_1783: (arg0?: CoordFine) => unknown;

    readonly method_2537: (arg0?: CoordFine) => unknown;

    readonly method_2527: (arg0?: number[]) => number;

    readonly method_2616: (arg0: number) => void;

    readonly method_2617: (arg0: number) => void;

    readonly method_2618: (arg0: unknown) => void;

    readonly method_2619: (arg0: unknown) => void;

    readonly method_2620: (arg0: unknown) => void;

    readonly method_2621: (arg0: unknown) => void;

    readonly method_2622: (arg0: unknown, arg1: number) => void;

    readonly method_2623: (arg0: unknown, arg1: number) => void;

    readonly method_2624: (arg0: unknown, arg1: number) => void;

    readonly method_2625: (arg0: unknown) => void;

    readonly method_2626: (arg0: unknown) => void;

    readonly method_1936: (arg0: Packet, arg1: number, arg2: unknown) => void;

    readonly method_2627: () => number;

    readonly method_2628: (arg0: number) => void;

    readonly method_2629: () => number;

    readonly method_2630: (arg0: number) => void;

    readonly method_2631: (arg0: number, arg1: number) => void;

    readonly method_2632: () => number;

    readonly method_2633: () => number;

    readonly method_2634: () => void;

    readonly method_2635: () => void;

    readonly method_2636: () => void;

    readonly method_2637: () => void;

    readonly method_2638: () => boolean;

    readonly method_2639: (arg0: boolean) => void;

    readonly rotate;

    readonly method_2518: (arg0: unknown, arg1: unknown, arg2?: unknown) => void;

    readonly method_2640: (
        arg0: {
            // 822 obf: bootstrap.node
            node: { field_1460: unknown };
        },
        arg1?: boolean
    ) => void;

    readonly method_2641: (
        arg0: {
            // 822 obf: bootstrap.node
            node: { field_1460: unknown };
        },
        arg1: number
    ) => void;

    readonly method_2642: (arg0: unknown) => void;

    readonly method_2521: (
        arg0: unknown,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: unknown,
        arg7: unknown
    ) => void;

    readonly method_2533: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: unknown) => void;

    readonly moveTo: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean, arg6: unknown) => void;

    readonly method_257: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean, arg6: unknown) => void;

    readonly method_2643: (
        arg0: {
            // 822 obf: bootstrap.node
            node: { field_1460: unknown };
        },
        arg1: number,
        arg2?: number
    ) => void;

    readonly method_2644: (arg0: unknown, arg1: unknown, arg2: number, arg3?: number) => void;

    readonly method_2645: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown) => void;

    // 822 obf: bootstrap.bej.<init>
    constructor(arg0?: {
        // 822 obf: bootstrap._lmm
        field_3072: boolean;
    }) {
        let var1: LookatPoint;
        let var2: number;
        let var3: class_118;
        let var4: boolean;
        let method_7886: () => boolean;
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
        let method_7887: (arg0: boolean, arg1: boolean) => void;
        let method_7888: () => void;

        super();
        let var19: number = CameraState.field_3040;

        // 822 obf: bootstrap.bej._kmc
        this.method_2580 = (): number => {
            return var19;
        };

        // 822 obf: bootstrap.bej._kmd
        this.method_2581 = (arg0: number): void => {
            if (var19 === CameraState.field_3040) {
                if (arg0 !== CameraState.field_3040) {
                    throw new Error('1094 ' + arg0);
                }
            } else {
                if (arg0 === CameraState.field_3040) {
                    throw new Error('1095 ');
                }
                var19 = arg0;
            }
        };
        const var20 = this.method_2581;
        const var21 = quat4.create();
        const var22 = quat4.create();
        const var23 = new Float64Array(3);
        const var24 = new Float64Array(3);
        const var25 = new Float64Array(3);
        const var26 = new Float64Array(3);
        const var27 = new Float64Array(3);
        const var28 = CoordFine();
        const var29 = new Float32Array([1, 1, -1]);
        const var30 = [1, 0, 0];
        const var31 = [0, 1, 0];
        const var32 = [0, 0, 1];
        const var33 = [0, 0, 0, 1];
        const var34 = [CameraMovement.field_3046, 0, 0];

        // 822 obf: bootstrap.bej._fcx
        this.method_2513 = (): boolean => {
            return var2 === PositionMode.field_1584 && (var3 as typeof var3 & { method_2513: () => boolean }).method_2513();
        };

        // 822 obf: bootstrap.bej._fcy
        this.method_2514 = () => {
            if (var2 !== PositionMode.field_1584) {
                return;
            }
            (var3 as typeof var3 & { method_2514: () => void }).method_2514();
            CameraHelpers.method_1937(256, 0, 0, var21);
            (var3 as typeof var3 & { method_2518: (arg0: Float32Array<ArrayBuffer>) => void }).method_2518(var21);
        };

        // 822 obf: bootstrap.bej._fda
        this.method_2515 = () => {
            if (var2 !== PositionMode.field_1584) {
                return;
            }
            (var3 as typeof var3 & { method_2515: () => void }).method_2515();
        };
        let var35 = true;

        // 822 obf: bootstrap.bej._kme
        this.method_2582 = (): boolean => {
            return var35;
        };

        // 822 obf: bootstrap.bej._kmf
        this.method_2583 = (arg0: boolean): void => {
            var35 = arg0;
        };
        let var36: number = class_116.field_2885;

        // 822 obf: bootstrap.bej._kmg
        this.method_2584 = (): number => {
            return var36;
        };

        // 822 obf: bootstrap.bej._kmh
        this.method_1217 = (arg0: number): void => {
            if (arg0 !== class_116.field_2885) {
                throw new Error('1096 ');
            }
            var36 = arg0;
        };

        // 822 obf: bootstrap.bej._kmj
        this.method_2585 = () => {
            return var1;
        };

        // 822 obf: bootstrap.bej._kmk
        this.method_2586 = () => {
            return var3;
        };
        let var37: number;

        // 822 obf: bootstrap.bej._kml
        this.method_2587 = (): number => {
            return var37;
        };

        // 822 obf: bootstrap.bej._kmn
        this.method_2588 = (arg0: number, arg1?: boolean): void => {
            if (!arg1 && !var35) {
                throw new Error('1097 ');
            }
            const selector = arg0;
            if (selector === LookatMode.field_3029) {
                var1 = new LookatPoint();
            } else if (selector === LookatMode.field_1584) {
                (var1 as typeof var1 | LookatEntity) = LookatEntity();
            } else if (selector === LookatMode.field_3030) {
                (var1 as typeof var1 | class_51) = new class_51({ field_3055: SplineMovement.field_3048 });
            } else if (selector === LookatMode.field_3031) {
                (var1 as typeof var1 | LookatOrientation) = new LookatOrientation();
            } else if (selector === LookatMode.field_3032) {
                (var1 as typeof var1 | class_51) = new class_51({ field_3055: SplineMovement.field_3047 });
            } else if (selector === LookatMode.field_3033) {
                (var1 as typeof var1 | LookatSplineMatchPosition) = new LookatSplineMatchPosition();
            } else if (selector === LookatMode.field_3034) {
                (var1 as typeof var1 | class_51) = new class_51({ field_3055: SplineMovement.field_3049 });
            } else {
                throw new Error('1098 ' + arg0);
            }
            var37 = arg0;
        };
        const var38 = this.method_2588;

        // 822 obf: bootstrap.bej._kmo
        this.method_2589 = (): number => {
            return var2;
        };

        // 822 obf: bootstrap.bej._kmp
        this.method_2590 = (arg0: number, arg1?: boolean): void => {
            if (!arg1 && !var35) {
                throw new Error('1099 ');
            }
            const selector2 = arg0;
            if (selector2 === PositionMode.field_3029) {
                var3 = new class_118();
            } else if (selector2 === PositionMode.field_1584) {
                (var3 as typeof var3 | PositionEntity) = PositionEntity();
            } else if (selector2 === PositionMode.field_3030) {
                (var3 as typeof var3 | class_78) = new class_78({ field_3055: SplineMovement.field_3048 });
            } else if (selector2 === PositionMode.field_3032) {
                (var3 as typeof var3 | class_78) = new class_78({ field_3055: SplineMovement.field_3047 });
            } else if (selector2 === PositionMode.field_3034) {
                (var3 as typeof var3 | class_78) = new class_78({ field_3055: SplineMovement.field_3049 });
            } else {
                throw new Error('1100 ' + arg0);
            }
            var2 = arg0;
        };
        const var39 = this.method_2590;
        let var40: typeof var3 | undefined = undefined;
        let var41: typeof var1 | undefined = undefined;
        let var42: Float64Array | Float32Array | undefined = undefined;
        let var43: Float64Array | Float32Array | undefined = undefined;
        let var44 = false;
        this.method_2591 = (): boolean => {
            const var1 = var44;
            var44 = false;
            return var1;
        };
        const var45: {
            method_1052: (arg0: number) => void;
            apply: (arg0: unknown) => void;
            method_1935: () => number;
            method_1936: (arg0: Packet) => void;
        }[] = [];
        this.method_2592 = (arg0): void => {
            var45[arg0.method_1935()] = arg0;
        };
        const var46 = this.method_2592;
        this.method_2593 = (arg0: number): void => {
            delete var45[arg0];
        };
        const var47 = this.method_2593;

        // 822 obf: bootstrap.bej._kmx
        this.method_212 = (arg0: number) => {
            return var45[arg0];
        };

        // 822 obf: bootstrap.bej._kmy
        this.method_2594 = (): void => {
            var45.length = 0;
        };
        const var48 = this.method_2594;
        let var49 = 0;
        this.method_2595 = (): number => {
            var49++;
            if (var49 === 126) {
                var49 = 0;
            }
            return var49;
        };
        let var50 = true;
        let var51 = true;
        this.method_2596 = (arg0: boolean, arg1: boolean): void => {
            var50 = arg0;
            var51 = arg1;
        };
        let var52 = CameraMovement.field_3044;

        // 822 obf: bootstrap.bej._knd
        this.method_2597 = (): number => {
            return var52;
        };

        // 822 obf: bootstrap.bej._kne
        this.method_2598 = (arg0: number): void => {
            var52 = arg0;
        };
        let var53 = 0.05;
        const method_7884 = () => {
            if (var19 === CameraState.field_3040) {
                return var53;
            } else {
                return 1;
            }
        };
        let var55 = 0.05;
        const method_7885 = () => {
            if (var19 === CameraState.field_3040) {
                return var55;
            } else {
                return 1;
            }
        };
        let var57 = 0;
        let var58 = 1;
        this.method_2599 = (arg0: number, arg1: number): void => {
            var57 = arg0;
            var58 = arg1;
        };
        const var59 = 10 * MapConstants.field_1133;
        let var60 = var59;
        const var61 = 10;
        let var62 = var61;
        const var63 = 1;
        let var64 = var63;

        // 822 obf: bootstrap.bej._kng
        this.method_2600 = (arg0: number, arg1: number, arg2: number): void => {
            var60 = arg0;
            var62 = arg1;
            var64 = arg2;
        };

        // 822 obf: bootstrap.bej._knh
        this.method_2601 = (): void => {
            var60 = var59;
            var62 = var61;
            var64 = var63;
        };
        const var65 = vec3.create();
        const var66 = vec3.create();
        const var67 = vec3.create();
        vec3.set(var34, var67);
        const var68 = vec3.create();
        vec3.set(var34, var68);
        const var69 = vec3.create();
        const var70 = vec3.create();
        let var71: number;
        let var72: number;
        let var73 = 0;
        let var74 = 0;
        let var75 = 0;
        let var76 = 0;
        const var77 = 100;
        let var78 = var77;
        let var79 = var77;
        let var80 = 0;
        let var81 = 0;
        let var82 = false;
        let var83 = CameraHelpers.field_1849;
        let var84 = CameraHelpers.field_1849;

        // 822 obf: bootstrap.bej._kni
        this.method_2602 = (arg0: number, arg1: number): void => {
            var83 = arg0;
            var84 = arg1;
        };

        // 822 obf: bootstrap.bej._knj
        this.method_2603 = (): number => {
            return var83;
        };

        // 822 obf: bootstrap.bej._knl
        this.method_2604 = (): number => {
            return var84;
        };
        let var85 = CameraHelpers.field_1849;
        let var86 = CameraHelpers.field_1850;
        let var87: number | undefined;
        let var88: number | undefined;
        let var89: number | undefined;
        let var90: number | undefined;
        this.method_2605 = (arg0: number, arg1: number, arg2: number, arg3: number): void => {
            if (arg0 === 0) {
                var87 = undefined;
                var88 = undefined;
                var89 = undefined;
                var90 = undefined;
            } else {
                var87 = arg0;
                var88 = arg1;
                var89 = arg2;
                var90 = arg3;
            }
        };
        const var91 = {
            width: 0,
            height: 0
        };
        this.method_2606 = () => var91;
        let var92 = (2 * CameraHelpers.field_1849 * Math.PI) / 180;
        let var93 = (2 * CameraHelpers.field_1850 * Math.PI) / 180;

        // 822 obf: bootstrap.bej._knq
        this.method_2607 = (arg0: number, arg1: number): void => {
            var92 = arg0;
            var93 = arg1;
        };

        // 822 obf: bootstrap.bej._kns
        this.getFieldOfView = () => {
            if (var19 === CameraState.field_3040) {
                return (var92 * 180) / Math.PI;
            } else {
                return var85;
            }
        };

        // 822 obf: bootstrap.bej._knu
        this.getAspectRatio = () => {
            if (var19 === CameraState.field_3040) {
                return Math.tan(var93 / 4) / Math.tan(var92 / 4);
            } else {
                return var86 / var85;
            }
        };
        let var94 = CameraHelpers.field_1853;

        // 822 obf: bootstrap.bej._knv
        this.getNear = (): number => {
            return var94;
        };

        // 822 obf: bootstrap.bej._knw
        this.method_700 = (arg0: number): void => {
            var94 = arg0;
            if (var94 < 1) {
                var94 = CameraHelpers.field_1853;
            }
            var4 = true;
        };
        let var95: number;
        var4 = true;

        // 822 obf: bootstrap.bej._kny
        this.getDistanceForLOD = (): number => {
            if (var4) {
                var95 = LODConstants.getDistanceForLOD();
                var95 = Math.min(var95, var94 * CameraHelpers.field_1854 + MapConstants.field_1133 / 2);
                var4 = false;
            }
            return var95;
        };

        // 822 obf: bootstrap.bej._knz
        this.method_2608 = (): void => {
            var4 = true;
        };
        let var96 = -1;

        // 822 obf: bootstrap.bej._kob
        this.method_2609 = (): void => {
            var96 = -1;
        };

        // 822 obf: bootstrap.bej._kd
        this.method_1052 = (arg0: number, arg1: unknown, arg2: unknown, arg3: number, arg4: number): void => {
            let var1_2: number;
            if (var96 === -1) {
                var1_2 = 1;
            } else {
                var1_2 = arg0 - var96;
            }
            var96 = arg0;
            let var2 = arg3 - CameraHelpers.field_1847;
            if (var2 < 0) {
                var2 = 0;
            }
            if (var2 > 100) {
                var2 = 100;
            }
            var85 = var83 + ((var84 - var83) * var2) / 100;
            var86 = (var85 * arg4) / arg3;
            var91.width = arg4;
            var91.height = arg3;
            if (var87 !== undefined) {
                if (var86 < (var89 as number)) {
                    var86 = var89 as number;
                    var85 = (var86 * arg3) / arg4;
                    if (var85 > (var88 as number)) {
                        var85 = var88 as number;
                        var91.height = (var85 * arg4) / var86;
                    }
                }
                if (var86 > (var90 as number)) {
                    var86 = var90 as number;
                    var85 = (var86 * arg3) / arg4;
                    if (var85 < var87) {
                        var85 = var87;
                        var91.width = (var86 * arg3) / var85;
                    }
                }
            }
            if (!method_7886()) {
                quat4.set(var33, var21);
            } else {
                var1.method_2535(var26);
                var3.method_347(var27);
                (vec3.method_229 as ((arg0: typeof var26, arg1: typeof var27, arg2: typeof var23) => number[]) & typeof vec3.method_229)(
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
                    ) + (vec3.method_231 as ((arg0: typeof var26, arg1: typeof var27) => number) & typeof vec3.method_231)(var26, var27);
                quat4.normalize(var21);
                if (quat4.method_552(var21) === 0) {
                    var21[3] = 1;
                }
            }
            if (var1 !== undefined) {
                if (var19 === CameraState.field_3037 || (var1 as typeof var1 & { method_2563: unknown }).method_2563 !== undefined) {
                    (
                        var1 as typeof var1 & {
                            method_1052: (arg0: number, arg1: Float32Array<ArrayBufferLike>, arg2: Float32Array<ArrayBufferLike>) => void;
                        }
                    ).method_1052(var1_2, var65, var67);
                } else {
                    const var4 = var1.method_2534();
                    if (var4 !== undefined) {
                        if (var19 === CameraState.field_3036) {
                            if (var3 !== undefined) {
                                const var5_2: {
                                    // 822 obf: bootstrap._cbr
                                    field_1567: number[];
                                    // 822 obf: bootstrap._fdu
                                    field_3027: number[];
                                    // 822 obf: bootstrap._dxy
                                    field_3028: number[];
                                } = (
                                    var3.method_2523 as ((
                                        arg0: number
                                    ) => { field_1567: Float32Array; field_3027: Float32Array; field_3028: Float32Array } | undefined) &
                                        typeof var3.method_2523
                                )(method_7885()) as ReturnType<typeof var3.method_2523> & {
                                    // 822 obf: bootstrap._cbr
                                    field_1567: number[];
                                    // 822 obf: bootstrap._fdu
                                    field_3027: number[];
                                    // 822 obf: bootstrap._dxy
                                    field_3028: number[];
                                };
                                if (var5_2 !== undefined) {
                                    LegacyCameraMovement.method_2566(
                                        var1_2,
                                        var5_2.field_1567,
                                        var4.field_3041 as typeof var4.field_3041 & number[],
                                        (var4 as typeof var4 & { field_3042: number[] }).field_3042,
                                        var73,
                                        var75
                                    );
                                }
                                (
                                    vec3.method_226 as ((arg0: number[], arg1: number[], arg2: typeof var23) => number[]) &
                                        typeof vec3.method_226
                                )(var4.field_3041 as typeof var4.field_3041 & number[], var5_2.field_1567, var23);
                                let var6_2 = -var23[1];
                                const var7 = Math.sqrt(var23[0] * var23[0] + var23[2] * var23[2]);
                                const var8_2 = Math.atan(var6_2 / var7);
                                if (var8_2 < CameraHelpers.field_1845) {
                                    var6_2 = Math.tan(CameraHelpers.field_1845) * var7;
                                    var4.field_3041[1] = var5_2.field_1567[1] - var6_2;
                                } else if (var8_2 > CameraHelpers.field_1846) {
                                    if (var7 === 0) {
                                        var4.field_3041[2] =
                                            var5_2.field_1567[2] + var6_2 * Math.tan(Math.PI / 2 - CameraHelpers.field_1846);
                                    } else {
                                        var6_2 = Math.tan(CameraHelpers.field_1846) * var7;
                                        var4.field_3041[1] = var5_2.field_1567[1] - var6_2;
                                    }
                                }
                            }
                        } else if (var19 === CameraState.field_3039 || var82) {
                            var1.method_2535(var23);
                            var1.method_2536(var24);
                            const var9_2 = DeceleratingMovement.method_2574(arg0 - var80, var78, var43, var23, var24);
                            (var1 as typeof var1 & { method_2530: (arg0: Float64Array<ArrayBuffer>) => void }).method_2530(var24);
                            (
                                vec3.method_226 as ((
                                    arg0: typeof var23,
                                    arg1: typeof var24,
                                    arg2: Float32Array<ArrayBufferLike>
                                ) => number[]) &
                                    typeof vec3.method_226
                            )(var23, var24, var4.field_3041);
                            if (var9_2) {
                                var42 = undefined;
                                var43 = undefined;
                                var82 = false;
                                if (var19 === CameraState.field_3039) {
                                    var19 = CameraState.field_3035;
                                }
                            }
                        } else {
                            if (var52 === CameraMovement.field_3043) {
                                (
                                    CameraMovement.method_2541 as ((
                                        arg0: number,
                                        arg1: Float32Array<ArrayBufferLike>,
                                        arg2: Float32Array<ArrayBufferLike>,
                                        arg3: Float32Array<ArrayBufferLike> & number[],
                                        arg4: typeof var67,
                                        arg5: typeof var65,
                                        arg6: number,
                                        arg7: number,
                                        arg8: number,
                                        arg9: number
                                    ) => ReturnType<typeof CameraMovement.method_2541>) &
                                        typeof CameraMovement.method_2541
                                )(
                                    var1_2,
                                    var4.field_3041,
                                    var4.field_3042,
                                    (var4 as typeof var4 & { field_3028: number[] }).field_3028,
                                    var67,
                                    var65,
                                    var57,
                                    var58,
                                    var60,
                                    var62
                                );
                            }
                            if (var52 === CameraMovement.field_3044) {
                                (
                                    CameraMovement.method_2542 as ((
                                        arg0: number,
                                        arg1: Float32Array<ArrayBufferLike>,
                                        arg2: typeof var21,
                                        arg3: Float32Array<ArrayBufferLike>,
                                        arg4: Float32Array<ArrayBufferLike>,
                                        arg5: typeof var67,
                                        arg6: typeof var65,
                                        arg7: number,
                                        arg8: number,
                                        arg9: number,
                                        arg10: number
                                    ) => ReturnType<typeof CameraMovement.method_2542>) &
                                        typeof CameraMovement.method_2542
                                )(
                                    var1_2,
                                    var4.field_3041,
                                    var21,
                                    var4.field_3042,
                                    var4.field_3028,
                                    var67,
                                    var65,
                                    var57,
                                    var58,
                                    var60,
                                    var62
                                );
                            }
                            if (var52 === CameraMovement.field_3045) {
                                (
                                    CameraMovement.method_2543 as ((
                                        arg0: number,
                                        arg1: Float32Array<ArrayBufferLike>,
                                        arg2: typeof var21,
                                        arg3: Float32Array<ArrayBufferLike>,
                                        arg4: Float32Array<ArrayBufferLike>,
                                        arg5: typeof var69,
                                        arg6: number,
                                        arg7: number,
                                        arg8: number
                                    ) => ReturnType<typeof CameraMovement.method_2543>) &
                                        typeof CameraMovement.method_2543
                                )(var1_2, var4.field_3041, var21, var4.field_3042, var4.field_3028, var69, var71, var60, var64);
                            }
                        }
                    }
                }
            }
            if (var3 !== undefined) {
                if (var3.method_2526 !== undefined) {
                    (
                        var3.method_2526 as ((
                            arg0: typeof arg1,
                            arg1_2: typeof arg2,
                            arg2_2: boolean,
                            arg3: boolean
                        ) => ReturnType<typeof var3.method_2526>) &
                            typeof var3.method_2526
                    )(arg1, arg2, var51, var50);
                }
                if (var19 === CameraState.field_3037 || (var3 as typeof var3 & { method_2563: unknown }).method_2563 !== undefined) {
                    (
                        var3 as typeof var3 & {
                            method_1052: (arg0: number, arg1: Float32Array<ArrayBufferLike>, arg2: Float32Array<ArrayBufferLike>) => void;
                        }
                    ).method_1052(var1_2, var66, var68);
                    if ((var3 as typeof var3 & { method_2576: () => unknown }).method_2576()) {
                        var44 = true;
                    }
                } else {
                    method_7888();
                    const var10_2: {
                        // 822 obf: bootstrap._cbr
                        field_1567: number[];
                        // 822 obf: bootstrap._fdu
                        field_3027: number[];
                        // 822 obf: bootstrap._dxy
                        field_3028: number[];
                    } = (
                        var3.method_2523 as ((
                            arg0: number
                        ) => { field_1567: Float32Array; field_3027: Float32Array; field_3028: Float32Array } | undefined) &
                            typeof var3.method_2523
                    )(method_7885()) as ReturnType<typeof var3.method_2523> & {
                        // 822 obf: bootstrap._cbr
                        field_1567: number[];
                        // 822 obf: bootstrap._fdu
                        field_3027: number[];
                        // 822 obf: bootstrap._dxy
                        field_3028: number[];
                    };
                    if (var10_2 !== undefined) {
                        if (var19 === CameraState.field_3036) {
                            LegacyCameraMovement.method_2565(var1_2, var10_2.field_1567, var10_2.field_3027, var74, var76);
                        } else if (var19 === CameraState.field_3039 || var82) {
                            var3.method_347(var23);
                            (var3.method_2524 as ((arg0: typeof var24) => void) & typeof var3.method_2524)(var24);
                            const var11_2 = DeceleratingMovement.method_2574(arg0 - var81, var79, var42, var23, var24);
                            (var3 as typeof var3 & { method_2516: (arg0: Float64Array<ArrayBuffer>) => void }).method_2516(var24);
                            (var3 as typeof var3 & { method_2171: (arg0: Float32Array<ArrayBuffer>) => void }).method_2171(var21);
                            quat4.method_243(var21, var24);
                            (
                                vec3.method_226 as ((arg0: typeof var23, arg1: typeof var24, arg2: number[]) => number[]) &
                                    typeof vec3.method_226
                            )(var23, var24, var10_2.field_1567);
                            if (var11_2) {
                                var42 = undefined;
                                var43 = undefined;
                                var82 = false;
                                if (var19 === CameraState.field_3039) {
                                    var19 = CameraState.field_3035;
                                }
                            }
                        } else {
                            if (var52 === CameraMovement.field_3043) {
                                (
                                    CameraMovement.method_2541 as ((
                                        arg0: number,
                                        arg1: number[],
                                        arg2: unknown,
                                        arg3: number[],
                                        arg4: typeof var68,
                                        arg5: typeof var66,
                                        arg6: number,
                                        arg7: number,
                                        arg8: number,
                                        arg9: number
                                    ) => ReturnType<typeof CameraMovement.method_2541>) &
                                        typeof CameraMovement.method_2541
                                )(
                                    var1_2,
                                    var10_2.field_1567,
                                    var10_2.field_3027,
                                    var10_2.field_3028,
                                    var68,
                                    var66,
                                    var57,
                                    var58,
                                    var60,
                                    var62
                                );
                            }
                            if (var52 === CameraMovement.field_3044) {
                                (
                                    CameraMovement.method_2542 as ((
                                        arg0: number,
                                        arg1: number[],
                                        arg2: typeof var21,
                                        arg3: unknown,
                                        arg4: unknown,
                                        arg5: typeof var68,
                                        arg6: typeof var66,
                                        arg7: number,
                                        arg8: number,
                                        arg9: number,
                                        arg10: number
                                    ) => ReturnType<typeof CameraMovement.method_2542>) &
                                        typeof CameraMovement.method_2542
                                )(
                                    var1_2,
                                    var10_2.field_1567,
                                    var21,
                                    var10_2.field_3027,
                                    var10_2.field_3028,
                                    var68,
                                    var66,
                                    var57,
                                    var58,
                                    var60,
                                    var62
                                );
                            }
                            if (var52 === CameraMovement.field_3045) {
                                (
                                    CameraMovement.method_2543 as ((
                                        arg0: number,
                                        arg1: number[],
                                        arg2: typeof var21,
                                        arg3: unknown,
                                        arg4: unknown,
                                        arg5: typeof var70,
                                        arg6: number,
                                        arg7: number,
                                        arg8: number
                                    ) => ReturnType<typeof CameraMovement.method_2543>) &
                                        typeof CameraMovement.method_2543
                                )(var1_2, var10_2.field_1567, var21, var10_2.field_3027, var10_2.field_3028, var70, var72, var60, var64);
                            }
                        }
                    }
                    if (var19 === CameraState.field_3035 || var19 === CameraState.field_3038 || var19 === CameraState.field_3039) {
                        var2 = arg3 - CameraHelpers.field_1847;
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
                        (var3 as typeof var3 & { method_2517: (arg0: Float32Array<ArrayBufferLike>) => void }).method_2517(var11);
                    }
                }
            }
            for (let var14 = 0; var14 < var45.length; var14++) {
                if (var45[var14] !== undefined) {
                    var45[var14].method_1052(var1_2);
                }
            }
        };

        // 822 obf: bootstrap.bej._kb
        this.ready = (): boolean => {
            return method_7886();
        };
        const var97 = this.ready;
        method_7886 = (): boolean => var1 !== undefined && var1.ready() && var3 !== undefined && var3.ready();

        this.method_697 = (arg0: Float64Array): void => {
            if (!var1.ready() || !var3.ready()) {
                throw new Error('1101 ');
            }
            var1.method_2535(var23);
            var3.method_347(var24);
            vec3.normalize(
                (vec3.method_226 as ((arg0_2: typeof var23, arg1: typeof var24, arg2: typeof arg0) => number[]) & typeof vec3.method_226)(
                    var23,
                    var24,
                    arg0
                )
            );
        };
        const var98 = this.method_697;

        // 822 obf: bootstrap.bej._koo
        this.method_698 = (arg0: unknown): void => {
            if (!var3.ready()) {
                throw new Error('1102 ');
            }
            var3.method_347(arg0);
        };

        // 822 obf: bootstrap.bej._koq
        this.method_2610 = (arg0: unknown): void => {
            if (!var3.ready()) {
                throw new Error('1103 ');
            }
            var3.method_2519(arg0);
        };

        // 822 obf: bootstrap.bej._kos
        this.method_2611 = (arg0: unknown): void => {
            if (!var3.ready()) {
                throw new Error('1104 ');
            }
            (var3 as typeof var3 & { method_2520: (arg0: unknown) => void }).method_2520(arg0);
        };

        // 822 obf: bootstrap.bej._kou
        this.method_2612 = (arg0: unknown): void => {
            if (!var3.ready()) {
                throw new Error('1105 ');
            }
            (var3 as typeof var3 & { method_2516: (arg0: unknown) => void }).method_2516(arg0);
        };

        // 822 obf: bootstrap.bej._kow
        this.method_2613 = (arg0: Float32Array | Float64Array): void => {
            if (!var1.ready()) {
                throw new Error('1106 ');
            }
            var1.method_2535(arg0);
        };

        // 822 obf: bootstrap.bej._kox
        this.method_2614 = (arg0: unknown): void => {
            if (!var1.ready()) {
                throw new Error('1107 ');
            }
            var1.method_2531(arg0);
        };

        // 822 obf: bootstrap.bej._koz
        this.method_2615 = (arg0: unknown): void => {
            if (!var1.ready()) {
                throw new Error('1108 ');
            }
            (var1 as typeof var1 & { method_2530: (arg0: unknown) => void }).method_2530(arg0);
        };

        // 822 obf: bootstrap.bej._kpa
        this.getViewMatrix = (arg0: number[] | Float32Array<ArrayBufferLike>): void => {
            if (!var1.ready() || !var3.ready()) {
                throw new Error('1109 ');
            }
            if (var37 === LookatMode.field_3031) {
                var3.method_347(var27);
                (var1 as typeof var1 & { method_2569: (arg0: Float64Array<ArrayBuffer>) => void }).method_2569(var27);
                (var1 as typeof var1 & { getViewMatrix: (arg0: unknown) => void }).getViewMatrix(arg0);
                if ((var1 as typeof var1 & { method_2570: () => unknown }).method_2570() && var2 === PositionMode.field_3029) {
                    var3.method_2579();
                    var3.method_1783(var28);
                    var1.method_2531(var23);
                    (var28.field_1460 as Float32Array<ArrayBufferLike> | Float64Array<ArrayBuffer>) = var23;
                    var3.setDestination(var28);
                }
            } else {
                const var1_2 = var1.method_2538();
                var98(var23);
                quat4.method_546(var23, var1_2, var21);
                quat4.method_243(var21, var31, var24);
                const var2_2 = Math.abs(
                    (vec3.method_231 as ((arg0: typeof var23, arg1: typeof var24) => number) & typeof vec3.method_231)(var23, var24)
                );
                if (var2_2 === 1) {
                    (vec3.set as ((arg0: typeof var32, arg1: typeof var24) => unknown[]) & typeof vec3.set)(var32, var24);
                }
                var3.method_347(var27);
                var1.method_2535(var26);
                mat4.method_257(var27, var26, var24, arg0);
            }
            mat4.scale(arg0, var29);
            for (let var3_2 = 0; var3_2 < var45.length; var3_2++) {
                if (var45[var3_2] !== undefined) {
                    var45[var3_2].apply(arg0);
                }
            }
            mat4.inverse(arg0);
        };

        // 822 obf: bootstrap.bej._fdf
        this.method_2171 = (arg0: number[] | Float32Array<ArrayBufferLike>, arg1?: unknown) => {
            if ((var3 as typeof var3 & { method_2171: unknown }).method_2171 === undefined) {
                quat4.set(var33, arg0);
                return;
            }
            (var3 as typeof var3 & { method_2171: (arg0: unknown, arg1: unknown) => void }).method_2171(arg0, arg1);
        };

        // 822 obf: bootstrap.bej._fdx
        this.method_1783 = (arg0?: CoordFine) => {
            if (!var3.ready()) {
                throw new Error('1110 ');
            }
            if (arg0 === undefined) {
                arg0 = CoordFine();
            }
            return var3.method_1783(arg0);
        };

        // 822 obf: bootstrap.bej._dyb
        this.method_2537 = (arg0?: CoordFine) => {
            if (!var1.ready()) {
                throw new Error('1111 ');
            }
            if (arg0 === undefined) {
                arg0 = CoordFine();
            }
            return var1.method_2537(arg0);
        };

        // 822 obf: bootstrap.bej._fec
        this.method_2527 = (arg0?: number[]): number => {
            if (!var97()) {
                return 0;
            }
            if ((var3 as typeof var3 & { method_2527: unknown }).method_2527 === undefined) {
                if (arg0 !== undefined) {
                    arg0[0] = 0;
                    arg0[1] = 0;
                }
                return 0;
            }
            return (var3 as typeof var3 & { method_2527: (arg0: number[]) => number }).method_2527(arg0!);
        };

        // 822 obf: bootstrap.bej._kpb
        this.method_2616 = (arg0: number): void => {
            if (!var35) {
                throw new Error('1112 ');
            }
            if (var19 !== CameraState.field_3040) {
                throw new Error('1113 ');
            }
            var53 = arg0;
        };

        // 822 obf: bootstrap.bej._kpd
        this.method_2617 = (arg0: number): void => {
            if (!var35) {
                throw new Error('1114 ');
            }
            if (var19 !== CameraState.field_3040) {
                throw new Error('1115 ');
            }
            var55 = arg0;
        };

        // 822 obf: bootstrap.bej._kne
        this.method_2598 = (arg0: number): void => {
            if (!var35) {
                throw new Error('1116 ');
            }
            if (var19 !== CameraState.field_3040) {
                throw new Error('1117 ');
            }
            var52 = arg0;
        };

        // 822 obf: bootstrap.bej._kpf
        this.method_2618 = (arg0: unknown): void => {
            if (!var35 || !CameraMovement.method_2539(var52)) {
                throw new Error('1118 ');
            }
            if (var19 !== CameraState.field_3040) {
                throw new Error('1119 ');
            }
            vec3.set(arg0 as unknown[], var67);
        };

        // 822 obf: bootstrap.bej._kph
        this.method_2619 = (arg0: unknown): void => {
            if (!var35 || !CameraMovement.method_2539(var52)) {
                throw new Error('1120 ');
            }
            if (var19 !== CameraState.field_3040) {
                throw new Error('1121 ');
            }
            vec3.set(arg0 as unknown[], var68);
        };

        // 822 obf: bootstrap.bej._kpj
        this.method_2620 = (arg0: unknown): void => {
            if (!var35 || !CameraMovement.method_2539(var52)) {
                throw new Error('1122 ');
            }
            if (var19 !== CameraState.field_3040) {
                throw new Error('1123 ');
            }
            vec3.set(arg0 as unknown[], var65);
        };

        // 822 obf: bootstrap.bej._kpk
        this.method_2621 = (arg0: unknown): void => {
            if (!var35 || !CameraMovement.method_2539(var52)) {
                throw new Error('1124 ');
            }
            if (var19 !== CameraState.field_3040) {
                throw new Error('1125 ');
            }
            vec3.set(arg0 as unknown[], var66);
        };

        // 822 obf: bootstrap.bej._kpl
        this.method_2622 = (arg0: unknown, arg1: number): void => {
            if (!var35 || CameraMovement.method_2539(var52)) {
                throw new Error('1126 ');
            }
            if (var19 !== CameraState.field_3040) {
                throw new Error('1127 ');
            }
            vec3.set(arg0 as unknown[], var69);
            vec3.set(arg0 as unknown[], var70);
            var71 = arg1;
            var72 = arg1;
        };

        // 822 obf: bootstrap.bej._kpn
        this.method_2623 = (arg0: unknown, arg1: number): void => {
            if (!var35 || CameraMovement.method_2539(var52)) {
                throw new Error('1128 ');
            }
            if (var19 !== CameraState.field_3040) {
                throw new Error('1129 ');
            }
            vec3.set(arg0 as unknown[], var69);
            var71 = arg1;
        };

        // 822 obf: bootstrap.bej._kpp
        this.method_2624 = (arg0: unknown, arg1: number): void => {
            if (!var35 || CameraMovement.method_2539(var52)) {
                throw new Error('1130 ');
            }
            if (var19 !== CameraState.field_3040) {
                throw new Error('1131 ');
            }
            vec3.set(arg0 as unknown[], var70);
            var72 = arg1;
        };

        // 822 obf: bootstrap.bej._kpq
        this.method_2625 = (arg0: unknown): void => {
            if (!var35) {
                throw new Error('1132 ');
            }
            if (var19 !== CameraState.field_3040) {
                throw new Error('1133 ');
            }
            if (var1 === undefined) {
                throw new Error('1134 ');
            }
            (var1.method_2578 as ((arg0_2: typeof arg0) => void) & typeof var1.method_2578)(arg0);
        };

        // 822 obf: bootstrap.bej._kpr
        this.method_2626 = (arg0: unknown): void => {
            if (!var35) {
                throw new Error('1135 ');
            }
            if (var19 !== CameraState.field_3040) {
                throw new Error('1136 ');
            }
            if (var3 === undefined) {
                throw new Error('1137 ');
            }
            (var3.setDestination as ((arg0_2: typeof arg0) => void) & typeof var3.setDestination)(arg0);
        };

        // 822 obf: bootstrap.bej._kj
        this.method_1936 = (arg0: Packet, arg1: number, arg2: unknown): void => {
            let var1_2: typeof Shake | typeof class_6;

            if (var19 !== CameraState.field_3040) {
                throw new Error('1138 ');
            }
            const var2_2 = arg0.getPos();
            const var3_2 = arg0.g1();
            var35 = (var3_2 & 1) === 1;
            if (!var35) {
                var12 = 0;
                var14 = false;
                var13 = 0;
                var15 = false;
            }
            if ((var3_2 & 8) !== 0) {
                const var4 = arg0.g1();
                if (var4 !== var37) {
                    var38(var4, true);
                }
            }
            if ((var3_2 & 16) !== 0) {
                const var5 = arg0.g1();
                if (var5 !== var2) {
                    var39(var5, true);
                }
            }
            if ((var3_2 >> 7) & Number(true)) {
                const var6 = arg0.method_116();
                if (((var6 >> CameraUpdateFlags.field_3057) & 1) === 1) {
                    arg0.method_840(var65);
                }
                if (((var6 >> CameraUpdateFlags.field_3058) & 1) === 1) {
                    arg0.method_840(var66);
                }
                if (((var6 >> CameraUpdateFlags.field_3059) & 1) === 1) {
                    arg0.method_840(var67);
                }
                if (((var6 >> CameraUpdateFlags.field_3060) & 1) === 1) {
                    arg0.method_840(var68);
                }
                if (((var6 >> CameraUpdateFlags.field_3061) & 1) === 1) {
                    arg0.method_130();
                    arg0.method_130();
                }
                if (((var6 >> CameraUpdateFlags.field_3062) & 1) === 1) {
                    var93 = arg0.method_130() * 2;
                    var92 = arg0.method_130() * 2;
                }
                if (((var6 >> CameraUpdateFlags.field_3063) & 1) === 1) {
                    var36 = arg0.g1();
                }
                if (((var6 >> CameraUpdateFlags.field_3064) & 1) === 1) {
                    arg0.g3();
                    arg0.g1();
                }
                if (((var6 >> CameraUpdateFlags.field_3065) & 1) === 1) {
                    const var7 = arg0.g1();
                    var50 = (var7 & 1) === 1;
                    var51 = (var7 & 2) === 2;
                }
                if (((var6 >> CameraUpdateFlags.field_3066) & 1) === 1) {
                    const var8 = arg0.g1();
                    for (let var9 = 0; var9 < var8; var9++) {
                        const var10 = arg0.g1();
                        const var11 = arg0.g1();
                        if (var10 === 0) {
                            var47(var11);
                        } else {
                            const var12_2 = arg0.g1();
                            let var13_2 = true;
                            for (let var14_2 = 0; var14_2 < var45.length; var14_2++) {
                                if (var45[var14_2] !== undefined) {
                                    if (var45[var14_2].method_1935() === var11) {
                                        var45[var14_2].method_1936(arg0);
                                        var13_2 = false;
                                        break;
                                    }
                                }
                            }
                            if (var13_2) {
                                if (var12_2 === class_19.field_1835) {
                                    var1_2 = Shake;
                                }
                                if (var12_2 === class_19.field_1836) {
                                    var1_2 = class_6;
                                }
                                const var15_2 = (
                                    var1_2! as ((arg0: { field_1837: number; field_1521: Packet }) => unknown) & typeof var1_2
                                )({
                                    field_1837: var11,
                                    field_1521: arg0
                                });
                                (var46 as ((arg0: typeof var15_2) => void) & typeof var46)(var15_2);
                            }
                        }
                    }
                }
                if (((var6 >> CameraUpdateFlags.field_3067) & 1) === 1) {
                    var57 = arg0.method_116();
                    var58 = arg0.method_130();
                }
                if (((var6 >> CameraUpdateFlags.field_3068) & 1) === 1) {
                    var52 = arg0.g1();
                }
                if (((var6 >> CameraUpdateFlags.field_3069) & 1) === 1) {
                    arg0.method_840(var69);
                    arg0.method_840(var70);
                    var71 = arg0.method_130();
                    var72 = arg0.method_130();
                }
                if (((var6 >> CameraUpdateFlags.field_3070) & 1) === 1) {
                    var53 = arg0.method_130();
                }
                if (((var6 >> CameraUpdateFlags.field_3071) & 1) === 1) {
                    var55 = arg0.method_130();
                }
            }
            if (var1 !== undefined && ((var3_2 >> 5) & 1) === 1) {
                (var1.method_1936 as ((arg0_2: typeof arg0, arg1: typeof arg2) => void) & typeof var1.method_1936)(arg0, arg2);
            }
            if (var3 !== undefined && ((var3_2 >> 6) & 1) === 1) {
                (var3.method_1936 as ((arg0_2: typeof arg0, arg1: typeof arg2) => void) & typeof var3.method_1936)(arg0, arg2);
            }
            if (arg0.getPos() - var2_2 !== arg1) {
                throw new Error('1139 ');
            }
        };
        let var99 = 400;

        // 822 obf: bootstrap.bej._kpt
        this.method_2627 = (): number => {
            return var99;
        };

        // 822 obf: bootstrap.bej._kpv
        this.method_2628 = (arg0: number): void => {
            var99 = arg0;
            var8 = [0, var99, var6];
            var7 = [0, var99, 0];
        };
        var6 = -4500;

        // 822 obf: bootstrap.bej._kpw
        this.method_2629 = (): number => {
            return var6;
        };

        // 822 obf: bootstrap.bej._kpy
        this.method_2630 = (arg0: number): void => {
            var6 = arg0;
            var8 = [0, var99, var6];
        };
        var7 = [0, var99, 0];
        var8 = [0, var99, var6];
        const var100 = quat4.create();
        quat4.method_546(var30, Math.PI / 4, var100);
        var9 = 256;
        var10 = 320;

        // 822 obf: bootstrap.bej._kqa
        this.method_2631 = (arg0: number, arg1: number): void => {
            var9 = arg0;
            var10 = arg1;
        };

        // 822 obf: bootstrap.bej._kqc
        this.method_2632 = (): number => {
            return var9;
        };

        // 822 obf: bootstrap.bej._kqd
        this.method_2633 = (): number => {
            return var10;
        };
        var11 = vec3.create();
        const var101 = 600;
        const var102 = 12;
        const var103 = 24;
        var12 = 0;
        var13 = 0;
        var14 = false;
        var15 = false;

        // 822 obf: bootstrap.bej._kqf
        this.method_2634 = (): void => {
            method_7887(true, true);
        };

        // 822 obf: bootstrap.bej._kqg
        this.method_2635 = (): void => {
            method_7887(true, false);
        };

        // 822 obf: bootstrap.bej._kqh
        this.method_2636 = (): void => {
            method_7887(false, true);
        };

        // 822 obf: bootstrap.bej._kqi
        this.method_2637 = (): void => {
            method_7887(false, false);
        };
        let var104 = true;

        // 822 obf: bootstrap.bej._kqj
        this.method_2638 = (): boolean => {
            return var104;
        };

        // 822 obf: bootstrap.bej._kqk
        this.method_2639 = (arg0: boolean): void => {
            var104 = arg0;
        };
        method_7887 = (arg0: boolean, arg1: boolean) => {
            if (!var35 || (var19 !== CameraState.field_3035 && var19 !== CameraState.field_3038)) {
                return;
            }
            if (arg0 && !var14) {
                if (arg1) {
                    var12 += (var102 - var12) / 2;
                } else {
                    var12 += (-var102 - var12) / 2;
                }
                var14 = true;
                var104 = true;
            }
            if (!arg0 && !var15) {
                if (arg1) {
                    var13 += (var103 - var13) / 2;
                } else {
                    var13 += (-var103 - var13) / 2;
                }
                var15 = true;
                var104 = true;
            }
        };

        // 822 obf: bootstrap.bej.rotate
        this.rotate = (arg0: number[] | Float32Array<ArrayBufferLike>) => {
            if (!var35 || (var19 !== CameraState.field_3035 && var19 !== CameraState.field_3038) || !method_7886()) {
                return;
            }
            (var3 as typeof var3 & { method_2171: (arg0: Float32Array<ArrayBuffer>) => void }).method_2171(var21);
            quat4.method_227(arg0, var21, var21);
            (var3 as typeof var3 & { method_2518: (arg0: Float32Array<ArrayBuffer>) => void }).method_2518(var21);
        };

        // 822 obf: bootstrap.bej._fdg
        this.method_2518 = (arg0: unknown, arg1: unknown, arg2?: unknown) => {
            if (!var35 || (var19 !== CameraState.field_3035 && var19 !== CameraState.field_3038) || !method_7886()) {
                return;
            }
            (var3 as typeof var3 & { method_2518: (arg0: unknown, arg1: unknown, arg2: unknown) => void }).method_2518(arg0, arg1, arg2);
            var104 = true;
        };

        // 822 obf: bootstrap.bej._kqm
        this.method_2640 = (
            arg0: {
                // 822 obf: bootstrap.node
                node: { field_1460: unknown };
            },
            arg1?: boolean
        ): void => {
            if (var19 === CameraState.field_3040) {
                throw new Error('1140 ');
            }
            if (arg1 !== undefined && arg1 && var41 !== undefined) {
                var1 = var41;
            } else if (var37 !== LookatMode.field_1584 || var1 === undefined || (var1 as typeof var1 & { method_2532: () => unknown }).method_2532() !== arg0) {
                if (var1 === undefined || var37 !== LookatMode.field_1584) {
                    var38(LookatMode.field_1584);
                    (vec3.set as ((arg0: typeof var7, arg1: typeof var23) => unknown[]) & typeof vec3.set)(var7, var23);
                } else {
                    (var1 as typeof var1 & { method_2530: (arg0: Float64Array<ArrayBuffer>) => void }).method_2530(var23);
                }
                (
                    var1 as typeof var1 & {
                        method_2533: (arg0: {
                            entity: {
                                // 822 obf: bootstrap.node
                                node: { field_1460: unknown };
                            };
                            field_3023: Float64Array<ArrayBuffer>;
                            field_3025: boolean;
                        }) => void;
                    }
                ).method_2533({
                    entity: arg0,
                    field_3023: var23,
                    field_3025: false
                });
            }

            if (arg1 !== undefined && arg1 && var40 !== undefined) {
                var3 = var40;
            } else if (var2 !== PositionMode.field_1584 || var3 === undefined || (var3 as typeof var3 & { method_2522: () => unknown }).method_2522() !== arg0) {
                if (var3 === undefined || var2 !== PositionMode.field_1584) {
                    var39(PositionMode.field_1584);
                    (vec3.set as ((arg0: typeof var8, arg1: typeof var23) => unknown[]) & typeof vec3.set)(var8, var23);
                    quat4.set(var100, var21);
                } else {
                    (var3 as typeof var3 & { method_2516: (arg0: Float64Array<ArrayBuffer>) => void }).method_2516(var23);
                    (var3 as typeof var3 & { method_2171: (arg0: Float32Array<ArrayBuffer>) => void }).method_2171(var21);
                }
                (
                    var3 as typeof var3 & {
                        method_2521: (arg0: {
                            entity: {
                                // 822 obf: bootstrap.node
                                node: { field_1460: unknown };
                            };
                            field_3023: Float64Array<ArrayBuffer>;
                            field_3024: Float32Array<ArrayBuffer>;
                            field_3025: boolean;
                            field_3026: number;
                        }) => void;
                    }
                ).method_2521({
                    entity: arg0,
                    field_3023: var23,
                    field_3024: var21,
                    field_3025: false,
                    field_3026: 200
                });
            }

            if (var19 !== CameraState.field_3038) {
                vec3.set(arg0.node.field_1460 as unknown[], var1.method_2534()!.field_3041);
                vec3.set(
                    arg0.node.field_1460 as unknown[],
                    (var3.method_2523() as ReturnType<typeof var3.method_2523> & { field_1567: unknown[] }).field_1567
                );
            }
            var40 = undefined;
            var41 = undefined;
            var19 = CameraState.field_3035;
        };
        const var105 = this.method_2640;

        // 822 obf: bootstrap.bej._kqr
        this.method_2641 = (
            arg0: {
                // 822 obf: bootstrap.node
                node: { field_1460: unknown };
            },
            arg1: number
        ): void => {
            if (var19 === CameraState.field_3040) {
                throw new Error('1141 ');
            }
            if (!method_7886()) {
                throw new Error('1142 ');
            }
            if (var42 === undefined) {
                var42 = new Float64Array(3);
            }
            if (var43 === undefined) {
                var43 = new Float64Array(3);
            }
            var3.method_347(var42);
            var1.method_2535(var43);
            var105(arg0, false);
            var80 = arg1;
            var81 = arg1;
            var78 = var77;
            var79 = var77;
            var48();
            var19 = CameraState.field_3038;
            var82 = true;
        };

        // 822 obf: bootstrap.bej._kqt
        this.method_2642 = (arg0: unknown) => {
            if (var19 !== CameraState.field_3040 || var37 !== LookatMode.field_1584 || var2 !== PositionMode.field_1584) {
                return;
            }
            if ((var1 as typeof var1 & { method_2529: unknown }).method_2529 !== undefined) {
                (var1 as typeof var1 & { method_2529: (arg0: unknown) => void }).method_2529(arg0);
            }
            if ((var3 as typeof var3 & { method_2529: unknown }).method_2529 !== undefined) {
                (var3 as typeof var3 & { method_2529: (arg0: unknown) => void }).method_2529(arg0);
            }
        };
        method_7888 = () => {
            if ((var19 !== CameraState.field_3035 && var19 !== CameraState.field_3038) || !method_7886()) {
                return;
            }
            if (var13 !== 0) {
                quat4.method_546(var31, var13 / var101, var21);
                (var3 as typeof var3 & { method_2525: (arg0: number[] | Float32Array<ArrayBufferLike>) => void }).method_2525(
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
                (var3 as typeof var3 & { method_2171: (arg0: Float32Array<ArrayBuffer>) => void }).method_2171(var21);
                quat4.method_243(var21, var30, var23);
                quat4.method_546(var23, var12 / var101, var21);
                (var3 as typeof var3 & { method_2525: (arg0: number[] | Float32Array<ArrayBufferLike>) => void }).method_2525(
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
        const var106 = {} as {
            // 822 obf: bootstrap.bej._fdl
            entity: unknown;
            // 822 obf: bootstrap.bej._kqo
            field_3023: Float64Array;
            // 822 obf: bootstrap.bej._kqp
            field_3024: Float32Array;
            // 822 obf: bootstrap.bej._fdn
            field_3025: unknown;
            // 822 obf: bootstrap.bej._fdp
            field_3026: unknown;
        };
        this.method_2521 = (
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
            quat4.method_546(var31, AngleConversion.method_1603(arg5), var21);
            quat4.method_243(var21, var30, var24);
            (vec3.method_228 as ((arg0: typeof var24) => number[]) & typeof vec3.method_228)(var24);
            quat4.method_546(var24, AngleConversion.method_1603(arg4), var22);
            quat4.method_227(var22, var21, var21);
            if (var2 !== PositionMode.field_1584) {
                var2 = PositionMode.field_1584;
                (var3 as typeof var3 | PositionEntity) = PositionEntity();
            }
            var106.entity = arg0;
            var106.field_3023 = var23;
            var106.field_3024 = var21;
            var106.field_3025 = arg6;
            var106.field_3026 = arg7;
            (
                var3 as typeof var3 & {
                    method_2521: (arg0: {
                        // 822 obf: bootstrap.bej._fdl
                        entity: unknown;
                        // 822 obf: bootstrap.bej._kqo
                        field_3023: Float64Array;
                        // 822 obf: bootstrap.bej._kqp
                        field_3024: Float32Array;
                        // 822 obf: bootstrap.bej._fdn
                        field_3025: unknown;
                        // 822 obf: bootstrap.bej._fdp
                        field_3026: unknown;
                    }) => void;
                }
            ).method_2521(var106);
        };
        const var107 = {} as {
            // 822 obf: bootstrap._fdl
            entity: unknown;
            // 822 obf: bootstrap._kqo
            field_3023: Float64Array;
            // 822 obf: bootstrap._fdn
            field_3025: unknown;
        };

        // 822 obf: bootstrap.bej._ice
        this.method_2533 = (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: unknown): void => {
            var23[0] = arg1;
            var23[1] = arg2;
            var23[2] = arg3;
            if (var37 !== LookatMode.field_1584) {
                var37 = LookatMode.field_1584;
                (var1 as typeof var1 | LookatEntity) = LookatEntity();
            }
            var107.entity = arg0;
            var107.field_3023 = var23;
            var107.field_3025 = arg4;
            (
                var1 as typeof var1 & {
                    method_2533: (arg0: {
                        // 822 obf: bootstrap._fdl
                        entity: unknown;
                        // 822 obf: bootstrap._kqo
                        field_3023: Float64Array;
                        // 822 obf: bootstrap._fdn
                        field_3025: unknown;
                    }) => void;
                }
            ).method_2533(var107);
        };

        // 822 obf: bootstrap.bej.moveTo
        this.moveTo = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean, arg6: unknown): void => {
            if (var19 === CameraState.field_3040) {
                throw new Error('1143 ');
            }
            if (!method_7886()) {
                throw new Error('1144 ');
            }
            if (var19 === CameraState.field_3035) {
                if (var40 !== undefined) {
                }
                var40 = var3;
            }
            if (var2 !== PositionMode.field_3029) {
                var39(PositionMode.field_3029, arg5);
            }
            var24[0] = arg0;
            var24[1] = arg2;
            var24[2] = arg1;
            var3.setDestination(
                CoordFine({
                    field_1460: var24,
                    level: 0
                })
            );
            if (arg5 && arg4 >= CameraHelpers.field_1852) {
                (vec3.set as ((arg0: typeof var24, arg1: unknown[]) => unknown[]) & typeof vec3.set)(
                    var24,
                    (var3.method_2523() as ReturnType<typeof var3.method_2523> & { field_1567: unknown[] }).field_1567
                );
            } else {
                vec3.set(
                    arg6 as unknown[],
                    (var3.method_2523() as ReturnType<typeof var3.method_2523> & { field_1567: unknown[] }).field_1567
                );
            }
            var74 = arg3;
            var76 = arg4;
            var19 = CameraState.field_3036;
        };

        // 822 obf: bootstrap.bej._kqu
        this.method_257 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean, arg6: unknown): void => {
            if (var19 === CameraState.field_3040) {
                throw new Error('1145 ');
            }
            if (!method_7886()) {
                throw new Error('1146 ');
            }
            if (var19 === CameraState.field_3035) {
                if (var41 !== undefined) {
                }
                var41 = var1;
            }
            if (var37 !== LookatMode.field_3029) {
                var38(LookatMode.field_3029, arg5);
            }
            var24[0] = arg0;
            var24[1] = arg2;
            var24[2] = arg1;
            var1.method_2578(
                CoordFine({
                    field_1460: var24,
                    level: 0
                })
            );
            if (arg4 >= CameraHelpers.field_1852) {
                vec3.set(var24, var1.method_2534()!.field_3041);
            } else {
                vec3.set(arg6 as unknown[], var1.method_2534()!.field_3041);
            }
            var73 = arg3;
            var75 = arg4;
            var19 = CameraState.field_3036;
        };

        // 822 obf: bootstrap.bej._kqw
        this.method_2643 = (
            arg0: {
                // 822 obf: bootstrap.node
                node: { field_1460: unknown };
            },
            arg1: number,
            arg2?: number
        ): void => {
            if (var19 === CameraState.field_3040) {
                throw new Error('1147 ');
            }
            if (!method_7886()) {
                throw new Error('1148 ');
            }
            if (var42 === undefined) {
                var42 = new Float64Array(3);
            }
            if (var43 === undefined) {
                var43 = new Float64Array(3);
            }
            var3.method_347(var42);
            var1.method_2535(var43);
            var105(arg0, true);
            const var1_2 = var3.method_2523();
            const var2 = var1.method_2534();
            (vec3.set as ((arg0: typeof var42, arg1: unknown[]) => unknown[]) & typeof vec3.set)(
                var42,
                (var1_2 as typeof var1_2 & { field_1567: unknown[] }).field_1567
            );
            vec3.set(var43, var2!.field_3041);
            var80 = arg1;
            var81 = arg1;
            if (arg2 !== undefined) {
                var78 = arg2;
                var79 = arg2;
            } else {
                var78 = var77;
                var79 = var77;
            }
            var48();
            var19 = CameraState.field_3039;
        };

        // 822 obf: bootstrap.bej._kqy
        this.method_2644 = (arg0: unknown, arg1: unknown, arg2: number, arg3?: number): void => {
            if (var19 !== CameraState.field_3040) {
                throw new Error('1149 ');
            }
            if (var42 === undefined) {
                var42 = vec3.create();
            }
            if (var43 === undefined) {
                var43 = vec3.create();
            }
            (vec3.set as ((arg0: unknown[], arg1: typeof var42) => unknown[]) & typeof vec3.set)(arg0 as unknown[], var42);
            (vec3.set as ((arg0: unknown[], arg1: typeof var43) => unknown[]) & typeof vec3.set)(arg1 as unknown[], var43);
            var80 = arg2;
            var81 = arg2;
            var82 = true;
            if (arg3 !== undefined) {
                var78 = arg3;
                var79 = arg3;
            } else {
                var78 = var77;
                var79 = var77;
            }
            var48();
        };

        // 822 obf: bootstrap.bej._kqz
        this.method_2645 = (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown): void => {
            if (!method_7886()) {
                throw new Error('1150 ');
            }
            var20(CameraState.field_3037);
            var39(PositionMode.field_3034, true);
            var38(LookatMode.field_3034, true);
            (var3 as typeof var3 & { method_2562: (arg0: unknown, arg1: number) => void }).method_2562(arg0, 0);
            (var3 as typeof var3 & { method_2563: (arg0: unknown, arg1: unknown) => void }).method_2563(arg1, arg2);
            (var1 as typeof var1 & { method_2562: (arg0: unknown, arg1: number) => void }).method_2562(arg3, 0);
            (var1 as typeof var1 & { method_2563: (arg0: unknown, arg1: unknown) => void }).method_2563(arg4, arg5);
        };
        if (arg0 !== undefined && arg0.field_3072 !== undefined) {
            var19 = CameraState.field_3035;
        }
    }
}
