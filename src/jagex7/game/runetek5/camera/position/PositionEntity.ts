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

// 858 obf: bootstrap.mg
export interface PositionEntity {
    // 858 obf: bootstrap.mg._ezn
    method_2242: () => boolean;

    // 858 obf: bootstrap.mg._ezo
    method_2243: () => void;

    // 858 obf: bootstrap.mg._ezp
    method_2244: () => void;

    // 858 obf: bootstrap.mg._ezq
    method_2245: (arg0: number[] | Float32Array<ArrayBufferLike>) => void;

    // 858 obf: bootstrap.mg._ezs
    method_2246: (arg0: number[] | Float32Array<ArrayBufferLike>) => void;

    // 858 obf: bootstrap.mg._ezt
    method_2247: (arg0: number[] | Float32Array<ArrayBufferLike>, arg1?: (number | undefined)[]) => void;

    // 858 obf: bootstrap.mg._ezv
    method_2248: (arg0: number[] | Float32Array<ArrayBufferLike>, arg1: number, arg2: number) => void;

    // 858 obf: bootstrap.mg._bdq
    method_2249: (arg0: number[] | Float32Array<ArrayBufferLike>) => void;

    // 858 obf: bootstrap.mg._ezx
    method_2250: (arg0: number[] | Float32Array<ArrayBufferLike>) => void;

    // 858 obf: bootstrap.mg._ezy
    method_2251: (arg0: {
        // 858 obf: bootstrap._ezz
        entity: unknown;
        // 858 obf: bootstrap._kve
        field_1919: Float32Array | Float64Array | number[];
        // 858 obf: bootstrap._kvg
        field_1945: Float32Array | number[];
        // 858 obf: bootstrap._fab
        field_1920: boolean;
        // 858 obf: bootstrap._fac
        field_1946: number;
    }) => void;

    // 858 obf: bootstrap.mg._fad
    method_2252: () => {
        method_1115: () => number;
        getNode: () => { getRotationQuat: unknown };
        getPosition: (arg0: Float32Array) => void;
        getLevel: () => number;
    };

    // 858 obf: bootstrap.mg._faf
    method_2253: (arg0?: number) => { field_1678: Float32Array; field_1947: Float32Array; field_1923: Float32Array } | undefined;

    // 858 obf: bootstrap.mg._bdo
    getPosition: (arg0: unknown) => void;

    // 858 obf: bootstrap.mg._fai
    method_2254: (arg0: Float32Array) => void;

    // 858 obf: bootstrap.mg._faj
    method_1902: (arg0: CoordFine) => void;

    // 858 obf: bootstrap.mg._fal
    method_2255: (arg0: unknown) => void;

    // 858 obf: bootstrap.mg._fam
    method_2256: (
        arg0: {
            // 858 obf: bootstrap._hee
            method_1126: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number;
        },
        arg1: LinkMap,
        arg2: unknown,
        arg3: unknown
    ) => undefined;

    // 858 obf: bootstrap.mg._fan
    method_2257: (arg0?: (number | undefined)[]) => number;

    // 858 obf: bootstrap.mg._fao
    method_2258: () => number;

    // 858 obf: bootstrap.mg._jn
    ready: () => boolean;

    // 858 obf: bootstrap.mg._jz
    method_1457: (arg0: Packet, arg1: typeof Client) => void;

    // 858 obf: bootstrap.mg._fap
    method_2217: (arg0: typeof Client) => void;
}

// 858 obf: bootstrap.mg.a
// 858 obf: bootstrap.mg
export const PositionEntity = () => {
    let method_6644: (
        arg0: {
            // 858 obf: bootstrap._hee
            method_1126: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number;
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
        // 858 obf: bootstrap._fvq
        method_1115: () => number;

        // 858 obf: bootstrap._fts
        getNode: () => { getRotationQuat: (arg0: Float32Array) => unknown };

        // 858 obf: bootstrap._bdo
        getPosition: (arg0: Float32Array) => void;

        // 858 obf: bootstrap._ftz
        getLevel: () => number;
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
        // 858 obf: bootstrap.mg._ezn
        method_2242(): boolean {
            return var9;
        },

        // 858 obf: bootstrap.mg._ezo
        method_2243(): void {
            var9 = true;
        },

        // 858 obf: bootstrap.mg._ezp
        method_2244(): void {
            var9 = false;
        },

        // 858 obf: bootstrap.mg._ezq
        method_2245(arg0: number[] | Float32Array<ArrayBufferLike>): void {
            vec3.set(var12, arg0);
        },

        // 858 obf: bootstrap.mg._ezs
        method_2246(arg0: number[] | Float32Array<ArrayBufferLike>): void {
            vec3.set(arg0, var12);
        },

        // 858 obf: bootstrap.mg._ezt
        method_2247(arg0: number[] | Float32Array<ArrayBufferLike>, arg1?: (number | undefined)[]): void {
            quat4.set(var13, arg0);
            if (arg1 !== undefined) {
                const var1 = CameraHelpers.method_1390(arg0);
                arg1[0] = var1.field_1421;
                arg1[1] = var1.field_1422;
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

        // 858 obf: bootstrap.mg._ezv
        method_2248(arg0: number[] | Float32Array<ArrayBufferLike>, arg1: number, arg2: number): void {
            quat4.set(arg0, var13);
            if (isNaN(arg1) || isNaN(arg2)) {
                (var14[0] as number | undefined) = undefined;
                (var14[1] as number | undefined) = undefined;
            } else {
                var14[0] = arg1;
                var14[1] = arg2;
            }
        },

        // 858 obf: bootstrap.mg._bdq
        method_2249(arg0: number[] | Float32Array<ArrayBufferLike>): void {
            vec3.set(var17, arg0);
        },

        // 858 obf: bootstrap.mg._ezx
        method_2250(arg0: number[] | Float32Array<ArrayBufferLike>): void {
            vec3.set(arg0, var17);
        },

        // 858 obf: bootstrap.mg._ezy
        method_2251(arg0): void {
            if (arg0.entity === undefined || arg0.field_1919 === undefined || arg0.field_1945 === undefined || arg0.field_1920 === undefined || arg0.field_1946 === undefined) {
                throw new Error('1027 ');
            }
            var11 = true;
            var10 = arg0.entity as {
                // 858 obf: bootstrap._fvq
                method_1115: () => number;

                // 858 obf: bootstrap._fts
                getNode: () => { getRotationQuat: (arg0: Float32Array) => unknown };

                // 858 obf: bootstrap._bdo
                getPosition: (arg0: Float32Array) => void;

                // 858 obf: bootstrap._ftz
                getLevel: () => number;
            };
            vec3.set(arg0.field_1919, var12);
            quat4.set(arg0.field_1945, var13);
            var15 = arg0.field_1920;
            var16 = arg0.field_1946;
            var19 = var10.method_1115();
        },

        // 858 obf: bootstrap.mg._fad
        method_2252() {
            return var10;
        },

        // 858 obf: bootstrap.mg._faf
        method_2253(arg0?: number) {
            if (!var2()) {
                return undefined;
            }
            if (var15) {
                quat4.multiplyVec3(var10.getNode().getRotationQuat(var3) as number[] | Float32Array<ArrayBufferLike>, var8, var4);
                const var1 = Math.atan2(var4[0], var4[2]);
                quat4.fromAngleAxis(var7, var1, var3);
                quat4.multiply(var13, var3, var3);
            } else {
                quat4.set(var13, var3);
            }
            if (arg0 !== undefined) {
                if (arg0 === 1) {
                    quat4.set(var3, var21);
                } else if (arg0 > 0) {
                    quat4.method_349(var21, var3, arg0);
                }
            } else {
                quat4.set(var3, var21);
            }
            var10.getPosition(var18);
            return {
                field_1678: var17,
                field_1947: var18,
                field_1923: var20
            };
        },

        // 858 obf: bootstrap.mg._bdo
        getPosition(arg0: Float32Array | number[]): void {
            quat4.multiplyVec3(var21, var12, arg0);
            vec3.add(arg0, var17);
        },

        // 858 obf: bootstrap.mg._fai
        method_2254(arg0: Float32Array): void {
            quat4.multiplyVec3(var13, var12, arg0);
            vec3.add(arg0, var18);
        }
    } as PositionEntity;
    const var23 = var22.method_2254;
    var22.method_1902 = (arg0): void => {
        arg0.level = var19;
        var22.getPosition(arg0.field_851);
    };
    let var24: {
        // 858 obf: bootstrap._cyp
        field_1421: number;
    } | null = null;

    // 858 obf: bootstrap.mg._fal
    Object.defineProperty(var22, 'method_2255', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (arg0: number[] | Float32Array<ArrayBufferLike>): void => {
            quat4.multiply(arg0, var13, var3);
            var24 = CameraHelpers.method_1390(var3);
            if (!var9 || (var24.field_1421 >= CameraHelpers.field_1409 && var24.field_1421 <= CameraHelpers.field_1410)) {
                quat4.set(var3, var13);
                quat4.normalize(var13);
            }
        }
    });

    // 858 obf: bootstrap.mg._fam
    Object.defineProperty(var22, 'method_2256', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (
            arg0: {
                // 858 obf: bootstrap._hee
                method_1126: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number;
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
            var19 = var10.method_1115();
            const var1_2 = var19 === var10.getLevel() && var19 < MapConstants.LEVELS - 1;
            let var2_2 = method_6644(arg0, arg1, arg3, var1_2);
            if (var2_2 === undefined) {
                return;
            }
            if (var2_2 > 0) {
                let var3_2 = Math.PI / 2;
                quat4.multiplyVec3(var13, var8, var4);
                var5[0] = var4[0];
                var5[1] = 0;
                var5[2] = var4[2];
                vec3.normalize(var5);
                let var4_2 = vec3.dot(var4, var5);
                for (let var5_2 = 0; var5_2 < 10; var5_2++) {
                    const var6_2 = (var3_2 + var4_2) / 2 - var4_2;
                    let var7 = var6_2;
                    if (var2_2 < 0) {
                        var7 *= -1;
                    }
                    if (vec3.dot(var12, var8) > 0) {
                        var7 *= -1;
                    }
                    quat4.multiplyVec3(var13, var6, var4);
                    quat4.fromAngleAxis(var4, var7, var3);
                    quat4.multiply(var3, var13, var13);
                    var2_2 = method_6644(arg0, arg1, arg3, var1_2);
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
    method_6644 = (arg0, arg1: LinkMap, arg2: unknown, arg3: boolean) => {
        var10.getPosition(var18);
        var23(var4);
        let var1 = var19;
        if (arg3 && arg1.isLinkBelow(var4[0] >> MapConstants.TILE_BITS, var4[2] >> MapConstants.TILE_BITS)) {
            var1 = var19 + 1;
        }
        let var2 = arg0.method_1126(var1, var4[0], var4[2], true, arg2);
        if (var2 === -1) {
            return undefined;
        }
        var2 += 2 * MapConstants.FINE_PER_TILE;
        return var2 - var4[1];
    };

    // 858 obf: bootstrap.mg._fan
    var22.method_2257 = (arg0?: (number | undefined)[]): number => {
        if (arg0 !== undefined) {
            arg0[0] = var14[0];
            arg0[1] = var14[1];
        }
        quat4.multiplyVec3(var21, var12, var4);
        return -AngleUtils_.method_1308(var4[0], var4[2]);
    };

    // 858 obf: bootstrap.mg._fao
    var22.method_2258 = () => {
        var24 = CameraHelpers.method_1390(var21);
        return AngleConversion.method_1385(var24.field_1421);
    };

    // 858 obf: bootstrap.mg._jn
    var22.ready = (): boolean => {
        return var11 && var10 !== undefined;
    };
    var2 = var22.ready;

    // 858 obf: bootstrap.mg._jz
    var22.method_1457 = (arg0: Packet, arg1: typeof Client): void => {
        const var1 = arg0.g1();
        const var2 = arg0.g2();
        if (var1 === CameraEntityType.PLAYER) {
            var10 = arg1.playerList.getPlayer(var2) as {
                // 858 obf: bootstrap._fvq
                method_1115: () => number;

                // 858 obf: bootstrap._fts
                getNode: () => { getRotationQuat: (arg0: Float32Array) => unknown };

                // 858 obf: bootstrap._bdo
                getPosition: (arg0: Float32Array) => void;

                // 858 obf: bootstrap._ftz
                getLevel: () => number;
            };
        } else {
            var10 = arg1.npcList.getNPC(var2) as {
                // 858 obf: bootstrap._fvq
                method_1115: () => number;

                // 858 obf: bootstrap._fts
                getNode: () => { getRotationQuat: (arg0: Float32Array) => unknown };

                // 858 obf: bootstrap._bdo
                getPosition: (arg0: Float32Array) => void;

                // 858 obf: bootstrap._ftz
                getLevel: () => number;
            };
        }
        arg0.gFloatArray(var12);
        arg0.gFloatArray(var13);
        var15 = arg0.g1() === 1;
        var16 = arg0.g2();
        var11 = true;
    };

    // 858 obf: bootstrap.mg._fap
    Object.defineProperty(var22, 'method_2217', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (arg0: {
            // 858 obf: bootstrap._cod
            playerList: { getPlayer: (arg0: unknown) => unknown };

            // 858 obf: bootstrap._cll
            getUserDetails: () => { getSlotID: () => unknown };
        }): void => {
            var10 = arg0.playerList.getPlayer(arg0.getUserDetails().getSlotID()) as {
                // 858 obf: bootstrap._fvq
                method_1115: () => number;

                // 858 obf: bootstrap._fts
                getNode: () => { getRotationQuat: (arg0: Float32Array) => unknown };

                // 858 obf: bootstrap._bdo
                getPosition: (arg0: Float32Array) => void;

                // 858 obf: bootstrap._ftz
                getLevel: () => number;
            };
        }
    });
    return var22;
};
