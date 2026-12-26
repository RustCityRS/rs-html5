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

// 789 obf: bootstrap.ko
export interface PositionEntity {
    // 789 obf: bootstrap.ko._eze
    method_2003: () => boolean;

    // 789 obf: bootstrap.ko._ezg
    method_2004: () => void;

    // 789 obf: bootstrap.ko._ezi
    method_2005: () => void;

    // 789 obf: bootstrap.ko._ezk
    method_2006: (arg0: unknown) => void;

    // 789 obf: bootstrap.ko._ezl
    method_2007: (arg0: unknown) => void;

    // 789 obf: bootstrap.ko._ezn
    method_2008: (arg0: number[] | Float32Array<ArrayBufferLike>, arg1?: (number | undefined)[]) => void;

    // 789 obf: bootstrap.ko._ezo
    method_2009: (arg0: number[] | Float32Array<ArrayBufferLike>, arg1: number, arg2: number) => void;

    // 789 obf: bootstrap.ko._bcu
    method_2010: (arg0: unknown) => void;

    // 789 obf: bootstrap.ko._ezp
    method_2011: (arg0: unknown) => void;

    // 789 obf: bootstrap.ko._ezq
    method_2012: (arg0: {
        // 789 obf: bootstrap._ezs
        entity: unknown;
        // 789 obf: bootstrap._kmr
        field_2173: unknown;
        // 789 obf: bootstrap._kms
        field_2174: Float32Array | number[];
        // 789 obf: bootstrap._ezt
        field_2175: boolean;
        // 789 obf: bootstrap._ezv
        field_2176: number;
    }) => void;

    // 789 obf: bootstrap.ko._ezw
    method_2013: () => {
        method_1422: () => number;
        method_1266: () => { method_780: unknown };
        method_573: (arg0: Float32Array) => void;
        method_1393: () => number;
    };

    // 789 obf: bootstrap.ko._ezy
    method_2014: (arg0?: number) => { field_1659: Float32Array; field_2177: Float32Array; field_2178: Float32Array } | undefined;

    // 789 obf: bootstrap.ko._bct
    method_573: (arg0: unknown) => void;

    // 789 obf: bootstrap.ko._fab
    method_2015: (arg0: Float32Array) => void;

    // 789 obf: bootstrap.ko._fad
    method_1758: (arg0: CoordFine) => void;

    // 789 obf: bootstrap.ko._faf
    method_2016: (arg0: unknown) => void;

    // 789 obf: bootstrap.ko._fah
    method_2017: (
        arg0: {
            // 789 obf: bootstrap._has
            method_1439: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number;
        },
        arg1: LinkMap,
        arg2: unknown,
        arg3: unknown
    ) => undefined;

    // 789 obf: bootstrap.ko._faj
    method_2018: (arg0?: (number | undefined)[]) => number;

    // 789 obf: bootstrap.ko._fal
    method_2019: () => number;

    // 789 obf: bootstrap.ko._jv
    ready: () => boolean;

    // 789 obf: bootstrap.ko._kf
    method_2020: (arg0: Packet, arg1: { field_1663: { method_1629: (arg0: unknown) => unknown }; field_1662: typeof NPCList }) => void;

    // 789 obf: bootstrap.ko._fam
    method_2021: (arg0: typeof Client) => void;
}

// 789 obf: bootstrap.ko.a
// 789 obf: bootstrap.ko
export const PositionEntity = () => {
    let method_7684: (
        arg0: {
            // 789 obf: bootstrap._has
            method_1439: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number;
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
        // 789 obf: bootstrap._fuu
        method_1422: () => number;

        // 789 obf: bootstrap._fsp
        method_1266: () => { method_780: (arg0: Float32Array) => unknown };

        // 789 obf: bootstrap._bct
        method_573: (arg0: Float32Array) => void;

        // 789 obf: bootstrap._fsv
        method_1393: () => number;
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
        // 789 obf: bootstrap.ko._eze
        method_2003(): boolean {
            return var9;
        },

        // 789 obf: bootstrap.ko._ezg
        method_2004(): void {
            var9 = true;
        },

        // 789 obf: bootstrap.ko._ezi
        method_2005(): void {
            var9 = false;
        },

        // 789 obf: bootstrap.ko._ezk
        method_2006(arg0: unknown): void {
            (vec3.set as ((arg0_2: typeof var12, arg1: typeof arg0) => unknown[]) & typeof vec3.set)(var12, arg0);
        },

        // 789 obf: bootstrap.ko._ezl
        method_2007(arg0: unknown): void {
            vec3.set(arg0 as unknown[], var12);
        },

        // 789 obf: bootstrap.ko._ezn
        method_2008(arg0: number[] | Float32Array<ArrayBufferLike>, arg1?: (number | undefined)[]): void {
            quat4.set(var13, arg0);
            if (arg1 !== undefined) {
                const var1 = CameraHelpers.method_1960(arg0);
                arg1[0] = var1.field_2170;
                arg1[1] = var1.field_2171;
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

        // 789 obf: bootstrap.ko._ezo
        method_2009(arg0: number[] | Float32Array<ArrayBufferLike>, arg1: number, arg2: number): void {
            quat4.set(arg0, var13);
            if (isNaN(arg1) || isNaN(arg2)) {
                (var14[0] as number | undefined) = undefined;
                (var14[1] as number | undefined) = undefined;
            } else {
                var14[0] = arg1;
                var14[1] = arg2;
            }
        },

        // 789 obf: bootstrap.ko._bcu
        method_2010(arg0: unknown): void {
            (vec3.set as ((arg0_2: typeof var17, arg1: typeof arg0) => unknown[]) & typeof vec3.set)(var17, arg0);
        },

        // 789 obf: bootstrap.ko._ezp
        method_2011(arg0: unknown): void {
            vec3.set(arg0 as unknown[], var17);
        },

        // 789 obf: bootstrap.ko._ezq
        method_2012(arg0): void {
            if (arg0.entity === undefined || arg0.field_2173 === undefined || arg0.field_2174 === undefined || arg0.field_2175 === undefined || arg0.field_2176 === undefined) {
                throw new Error('596 ');
            }
            var11 = true;
            var10 = arg0.entity as {
                // 789 obf: bootstrap._fuu
                method_1422: () => number;

                // 789 obf: bootstrap._fsp
                method_1266: () => { method_780: (arg0: Float32Array) => unknown };

                // 789 obf: bootstrap._bct
                method_573: (arg0: Float32Array) => void;

                // 789 obf: bootstrap._fsv
                method_1393: () => number;
            };
            vec3.set(arg0.field_2173 as unknown[], var12);
            quat4.set(arg0.field_2174, var13);
            var15 = arg0.field_2175;
            var16 = arg0.field_2176;
            var19 = var10.method_1422();
        },

        // 789 obf: bootstrap.ko._ezw
        method_2013() {
            return var10;
        },

        // 789 obf: bootstrap.ko._ezy
        method_2014(arg0?: number) {
            if (!var2()) {
                return undefined;
            }
            if (var15) {
                quat4.method_414(var10.method_1266().method_780(var3) as number[] | Float32Array<ArrayBufferLike>, var8, var4);
                const var1 = Math.atan2(var4[0], var4[2]);
                quat4.method_567(var7, var1, var3);
                quat4.method_371(var13, var3, var3);
            } else {
                quat4.set(var13, var3);
            }
            if (arg0 !== undefined) {
                if (arg0 === 1) {
                    quat4.set(var3, var21);
                } else if (arg0 > 0) {
                    quat4.method_571(var21, var3, arg0);
                }
            } else {
                quat4.set(var3, var21);
            }
            var10.method_573(var18);
            return {
                field_1659: var17,
                field_2177: var18,
                field_2178: var20
            };
        },

        // 789 obf: bootstrap.ko._bct
        method_573(arg0: Float32Array | Float64Array | number[]): void {
            quat4.method_414(var21, var12, arg0);
            (vec3.add as ((arg0: unknown[], arg1: typeof var17) => unknown[]) & typeof vec3.add)(arg0 as unknown[], var17);
        },

        // 789 obf: bootstrap.ko._fab
        method_2015(arg0: Float32Array): void {
            quat4.method_414(var13, var12, arg0);
            (vec3.add as ((arg0_2: typeof arg0, arg1: typeof var18) => unknown[]) & typeof vec3.add)(arg0, var18);
        }
    } as PositionEntity;
    const var23 = var22.method_2015;
    var22.method_1758 = (arg0): void => {
        arg0.level = var19;
        var22.method_573(arg0.field_117);
    };
    let var24: {
        // 789 obf: bootstrap._cxi
        field_2170: number;
    } | null = null;

    // 789 obf: bootstrap.ko._faf
    Object.defineProperty(var22, 'method_2016', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (arg0: number[] | Float32Array<ArrayBufferLike>): void => {
            quat4.method_371(arg0, var13, var3);
            var24 = CameraHelpers.method_1960(var3);
            if (!var9 || (var24.field_2170 >= CameraHelpers.field_2158 && var24.field_2170 <= CameraHelpers.field_2159)) {
                quat4.set(var3, var13);
                quat4.normalize(var13);
            }
        }
    });

    // 789 obf: bootstrap.ko._fah
    Object.defineProperty(var22, 'method_2017', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (
            arg0: {
                // 789 obf: bootstrap._has
                method_1439: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number;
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
            var19 = var10.method_1422();
            const var1_2 = var19 === var10.method_1393() && var19 < MapConstants.field_98 - 1;
            let var2_2 = method_7684(arg0, arg1, arg3, var1_2);
            if (var2_2 === undefined) {
                return;
            }
            if (var2_2 > 0) {
                let var3_2 = Math.PI / 2;
                quat4.method_414(var13, var8, var4);
                var5[0] = var4[0];
                var5[1] = 0;
                var5[2] = var4[2];
                (vec3.normalize as ((arg0: typeof var5) => number[]) & typeof vec3.normalize)(var5);
                let var4_2 = (vec3.method_375 as ((arg0: typeof var4, arg1: typeof var5) => number) & typeof vec3.method_375)(var4, var5);
                for (let var5_2 = 0; var5_2 < 10; var5_2++) {
                    const var6_2 = (var3_2 + var4_2) / 2 - var4_2;
                    let var7 = var6_2;
                    if (var2_2 < 0) {
                        var7 *= -1;
                    }
                    if ((vec3.method_375 as ((arg0: typeof var12, arg1: typeof var8) => number) & typeof vec3.method_375)(var12, var8) > 0) {
                        var7 *= -1;
                    }
                    quat4.method_414(var13, var6, var4);
                    quat4.method_567(var4, var7, var3);
                    quat4.method_371(var3, var13, var13);
                    var2_2 = method_7684(arg0, arg1, arg3, var1_2);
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
    method_7684 = (arg0, arg1: LinkMap, arg2: unknown, arg3: boolean) => {
        var10.method_573(var18);
        var23(var4);
        let var1 = var19;
        if (arg3 && arg1.method_1437(var4[0] >> MapConstants.field_103, var4[2] >> MapConstants.field_103)) {
            var1 = var19 + 1;
        }
        let var2 = arg0.method_1439(var1, var4[0], var4[2], true, arg2);
        if (var2 === -1) {
            return undefined;
        }
        var2 += 2 * MapConstants.field_101;
        return var2 - var4[1];
    };

    // 789 obf: bootstrap.ko._faj
    var22.method_2018 = (arg0?: (number | undefined)[]): number => {
        if (arg0 !== undefined) {
            arg0[0] = var14[0];
            arg0[1] = var14[1];
        }
        quat4.method_414(var21, var12, var4);
        return -AngleUtils_.method_1575(var4[0], var4[2]);
    };

    // 789 obf: bootstrap.ko._fal
    var22.method_2019 = () => {
        var24 = CameraHelpers.method_1960(var21);
        return AngleConversion.method_1578(var24.field_2170);
    };

    // 789 obf: bootstrap.ko._jv
    var22.ready = (): boolean => {
        return var11 && var10 !== undefined;
    };
    var2 = var22.ready;

    // 789 obf: bootstrap.ko._kf
    Object.defineProperty(var22, 'method_2020', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (arg0: Packet, arg1: typeof Client): void => {
            const var1 = arg0.g1();
            const var2 = arg0.method_46();
            if (var1 === CameraEntityType.field_1665) {
                var10 = arg1.field_1663.method_1629(var2) as {
                    // 789 obf: bootstrap._fuu
                    method_1422: () => number;

                    // 789 obf: bootstrap._fsp
                    method_1266: () => { method_780: (arg0: Float32Array) => unknown };

                    // 789 obf: bootstrap._bct
                    method_573: (arg0: Float32Array) => void;

                    // 789 obf: bootstrap._fsv
                    method_1393: () => number;
                };
            } else {
                var10 = arg1.field_1662.method_1638(var2) as {
                    // 789 obf: bootstrap._fuu
                    method_1422: () => number;

                    // 789 obf: bootstrap._fsp
                    method_1266: () => { method_780: (arg0: Float32Array) => unknown };

                    // 789 obf: bootstrap._bct
                    method_573: (arg0: Float32Array) => void;

                    // 789 obf: bootstrap._fsv
                    method_1393: () => number;
                };
            }
            arg0.method_304(var12);
            arg0.method_304(var13);
            var15 = arg0.g1() === 1;
            var16 = arg0.method_46();
            var11 = true;
        }
    });

    // 789 obf: bootstrap.ko._fam
    Object.defineProperty(var22, 'method_2021', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (arg0: {
            // 789 obf: bootstrap._cms
            field_1663: { method_1629: (arg0: unknown) => unknown };

            // 789 obf: bootstrap._ckb
            method_1784: () => { method_1712: () => unknown };
        }): void => {
            var10 = arg0.field_1663.method_1629(arg0.method_1784().method_1712()) as {
                // 789 obf: bootstrap._fuu
                method_1422: () => number;

                // 789 obf: bootstrap._fsp
                method_1266: () => { method_780: (arg0: Float32Array) => unknown };

                // 789 obf: bootstrap._bct
                method_573: (arg0: Float32Array) => void;

                // 789 obf: bootstrap._fsv
                method_1393: () => number;
            };
        }
    });
    return var22;
};
