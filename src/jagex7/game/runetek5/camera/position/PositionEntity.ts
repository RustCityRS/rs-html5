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

// 854 obf: bootstrap.uf
export interface PositionEntity {
    // 854 obf: bootstrap.uf._fad
    method_2361: () => boolean;

    // 854 obf: bootstrap.uf._faf
    method_3391: () => void;

    // 854 obf: bootstrap.uf._fag
    method_3392: () => void;

    // 854 obf: bootstrap.uf._fai
    method_3393: (arg0: unknown) => void;

    // 854 obf: bootstrap.uf._fak
    method_3394: (arg0: unknown) => void;

    // 854 obf: bootstrap.uf._fam
    method_2363: (arg0: number[] | Float32Array<ArrayBufferLike>, arg1?: (number | undefined)[]) => void;

    // 854 obf: bootstrap.uf._fao
    method_2362: (arg0: number[] | Float32Array<ArrayBufferLike>, arg1: number, arg2: number) => void;

    // 854 obf: bootstrap.uf._bdi
    method_3376: (arg0: unknown) => void;

    // 854 obf: bootstrap.uf._faq
    method_3395: (arg0: unknown) => void;

    // 854 obf: bootstrap.uf._fas
    method_2406: (arg0: {
        // 854 obf: bootstrap._fau
        entity: unknown;
        // 854 obf: bootstrap._kvc
        field_3682: unknown;
        // 854 obf: bootstrap._kvd
        field_3692: Float32Array | number[];
        // 854 obf: bootstrap._fav
        field_3683: boolean;
        // 854 obf: bootstrap._fax
        field_3693: number;
    }) => void;

    // 854 obf: bootstrap.uf._fay
    method_3396: () => {
        method_1475: () => number;
        method_1079: () => { method_831: unknown };
        method_828: (arg0: Float32Array) => void;
        method_1446: () => number;
    };

    // 854 obf: bootstrap.uf._fba
    method_3384: (arg0?: number) => { field_3687: Float32Array; field_3688: Float32Array; field_3686: Float32Array } | undefined;

    // 854 obf: bootstrap.uf._bdg
    method_828: (arg0: unknown) => void;

    // 854 obf: bootstrap.uf._fbc
    method_3383: (arg0: Float32Array) => void;

    // 854 obf: bootstrap.uf._fbe
    method_2402: (arg0: CoordFine) => void;

    // 854 obf: bootstrap.uf._fbg
    method_3397: (arg0: unknown) => void;

    // 854 obf: bootstrap.uf._fbi
    method_3385: (
        arg0: {
            // 854 obf: bootstrap._het
            method_1492: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number;
        },
        arg1: LinkMap,
        arg2: unknown,
        arg3: unknown
    ) => undefined;

    // 854 obf: bootstrap.uf._fbj
    method_3334: (arg0?: (number | undefined)[]) => number;

    // 854 obf: bootstrap.uf._fbl
    method_3398: () => number;

    // 854 obf: bootstrap.uf._kd
    ready: () => boolean;

    // 854 obf: bootstrap.uf._kl
    method_2288: (arg0: Packet, arg1: { field_2342: { method_2315: (arg0: unknown) => unknown }; field_2341: typeof NPCList }) => void;

    // 854 obf: bootstrap.uf._fbm
    method_3382: (arg0: typeof Client) => void;
}

// 854 obf: bootstrap.uf.a
// 854 obf: bootstrap.uf
export const PositionEntity = () => {
    let method_7934: (
        arg0: {
            // 854 obf: bootstrap._het
            method_1492: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number;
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
        // 854 obf: bootstrap._fwe
        method_1475: () => number;

        // 854 obf: bootstrap._fue
        method_1079: () => { method_831: (arg0: Float32Array) => unknown };

        // 854 obf: bootstrap._bdg
        method_828: (arg0: Float32Array) => void;

        // 854 obf: bootstrap._fuk
        method_1446: () => number;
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
        // 854 obf: bootstrap.uf._fad
        method_2361(): boolean {
            return var9;
        },

        // 854 obf: bootstrap.uf._faf
        method_3391(): void {
            var9 = true;
        },

        // 854 obf: bootstrap.uf._fag
        method_3392(): void {
            var9 = false;
        },

        // 854 obf: bootstrap.uf._fai
        method_3393(arg0: unknown): void {
            (vec3.set as ((arg0_2: typeof var12, arg1: typeof arg0) => unknown[]) & typeof vec3.set)(var12, arg0);
        },

        // 854 obf: bootstrap.uf._fak
        method_3394(arg0: unknown): void {
            vec3.set(arg0 as unknown[], var12);
        },

        // 854 obf: bootstrap.uf._fam
        method_2363(arg0: number[] | Float32Array<ArrayBufferLike>, arg1?: (number | undefined)[]): void {
            quat4.set(var13, arg0);
            if (arg1 !== undefined) {
                const var1 = CameraHelpers.method_1941(arg0);
                arg1[0] = var1.field_1881;
                arg1[1] = var1.field_1882;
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

        // 854 obf: bootstrap.uf._fao
        method_2362(arg0: number[] | Float32Array<ArrayBufferLike>, arg1: number, arg2: number): void {
            quat4.set(arg0, var13);
            if (isNaN(arg1) || isNaN(arg2)) {
                (var14[0] as number | undefined) = undefined;
                (var14[1] as number | undefined) = undefined;
            } else {
                var14[0] = arg1;
                var14[1] = arg2;
            }
        },

        // 854 obf: bootstrap.uf._bdi
        method_3376(arg0: unknown): void {
            (vec3.set as ((arg0_2: typeof var17, arg1: typeof arg0) => unknown[]) & typeof vec3.set)(var17, arg0);
        },

        // 854 obf: bootstrap.uf._faq
        method_3395(arg0: unknown): void {
            vec3.set(arg0 as unknown[], var17);
        },

        // 854 obf: bootstrap.uf._fas
        method_2406(arg0): void {
            if (arg0.entity === undefined || arg0.field_3682 === undefined || arg0.field_3692 === undefined || arg0.field_3683 === undefined || arg0.field_3693 === undefined) {
                throw new Error('1163 ');
            }
            var11 = true;
            var10 = arg0.entity as {
                // 854 obf: bootstrap._fwe
                method_1475: () => number;

                // 854 obf: bootstrap._fue
                method_1079: () => { method_831: (arg0: Float32Array) => unknown };

                // 854 obf: bootstrap._bdg
                method_828: (arg0: Float32Array) => void;

                // 854 obf: bootstrap._fuk
                method_1446: () => number;
            };
            vec3.set(arg0.field_3682 as unknown[], var12);
            quat4.set(arg0.field_3692, var13);
            var15 = arg0.field_3683;
            var16 = arg0.field_3693;
            var19 = var10.method_1475();
        },

        // 854 obf: bootstrap.uf._fay
        method_3396() {
            return var10;
        },

        // 854 obf: bootstrap.uf._fba
        method_3384(arg0?: number) {
            if (!var2()) {
                return undefined;
            }
            if (var15) {
                quat4.method_40(var10.method_1079().method_831(var3) as number[] | Float32Array<ArrayBufferLike>, var8, var4);
                const var1 = Math.atan2(var4[0], var4[2]);
                quat4.method_705(var7, var1, var3);
                quat4.method_24(var13, var3, var3);
            } else {
                quat4.set(var13, var3);
            }
            if (arg0 !== undefined) {
                if (arg0 === 1) {
                    quat4.set(var3, var21);
                } else if (arg0 > 0) {
                    quat4.method_710(var21, var3, arg0);
                }
            } else {
                quat4.set(var3, var21);
            }
            var10.method_828(var18);
            return {
                field_3687: var17,
                field_3688: var18,
                field_3686: var20
            };
        },

        // 854 obf: bootstrap.uf._bdg
        method_828(arg0: Float32Array | Float64Array | number[]): void {
            quat4.method_40(var21, var12, arg0);
            (vec3.add as ((arg0: unknown[], arg1: typeof var17) => unknown[]) & typeof vec3.add)(arg0 as unknown[], var17);
        },

        // 854 obf: bootstrap.uf._fbc
        method_3383(arg0: Float32Array): void {
            quat4.method_40(var13, var12, arg0);
            (vec3.add as ((arg0_2: typeof arg0, arg1: typeof var18) => unknown[]) & typeof vec3.add)(arg0, var18);
        }
    } as PositionEntity;
    const var23 = var22.method_3383;
    var22.method_2402 = (arg0): void => {
        arg0.level = var19;
        var22.method_828(arg0.field_1468);
    };
    let var24: {
        // 854 obf: bootstrap._cyf
        field_1881: number;
    } | null = null;

    // 854 obf: bootstrap.uf._fbg
    Object.defineProperty(var22, 'method_3397', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (arg0: number[] | Float32Array<ArrayBufferLike>): void => {
            quat4.method_24(arg0, var13, var3);
            var24 = CameraHelpers.method_1941(var3);
            if (!var9 || (var24.field_1881 >= CameraHelpers.field_1869 && var24.field_1881 <= CameraHelpers.field_1870)) {
                quat4.set(var3, var13);
                quat4.normalize(var13);
            }
        }
    });

    // 854 obf: bootstrap.uf._fbi
    Object.defineProperty(var22, 'method_3385', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (
            arg0: {
                // 854 obf: bootstrap._het
                method_1492: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number;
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
            var19 = var10.method_1475();
            const var1_2 = var19 === var10.method_1446() && var19 < MapConstants.field_91 - 1;
            let var2_2 = method_7934(arg0, arg1, arg3, var1_2);
            if (var2_2 === undefined) {
                return;
            }
            if (var2_2 > 0) {
                let var3_2 = Math.PI / 2;
                quat4.method_40(var13, var8, var4);
                var5[0] = var4[0];
                var5[1] = 0;
                var5[2] = var4[2];
                (vec3.normalize as ((arg0: typeof var5) => number[]) & typeof vec3.normalize)(var5);
                let var4_2 = (vec3.method_28 as ((arg0: typeof var4, arg1: typeof var5) => number) & typeof vec3.method_28)(var4, var5);
                for (let var5_2 = 0; var5_2 < 10; var5_2++) {
                    const var6_2 = (var3_2 + var4_2) / 2 - var4_2;
                    let var7 = var6_2;
                    if (var2_2 < 0) {
                        var7 *= -1;
                    }
                    if ((vec3.method_28 as ((arg0: typeof var12, arg1: typeof var8) => number) & typeof vec3.method_28)(var12, var8) > 0) {
                        var7 *= -1;
                    }
                    quat4.method_40(var13, var6, var4);
                    quat4.method_705(var4, var7, var3);
                    quat4.method_24(var3, var13, var13);
                    var2_2 = method_7934(arg0, arg1, arg3, var1_2);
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
    method_7934 = (arg0, arg1: LinkMap, arg2: unknown, arg3: boolean) => {
        var10.method_828(var18);
        var23(var4);
        let var1 = var19;
        if (arg3 && arg1.method_1490(var4[0] >> MapConstants.field_984, var4[2] >> MapConstants.field_984)) {
            var1 = var19 + 1;
        }
        let var2 = arg0.method_1492(var1, var4[0], var4[2], true, arg2);
        if (var2 === -1) {
            return undefined;
        }
        var2 += 2 * MapConstants.field_982;
        return var2 - var4[1];
    };

    // 854 obf: bootstrap.uf._fbj
    var22.method_3334 = (arg0?: (number | undefined)[]): number => {
        if (arg0 !== undefined) {
            arg0[0] = var14[0];
            arg0[1] = var14[1];
        }
        quat4.method_40(var21, var12, var4);
        return -AngleUtils_.method_1846(var4[0], var4[2]);
    };

    // 854 obf: bootstrap.uf._fbl
    var22.method_3398 = () => {
        var24 = CameraHelpers.method_1941(var21);
        return AngleConversion.method_1849(var24.field_1881);
    };

    // 854 obf: bootstrap.uf._kd
    var22.ready = (): boolean => {
        return var11 && var10 !== undefined;
    };
    var2 = var22.ready;

    // 854 obf: bootstrap.uf._kl
    Object.defineProperty(var22, 'method_2288', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (arg0: Packet, arg1: typeof Client): void => {
            const var1 = arg0.g1();
            const var2 = arg0.method_112();
            if (var1 === CameraEntityType.field_1043) {
                var10 = arg1.field_2342.method_2315(var2) as {
                    // 854 obf: bootstrap._fwe
                    method_1475: () => number;

                    // 854 obf: bootstrap._fue
                    method_1079: () => { method_831: (arg0: Float32Array) => unknown };

                    // 854 obf: bootstrap._bdg
                    method_828: (arg0: Float32Array) => void;

                    // 854 obf: bootstrap._fuk
                    method_1446: () => number;
                };
            } else {
                var10 = arg1.field_2341.method_2314(var2) as {
                    // 854 obf: bootstrap._fwe
                    method_1475: () => number;

                    // 854 obf: bootstrap._fue
                    method_1079: () => { method_831: (arg0: Float32Array) => unknown };

                    // 854 obf: bootstrap._bdg
                    method_828: (arg0: Float32Array) => void;

                    // 854 obf: bootstrap._fuk
                    method_1446: () => number;
                };
            }
            arg0.method_174(var12);
            arg0.method_174(var13);
            var15 = arg0.g1() === 1;
            var16 = arg0.method_112();
            var11 = true;
        }
    });

    // 854 obf: bootstrap.uf._fbm
    Object.defineProperty(var22, 'method_3382', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (arg0: {
            // 854 obf: bootstrap._cns
            field_2342: { method_2315: (arg0: unknown) => unknown };

            // 854 obf: bootstrap._ckq
            method_2311: () => { method_2312: () => unknown };
        }): void => {
            var10 = arg0.field_2342.method_2315(arg0.method_2311().method_2312()) as {
                // 854 obf: bootstrap._fwe
                method_1475: () => number;

                // 854 obf: bootstrap._fue
                method_1079: () => { method_831: (arg0: Float32Array) => unknown };

                // 854 obf: bootstrap._bdg
                method_828: (arg0: Float32Array) => void;

                // 854 obf: bootstrap._fuk
                method_1446: () => number;
            };
        }
    });
    return var22;
};
