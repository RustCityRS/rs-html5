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

// 855 obf: bootstrap.bwh
export interface PositionEntity {
    // 855 obf: bootstrap.bwh._ezi
    method_2203: () => boolean;

    // 855 obf: bootstrap.bwh._ezk
    method_2204: () => void;

    // 855 obf: bootstrap.bwh._ezm
    method_2205: () => void;

    // 855 obf: bootstrap.bwh._ezo
    method_2206: (arg0: unknown) => void;

    // 855 obf: bootstrap.bwh._ezq
    method_2207: (arg0: unknown) => void;

    // 855 obf: bootstrap.bwh._ezs
    method_2208: (arg0: number[] | Float32Array<ArrayBufferLike>, arg1?: (number | undefined)[]) => void;

    // 855 obf: bootstrap.bwh._ezt
    method_2209: (arg0: number[] | Float32Array<ArrayBufferLike>, arg1: number, arg2: number) => void;

    // 855 obf: bootstrap.bwh._bdc
    method_2182: (arg0: unknown) => void;

    // 855 obf: bootstrap.bwh._ezu
    method_2210: (arg0: unknown) => void;

    // 855 obf: bootstrap.bwh._ezw
    method_2211: (arg0: {
        // 855 obf: bootstrap._ezx
        entity: unknown;
        // 855 obf: bootstrap._kvp
        field_2316: unknown;
        // 855 obf: bootstrap._kvr
        field_2435: Float32Array | number[];
        // 855 obf: bootstrap._ezz
        field_2317: boolean;
        // 855 obf: bootstrap._faa
        field_2436: number;
    }) => void;

    // 855 obf: bootstrap.bwh._fac
    method_2212: () => {
        method_1838: () => number;
        method_1336: () => { method_858: unknown };
        method_229: (arg0: Float32Array) => void;
        method_1151: () => number;
    };

    // 855 obf: bootstrap.bwh._fae
    method_2213: (arg0?: number) => { field_2437: Float32Array; field_2438: Float32Array; field_2321: Float32Array } | undefined;

    // 855 obf: bootstrap.bwh._bda
    method_229: (arg0: unknown) => void;

    // 855 obf: bootstrap.bwh._fag
    method_2214: (arg0: Float32Array) => void;

    // 855 obf: bootstrap.bwh._fai
    method_2215: (arg0: CoordFine) => void;

    // 855 obf: bootstrap.bwh._fak
    method_2216: (arg0: unknown) => void;

    // 855 obf: bootstrap.bwh._fal
    method_2217: (
        arg0: {
            // 855 obf: bootstrap._hfe
            method_1331: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number;
        },
        arg1: LinkMap,
        arg2: unknown,
        arg3: unknown
    ) => undefined;

    // 855 obf: bootstrap.bwh._fam
    method_2218: (arg0?: (number | undefined)[]) => number;

    // 855 obf: bootstrap.bwh._fao
    method_2219: () => number;

    // 855 obf: bootstrap.bwh._jw
    ready: () => boolean;

    // 855 obf: bootstrap.bwh._kh
    method_2009: (arg0: Packet, arg1: { field_1583: { method_1150: (arg0: unknown) => unknown }; field_2318: typeof NPCList }) => void;

    // 855 obf: bootstrap.bwh._fap
    method_2020: (arg0: typeof Client) => void;
}

// 855 obf: bootstrap.bwh.a
// 855 obf: bootstrap.bwh
export const PositionEntity = () => {
    let method_7836: (
        arg0: {
            // 855 obf: bootstrap._hfe
            method_1331: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number;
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
        // 855 obf: bootstrap._fwg
        method_1838: () => number;

        // 855 obf: bootstrap._fue
        method_1336: () => { method_858: (arg0: Float32Array) => unknown };

        // 855 obf: bootstrap._bda
        method_229: (arg0: Float32Array) => void;

        // 855 obf: bootstrap._ful
        method_1151: () => number;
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
        // 855 obf: bootstrap.bwh._ezi
        method_2203(): boolean {
            return var9;
        },

        // 855 obf: bootstrap.bwh._ezk
        method_2204(): void {
            var9 = true;
        },

        // 855 obf: bootstrap.bwh._ezm
        method_2205(): void {
            var9 = false;
        },

        // 855 obf: bootstrap.bwh._ezo
        method_2206(arg0: unknown): void {
            (vec3.set as ((arg0_2: typeof var12, arg1: typeof arg0) => unknown[]) & typeof vec3.set)(var12, arg0);
        },

        // 855 obf: bootstrap.bwh._ezq
        method_2207(arg0: unknown): void {
            vec3.set(arg0 as unknown[], var12);
        },

        // 855 obf: bootstrap.bwh._ezs
        method_2208(arg0: number[] | Float32Array<ArrayBufferLike>, arg1?: (number | undefined)[]): void {
            quat4.set(var13, arg0);
            if (arg1 !== undefined) {
                const var1 = CameraHelpers.method_2201(arg0);
                arg1[0] = var1.field_2433;
                arg1[1] = var1.field_2434;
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

        // 855 obf: bootstrap.bwh._ezt
        method_2209(arg0: number[] | Float32Array<ArrayBufferLike>, arg1: number, arg2: number): void {
            quat4.set(arg0, var13);
            if (isNaN(arg1) || isNaN(arg2)) {
                (var14[0] as number | undefined) = undefined;
                (var14[1] as number | undefined) = undefined;
            } else {
                var14[0] = arg1;
                var14[1] = arg2;
            }
        },

        // 855 obf: bootstrap.bwh._bdc
        method_2182(arg0: unknown): void {
            (vec3.set as ((arg0_2: typeof var17, arg1: typeof arg0) => unknown[]) & typeof vec3.set)(var17, arg0);
        },

        // 855 obf: bootstrap.bwh._ezu
        method_2210(arg0: unknown): void {
            vec3.set(arg0 as unknown[], var17);
        },

        // 855 obf: bootstrap.bwh._ezw
        method_2211(arg0): void {
            if (arg0.entity === undefined || arg0.field_2316 === undefined || arg0.field_2435 === undefined || arg0.field_2317 === undefined || arg0.field_2436 === undefined) {
                throw new Error('954 ');
            }
            var11 = true;
            var10 = arg0.entity as {
                // 855 obf: bootstrap._fwg
                method_1838: () => number;

                // 855 obf: bootstrap._fue
                method_1336: () => { method_858: (arg0: Float32Array) => unknown };

                // 855 obf: bootstrap._bda
                method_229: (arg0: Float32Array) => void;

                // 855 obf: bootstrap._ful
                method_1151: () => number;
            };
            vec3.set(arg0.field_2316 as unknown[], var12);
            quat4.set(arg0.field_2435, var13);
            var15 = arg0.field_2317;
            var16 = arg0.field_2436;
            var19 = var10.method_1838();
        },

        // 855 obf: bootstrap.bwh._fac
        method_2212() {
            return var10;
        },

        // 855 obf: bootstrap.bwh._fae
        method_2213(arg0?: number) {
            if (!var2()) {
                return undefined;
            }
            if (var15) {
                quat4.method_322(var10.method_1336().method_858(var3) as number[] | Float32Array<ArrayBufferLike>, var8, var4);
                const var1 = Math.atan2(var4[0], var4[2]);
                quat4.method_781(var7, var1, var3);
                quat4.method_326(var13, var3, var3);
            } else {
                quat4.set(var13, var3);
            }
            if (arg0 !== undefined) {
                if (arg0 === 1) {
                    quat4.set(var3, var21);
                } else if (arg0 > 0) {
                    quat4.method_786(var21, var3, arg0);
                }
            } else {
                quat4.set(var3, var21);
            }
            var10.method_229(var18);
            return {
                field_2437: var17,
                field_2438: var18,
                field_2321: var20
            };
        },

        // 855 obf: bootstrap.bwh._bda
        method_229(arg0: Float32Array | Float64Array | number[]): void {
            quat4.method_322(var21, var12, arg0);
            (vec3.add as ((arg0: unknown[], arg1: typeof var17) => unknown[]) & typeof vec3.add)(arg0 as unknown[], var17);
        },

        // 855 obf: bootstrap.bwh._fag
        method_2214(arg0: Float32Array): void {
            quat4.method_322(var13, var12, arg0);
            (vec3.add as ((arg0_2: typeof arg0, arg1: typeof var18) => unknown[]) & typeof vec3.add)(arg0, var18);
        }
    } as PositionEntity;
    const var23 = var22.method_2214;
    var22.method_2215 = (arg0): void => {
        arg0.level = var19;
        var22.method_229(arg0.field_1638);
    };
    let var24: {
        // 855 obf: bootstrap._cxu
        field_2433: number;
    } | null = null;

    // 855 obf: bootstrap.bwh._fak
    Object.defineProperty(var22, 'method_2216', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (arg0: number[] | Float32Array<ArrayBufferLike>): void => {
            quat4.method_326(arg0, var13, var3);
            var24 = CameraHelpers.method_2201(var3);
            if (!var9 || (var24.field_2433 >= CameraHelpers.field_2421 && var24.field_2433 <= CameraHelpers.field_2422)) {
                quat4.set(var3, var13);
                quat4.normalize(var13);
            }
        }
    });

    // 855 obf: bootstrap.bwh._fal
    Object.defineProperty(var22, 'method_2217', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (
            arg0: {
                // 855 obf: bootstrap._hfe
                method_1331: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number;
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
            var19 = var10.method_1838();
            const var1_2 = var19 === var10.method_1151() && var19 < MapConstants.field_722 - 1;
            let var2_2 = method_7836(arg0, arg1, arg3, var1_2);
            if (var2_2 === undefined) {
                return;
            }
            if (var2_2 > 0) {
                let var3_2 = Math.PI / 2;
                quat4.method_322(var13, var8, var4);
                var5[0] = var4[0];
                var5[1] = 0;
                var5[2] = var4[2];
                (vec3.normalize as ((arg0: typeof var5) => number[]) & typeof vec3.normalize)(var5);
                let var4_2 = (vec3.method_330 as ((arg0: typeof var4, arg1: typeof var5) => number) & typeof vec3.method_330)(var4, var5);
                for (let var5_2 = 0; var5_2 < 10; var5_2++) {
                    const var6_2 = (var3_2 + var4_2) / 2 - var4_2;
                    let var7 = var6_2;
                    if (var2_2 < 0) {
                        var7 *= -1;
                    }
                    if ((vec3.method_330 as ((arg0: typeof var12, arg1: typeof var8) => number) & typeof vec3.method_330)(var12, var8) > 0) {
                        var7 *= -1;
                    }
                    quat4.method_322(var13, var6, var4);
                    quat4.method_781(var4, var7, var3);
                    quat4.method_326(var3, var13, var13);
                    var2_2 = method_7836(arg0, arg1, arg3, var1_2);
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
    method_7836 = (arg0, arg1: LinkMap, arg2: unknown, arg3: boolean) => {
        var10.method_229(var18);
        var23(var4);
        let var1 = var19;
        if (arg3 && arg1.method_1329(var4[0] >> MapConstants.field_1420, var4[2] >> MapConstants.field_1420)) {
            var1 = var19 + 1;
        }
        let var2 = arg0.method_1331(var1, var4[0], var4[2], true, arg2);
        if (var2 === -1) {
            return undefined;
        }
        var2 += 2 * MapConstants.field_1418;
        return var2 - var4[1];
    };

    // 855 obf: bootstrap.bwh._fam
    var22.method_2218 = (arg0?: (number | undefined)[]): number => {
        if (arg0 !== undefined) {
            arg0[0] = var14[0];
            arg0[1] = var14[1];
        }
        quat4.method_322(var21, var12, var4);
        return -AngleUtils_.method_309(var4[0], var4[2]);
    };

    // 855 obf: bootstrap.bwh._fao
    var22.method_2219 = () => {
        var24 = CameraHelpers.method_2201(var21);
        return AngleConversion.method_312(var24.field_2433);
    };

    // 855 obf: bootstrap.bwh._jw
    var22.ready = (): boolean => {
        return var11 && var10 !== undefined;
    };
    var2 = var22.ready;

    // 855 obf: bootstrap.bwh._kh
    Object.defineProperty(var22, 'method_2009', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (arg0: Packet, arg1: typeof Client): void => {
            const var1 = arg0.g1();
            const var2 = arg0.method_142();
            if (var1 === CameraEntityType.field_1111) {
                var10 = arg1.field_1583.method_1150(var2) as {
                    // 855 obf: bootstrap._fwg
                    method_1838: () => number;

                    // 855 obf: bootstrap._fue
                    method_1336: () => { method_858: (arg0: Float32Array) => unknown };

                    // 855 obf: bootstrap._bda
                    method_229: (arg0: Float32Array) => void;

                    // 855 obf: bootstrap._ful
                    method_1151: () => number;
                };
            } else {
                var10 = arg1.field_2318.method_2010(var2) as {
                    // 855 obf: bootstrap._fwg
                    method_1838: () => number;

                    // 855 obf: bootstrap._fue
                    method_1336: () => { method_858: (arg0: Float32Array) => unknown };

                    // 855 obf: bootstrap._bda
                    method_229: (arg0: Float32Array) => void;

                    // 855 obf: bootstrap._ful
                    method_1151: () => number;
                };
            }
            arg0.method_660(var12);
            arg0.method_660(var13);
            var15 = arg0.g1() === 1;
            var16 = arg0.method_142();
            var11 = true;
        }
    });

    // 855 obf: bootstrap.bwh._fap
    Object.defineProperty(var22, 'method_2020', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (arg0: {
            // 855 obf: bootstrap._cmw
            field_1583: { method_1150: (arg0: unknown) => unknown };

            // 855 obf: bootstrap._cka
            method_1149: () => { method_1153: () => unknown };
        }): void => {
            var10 = arg0.field_1583.method_1150(arg0.method_1149().method_1153()) as {
                // 855 obf: bootstrap._fwg
                method_1838: () => number;

                // 855 obf: bootstrap._fue
                method_1336: () => { method_858: (arg0: Float32Array) => unknown };

                // 855 obf: bootstrap._bda
                method_229: (arg0: Float32Array) => void;

                // 855 obf: bootstrap._ful
                method_1151: () => number;
            };
        }
    });
    return var22;
};
