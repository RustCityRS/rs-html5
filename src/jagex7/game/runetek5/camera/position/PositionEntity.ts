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

// 831 obf: bootstrap.bht
export interface PositionEntity {
    // 831 obf: bootstrap.bht._fde
    method_2986: () => boolean;

    // 831 obf: bootstrap.bht._fdf
    method_2987: () => void;

    // 831 obf: bootstrap.bht._fdh
    method_2988: () => void;

    // 831 obf: bootstrap.bht._fdi
    method_2989: (arg0: unknown) => void;

    // 831 obf: bootstrap.bht._fdk
    method_2990: (arg0: unknown) => void;

    // 831 obf: bootstrap.bht._fdm
    method_2991: (arg0: number[] | Float32Array<ArrayBufferLike>, arg1?: (number | undefined)[]) => void;

    // 831 obf: bootstrap.bht._fdo
    method_2735: (arg0: number[] | Float32Array<ArrayBufferLike>, arg1: number, arg2: number) => void;

    // 831 obf: bootstrap.bht._bdy
    method_2963: (arg0: unknown) => void;

    // 831 obf: bootstrap.bht._fdq
    method_2992: (arg0: unknown) => void;

    // 831 obf: bootstrap.bht._fds
    method_2993: (arg0: {
        // 831 obf: bootstrap._fdt
        entity: unknown;
        // 831 obf: bootstrap._kwu
        field_3522: unknown;
        // 831 obf: bootstrap._kwv
        field_3528: Float32Array | number[];
        // 831 obf: bootstrap._fdv
        field_3523: boolean;
        // 831 obf: bootstrap._fdx
        field_3529: number;
    }) => void;

    // 831 obf: bootstrap.bht._fdz
    method_2994: () => {
        method_1665: () => number;
        method_1290: () => { method_945: unknown };
        method_942: (arg0: Float32Array) => void;
        method_1637: () => number;
    };

    // 831 obf: bootstrap.bht._fea
    method_2976: (arg0?: number) => { field_2174: Float32Array; field_3527: Float32Array; field_3526: Float32Array } | undefined;

    // 831 obf: bootstrap.bht._bdx
    method_942: (arg0: unknown) => void;

    // 831 obf: bootstrap.bht._fed
    method_2974: (arg0: Float32Array) => void;

    // 831 obf: bootstrap.bht._fee
    method_1784: (arg0: CoordFine) => void;

    // 831 obf: bootstrap.bht._feg
    method_2995: (arg0: unknown) => void;

    // 831 obf: bootstrap.bht._feh
    method_2977: (
        arg0: {
            // 831 obf: bootstrap._hgt
            method_1682: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number;
        },
        arg1: LinkMap,
        arg2: unknown,
        arg3: unknown
    ) => undefined;

    // 831 obf: bootstrap.bht._fej
    method_2996: (arg0?: (number | undefined)[]) => number;

    // 831 obf: bootstrap.bht._fel
    method_2997: () => number;

    // 831 obf: bootstrap.bht._kb
    ready: () => boolean;

    // 831 obf: bootstrap.bht._kj
    method_2391: (arg0: Packet, arg1: { field_2178: { method_1690: (arg0: unknown) => unknown }; field_2177: typeof NPCList }) => void;

    // 831 obf: bootstrap.bht._fem
    method_2973: (arg0: typeof Client) => void;
}

// 831 obf: bootstrap.bht.a
// 831 obf: bootstrap.bht
export const PositionEntity = () => {
    let method_7906: (
        arg0: {
            // 831 obf: bootstrap._hgt
            method_1682: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number;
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
        // 831 obf: bootstrap._fyw
        method_1665: () => number;

        // 831 obf: bootstrap._fwu
        method_1290: () => { method_945: (arg0: Float32Array) => unknown };

        // 831 obf: bootstrap._bdx
        method_942: (arg0: Float32Array) => void;

        // 831 obf: bootstrap._fxc
        method_1637: () => number;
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
        // 831 obf: bootstrap.bht._fde
        method_2986(): boolean {
            return var9;
        },

        // 831 obf: bootstrap.bht._fdf
        method_2987(): void {
            var9 = true;
        },

        // 831 obf: bootstrap.bht._fdh
        method_2988(): void {
            var9 = false;
        },

        // 831 obf: bootstrap.bht._fdi
        method_2989(arg0: unknown): void {
            (vec3.set as ((arg0_2: typeof var12, arg1: typeof arg0) => unknown[]) & typeof vec3.set)(var12, arg0);
        },

        // 831 obf: bootstrap.bht._fdk
        method_2990(arg0: unknown): void {
            vec3.set(arg0 as unknown[], var12);
        },

        // 831 obf: bootstrap.bht._fdm
        method_2991(arg0: number[] | Float32Array<ArrayBufferLike>, arg1?: (number | undefined)[]): void {
            quat4.set(var13, arg0);
            if (arg1 !== undefined) {
                const var1 = CameraHelpers.method_2729(arg0);
                arg1[0] = var1.field_3194;
                arg1[1] = var1.field_3195;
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

        // 831 obf: bootstrap.bht._fdo
        method_2735(arg0: number[] | Float32Array<ArrayBufferLike>, arg1: number, arg2: number): void {
            quat4.set(arg0, var13);
            if (isNaN(arg1) || isNaN(arg2)) {
                (var14[0] as number | undefined) = undefined;
                (var14[1] as number | undefined) = undefined;
            } else {
                var14[0] = arg1;
                var14[1] = arg2;
            }
        },

        // 831 obf: bootstrap.bht._bdy
        method_2963(arg0: unknown): void {
            (vec3.set as ((arg0_2: typeof var17, arg1: typeof arg0) => unknown[]) & typeof vec3.set)(var17, arg0);
        },

        // 831 obf: bootstrap.bht._fdq
        method_2992(arg0: unknown): void {
            vec3.set(arg0 as unknown[], var17);
        },

        // 831 obf: bootstrap.bht._fds
        method_2993(arg0): void {
            if (arg0.entity === undefined || arg0.field_3522 === undefined || arg0.field_3528 === undefined || arg0.field_3523 === undefined || arg0.field_3529 === undefined) {
                throw new Error('163 ');
            }
            var11 = true;
            var10 = arg0.entity as {
                // 831 obf: bootstrap._fyw
                method_1665: () => number;

                // 831 obf: bootstrap._fwu
                method_1290: () => { method_945: (arg0: Float32Array) => unknown };

                // 831 obf: bootstrap._bdx
                method_942: (arg0: Float32Array) => void;

                // 831 obf: bootstrap._fxc
                method_1637: () => number;
            };
            vec3.set(arg0.field_3522 as unknown[], var12);
            quat4.set(arg0.field_3528, var13);
            var15 = arg0.field_3523;
            var16 = arg0.field_3529;
            var19 = var10.method_1665();
        },

        // 831 obf: bootstrap.bht._fdz
        method_2994() {
            return var10;
        },

        // 831 obf: bootstrap.bht._fea
        method_2976(arg0?: number) {
            if (!var2()) {
                return undefined;
            }
            if (var15) {
                quat4.method_368(var10.method_1290().method_945(var3) as number[] | Float32Array<ArrayBufferLike>, var8, var4);
                const var1 = Math.atan2(var4[0], var4[2]);
                quat4.method_605(var7, var1, var3);
                quat4.method_185(var13, var3, var3);
            } else {
                quat4.set(var13, var3);
            }
            if (arg0 !== undefined) {
                if (arg0 === 1) {
                    quat4.set(var3, var21);
                } else if (arg0 > 0) {
                    quat4.method_610(var21, var3, arg0);
                }
            } else {
                quat4.set(var3, var21);
            }
            var10.method_942(var18);
            return {
                field_2174: var17,
                field_3527: var18,
                field_3526: var20
            };
        },

        // 831 obf: bootstrap.bht._bdx
        method_942(arg0: Float32Array | Float64Array | number[]): void {
            quat4.method_368(var21, var12, arg0);
            (vec3.add as ((arg0: unknown[], arg1: typeof var17) => unknown[]) & typeof vec3.add)(arg0 as unknown[], var17);
        },

        // 831 obf: bootstrap.bht._fed
        method_2974(arg0: Float32Array): void {
            quat4.method_368(var13, var12, arg0);
            (vec3.add as ((arg0_2: typeof arg0, arg1: typeof var18) => unknown[]) & typeof vec3.add)(arg0, var18);
        }
    } as PositionEntity;
    const var23 = var22.method_2974;
    var22.method_1784 = (arg0): void => {
        arg0.level = var19;
        var22.method_942(arg0.field_1920);
    };
    let var24: {
        // 831 obf: bootstrap._cyg
        field_3194: number;
    } | null = null;

    // 831 obf: bootstrap.bht._feg
    Object.defineProperty(var22, 'method_2995', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (arg0: number[] | Float32Array<ArrayBufferLike>): void => {
            quat4.method_185(arg0, var13, var3);
            var24 = CameraHelpers.method_2729(var3);
            if (!var9 || (var24.field_3194 >= CameraHelpers.field_3182 && var24.field_3194 <= CameraHelpers.field_3183)) {
                quat4.set(var3, var13);
                quat4.normalize(var13);
            }
        }
    });

    // 831 obf: bootstrap.bht._feh
    Object.defineProperty(var22, 'method_2977', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (
            arg0: {
                // 831 obf: bootstrap._hgt
                method_1682: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number;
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
            var19 = var10.method_1665();
            const var1_2 = var19 === var10.method_1637() && var19 < MapConstants.field_649 - 1;
            let var2_2 = method_7906(arg0, arg1, arg3, var1_2);
            if (var2_2 === undefined) {
                return;
            }
            if (var2_2 > 0) {
                let var3_2 = Math.PI / 2;
                quat4.method_368(var13, var8, var4);
                var5[0] = var4[0];
                var5[1] = 0;
                var5[2] = var4[2];
                (vec3.normalize as ((arg0: typeof var5) => number[]) & typeof vec3.normalize)(var5);
                let var4_2 = (vec3.method_189 as ((arg0: typeof var4, arg1: typeof var5) => number) & typeof vec3.method_189)(var4, var5);
                for (let var5_2 = 0; var5_2 < 10; var5_2++) {
                    const var6_2 = (var3_2 + var4_2) / 2 - var4_2;
                    let var7 = var6_2;
                    if (var2_2 < 0) {
                        var7 *= -1;
                    }
                    if ((vec3.method_189 as ((arg0: typeof var12, arg1: typeof var8) => number) & typeof vec3.method_189)(var12, var8) > 0) {
                        var7 *= -1;
                    }
                    quat4.method_368(var13, var6, var4);
                    quat4.method_605(var4, var7, var3);
                    quat4.method_185(var3, var13, var13);
                    var2_2 = method_7906(arg0, arg1, arg3, var1_2);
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
    method_7906 = (arg0, arg1: LinkMap, arg2: unknown, arg3: boolean) => {
        var10.method_942(var18);
        var23(var4);
        let var1 = var19;
        if (arg3 && arg1.method_1680(var4[0] >> MapConstants.field_914, var4[2] >> MapConstants.field_914)) {
            var1 = var19 + 1;
        }
        let var2 = arg0.method_1682(var1, var4[0], var4[2], true, arg2);
        if (var2 === -1) {
            return undefined;
        }
        var2 += 2 * MapConstants.field_912;
        return var2 - var4[1];
    };

    // 831 obf: bootstrap.bht._fej
    var22.method_2996 = (arg0?: (number | undefined)[]): number => {
        if (arg0 !== undefined) {
            arg0[0] = var14[0];
            arg0[1] = var14[1];
        }
        quat4.method_368(var21, var12, var4);
        return -AngleUtils_.method_1628(var4[0], var4[2]);
    };

    // 831 obf: bootstrap.bht._fel
    var22.method_2997 = () => {
        var24 = CameraHelpers.method_2729(var21);
        return AngleConversion.method_1631(var24.field_3194);
    };

    // 831 obf: bootstrap.bht._kb
    var22.ready = (): boolean => {
        return var11 && var10 !== undefined;
    };
    var2 = var22.ready;

    // 831 obf: bootstrap.bht._kj
    Object.defineProperty(var22, 'method_2391', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (arg0: Packet, arg1: typeof Client): void => {
            const var1 = arg0.g1();
            const var2 = arg0.method_226();
            if (var1 === CameraEntityType.field_295) {
                var10 = arg1.field_2178.method_1690(var2) as {
                    // 831 obf: bootstrap._fyw
                    method_1665: () => number;

                    // 831 obf: bootstrap._fwu
                    method_1290: () => { method_945: (arg0: Float32Array) => unknown };

                    // 831 obf: bootstrap._bdx
                    method_942: (arg0: Float32Array) => void;

                    // 831 obf: bootstrap._fxc
                    method_1637: () => number;
                };
            } else {
                var10 = arg1.field_2177.method_1699(var2) as {
                    // 831 obf: bootstrap._fyw
                    method_1665: () => number;

                    // 831 obf: bootstrap._fwu
                    method_1290: () => { method_945: (arg0: Float32Array) => unknown };

                    // 831 obf: bootstrap._bdx
                    method_942: (arg0: Float32Array) => void;

                    // 831 obf: bootstrap._fxc
                    method_1637: () => number;
                };
            }
            arg0.method_240(var12);
            arg0.method_240(var13);
            var15 = arg0.g1() === 1;
            var16 = arg0.method_226();
            var11 = true;
        }
    });

    // 831 obf: bootstrap.bht._fem
    Object.defineProperty(var22, 'method_2973', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (arg0: {
            // 831 obf: bootstrap._cnv
            field_2178: { method_1690: (arg0: unknown) => unknown };

            // 831 obf: bootstrap._clb
            method_1810: () => { method_1734: () => unknown };
        }): void => {
            var10 = arg0.field_2178.method_1690(arg0.method_1810().method_1734()) as {
                // 831 obf: bootstrap._fyw
                method_1665: () => number;

                // 831 obf: bootstrap._fwu
                method_1290: () => { method_945: (arg0: Float32Array) => unknown };

                // 831 obf: bootstrap._bdx
                method_942: (arg0: Float32Array) => void;

                // 831 obf: bootstrap._fxc
                method_1637: () => number;
            };
        }
    });
    return var22;
};
