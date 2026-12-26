import type { CoordFine } from '../../../shared/movement/CoordFine';
import type { Client } from '../../../../../Client';
import type { Packet } from '../../../../bytepacking/Packet';
import type { NPCList } from '../../../../client/scene/NPCList';
import type { LinkMap } from '../../scene/LinkMap';
import { MapConstants } from '../../../../constants/MapConstants';
import { quat4 } from '../../../../glMatrix/quat4';
import { vec3 } from '../../../../glMatrix/vec3';
import { AngleUtils_ } from '../../../../math/AngleUtils';
import { AngleConversion } from '../../../../math/conversion/AngleConversion';
import { CameraEntityType } from '../CameraEntityType';
import { CameraHelpers } from '../CameraHelpers';

// 822 obf: bootstrap.bhd
export interface PositionEntity {
    // 822 obf: bootstrap.bhd._fcx
    method_2513: () => boolean;

    // 822 obf: bootstrap.bhd._fcy
    method_2514: () => void;

    // 822 obf: bootstrap.bhd._fda
    method_2515: () => void;

    // 822 obf: bootstrap.bhd._fdc
    method_2516: (arg0: unknown) => void;

    // 822 obf: bootstrap.bhd._fdd
    method_2517: (arg0: unknown) => void;

    // 822 obf: bootstrap.bhd._fdf
    method_2171: (arg0: number[] | Float32Array<ArrayBufferLike>, arg1?: (number | undefined)[]) => void;

    // 822 obf: bootstrap.bhd._fdg
    method_2518: (arg0: number[] | Float32Array<ArrayBufferLike>, arg1: number, arg2: number) => void;

    // 822 obf: bootstrap.bhd._bdo
    method_2519: (arg0: unknown) => void;

    // 822 obf: bootstrap.bhd._fdi
    method_2520: (arg0: unknown) => void;

    // 822 obf: bootstrap.bhd._fdk
    method_2521: (arg0: {
        // 822 obf: bootstrap._fdl
        entity: unknown;
        // 822 obf: bootstrap._kqo
        field_3023: unknown;
        // 822 obf: bootstrap._kqp
        field_3024: Float32Array | number[];
        // 822 obf: bootstrap._fdn
        field_3025: boolean;
        // 822 obf: bootstrap._fdp
        field_3026: number;
    }) => void;

    // 822 obf: bootstrap.bhd._fds
    method_2522: () => {
        method_1658: () => number;
        method_1355: () => { method_350: unknown };
        method_347: (arg0: Float32Array) => void;
        method_1630: () => number;
    };

    // 822 obf: bootstrap.bhd._fdt
    method_2523: (arg0?: number) => { field_1567: Float32Array; field_3027: Float32Array; field_3028: Float32Array } | undefined;

    // 822 obf: bootstrap.bhd._bdn
    method_347: (arg0: unknown) => void;

    // 822 obf: bootstrap.bhd._fdw
    method_2524: (arg0: Float32Array) => void;

    // 822 obf: bootstrap.bhd._fdx
    method_1783: (arg0: CoordFine) => void;

    // 822 obf: bootstrap.bhd._fdz
    method_2525: (arg0: unknown) => void;

    // 822 obf: bootstrap.bhd._fea
    method_2526: (
        arg0: {
            // 822 obf: bootstrap._hen
            method_1675: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number;
        },
        arg1: LinkMap,
        arg2: unknown,
        arg3: unknown
    ) => undefined;

    // 822 obf: bootstrap.bhd._fec
    method_2527: (arg0?: (number | undefined)[]) => number;

    // 822 obf: bootstrap.bhd._fed
    method_2528: () => number;

    // 822 obf: bootstrap.bhd._kb
    ready: () => boolean;

    // 822 obf: bootstrap.bhd._kj
    method_1936: (arg0: Packet, arg1: { field_1592: { method_1608: (arg0: unknown) => unknown }; field_1591: typeof NPCList }) => void;

    // 822 obf: bootstrap.bhd._fef
    method_2529: (arg0: typeof Client) => void;
}

// 822 obf: bootstrap.bhd.a
// 822 obf: bootstrap.bhd
export const PositionEntity = () => {
    let method_7878: (
        arg0: {
            // 822 obf: bootstrap._hen
            method_1675: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number;
        },
        arg1: LinkMap,
        arg2: unknown,
        arg3: boolean
    ) => number | undefined;
    let var2: () => boolean;

    const var3 = quat4.create();
    const var4 = vec3.create();
    const var5 = vec3.create();
    const var6 = [1, 0, 0];
    const var7 = [0, 1, 0];
    const var8 = [0, 0, 1];
    let var9 = true;

    let var10: {
        // 822 obf: bootstrap._fxz
        method_1658: () => number;

        // 822 obf: bootstrap._fvx
        method_1355: () => { method_350: (arg0: Float32Array) => unknown };

        // 822 obf: bootstrap._bdn
        method_347: (arg0: Float32Array) => void;

        // 822 obf: bootstrap._fwe
        method_1630: () => number;
    };
    let var11 = false;
    const var12 = vec3.create();

    const var13 = quat4.create();
    var13[3] = 1;
    const var14 = new Float32Array(2);
    (var14[0] as number | undefined) = undefined;
    (var14[1] as number | undefined) = undefined;

    let var15 = false;
    let var16 = 200;
    const var17 = vec3.create();

    const var18 = vec3.create();
    let var19 = -1;
    const var20 = vec3.create();
    const var21 = quat4.create();
    var21[3] = 1;

    const var22 = {
        // 822 obf: bootstrap.bhd._fcx
        method_2513(): boolean {
            return var9;
        },

        // 822 obf: bootstrap.bhd._fcy
        method_2514(): void {
            var9 = true;
        },

        // 822 obf: bootstrap.bhd._fda
        method_2515(): void {
            var9 = false;
        },

        // 822 obf: bootstrap.bhd._fdc
        method_2516(arg0: unknown): void {
            (vec3.set as ((arg0_2: typeof var12, arg1: typeof arg0) => unknown[]) & typeof vec3.set)(var12, arg0);
        },

        // 822 obf: bootstrap.bhd._fdd
        method_2517(arg0: unknown): void {
            vec3.set(arg0 as unknown[], var12);
        },

        // 822 obf: bootstrap.bhd._fdf
        method_2171(arg0: number[] | Float32Array<ArrayBufferLike>, arg1?: (number | undefined)[]): void {
            quat4.set(var13, arg0);
            if (arg1 !== undefined) {
                const var1 = CameraHelpers.method_1938(arg0);
                arg1[0] = var1.field_1855;
                arg1[1] = var1.field_1856;
                if (!isNaN(var14[0]) && !isNaN(var14[1])) {
                    if (Math.abs(arg1[0] - var14[0]) < 3 && Math.abs(arg1[1] - var14[1]) < 3) {
                        arg1[0] = var14[0];
                        arg1[1] = var14[1];
                    } else {
                        (var14[0] as number | undefined) = undefined;
                        (var14[1] as number | undefined) = undefined;
                    }
                }
            }
        },

        // 822 obf: bootstrap.bhd._fdg
        method_2518(arg0: number[] | Float32Array<ArrayBufferLike>, arg1: number, arg2: number): void {
            quat4.set(arg0, var13);
            if (isNaN(arg1) || isNaN(arg2)) {
                (var14[0] as number | undefined) = undefined;
                (var14[1] as number | undefined) = undefined;
            } else {
                var14[0] = arg1;
                var14[1] = arg2;
            }
        },

        // 822 obf: bootstrap.bhd._bdo
        method_2519(arg0: unknown): void {
            (vec3.set as ((arg0_2: typeof var17, arg1: typeof arg0) => unknown[]) & typeof vec3.set)(var17, arg0);
        },

        // 822 obf: bootstrap.bhd._fdi
        method_2520(arg0: unknown): void {
            vec3.set(arg0 as unknown[], var17);
        },

        // 822 obf: bootstrap.bhd._fdk
        method_2521(arg0): void {
            if (arg0.entity === undefined || arg0.field_3023 === undefined || arg0.field_3024 === undefined || arg0.field_3025 === undefined || arg0.field_3026 === undefined) {
                throw new Error('900 ');
            }
            var11 = true;
            var10 = arg0.entity as {
                // 822 obf: bootstrap._fxz
                method_1658: () => number;

                // 822 obf: bootstrap._fvx
                method_1355: () => { method_350: (arg0: Float32Array) => unknown };

                // 822 obf: bootstrap._bdn
                method_347: (arg0: Float32Array) => void;

                // 822 obf: bootstrap._fwe
                method_1630: () => number;
            };
            vec3.set(arg0.field_3023 as unknown[], var12);
            quat4.set(arg0.field_3024, var13);
            var15 = arg0.field_3025;
            var16 = arg0.field_3026;
            var19 = var10.method_1658();
        },

        // 822 obf: bootstrap.bhd._fds
        method_2522() {
            return var10;
        },

        // 822 obf: bootstrap.bhd._fdt
        method_2523(arg0?: number) {
            if (!var2()) {
                return undefined;
            }
            if (var15) {
                quat4.method_243(var10.method_1355().method_350(var3) as number[] | Float32Array<ArrayBufferLike>, var8, var4);
                const var1 = Math.atan2(var4[0], var4[2]);
                quat4.method_546(var7, var1, var3);
                quat4.method_227(var13, var3, var3);
            } else {
                quat4.set(var13, var3);
            }
            if (arg0 !== undefined) {
                if (arg0 === 1) {
                    quat4.set(var3, var21);
                } else if (arg0 > 0) {
                    quat4.method_551(var21, var3, arg0);
                }
            } else {
                quat4.set(var3, var21);
            }
            var10.method_347(var18);
            return {
                field_1567: var17,
                field_3027: var18,
                field_3028: var20
            };
        },

        // 822 obf: bootstrap.bhd._bdn
        method_347(arg0: Float32Array | Float64Array | number[]): void {
            quat4.method_243(var21, var12, arg0);
            (vec3.add as ((arg0: unknown[], arg1: typeof var17) => unknown[]) & typeof vec3.add)(arg0 as unknown[], var17);
        },

        // 822 obf: bootstrap.bhd._fdw
        method_2524(arg0: Float32Array): void {
            quat4.method_243(var13, var12, arg0);
            (vec3.add as ((arg0_2: typeof arg0, arg1: typeof var18) => unknown[]) & typeof vec3.add)(arg0, var18);
        }
    } as PositionEntity;
    const var23 = var22.method_2524;
    var22.method_1783 = (arg0): void => {
        arg0.level = var19;
        var22.method_347(arg0.field_1460);
    };
    let var24: {
        // 822 obf: bootstrap._cxz
        field_1855: number;
    } | null = null;

    // 822 obf: bootstrap.bhd._fdz
    Object.defineProperty(var22, 'method_2525', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (arg0: number[] | Float32Array<ArrayBufferLike>): void => {
            quat4.method_227(arg0, var13, var3);
            var24 = CameraHelpers.method_1938(var3);
            if (!var9 || (var24.field_1855 >= CameraHelpers.field_1843 && var24.field_1855 <= CameraHelpers.field_1844)) {
                quat4.set(var3, var13);
                quat4.normalize(var13);
            }
        }
    });

    // 822 obf: bootstrap.bhd._fea
    Object.defineProperty(var22, 'method_2526', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (
            arg0: {
                // 822 obf: bootstrap._hen
                method_1675: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number;
            },
            arg1: LinkMap,
            arg2: unknown,
            arg3: unknown
        ) => {
            if (!var2()) {
                return;
            }
            if (arg0 === undefined) {
                return;
            }
            if (!arg2) {
                return;
            }
            var19 = var10.method_1658();
            const var1_2 = var19 === var10.method_1630() && var19 < MapConstants.field_387 - 1;
            let var2_2 = method_7878(arg0, arg1, arg3, var1_2);
            if (var2_2 === undefined) {
                return;
            }
            if (var2_2 > 0) {
                let var3_2 = Math.PI / 2;
                quat4.method_243(var13, var8, var4);
                var5[0] = var4[0];
                var5[1] = 0;
                var5[2] = var4[2];
                (vec3.normalize as ((arg0: typeof var5) => number[]) & typeof vec3.normalize)(var5);
                let var4_2 = (vec3.method_231 as ((arg0: typeof var4, arg1: typeof var5) => number) & typeof vec3.method_231)(var4, var5);
                for (let var5_2 = 0; var5_2 < 10; var5_2++) {
                    const var6_2 = (var3_2 + var4_2) / 2 - var4_2;
                    let var7 = var6_2;
                    if (var2_2 < 0) {
                        var7 *= -1;
                    }
                    if ((vec3.method_231 as ((arg0: typeof var12, arg1: typeof var8) => number) & typeof vec3.method_231)(var12, var8) > 0) {
                        var7 *= -1;
                    }
                    quat4.method_243(var13, var6, var4);
                    quat4.method_546(var4, var7, var3);
                    quat4.method_227(var3, var13, var13);
                    var2_2 = method_7878(arg0, arg1, arg3, var1_2);
                    if (var2_2 === undefined) {
                        return;
                    }
                    if (var2_2 > 0) {
                        var4_2 += var6_2;
                    } else {
                        var3_2 -= var6_2;
                    }
                }
            }
        }
    });
    method_7878 = (arg0, arg1: LinkMap, arg2: unknown, arg3: boolean) => {
        var10.method_347(var18);
        var23(var4);
        let var1 = var19;
        if (arg3 && arg1.method_1673(var4[0] >> MapConstants.field_1135, var4[2] >> MapConstants.field_1135)) {
            var1 = var19 + 1;
        }
        let var2 = arg0.method_1675(var1, var4[0], var4[2], true, arg2);
        if (var2 === -1) {
            return undefined;
        }
        var2 += 2 * MapConstants.field_1133;
        return var2 - var4[1];
    };

    // 822 obf: bootstrap.bhd._fec
    var22.method_2527 = (arg0?: (number | undefined)[]): number => {
        if (arg0 !== undefined) {
            arg0[0] = var14[0];
            arg0[1] = var14[1];
        }
        quat4.method_243(var21, var12, var4);
        return -AngleUtils_.method_1592(var4[0], var4[2]);
    };

    // 822 obf: bootstrap.bhd._fed
    var22.method_2528 = () => {
        var24 = CameraHelpers.method_1938(var21);
        return AngleConversion.method_1604(var24.field_1855);
    };

    // 822 obf: bootstrap.bhd._kb
    var22.ready = (): boolean => {
        return var11 && var10 !== undefined;
    };
    var2 = var22.ready;

    // 822 obf: bootstrap.bhd._kj
    Object.defineProperty(var22, 'method_1936', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (arg0: Packet, arg1: typeof Client): void => {
            const var1 = arg0.g1();
            const var2 = arg0.method_116();
            if (var1 === CameraEntityType.field_1548) {
                var10 = arg1.field_1592.method_1608(var2) as {
                    // 822 obf: bootstrap._fxz
                    method_1658: () => number;

                    // 822 obf: bootstrap._fvx
                    method_1355: () => { method_350: (arg0: Float32Array) => unknown };

                    // 822 obf: bootstrap._bdn
                    method_347: (arg0: Float32Array) => void;

                    // 822 obf: bootstrap._fwe
                    method_1630: () => number;
                };
            } else {
                var10 = arg1.field_1591.method_1617(var2) as {
                    // 822 obf: bootstrap._fxz
                    method_1658: () => number;

                    // 822 obf: bootstrap._fvx
                    method_1355: () => { method_350: (arg0: Float32Array) => unknown };

                    // 822 obf: bootstrap._bdn
                    method_347: (arg0: Float32Array) => void;

                    // 822 obf: bootstrap._fwe
                    method_1630: () => number;
                };
            }
            arg0.method_840(var12);
            arg0.method_840(var13);
            var15 = arg0.g1() === 1;
            var16 = arg0.method_116();
            var11 = true;
        }
    });

    // 822 obf: bootstrap.bhd._fef
    Object.defineProperty(var22, 'method_2529', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (arg0: {
            // 822 obf: bootstrap._cnc
            field_1592: { method_1608: (arg0: unknown) => unknown };

            // 822 obf: bootstrap._cke
            method_1809: () => { method_1737: () => unknown };
        }): void => {
            var10 = arg0.field_1592.method_1608(arg0.method_1809().method_1737()) as {
                // 822 obf: bootstrap._fxz
                method_1658: () => number;

                // 822 obf: bootstrap._fvx
                method_1355: () => { method_350: (arg0: Float32Array) => unknown };

                // 822 obf: bootstrap._bdn
                method_347: (arg0: Float32Array) => void;

                // 822 obf: bootstrap._fwe
                method_1630: () => number;
            };
        }
    });
    return var22;
};
