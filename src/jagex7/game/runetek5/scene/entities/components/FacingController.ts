import type { NPCEntity } from '../../../../../client/scene/entities/NPCEntity';
import type { NPCList } from '../../../../../client/scene/NPCList';
import { vec3 } from '../../../../../glMatrix/vec3';
import { AngleConversion } from '../../../../../math/conversion/AngleConversion';
import { FacingMode } from './FacingMode';
import { FacingRotation } from './FacingRotation';

// 822 obf: bootstrap.bos
export interface FacingController {
    // 822 obf: bootstrap.bos._cbb
    method_1609: (arg0: number) => void;

    // 822 obf: bootstrap.bos._cbd
    method_1610: () => boolean;

    // 822 obf: bootstrap.bos._cbe
    method_1611: (arg0: unknown) => void;

    // 822 obf: bootstrap.bos._cbf
    method_1612: (arg0: unknown) => void;

    // 822 obf: bootstrap.bos._cbh
    method_1613: (arg0: unknown, arg1: unknown) => void;

    // 822 obf: bootstrap.bos._cbj
    method_1614: (arg0: unknown) => void;

    // 822 obf: bootstrap.bos._cbk
    method_1615: (arg0: unknown) => void;

    // 822 obf: bootstrap.bos._cbl
    method_1616: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;

    // 822 obf: bootstrap.bos._cbw
    method_1594: (arg0: Float32Array | number[]) => unknown;

    // 822 obf: bootstrap.bos._cbx
    method_1595: () => number;

    // 822 obf: bootstrap.bos._ic
    method_1044: () => boolean;

    // 822 obf: bootstrap.bos._cby
    method_1597: () => boolean;
}

// 822 obf: bootstrap.bos.a
// 822 obf: bootstrap.bos
export const FacingController = (arg0?: {
    // 822 obf: bootstrap._oe
    field_1591: typeof NPCList;
    // 822 obf: bootstrap._cnc
    field_1592: { method_1608: (arg0: undefined) => unknown };
}) => {
    if (arg0 === undefined) {
        throw new Error('778 ');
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

    const method_7848 = (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => {
        const var1_2 = var11;
        var11 = undefined;
        if (var7 !== undefined) {
            let var2: NPCEntity;
            if (var8) {
                var2 = (
                    var1.field_1591.method_1617 as ((arg0: typeof var7) => ReturnType<typeof var1.field_1591.method_1617>) &
                        typeof var1.field_1591.method_1617
                )(var7) as NPCEntity;
            } else {
                var2 = (
                    var1.field_1592.method_1608 as ((arg0: typeof var7) => ReturnType<typeof var1.field_1592.method_1608>) &
                        typeof var1.field_1592.method_1608
                )(var7) as NPCEntity;
            }
            if (var2 === undefined) {
                var7 = undefined;
            } else {
                if (var3 !== FacingMode.field_1584 || var4 !== var7 || var5 !== var8) {
                    var2.method_347(var9);
                    method_7849(arg1, arg2, var9);
                    var3 = FacingMode.field_1584;
                    var4 = var7;
                    var5 = var8;
                }
                return;
            }
        }
        if (var10 !== undefined && !arg3) {
            (method_7849 as ((arg0_2: typeof arg0, arg1: typeof arg2, arg2_2: typeof var10) => void) & typeof method_7849)(
                arg0,
                arg2,
                var10
            );
            var3 = FacingMode.field_1585;
            var10 = undefined;
            return;
        }
        if (var12 !== undefined && !arg3) {
            method_7850(arg2, var12);
            var3 = FacingMode.field_1587;
            var12 = undefined;
            return;
        }
        if (var1_2 !== undefined) {
            method_7850(arg2, var1_2);
            var3 = FacingMode.field_1586;
            return;
        }
    };

    const method_7849 = (arg0: unknown, arg1: unknown, arg2: Float32Array | undefined): void => {
        const var1 = {
            field_1567: arg0,
            field_1565: arg1,
            field_1566: var2,
            field_1568: arg2
        };
        if (var6 === null) {
            var6 = (FacingRotation as ((arg0: typeof var1) => FacingRotation) & typeof FacingRotation)(var1);
        } else {
            (
                var6.method_1599 as ((arg0: typeof var1) =>
                    | {
                          method_1594: (arg0: unknown) => void;
                          method_1595: () => unknown;
                          method_1596: () => number;
                          method_1597: () => boolean;
                          method_1598: (arg0?: number[], arg1?: number[], arg2?: unknown) => Float32Array;
                          rotate: () => Float32Array;
                          method_1044: () => boolean;
                          method_1599: (arg0: {
                              field_1565: unknown;
                              field_1566: number;
                              field_1567: unknown;
                              field_1568: unknown;
                              field_1569: number;
                          }) => unknown;
                      }
                    | undefined) &
                    typeof var6.method_1599
            )(var1);
        }
    };

    const method_7850 = (arg0: unknown, arg1: unknown): void => {
        const var1 = {
            field_1565: arg0,
            field_1566: var2,
            field_1569: arg1
        };
        if (var6 === null) {
            var6 = (FacingRotation as ((arg0: typeof var1) => FacingRotation) & typeof FacingRotation)(var1);
        } else {
            (
                var6.method_1599 as ((arg0: typeof var1) =>
                    | {
                          method_1594: (arg0: unknown) => void;
                          method_1595: () => unknown;
                          method_1596: () => number;
                          method_1597: () => boolean;
                          method_1598: (arg0?: number[], arg1?: number[], arg2?: unknown) => Float32Array;
                          rotate: () => Float32Array;
                          method_1044: () => boolean;
                          method_1599: (arg0: {
                              field_1565: unknown;
                              field_1566: number;
                              field_1567: unknown;
                              field_1568: unknown;
                              field_1569: number;
                          }) => unknown;
                      }
                    | undefined) &
                    typeof var6.method_1599
            )(var1);
        }
    };

    const method_7851 = (arg0: unknown, arg1: unknown) => {
        if (var6 === null) {
            return arg1;
        }
        if (var3 === FacingMode.field_1584) {
            let var1_2: NPCEntity | undefined = undefined;
            if (var8) {
                var1_2 = (
                    var1.field_1591.method_1617 as ((arg0: typeof var7) => ReturnType<typeof var1.field_1591.method_1617>) &
                        typeof var1.field_1591.method_1617
                )(var7);
            } else {
                var1_2 = (
                    var1.field_1592.method_1608 as ((arg0: typeof var7) => ReturnType<typeof var1.field_1592.method_1608>) &
                        typeof var1.field_1592.method_1608
                )(var7) as NPCEntity | undefined;
            }
            if (var1_2 !== undefined) {
                var1_2.method_347(var9);
                return (
                    var6.method_1598 as ((arg0_2: typeof var9, arg1_2: typeof arg0, arg2: typeof arg1) => Float32Array<ArrayBufferLike>) &
                        typeof var6.method_1598
                )(var9, arg0, arg1);
            }
            return (
                var6.method_1598 as ((arg0_2: undefined, arg1_2: typeof arg0, arg2: typeof arg1) => Float32Array<ArrayBufferLike>) &
                    typeof var6.method_1598
            )(undefined, arg0, arg1);
        }
        return var6.rotate();
    };

    const var17: FacingController = {
        // 822 obf: bootstrap.bos._cbb
        method_1609(arg0: number): void {
            var2 = AngleConversion.method_1603(arg0);
        },

        // 822 obf: bootstrap.bos._cbd
        method_1610(): boolean {
            return var3 === FacingMode.field_1584;
        },

        // 822 obf: bootstrap.bos._cbe
        method_1611(arg0: unknown): void {
            var7 = arg0;
            var8 = false;
        },

        // 822 obf: bootstrap.bos._cbf
        method_1612(arg0: unknown): void {
            var7 = arg0;
            var8 = true;
        },

        // 822 obf: bootstrap.bos._cbh
        method_1613(arg0: unknown, arg1: unknown): void {
            (var10 as number[] | unknown[] | undefined) = [arg0, 0, arg1];
        },

        // 822 obf: bootstrap.bos._cbj
        method_1614(arg0: unknown): void {
            var11 = arg0;
        },

        // 822 obf: bootstrap.bos._cbk
        method_1615(arg0: unknown): void {
            var12 = arg0;
        },

        // 822 obf: bootstrap.bos._cbl
        method_1616(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) {
            method_7848(arg0, arg1, arg2, arg3);
            return method_7851(arg1, arg2);
        },

        // 822 obf: bootstrap.bos._cbw
        method_1594(arg0: Float32Array | number[]) {
            if (var6 !== null) {
                var6.method_1594(arg0);
            }
            return arg0;
        },

        // 822 obf: bootstrap.bos._cbx
        method_1595() {
            if (var6 !== null) {
                return var6.method_1595();
            } else {
                return 0;
            }
        },

        // 822 obf: bootstrap.bos._ic
        method_1044(): boolean {
            if (var6 === null) {
                return true;
            }
            return var6.method_1044();
        },

        // 822 obf: bootstrap.bos._cby
        method_1597(): boolean {
            if (var6 === null) {
                return false;
            }
            return var6.method_1597();
        }
    };
    return var17;
};
