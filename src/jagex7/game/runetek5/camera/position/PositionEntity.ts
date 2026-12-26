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

// 780 obf: bootstrap.brc
export interface PositionEntity {
    // 780 obf: bootstrap.brc._exo
    method_2324: () => boolean;

    // 780 obf: bootstrap.brc._exp
    method_2325: () => void;

    // 780 obf: bootstrap.brc._exq
    method_2326: () => void;

    // 780 obf: bootstrap.brc._exs
    method_2327: (arg0: unknown) => void;

    // 780 obf: bootstrap.brc._exu
    method_2328: (arg0: unknown) => void;

    // 780 obf: bootstrap.brc._exw
    method_2329: (arg0: number[] | Float32Array<ArrayBufferLike>, arg1?: (number | undefined)[]) => void;

    // 780 obf: bootstrap.brc._exx
    method_2330: (arg0: number[] | Float32Array<ArrayBufferLike>, arg1: number, arg2: number) => void;

    // 780 obf: bootstrap.brc._bdk
    method_2306: (arg0: unknown) => void;

    // 780 obf: bootstrap.brc._exz
    method_2331: (arg0: unknown) => void;

    // 780 obf: bootstrap.brc._eyb
    method_2332: (arg0: {
        // 780 obf: bootstrap._eyc
        entity: unknown;
        // 780 obf: bootstrap._kjc
        field_2914: unknown;
        // 780 obf: bootstrap._kje
        field_2930: Float32Array | number[];
        // 780 obf: bootstrap._eyg
        field_2915: boolean;
        // 780 obf: bootstrap._eyh
        field_2931: number;
    }) => void;

    // 780 obf: bootstrap.brc._eyj
    method_2333: () => {
        method_1422: () => number;
        method_1100: () => { method_845: unknown };
        method_842: (arg0: Float32Array) => void;
        method_1394: () => number;
    };

    // 780 obf: bootstrap.brc._eyk
    method_2307: (arg0?: number) => { field_2330: Float32Array; field_2903: Float32Array; field_2904: Float32Array } | undefined;

    // 780 obf: bootstrap.brc._bdj
    method_842: (arg0: unknown) => void;

    // 780 obf: bootstrap.brc._eym
    method_2334: (arg0: Float32Array) => void;

    // 780 obf: bootstrap.brc._eyn
    method_2308: (arg0: CoordFine) => void;

    // 780 obf: bootstrap.brc._eyp
    method_2335: (arg0: unknown) => void;

    // 780 obf: bootstrap.brc._eyq
    method_2336: (
        arg0: {
            // 780 obf: bootstrap._gyt
            method_1439: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number;
        },
        arg1: LinkMap,
        arg2: unknown,
        arg3: unknown
    ) => undefined;

    // 780 obf: bootstrap.brc._eyr
    method_2337: (arg0?: (number | undefined)[]) => number;

    // 780 obf: bootstrap.brc._eys
    method_2338: () => number;

    // 780 obf: bootstrap.brc._ji
    ready: () => boolean;

    // 780 obf: bootstrap.brc._js
    method_61: (arg0: Packet, arg1: { field_1460: { method_1481: (arg0: unknown) => unknown }; field_1461: typeof NPCList }) => void;

    // 780 obf: bootstrap.brc._eyu
    method_2320: (arg0: typeof Client) => void;
}

// 780 obf: bootstrap.brc.a
// 780 obf: bootstrap.brc
export const PositionEntity = () => {
    let method_7635: (
        arg0: {
            // 780 obf: bootstrap._gyt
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
        // 780 obf: bootstrap._fsj
        method_1422: () => number;

        // 780 obf: bootstrap._fqg
        method_1100: () => { method_845: (arg0: Float32Array) => unknown };

        // 780 obf: bootstrap._bdj
        method_842: (arg0: Float32Array) => void;

        // 780 obf: bootstrap._fqn
        method_1394: () => number;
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
        // 780 obf: bootstrap.brc._exo
        method_2324(): boolean {
            return var9;
        },

        // 780 obf: bootstrap.brc._exp
        method_2325(): void {
            var9 = true;
        },

        // 780 obf: bootstrap.brc._exq
        method_2326(): void {
            var9 = false;
        },

        // 780 obf: bootstrap.brc._exs
        method_2327(arg0: unknown): void {
            (vec3.set as ((arg0_2: typeof var12, arg1: typeof arg0) => unknown[]) & typeof vec3.set)(var12, arg0);
        },

        // 780 obf: bootstrap.brc._exu
        method_2328(arg0: unknown): void {
            vec3.set(arg0 as unknown[], var12);
        },

        // 780 obf: bootstrap.brc._exw
        method_2329(arg0: number[] | Float32Array<ArrayBufferLike>, arg1?: (number | undefined)[]): void {
            quat4.set(var13, arg0);
            if (arg1 !== undefined) {
                const var1 = CameraHelpers.method_2264(arg0);
                arg1[0] = var1.field_2871;
                arg1[1] = var1.field_2872;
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

        // 780 obf: bootstrap.brc._exx
        method_2330(arg0: number[] | Float32Array<ArrayBufferLike>, arg1: number, arg2: number): void {
            quat4.set(arg0, var13);
            if (isNaN(arg1) || isNaN(arg2)) {
                (var14[0] as number | undefined) = undefined;
                (var14[1] as number | undefined) = undefined;
            } else {
                var14[0] = arg1;
                var14[1] = arg2;
            }
        },

        // 780 obf: bootstrap.brc._bdk
        method_2306(arg0: unknown): void {
            (vec3.set as ((arg0_2: typeof var17, arg1: typeof arg0) => unknown[]) & typeof vec3.set)(var17, arg0);
        },

        // 780 obf: bootstrap.brc._exz
        method_2331(arg0: unknown): void {
            vec3.set(arg0 as unknown[], var17);
        },

        // 780 obf: bootstrap.brc._eyb
        method_2332(arg0): void {
            if (arg0.entity === undefined || arg0.field_2914 === undefined || arg0.field_2930 === undefined || arg0.field_2915 === undefined || arg0.field_2931 === undefined) {
                throw new Error('782 ');
            }
            var11 = true;
            var10 = arg0.entity as {
                // 780 obf: bootstrap._fsj
                method_1422: () => number;

                // 780 obf: bootstrap._fqg
                method_1100: () => { method_845: (arg0: Float32Array) => unknown };

                // 780 obf: bootstrap._bdj
                method_842: (arg0: Float32Array) => void;

                // 780 obf: bootstrap._fqn
                method_1394: () => number;
            };
            vec3.set(arg0.field_2914 as unknown[], var12);
            quat4.set(arg0.field_2930, var13);
            var15 = arg0.field_2915;
            var16 = arg0.field_2931;
            var19 = var10.method_1422();
        },

        // 780 obf: bootstrap.brc._eyj
        method_2333() {
            return var10;
        },

        // 780 obf: bootstrap.brc._eyk
        method_2307(arg0?: number) {
            if (!var2()) {
                return undefined;
            }
            if (var15) {
                quat4.method_38(var10.method_1100().method_845(var3) as number[] | Float32Array<ArrayBufferLike>, var8, var4);
                const var1 = Math.atan2(var4[0], var4[2]);
                quat4.method_957(var7, var1, var3);
                quat4.method_24(var13, var3, var3);
            } else {
                quat4.set(var13, var3);
            }
            if (arg0 !== undefined) {
                if (arg0 === 1) {
                    quat4.set(var3, var21);
                } else if (arg0 > 0) {
                    quat4.method_961(var21, var3, arg0);
                }
            } else {
                quat4.set(var3, var21);
            }
            var10.method_842(var18);
            return {
                field_2330: var17,
                field_2903: var18,
                field_2904: var20
            };
        },

        // 780 obf: bootstrap.brc._bdj
        method_842(arg0: Float32Array | Float64Array | number[]): void {
            quat4.method_38(var21, var12, arg0);
            (vec3.add as ((arg0: unknown[], arg1: typeof var17) => unknown[]) & typeof vec3.add)(arg0 as unknown[], var17);
        },

        // 780 obf: bootstrap.brc._eym
        method_2334(arg0: Float32Array): void {
            quat4.method_38(var13, var12, arg0);
            (vec3.add as ((arg0_2: typeof arg0, arg1: typeof var18) => unknown[]) & typeof vec3.add)(arg0, var18);
        }
    } as PositionEntity;
    const var23 = var22.method_2334;
    var22.method_2308 = (arg0): void => {
        arg0.level = var19;
        var22.method_842(arg0.field_953);
    };
    let var24: {
        // 780 obf: bootstrap._cwj
        field_2871: number;
    } | null = null;

    // 780 obf: bootstrap.brc._eyp
    Object.defineProperty(var22, 'method_2335', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (arg0: number[] | Float32Array<ArrayBufferLike>): void => {
            quat4.method_24(arg0, var13, var3);
            var24 = CameraHelpers.method_2264(var3);
            if (!var9 || (var24.field_2871 >= CameraHelpers.field_2859 && var24.field_2871 <= CameraHelpers.field_2860)) {
                quat4.set(var3, var13);
                quat4.normalize(var13);
            }
        }
    });

    // 780 obf: bootstrap.brc._eyq
    Object.defineProperty(var22, 'method_2336', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (
            arg0: {
                // 780 obf: bootstrap._gyt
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
            const var1_2 = var19 === var10.method_1394() && var19 < MapConstants.field_389 - 1;
            let var2_2 = method_7635(arg0, arg1, arg3, var1_2);
            if (var2_2 === undefined) {
                return;
            }
            if (var2_2 > 0) {
                let var3_2 = Math.PI / 2;
                quat4.method_38(var13, var8, var4);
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
                    quat4.method_38(var13, var6, var4);
                    quat4.method_957(var4, var7, var3);
                    quat4.method_24(var3, var13, var13);
                    var2_2 = method_7635(arg0, arg1, arg3, var1_2);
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
    method_7635 = (arg0, arg1: LinkMap, arg2: unknown, arg3: boolean) => {
        var10.method_842(var18);
        var23(var4);
        let var1 = var19;
        if (arg3 && arg1.method_1437(var4[0] >> MapConstants.field_939, var4[2] >> MapConstants.field_939)) {
            var1 = var19 + 1;
        }
        let var2 = arg0.method_1439(var1, var4[0], var4[2], true, arg2);
        if (var2 === -1) {
            return undefined;
        }
        var2 += 2 * MapConstants.field_937;
        return var2 - var4[1];
    };

    // 780 obf: bootstrap.brc._eyr
    var22.method_2337 = (arg0?: (number | undefined)[]): number => {
        if (arg0 !== undefined) {
            arg0[0] = var14[0];
            arg0[1] = var14[1];
        }
        quat4.method_38(var21, var12, var4);
        return -AngleUtils_.method_1478(var4[0], var4[2]);
    };

    // 780 obf: bootstrap.brc._eys
    var22.method_2338 = () => {
        var24 = CameraHelpers.method_2264(var21);
        return AngleConversion.method_1822(var24.field_2871);
    };

    // 780 obf: bootstrap.brc._ji
    var22.ready = (): boolean => {
        return var11 && var10 !== undefined;
    };
    var2 = var22.ready;

    // 780 obf: bootstrap.brc._js
    Object.defineProperty(var22, 'method_61', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (arg0: Packet, arg1: typeof Client): void => {
            const var1 = arg0.g1();
            const var2 = arg0.method_69();
            if (var1 === CameraEntityType.field_1440) {
                var10 = arg1.field_1460.method_1481(var2) as {
                    // 780 obf: bootstrap._fsj
                    method_1422: () => number;

                    // 780 obf: bootstrap._fqg
                    method_1100: () => { method_845: (arg0: Float32Array) => unknown };

                    // 780 obf: bootstrap._bdj
                    method_842: (arg0: Float32Array) => void;

                    // 780 obf: bootstrap._fqn
                    method_1394: () => number;
                };
            } else {
                var10 = arg1.field_1461.method_1482(var2) as {
                    // 780 obf: bootstrap._fsj
                    method_1422: () => number;

                    // 780 obf: bootstrap._fqg
                    method_1100: () => { method_845: (arg0: Float32Array) => unknown };

                    // 780 obf: bootstrap._bdj
                    method_842: (arg0: Float32Array) => void;

                    // 780 obf: bootstrap._fqn
                    method_1394: () => number;
                };
            }
            arg0.method_314(var12);
            arg0.method_314(var13);
            var15 = arg0.g1() === 1;
            var16 = arg0.method_69();
            var11 = true;
        }
    });

    // 780 obf: bootstrap.brc._eyu
    Object.defineProperty(var22, 'method_2320', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (arg0: {
            // 780 obf: bootstrap._cmm
            field_1460: { method_1481: (arg0: unknown) => unknown };

            // 780 obf: bootstrap._cjq
            method_1523: () => { method_1524: () => unknown };
        }): void => {
            var10 = arg0.field_1460.method_1481(arg0.method_1523().method_1524()) as {
                // 780 obf: bootstrap._fsj
                method_1422: () => number;

                // 780 obf: bootstrap._fqg
                method_1100: () => { method_845: (arg0: Float32Array) => unknown };

                // 780 obf: bootstrap._bdj
                method_842: (arg0: Float32Array) => void;

                // 780 obf: bootstrap._fqn
                method_1394: () => number;
            };
        }
    });
    return var22;
};
