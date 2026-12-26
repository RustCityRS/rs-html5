import type { Packet } from '../../../bytepacking/Packet';
import { MapConstants } from '../../../constants/MapConstants';
import { mat4 } from '../../../glMatrix/mat4';
import { quat4 } from '../../../glMatrix/quat4';
import { vec3 } from '../../../glMatrix/vec3';
import { CameraBase } from '../../../graphics/view/CameraBase';
import { AngleConversion } from '../../../math/conversion/AngleConversion';
import { class_25 } from '../../../unidentified/class_25';
import { class_41 } from '../../../unidentified/class_41';
import { class_40 } from '../../../unidentified/class_40';
import { class_105 } from '../../../unidentified/class_105';
import { class_80 } from '../../../unidentified/class_80';
import { class_71 } from '../../../unidentified/class_71';
import { class_42 } from '../../../unidentified/class_42';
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

// 783 obf: bootstrap.nh

// 783 obf: bootstrap.nh.a
// 783 obf: bootstrap.nh
export class Camera_ extends CameraBase {
    readonly method_1680: () => number;

    readonly method_3527: (arg0: number) => void;

    readonly method_1683: () => boolean;

    readonly method_3516: () => void;

    readonly method_3517: () => void;

    readonly method_1735: () => boolean;

    readonly method_3528: (arg0: boolean) => void;

    readonly method_3529: () => number;

    readonly method_1472: (arg0: number) => void;

    readonly method_1721: () => number;

    readonly method_1713: (arg0: number, arg1?: boolean) => void;

    readonly method_1724: () => number;

    readonly method_1714: (arg0: number, arg1?: boolean) => void;

    readonly method_3530: () => boolean;

    readonly method_1741: (arg0: {
        method_1496: () => number;
        method_1497: (arg0: number) => void;
        apply: (arg0: unknown) => void;
        method_1498: (arg0: Packet) => void;
    }) => void;

    readonly method_1742: (arg0: number) => void;

    readonly method_642;

    readonly method_1743: () => void;

    readonly method_1740: () => number;

    readonly method_1736: (arg0: boolean, arg1: boolean) => void;

    readonly method_3531: () => number;

    readonly method_1731: (arg0: number) => void;

    readonly method_1737: (arg0: number, arg1: number) => void;

    readonly method_1738: (arg0: number, arg1: number, arg2: number) => void;

    readonly method_1739: () => void;

    readonly method_1694: (arg0: number, arg1: number) => void;

    readonly method_1697: () => number;

    readonly method_1698: () => number;

    readonly method_1696: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

    readonly method_3503: () => { width: number; height: number };

    readonly method_1723: (arg0: number, arg1: number) => void;

    override readonly method_743;

    override readonly method_744;

    readonly getNear: () => number;

    readonly method_747: (arg0: number) => void;

    readonly getDistanceForLOD: () => number;

    readonly method_2676: () => void;

    readonly method_3532: () => void;

    readonly method_1497: (arg0: number, arg1: unknown, arg2: unknown, arg3: number, arg4: number) => void;

    readonly ready: () => boolean;

    override readonly method_741;

    override readonly method_742;

    readonly method_1726: (arg0: unknown) => void;

    readonly method_3533: (arg0: unknown) => void;

    readonly method_1727: (arg0: unknown) => void;

    readonly method_1681: (arg0: Float32Array | Float64Array) => void;

    readonly method_1728: (arg0: unknown) => void;

    readonly method_3534: (arg0: unknown) => void;

    override readonly getViewMatrix;

    readonly method_1685;

    readonly method_2412: (arg0?: CoordFine) => unknown;

    readonly method_1901: (arg0?: CoordFine) => unknown;

    readonly method_3525: (arg0?: number[]) => number;

    readonly method_1716: (arg0: number) => void;

    readonly method_1718: (arg0: number) => void;

    readonly method_1715: (arg0: unknown) => void;

    readonly method_1717: (arg0: unknown) => void;

    readonly method_1719: (arg0: unknown) => void;

    readonly method_1720: (arg0: unknown) => void;

    readonly method_1732: (arg0: unknown, arg1: number) => void;

    readonly method_1733: (arg0: unknown, arg1: number) => void;

    readonly method_1734: (arg0: unknown, arg1: number) => void;

    readonly method_1722: (arg0: unknown) => void;

    readonly method_1725: (arg0: unknown) => void;

    readonly method_1498: (arg0: Packet, arg1: number, arg2: unknown) => void;

    readonly method_3535: () => number;

    readonly method_3536: (arg0: number) => void;

    readonly method_3537: () => number;

    readonly method_3538: (arg0: number) => void;

    readonly method_1695: (arg0: number, arg1: number) => void;

    readonly method_1699: () => number;

    readonly method_1700: () => number;

    readonly field_1421: number;

    readonly method_1690: () => void;

    readonly method_1691: () => void;

    readonly method_1693: () => void;

    readonly method_1692: () => void;

    readonly method_3539: () => boolean;

    readonly method_2855: (arg0: boolean) => void;

    readonly rotate;

    readonly method_1684: (arg0: unknown, arg1: unknown, arg2?: unknown) => void;

    readonly method_3540: (
        arg0: {
            // 783 obf: bootstrap.node
            node: { field_1452: unknown };
        },
        arg1?: boolean
    ) => void;

    readonly method_1686: (
        arg0: {
            // 783 obf: bootstrap.node
            node: { field_1452: unknown };
        },
        arg1: number
    ) => void;

    readonly method_2852: (arg0: unknown) => void;

    readonly method_1729: (
        arg0: unknown,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: unknown,
        arg7: unknown
    ) => void;

    readonly method_1730: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: unknown) => void;

    readonly moveTo: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean, arg6: unknown) => void;

    readonly method_621: (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean, arg6: unknown) => void;

    readonly method_1687: (
        arg0: {
            // 783 obf: bootstrap.node
            node: { field_1452: unknown };
        },
        arg1: number,
        arg2?: number
    ) => void;

    readonly method_3541: (arg0: unknown, arg1: unknown, arg2: number, arg3?: number) => void;

    readonly method_1688: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown) => void;

    // 783 obf: bootstrap.nh.<init>
    constructor(arg0?: {
        // 783 obf: bootstrap._ldq
        field_3731: boolean;
    }) {
        let var1: number;
        let var2: class_105;
        let var3: boolean;
        let method_7673: () => boolean;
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
        let method_7674: (arg0: boolean, arg1: boolean) => void;
        let method_7675: () => void;

        super();
        let var18: number = CameraState.field_1658;

        // 783 obf: bootstrap.nh._keg
        this.method_1680 = (): number => {
            return var18;
        };

        // 783 obf: bootstrap.nh._kei
        this.method_3527 = (arg0: number): void => {
            if (var18 === CameraState.field_1658) {
                if (arg0 !== CameraState.field_1658) {
                    throw new Error('1248 ' + arg0);
                }
            } else {
                if (arg0 === CameraState.field_1658) {
                    throw new Error('1249 ');
                }
                var18 = arg0;
            }
        };
        const var19 = this.method_3527;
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
        const var32 = [CameraMovement.field_662, 0, 0];

        // 783 obf: bootstrap.nh._exc
        this.method_1683 = (): boolean => {
            return var1 === PositionMode.field_384 && (var2 as typeof var2 & { method_1683: () => boolean }).method_1683();
        };

        // 783 obf: bootstrap.nh._exd
        this.method_3516 = () => {
            if (var1 !== PositionMode.field_384) {
                return;
            }
            (var2 as typeof var2 & { method_3516: () => void }).method_3516();
            CameraHelpers.method_1675(256, 0, 0, var20);
            (var2 as typeof var2 & { method_1684: (arg0: Float32Array<ArrayBuffer>) => void }).method_1684(var20);
        };

        // 783 obf: bootstrap.nh._exf
        this.method_3517 = () => {
            if (var1 !== PositionMode.field_384) {
                return;
            }
            (var2 as typeof var2 & { method_3517: () => void }).method_3517();
        };
        let var33 = true;

        // 783 obf: bootstrap.nh._kej
        this.method_1735 = (): boolean => {
            return var33;
        };

        // 783 obf: bootstrap.nh._kel
        this.method_3528 = (arg0: boolean): void => {
            var33 = arg0;
        };
        let var34: number = class_71.field_3711;

        // 783 obf: bootstrap.nh._kem
        this.method_3529 = (): number => {
            return var34;
        };

        // 783 obf: bootstrap.nh._keo
        this.method_1472 = (arg0: number): void => {
            if (arg0 !== class_71.field_3711) {
                throw new Error('1250 ');
            }
            var34 = arg0;
        };
        let var35: number;
        let var36: class_40;

        // 783 obf: bootstrap.nh._keq
        this.method_1721 = (): number => {
            return var35;
        };

        // 783 obf: bootstrap.nh._ker
        this.method_1713 = (arg0: number, arg1?: boolean): void => {
            if (!arg1 && !var33) {
                throw new Error('1251 ');
            }
            const selector = arg0;
            if (selector === LookatMode.field_383) {
                var36 = new class_40();
            } else if (selector === LookatMode.field_384) {
                (var36 as typeof var36 | LookatEntity) = LookatEntity();
            } else if (selector === LookatMode.field_385) {
                (var36 as typeof var36 | class_42) = new class_42({ field_3704: SplineMovement.field_3670 });
            } else if (selector === LookatMode.field_386) {
                (var36 as typeof var36 | class_42) = new class_42({ field_3704: SplineMovement.field_3669 });
            } else if (selector === LookatMode.field_1652) {
                (var36 as typeof var36 | LookatSplineMatchPosition) = new LookatSplineMatchPosition();
            } else if (selector === LookatMode.field_387) {
                (var36 as typeof var36 | class_42) = new class_42({ field_3704: SplineMovement.field_3671 });
            } else {
                throw new Error('1252 ' + arg0);
            }
            var35 = arg0;
        };
        const var37 = this.method_1713;

        // 783 obf: bootstrap.nh._kes
        this.method_1724 = (): number => {
            return var1;
        };

        // 783 obf: bootstrap.nh._keu
        this.method_1714 = (arg0: number, arg1?: boolean): void => {
            if (!arg1 && !var33) {
                throw new Error('1253 ');
            }
            const selector2 = arg0;
            if (selector2 === PositionMode.field_383) {
                var2 = new class_105();
            } else if (selector2 === PositionMode.field_384) {
                (var2 as typeof var2 | PositionEntity) = PositionEntity();
            } else if (selector2 === PositionMode.field_385) {
                (var2 as typeof var2 | class_80) = new class_80({ field_3704: SplineMovement.field_3670 });
            } else if (selector2 === PositionMode.field_386) {
                (var2 as typeof var2 | class_80) = new class_80({ field_3704: SplineMovement.field_3669 });
            } else if (selector2 === PositionMode.field_387) {
                (var2 as typeof var2 | class_80) = new class_80({ field_3704: SplineMovement.field_3671 });
            } else {
                throw new Error('1254 ' + arg0);
            }
            var1 = arg0;
        };
        const var38 = this.method_1714;
        let var39: typeof var2 | undefined = undefined;
        let var40: typeof var36 | undefined = undefined;
        let var41: Float64Array | Float32Array | undefined = undefined;
        let var42: Float64Array | Float32Array | undefined = undefined;
        let var43 = false;
        this.method_3530 = (): boolean => {
            const var1 = var43;
            var43 = false;
            return var1;
        };
        const var44: {
            method_1497: (arg0: number) => void;
            apply: (arg0: unknown) => void;
            method_1496: () => number;
            method_1498: (arg0: Packet) => void;
        }[] = [];
        this.method_1741 = (arg0): void => {
            var44[arg0.method_1496()] = arg0;
        };
        const var45 = this.method_1741;
        this.method_1742 = (arg0: number): void => {
            delete var44[arg0];
        };
        const var46 = this.method_1742;

        // 783 obf: bootstrap.nh._kez
        this.method_642 = (arg0: number) => {
            return var44[arg0];
        };

        // 783 obf: bootstrap.nh._kfb
        this.method_1743 = (): void => {
            var44.length = 0;
        };
        const var47 = this.method_1743;
        let var48 = 0;
        this.method_1740 = (): number => {
            var48++;
            if (var48 === 126) {
                var48 = 0;
            }
            return var48;
        };
        let var49 = true;
        let var50 = true;
        this.method_1736 = (arg0: boolean, arg1: boolean): void => {
            var49 = arg0;
            var50 = arg1;
        };
        let var51 = CameraMovement.field_660;

        // 783 obf: bootstrap.nh._kfe
        this.method_3531 = (): number => {
            return var51;
        };

        // 783 obf: bootstrap.nh._kfg
        this.method_1731 = (arg0: number): void => {
            var51 = arg0;
        };
        let var52 = 0.05;
        const method_7671 = () => {
            if (var18 === CameraState.field_1658) {
                return var52;
            } else {
                return 1;
            }
        };
        let var54 = 0.05;
        const method_7672 = () => {
            if (var18 === CameraState.field_1658) {
                return var54;
            } else {
                return 1;
            }
        };
        let var56 = 0;
        let var57 = 1;
        this.method_1737 = (arg0: number, arg1: number): void => {
            var56 = arg0;
            var57 = arg1;
        };
        const var58 = 10 * MapConstants.field_1586;
        let var59 = var58;
        const var60 = 10;
        let var61 = var60;
        const var62 = 1;
        let var63 = var62;

        // 783 obf: bootstrap.nh._kfj
        this.method_1738 = (arg0: number, arg1: number, arg2: number): void => {
            var59 = arg0;
            var61 = arg1;
            var63 = arg2;
        };

        // 783 obf: bootstrap.nh._kfk
        this.method_1739 = (): void => {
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
        let var82 = CameraHelpers.field_1683;
        let var83 = CameraHelpers.field_1683;

        // 783 obf: bootstrap.nh._kfm
        this.method_1694 = (arg0: number, arg1: number): void => {
            var82 = arg0;
            var83 = arg1;
        };

        // 783 obf: bootstrap.nh._kfo
        this.method_1697 = (): number => {
            return var82;
        };

        // 783 obf: bootstrap.nh._kfq
        this.method_1698 = (): number => {
            return var83;
        };
        let var84 = CameraHelpers.field_1683;
        let var85 = CameraHelpers.field_1684;
        let var86: number | undefined;
        let var87: number | undefined;
        let var88: number | undefined;
        let var89: number | undefined;
        this.method_1696 = (arg0: number, arg1: number, arg2: number, arg3: number): void => {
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
        this.method_3503 = () => var90;
        let var91 = (2 * CameraHelpers.field_1683 * Math.PI) / 180;
        let var92 = (2 * CameraHelpers.field_1684 * Math.PI) / 180;

        // 783 obf: bootstrap.nh._kfw
        this.method_1723 = (arg0: number, arg1: number): void => {
            var91 = arg0;
            var92 = arg1;
        };

        // 783 obf: bootstrap.nh._kfx
        this.method_743 = () => {
            if (var18 === CameraState.field_1658) {
                return (var91 * 180) / Math.PI;
            } else {
                return var84;
            }
        };

        // 783 obf: bootstrap.nh._kfy
        this.method_744 = () => {
            if (var18 === CameraState.field_1658) {
                return Math.tan(var92 / 4) / Math.tan(var91 / 4);
            } else {
                return var85 / var84;
            }
        };
        let var93 = CameraHelpers.field_1687;

        // 783 obf: bootstrap.nh._kga
        this.getNear = (): number => {
            return var93;
        };

        // 783 obf: bootstrap.nh._kgc
        this.method_747 = (arg0: number): void => {
            var93 = arg0;
            if (var93 < 1) {
                var93 = CameraHelpers.field_1687;
            }
            var3 = true;
        };
        let var94: number;
        var3 = true;

        // 783 obf: bootstrap.nh._kgd
        this.getDistanceForLOD = (): number => {
            if (var3) {
                var94 = LODConstants.getDistanceForLOD();
                var94 = Math.min(var94, var93 * CameraHelpers.field_1688 + MapConstants.field_1586 / 2);
                var3 = false;
            }
            return var94;
        };

        // 783 obf: bootstrap.nh._kgf
        this.method_2676 = (): void => {
            var3 = true;
        };
        let var95 = -1;

        // 783 obf: bootstrap.nh._kgg
        this.method_3532 = (): void => {
            var95 = -1;
        };

        // 783 obf: bootstrap.nh._jq
        this.method_1497 = (arg0: number, arg1: unknown, arg2: unknown, arg3: number, arg4: number): void => {
            let var1: number;
            if (var95 === -1) {
                var1 = 1;
            } else {
                var1 = arg0 - var95;
            }
            var95 = arg0;
            let var2_2 = arg3 - CameraHelpers.field_1681;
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
            if (!method_7673()) {
                quat4.set(var31, var20);
            } else {
                var36.method_1900(var25);
                var2.method_745(var26);
                (vec3.method_600 as ((arg0: typeof var25, arg1: typeof var26, arg2: typeof var22) => number[]) & typeof vec3.method_600)(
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
                    ) + (vec3.method_602 as ((arg0: typeof var25, arg1: typeof var26) => number) & typeof vec3.method_602)(var25, var26);
                quat4.normalize(var20);
                if (quat4.method_631(var20) === 0) {
                    var20[3] = 1;
                }
            }
            if (var36 !== undefined) {
                if (var18 === CameraState.field_1655 || (var36 as typeof var36 & { method_3507: unknown }).method_3507 !== undefined) {
                    (
                        var36 as typeof var36 & {
                            method_1497: (arg0: number, arg1: Float32Array<ArrayBufferLike>, arg2: Float32Array<ArrayBufferLike>) => void;
                        }
                    ).method_1497(var1, var64, var66);
                } else {
                    const var4_2 = var36.method_1898();
                    if (var4_2 !== undefined) {
                        if (var18 === CameraState.field_1654) {
                            if (var2 !== undefined) {
                                const var5_2: {
                                    // 783 obf: bootstrap._cbg
                                    field_2832: number[];
                                    // 783 obf: bootstrap._exw
                                    field_3097: number[];
                                    // 783 obf: bootstrap._duv
                                    field_2056: number[];
                                } = (
                                    var2.method_2702 as ((
                                        arg0: number
                                    ) => { field_2832: Float32Array; field_3097: Float32Array; field_2056: Float32Array } | undefined) &
                                        typeof var2.method_2702
                                )(method_7672()) as ReturnType<typeof var2.method_2702> & {
                                    // 783 obf: bootstrap._cbg
                                    field_2832: number[];
                                    // 783 obf: bootstrap._exw
                                    field_3097: number[];
                                    // 783 obf: bootstrap._duv
                                    field_2056: number[];
                                };
                                if (var5_2 !== undefined) {
                                    LegacyCameraMovement.method_3515(
                                        var1,
                                        var5_2.field_2832,
                                        var4_2.field_2054 as typeof var4_2.field_2054 & number[],
                                        (var4_2 as typeof var4_2 & { field_2055: number[] }).field_2055,
                                        var72,
                                        var74
                                    );
                                }
                                (
                                    vec3.method_597 as ((arg0: number[], arg1: number[], arg2: typeof var22) => number[]) &
                                        typeof vec3.method_597
                                )(var4_2.field_2054 as typeof var4_2.field_2054 & number[], var5_2.field_2832, var22);
                                let var6 = -var22[1];
                                const var7_2 = Math.sqrt(var22[0] * var22[0] + var22[2] * var22[2]);
                                const var8_2 = Math.atan(var6 / var7_2);
                                if (var8_2 < CameraHelpers.field_1679) {
                                    var6 = Math.tan(CameraHelpers.field_1679) * var7_2;
                                    var4_2.field_2054[1] = var5_2.field_2832[1] - var6;
                                } else if (var8_2 > CameraHelpers.field_1680) {
                                    if (var7_2 === 0) {
                                        var4_2.field_2054[2] =
                                            var5_2.field_2832[2] + var6 * Math.tan(Math.PI / 2 - CameraHelpers.field_1680);
                                    } else {
                                        var6 = Math.tan(CameraHelpers.field_1680) * var7_2;
                                        var4_2.field_2054[1] = var5_2.field_2832[1] - var6;
                                    }
                                }
                            }
                        } else if (var18 === CameraState.field_1657 || var81) {
                            var36.method_1900(var22);
                            var36.method_1897(var23);
                            const var9_2 = DeceleratingMovement.method_3513(arg0 - var79, var77, var42, var22, var23);
                            (var36 as typeof var36 & { method_3317: (arg0: Float64Array<ArrayBuffer>) => void }).method_3317(var23);
                            (
                                vec3.method_597 as ((
                                    arg0: typeof var22,
                                    arg1: typeof var23,
                                    arg2: Float32Array<ArrayBufferLike>
                                ) => number[]) &
                                    typeof vec3.method_597
                            )(var22, var23, var4_2.field_2054);
                            if (var9_2) {
                                var41 = undefined;
                                var42 = undefined;
                                var81 = false;
                                if (var18 === CameraState.field_1657) {
                                    var18 = CameraState.field_1653;
                                }
                            }
                        } else {
                            if (var51 === CameraMovement.field_659) {
                                (
                                    CameraMovement.method_634 as ((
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
                                    ) => ReturnType<typeof CameraMovement.method_634>) &
                                        typeof CameraMovement.method_634
                                )(
                                    var1,
                                    var4_2.field_2054,
                                    var4_2.field_2055,
                                    (var4_2 as typeof var4_2 & { field_2056: number[] }).field_2056,
                                    var66,
                                    var64,
                                    var56,
                                    var57,
                                    var59,
                                    var61
                                );
                            }
                            if (var51 === CameraMovement.field_660) {
                                (
                                    CameraMovement.method_635 as ((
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
                                    ) => ReturnType<typeof CameraMovement.method_635>) &
                                        typeof CameraMovement.method_635
                                )(
                                    var1,
                                    var4_2.field_2054,
                                    var20,
                                    var4_2.field_2055,
                                    var4_2.field_2056,
                                    var66,
                                    var64,
                                    var56,
                                    var57,
                                    var59,
                                    var61
                                );
                            }
                            if (var51 === CameraMovement.field_661) {
                                (
                                    CameraMovement.method_636 as ((
                                        arg0: number,
                                        arg1: Float32Array<ArrayBufferLike>,
                                        arg2: typeof var20,
                                        arg3: Float32Array<ArrayBufferLike>,
                                        arg4: Float32Array<ArrayBufferLike>,
                                        arg5: typeof var68,
                                        arg6: number,
                                        arg7: number,
                                        arg8: number
                                    ) => ReturnType<typeof CameraMovement.method_636>) &
                                        typeof CameraMovement.method_636
                                )(var1, var4_2.field_2054, var20, var4_2.field_2055, var4_2.field_2056, var68, var70, var59, var63);
                            }
                        }
                    }
                }
            }
            if (var2 !== undefined) {
                if ((var2 as typeof var2 & { method_3524: unknown }).method_3524 !== undefined) {
                    (
                        var2 as typeof var2 & { method_3524: (arg0: unknown, arg1: unknown, arg2: boolean, arg3: boolean) => void }
                    ).method_3524(arg1, arg2, var50, var49);
                }
                if (var18 === CameraState.field_1655 || (var2 as typeof var2 & { method_3507: unknown }).method_3507 !== undefined) {
                    (
                        var2 as typeof var2 & {
                            method_1497: (arg0: number, arg1: Float32Array<ArrayBufferLike>, arg2: Float32Array<ArrayBufferLike>) => void;
                        }
                    ).method_1497(var1, var65, var67);
                    if ((var2 as typeof var2 & { method_3509: () => unknown }).method_3509()) {
                        var43 = true;
                    }
                } else {
                    method_7675();
                    const var10_2: {
                        // 783 obf: bootstrap._cbg
                        field_2832: number[];
                        // 783 obf: bootstrap._exw
                        field_3097: number[];
                        // 783 obf: bootstrap._duv
                        field_2056: number[];
                    } = (
                        var2.method_2702 as ((
                            arg0: number
                        ) => { field_2832: Float32Array; field_3097: Float32Array; field_2056: Float32Array } | undefined) &
                            typeof var2.method_2702
                    )(method_7672()) as ReturnType<typeof var2.method_2702> & {
                        // 783 obf: bootstrap._cbg
                        field_2832: number[];
                        // 783 obf: bootstrap._exw
                        field_3097: number[];
                        // 783 obf: bootstrap._duv
                        field_2056: number[];
                    };
                    if (var10_2 !== undefined) {
                        if (var18 === CameraState.field_1654) {
                            LegacyCameraMovement.method_3514(var1, var10_2.field_2832, var10_2.field_3097, var73, var75);
                        } else if (var18 === CameraState.field_1657 || var81) {
                            var2.method_745(var22);
                            (var2 as typeof var2 & { method_3522: (arg0: Float64Array<ArrayBuffer>) => void }).method_3522(var23);
                            const var11 = DeceleratingMovement.method_3513(arg0 - var80, var78, var41, var22, var23);
                            (var2 as typeof var2 & { method_3518: (arg0: Float64Array<ArrayBuffer>) => void }).method_3518(var23);
                            (var2 as typeof var2 & { method_1685: (arg0: Float32Array<ArrayBuffer>) => void }).method_1685(var20);
                            quat4.method_594(var20, var23);
                            (
                                vec3.method_597 as ((arg0: typeof var22, arg1: typeof var23, arg2: number[]) => number[]) &
                                    typeof vec3.method_597
                            )(var22, var23, var10_2.field_2832);
                            if (var11) {
                                var41 = undefined;
                                var42 = undefined;
                                var81 = false;
                                if (var18 === CameraState.field_1657) {
                                    var18 = CameraState.field_1653;
                                }
                            }
                        } else {
                            if (var51 === CameraMovement.field_659) {
                                (
                                    CameraMovement.method_634 as ((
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
                                    ) => ReturnType<typeof CameraMovement.method_634>) &
                                        typeof CameraMovement.method_634
                                )(
                                    var1,
                                    var10_2.field_2832,
                                    var10_2.field_3097,
                                    var10_2.field_2056,
                                    var67,
                                    var65,
                                    var56,
                                    var57,
                                    var59,
                                    var61
                                );
                            }
                            if (var51 === CameraMovement.field_660) {
                                (
                                    CameraMovement.method_635 as ((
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
                                    ) => ReturnType<typeof CameraMovement.method_635>) &
                                        typeof CameraMovement.method_635
                                )(
                                    var1,
                                    var10_2.field_2832,
                                    var20,
                                    var10_2.field_3097,
                                    var10_2.field_2056,
                                    var67,
                                    var65,
                                    var56,
                                    var57,
                                    var59,
                                    var61
                                );
                            }
                            if (var51 === CameraMovement.field_661) {
                                (
                                    CameraMovement.method_636 as ((
                                        arg0: number,
                                        arg1: number[],
                                        arg2: typeof var20,
                                        arg3: unknown,
                                        arg4: unknown,
                                        arg5: typeof var69,
                                        arg6: number,
                                        arg7: number,
                                        arg8: number
                                    ) => ReturnType<typeof CameraMovement.method_636>) &
                                        typeof CameraMovement.method_636
                                )(var1, var10_2.field_2832, var20, var10_2.field_3097, var10_2.field_2056, var69, var71, var59, var63);
                            }
                        }
                    }
                    if (var18 === CameraState.field_1653 || var18 === CameraState.field_1656 || var18 === CameraState.field_1657) {
                        var2_2 = arg3 - CameraHelpers.field_1681;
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
                        (var2 as typeof var2 & { method_3519: (arg0: Float32Array<ArrayBufferLike>) => void }).method_3519(var10);
                    }
                }
            }
            for (let var14 = 0; var14 < var44.length; var14++) {
                if (var44[var14] !== undefined) {
                    var44[var14].method_1497(var1);
                }
            }
        };

        // 783 obf: bootstrap.nh._jo
        this.ready = (): boolean => {
            return method_7673();
        };
        const var96 = this.ready;
        method_7673 = (): boolean => var36 !== undefined && var36.ready() && var2 !== undefined && var2.ready();

        this.method_741 = (arg0: Float64Array): void => {
            if (!var36.ready() || !var2.ready()) {
                throw new Error('1255 ');
            }
            var36.method_1900(var22);
            var2.method_745(var23);
            vec3.normalize(
                (vec3.method_597 as ((arg0_2: typeof var22, arg1: typeof var23, arg2: typeof arg0) => number[]) & typeof vec3.method_597)(
                    var22,
                    var23,
                    arg0
                )
            );
        };
        const var97 = this.method_741;

        // 783 obf: bootstrap.nh._kgt
        this.method_742 = (arg0: unknown): void => {
            if (!var2.ready()) {
                throw new Error('1256 ');
            }
            var2.method_745(arg0);
        };

        // 783 obf: bootstrap.nh._kgu
        this.method_1726 = (arg0: unknown): void => {
            if (!var2.ready()) {
                throw new Error('1257 ');
            }
            var2.method_2701(arg0);
        };

        // 783 obf: bootstrap.nh._kgv
        this.method_3533 = (arg0: unknown): void => {
            if (!var2.ready()) {
                throw new Error('1258 ');
            }
            (var2 as typeof var2 & { method_3520: (arg0: unknown) => void }).method_3520(arg0);
        };

        // 783 obf: bootstrap.nh._kgw
        this.method_1727 = (arg0: unknown): void => {
            if (!var2.ready()) {
                throw new Error('1259 ');
            }
            (var2 as typeof var2 & { method_3518: (arg0: unknown) => void }).method_3518(arg0);
        };

        // 783 obf: bootstrap.nh._kgy
        this.method_1681 = (arg0: Float32Array | Float64Array): void => {
            if (!var36.ready()) {
                throw new Error('1260 ');
            }
            var36.method_1900(arg0);
        };

        // 783 obf: bootstrap.nh._kha
        this.method_1728 = (arg0: unknown): void => {
            if (!var36.ready()) {
                throw new Error('1261 ');
            }
            var36.method_1896(arg0);
        };

        // 783 obf: bootstrap.nh._khc
        this.method_3534 = (arg0: unknown): void => {
            if (!var36.ready()) {
                throw new Error('1262 ');
            }
            (var36 as typeof var36 & { method_3317: (arg0: unknown) => void }).method_3317(arg0);
        };

        // 783 obf: bootstrap.nh._khd
        this.getViewMatrix = (arg0: number[] | Float32Array<ArrayBufferLike>): void => {
            if (!var36.ready() || !var2.ready()) {
                throw new Error('1263 ');
            }
            const var1 = var36.method_1902();
            var97(var22);
            quat4.method_626(var22, var1, var20);
            quat4.method_594(var20, var29, var23);
            const var2_2 = Math.abs(
                (vec3.method_602 as ((arg0: typeof var22, arg1: typeof var23) => number) & typeof vec3.method_602)(var22, var23)
            );
            if (var2_2 === 1) {
                (vec3.set as ((arg0: typeof var30, arg1: typeof var23) => unknown[]) & typeof vec3.set)(var30, var23);
            }
            var2.method_745(var26);
            var36.method_1900(var25);
            mat4.method_621(var26, var25, var23, arg0);
            mat4.scale(arg0, var27);
            for (let var3 = 0; var3 < var44.length; var3++) {
                if (var44[var3] !== undefined) {
                    var44[var3].apply(arg0);
                }
            }
            mat4.inverse(arg0);
        };

        // 783 obf: bootstrap.nh._exj
        this.method_1685 = (arg0: number[] | Float32Array<ArrayBufferLike>, arg1?: unknown) => {
            if ((var2 as typeof var2 & { method_1685: unknown }).method_1685 === undefined) {
                quat4.set(var31, arg0);
                return;
            }
            (var2 as typeof var2 & { method_1685: (arg0: unknown, arg1: unknown) => void }).method_1685(arg0, arg1);
        };

        // 783 obf: bootstrap.nh._exz
        this.method_2412 = (arg0?: CoordFine) => {
            if (!var2.ready()) {
                throw new Error('1264 ');
            }
            if (arg0 === undefined) {
                arg0 = CoordFine();
            }
            return var2.method_2412(arg0);
        };

        // 783 obf: bootstrap.nh._duz
        this.method_1901 = (arg0?: CoordFine) => {
            if (!var36.ready()) {
                throw new Error('1265 ');
            }
            if (arg0 === undefined) {
                arg0 = CoordFine();
            }
            return var36.method_1901(arg0);
        };

        // 783 obf: bootstrap.nh._eyf
        this.method_3525 = (arg0?: number[]): number => {
            if (!var96()) {
                return 0;
            }
            if ((var2 as typeof var2 & { method_3525: unknown }).method_3525 === undefined) {
                if (arg0 !== undefined) {
                    arg0[0] = 0;
                    arg0[1] = 0;
                }
                return 0;
            }
            return (var2 as typeof var2 & { method_3525: (arg0: number[]) => number }).method_3525(arg0!);
        };

        // 783 obf: bootstrap.nh._khe
        this.method_1716 = (arg0: number): void => {
            if (!var33) {
                throw new Error('1266 ');
            }
            if (var18 !== CameraState.field_1658) {
                throw new Error('1267 ');
            }
            var52 = arg0;
        };

        // 783 obf: bootstrap.nh._khg
        this.method_1718 = (arg0: number): void => {
            if (!var33) {
                throw new Error('1268 ');
            }
            if (var18 !== CameraState.field_1658) {
                throw new Error('1269 ');
            }
            var54 = arg0;
        };

        // 783 obf: bootstrap.nh._kfg
        this.method_1731 = (arg0: number): void => {
            if (!var33) {
                throw new Error('1270 ');
            }
            if (var18 !== CameraState.field_1658) {
                throw new Error('1271 ');
            }
            var51 = arg0;
        };

        // 783 obf: bootstrap.nh._khh
        this.method_1715 = (arg0: unknown): void => {
            if (!var33 || !CameraMovement.method_632(var51)) {
                throw new Error('1272 ');
            }
            if (var18 !== CameraState.field_1658) {
                throw new Error('1273 ');
            }
            vec3.set(arg0 as unknown[], var66);
        };

        // 783 obf: bootstrap.nh._khj
        this.method_1717 = (arg0: unknown): void => {
            if (!var33 || !CameraMovement.method_632(var51)) {
                throw new Error('1274 ');
            }
            if (var18 !== CameraState.field_1658) {
                throw new Error('1275 ');
            }
            vec3.set(arg0 as unknown[], var67);
        };

        // 783 obf: bootstrap.nh._khk
        this.method_1719 = (arg0: unknown): void => {
            if (!var33 || !CameraMovement.method_632(var51)) {
                throw new Error('1276 ');
            }
            if (var18 !== CameraState.field_1658) {
                throw new Error('1277 ');
            }
            vec3.set(arg0 as unknown[], var64);
        };

        // 783 obf: bootstrap.nh._khl
        this.method_1720 = (arg0: unknown): void => {
            if (!var33 || !CameraMovement.method_632(var51)) {
                throw new Error('1278 ');
            }
            if (var18 !== CameraState.field_1658) {
                throw new Error('1279 ');
            }
            vec3.set(arg0 as unknown[], var65);
        };

        // 783 obf: bootstrap.nh._khm
        this.method_1732 = (arg0: unknown, arg1: number): void => {
            if (!var33 || CameraMovement.method_632(var51)) {
                throw new Error('1280 ');
            }
            if (var18 !== CameraState.field_1658) {
                throw new Error('1281 ');
            }
            vec3.set(arg0 as unknown[], var68);
            vec3.set(arg0 as unknown[], var69);
            var70 = arg1;
            var71 = arg1;
        };

        // 783 obf: bootstrap.nh._kho
        this.method_1733 = (arg0: unknown, arg1: number): void => {
            if (!var33 || CameraMovement.method_632(var51)) {
                throw new Error('1282 ');
            }
            if (var18 !== CameraState.field_1658) {
                throw new Error('1283 ');
            }
            vec3.set(arg0 as unknown[], var68);
            var70 = arg1;
        };

        // 783 obf: bootstrap.nh._khp
        this.method_1734 = (arg0: unknown, arg1: number): void => {
            if (!var33 || CameraMovement.method_632(var51)) {
                throw new Error('1284 ');
            }
            if (var18 !== CameraState.field_1658) {
                throw new Error('1285 ');
            }
            vec3.set(arg0 as unknown[], var69);
            var71 = arg1;
        };

        // 783 obf: bootstrap.nh._khq
        this.method_1722 = (arg0: unknown): void => {
            if (!var33) {
                throw new Error('1286 ');
            }
            if (var18 !== CameraState.field_1658) {
                throw new Error('1287 ');
            }
            if (var36 === undefined) {
                throw new Error('1288 ');
            }
            (var36.method_1899 as ((arg0_2: typeof arg0) => void) & typeof var36.method_1899)(arg0);
        };

        // 783 obf: bootstrap.nh._khr
        this.method_1725 = (arg0: unknown): void => {
            if (!var33) {
                throw new Error('1289 ');
            }
            if (var18 !== CameraState.field_1658) {
                throw new Error('1290 ');
            }
            if (var2 === undefined) {
                throw new Error('1291 ');
            }
            (var2.setDestination as ((arg0_2: typeof arg0) => void) & typeof var2.setDestination)(arg0);
        };

        // 783 obf: bootstrap.nh._jw
        this.method_1498 = (arg0: Packet, arg1: number, arg2: unknown): void => {
            let var1_2: typeof Shake | typeof class_41;

            if (var18 !== CameraState.field_1658) {
                throw new Error('1292 ');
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
                const var6 = arg0.method_171();
                if (((var6 >> CameraUpdateFlags.field_3716) & 1) === 1) {
                    arg0.method_482(var64);
                }
                if (((var6 >> CameraUpdateFlags.field_3717) & 1) === 1) {
                    arg0.method_482(var65);
                }
                if (((var6 >> CameraUpdateFlags.field_3718) & 1) === 1) {
                    arg0.method_482(var66);
                }
                if (((var6 >> CameraUpdateFlags.field_3719) & 1) === 1) {
                    arg0.method_482(var67);
                }
                if (((var6 >> CameraUpdateFlags.field_3720) & 1) === 1) {
                    arg0.method_481();
                    arg0.method_481();
                }
                if (((var6 >> CameraUpdateFlags.field_3721) & 1) === 1) {
                    var92 = arg0.method_481() * 2;
                    var91 = arg0.method_481() * 2;
                }
                if (((var6 >> CameraUpdateFlags.field_3722) & 1) === 1) {
                    var34 = arg0.g1();
                }
                if (((var6 >> CameraUpdateFlags.field_3723) & 1) === 1) {
                    arg0.g3();
                    arg0.g1();
                }
                if (((var6 >> CameraUpdateFlags.field_3724) & 1) === 1) {
                    const var7 = arg0.g1();
                    var49 = (var7 & 1) === 1;
                    var50 = (var7 & 2) === 2;
                }
                if (((var6 >> CameraUpdateFlags.field_3725) & 1) === 1) {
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
                                    if (var44[var14_2].method_1496() === var11_2) {
                                        var44[var14_2].method_1498(arg0);
                                        var13_2 = false;
                                        break;
                                    }
                                }
                            }
                            if (var13_2) {
                                if (var12_2 === class_25.field_1505) {
                                    var1_2 = Shake;
                                }
                                if (var12_2 === class_25.field_1506) {
                                    var1_2 = class_41;
                                }
                                const var15 = (var1_2! as ((arg0: { field_1515: number; field_1518: Packet }) => unknown) & typeof var1_2)({
                                    field_1515: var11_2,
                                    field_1518: arg0
                                });
                                (var45 as ((arg0: typeof var15) => void) & typeof var45)(var15);
                            }
                        }
                    }
                }
                if (((var6 >> CameraUpdateFlags.field_3726) & 1) === 1) {
                    var56 = arg0.method_171();
                    var57 = arg0.method_481();
                }
                if (((var6 >> CameraUpdateFlags.field_3727) & 1) === 1) {
                    var51 = arg0.g1();
                }
                if (((var6 >> CameraUpdateFlags.field_3728) & 1) === 1) {
                    arg0.method_482(var68);
                    arg0.method_482(var69);
                    var70 = arg0.method_481();
                    var71 = arg0.method_481();
                }
                if (((var6 >> CameraUpdateFlags.field_3729) & 1) === 1) {
                    var52 = arg0.method_481();
                }
                if (((var6 >> CameraUpdateFlags.field_3730) & 1) === 1) {
                    var54 = arg0.method_481();
                }
            }
            if (var36 !== undefined && ((var3 >> 5) & 1) === 1) {
                (var36.method_1498 as ((arg0_2: typeof arg0, arg1: typeof arg2) => void) & typeof var36.method_1498)(arg0, arg2);
            }
            if (var2 !== undefined && ((var3 >> 6) & 1) === 1) {
                (var2.method_1498 as ((arg0_2: typeof arg0, arg1: typeof arg2) => void) & typeof var2.method_1498)(arg0, arg2);
            }
            if (arg0.getPos() - var2_2 !== arg1) {
                throw new Error('1293 ');
            }
        };
        let var98 = 400;

        // 783 obf: bootstrap.nh._khs
        this.method_3535 = (): number => {
            return var98;
        };

        // 783 obf: bootstrap.nh._khu
        this.method_3536 = (arg0: number): void => {
            var98 = arg0;
            var7 = [0, var98, var5];
            var6 = [0, var98, 0];
        };
        var5 = -4500;

        // 783 obf: bootstrap.nh._khw
        this.method_3537 = (): number => {
            return var5;
        };

        // 783 obf: bootstrap.nh._khx
        this.method_3538 = (arg0: number): void => {
            var5 = arg0;
            var7 = [0, var98, var5];
        };
        var6 = [0, var98, 0];
        var7 = [0, var98, var5];
        const var99 = quat4.create();
        quat4.method_626(var28, Math.PI / 4, var99);
        var8 = 256;
        var9 = 320;

        // 783 obf: bootstrap.nh._khy
        this.method_1695 = (arg0: number, arg1: number): void => {
            var8 = arg0;
            var9 = arg1;
        };

        // 783 obf: bootstrap.nh._kia
        this.method_1699 = (): number => {
            return var8;
        };

        // 783 obf: bootstrap.nh._kib
        this.method_1700 = (): number => {
            return var9;
        };
        var10 = vec3.create();
        this.field_1421 = 3;
        const var100 = 600;
        const var101 = 12;
        const var102 = 24;
        var11 = 0;
        var12 = 0;
        var13 = false;
        var14 = false;

        // 783 obf: bootstrap.nh._kie
        this.method_1690 = (): void => {
            method_7674(true, true);
        };

        // 783 obf: bootstrap.nh._kif
        this.method_1691 = (): void => {
            method_7674(true, false);
        };

        // 783 obf: bootstrap.nh._kih
        this.method_1693 = (): void => {
            method_7674(false, true);
        };

        // 783 obf: bootstrap.nh._kij
        this.method_1692 = (): void => {
            method_7674(false, false);
        };
        let var103 = true;

        // 783 obf: bootstrap.nh._kil
        this.method_3539 = (): boolean => {
            return var103;
        };

        // 783 obf: bootstrap.nh._kin
        this.method_2855 = (arg0: boolean): void => {
            var103 = arg0;
        };
        method_7674 = (arg0: boolean, arg1: boolean) => {
            if (!var33 || (var18 !== CameraState.field_1653 && var18 !== CameraState.field_1656)) {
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

        // 783 obf: bootstrap.nh.rotate
        this.rotate = (arg0: number[] | Float32Array<ArrayBufferLike>) => {
            if (!var33 || (var18 !== CameraState.field_1653 && var18 !== CameraState.field_1656) || !method_7673()) {
                return;
            }
            (var2 as typeof var2 & { method_1685: (arg0: Float32Array<ArrayBuffer>) => void }).method_1685(var20);
            quat4.method_598(arg0, var20, var20);
            (var2 as typeof var2 & { method_1684: (arg0: Float32Array<ArrayBuffer>) => void }).method_1684(var20);
        };

        // 783 obf: bootstrap.nh._exk
        this.method_1684 = (arg0: unknown, arg1: unknown, arg2?: unknown) => {
            if (!var33 || (var18 !== CameraState.field_1653 && var18 !== CameraState.field_1656) || !method_7673()) {
                return;
            }
            (var2 as typeof var2 & { method_1684: (arg0: unknown, arg1: unknown, arg2: unknown) => void }).method_1684(arg0, arg1, arg2);
            var103 = true;
        };

        // 783 obf: bootstrap.nh._kio
        this.method_3540 = (
            arg0: {
                // 783 obf: bootstrap.node
                node: { field_1452: unknown };
            },
            arg1?: boolean
        ): void => {
            if (var18 === CameraState.field_1658) {
                throw new Error('1294 ');
            }
            if (arg1 !== undefined && arg1 && var40 !== undefined) {
                var36 = var40;
            } else if (var35 !== LookatMode.field_384 || var36 === undefined || (var36 as typeof var36 & { method_3318: () => unknown }).method_3318() !== arg0) {
                if (var36 === undefined || var35 !== LookatMode.field_384) {
                    var37(LookatMode.field_384);
                    (vec3.set as ((arg0: typeof var6, arg1: typeof var22) => unknown[]) & typeof vec3.set)(var6, var22);
                } else {
                    (var36 as typeof var36 & { method_3317: (arg0: Float64Array<ArrayBuffer>) => void }).method_3317(var22);
                }
                (
                    var36 as typeof var36 & {
                        method_1730: (arg0: {
                            entity: {
                                // 783 obf: bootstrap.node
                                node: { field_1452: unknown };
                            };
                            field_3628: Float64Array<ArrayBuffer>;
                            field_3629: boolean;
                        }) => void;
                    }
                ).method_1730({
                    entity: arg0,
                    field_3628: var22,
                    field_3629: false
                });
            }

            if (arg1 !== undefined && arg1 && var39 !== undefined) {
                var2 = var39;
            } else if (var1 !== PositionMode.field_384 || var2 === undefined || (var2 as typeof var2 & { method_3521: () => unknown }).method_3521() !== arg0) {
                if (var2 === undefined || var1 !== PositionMode.field_384) {
                    var38(PositionMode.field_384);
                    (vec3.set as ((arg0: typeof var7, arg1: typeof var22) => unknown[]) & typeof vec3.set)(var7, var22);
                    quat4.set(var99, var20);
                } else {
                    (var2 as typeof var2 & { method_3518: (arg0: Float64Array<ArrayBuffer>) => void }).method_3518(var22);
                    (var2 as typeof var2 & { method_1685: (arg0: Float32Array<ArrayBuffer>) => void }).method_1685(var20);
                }
                (
                    var2 as typeof var2 & {
                        method_1729: (arg0: {
                            entity: {
                                // 783 obf: bootstrap.node
                                node: { field_1452: unknown };
                            };
                            field_3628: Float64Array<ArrayBuffer>;
                            field_3714: Float32Array<ArrayBuffer>;
                            field_3629: boolean;
                            field_3715: number;
                        }) => void;
                    }
                ).method_1729({
                    entity: arg0,
                    field_3628: var22,
                    field_3714: var20,
                    field_3629: false,
                    field_3715: 200
                });
            }

            vec3.set(arg0.node.field_1452 as unknown[], var36.method_1898()!.field_2054);
            vec3.set(
                arg0.node.field_1452 as unknown[],
                (var2.method_2702() as ReturnType<typeof var2.method_2702> & { field_2832: unknown[] }).field_2832
            );
            var39 = undefined;
            var40 = undefined;
            var18 = CameraState.field_1653;
        };
        const var104 = this.method_3540;

        // 783 obf: bootstrap.nh._kir
        this.method_1686 = (
            arg0: {
                // 783 obf: bootstrap.node
                node: { field_1452: unknown };
            },
            arg1: number
        ): void => {
            if (var18 === CameraState.field_1658) {
                throw new Error('1295 ');
            }
            if (!method_7673()) {
                throw new Error('1296 ');
            }
            if (var41 === undefined) {
                var41 = new Float64Array(3);
            }
            if (var42 === undefined) {
                var42 = new Float64Array(3);
            }
            var2.method_745(var41);
            var36.method_1900(var42);
            var104(arg0, false);
            vec3.set(var42, var36.method_1898()!.field_2054);
            (vec3.set as ((arg0: typeof var41, arg1: unknown[]) => unknown[]) & typeof vec3.set)(
                var41,
                (var2.method_2702() as ReturnType<typeof var2.method_2702> & { field_2832: unknown[] }).field_2832
            );
            var79 = arg1;
            var80 = arg1;
            var77 = var76;
            var78 = var76;
            var47();
            var18 = CameraState.field_1656;
            var81 = true;
        };

        // 783 obf: bootstrap.nh._kit
        this.method_2852 = (arg0: unknown) => {
            if (var18 !== CameraState.field_1658 || var35 !== LookatMode.field_384 || var1 !== PositionMode.field_384) {
                return;
            }
            if ((var36 as typeof var36 & { method_3319: unknown }).method_3319 !== undefined) {
                (var36 as typeof var36 & { method_3319: (arg0: unknown) => void }).method_3319(arg0);
            }
            if ((var2 as typeof var2 & { method_3319: unknown }).method_3319 !== undefined) {
                (var2 as typeof var2 & { method_3319: (arg0: unknown) => void }).method_3319(arg0);
            }
        };
        method_7675 = () => {
            if ((var18 !== CameraState.field_1653 && var18 !== CameraState.field_1656) || !method_7673()) {
                return;
            }
            if (var12 !== 0) {
                quat4.method_626(var29, var12 / var100, var20);
                (var2 as typeof var2 & { method_3523: (arg0: number[] | Float32Array<ArrayBufferLike>) => void }).method_3523(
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
                (var2 as typeof var2 & { method_1685: (arg0: Float32Array<ArrayBuffer>) => void }).method_1685(var20);
                quat4.method_594(var20, var28, var22);
                quat4.method_626(var22, var11 / var100, var20);
                (var2 as typeof var2 & { method_3523: (arg0: number[] | Float32Array<ArrayBufferLike>) => void }).method_3523(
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
            // 783 obf: bootstrap.nh._exp
            entity: unknown;
            // 783 obf: bootstrap.nh._kip
            field_3628: Float64Array;
            // 783 obf: bootstrap.nh._kiq
            field_3714: Float32Array;
            // 783 obf: bootstrap.nh._exq
            field_3629: unknown;
            // 783 obf: bootstrap.nh._exs
            field_3715: unknown;
        };
        this.method_1729 = (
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
            quat4.method_626(var29, AngleConversion.method_1326(arg5), var20);
            quat4.method_594(var20, var28, var23);
            (vec3.method_599 as ((arg0: typeof var23) => number[]) & typeof vec3.method_599)(var23);
            quat4.method_626(var23, AngleConversion.method_1326(arg4), var21);
            quat4.method_598(var21, var20, var20);
            if (var1 !== PositionMode.field_384) {
                var1 = PositionMode.field_384;
                (var2 as typeof var2 | PositionEntity) = PositionEntity();
            }
            var105.entity = arg0;
            var105.field_3628 = var22;
            var105.field_3714 = var20;
            var105.field_3629 = arg6;
            var105.field_3715 = arg7;
            (
                var2 as typeof var2 & {
                    method_1729: (arg0: {
                        // 783 obf: bootstrap.nh._exp
                        entity: unknown;
                        // 783 obf: bootstrap.nh._kip
                        field_3628: Float64Array;
                        // 783 obf: bootstrap.nh._kiq
                        field_3714: Float32Array;
                        // 783 obf: bootstrap.nh._exq
                        field_3629: unknown;
                        // 783 obf: bootstrap.nh._exs
                        field_3715: unknown;
                    }) => void;
                }
            ).method_1729(var105);
        };
        const var106 = {} as {
            // 783 obf: bootstrap._exp
            entity: unknown;
            // 783 obf: bootstrap._kip
            field_3628: Float64Array;
            // 783 obf: bootstrap._exq
            field_3629: unknown;
        };

        // 783 obf: bootstrap.nh._hux
        this.method_1730 = (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: unknown): void => {
            var22[0] = arg1;
            var22[1] = arg2;
            var22[2] = arg3;
            if (var35 !== LookatMode.field_384) {
                var35 = LookatMode.field_384;
                (var36 as typeof var36 | LookatEntity) = LookatEntity();
            }
            var106.entity = arg0;
            var106.field_3628 = var22;
            var106.field_3629 = arg4;
            (
                var36 as typeof var36 & {
                    method_1730: (arg0: {
                        // 783 obf: bootstrap._exp
                        entity: unknown;
                        // 783 obf: bootstrap._kip
                        field_3628: Float64Array;
                        // 783 obf: bootstrap._exq
                        field_3629: unknown;
                    }) => void;
                }
            ).method_1730(var106);
        };

        // 783 obf: bootstrap.nh.moveTo
        this.moveTo = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean, arg6: unknown): void => {
            if (var18 === CameraState.field_1658) {
                throw new Error('1297 ');
            }
            if (!method_7673()) {
                throw new Error('1298 ');
            }
            if (var18 === CameraState.field_1653) {
                if (var39 !== undefined) {
                }
                var39 = var2;
            }
            if (var1 !== PositionMode.field_383) {
                var38(PositionMode.field_383, arg5);
            }
            var23[0] = arg0;
            var23[1] = arg2;
            var23[2] = arg1;
            var2.setDestination(
                CoordFine({
                    field_1452: var23,
                    level: 0
                })
            );
            if (arg5 && arg4 >= CameraHelpers.field_1686) {
                (vec3.set as ((arg0: typeof var23, arg1: unknown[]) => unknown[]) & typeof vec3.set)(
                    var23,
                    (var2.method_2702() as ReturnType<typeof var2.method_2702> & { field_2832: unknown[] }).field_2832
                );
            } else {
                vec3.set(
                    arg6 as unknown[],
                    (var2.method_2702() as ReturnType<typeof var2.method_2702> & { field_2832: unknown[] }).field_2832
                );
            }
            var73 = arg3;
            var75 = arg4;
            var18 = CameraState.field_1654;
        };

        // 783 obf: bootstrap.nh._kiv
        this.method_621 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: boolean, arg6: unknown): void => {
            if (var18 === CameraState.field_1658) {
                throw new Error('1299 ');
            }
            if (!method_7673()) {
                throw new Error('1300 ');
            }
            if (var18 === CameraState.field_1653) {
                if (var40 !== undefined) {
                }
                var40 = var36;
            }
            if (var35 !== LookatMode.field_383) {
                var37(LookatMode.field_383, arg5);
            }
            var23[0] = arg0;
            var23[1] = arg2;
            var23[2] = arg1;
            var36.method_1899(
                CoordFine({
                    field_1452: var23,
                    level: 0
                })
            );
            if (arg4 >= CameraHelpers.field_1686) {
                vec3.set(var23, var36.method_1898()!.field_2054);
            } else {
                vec3.set(arg6 as unknown[], var36.method_1898()!.field_2054);
            }
            var72 = arg3;
            var74 = arg4;
            var18 = CameraState.field_1654;
        };

        // 783 obf: bootstrap.nh._kix
        this.method_1687 = (
            arg0: {
                // 783 obf: bootstrap.node
                node: { field_1452: unknown };
            },
            arg1: number,
            arg2?: number
        ): void => {
            if (var18 === CameraState.field_1658) {
                throw new Error('1301 ');
            }
            if (!method_7673()) {
                throw new Error('1302 ');
            }
            if (var41 === undefined) {
                var41 = new Float64Array(3);
            }
            if (var42 === undefined) {
                var42 = new Float64Array(3);
            }
            var2.method_745(var41);
            var36.method_1900(var42);
            var104(arg0, true);
            const var1 = var2.method_2702();
            const var2_2 = var36.method_1898();
            (vec3.set as ((arg0: typeof var41, arg1: unknown[]) => unknown[]) & typeof vec3.set)(
                var41,
                (var1 as typeof var1 & { field_2832: unknown[] }).field_2832
            );
            vec3.set(var42, var2_2!.field_2054);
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
            var18 = CameraState.field_1657;
        };

        // 783 obf: bootstrap.nh._kiy
        this.method_3541 = (arg0: unknown, arg1: unknown, arg2: number, arg3?: number): void => {
            if (var18 !== CameraState.field_1658) {
                throw new Error('1303 ');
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

        // 783 obf: bootstrap.nh._kja
        this.method_1688 = (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown): void => {
            if (!method_7673()) {
                throw new Error('1304 ');
            }
            var19(CameraState.field_1655);
            var38(PositionMode.field_387, true);
            var37(LookatMode.field_387, true);
            (var2 as typeof var2 & { method_3506: (arg0: unknown, arg1: number) => void }).method_3506(arg0, 0);
            (var2 as typeof var2 & { method_3507: (arg0: unknown, arg1: unknown) => void }).method_3507(arg1, arg2);
            (var36 as typeof var36 & { method_3506: (arg0: unknown, arg1: number) => void }).method_3506(arg3, 0);
            (var36 as typeof var36 & { method_3507: (arg0: unknown, arg1: unknown) => void }).method_3507(arg4, arg5);
        };
        if (arg0 !== undefined && arg0.field_3731 !== undefined) {
            var18 = CameraState.field_1653;
        }
    }
}
