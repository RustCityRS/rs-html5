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

// 783 obf: bootstrap.pk
export interface PositionEntity {
    // 783 obf: bootstrap.pk._exc
    method_1683: () => boolean;

    // 783 obf: bootstrap.pk._exd
    method_3516: () => void;

    // 783 obf: bootstrap.pk._exf
    method_3517: () => void;

    // 783 obf: bootstrap.pk._exh
    method_3518: (arg0: unknown) => void;

    // 783 obf: bootstrap.pk._exi
    method_3519: (arg0: unknown) => void;

    // 783 obf: bootstrap.pk._exj
    method_1685: (arg0: number[] | Float32Array<ArrayBufferLike>, arg1?: (number | undefined)[]) => void;

    // 783 obf: bootstrap.pk._exk
    method_1684: (arg0: number[] | Float32Array<ArrayBufferLike>, arg1: number, arg2: number) => void;

    // 783 obf: bootstrap.pk._bdb
    method_2701: (arg0: unknown) => void;

    // 783 obf: bootstrap.pk._exm
    method_3520: (arg0: unknown) => void;

    // 783 obf: bootstrap.pk._exo
    method_1729: (arg0: {
        // 783 obf: bootstrap._exp
        entity: unknown;
        // 783 obf: bootstrap._kip
        field_3628: unknown;
        // 783 obf: bootstrap._kiq
        field_3714: Float32Array | number[];
        // 783 obf: bootstrap._exq
        field_3629: boolean;
        // 783 obf: bootstrap._exs
        field_3715: number;
    }) => void;

    // 783 obf: bootstrap.pk._exu
    method_3521: () => {
        method_1656: () => number;
        method_1337: () => { method_1237: unknown };
        method_745: (arg0: Float32Array) => void;
        method_1628: () => number;
    };

    // 783 obf: bootstrap.pk._exv
    method_2702: (arg0?: number) => { field_2832: Float32Array; field_3097: Float32Array; field_2056: Float32Array } | undefined;

    // 783 obf: bootstrap.pk._bda
    method_745: (arg0: unknown) => void;

    // 783 obf: bootstrap.pk._exy
    method_3522: (arg0: Float32Array) => void;

    // 783 obf: bootstrap.pk._exz
    method_2412: (arg0: CoordFine) => void;

    // 783 obf: bootstrap.pk._eyb
    method_3523: (arg0: unknown) => void;

    // 783 obf: bootstrap.pk._eyd
    method_3524: (
        arg0: {
            // 783 obf: bootstrap._gyj
            method_1672: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number;
        },
        arg1: LinkMap,
        arg2: unknown,
        arg3: unknown
    ) => undefined;

    // 783 obf: bootstrap.pk._eyf
    method_3525: (arg0?: (number | undefined)[]) => number;

    // 783 obf: bootstrap.pk._eyh
    method_3526: () => number;

    // 783 obf: bootstrap.pk._jo
    ready: () => boolean;

    // 783 obf: bootstrap.pk._jw
    method_1498: (arg0: Packet, arg1: { field_2702: { method_1748: (arg0: unknown) => unknown }; field_2701: typeof NPCList }) => void;

    // 783 obf: bootstrap.pk._eyi
    method_3319: (arg0: typeof Client) => void;
}

// 783 obf: bootstrap.pk.a
// 783 obf: bootstrap.pk
export const PositionEntity = () => {
    let method_7669: (
        arg0: {
            // 783 obf: bootstrap._gyj
            method_1672: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number;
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
        // 783 obf: bootstrap._fsb
        method_1656: () => number;

        // 783 obf: bootstrap._fqd
        method_1337: () => { method_1237: (arg0: Float32Array) => unknown };

        // 783 obf: bootstrap._bda
        method_745: (arg0: Float32Array) => void;

        // 783 obf: bootstrap._fqj
        method_1628: () => number;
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
        // 783 obf: bootstrap.pk._exc
        method_1683(): boolean {
            return var9;
        },

        // 783 obf: bootstrap.pk._exd
        method_3516(): void {
            var9 = true;
        },

        // 783 obf: bootstrap.pk._exf
        method_3517(): void {
            var9 = false;
        },

        // 783 obf: bootstrap.pk._exh
        method_3518(arg0: unknown): void {
            (vec3.set as ((arg0_2: typeof var12, arg1: typeof arg0) => unknown[]) & typeof vec3.set)(var12, arg0);
        },

        // 783 obf: bootstrap.pk._exi
        method_3519(arg0: unknown): void {
            vec3.set(arg0 as unknown[], var12);
        },

        // 783 obf: bootstrap.pk._exj
        method_1685(arg0: number[] | Float32Array<ArrayBufferLike>, arg1?: (number | undefined)[]): void {
            quat4.set(var13, arg0);
            if (arg1 !== undefined) {
                const var1 = CameraHelpers.method_1676(arg0);
                arg1[0] = var1.field_1689;
                arg1[1] = var1.field_1690;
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

        // 783 obf: bootstrap.pk._exk
        method_1684(arg0: number[] | Float32Array<ArrayBufferLike>, arg1: number, arg2: number): void {
            quat4.set(arg0, var13);
            if (isNaN(arg1) || isNaN(arg2)) {
                (var14[0] as number | undefined) = undefined;
                (var14[1] as number | undefined) = undefined;
            } else {
                var14[0] = arg1;
                var14[1] = arg2;
            }
        },

        // 783 obf: bootstrap.pk._bdb
        method_2701(arg0: unknown): void {
            (vec3.set as ((arg0_2: typeof var17, arg1: typeof arg0) => unknown[]) & typeof vec3.set)(var17, arg0);
        },

        // 783 obf: bootstrap.pk._exm
        method_3520(arg0: unknown): void {
            vec3.set(arg0 as unknown[], var17);
        },

        // 783 obf: bootstrap.pk._exo
        method_1729(arg0): void {
            if (arg0.entity === undefined || arg0.field_3628 === undefined || arg0.field_3714 === undefined || arg0.field_3629 === undefined || arg0.field_3715 === undefined) {
                throw new Error('1058 ');
            }
            var11 = true;
            var10 = arg0.entity as {
                // 783 obf: bootstrap._fsb
                method_1656: () => number;

                // 783 obf: bootstrap._fqd
                method_1337: () => { method_1237: (arg0: Float32Array) => unknown };

                // 783 obf: bootstrap._bda
                method_745: (arg0: Float32Array) => void;

                // 783 obf: bootstrap._fqj
                method_1628: () => number;
            };
            vec3.set(arg0.field_3628 as unknown[], var12);
            quat4.set(arg0.field_3714, var13);
            var15 = arg0.field_3629;
            var16 = arg0.field_3715;
            var19 = var10.method_1656();
        },

        // 783 obf: bootstrap.pk._exu
        method_3521() {
            return var10;
        },

        // 783 obf: bootstrap.pk._exv
        method_2702(arg0?: number) {
            if (!var2()) {
                return undefined;
            }
            if (var15) {
                quat4.method_594(var10.method_1337().method_1237(var3) as number[] | Float32Array<ArrayBufferLike>, var8, var4);
                const var1 = Math.atan2(var4[0], var4[2]);
                quat4.method_626(var7, var1, var3);
                quat4.method_598(var13, var3, var3);
            } else {
                quat4.set(var13, var3);
            }
            if (arg0 !== undefined) {
                if (arg0 === 1) {
                    quat4.set(var3, var21);
                } else if (arg0 > 0) {
                    quat4.method_630(var21, var3, arg0);
                }
            } else {
                quat4.set(var3, var21);
            }
            var10.method_745(var18);
            return {
                field_2832: var17,
                field_3097: var18,
                field_2056: var20
            };
        },

        // 783 obf: bootstrap.pk._bda
        method_745(arg0: Float32Array | Float64Array | number[]): void {
            quat4.method_594(var21, var12, arg0);
            (vec3.add as ((arg0: unknown[], arg1: typeof var17) => unknown[]) & typeof vec3.add)(arg0 as unknown[], var17);
        },

        // 783 obf: bootstrap.pk._exy
        method_3522(arg0: Float32Array): void {
            quat4.method_594(var13, var12, arg0);
            (vec3.add as ((arg0_2: typeof arg0, arg1: typeof var18) => unknown[]) & typeof vec3.add)(arg0, var18);
        }
    } as PositionEntity;
    const var23 = var22.method_3522;
    var22.method_2412 = (arg0): void => {
        arg0.level = var19;
        var22.method_745(arg0.field_1452);
    };
    let var24: {
        // 783 obf: bootstrap._cwj
        field_1689: number;
    } | null = null;

    // 783 obf: bootstrap.pk._eyb
    Object.defineProperty(var22, 'method_3523', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (arg0: number[] | Float32Array<ArrayBufferLike>): void => {
            quat4.method_598(arg0, var13, var3);
            var24 = CameraHelpers.method_1676(var3);
            if (!var9 || (var24.field_1689 >= CameraHelpers.field_1677 && var24.field_1689 <= CameraHelpers.field_1678)) {
                quat4.set(var3, var13);
                quat4.normalize(var13);
            }
        }
    });

    // 783 obf: bootstrap.pk._eyd
    Object.defineProperty(var22, 'method_3524', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (
            arg0: {
                // 783 obf: bootstrap._gyj
                method_1672: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number;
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
            var19 = var10.method_1656();
            const var1_2 = var19 === var10.method_1628() && var19 < MapConstants.field_373 - 1;
            let var2_2 = method_7669(arg0, arg1, arg3, var1_2);
            if (var2_2 === undefined) {
                return;
            }
            if (var2_2 > 0) {
                let var3_2 = Math.PI / 2;
                quat4.method_594(var13, var8, var4);
                var5[0] = var4[0];
                var5[1] = 0;
                var5[2] = var4[2];
                (vec3.normalize as ((arg0: typeof var5) => number[]) & typeof vec3.normalize)(var5);
                let var4_2 = (vec3.method_602 as ((arg0: typeof var4, arg1: typeof var5) => number) & typeof vec3.method_602)(var4, var5);
                for (let var5_2 = 0; var5_2 < 10; var5_2++) {
                    const var6_2 = (var3_2 + var4_2) / 2 - var4_2;
                    let var7 = var6_2;
                    if (var2_2 < 0) {
                        var7 *= -1;
                    }
                    if ((vec3.method_602 as ((arg0: typeof var12, arg1: typeof var8) => number) & typeof vec3.method_602)(var12, var8) > 0) {
                        var7 *= -1;
                    }
                    quat4.method_594(var13, var6, var4);
                    quat4.method_626(var4, var7, var3);
                    quat4.method_598(var3, var13, var13);
                    var2_2 = method_7669(arg0, arg1, arg3, var1_2);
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
    method_7669 = (arg0, arg1: LinkMap, arg2: unknown, arg3: boolean) => {
        var10.method_745(var18);
        var23(var4);
        let var1 = var19;
        if (arg3 && arg1.method_1670(var4[0] >> MapConstants.field_1588, var4[2] >> MapConstants.field_1588)) {
            var1 = var19 + 1;
        }
        let var2 = arg0.method_1672(var1, var4[0], var4[2], true, arg2);
        if (var2 === -1) {
            return undefined;
        }
        var2 += 2 * MapConstants.field_1586;
        return var2 - var4[1];
    };

    // 783 obf: bootstrap.pk._eyf
    var22.method_3525 = (arg0?: (number | undefined)[]): number => {
        if (arg0 !== undefined) {
            arg0[0] = var14[0];
            arg0[1] = var14[1];
        }
        quat4.method_594(var21, var12, var4);
        return -AngleUtils_.method_1324(var4[0], var4[2]);
    };

    // 783 obf: bootstrap.pk._eyh
    var22.method_3526 = () => {
        var24 = CameraHelpers.method_1676(var21);
        return AngleConversion.method_1327(var24.field_1689);
    };

    // 783 obf: bootstrap.pk._jo
    var22.ready = (): boolean => {
        return var11 && var10 !== undefined;
    };
    var2 = var22.ready;

    // 783 obf: bootstrap.pk._jw
    Object.defineProperty(var22, 'method_1498', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (arg0: Packet, arg1: typeof Client): void => {
            const var1 = arg0.g1();
            const var2 = arg0.method_171();
            if (var1 === CameraEntityType.field_1812) {
                var10 = arg1.field_2702.method_1748(var2) as {
                    // 783 obf: bootstrap._fsb
                    method_1656: () => number;

                    // 783 obf: bootstrap._fqd
                    method_1337: () => { method_1237: (arg0: Float32Array) => unknown };

                    // 783 obf: bootstrap._bda
                    method_745: (arg0: Float32Array) => void;

                    // 783 obf: bootstrap._fqj
                    method_1628: () => number;
                };
            } else {
                var10 = arg1.field_2701.method_2343(var2) as {
                    // 783 obf: bootstrap._fsb
                    method_1656: () => number;

                    // 783 obf: bootstrap._fqd
                    method_1337: () => { method_1237: (arg0: Float32Array) => unknown };

                    // 783 obf: bootstrap._bda
                    method_745: (arg0: Float32Array) => void;

                    // 783 obf: bootstrap._fqj
                    method_1628: () => number;
                };
            }
            arg0.method_482(var12);
            arg0.method_482(var13);
            var15 = arg0.g1() === 1;
            var16 = arg0.method_171();
            var11 = true;
        }
    });

    // 783 obf: bootstrap.pk._eyi
    Object.defineProperty(var22, 'method_3319', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (arg0: {
            // 783 obf: bootstrap._clx
            field_2702: { method_1748: (arg0: unknown) => unknown };

            // 783 obf: bootstrap._cjd
            method_1744: () => { method_2373: () => unknown };
        }): void => {
            var10 = arg0.field_2702.method_1748(arg0.method_1744().method_2373()) as {
                // 783 obf: bootstrap._fsb
                method_1656: () => number;

                // 783 obf: bootstrap._fqd
                method_1337: () => { method_1237: (arg0: Float32Array) => unknown };

                // 783 obf: bootstrap._bda
                method_745: (arg0: Float32Array) => void;

                // 783 obf: bootstrap._fqj
                method_1628: () => number;
            };
        }
    });
    return var22;
};
