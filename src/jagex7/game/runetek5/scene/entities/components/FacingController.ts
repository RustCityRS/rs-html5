import type { NPCEntity } from '../../../../../client/scene/entities/NPCEntity';
import type { NPCList } from '../../../../../client/scene/NPCList';
import { vec3 } from '../../../../../glMatrix/vec3';
import { AngleConversion } from '../../../../../math/conversion/AngleConversion';
import { FacingMode } from './FacingMode';
import { FacingRotation } from './FacingRotation';

// 858 obf: bootstrap.bol
export interface FacingController {
    // 858 obf: bootstrap.bol._cbz
    method_1837: (arg0: number) => void;

    // 858 obf: bootstrap.bol._cca
    method_1838: () => boolean;

    // 858 obf: bootstrap.bol._ccb
    method_1839: (arg0: unknown) => void;

    // 858 obf: bootstrap.bol._ccd
    method_1840: (arg0: unknown) => void;

    // 858 obf: bootstrap.bol._ccf
    method_1841: (arg0: unknown, arg1: unknown) => void;

    // 858 obf: bootstrap.bol._ccg
    method_1842: (arg0: unknown) => void;

    // 858 obf: bootstrap.bol._cci
    method_1843: (arg0: unknown) => void;

    // 858 obf: bootstrap.bol._cck
    method_1844: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;

    // 858 obf: bootstrap.bol._cda
    method_1821: (arg0: Float32Array | number[]) => unknown;

    // 858 obf: bootstrap.bol._cdb
    method_1822: () => number;

    // 858 obf: bootstrap.bol._hu
    method_587: () => boolean;

    // 858 obf: bootstrap.bol._cdc
    method_1824: () => boolean;
}

// 858 obf: bootstrap.bol.a
// 858 obf: bootstrap.bol
export const FacingController = (arg0?: {
    // 858 obf: bootstrap._od
    npcList: typeof NPCList;
    // 858 obf: bootstrap._cod
    playerList: { getPlayer: (arg0: undefined) => unknown };
}) => {
    if (arg0 === undefined) {
        throw new Error('900 ');
    }
    const var1 = arg0;
    let var2 = 0;

    let var3: number | undefined = undefined;

    let var4: unknown = undefined;
    let var5 = false;
    let var6: FacingRotation | null = null;
    let var7: unknown = undefined;
    let var8 = false;
    const var9 = vec3.create();

    let var10: number[] | undefined = undefined;

    let var11: unknown = undefined;

    let var12: unknown = undefined;

    const method_6568 = (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => {
        const var1_2 = var11;
        var11 = undefined;
        if (var7 !== undefined) {
            let var2: NPCEntity;
            if (var8) {
                var2 = (
                    var1.npcList.getNPC as ((arg0: typeof var7) => ReturnType<typeof var1.npcList.getNPC>) & typeof var1.npcList.getNPC
                )(var7) as NPCEntity;
            } else {
                var2 = (
                    var1.playerList.getPlayer as ((arg0: typeof var7) => ReturnType<typeof var1.playerList.getPlayer>) &
                        typeof var1.playerList.getPlayer
                )(var7) as NPCEntity;
            }
            if (var2 === undefined) {
                var7 = undefined;
            } else {
                if (var3 !== FacingMode.ENTITY || var4 !== var7 || var5 !== var8) {
                    var2.getPosition(var9);
                    method_6569(arg1, arg2, var9);
                    var3 = FacingMode.ENTITY;
                    var4 = var7;
                    var5 = var8;
                }
                return;
            }
        }
        if (var10 !== undefined && !arg3) {
            (method_6569 as ((arg0_2: typeof arg0, arg1: typeof arg2, arg2_2: typeof var10) => void) & typeof method_6569)(
                arg0,
                arg2,
                var10
            );
            var3 = FacingMode.field_1666;
            var10 = undefined;
            return;
        }
        if (var12 !== undefined && !arg3) {
            method_6570(arg2, var12);
            var3 = FacingMode.field_1668;
            var12 = undefined;
            return;
        }
        if (var1_2 !== undefined) {
            method_6570(arg2, var1_2);
            var3 = FacingMode.field_1667;
            return;
        }
    };

    const method_6569 = (arg0: unknown, arg1: unknown, arg2: Float32Array | undefined): void => {
        const var1 = {
            field_1678: arg0,
            field_1676: arg1,
            field_1677: var2,
            field_1679: arg2
        };
        if (var6 === null) {
            var6 = (FacingRotation as ((arg0: typeof var1) => FacingRotation) & typeof FacingRotation)(var1);
        } else {
            (
                var6.method_1826 as ((arg0: typeof var1) =>
                    | {
                          method_1821: (arg0: unknown) => void;
                          method_1822: () => unknown;
                          method_1823: () => number;
                          method_1824: () => boolean;
                          method_1825: (arg0?: number[], arg1?: number[], arg2?: unknown) => Float32Array;
                          rotate: () => Float32Array;
                          method_587: () => boolean;
                          method_1826: (arg0: {
                              field_1676: unknown;
                              field_1677: number;
                              field_1678: unknown;
                              field_1679: unknown;
                              field_1680: number;
                          }) => unknown;
                      }
                    | undefined) &
                    typeof var6.method_1826
            )(var1);
        }
    };

    const method_6570 = (arg0: unknown, arg1: unknown): void => {
        const var1 = {
            field_1676: arg0,
            field_1677: var2,
            field_1680: arg1
        };
        if (var6 === null) {
            var6 = (FacingRotation as ((arg0: typeof var1) => FacingRotation) & typeof FacingRotation)(var1);
        } else {
            (
                var6.method_1826 as ((arg0: typeof var1) =>
                    | {
                          method_1821: (arg0: unknown) => void;
                          method_1822: () => unknown;
                          method_1823: () => number;
                          method_1824: () => boolean;
                          method_1825: (arg0?: number[], arg1?: number[], arg2?: unknown) => Float32Array;
                          rotate: () => Float32Array;
                          method_587: () => boolean;
                          method_1826: (arg0: {
                              field_1676: unknown;
                              field_1677: number;
                              field_1678: unknown;
                              field_1679: unknown;
                              field_1680: number;
                          }) => unknown;
                      }
                    | undefined) &
                    typeof var6.method_1826
            )(var1);
        }
    };

    const method_6571 = (arg0: unknown, arg1: unknown) => {
        if (var6 === null) {
            return arg1;
        }
        if (var3 === FacingMode.ENTITY) {
            let var1_2: NPCEntity | undefined = undefined;
            if (var8) {
                var1_2 = (
                    var1.npcList.getNPC as ((arg0: typeof var7) => ReturnType<typeof var1.npcList.getNPC>) & typeof var1.npcList.getNPC
                )(var7);
            } else {
                var1_2 = (
                    var1.playerList.getPlayer as ((arg0: typeof var7) => ReturnType<typeof var1.playerList.getPlayer>) &
                        typeof var1.playerList.getPlayer
                )(var7) as NPCEntity | undefined;
            }
            if (var1_2 !== undefined) {
                var1_2.getPosition(var9);
                return (
                    var6.method_1825 as ((arg0_2: typeof var9, arg1_2: typeof arg0, arg2: typeof arg1) => Float32Array<ArrayBufferLike>) &
                        typeof var6.method_1825
                )(var9, arg0, arg1);
            }
            return (
                var6.method_1825 as ((arg0_2: undefined, arg1_2: typeof arg0, arg2: typeof arg1) => Float32Array<ArrayBufferLike>) &
                    typeof var6.method_1825
            )(undefined, arg0, arg1);
        }
        return var6.rotate();
    };

    const var17: FacingController = {
        // 858 obf: bootstrap.bol._cbz
        method_1837(arg0: number): void {
            var2 = AngleConversion.method_1384(arg0);
        },

        // 858 obf: bootstrap.bol._cca
        method_1838(): boolean {
            return var3 === FacingMode.ENTITY;
        },

        // 858 obf: bootstrap.bol._ccb
        method_1839(arg0: unknown): void {
            var7 = arg0;
            var8 = false;
        },

        // 858 obf: bootstrap.bol._ccd
        method_1840(arg0: unknown): void {
            var7 = arg0;
            var8 = true;
        },

        // 858 obf: bootstrap.bol._ccf
        method_1841(arg0: unknown, arg1: unknown): void {
            (var10 as number[] | unknown[] | undefined) = [arg0, 0, arg1];
        },

        // 858 obf: bootstrap.bol._ccg
        method_1842(arg0: unknown): void {
            var11 = arg0;
        },

        // 858 obf: bootstrap.bol._cci
        method_1843(arg0: unknown): void {
            var12 = arg0;
        },

        // 858 obf: bootstrap.bol._cck
        method_1844(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) {
            method_6568(arg0, arg1, arg2, arg3);
            return method_6571(arg1, arg2);
        },

        // 858 obf: bootstrap.bol._cda
        method_1821(arg0: Float32Array | number[]) {
            if (var6 !== null) {
                var6.method_1821(arg0);
            }
            return arg0;
        },

        // 858 obf: bootstrap.bol._cdb
        method_1822() {
            if (var6 !== null) {
                return var6.method_1822();
            } else {
                return 0;
            }
        },

        // 858 obf: bootstrap.bol._hu
        method_587(): boolean {
            if (var6 === null) {
                return true;
            }
            return var6.method_587();
        },

        // 858 obf: bootstrap.bol._cdc
        method_1824(): boolean {
            if (var6 === null) {
                return false;
            }
            return var6.method_1824();
        }
    };
    return var17;
};
