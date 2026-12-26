import type { Packet } from '../../../bytepacking/Packet';
import { MapConstants } from '../../../constants/MapConstants';
import { mat4 } from '../../../glMatrix/mat4';
import { quat4 } from '../../../glMatrix/quat4';
import { vec3 } from '../../../glMatrix/vec3';
import { CameraBase } from '../../../graphics/view/CameraBase';
import { AngleConversion } from '../../../math/conversion/AngleConversion';
import { CoordFine } from '../../shared/movement/CoordFine';
import { LODConstants } from '../lod/LODConstants';
import { CameraControlMode } from './CameraControlMode';
import { CameraHelpers } from './CameraHelpers';
import { CameraMovement } from './CameraMovement';
import { CameraState } from './CameraState';
import { CameraUpdateFlags } from './CameraUpdateFlags';
import { DeceleratingMovement } from './DeceleratingMovement';
import { LegacyCameraMovement } from './LegacyCameraMovement';
import { LookatMode } from './LookatMode';
import { PositionMode } from './PositionMode';
import { SplineMovement } from './SplineMovement';
import { CameraEffectType } from './effects/CameraEffectType';
import { Shake } from './effects/Shake';
import { ZTilt } from './effects/ZTilt';
import { LookatEntity } from './lookat/LookatEntity';
import { LookatOrientation } from './lookat/LookatOrientation';
import { LookatPoint } from './lookat/LookatPoint';
import { LookatSpline } from './lookat/LookatSpline';
import { LookatSplineMatchPosition } from './lookat/LookatSplineMatchPosition';
import { PositionEntity } from './position/PositionEntity';
import { PositionPoint } from './position/PositionPoint';
import { PositionSpline } from './position/PositionSpline';

// 858 obf: bootstrap.bmo

// 858 obf: bootstrap.bmo.a
// 858 obf: bootstrap.bmo
export class Camera extends CameraBase {
    readonly method_2265: () => number;

    readonly method_2266: (arg0: number) => void;

    readonly method_2242: () => boolean;

    readonly method_2243: () => void;

    readonly method_2244: () => void;

    readonly method_2267: () => boolean;

    readonly method_2268: (arg0: boolean) => void;

    readonly method_2269: () => number;

    readonly method_990: (arg0: number) => void;

    readonly method_2270: () => unknown;

    readonly method_2271: () => unknown;

    readonly method_2272: () => number;

    readonly method_2273: (arg0: number, arg1?: boolean) => void;

    readonly method_2274: () => number;

    readonly method_2275: (arg0: number, arg1?: boolean) => void;

    readonly method_2276: () => boolean;

    readonly method_2277: (arg0: {
        method_2260: () => number;
        update: (arg0: number) => void;
        apply: (arg0: unknown) => void;
        method_1457: (arg0: Packet) => void;
    }) => void;

    readonly method_2278: (arg0: number) => void;

    readonly getEffect: (arg0: number) => {
        update: (arg0: number) => void;
        apply: (arg0: unknown) => void;
        method_2260: () => number;
        method_1457: (arg0: Packet) => void;
    };

    readonly method_2279: () => void;

    readonly method_2280: () => number;

    readonly method_2281: (arg0: boolean, arg1: boolean) => void;

    readonly method_2282: () => number;

    readonly method_2283: (arg0: number) => void;

    readonly method_2284: (arg0: number, arg1: number) => void;

    readonly method_2285: (arg0: number, arg1: number, arg2: number) => void;

    readonly method_2286: () => void;

    readonly method_2287: (arg0: number, arg1: number) => void;

    readonly method_2288: () => number;

    readonly method_2289: () => number;

    readonly method_2290: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

    readonly method_2291: () => { width: number; height: number };

    readonly method_2292: (arg0: number, arg1: number) => void;

    override readonly getFieldOfView;

    override readonly getAspectRatio;

    readonly getNear: () => number;

    readonly method_918: (arg0: number) => void;

    readonly getDistanceForLOD: () => number;

    readonly method_2293: () => void;

    readonly method_2294: () => void;

    readonly update: (arg0: number, arg1: unknown, arg2: unknown, arg3: number, arg4: number) => void;

    readonly ready: () => boolean;

    override readonly method_915;

    override readonly method_916;

    readonly method_2295: (arg0: unknown) => void;

    readonly method_2296: (arg0: unknown) => void;

    readonly method_2297: (arg0: unknown) => void;

    readonly method_2298: (arg0: Float32Array | Float64Array) => void;

    readonly method_2299: (arg0: unknown) => void;

    readonly method_2300: (arg0: unknown) => void;

    override readonly getViewMatrix;

    readonly method_2301;

    readonly method_2247;

    readonly method_1902: (arg0?: CoordFine) => CoordFine;

    readonly method_1455: (arg0?: CoordFine) => CoordFine;

    readonly method_2257: (arg0?: number[]) => number;

    readonly method_2302: (arg0: number) => void;

    readonly method_2303: (arg0: number) => void;

    readonly method_2304;

    readonly method_2305;

    readonly method_2306;

    readonly method_2307;

    readonly method_2308;

    readonly method_2309;

    readonly method_2310;

    readonly method_2311: (arg0: unknown) => void;

    readonly method_2312: (arg0: unknown) => void;

    readonly method_1457: (arg0: Packet, arg1: number, arg2: unknown) => void;

    readonly method_2313: () => number;

    readonly method_2314: (arg0: number) => void;

    readonly method_2315: () => number;

    readonly method_2316: (arg0: number) => void;

    readonly method_2317: (arg0: number, arg1: number) => void;

    readonly method_2318: () => number;

    readonly method_2319: () => number;

    readonly method_2320: () => void;

    readonly method_2321: () => void;

    readonly method_2322: () => void;

    readonly method_2323: () => void;

    readonly method_2324: () => boolean;

    readonly method_2325: (arg0: boolean) => void;

    readonly rotate;

    readonly method_2248: (arg0: unknown, arg1: unknown, arg2?: unknown) => void;

    readonly method_2326: (
        arg0: {
            // 858 obf: bootstrap.node
            node: { field_851: unknown };
        },
        arg1?: boolean
    ) => void;

    readonly method_2327: (
        arg0: {
            // 858 obf: bootstrap.node
            node: { field_851: unknown };
        },
        arg1: number
    ) => void;

    readonly method_2328: (arg0: unknown) => void;

    readonly method_2251: (
        arg0: unknown,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: unknown,
        arg7: unknown
    ) => void;

    readonly method_2216: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: unknown) => void;

    readonly moveTo;

    readonly lookAt;

    readonly method_2329: (
        arg0: {
            // 858 obf: bootstrap.node
            node: { field_851: unknown };
        },
        arg1: number,
        arg2?: number
    ) => void;

    readonly method_2330;

    readonly method_2331: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown) => void;

    // 858 obf: bootstrap.bmo.<init>
    constructor(arg0?: {
        // 858 obf: bootstrap._lro
        field_1969: boolean;
    }) {
        let var1: LookatPoint;
        let var2: number;
        let var3: PositionPoint;
        let var4: boolean;
        let method_6648: () => boolean;
        let var6: number;
        let var7: number[];
        let var8: number[];
        let var9: number;
        let var10: number;
        let var11: Float32Array<ArrayBuffer>;
        let var12: number;
        let var13: number;
        let var14: boolean;
        let var15: boolean;
        let method_6649: (arg0: boolean, arg1: boolean) => void;
        let method_6650: () => void;

        super();
        let var19: number = CameraState.SCRIPTED;

        // 858 obf: bootstrap.bmo._kqn
        this.method_2265 = (): number => {
            return var19;
        };

        // 858 obf: bootstrap.bmo._kqp
        this.method_2266 = (arg0: number): void => {
            if (var19 === CameraState.SCRIPTED) {
                if (arg0 !== CameraState.SCRIPTED) {
                    throw new Error('1222 ' + arg0);
                }
            } else {
                if (arg0 === CameraState.SCRIPTED) {
                    throw new Error('1223 ');
                }
                var19 = arg0;
            }
        };
        const var20 = this.method_2266;
        const var21 = quat4.create();
        const var22 = quat4.create();
        const var23 = new Float64Array(3);
        const var24 = new Float64Array(3);
        const var25 = new Float64Array(3);
        const var26 = new Float64Array(3);
        const var27 = new Float64Array(3);
        const var28 = CoordFine();
        const var29 = mat4.identity();
        const var30 = new Float32Array([1, 1, -1]);
        const var31 = [1, 0, 0];
        const var32 = [0, 1, 0];
        const var33 = [0, 0, 1];
        const var34 = [0, 0, 0, 1];
        const var35 = [CameraMovement.field_1432, 0, 0];

        // 858 obf: bootstrap.bmo._ezn
        this.method_2242 = (): boolean => {
            return var2 === PositionMode.ENTITY && (var3 as typeof var3 & { method_2242: () => boolean }).method_2242();
        };

        // 858 obf: bootstrap.bmo._ezo
        this.method_2243 = () => {
            if (var2 !== PositionMode.ENTITY) {
                return;
            }
            (var3 as typeof var3 & { method_2243: () => void }).method_2243();
            CameraHelpers.method_1389(256, 0, 0, var21);
            (var3 as typeof var3 & { method_2248: (arg0: Float32Array<ArrayBuffer>) => void }).method_2248(var21);
        };

        // 858 obf: bootstrap.bmo._ezp
        this.method_2244 = () => {
            if (var2 !== PositionMode.ENTITY) {
                return;
            }
            (var3 as typeof var3 & { method_2244: () => void }).method_2244();
        };
        let var36 = true;

        // 858 obf: bootstrap.bmo._kqr
        this.method_2267 = (): boolean => {
            return var36;
        };

        // 858 obf: bootstrap.bmo._kqs
        this.method_2268 = (arg0: boolean): void => {
            var36 = arg0;
        };
        let var37: number = CameraControlMode.field_1965;

        // 858 obf: bootstrap.bmo._kqu
        this.method_2269 = (): number => {
            return var37;
        };

        // 858 obf: bootstrap.bmo._kqv
        this.method_990 = (arg0: number): void => {
            if (arg0 !== CameraControlMode.field_1965) {
                throw new Error('1224 ');
            }
            var37 = arg0;
        };

        // 858 obf: bootstrap.bmo._kqw
        this.method_2270 = () => {
            return var1;
        };

        // 858 obf: bootstrap.bmo._kqx
        this.method_2271 = () => {
            return var3;
        };
        let var38: number;

        // 858 obf: bootstrap.bmo._kqz
        this.method_2272 = (): number => {
            return var38;
        };

        // 858 obf: bootstrap.bmo._kra
        this.method_2273 = (arg0: number, arg1?: boolean): void => {
            if (!arg1 && !var36) {
                throw new Error('1225 ');
            }
            const selector = arg0;
            if (selector === LookatMode.POINT) {
                var1 = new LookatPoint();
            } else if (selector === LookatMode.ENTITY) {
                (var1 as typeof var1 | LookatEntity) = LookatEntity();
            } else if (selector === LookatMode.SPLINE_ACCELERATED) {
                (var1 as typeof var1 | LookatSpline) = new LookatSpline({
                    field_1944: SplineMovement.field_1942
                });
            } else if (selector === LookatMode.ORIENTATION) {
                (var1 as typeof var1 | LookatOrientation) = new LookatOrientation();
            } else if (selector === LookatMode.SPLINE_TIMED) {
                (var1 as typeof var1 | LookatSpline) = new LookatSpline({
                    field_1944: SplineMovement.field_1941
                });
            } else if (selector === LookatMode.SPLINE_MATCH_POSITION) {
                (var1 as typeof var1 | LookatSplineMatchPosition) = new LookatSplineMatchPosition();
            } else if (selector === LookatMode.SPLINE_PARAMETRIC) {
                (var1 as typeof var1 | LookatSpline) = new LookatSpline({
                    field_1944: SplineMovement.field_1943
                });
            } else {
                throw new Error('1226 ' + arg0);
            }
            var38 = arg0;
        };
        const var39 = this.method_2273;

        // 858 obf: bootstrap.bmo._krc
        this.method_2274 = (): number => {
            return var2;
        };

        // 858 obf: bootstrap.bmo._kre
        this.method_2275 = (arg0: number, arg1?: boolean): void => {
            if (!arg1 && !var36) {
                throw new Error('1227 ');
            }
            const selector2 = arg0;
            if (selector2 === PositionMode.POINT) {
                var3 = PositionPoint();
            } else if (selector2 === PositionMode.ENTITY) {
                (var3 as typeof var3 | PositionEntity) = PositionEntity();
            } else if (selector2 === PositionMode.SPLINE_ACCELERATED) {
                (var3 as typeof var3 | PositionSpline) = new PositionSpline({
                    field_1944: SplineMovement.field_1942
                });
            } else if (selector2 === PositionMode.SPLINE_TIMED) {
                (var3 as typeof var3 | PositionSpline) = new PositionSpline({
                    field_1944: SplineMovement.field_1941
                });
            } else if (selector2 === PositionMode.SPLINE_PARAMETRIC) {
                (var3 as typeof var3 | PositionSpline) = new PositionSpline({
                    field_1944: SplineMovement.field_1943
                });
            } else {
                throw new Error('1228 ' + arg0);
            }
            var2 = arg0;
        };
        const var40 = this.method_2275;
        let var41: typeof var3 | undefined = undefined;
        let var42: typeof var1 | undefined = undefined;
        let var43: Float64Array | Float32Array | undefined = undefined;
        let var44: Float64Array | Float32Array | undefined = undefined;
        let var45 = false;
        this.method_2276 = (): boolean => {
            const var1 = var45;
            var45 = false;
            return var1;
        };
        const var46: {
            update: (arg0: number) => void;
            apply: (arg0: unknown) => void;
            method_2260: () => number;
            method_1457: (arg0: Packet) => void;
        }[] = [];
        this.method_2277 = (arg0): void => {
            var46[arg0.method_2260()] = arg0;
        };
        const var47 = this.method_2277;
        this.method_2278 = (arg0: number): void => {
            delete var46[arg0];
        };
        const var48 = this.method_2278;

        // 858 obf: bootstrap.bmo._krk
        this.getEffect = (arg0: number) => {
            return var46[arg0];
        };

        // 858 obf: bootstrap.bmo._krm
        this.method_2279 = (): void => {
            var46.length = 0;
        };
        const var49 = this.method_2279;
        let var50 = 0;
        this.method_2280 = (): number => {
            var50++;
            if (var50 === 126) {
                var50 = 0;
            }
            return var50;
        };
        let var51 = true;
        let var52 = true;
        this.method_2281 = (arg0: boolean, arg1: boolean): void => {
            var51 = arg0;
            var52 = arg1;
        };
        let var53 = CameraMovement.field_1430;

        // 858 obf: bootstrap.bmo._krq
        this.method_2282 = (): number => {
            return var53;
        };

        // 858 obf: bootstrap.bmo._krr
        this.method_2283 = (arg0: number): void => {
            var53 = arg0;
        };
        let var54 = 0.05;
        const method_6646 = () => {
            if (var19 === CameraState.SCRIPTED) {
                return var54;
            } else {
                return 1;
            }
        };
        let var56 = 0.05;
        const method_6647 = () => {
            if (var19 === CameraState.SCRIPTED) {
                return var56;
            } else {
                return 1;
            }
        };
        let var58 = 0;
        let var59 = 1;
        this.method_2284 = (arg0: number, arg1: number): void => {
            var58 = arg0;
            var59 = arg1;
        };
        const var60 = 10 * MapConstants.FINE_PER_TILE;
        let var61 = var60;
        const var62 = 10;
        let var63 = var62;
        const var64 = 1;
        let var65 = var64;

        // 858 obf: bootstrap.bmo._kru
        this.method_2285 = (arg0: number, arg1: number, arg2: number): void => {
            var61 = arg0;
            var63 = arg1;
            var65 = arg2;
        };

        // 858 obf: bootstrap.bmo._krw
        this.method_2286 = (): void => {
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
        let var84 = CameraHelpers.field_1415;
        let var85 = CameraHelpers.field_1415;

        // 858 obf: bootstrap.bmo._krx
        this.method_2287 = (arg0: number, arg1: number): void => {
            var84 = arg0;
            var85 = arg1;
        };

        // 858 obf: bootstrap.bmo._kry
        this.method_2288 = (): number => {
            return var84;
        };

        // 858 obf: bootstrap.bmo._ksa
        this.method_2289 = (): number => {
            return var85;
        };
        let var86 = CameraHelpers.field_1415;
        let var87 = CameraHelpers.field_1416;
        let var88: number | undefined;
        let var89: number | undefined;
        let var90: number | undefined;
        let var91: number | undefined;
        this.method_2290 = (arg0: number, arg1: number, arg2: number, arg3: number): void => {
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
        this.method_2291 = () => var92;
        let var93 = (2 * CameraHelpers.field_1415 * Math.PI) / 180;
        let var94 = (2 * CameraHelpers.field_1416 * Math.PI) / 180;

        // 858 obf: bootstrap.bmo._kse
        this.method_2292 = (arg0: number, arg1: number): void => {
            var93 = arg0;
            var94 = arg1;
        };

        // 858 obf: bootstrap.bmo._ksg
        this.getFieldOfView = () => {
            if (var19 === CameraState.SCRIPTED) {
                return (var93 * 180) / Math.PI;
            } else {
                return var86;
            }
        };

        // 858 obf: bootstrap.bmo._ksh
        this.getAspectRatio = () => {
            if (var19 === CameraState.SCRIPTED) {
                return Math.tan(var94 / 4) / Math.tan(var93 / 4);
            } else {
                return var87 / var86;
            }
        };
        let var95 = CameraHelpers.field_1419;

        // 858 obf: bootstrap.bmo._ksi
        this.getNear = (): number => {
            return var95;
        };

        // 858 obf: bootstrap.bmo._ksk
        this.method_918 = (arg0: number): void => {
            var95 = arg0;
            if (var95 < 1) {
                var95 = CameraHelpers.field_1419;
            }
            var4 = true;
        };
        let var96: number;
        var4 = true;

        // 858 obf: bootstrap.bmo._ksm
        this.getDistanceForLOD = (): number => {
            if (var4) {
                var96 = LODConstants.getDistanceForLOD();
                var96 = Math.min(var96, var95 * CameraHelpers.field_1420 + MapConstants.FINE_PER_TILE / 2);
                var4 = false;
            }
            return var96;
        };

        // 858 obf: bootstrap.bmo._kso
        this.method_2293 = (): void => {
            var4 = true;
        };
        let var97 = -1;

        // 858 obf: bootstrap.bmo._ksq
        this.method_2294 = (): void => {
            var97 = -1;
        };

        // 858 obf: bootstrap.bmo._jp
        this.update = (arg0: number, arg1: unknown, arg2: unknown, arg3: number, arg4: number): void => {
            let var1_2: number;
            if (var97 === -1) {
                var1_2 = 1;
            } else {
                var1_2 = arg0 - var97;
            }
            var97 = arg0;
            let var2 = arg3 - CameraHelpers.field_1413;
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
            if (!method_6648()) {
                quat4.set(var34, var21);
            } else {
                var1.method_1453(var26);
                var3.getPosition(var27);
                vec3.cross(var26, var27, var23);
                for (let var3_2 = 0; var3_2 < 3; var3_2++) {
                    var21[var3_2] = var23[var3_2];
                }
                var21[3] = Math.sqrt(vec3.length(var26) * vec3.length(var27)) + vec3.dot(var26, var27);
                quat4.normalize(var21);
                if (quat4.method_350(var21) === 0) {
                    var21[3] = 1;
                }
            }
            if (var1 !== undefined) {
                if (var19 === CameraState.SPLINE || (var1 as typeof var1 & { method_2239: unknown }).method_2239 !== undefined) {
                    (
                        var1 as typeof var1 & {
                            update: (arg0: number, arg1: Float32Array<ArrayBuffer>, arg2: Float32Array<ArrayBuffer>) => void;
                        }
                    ).update(var1_2, var66, var68);
                } else {
                    const var4 = var1.method_1452();
                    if (var4 !== undefined) {
                        if (var19 === CameraState.LEGACY) {
                            if (var3 !== undefined) {
                                const var5_2: {
                                    // 858 obf: bootstrap._cct
                                    field_1678: number[];
                                    // 858 obf: bootstrap._fag
                                    field_1947: number[];
                                    // 858 obf: bootstrap._dvm
                                    field_1923: number[];
                                } = (
                                    var3.method_2253 as ((
                                        arg0: number
                                    ) => { field_1678: Float32Array; field_1947: Float32Array; field_1923: Float32Array } | undefined) &
                                        typeof var3.method_2253
                                )(method_6647()) as ReturnType<typeof var3.method_2253> & {
                                    // 858 obf: bootstrap._cct
                                    field_1678: number[];
                                    // 858 obf: bootstrap._fag
                                    field_1947: number[];
                                    // 858 obf: bootstrap._dvm
                                    field_1923: number[];
                                };
                                if (var5_2 !== undefined) {
                                    LegacyCameraMovement.method_2219(
                                        var1_2,
                                        var5_2.field_1678,
                                        var4.field_1921,
                                        (var4 as typeof var4 & { field_1922: number[] }).field_1922,
                                        var74,
                                        var76
                                    );
                                }
                                vec3.subtract(var4.field_1921, var5_2.field_1678, var23);
                                let var6_2 = -var23[1];
                                const var7 = Math.sqrt(var23[0] * var23[0] + var23[2] * var23[2]);
                                const var8_2 = Math.atan(var6_2 / var7);
                                if (var8_2 < CameraHelpers.field_1411) {
                                    var6_2 = Math.tan(CameraHelpers.field_1411) * var7;
                                    var4.field_1921[1] = var5_2.field_1678[1] - var6_2;
                                } else if (var8_2 > CameraHelpers.field_1412) {
                                    if (var7 === 0) {
                                        var4.field_1921[2] =
                                            var5_2.field_1678[2] + var6_2 * Math.tan(Math.PI / 2 - CameraHelpers.field_1412);
                                    } else {
                                        var6_2 = Math.tan(CameraHelpers.field_1412) * var7;
                                        var4.field_1921[1] = var5_2.field_1678[1] - var6_2;
                                    }
                                }
                            }
                        } else if (var19 === CameraState.RETURN_TO_FOLLOW || var83) {
                            var1.method_1453(var23);
                            var1.method_1454(var24);
                            const var9_2 = DeceleratingMovement.method_1442(arg0 - var81, var79, var44, var23, var24);
                            (var1 as typeof var1 & { method_2214: (arg0: Float64Array<ArrayBuffer>) => void }).method_2214(var24);
                            vec3.subtract(var23, var24, var4.field_1921);
                            if (var9_2) {
                                var43 = undefined;
                                var44 = undefined;
                                var83 = false;
                                if (var19 === CameraState.RETURN_TO_FOLLOW) {
                                    var19 = CameraState.FOLLOW;
                                }
                            }
                        } else {
                            if (var53 === CameraMovement.field_1429) {
                                (
                                    CameraMovement.method_1426 as ((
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
                                    ) => ReturnType<typeof CameraMovement.method_1426>) &
                                        typeof CameraMovement.method_1426
                                )(
                                    var1_2,
                                    var4.field_1921,
                                    var4.field_1922,
                                    (var4 as typeof var4 & { field_1923: number[] }).field_1923,
                                    var68,
                                    var66,
                                    var58,
                                    var59,
                                    var61,
                                    var63
                                );
                            }
                            if (var53 === CameraMovement.field_1430) {
                                (
                                    CameraMovement.method_1427 as ((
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
                                    ) => ReturnType<typeof CameraMovement.method_1427>) &
                                        typeof CameraMovement.method_1427
                                )(
                                    var1_2,
                                    var4.field_1921,
                                    var21,
                                    var4.field_1922,
                                    var4.field_1923,
                                    var68,
                                    var66,
                                    var58,
                                    var59,
                                    var61,
                                    var63
                                );
                            }
                            if (var53 === CameraMovement.field_1431) {
                                CameraMovement.method_1428(
                                    var1_2,
                                    var4.field_1921,
                                    var21,
                                    var4.field_1922,
                                    var4.field_1923,
                                    var70,
                                    var72,
                                    var61,
                                    var65
                                );
                            }
                        }
                    }
                }
            }
            if (var3 !== undefined) {
                if (var3.method_2256 !== undefined) {
                    (
                        var3.method_2256 as ((
                            arg0: typeof arg1,
                            arg1_2: typeof arg2,
                            arg2_2: boolean,
                            arg3: boolean
                        ) => ReturnType<typeof var3.method_2256>) &
                            typeof var3.method_2256
                    )(arg1, arg2, var52, var51);
                }
                if (var19 === CameraState.SPLINE || (var3 as typeof var3 & { method_2239: unknown }).method_2239 !== undefined) {
                    (
                        var3 as typeof var3 & {
                            update: (arg0: number, arg1: Float32Array<ArrayBuffer>, arg2: Float32Array<ArrayBuffer>) => void;
                        }
                    ).update(var1_2, var67, var69);
                    if ((var3 as typeof var3 & { method_2264: () => unknown }).method_2264()) {
                        var45 = true;
                    }
                } else {
                    method_6650();
                    const var10_2: {
                        // 858 obf: bootstrap._cct
                        field_1678: number[];
                        // 858 obf: bootstrap._fag
                        field_1947: number[];
                        // 858 obf: bootstrap._dvm
                        field_1923: number[];
                    } = (
                        var3.method_2253 as ((
                            arg0: number
                        ) => { field_1678: Float32Array; field_1947: Float32Array; field_1923: Float32Array } | undefined) &
                            typeof var3.method_2253
                    )(method_6647()) as ReturnType<typeof var3.method_2253> & {
                        // 858 obf: bootstrap._cct
                        field_1678: number[];
                        // 858 obf: bootstrap._fag
                        field_1947: number[];
                        // 858 obf: bootstrap._dvm
                        field_1923: number[];
                    };
                    if (var10_2 !== undefined) {
                        if (var19 === CameraState.LEGACY) {
                            LegacyCameraMovement.method_2218(var1_2, var10_2.field_1678, var10_2.field_1947, var75, var77);
                        } else if (var19 === CameraState.RETURN_TO_FOLLOW || var83) {
                            var3.getPosition(var23);
                            (var3.method_2254 as ((arg0: typeof var24) => void) & typeof var3.method_2254)(var24);
                            const var11_2 = DeceleratingMovement.method_1442(arg0 - var82, var80, var43, var23, var24);
                            (var3 as typeof var3 & { method_2245: (arg0: Float64Array<ArrayBuffer>) => void }).method_2245(var24);
                            (var3 as typeof var3 & { method_2247: (arg0: Float32Array<ArrayBuffer>) => void }).method_2247(var21);
                            quat4.multiplyVec3(var21, var24);
                            vec3.subtract(var23, var24, var10_2.field_1678);
                            if (var11_2) {
                                var43 = undefined;
                                var44 = undefined;
                                var83 = false;
                                if (var19 === CameraState.RETURN_TO_FOLLOW) {
                                    var19 = CameraState.FOLLOW;
                                }
                            }
                        } else {
                            if (var53 === CameraMovement.field_1429) {
                                (
                                    CameraMovement.method_1426 as ((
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
                                    ) => ReturnType<typeof CameraMovement.method_1426>) &
                                        typeof CameraMovement.method_1426
                                )(
                                    var1_2,
                                    var10_2.field_1678,
                                    var10_2.field_1947,
                                    var10_2.field_1923,
                                    var69,
                                    var67,
                                    var58,
                                    var59,
                                    var61,
                                    var63
                                );
                            }
                            if (var53 === CameraMovement.field_1430) {
                                (
                                    CameraMovement.method_1427 as ((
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
                                    ) => ReturnType<typeof CameraMovement.method_1427>) &
                                        typeof CameraMovement.method_1427
                                )(
                                    var1_2,
                                    var10_2.field_1678,
                                    var21,
                                    var10_2.field_1947,
                                    var10_2.field_1923,
                                    var69,
                                    var67,
                                    var58,
                                    var59,
                                    var61,
                                    var63
                                );
                            }
                            if (var53 === CameraMovement.field_1431) {
                                CameraMovement.method_1428(
                                    var1_2,
                                    var10_2.field_1678,
                                    var21,
                                    var10_2.field_1947,
                                    var10_2.field_1923,
                                    var71,
                                    var73,
                                    var61,
                                    var65
                                );
                            }
                        }
                    }
                    if (var19 === CameraState.FOLLOW || var19 === CameraState.TRANSITION || var19 === CameraState.RETURN_TO_FOLLOW) {
                        var2 = arg3 - CameraHelpers.field_1413;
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
                        (var3 as typeof var3 & { method_2246: (arg0: Float32Array<ArrayBuffer>) => void }).method_2246(var11);
                    }
                }
            }
            for (let var14 = 0; var14 < var46.length; var14++) {
                if (var46[var14] !== undefined) {
                    var46[var14].update(var1_2);
                }
            }
        };

        // 858 obf: bootstrap.bmo._jn
        this.ready = (): boolean => {
            return method_6648();
        };
        const var98 = this.ready;
        method_6648 = (): boolean => var1 !== undefined && var1.ready() && var3 !== undefined && var3.ready();

        this.method_915 = (arg0: Float64Array): void => {
            if (!var1.ready() || !var3.ready()) {
                throw new Error('1229 ');
            }
            var1.method_1453(var23);
            var3.getPosition(var24);
            vec3.normalize(vec3.subtract(var23, var24, arg0));
        };
        const var99 = this.method_915;

        // 858 obf: bootstrap.bmo._ktg
        this.method_916 = (arg0: unknown): void => {
            if (!var3.ready()) {
                throw new Error('1230 ');
            }
            var3.getPosition(arg0);
        };

        // 858 obf: bootstrap.bmo._kth
        this.method_2295 = (arg0: unknown): void => {
            if (!var3.ready()) {
                throw new Error('1231 ');
            }
            var3.method_2249(arg0);
        };

        // 858 obf: bootstrap.bmo._kti
        this.method_2296 = (arg0: unknown): void => {
            if (!var3.ready()) {
                throw new Error('1232 ');
            }
            (var3 as typeof var3 & { method_2250: (arg0: unknown) => void }).method_2250(arg0);
        };

        // 858 obf: bootstrap.bmo._ktj
        this.method_2297 = (arg0: unknown): void => {
            if (!var3.ready()) {
                throw new Error('1233 ');
            }
            (var3 as typeof var3 & { method_2245: (arg0: unknown) => void }).method_2245(arg0);
        };

        // 858 obf: bootstrap.bmo._ktl
        this.method_2298 = (arg0: Float32Array | Float64Array): void => {
            if (!var1.ready()) {
                throw new Error('1234 ');
            }
            var1.method_1453(arg0);
        };

        // 858 obf: bootstrap.bmo._ktn
        this.method_2299 = (arg0: unknown): void => {
            if (!var1.ready()) {
                throw new Error('1235 ');
            }
            var1.method_1446(arg0);
        };

        // 858 obf: bootstrap.bmo._kto
        this.method_2300 = (arg0: unknown): void => {
            if (!var1.ready()) {
                throw new Error('1236 ');
            }
            (var1 as typeof var1 & { method_2214: (arg0: unknown) => void }).method_2214(arg0);
        };

        // 858 obf: bootstrap.bmo._ktp
        this.getViewMatrix = (arg0: number[] | Float32Array<ArrayBufferLike>): void => {
            if (!var1.ready() || !var3.ready()) {
                throw new Error('1237 ');
            }
            if (var38 === LookatMode.ORIENTATION) {
                this.method_2301(arg0);
            } else {
                const var1_2 = var1.method_1456();
                var99(var23);
                quat4.fromAngleAxis(var23, var1_2, var21);
                quat4.multiplyVec3(var21, var32, var24);
                const var2 = Math.abs(vec3.dot(var23, var24));
                if (var2 === 1) {
                    vec3.set(var33, var24);
                }
                var3.getPosition(var27);
                var1.method_1453(var26);
                mat4.lookAt(var27, var26, var24, arg0);
            }
            mat4.scale(arg0, var30);
            for (let var3_2 = 0; var3_2 < var46.length; var3_2++) {
                if (var46[var3_2] !== undefined) {
                    var46[var3_2].apply(arg0);
                }
            }
            mat4.inverse(arg0);
        };

        // 858 obf: bootstrap.bmo._ktr
        this.method_2301 = (arg0: number[] | Float32Array<ArrayBufferLike>): void => {
            var3.getPosition(var27);
            (var1 as typeof var1 & { method_1447: (arg0: Float64Array<ArrayBuffer>) => void }).method_1447(var27);
            if ((var1 as typeof var1 & { service: () => unknown }).service() && var2 === PositionMode.POINT) {
                var3.method_1902(var28);
                var1.method_1454(var28.field_851);
                var3.setDestination(var28);
            }

            quat4.toMat4((var1 as typeof var1 & { method_1443: () => Float32Array<ArrayBufferLike> | number[] }).method_1443(), arg0);
            mat4.identity(var29);
            vec3.identity(var23);
            var3.getPosition(var23);
            mat4.translate(var29, var23);

            mat4.multiply(var29, arg0, arg0);
        };

        // 858 obf: bootstrap.bmo._ezt
        this.method_2247 = (arg0: number[] | Float32Array<ArrayBufferLike>, arg1?: unknown) => {
            if ((var3 as typeof var3 & { method_2247: unknown }).method_2247 === undefined) {
                quat4.set(var34, arg0);
                return;
            }
            (var3 as typeof var3 & { method_2247: (arg0: unknown, arg1: unknown) => void }).method_2247(arg0, arg1);
        };

        // 858 obf: bootstrap.bmo._faj
        this.method_1902 = (arg0?: CoordFine) => {
            if (!var3.ready()) {
                throw new Error('1238 ');
            }
            if (arg0 === undefined) {
                arg0 = CoordFine();
            }
            var3.method_1902(arg0);
            return arg0;
        };

        // 858 obf: bootstrap.bmo._dvp
        this.method_1455 = (arg0?: CoordFine) => {
            if (!var1.ready()) {
                throw new Error('1239 ');
            }
            if (arg0 === undefined) {
                arg0 = CoordFine();
            }
            var1.method_1455(arg0);
            return arg0;
        };

        // 858 obf: bootstrap.bmo._fan
        this.method_2257 = (arg0?: number[]): number => {
            if (!var98()) {
                return 0;
            }
            if ((var3 as typeof var3 & { method_2257: unknown }).method_2257 === undefined) {
                if (arg0 !== undefined) {
                    arg0[0] = 0;
                    arg0[1] = 0;
                }
                return 0;
            }
            return (var3 as typeof var3 & { method_2257: (arg0: number[]) => number }).method_2257(arg0!);
        };

        // 858 obf: bootstrap.bmo._kts
        this.method_2302 = (arg0: number): void => {
            if (!var36) {
                throw new Error('1240 ');
            }
            if (var19 !== CameraState.SCRIPTED) {
                throw new Error('1241 ');
            }
            var54 = arg0;
        };

        // 858 obf: bootstrap.bmo._ktt
        this.method_2303 = (arg0: number): void => {
            if (!var36) {
                throw new Error('1242 ');
            }
            if (var19 !== CameraState.SCRIPTED) {
                throw new Error('1243 ');
            }
            var56 = arg0;
        };

        // 858 obf: bootstrap.bmo._krr
        this.method_2283 = (arg0: number): void => {
            if (!var36) {
                throw new Error('1244 ');
            }
            if (var19 !== CameraState.SCRIPTED) {
                throw new Error('1245 ');
            }
            var53 = arg0;
        };

        // 858 obf: bootstrap.bmo._ktu
        this.method_2304 = (arg0: number[] | Float32Array<ArrayBufferLike> | Float64Array): void => {
            if (!var36 || !CameraMovement.method_1424(var53)) {
                throw new Error('1246 ');
            }
            if (var19 !== CameraState.SCRIPTED) {
                throw new Error('1247 ');
            }
            vec3.set(arg0, var68);
        };

        // 858 obf: bootstrap.bmo._ktv
        this.method_2305 = (arg0: number[] | Float32Array<ArrayBufferLike> | Float64Array): void => {
            if (!var36 || !CameraMovement.method_1424(var53)) {
                throw new Error('1248 ');
            }
            if (var19 !== CameraState.SCRIPTED) {
                throw new Error('1249 ');
            }
            vec3.set(arg0, var69);
        };

        // 858 obf: bootstrap.bmo._ktw
        this.method_2306 = (arg0: number[] | Float32Array<ArrayBufferLike> | Float64Array): void => {
            if (!var36 || !CameraMovement.method_1424(var53)) {
                throw new Error('1250 ');
            }
            if (var19 !== CameraState.SCRIPTED) {
                throw new Error('1251 ');
            }
            vec3.set(arg0, var66);
        };

        // 858 obf: bootstrap.bmo._kty
        this.method_2307 = (arg0: number[] | Float32Array<ArrayBufferLike> | Float64Array): void => {
            if (!var36 || !CameraMovement.method_1424(var53)) {
                throw new Error('1252 ');
            }
            if (var19 !== CameraState.SCRIPTED) {
                throw new Error('1253 ');
            }
            vec3.set(arg0, var67);
        };

        // 858 obf: bootstrap.bmo._ktz
        this.method_2308 = (arg0: number[] | Float32Array<ArrayBufferLike>, arg1: number): void => {
            if (!var36 || CameraMovement.method_1424(var53)) {
                throw new Error('1254 ');
            }
            if (var19 !== CameraState.SCRIPTED) {
                throw new Error('1255 ');
            }
            vec3.set(arg0, var70);
            vec3.set(arg0, var71);
            var72 = arg1;
            var73 = arg1;
        };

        // 858 obf: bootstrap.bmo._kub
        this.method_2309 = (arg0: number[] | Float32Array<ArrayBufferLike>, arg1: number): void => {
            if (!var36 || CameraMovement.method_1424(var53)) {
                throw new Error('1256 ');
            }
            if (var19 !== CameraState.SCRIPTED) {
                throw new Error('1257 ');
            }
            vec3.set(arg0, var70);
            var72 = arg1;
        };

        // 858 obf: bootstrap.bmo._kud
        this.method_2310 = (arg0: number[] | Float32Array<ArrayBufferLike>, arg1: number): void => {
            if (!var36 || CameraMovement.method_1424(var53)) {
                throw new Error('1258 ');
            }
            if (var19 !== CameraState.SCRIPTED) {
                throw new Error('1259 ');
            }
            vec3.set(arg0, var71);
            var73 = arg1;
        };

        // 858 obf: bootstrap.bmo._kue
        this.method_2311 = (arg0: unknown): void => {
            if (!var36) {
                throw new Error('1260 ');
            }
            if (var19 !== CameraState.SCRIPTED) {
                throw new Error('1261 ');
            }
            if (var1 === undefined) {
                throw new Error('1262 ');
            }
            (var1.method_2261 as ((arg0_2: typeof arg0) => void) & typeof var1.method_2261)(arg0);
        };

        // 858 obf: bootstrap.bmo._kuf
        this.method_2312 = (arg0: unknown): void => {
            if (!var36) {
                throw new Error('1263 ');
            }
            if (var19 !== CameraState.SCRIPTED) {
                throw new Error('1264 ');
            }
            if (var3 === undefined) {
                throw new Error('1265 ');
            }
            (var3.setDestination as ((arg0_2: typeof arg0) => void) & typeof var3.setDestination)(arg0);
        };

        // 858 obf: bootstrap.bmo._jz
        this.method_1457 = (arg0: Packet, arg1: number, arg2: unknown): void => {
            let var1_2: typeof Shake | typeof ZTilt;

            if (var19 !== CameraState.SCRIPTED) {
                throw new Error('1266 ');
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
                const var6 = arg0.g2();
                if (((var6 >> CameraUpdateFlags.field_1948) & 1) === 1) {
                    arg0.gFloatArray(var66);
                }
                if (((var6 >> CameraUpdateFlags.field_1949) & 1) === 1) {
                    arg0.gFloatArray(var67);
                }
                if (((var6 >> CameraUpdateFlags.field_1950) & 1) === 1) {
                    arg0.gFloatArray(var68);
                }
                if (((var6 >> CameraUpdateFlags.field_1951) & 1) === 1) {
                    arg0.gFloatArray(var69);
                }
                if (((var6 >> CameraUpdateFlags.field_1952) & 1) === 1) {
                    arg0.gFloat();
                    arg0.gFloat();
                }
                if (((var6 >> CameraUpdateFlags.field_1953) & 1) === 1) {
                    var94 = arg0.gFloat() * 2;
                    var93 = arg0.gFloat() * 2;
                }
                if (((var6 >> CameraUpdateFlags.field_1954) & 1) === 1) {
                    var37 = arg0.g1();
                }
                if (((var6 >> CameraUpdateFlags.field_1955) & 1) === 1) {
                    arg0.g3();
                    arg0.g1();
                }
                if (((var6 >> CameraUpdateFlags.field_1956) & 1) === 1) {
                    const var7 = arg0.g1();
                    var51 = (var7 & 1) === 1;
                    var52 = (var7 & 2) === 2;
                }
                if (((var6 >> CameraUpdateFlags.field_1957) & 1) === 1) {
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
                                    if (var46[var14_2].method_2260() === var11) {
                                        var46[var14_2].method_1457(arg0);
                                        var13_2 = false;
                                        break;
                                    }
                                }
                            }
                            if (var13_2) {
                                if (var12_2 === CameraEffectType.SHAKE) {
                                    var1_2 = Shake;
                                }
                                if (var12_2 === CameraEffectType.Z_TILT) {
                                    var1_2 = ZTilt;
                                }
                                const var15_2 = (var1_2! as ((arg0: { field_1963: number; field_853: Packet }) => unknown) & typeof var1_2)(
                                    {
                                        field_1963: var11,
                                        field_853: arg0
                                    }
                                );
                                (var47 as ((arg0: typeof var15_2) => void) & typeof var47)(var15_2);
                            }
                        }
                    }
                }
                if (((var6 >> CameraUpdateFlags.field_1958) & 1) === 1) {
                    var58 = arg0.g2();
                    var59 = arg0.gFloat();
                }
                if (((var6 >> CameraUpdateFlags.field_1959) & 1) === 1) {
                    var53 = arg0.g1();
                }
                if (((var6 >> CameraUpdateFlags.field_1960) & 1) === 1) {
                    arg0.gFloatArray(var70);
                    arg0.gFloatArray(var71);
                    var72 = arg0.gFloat();
                    var73 = arg0.gFloat();
                }
                if (((var6 >> CameraUpdateFlags.field_1961) & 1) === 1) {
                    var54 = arg0.gFloat();
                }
                if (((var6 >> CameraUpdateFlags.field_1962) & 1) === 1) {
                    var56 = arg0.gFloat();
                }
            }
            if (var1 !== undefined && ((var3_2 >> 5) & 1) === 1) {
                (var1.method_1457 as ((arg0_2: typeof arg0, arg1: typeof arg2) => void) & typeof var1.method_1457)(arg0, arg2);
            }
            if (var3 !== undefined && ((var3_2 >> 6) & 1) === 1) {
                (var3.method_1457 as ((arg0_2: typeof arg0, arg1: typeof arg2) => void) & typeof var3.method_1457)(arg0, arg2);
            }
            if (arg0.getPos() - var2_2 !== arg1) {
                throw new Error('1267 ');
            }
        };
        let var100 = 400;

        // 858 obf: bootstrap.bmo._kug
        this.method_2313 = (): number => {
            return var100;
        };

        // 858 obf: bootstrap.bmo._kui
        this.method_2314 = (arg0: number): void => {
            var100 = arg0;
            var8 = [0, var100, var6];
            var7 = [0, var100, 0];
        };
        var6 = -4500;

        // 858 obf: bootstrap.bmo._kuk
        this.method_2315 = (): number => {
            return var6;
        };

        // 858 obf: bootstrap.bmo._kum
        this.method_2316 = (arg0: number): void => {
            var6 = arg0;
            var8 = [0, var100, var6];
        };
        var7 = [0, var100, 0];
        var8 = [0, var100, var6];
        const var101 = quat4.create();
        quat4.fromAngleAxis(var31, Math.PI / 4, var101);
        var9 = 256;
        var10 = 320;

        // 858 obf: bootstrap.bmo._kun
        this.method_2317 = (arg0: number, arg1: number): void => {
            var9 = arg0;
            var10 = arg1;
        };

        // 858 obf: bootstrap.bmo._kup
        this.method_2318 = (): number => {
            return var9;
        };

        // 858 obf: bootstrap.bmo._kuq
        this.method_2319 = (): number => {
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

        // 858 obf: bootstrap.bmo._kur
        this.method_2320 = (): void => {
            method_6649(true, true);
        };

        // 858 obf: bootstrap.bmo._kus
        this.method_2321 = (): void => {
            method_6649(true, false);
        };

        // 858 obf: bootstrap.bmo._kuu
        this.method_2322 = (): void => {
            method_6649(false, true);
        };

        // 858 obf: bootstrap.bmo._kuw
        this.method_2323 = (): void => {
            method_6649(false, false);
        };
        let var105 = true;

        // 858 obf: bootstrap.bmo._kuy
        this.method_2324 = (): boolean => {
            return var105;
        };

        // 858 obf: bootstrap.bmo._kva
        this.method_2325 = (arg0: boolean): void => {
            var105 = arg0;
        };
        method_6649 = (arg0: boolean, arg1: boolean) => {
            if (!var36 || (var19 !== CameraState.FOLLOW && var19 !== CameraState.TRANSITION)) {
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

        // 858 obf: bootstrap.bmo.rotate
        this.rotate = (arg0: number[] | Float32Array<ArrayBufferLike>) => {
            if (!var36 || !method_6648()) {
                return;
            }
            (var3 as typeof var3 & { method_2247: (arg0: Float32Array<ArrayBuffer>) => void }).method_2247(var21);
            quat4.multiply(arg0, var21, var21);
            (var3 as typeof var3 & { method_2248: (arg0: Float32Array<ArrayBuffer>) => void }).method_2248(var21);
        };

        // 858 obf: bootstrap.bmo._ezv
        this.method_2248 = (arg0: unknown, arg1: unknown, arg2?: unknown) => {
            if (!var36 || (var19 !== CameraState.FOLLOW && var19 !== CameraState.TRANSITION) || !method_6648()) {
                return;
            }
            (var3 as typeof var3 & { method_2248: (arg0: unknown, arg1: unknown, arg2: unknown) => void }).method_2248(arg0, arg1, arg2);
            var105 = true;
        };

        // 858 obf: bootstrap.bmo._kvc
        this.method_2326 = (
            arg0: {
                // 858 obf: bootstrap.node
                node: { field_851: unknown };
            },
            arg1?: boolean
        ): void => {
            if (var19 === CameraState.SCRIPTED) {
                throw new Error('1268 ');
            }
            if (arg1 !== undefined && arg1 && var42 !== undefined) {
                var1 = var42;
            } else if (var38 !== LookatMode.ENTITY || var1 === undefined || (var1 as typeof var1 & { method_2215: () => unknown }).method_2215() !== arg0) {
                if (var1 === undefined || var38 !== LookatMode.ENTITY) {
                    var39(LookatMode.ENTITY);
                    vec3.set(var7, var23);
                } else {
                    (var1 as typeof var1 & { method_2214: (arg0: Float64Array<ArrayBuffer>) => void }).method_2214(var23);
                }
                (
                    var1 as typeof var1 & {
                        method_2216: (arg0: {
                            entity: {
                                // 858 obf: bootstrap.node
                                node: { field_851: unknown };
                            };
                            field_1919: Float64Array<ArrayBuffer>;
                            field_1920: boolean;
                        }) => void;
                    }
                ).method_2216({
                    entity: arg0,
                    field_1919: var23,
                    field_1920: false
                });
            }

            if (arg1 !== undefined && arg1 && var41 !== undefined) {
                var3 = var41;
            } else if (var2 !== PositionMode.ENTITY || var3 === undefined || (var3 as typeof var3 & { method_2252: () => unknown }).method_2252() !== arg0) {
                if (var3 === undefined || var2 !== PositionMode.ENTITY) {
                    var40(PositionMode.ENTITY);
                    vec3.set(var8, var23);
                    quat4.set(var101, var21);
                } else {
                    (var3 as typeof var3 & { method_2245: (arg0: Float64Array<ArrayBuffer>) => void }).method_2245(var23);
                    (var3 as typeof var3 & { method_2247: (arg0: Float32Array<ArrayBuffer>) => void }).method_2247(var21);
                }
                (
                    var3 as typeof var3 & {
                        method_2251: (arg0: {
                            entity: {
                                // 858 obf: bootstrap.node
                                node: { field_851: unknown };
                            };
                            field_1919: Float64Array<ArrayBuffer>;
                            field_1945: Float32Array<ArrayBuffer>;
                            field_1920: boolean;
                            field_1946: number;
                        }) => void;
                    }
                ).method_2251({
                    entity: arg0,
                    field_1919: var23,
                    field_1945: var21,
                    field_1920: false,
                    field_1946: 200
                });
            }

            if (var19 !== CameraState.TRANSITION) {
                vec3.set(arg0.node.field_851 as number[] | Float32Array<ArrayBufferLike>, var1.method_1452()!.field_1921);
                vec3.set(
                    arg0.node.field_851 as number[] | Float32Array<ArrayBufferLike>,
                    (var3.method_2253() as { field_1678: number[] | Float32Array<ArrayBufferLike> }).field_1678
                );
            }
            var41 = undefined;
            var42 = undefined;
            var19 = CameraState.FOLLOW;
        };
        const var106 = this.method_2326;

        // 858 obf: bootstrap.bmo._kvi
        this.method_2327 = (
            arg0: {
                // 858 obf: bootstrap.node
                node: { field_851: unknown };
            },
            arg1: number
        ): void => {
            if (var19 === CameraState.SCRIPTED) {
                throw new Error('1269 ');
            }
            if (!method_6648()) {
                throw new Error('1270 ');
            }
            if (var43 === undefined) {
                var43 = new Float64Array(3);
            }
            if (var44 === undefined) {
                var44 = new Float64Array(3);
            }
            var3.getPosition(var43);
            var1.method_1453(var44);
            var106(arg0, false);
            var81 = arg1;
            var82 = arg1;
            var79 = var78;
            var80 = var78;
            var49();
            var19 = CameraState.TRANSITION;
            var83 = true;
        };

        // 858 obf: bootstrap.bmo._kvk
        this.method_2328 = (arg0: unknown) => {
            if (var19 !== CameraState.SCRIPTED || var38 !== LookatMode.ENTITY || var2 !== PositionMode.ENTITY) {
                return;
            }
            if ((var1 as typeof var1 & { method_2217: unknown }).method_2217 !== undefined) {
                (var1 as typeof var1 & { method_2217: (arg0: unknown) => void }).method_2217(arg0);
            }
            if ((var3 as typeof var3 & { method_2217: unknown }).method_2217 !== undefined) {
                (var3 as typeof var3 & { method_2217: (arg0: unknown) => void }).method_2217(arg0);
            }
        };
        method_6650 = () => {
            if ((var19 !== CameraState.FOLLOW && var19 !== CameraState.TRANSITION) || !method_6648()) {
                return;
            }
            if (var13 !== 0) {
                quat4.fromAngleAxis(var32, var13 / var102, var21);
                (var3 as typeof var3 & { method_2255: (arg0: number[] | Float32Array<ArrayBufferLike>) => void }).method_2255(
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
                (var3 as typeof var3 & { method_2247: (arg0: Float32Array<ArrayBuffer>) => void }).method_2247(var21);
                quat4.multiplyVec3(var21, var31, var23);
                quat4.fromAngleAxis(var23, var12 / var102, var21);
                (var3 as typeof var3 & { method_2255: (arg0: number[] | Float32Array<ArrayBufferLike>) => void }).method_2255(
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
            // 858 obf: bootstrap.bmo._ezz
            entity: unknown;
            // 858 obf: bootstrap.bmo._kve
            field_1919: Float64Array;
            // 858 obf: bootstrap.bmo._kvg
            field_1945: Float32Array;
            // 858 obf: bootstrap.bmo._fab
            field_1920: unknown;
            // 858 obf: bootstrap.bmo._fac
            field_1946: unknown;
        };
        this.method_2251 = (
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
            quat4.fromAngleAxis(var32, AngleConversion.method_1384(arg5), var21);
            quat4.multiplyVec3(var21, var31, var24);
            vec3.negate(var24);
            quat4.fromAngleAxis(var24, AngleConversion.method_1384(arg4), var22);
            quat4.multiply(var22, var21, var21);
            if (var2 !== PositionMode.ENTITY) {
                var2 = PositionMode.ENTITY;
                (var3 as typeof var3 | PositionEntity) = PositionEntity();
            }
            var107.entity = arg0;
            var107.field_1919 = var23;
            var107.field_1945 = var21;
            var107.field_1920 = arg6;
            var107.field_1946 = arg7;
            (
                var3 as typeof var3 & {
                    method_2251: (arg0: {
                        // 858 obf: bootstrap.bmo._ezz
                        entity: unknown;
                        // 858 obf: bootstrap.bmo._kve
                        field_1919: Float64Array;
                        // 858 obf: bootstrap.bmo._kvg
                        field_1945: Float32Array;
                        // 858 obf: bootstrap.bmo._fab
                        field_1920: unknown;
                        // 858 obf: bootstrap.bmo._fac
                        field_1946: unknown;
                    }) => void;
                }
            ).method_2251(var107);
        };
        const var108 = {} as {
            // 858 obf: bootstrap._ezz
            entity: unknown;
            // 858 obf: bootstrap._kve
            field_1919: Float64Array;
            // 858 obf: bootstrap._fab
            field_1920: unknown;
        };

        // 858 obf: bootstrap.bmo._ifx
        this.method_2216 = (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: unknown): void => {
            var23[0] = arg1;
            var23[1] = arg2;
            var23[2] = arg3;
            if (var38 !== LookatMode.ENTITY) {
                var38 = LookatMode.ENTITY;
                (var1 as typeof var1 | LookatEntity) = LookatEntity();
            }
            var108.entity = arg0;
            var108.field_1919 = var23;
            var108.field_1920 = arg4;
            (
                var1 as typeof var1 & {
                    method_2216: (arg0: {
                        // 858 obf: bootstrap._ezz
                        entity: unknown;
                        // 858 obf: bootstrap._kve
                        field_1919: Float64Array;
                        // 858 obf: bootstrap._fab
                        field_1920: unknown;
                    }) => void;
                }
            ).method_2216(var108);
        };

        // 858 obf: bootstrap.bmo.moveTo
        this.moveTo = (
            arg0: number,
            arg1: number,
            arg2: number,
            arg3: number,
            arg4: number,
            arg5: boolean,
            arg6: number[] | Float32Array<ArrayBufferLike> | Float64Array
        ): void => {
            if (var19 === CameraState.SCRIPTED) {
                throw new Error('1271 ');
            }
            if (!method_6648()) {
                throw new Error('1272 ');
            }
            if (var19 === CameraState.FOLLOW) {
                if (var41 !== undefined) {
                }
                var41 = var3;
            }
            if (var2 !== PositionMode.POINT) {
                var40(PositionMode.POINT, arg5);
            }
            var24[0] = arg0;
            var24[1] = arg2;
            var24[2] = arg1;
            var3.setDestination(
                CoordFine({
                    field_851: var24,
                    level: 0
                })
            );
            if (arg5 && arg4 >= CameraHelpers.field_1418) {
                (
                    vec3.set as ((
                        arg0: typeof var24,
                        arg1: Float32Array<ArrayBufferLike> | number[]
                    ) => number[] | Float32Array<ArrayBufferLike>) &
                        typeof vec3.set
                )(var24, (var3.method_2253() as { field_1678: number[] | Float32Array<ArrayBufferLike> }).field_1678);
            } else {
                vec3.set(arg6, (var3.method_2253() as { field_1678: number[] | Float32Array<ArrayBufferLike> }).field_1678);
            }
            var75 = arg3;
            var77 = arg4;
            var19 = CameraState.LEGACY;
        };

        // 858 obf: bootstrap.bmo._kvl
        this.lookAt = (
            arg0: number,
            arg1: number,
            arg2: number,
            arg3: number,
            arg4: number,
            arg5: boolean,
            arg6: number[] | Float32Array<ArrayBufferLike> | Float64Array
        ): void => {
            if (var19 === CameraState.SCRIPTED) {
                throw new Error('1273 ');
            }
            if (!method_6648()) {
                throw new Error('1274 ');
            }
            if (var19 === CameraState.FOLLOW) {
                if (var42 !== undefined) {
                }
                var42 = var1;
            }
            if (var38 !== LookatMode.POINT) {
                var39(LookatMode.POINT, arg5);
            }
            var24[0] = arg0;
            var24[1] = arg2;
            var24[2] = arg1;
            var1.method_2261(
                CoordFine({
                    field_851: var24,
                    level: 0
                })
            );
            if (arg4 >= CameraHelpers.field_1418) {
                vec3.set(var24, var1.method_1452()!.field_1921);
            } else {
                vec3.set(arg6, var1.method_1452()!.field_1921);
            }
            var74 = arg3;
            var76 = arg4;
            var19 = CameraState.LEGACY;
        };

        // 858 obf: bootstrap.bmo._kvm
        this.method_2329 = (
            arg0: {
                // 858 obf: bootstrap.node
                node: { field_851: unknown };
            },
            arg1: number,
            arg2?: number
        ): void => {
            if (var19 === CameraState.SCRIPTED) {
                throw new Error('1275 ');
            }
            if (!method_6648()) {
                throw new Error('1276 ');
            }
            if (var43 === undefined) {
                var43 = new Float64Array(3);
            }
            if (var44 === undefined) {
                var44 = new Float64Array(3);
            }
            var3.getPosition(var43);
            var1.method_1453(var44);
            var106(arg0, true);
            const var1_2 = var3.method_2253();
            const var2 = var1.method_1452();
            (
                vec3.set as ((
                    arg0: typeof var43,
                    arg1: Float32Array<ArrayBufferLike> | number[]
                ) => number[] | Float32Array<ArrayBufferLike>) &
                    typeof vec3.set
            )(var43, (var1_2 as { field_1678: number[] | Float32Array<ArrayBufferLike> }).field_1678);
            vec3.set(var44, var2!.field_1921);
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
            var19 = CameraState.RETURN_TO_FOLLOW;
        };

        // 858 obf: bootstrap.bmo._kvo
        this.method_2330 = (
            arg0: number[] | Float32Array<ArrayBufferLike>,
            arg1: number[] | Float32Array<ArrayBufferLike>,
            arg2: number,
            arg3?: number
        ): void => {
            if (var19 !== CameraState.SCRIPTED) {
                throw new Error('1277 ');
            }
            if (var43 === undefined) {
                var43 = vec3.create();
            }
            if (var44 === undefined) {
                var44 = vec3.create();
            }
            vec3.set(arg0, var43);
            vec3.set(arg1, var44);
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

        // 858 obf: bootstrap.bmo._kvp
        this.method_2331 = (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown): void => {
            if (!method_6648()) {
                throw new Error('1278 ');
            }
            var20(CameraState.SPLINE);
            var40(PositionMode.SPLINE_PARAMETRIC, true);
            var39(LookatMode.SPLINE_PARAMETRIC, true);
            (var3 as typeof var3 & { method_2238: (arg0: unknown, arg1: number) => void }).method_2238(arg0, 0);
            (var3 as typeof var3 & { method_2239: (arg0: unknown, arg1: unknown) => void }).method_2239(arg1, arg2);
            (var1 as typeof var1 & { method_2238: (arg0: unknown, arg1: number) => void }).method_2238(arg3, 0);
            (var1 as typeof var1 & { method_2239: (arg0: unknown, arg1: unknown) => void }).method_2239(arg4, arg5);
        };
        if (arg0 !== undefined && arg0.field_1969 !== undefined) {
            var19 = CameraState.FOLLOW;
        }
    }
}
