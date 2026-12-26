import type { Packet } from '../../../bytepacking/Packet';
import { MapConstants } from '../../../constants/MapConstants';
import { mat4 } from '../../../glMatrix/mat4';
import { quat4 } from '../../../glMatrix/quat4';
import { vec3 } from '../../../glMatrix/vec3';
import { CameraBase } from '../../../graphics/view/CameraBase';
import { AngleConversion } from '../../../math/conversion/AngleConversion';
import { class_4 } from '../../../unidentified/class_4';
import { class_175 } from '../../../unidentified/class_175';
import { class_164 } from '../../../unidentified/class_164';
import { class_78 } from '../../../unidentified/class_78';
import { class_169 } from '../../../unidentified/class_169';
import { class_86 } from '../../../unidentified/class_86';
import { class_152 } from '../../../unidentified/class_152';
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

// 789 obf: bootstrap.md

// 789 obf: bootstrap.md.a
// 789 obf: bootstrap.md
export class Camera extends CameraBase {
    readonly method_2973: () => number;

    readonly method_2974: (arg0: number) => void;

    readonly method_2003: () => boolean;

    readonly method_2004: () => void;

    readonly method_2005: () => void;

    readonly method_2975: () => boolean;

    readonly method_2976: (arg0: boolean) => void;

    readonly method_2977: () => number;

    readonly method_1202: (arg0: number) => void;

    readonly method_2978: () => number;

    readonly method_2979: (arg0: number, arg1?: boolean) => void;

    readonly method_2980: () => number;

    readonly method_2981: (arg0: number, arg1?: boolean) => void;

    readonly method_2982: () => boolean;

    readonly method_2983: (arg0: {
        method_2971: () => number;
        method_1512: (arg0: number) => void;
        apply: (arg0: unknown) => void;
        method_2020: (arg0: Packet) => void;
    }) => void;

    readonly method_2984: (arg0: number) => void;

    readonly method_643;

    readonly method_2985: () => void;

    readonly method_2986: () => number;

    readonly method_2987: (arg0: boolean, arg1: boolean) => void;

    readonly method_2988: () => number;

    readonly method_2989: (arg0: number) => void;

    readonly method_2990: (arg0: number, arg1: number) => void;

    readonly method_2991: (arg0: number, arg1: number, arg2: number) => void;

    readonly method_2992: () => void;

    readonly method_2993: (arg0: number, arg1: number) => void;

    readonly method_2994: () => number;

    readonly method_2995: () => number;

    readonly method_2996: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

    readonly method_2997: () => { width: number; height: number };

    readonly method_2998: (arg0: number, arg1: number) => void;

    override readonly method_565;

    override readonly method_566;

    readonly getNear: () => number;

    readonly method_575: (arg0: number) => void;

    readonly getDistanceForLOD: () => number;

    readonly method_2828: () => void;

    readonly method_2999: () => void;

    readonly method_1512;

    readonly ready: () => boolean;

    override readonly method_563;

    override readonly method_564;

    readonly method_3000: (arg0: unknown) => void;

    readonly method_3001: (arg0: unknown) => void;

    readonly method_3002: (arg0: unknown) => void;

    readonly method_3003: (arg0: Float32Array | Float64Array) => void;

    readonly method_2827: (arg0: unknown) => void;

    readonly method_3004: (arg0: unknown) => void;

    override readonly getViewMatrix;

    readonly method_2008;

    readonly method_1758: (arg0?: CoordFine) => unknown;

    readonly method_2963: (arg0?: CoordFine) => unknown;

    readonly method_2018: (arg0?: number[]) => number;

    readonly method_3005: (arg0: number) => void;

    readonly method_3006: (arg0: number) => void;

    readonly method_3007: (arg0: unknown) => void;

    readonly method_3008: (arg0: unknown) => void;

    readonly method_3009: (arg0: unknown) => void;

    readonly method_3010: (arg0: unknown) => void;

    readonly method_3011: (arg0: unknown, arg1: number) => void;

    readonly method_3012: (arg0: unknown, arg1: number) => void;

    readonly method_3013: (arg0: unknown, arg1: number) => void;

    readonly method_3014: (arg0: unknown) => void;

    readonly method_3015: (arg0: unknown) => void;

    readonly method_2020: (arg0: Packet, arg1: number, arg2: unknown) => void;

    readonly method_3016: () => number;

    readonly method_3017: (arg0: number) => void;

    readonly method_3018: () => number;

    readonly method_3019: (arg0: number) => void;

    readonly method_3020: (arg0: number, arg1: number) => void;

    readonly method_3021: () => number;

    readonly method_3022: () => number;

    readonly field_1588: number;

    readonly method_3023: () => void;

    readonly method_3024: () => void;

    readonly method_3025: () => void;

    readonly method_3026: () => void;

    readonly method_3027: () => boolean;

    readonly method_2247: (arg0: boolean) => void;

    readonly rotate;

    readonly method_2009: (arg0: unknown, arg1: unknown, arg2?: unknown) => void;

    readonly method_3028: (
        arg0: {
            // 789 obf: bootstrap.node
            node: { field_117: unknown };
        },
        arg1?: boolean
    ) => void;

    readonly method_3029: (
        arg0: {
            // 789 obf: bootstrap.node
            node: { field_117: unknown };
        },
        arg1: number
    ) => void;

    readonly method_2243: (arg0: unknown) => void;

    readonly method_2012: (
        arg0: unknown,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: unknown,
        arg7: unknown
    ) => void;

    readonly method_2966: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: unknown) => void;

    readonly moveTo: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean, arg6: unknown) => void;

    readonly method_428: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean, arg6: unknown) => void;

    readonly method_3030: (
        arg0: {
            // 789 obf: bootstrap.node
            node: { field_117: unknown };
        },
        arg1: number,
        arg2?: number
    ) => void;

    readonly method_3031: (arg0: unknown, arg1: unknown, arg2: number, arg3?: number) => void;

    readonly method_3032: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown) => void;

    // 789 obf: bootstrap.md.<init>
    constructor(arg0?: {
        // 789 obf: bootstrap._lia
        field_3344: boolean;
    }) {
        let var1: number;
        let var2: class_78;
        let var3: boolean;
        let method_7753: () => boolean;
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
        let method_7754: (arg0: boolean, arg1: boolean) => void;
        let method_7755: () => void;

        super();
        let var18: number = CameraState.field_3321;

        // 789 obf: bootstrap.md._kii
        this.method_2973 = (): number => {
            return var18;
        };

        // 789 obf: bootstrap.md._kij
        this.method_2974 = (arg0: number): void => {
            if (var18 === CameraState.field_3321) {
                if (arg0 !== CameraState.field_3321) {
                    throw new Error('786 ' + arg0);
                }
            } else {
                if (arg0 === CameraState.field_3321) {
                    throw new Error('787 ');
                }
                var18 = arg0;
            }
        };
        const var19 = this.method_2974;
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
        const var32 = [CameraMovement.field_3298, 0, 0];

        // 789 obf: bootstrap.md._eze
        this.method_2003 = (): boolean => {
            return var1 === PositionMode.field_1620 && (var2 as typeof var2 & { method_2003: () => boolean }).method_2003();
        };

        // 789 obf: bootstrap.md._ezg
        this.method_2004 = () => {
            if (var1 !== PositionMode.field_1620) {
                return;
            }
            (var2 as typeof var2 & { method_2004: () => void }).method_2004();
            CameraHelpers.method_1959(256, 0, 0, var20);
            (var2 as typeof var2 & { method_2009: (arg0: Float32Array<ArrayBuffer>) => void }).method_2009(var20);
        };

        // 789 obf: bootstrap.md._ezi
        this.method_2005 = () => {
            if (var1 !== PositionMode.field_1620) {
                return;
            }
            (var2 as typeof var2 & { method_2005: () => void }).method_2005();
        };
        let var33 = true;

        // 789 obf: bootstrap.md._kik
        this.method_2975 = (): boolean => {
            return var33;
        };

        // 789 obf: bootstrap.md._kil
        this.method_2976 = (arg0: boolean): void => {
            var33 = arg0;
        };
        let var34: number = class_175.field_3311;

        // 789 obf: bootstrap.md._kim
        this.method_2977 = (): number => {
            return var34;
        };

        // 789 obf: bootstrap.md._kio
        this.method_1202 = (arg0: number): void => {
            if (arg0 !== class_175.field_3311) {
                throw new Error('788 ');
            }
            var34 = arg0;
        };
        let var35: number;
        let var36: class_164;

        // 789 obf: bootstrap.md._kip
        this.method_2978 = (): number => {
            return var35;
        };

        // 789 obf: bootstrap.md._kiq
        this.method_2979 = (arg0: number, arg1?: boolean): void => {
            if (!arg1 && !var33) {
                throw new Error('789 ');
            }
            const selector = arg0;
            if (selector === LookatMode.field_2232) {
                var36 = new class_164();
            } else if (selector === LookatMode.field_1620) {
                (var36 as typeof var36 | LookatEntity) = LookatEntity();
            } else if (selector === LookatMode.field_2233) {
                (var36 as typeof var36 | class_86) = new class_86({ field_3302: SplineMovement.field_3300 });
            } else if (selector === LookatMode.field_2235) {
                (var36 as typeof var36 | class_86) = new class_86({ field_3302: SplineMovement.field_3299 });
            } else if (selector === LookatMode.field_2236) {
                (var36 as typeof var36 | LookatSplineMatchPosition) = new LookatSplineMatchPosition();
            } else if (selector === LookatMode.field_2237) {
                (var36 as typeof var36 | class_86) = new class_86({ field_3302: SplineMovement.field_3301 });
            } else {
                throw new Error('790 ' + arg0);
            }
            var35 = arg0;
        };
        const var37 = this.method_2979;

        // 789 obf: bootstrap.md._kis
        this.method_2980 = (): number => {
            return var1;
        };

        // 789 obf: bootstrap.md._kiu
        this.method_2981 = (arg0: number, arg1?: boolean): void => {
            if (!arg1 && !var33) {
                throw new Error('791 ');
            }
            const selector2 = arg0;
            if (selector2 === PositionMode.field_2232) {
                var2 = new class_78();
            } else if (selector2 === PositionMode.field_1620) {
                (var2 as typeof var2 | PositionEntity) = PositionEntity();
            } else if (selector2 === PositionMode.field_2233) {
                (var2 as typeof var2 | class_4) = new class_4({ field_3302: SplineMovement.field_3300 });
            } else if (selector2 === PositionMode.field_2235) {
                (var2 as typeof var2 | class_4) = new class_4({ field_3302: SplineMovement.field_3299 });
            } else if (selector2 === PositionMode.field_2237) {
                (var2 as typeof var2 | class_4) = new class_4({ field_3302: SplineMovement.field_3301 });
            } else {
                throw new Error('792 ' + arg0);
            }
            var1 = arg0;
        };
        const var38 = this.method_2981;
        let var39: typeof var2 | undefined = undefined;
        let var40: typeof var36 | undefined = undefined;
        let var41: Float64Array | Float32Array | undefined = undefined;
        let var42: Float64Array | Float32Array | undefined = undefined;
        let var43 = false;
        this.method_2982 = (): boolean => {
            const var1 = var43;
            var43 = false;
            return var1;
        };
        const var44: {
            method_1512: (arg0: number) => void;
            apply: (arg0: unknown) => void;
            method_2971: () => number;
            method_2020: (arg0: Packet) => void;
        }[] = [];
        this.method_2983 = (arg0): void => {
            var44[arg0.method_2971()] = arg0;
        };
        const var45 = this.method_2983;
        this.method_2984 = (arg0: number): void => {
            delete var44[arg0];
        };
        const var46 = this.method_2984;

        // 789 obf: bootstrap.md._kiz
        this.method_643 = (arg0: number) => {
            return var44[arg0];
        };

        // 789 obf: bootstrap.md._kjb
        this.method_2985 = (): void => {
            var44.length = 0;
        };
        const var47 = this.method_2985;
        let var48 = 0;
        this.method_2986 = (): number => {
            var48++;
            if (var48 === 126) {
                var48 = 0;
            }
            return var48;
        };
        let var49 = true;
        let var50 = true;
        this.method_2987 = (arg0: boolean, arg1: boolean): void => {
            var49 = arg0;
            var50 = arg1;
        };
        let var51 = CameraMovement.field_3296;

        // 789 obf: bootstrap.md._kjf
        this.method_2988 = (): number => {
            return var51;
        };

        // 789 obf: bootstrap.md._kjg
        this.method_2989 = (arg0: number): void => {
            var51 = arg0;
        };
        let var52 = 0.05;
        const method_7751 = () => {
            if (var18 === CameraState.field_3321) {
                return var52;
            } else {
                return 1;
            }
        };
        let var54 = 0.05;
        const method_7752 = () => {
            if (var18 === CameraState.field_3321) {
                return var54;
            } else {
                return 1;
            }
        };
        let var56 = 0;
        let var57 = 1;
        this.method_2990 = (arg0: number, arg1: number): void => {
            var56 = arg0;
            var57 = arg1;
        };
        const var58 = 10 * MapConstants.field_101;
        let var59 = var58;
        const var60 = 10;
        let var61 = var60;
        const var62 = 1;
        let var63 = var62;

        // 789 obf: bootstrap.md._kjk
        this.method_2991 = (arg0: number, arg1: number, arg2: number): void => {
            var59 = arg0;
            var61 = arg1;
            var63 = arg2;
        };

        // 789 obf: bootstrap.md._kjm
        this.method_2992 = (): void => {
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
        let var82 = CameraHelpers.field_2164;
        let var83 = CameraHelpers.field_2164;

        // 789 obf: bootstrap.md._kjn
        this.method_2993 = (arg0: number, arg1: number): void => {
            var82 = arg0;
            var83 = arg1;
        };

        // 789 obf: bootstrap.md._kjo
        this.method_2994 = (): number => {
            return var82;
        };

        // 789 obf: bootstrap.md._kjp
        this.method_2995 = (): number => {
            return var83;
        };
        let var84 = CameraHelpers.field_2164;
        let var85 = CameraHelpers.field_2165;
        let var86: number | undefined;
        let var87: number | undefined;
        let var88: number | undefined;
        let var89: number | undefined;
        this.method_2996 = (arg0: number, arg1: number, arg2: number, arg3: number): void => {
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
        this.method_2997 = () => var90;
        let var91 = (2 * CameraHelpers.field_2164 * Math.PI) / 180;
        let var92 = (2 * CameraHelpers.field_2165 * Math.PI) / 180;

        // 789 obf: bootstrap.md._kju
        this.method_2998 = (arg0: number, arg1: number): void => {
            var91 = arg0;
            var92 = arg1;
        };

        // 789 obf: bootstrap.md._kjw
        this.method_565 = () => {
            if (var18 === CameraState.field_3321) {
                return (var91 * 180) / Math.PI;
            } else {
                return var84;
            }
        };

        // 789 obf: bootstrap.md._kjy
        this.method_566 = () => {
            if (var18 === CameraState.field_3321) {
                return Math.tan(var92 / 4) / Math.tan(var91 / 4);
            } else {
                return var85 / var84;
            }
        };
        let var93 = CameraHelpers.field_2168;

        // 789 obf: bootstrap.md._kka
        this.getNear = (): number => {
            return var93;
        };

        // 789 obf: bootstrap.md._kkc
        this.method_575 = (arg0: number): void => {
            var93 = arg0;
            if (var93 < 1) {
                var93 = CameraHelpers.field_2168;
            }
            var3 = true;
        };
        let var94: number;
        var3 = true;

        // 789 obf: bootstrap.md._kke
        this.getDistanceForLOD = (): number => {
            if (var3) {
                var94 = LODConstants.getDistanceForLOD();
                var94 = Math.min(var94, var93 * CameraHelpers.field_2169 + MapConstants.field_101 / 2);
                var3 = false;
            }
            return var94;
        };

        // 789 obf: bootstrap.md._kkf
        this.method_2828 = (): void => {
            var3 = true;
        };
        let var95 = -1;
        this.method_2999 = (): void => {
            var95 = -1;
        };

        this.method_1512 = (arg0: number, arg1: unknown, arg2: unknown, arg3: number, arg4: number): void => {
            let var1: number;
            if (var95 === -1) {
                var1 = 1;
            } else {
                var1 = arg0 - var95;
            }
            var95 = arg0;
            let var2_2 = arg3 - CameraHelpers.field_2162;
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
            if (!method_7753()) {
                quat4.set(var31, var20);
            } else {
                var36.method_2953(var25);
                var2.method_573(var26);
                (vec3.method_373 as ((arg0: typeof var25, arg1: typeof var26, arg2: typeof var22) => number[]) & typeof vec3.method_373)(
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
                    ) + (vec3.method_375 as ((arg0: typeof var25, arg1: typeof var26) => number) & typeof vec3.method_375)(var25, var26);
                quat4.normalize(var20);
                if (quat4.method_572(var20) === 0) {
                    var20[3] = 1;
                }
            }
            if (var36 !== undefined) {
                if (var18 === CameraState.field_3318 || (var36 as typeof var36 & { method_2957: unknown }).method_2957 !== undefined) {
                    (
                        var36 as typeof var36 & {
                            method_1512: (arg0: number, arg1: Float32Array<ArrayBufferLike>, arg2: Float32Array<ArrayBufferLike>) => void;
                        }
                    ).method_1512(var1, var64, var66);
                } else {
                    const var4_2 = var36.method_2961();
                    if (var4_2 !== undefined) {
                        if (var18 === CameraState.field_3317) {
                            if (var2 !== undefined) {
                                const var5_2: {
                                    // 789 obf: bootstrap._cbw
                                    field_1659: number[];
                                    // 789 obf: bootstrap._faa
                                    field_2177: number[];
                                    // 789 obf: bootstrap._dwf
                                    field_2178: number[];
                                } = (
                                    var2.method_2014 as ((
                                        arg0: number
                                    ) => { field_1659: Float32Array; field_2177: Float32Array; field_2178: Float32Array } | undefined) &
                                        typeof var2.method_2014
                                )(method_7752()) as ReturnType<typeof var2.method_2014> & {
                                    // 789 obf: bootstrap._cbw
                                    field_1659: number[];
                                    // 789 obf: bootstrap._faa
                                    field_2177: number[];
                                    // 789 obf: bootstrap._dwf
                                    field_2178: number[];
                                };
                                if (var5_2 !== undefined) {
                                    LegacyCameraMovement.method_2969(
                                        var1,
                                        var5_2.field_1659,
                                        var4_2.field_3314 as typeof var4_2.field_3314 & number[],
                                        (var4_2 as typeof var4_2 & { field_3315: number[] }).field_3315,
                                        var72,
                                        var74
                                    );
                                }
                                (
                                    vec3.method_370 as ((arg0: number[], arg1: number[], arg2: typeof var22) => number[]) &
                                        typeof vec3.method_370
                                )(var4_2.field_3314 as typeof var4_2.field_3314 & number[], var5_2.field_1659, var22);
                                let var6 = -var22[1];
                                const var7_2 = Math.sqrt(var22[0] * var22[0] + var22[2] * var22[2]);
                                const var8_2 = Math.atan(var6 / var7_2);
                                if (var8_2 < CameraHelpers.field_2160) {
                                    var6 = Math.tan(CameraHelpers.field_2160) * var7_2;
                                    var4_2.field_3314[1] = var5_2.field_1659[1] - var6;
                                } else if (var8_2 > CameraHelpers.field_2161) {
                                    if (var7_2 === 0) {
                                        var4_2.field_3314[2] =
                                            var5_2.field_1659[2] + var6 * Math.tan(Math.PI / 2 - CameraHelpers.field_2161);
                                    } else {
                                        var6 = Math.tan(CameraHelpers.field_2161) * var7_2;
                                        var4_2.field_3314[1] = var5_2.field_1659[1] - var6;
                                    }
                                }
                            }
                        } else if (var18 === CameraState.field_3320 || var81) {
                            var36.method_2953(var22);
                            var36.method_2960(var23);
                            const var9_2 = DeceleratingMovement.method_2967(arg0 - var79, var77, var42, var22, var23);
                            (var36 as typeof var36 & { method_2964: (arg0: Float64Array<ArrayBuffer>) => void }).method_2964(var23);
                            (
                                vec3.method_370 as ((
                                    arg0: typeof var22,
                                    arg1: typeof var23,
                                    arg2: Float32Array<ArrayBufferLike>
                                ) => number[]) &
                                    typeof vec3.method_370
                            )(var22, var23, var4_2.field_3314);
                            if (var9_2) {
                                var41 = undefined;
                                var42 = undefined;
                                var81 = false;
                                if (var18 === CameraState.field_3320) {
                                    var18 = CameraState.field_3316;
                                }
                            }
                        } else {
                            if (var51 === CameraMovement.field_3295) {
                                (
                                    CameraMovement.method_2947 as ((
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
                                    ) => ReturnType<typeof CameraMovement.method_2947>) &
                                        typeof CameraMovement.method_2947
                                )(
                                    var1,
                                    var4_2.field_3314,
                                    var4_2.field_3315,
                                    (var4_2 as typeof var4_2 & { field_2178: number[] }).field_2178,
                                    var66,
                                    var64,
                                    var56,
                                    var57,
                                    var59,
                                    var61
                                );
                            }
                            if (var51 === CameraMovement.field_3296) {
                                (
                                    CameraMovement.method_2948 as ((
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
                                    ) => ReturnType<typeof CameraMovement.method_2948>) &
                                        typeof CameraMovement.method_2948
                                )(
                                    var1,
                                    var4_2.field_3314,
                                    var20,
                                    var4_2.field_3315,
                                    var4_2.field_2178,
                                    var66,
                                    var64,
                                    var56,
                                    var57,
                                    var59,
                                    var61
                                );
                            }
                            if (var51 === CameraMovement.field_3297) {
                                (
                                    CameraMovement.method_2949 as ((
                                        arg0: number,
                                        arg1: Float32Array<ArrayBufferLike>,
                                        arg2: typeof var20,
                                        arg3: Float32Array<ArrayBufferLike>,
                                        arg4: Float32Array<ArrayBufferLike>,
                                        arg5: typeof var68,
                                        arg6: number,
                                        arg7: number,
                                        arg8: number
                                    ) => ReturnType<typeof CameraMovement.method_2949>) &
                                        typeof CameraMovement.method_2949
                                )(var1, var4_2.field_3314, var20, var4_2.field_3315, var4_2.field_2178, var68, var70, var59, var63);
                            }
                        }
                    }
                }
            }
            if (var2 !== undefined) {
                if ((var2 as typeof var2 & { method_2017: unknown }).method_2017 !== undefined) {
                    (
                        var2 as typeof var2 & { method_2017: (arg0: unknown, arg1: unknown, arg2: boolean, arg3: boolean) => void }
                    ).method_2017(arg1, arg2, var50, var49);
                }
                if (var18 === CameraState.field_3318 || (var2 as typeof var2 & { method_2957: unknown }).method_2957 !== undefined) {
                    (
                        var2 as typeof var2 & {
                            method_1512: (arg0: number, arg1: Float32Array<ArrayBufferLike>, arg2: Float32Array<ArrayBufferLike>) => void;
                        }
                    ).method_1512(var1, var65, var67);
                    if ((var2 as typeof var2 & { method_2959: () => unknown }).method_2959()) {
                        var43 = true;
                    }
                } else {
                    method_7755();
                    const var10_2: {
                        // 789 obf: bootstrap._cbw
                        field_1659: number[];
                        // 789 obf: bootstrap._faa
                        field_2177: number[];
                        // 789 obf: bootstrap._dwf
                        field_2178: number[];
                    } = (
                        var2.method_2014 as ((
                            arg0: number
                        ) => { field_1659: Float32Array; field_2177: Float32Array; field_2178: Float32Array } | undefined) &
                            typeof var2.method_2014
                    )(method_7752()) as ReturnType<typeof var2.method_2014> & {
                        // 789 obf: bootstrap._cbw
                        field_1659: number[];
                        // 789 obf: bootstrap._faa
                        field_2177: number[];
                        // 789 obf: bootstrap._dwf
                        field_2178: number[];
                    };
                    if (var10_2 !== undefined) {
                        if (var18 === CameraState.field_3317) {
                            LegacyCameraMovement.method_2968(var1, var10_2.field_1659, var10_2.field_2177, var73, var75);
                        } else if (var18 === CameraState.field_3320 || var81) {
                            var2.method_573(var22);
                            (var2 as typeof var2 & { method_2015: (arg0: Float64Array<ArrayBuffer>) => void }).method_2015(var23);
                            const var11 = DeceleratingMovement.method_2967(arg0 - var80, var78, var41, var22, var23);
                            (var2 as typeof var2 & { method_2006: (arg0: Float64Array<ArrayBuffer>) => void }).method_2006(var23);
                            (var2 as typeof var2 & { method_2008: (arg0: Float32Array<ArrayBuffer>) => void }).method_2008(var20);
                            quat4.method_414(var20, var23);
                            (
                                vec3.method_370 as ((arg0: typeof var22, arg1: typeof var23, arg2: number[]) => number[]) &
                                    typeof vec3.method_370
                            )(var22, var23, var10_2.field_1659);
                            if (var11) {
                                var41 = undefined;
                                var42 = undefined;
                                var81 = false;
                                if (var18 === CameraState.field_3320) {
                                    var18 = CameraState.field_3316;
                                }
                            }
                        } else {
                            if (var51 === CameraMovement.field_3295) {
                                (
                                    CameraMovement.method_2947 as ((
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
                                    ) => ReturnType<typeof CameraMovement.method_2947>) &
                                        typeof CameraMovement.method_2947
                                )(
                                    var1,
                                    var10_2.field_1659,
                                    var10_2.field_2177,
                                    var10_2.field_2178,
                                    var67,
                                    var65,
                                    var56,
                                    var57,
                                    var59,
                                    var61
                                );
                            }
                            if (var51 === CameraMovement.field_3296) {
                                (
                                    CameraMovement.method_2948 as ((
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
                                    ) => ReturnType<typeof CameraMovement.method_2948>) &
                                        typeof CameraMovement.method_2948
                                )(
                                    var1,
                                    var10_2.field_1659,
                                    var20,
                                    var10_2.field_2177,
                                    var10_2.field_2178,
                                    var67,
                                    var65,
                                    var56,
                                    var57,
                                    var59,
                                    var61
                                );
                            }
                            if (var51 === CameraMovement.field_3297) {
                                (
                                    CameraMovement.method_2949 as ((
                                        arg0: number,
                                        arg1: number[],
                                        arg2: typeof var20,
                                        arg3: unknown,
                                        arg4: unknown,
                                        arg5: typeof var69,
                                        arg6: number,
                                        arg7: number,
                                        arg8: number
                                    ) => ReturnType<typeof CameraMovement.method_2949>) &
                                        typeof CameraMovement.method_2949
                                )(var1, var10_2.field_1659, var20, var10_2.field_2177, var10_2.field_2178, var69, var71, var59, var63);
                            }
                        }
                    }
                    if (var18 === CameraState.field_3316 || var18 === CameraState.field_3319 || var18 === CameraState.field_3320) {
                        var2_2 = arg3 - CameraHelpers.field_2162;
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
                        (var2 as typeof var2 & { method_2007: (arg0: Float32Array<ArrayBufferLike>) => void }).method_2007(var10);
                    }
                }
            }
            for (let var14 = 0; var14 < var44.length; var14++) {
                if (var44[var14] !== undefined) {
                    var44[var14].method_1512(var1);
                }
            }
        };

        this.ready = (): boolean => {
            return method_7753();
        };
        const var96 = this.ready;
        method_7753 = (): boolean => var36 !== undefined && var36.ready() && var2 !== undefined && var2.ready();

        this.method_563 = (arg0: Float64Array): void => {
            if (!var36.ready() || !var2.ready()) {
                throw new Error('793 ');
            }
            var36.method_2953(var22);
            var2.method_573(var23);
            vec3.normalize(
                (vec3.method_370 as ((arg0_2: typeof var22, arg1: typeof var23, arg2: typeof arg0) => number[]) & typeof vec3.method_370)(
                    var22,
                    var23,
                    arg0
                )
            );
        };
        const var97 = this.method_563;

        // 789 obf: bootstrap.md._kkt
        this.method_564 = (arg0: unknown): void => {
            if (!var2.ready()) {
                throw new Error('794 ');
            }
            var2.method_573(arg0);
        };

        // 789 obf: bootstrap.md._kkv
        this.method_3000 = (arg0: unknown): void => {
            if (!var2.ready()) {
                throw new Error('795 ');
            }
            var2.method_2010(arg0);
        };

        // 789 obf: bootstrap.md._kkx
        this.method_3001 = (arg0: unknown): void => {
            if (!var2.ready()) {
                throw new Error('796 ');
            }
            (var2 as typeof var2 & { method_2011: (arg0: unknown) => void }).method_2011(arg0);
        };

        // 789 obf: bootstrap.md._kkz
        this.method_3002 = (arg0: unknown): void => {
            if (!var2.ready()) {
                throw new Error('797 ');
            }
            (var2 as typeof var2 & { method_2006: (arg0: unknown) => void }).method_2006(arg0);
        };

        // 789 obf: bootstrap.md._klb
        this.method_3003 = (arg0: Float32Array | Float64Array): void => {
            if (!var36.ready()) {
                throw new Error('798 ');
            }
            var36.method_2953(arg0);
        };

        // 789 obf: bootstrap.md._klc
        this.method_2827 = (arg0: unknown): void => {
            if (!var36.ready()) {
                throw new Error('799 ');
            }
            var36.method_2954(arg0);
        };

        // 789 obf: bootstrap.md._kle
        this.method_3004 = (arg0: unknown): void => {
            if (!var36.ready()) {
                throw new Error('800 ');
            }
            (var36 as typeof var36 & { method_2964: (arg0: unknown) => void }).method_2964(arg0);
        };

        // 789 obf: bootstrap.md._klg
        this.getViewMatrix = (arg0: number[] | Float32Array<ArrayBufferLike>): void => {
            if (!var36.ready() || !var2.ready()) {
                throw new Error('801 ');
            }
            const var1 = var36.method_2955();
            var97(var22);
            quat4.method_567(var22, var1, var20);
            quat4.method_414(var20, var29, var23);
            const var2_2 = Math.abs(
                (vec3.method_375 as ((arg0: typeof var22, arg1: typeof var23) => number) & typeof vec3.method_375)(var22, var23)
            );
            if (var2_2 === 1) {
                (vec3.set as ((arg0: typeof var30, arg1: typeof var23) => unknown[]) & typeof vec3.set)(var30, var23);
            }
            var2.method_573(var26);
            var36.method_2953(var25);
            mat4.method_428(var26, var25, var23, arg0);
            mat4.scale(arg0, var27);
            for (let var3 = 0; var3 < var44.length; var3++) {
                if (var44[var3] !== undefined) {
                    var44[var3].apply(arg0);
                }
            }
            mat4.inverse(arg0);
        };

        // 789 obf: bootstrap.md._ezn
        this.method_2008 = (arg0: number[] | Float32Array<ArrayBufferLike>, arg1?: unknown) => {
            if ((var2 as typeof var2 & { method_2008: unknown }).method_2008 === undefined) {
                quat4.set(var31, arg0);
                return;
            }
            (var2 as typeof var2 & { method_2008: (arg0: unknown, arg1: unknown) => void }).method_2008(arg0, arg1);
        };

        // 789 obf: bootstrap.md._fad
        this.method_1758 = (arg0?: CoordFine) => {
            if (!var2.ready()) {
                throw new Error('802 ');
            }
            if (arg0 === undefined) {
                arg0 = CoordFine();
            }
            return var2.method_1758(arg0);
        };

        // 789 obf: bootstrap.md._dwh
        this.method_2963 = (arg0?: CoordFine) => {
            if (!var36.ready()) {
                throw new Error('803 ');
            }
            if (arg0 === undefined) {
                arg0 = CoordFine();
            }
            return var36.method_2963(arg0);
        };

        // 789 obf: bootstrap.md._faj
        this.method_2018 = (arg0?: number[]): number => {
            if (!var96()) {
                return 0;
            }
            if ((var2 as typeof var2 & { method_2018: unknown }).method_2018 === undefined) {
                if (arg0 !== undefined) {
                    arg0[0] = 0;
                    arg0[1] = 0;
                }
                return 0;
            }
            return (var2 as typeof var2 & { method_2018: (arg0: number[]) => number }).method_2018(arg0!);
        };

        // 789 obf: bootstrap.md._klh
        this.method_3005 = (arg0: number): void => {
            if (!var33) {
                throw new Error('804 ');
            }
            if (var18 !== CameraState.field_3321) {
                throw new Error('805 ');
            }
            var52 = arg0;
        };

        // 789 obf: bootstrap.md._kli
        this.method_3006 = (arg0: number): void => {
            if (!var33) {
                throw new Error('806 ');
            }
            if (var18 !== CameraState.field_3321) {
                throw new Error('807 ');
            }
            var54 = arg0;
        };

        // 789 obf: bootstrap.md._kjg
        this.method_2989 = (arg0: number): void => {
            if (!var33) {
                throw new Error('808 ');
            }
            if (var18 !== CameraState.field_3321) {
                throw new Error('809 ');
            }
            var51 = arg0;
        };

        // 789 obf: bootstrap.md._klk
        this.method_3007 = (arg0: unknown): void => {
            if (!var33 || !CameraMovement.method_2945(var51)) {
                throw new Error('810 ');
            }
            if (var18 !== CameraState.field_3321) {
                throw new Error('811 ');
            }
            vec3.set(arg0 as unknown[], var66);
        };

        // 789 obf: bootstrap.md._klm
        this.method_3008 = (arg0: unknown): void => {
            if (!var33 || !CameraMovement.method_2945(var51)) {
                throw new Error('812 ');
            }
            if (var18 !== CameraState.field_3321) {
                throw new Error('813 ');
            }
            vec3.set(arg0 as unknown[], var67);
        };

        // 789 obf: bootstrap.md._kln
        this.method_3009 = (arg0: unknown): void => {
            if (!var33 || !CameraMovement.method_2945(var51)) {
                throw new Error('814 ');
            }
            if (var18 !== CameraState.field_3321) {
                throw new Error('815 ');
            }
            vec3.set(arg0 as unknown[], var64);
        };

        // 789 obf: bootstrap.md._klp
        this.method_3010 = (arg0: unknown): void => {
            if (!var33 || !CameraMovement.method_2945(var51)) {
                throw new Error('816 ');
            }
            if (var18 !== CameraState.field_3321) {
                throw new Error('817 ');
            }
            vec3.set(arg0 as unknown[], var65);
        };

        // 789 obf: bootstrap.md._klq
        this.method_3011 = (arg0: unknown, arg1: number): void => {
            if (!var33 || CameraMovement.method_2945(var51)) {
                throw new Error('818 ');
            }
            if (var18 !== CameraState.field_3321) {
                throw new Error('819 ');
            }
            vec3.set(arg0 as unknown[], var68);
            vec3.set(arg0 as unknown[], var69);
            var70 = arg1;
            var71 = arg1;
        };

        // 789 obf: bootstrap.md._klr
        this.method_3012 = (arg0: unknown, arg1: number): void => {
            if (!var33 || CameraMovement.method_2945(var51)) {
                throw new Error('820 ');
            }
            if (var18 !== CameraState.field_3321) {
                throw new Error('821 ');
            }
            vec3.set(arg0 as unknown[], var68);
            var70 = arg1;
        };

        // 789 obf: bootstrap.md._klt
        this.method_3013 = (arg0: unknown, arg1: number): void => {
            if (!var33 || CameraMovement.method_2945(var51)) {
                throw new Error('822 ');
            }
            if (var18 !== CameraState.field_3321) {
                throw new Error('823 ');
            }
            vec3.set(arg0 as unknown[], var69);
            var71 = arg1;
        };

        // 789 obf: bootstrap.md._klu
        this.method_3014 = (arg0: unknown): void => {
            if (!var33) {
                throw new Error('824 ');
            }
            if (var18 !== CameraState.field_3321) {
                throw new Error('825 ');
            }
            if (var36 === undefined) {
                throw new Error('826 ');
            }
            (var36.method_2962 as ((arg0_2: typeof arg0) => void) & typeof var36.method_2962)(arg0);
        };

        // 789 obf: bootstrap.md._klv
        this.method_3015 = (arg0: unknown): void => {
            if (!var33) {
                throw new Error('827 ');
            }
            if (var18 !== CameraState.field_3321) {
                throw new Error('828 ');
            }
            if (var2 === undefined) {
                throw new Error('829 ');
            }
            (var2.setDestination as ((arg0_2: typeof arg0) => void) & typeof var2.setDestination)(arg0);
        };

        // 789 obf: bootstrap.md._kf
        this.method_2020 = (arg0: Packet, arg1: number, arg2: unknown): void => {
            let var1_2: typeof Shake | typeof class_152;

            if (var18 !== CameraState.field_3321) {
                throw new Error('830 ');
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
                const var6 = arg0.method_46();
                if (((var6 >> CameraUpdateFlags.field_3322) & 1) === 1) {
                    arg0.method_304(var64);
                }
                if (((var6 >> CameraUpdateFlags.field_3323) & 1) === 1) {
                    arg0.method_304(var65);
                }
                if (((var6 >> CameraUpdateFlags.field_3324) & 1) === 1) {
                    arg0.method_304(var66);
                }
                if (((var6 >> CameraUpdateFlags.field_3325) & 1) === 1) {
                    arg0.method_304(var67);
                }
                if (((var6 >> CameraUpdateFlags.field_3326) & 1) === 1) {
                    arg0.method_47();
                    arg0.method_47();
                }
                if (((var6 >> CameraUpdateFlags.field_3327) & 1) === 1) {
                    var92 = arg0.method_47() * 2;
                    var91 = arg0.method_47() * 2;
                }
                if (((var6 >> CameraUpdateFlags.field_3328) & 1) === 1) {
                    var34 = arg0.g1();
                }
                if (((var6 >> CameraUpdateFlags.field_3329) & 1) === 1) {
                    arg0.g3();
                    arg0.g1();
                }
                if (((var6 >> CameraUpdateFlags.field_3330) & 1) === 1) {
                    const var7 = arg0.g1();
                    var49 = (var7 & 1) === 1;
                    var50 = (var7 & 2) === 2;
                }
                if (((var6 >> CameraUpdateFlags.field_3331) & 1) === 1) {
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
                                    if (var44[var14_2].method_2971() === var11_2) {
                                        var44[var14_2].method_2020(arg0);
                                        var13_2 = false;
                                        break;
                                    }
                                }
                            }
                            if (var13_2) {
                                if (var12_2 === class_169.field_3338) {
                                    var1_2 = Shake;
                                }
                                if (var12_2 === class_169.field_3339) {
                                    var1_2 = class_152;
                                }
                                const var15 = (var1_2! as ((arg0: { field_3340: number; field_120: Packet }) => unknown) & typeof var1_2)({
                                    field_3340: var11_2,
                                    field_120: arg0
                                });
                                (var45 as ((arg0: typeof var15) => void) & typeof var45)(var15);
                            }
                        }
                    }
                }
                if (((var6 >> CameraUpdateFlags.field_3332) & 1) === 1) {
                    var56 = arg0.method_46();
                    var57 = arg0.method_47();
                }
                if (((var6 >> CameraUpdateFlags.field_3333) & 1) === 1) {
                    var51 = arg0.g1();
                }
                if (((var6 >> CameraUpdateFlags.field_3334) & 1) === 1) {
                    arg0.method_304(var68);
                    arg0.method_304(var69);
                    var70 = arg0.method_47();
                    var71 = arg0.method_47();
                }
                if (((var6 >> CameraUpdateFlags.field_3335) & 1) === 1) {
                    var52 = arg0.method_47();
                }
                if (((var6 >> CameraUpdateFlags.field_3336) & 1) === 1) {
                    var54 = arg0.method_47();
                }
            }
            if (var36 !== undefined && ((var3 >> 5) & 1) === 1) {
                (var36.method_2020 as ((arg0_2: typeof arg0, arg1: typeof arg2) => void) & typeof var36.method_2020)(arg0, arg2);
            }
            if (var2 !== undefined && ((var3 >> 6) & 1) === 1) {
                (var2.method_2020 as ((arg0_2: typeof arg0, arg1: typeof arg2) => void) & typeof var2.method_2020)(arg0, arg2);
            }
            if (arg0.getPos() - var2_2 !== arg1) {
                throw new Error('831 ');
            }
        };
        let var98 = 400;

        // 789 obf: bootstrap.md._klw
        this.method_3016 = (): number => {
            return var98;
        };

        // 789 obf: bootstrap.md._klx
        this.method_3017 = (arg0: number): void => {
            var98 = arg0;
            var7 = [0, var98, var5];
            var6 = [0, var98, 0];
        };
        var5 = -4500;

        // 789 obf: bootstrap.md._kly
        this.method_3018 = (): number => {
            return var5;
        };

        // 789 obf: bootstrap.md._klz
        this.method_3019 = (arg0: number): void => {
            var5 = arg0;
            var7 = [0, var98, var5];
        };
        var6 = [0, var98, 0];
        var7 = [0, var98, var5];
        const var99 = quat4.create();
        quat4.method_567(var28, Math.PI / 4, var99);
        var8 = 256;
        var9 = 320;

        // 789 obf: bootstrap.md._kma
        this.method_3020 = (arg0: number, arg1: number): void => {
            var8 = arg0;
            var9 = arg1;
        };

        // 789 obf: bootstrap.md._kmb
        this.method_3021 = (): number => {
            return var8;
        };

        // 789 obf: bootstrap.md._kmc
        this.method_3022 = (): number => {
            return var9;
        };
        var10 = vec3.create();
        this.field_1588 = 3;
        const var100 = 600;
        const var101 = 12;
        const var102 = 24;
        var11 = 0;
        var12 = 0;
        var13 = false;
        var14 = false;

        // 789 obf: bootstrap.md._kmf
        this.method_3023 = (): void => {
            method_7754(true, true);
        };

        // 789 obf: bootstrap.md._kmh
        this.method_3024 = (): void => {
            method_7754(true, false);
        };

        // 789 obf: bootstrap.md._kmi
        this.method_3025 = (): void => {
            method_7754(false, true);
        };

        // 789 obf: bootstrap.md._kmk
        this.method_3026 = (): void => {
            method_7754(false, false);
        };
        let var103 = true;

        // 789 obf: bootstrap.md._kmm
        this.method_3027 = (): boolean => {
            return var103;
        };

        // 789 obf: bootstrap.md._kmo
        this.method_2247 = (arg0: boolean): void => {
            var103 = arg0;
        };
        method_7754 = (arg0: boolean, arg1: boolean) => {
            if (!var33 || (var18 !== CameraState.field_3316 && var18 !== CameraState.field_3319)) {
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

        // 789 obf: bootstrap.md.rotate
        this.rotate = (arg0: number[] | Float32Array<ArrayBufferLike>) => {
            if (!var33 || (var18 !== CameraState.field_3316 && var18 !== CameraState.field_3319) || !method_7753()) {
                return;
            }
            (var2 as typeof var2 & { method_2008: (arg0: Float32Array<ArrayBuffer>) => void }).method_2008(var20);
            quat4.method_371(arg0, var20, var20);
            (var2 as typeof var2 & { method_2009: (arg0: Float32Array<ArrayBuffer>) => void }).method_2009(var20);
        };

        // 789 obf: bootstrap.md._ezo
        this.method_2009 = (arg0: unknown, arg1: unknown, arg2?: unknown) => {
            if (!var33 || (var18 !== CameraState.field_3316 && var18 !== CameraState.field_3319) || !method_7753()) {
                return;
            }
            (var2 as typeof var2 & { method_2009: (arg0: unknown, arg1: unknown, arg2: unknown) => void }).method_2009(arg0, arg1, arg2);
            var103 = true;
        };

        // 789 obf: bootstrap.md._kmp
        this.method_3028 = (
            arg0: {
                // 789 obf: bootstrap.node
                node: { field_117: unknown };
            },
            arg1?: boolean
        ): void => {
            if (var18 === CameraState.field_3321) {
                throw new Error('832 ');
            }
            if (arg1 !== undefined && arg1 && var40 !== undefined) {
                var36 = var40;
            } else if (var35 !== LookatMode.field_1620 || var36 === undefined || (var36 as typeof var36 & { method_2965: () => unknown }).method_2965() !== arg0) {
                if (var36 === undefined || var35 !== LookatMode.field_1620) {
                    var37(LookatMode.field_1620);
                    (vec3.set as ((arg0: typeof var6, arg1: typeof var22) => unknown[]) & typeof vec3.set)(var6, var22);
                } else {
                    (var36 as typeof var36 & { method_2964: (arg0: Float64Array<ArrayBuffer>) => void }).method_2964(var22);
                }
                (
                    var36 as typeof var36 & {
                        method_2966: (arg0: {
                            entity: {
                                // 789 obf: bootstrap.node
                                node: { field_117: unknown };
                            };
                            field_2173: Float64Array<ArrayBuffer>;
                            field_2175: boolean;
                        }) => void;
                    }
                ).method_2966({
                    entity: arg0,
                    field_2173: var22,
                    field_2175: false
                });
            }

            if (arg1 !== undefined && arg1 && var39 !== undefined) {
                var2 = var39;
            } else if (var1 !== PositionMode.field_1620 || var2 === undefined || (var2 as typeof var2 & { method_2013: () => unknown }).method_2013() !== arg0) {
                if (var2 === undefined || var1 !== PositionMode.field_1620) {
                    var38(PositionMode.field_1620);
                    (vec3.set as ((arg0: typeof var7, arg1: typeof var22) => unknown[]) & typeof vec3.set)(var7, var22);
                    quat4.set(var99, var20);
                } else {
                    (var2 as typeof var2 & { method_2006: (arg0: Float64Array<ArrayBuffer>) => void }).method_2006(var22);
                    (var2 as typeof var2 & { method_2008: (arg0: Float32Array<ArrayBuffer>) => void }).method_2008(var20);
                }
                (
                    var2 as typeof var2 & {
                        method_2012: (arg0: {
                            entity: {
                                // 789 obf: bootstrap.node
                                node: { field_117: unknown };
                            };
                            field_2173: Float64Array<ArrayBuffer>;
                            field_2174: Float32Array<ArrayBuffer>;
                            field_2175: boolean;
                            field_2176: number;
                        }) => void;
                    }
                ).method_2012({
                    entity: arg0,
                    field_2173: var22,
                    field_2174: var20,
                    field_2175: false,
                    field_2176: 200
                });
            }

            vec3.set(arg0.node.field_117 as unknown[], var36.method_2961()!.field_3314);
            vec3.set(
                arg0.node.field_117 as unknown[],
                (var2.method_2014() as ReturnType<typeof var2.method_2014> & { field_1659: unknown[] }).field_1659
            );
            var39 = undefined;
            var40 = undefined;
            var18 = CameraState.field_3316;
        };
        const var104 = this.method_3028;

        // 789 obf: bootstrap.md._kmt
        this.method_3029 = (
            arg0: {
                // 789 obf: bootstrap.node
                node: { field_117: unknown };
            },
            arg1: number
        ): void => {
            if (var18 === CameraState.field_3321) {
                throw new Error('833 ');
            }
            if (!method_7753()) {
                throw new Error('834 ');
            }
            if (var41 === undefined) {
                var41 = new Float64Array(3);
            }
            if (var42 === undefined) {
                var42 = new Float64Array(3);
            }
            var2.method_573(var41);
            var36.method_2953(var42);
            var104(arg0, false);
            vec3.set(var42, var36.method_2961()!.field_3314);
            (vec3.set as ((arg0: typeof var41, arg1: unknown[]) => unknown[]) & typeof vec3.set)(
                var41,
                (var2.method_2014() as ReturnType<typeof var2.method_2014> & { field_1659: unknown[] }).field_1659
            );
            var79 = arg1;
            var80 = arg1;
            var77 = var76;
            var78 = var76;
            var47();
            var18 = CameraState.field_3319;
            var81 = true;
        };

        // 789 obf: bootstrap.md._kmv
        this.method_2243 = (arg0: unknown) => {
            if (var18 !== CameraState.field_3321 || var35 !== LookatMode.field_1620 || var1 !== PositionMode.field_1620) {
                return;
            }
            if ((var36 as typeof var36 & { method_2021: unknown }).method_2021 !== undefined) {
                (var36 as typeof var36 & { method_2021: (arg0: unknown) => void }).method_2021(arg0);
            }
            if ((var2 as typeof var2 & { method_2021: unknown }).method_2021 !== undefined) {
                (var2 as typeof var2 & { method_2021: (arg0: unknown) => void }).method_2021(arg0);
            }
        };
        method_7755 = () => {
            if ((var18 !== CameraState.field_3316 && var18 !== CameraState.field_3319) || !method_7753()) {
                return;
            }
            if (var12 !== 0) {
                quat4.method_567(var29, var12 / var100, var20);
                (var2 as typeof var2 & { method_2016: (arg0: number[] | Float32Array<ArrayBufferLike>) => void }).method_2016(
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
                (var2 as typeof var2 & { method_2008: (arg0: Float32Array<ArrayBuffer>) => void }).method_2008(var20);
                quat4.method_414(var20, var28, var22);
                quat4.method_567(var22, var11 / var100, var20);
                (var2 as typeof var2 & { method_2016: (arg0: number[] | Float32Array<ArrayBufferLike>) => void }).method_2016(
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
            // 789 obf: bootstrap.md._ezs
            entity: unknown;
            // 789 obf: bootstrap.md._kmr
            field_2173: Float64Array;
            // 789 obf: bootstrap.md._kms
            field_2174: Float32Array;
            // 789 obf: bootstrap.md._ezt
            field_2175: unknown;
            // 789 obf: bootstrap.md._ezv
            field_2176: unknown;
        };
        this.method_2012 = (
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
            quat4.method_567(var29, AngleConversion.method_1577(arg5), var20);
            quat4.method_414(var20, var28, var23);
            (vec3.method_372 as ((arg0: typeof var23) => number[]) & typeof vec3.method_372)(var23);
            quat4.method_567(var23, AngleConversion.method_1577(arg4), var21);
            quat4.method_371(var21, var20, var20);
            if (var1 !== PositionMode.field_1620) {
                var1 = PositionMode.field_1620;
                (var2 as typeof var2 | PositionEntity) = PositionEntity();
            }
            var105.entity = arg0;
            var105.field_2173 = var22;
            var105.field_2174 = var20;
            var105.field_2175 = arg6;
            var105.field_2176 = arg7;
            (
                var2 as typeof var2 & {
                    method_2012: (arg0: {
                        // 789 obf: bootstrap.md._ezs
                        entity: unknown;
                        // 789 obf: bootstrap.md._kmr
                        field_2173: Float64Array;
                        // 789 obf: bootstrap.md._kms
                        field_2174: Float32Array;
                        // 789 obf: bootstrap.md._ezt
                        field_2175: unknown;
                        // 789 obf: bootstrap.md._ezv
                        field_2176: unknown;
                    }) => void;
                }
            ).method_2012(var105);
        };
        const var106 = {} as {
            // 789 obf: bootstrap._ezs
            entity: unknown;
            // 789 obf: bootstrap._kmr
            field_2173: Float64Array;
            // 789 obf: bootstrap._ezt
            field_2175: unknown;
        };

        // 789 obf: bootstrap.md._hxt
        this.method_2966 = (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: unknown): void => {
            var22[0] = arg1;
            var22[1] = arg2;
            var22[2] = arg3;
            if (var35 !== LookatMode.field_1620) {
                var35 = LookatMode.field_1620;
                (var36 as typeof var36 | LookatEntity) = LookatEntity();
            }
            var106.entity = arg0;
            var106.field_2173 = var22;
            var106.field_2175 = arg4;
            (
                var36 as typeof var36 & {
                    method_2966: (arg0: {
                        // 789 obf: bootstrap._ezs
                        entity: unknown;
                        // 789 obf: bootstrap._kmr
                        field_2173: Float64Array;
                        // 789 obf: bootstrap._ezt
                        field_2175: unknown;
                    }) => void;
                }
            ).method_2966(var106);
        };

        // 789 obf: bootstrap.md.moveTo
        this.moveTo = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean, arg6: unknown): void => {
            if (var18 === CameraState.field_3321) {
                throw new Error('835 ');
            }
            if (!method_7753()) {
                throw new Error('836 ');
            }
            if (var18 === CameraState.field_3316) {
                if (var39 !== undefined) {
                }
                var39 = var2;
            }
            if (var1 !== PositionMode.field_2232) {
                var38(PositionMode.field_2232, arg5);
            }
            var23[0] = arg0;
            var23[1] = arg2;
            var23[2] = arg1;
            var2.setDestination(
                CoordFine({
                    field_117: var23,
                    level: 0
                })
            );
            if (arg5 && arg4 >= CameraHelpers.field_2167) {
                (vec3.set as ((arg0: typeof var23, arg1: unknown[]) => unknown[]) & typeof vec3.set)(
                    var23,
                    (var2.method_2014() as ReturnType<typeof var2.method_2014> & { field_1659: unknown[] }).field_1659
                );
            } else {
                vec3.set(
                    arg6 as unknown[],
                    (var2.method_2014() as ReturnType<typeof var2.method_2014> & { field_1659: unknown[] }).field_1659
                );
            }
            var73 = arg3;
            var75 = arg4;
            var18 = CameraState.field_3317;
        };

        // 789 obf: bootstrap.md._kmw
        this.method_428 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean, arg6: unknown): void => {
            if (var18 === CameraState.field_3321) {
                throw new Error('837 ');
            }
            if (!method_7753()) {
                throw new Error('838 ');
            }
            if (var18 === CameraState.field_3316) {
                if (var40 !== undefined) {
                }
                var40 = var36;
            }
            if (var35 !== LookatMode.field_2232) {
                var37(LookatMode.field_2232, arg5);
            }
            var23[0] = arg0;
            var23[1] = arg2;
            var23[2] = arg1;
            var36.method_2962(
                CoordFine({
                    field_117: var23,
                    level: 0
                })
            );
            if (arg4 >= CameraHelpers.field_2167) {
                vec3.set(var23, var36.method_2961()!.field_3314);
            } else {
                vec3.set(arg6 as unknown[], var36.method_2961()!.field_3314);
            }
            var72 = arg3;
            var74 = arg4;
            var18 = CameraState.field_3317;
        };

        // 789 obf: bootstrap.md._kmx
        this.method_3030 = (
            arg0: {
                // 789 obf: bootstrap.node
                node: { field_117: unknown };
            },
            arg1: number,
            arg2?: number
        ): void => {
            if (var18 === CameraState.field_3321) {
                throw new Error('839 ');
            }
            if (!method_7753()) {
                throw new Error('840 ');
            }
            if (var41 === undefined) {
                var41 = new Float64Array(3);
            }
            if (var42 === undefined) {
                var42 = new Float64Array(3);
            }
            var2.method_573(var41);
            var36.method_2953(var42);
            var104(arg0, true);
            const var1 = var2.method_2014();
            const var2_2 = var36.method_2961();
            (vec3.set as ((arg0: typeof var41, arg1: unknown[]) => unknown[]) & typeof vec3.set)(
                var41,
                (var1 as typeof var1 & { field_1659: unknown[] }).field_1659
            );
            vec3.set(var42, var2_2!.field_3314);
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
            var18 = CameraState.field_3320;
        };

        // 789 obf: bootstrap.md._kmz
        this.method_3031 = (arg0: unknown, arg1: unknown, arg2: number, arg3?: number): void => {
            if (var18 !== CameraState.field_3321) {
                throw new Error('841 ');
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

        // 789 obf: bootstrap.md._knb
        this.method_3032 = (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown): void => {
            if (!method_7753()) {
                throw new Error('842 ');
            }
            var19(CameraState.field_3318);
            var38(PositionMode.field_2237, true);
            var37(LookatMode.field_2237, true);
            (var2 as typeof var2 & { method_2956: (arg0: unknown, arg1: number) => void }).method_2956(arg0, 0);
            (var2 as typeof var2 & { method_2957: (arg0: unknown, arg1: unknown) => void }).method_2957(arg1, arg2);
            (var36 as typeof var36 & { method_2956: (arg0: unknown, arg1: number) => void }).method_2956(arg3, 0);
            (var36 as typeof var36 & { method_2957: (arg0: unknown, arg1: unknown) => void }).method_2957(arg4, arg5);
        };
        if (arg0 !== undefined && arg0.field_3344 !== undefined) {
            var18 = CameraState.field_3316;
        }
    }
}
