import type { NPCEntity } from '../../../../../client/scene/entities/NPCEntity';
import type { NPCList } from '../../../../../client/scene/NPCList';
import { vec3 } from '../../../../../glMatrix/vec3';
import { AngleConversion } from '../../../../../math/conversion/AngleConversion';
import { FacingMode } from './FacingMode';
import { FacingRotation } from './FacingRotation';

// 789 obf: bootstrap.sb
export interface FacingController {
    // 789 obf: bootstrap.sb._cbd
    method_1630: (arg0: number) => void;

    // 789 obf: bootstrap.sb._cbe
    method_1631: () => boolean;

    // 789 obf: bootstrap.sb._cbf
    method_1632: (arg0: unknown) => void;

    // 789 obf: bootstrap.sb._cbh
    method_1633: (arg0: unknown) => void;

    // 789 obf: bootstrap.sb._cbj
    method_1634: (arg0: unknown, arg1: unknown) => void;

    // 789 obf: bootstrap.sb._cbl
    method_1635: (arg0: unknown) => void;

    // 789 obf: bootstrap.sb._cbm
    method_1636: (arg0: unknown) => void;

    // 789 obf: bootstrap.sb._cbo
    method_1637: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;

    // 789 obf: bootstrap.sb._cce
    method_1623: (arg0: Float32Array | number[]) => unknown;

    // 789 obf: bootstrap.sb._ccg
    method_1624: () => number;

    // 789 obf: bootstrap.sb._ia
    method_1237: () => boolean;

    // 789 obf: bootstrap.sb._cch
    method_1626: () => boolean;
}

// 789 obf: bootstrap.sb.a
// 789 obf: bootstrap.sb
export const FacingController = (arg0?: {
    // 789 obf: bootstrap._oc
    field_1662: typeof NPCList;
    // 789 obf: bootstrap._cms
    field_1663: { method_1629: (arg0: undefined) => unknown };
}) => {
    if (arg0 === undefined) {
        throw new Error('483 ');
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

    const method_7677 = (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => {
        const var1_2 = var11;
        var11 = undefined;
        if (var7 !== undefined) {
            let var2: NPCEntity;
            if (var8) {
                var2 = (
                    var1.field_1662.method_1638 as ((arg0: typeof var7) => ReturnType<typeof var1.field_1662.method_1638>) &
                        typeof var1.field_1662.method_1638
                )(var7) as NPCEntity;
            } else {
                var2 = (
                    var1.field_1663.method_1629 as ((arg0: typeof var7) => ReturnType<typeof var1.field_1663.method_1629>) &
                        typeof var1.field_1663.method_1629
                )(var7) as NPCEntity;
            }
            if (var2 === undefined) {
                var7 = undefined;
            } else {
                if (var3 !== FacingMode.field_1620 || var4 !== var7 || var5 !== var8) {
                    var2.method_573(var9);
                    method_7678(arg1, arg2, var9);
                    var3 = FacingMode.field_1620;
                    var4 = var7;
                    var5 = var8;
                }
                return;
            }
        }
        if (var10 !== undefined && !arg3) {
            (method_7678 as ((arg0_2: typeof arg0, arg1: typeof arg2, arg2_2: typeof var10) => void) & typeof method_7678)(
                arg0,
                arg2,
                var10
            );
            var3 = FacingMode.field_1621;
            var10 = undefined;
            return;
        }
        if (var12 !== undefined && !arg3) {
            method_7679(arg2, var12);
            var3 = FacingMode.field_1623;
            var12 = undefined;
            return;
        }
        if (var1_2 !== undefined) {
            method_7679(arg2, var1_2);
            var3 = FacingMode.field_1622;
            return;
        }
    };

    const method_7678 = (arg0: unknown, arg1: unknown, arg2: Float32Array | undefined): void => {
        const var1 = {
            field_1659: arg0,
            field_1657: arg1,
            field_1658: var2,
            field_1660: arg2
        };
        if (var6 === null) {
            var6 = (FacingRotation as ((arg0: typeof var1) => FacingRotation) & typeof FacingRotation)(var1);
        } else {
            (
                var6.method_1628 as ((arg0: typeof var1) =>
                    | {
                          method_1623: (arg0: unknown) => void;
                          method_1624: () => unknown;
                          method_1625: () => number;
                          method_1626: () => boolean;
                          method_1627: (arg0?: number[], arg1?: number[], arg2?: unknown) => Float32Array;
                          rotate: () => Float32Array;
                          method_1237: () => boolean;
                          method_1628: (arg0: {
                              field_1657: unknown;
                              field_1658: number;
                              field_1659: unknown;
                              field_1660: unknown;
                              field_1661: number;
                          }) => unknown;
                      }
                    | undefined) &
                    typeof var6.method_1628
            )(var1);
        }
    };

    const method_7679 = (arg0: unknown, arg1: unknown): void => {
        const var1 = {
            field_1657: arg0,
            field_1658: var2,
            field_1661: arg1
        };
        if (var6 === null) {
            var6 = (FacingRotation as ((arg0: typeof var1) => FacingRotation) & typeof FacingRotation)(var1);
        } else {
            (
                var6.method_1628 as ((arg0: typeof var1) =>
                    | {
                          method_1623: (arg0: unknown) => void;
                          method_1624: () => unknown;
                          method_1625: () => number;
                          method_1626: () => boolean;
                          method_1627: (arg0?: number[], arg1?: number[], arg2?: unknown) => Float32Array;
                          rotate: () => Float32Array;
                          method_1237: () => boolean;
                          method_1628: (arg0: {
                              field_1657: unknown;
                              field_1658: number;
                              field_1659: unknown;
                              field_1660: unknown;
                              field_1661: number;
                          }) => unknown;
                      }
                    | undefined) &
                    typeof var6.method_1628
            )(var1);
        }
    };

    const method_7680 = (arg0: unknown, arg1: unknown) => {
        if (var6 === null) {
            return arg1;
        }
        if (var3 === FacingMode.field_1620) {
            let var1_2: NPCEntity | undefined = undefined;
            if (var8) {
                var1_2 = (
                    var1.field_1662.method_1638 as ((arg0: typeof var7) => ReturnType<typeof var1.field_1662.method_1638>) &
                        typeof var1.field_1662.method_1638
                )(var7);
            } else {
                var1_2 = (
                    var1.field_1663.method_1629 as ((arg0: typeof var7) => ReturnType<typeof var1.field_1663.method_1629>) &
                        typeof var1.field_1663.method_1629
                )(var7) as NPCEntity | undefined;
            }
            if (var1_2 !== undefined) {
                var1_2.method_573(var9);
                return (
                    var6.method_1627 as ((arg0_2: typeof var9, arg1_2: typeof arg0, arg2: typeof arg1) => Float32Array<ArrayBufferLike>) &
                        typeof var6.method_1627
                )(var9, arg0, arg1);
            }
            return (
                var6.method_1627 as ((arg0_2: undefined, arg1_2: typeof arg0, arg2: typeof arg1) => Float32Array<ArrayBufferLike>) &
                    typeof var6.method_1627
            )(undefined, arg0, arg1);
        }
        return var6.rotate();
    };

    const var17: FacingController = {
        // 789 obf: bootstrap.sb._cbd
        method_1630(arg0: number): void {
            var2 = AngleConversion.method_1577(arg0);
        },

        // 789 obf: bootstrap.sb._cbe
        method_1631(): boolean {
            return var3 === FacingMode.field_1620;
        },

        // 789 obf: bootstrap.sb._cbf
        method_1632(arg0: unknown): void {
            var7 = arg0;
            var8 = false;
        },

        // 789 obf: bootstrap.sb._cbh
        method_1633(arg0: unknown): void {
            var7 = arg0;
            var8 = true;
        },

        // 789 obf: bootstrap.sb._cbj
        method_1634(arg0: unknown, arg1: unknown): void {
            (var10 as number[] | unknown[] | undefined) = [arg0, 0, arg1];
        },

        // 789 obf: bootstrap.sb._cbl
        method_1635(arg0: unknown): void {
            var11 = arg0;
        },

        // 789 obf: bootstrap.sb._cbm
        method_1636(arg0: unknown): void {
            var12 = arg0;
        },

        // 789 obf: bootstrap.sb._cbo
        method_1637(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) {
            method_7677(arg0, arg1, arg2, arg3);
            return method_7680(arg1, arg2);
        },

        // 789 obf: bootstrap.sb._cce
        method_1623(arg0: Float32Array | number[]) {
            if (var6 !== null) {
                var6.method_1623(arg0);
            }
            return arg0;
        },

        // 789 obf: bootstrap.sb._ccg
        method_1624() {
            if (var6 !== null) {
                return var6.method_1624();
            } else {
                return 0;
            }
        },

        // 789 obf: bootstrap.sb._ia
        method_1237(): boolean {
            if (var6 === null) {
                return true;
            }
            return var6.method_1237();
        },

        // 789 obf: bootstrap.sb._cch
        method_1626(): boolean {
            if (var6 === null) {
                return false;
            }
            return var6.method_1626();
        }
    };
    return var17;
};
