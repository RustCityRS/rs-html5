import type { NPCEntity } from '../../../../../client/scene/entities/NPCEntity';
import type { NPCList } from '../../../../../client/scene/NPCList';
import { vec3 } from '../../../../../glMatrix/vec3';
import { AngleConversion } from '../../../../../math/conversion/AngleConversion';
import { FacingMode } from './FacingMode';
import { FacingRotation } from './FacingRotation';

// 831 obf: bootstrap.blo
export interface FacingController {
    // 831 obf: bootstrap.blo._ccb
    method_1691: (arg0: number) => void;

    // 831 obf: bootstrap.blo._ccd
    method_1692: () => boolean;

    // 831 obf: bootstrap.blo._cce
    method_1693: (arg0: unknown) => void;

    // 831 obf: bootstrap.blo._ccf
    method_1694: (arg0: unknown) => void;

    // 831 obf: bootstrap.blo._ccg
    method_1695: (arg0: unknown, arg1: unknown) => void;

    // 831 obf: bootstrap.blo._cci
    method_1696: (arg0: unknown) => void;

    // 831 obf: bootstrap.blo._cck
    method_1697: (arg0: unknown) => void;

    // 831 obf: bootstrap.blo._ccl
    method_1698: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;

    // 831 obf: bootstrap.blo._cda
    method_1684: (arg0: Float32Array | number[]) => unknown;

    // 831 obf: bootstrap.blo._cdb
    method_1685: () => number;

    // 831 obf: bootstrap.blo._ie
    method_1083: () => boolean;

    // 831 obf: bootstrap.blo._cdc
    method_1687: () => boolean;
}

// 831 obf: bootstrap.blo.a
// 831 obf: bootstrap.blo
export const FacingController = (arg0?: {
    // 831 obf: bootstrap._om
    field_2177: typeof NPCList;
    // 831 obf: bootstrap._cnv
    field_2178: { method_1690: (arg0: undefined) => unknown };
}) => {
    if (arg0 === undefined) {
        throw new Error('41 ');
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

    const method_7812 = (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => {
        const var1_2 = var11;
        var11 = undefined;
        if (var7 !== undefined) {
            let var2: NPCEntity;
            if (var8) {
                var2 = (
                    var1.field_2177.method_1699 as ((arg0: typeof var7) => ReturnType<typeof var1.field_2177.method_1699>) &
                        typeof var1.field_2177.method_1699
                )(var7) as NPCEntity;
            } else {
                var2 = (
                    var1.field_2178.method_1690 as ((arg0: typeof var7) => ReturnType<typeof var1.field_2178.method_1690>) &
                        typeof var1.field_2178.method_1690
                )(var7) as NPCEntity;
            }
            if (var2 === undefined) {
                var7 = undefined;
            } else {
                if (var3 !== FacingMode.field_2130 || var4 !== var7 || var5 !== var8) {
                    var2.method_942(var9);
                    method_7813(arg1, arg2, var9);
                    var3 = FacingMode.field_2130;
                    var4 = var7;
                    var5 = var8;
                }
                return;
            }
        }
        if (var10 !== undefined && !arg3) {
            (method_7813 as ((arg0_2: typeof arg0, arg1: typeof arg2, arg2_2: typeof var10) => void) & typeof method_7813)(
                arg0,
                arg2,
                var10
            );
            var3 = FacingMode.field_2131;
            var10 = undefined;
            return;
        }
        if (var12 !== undefined && !arg3) {
            method_7814(arg2, var12);
            var3 = FacingMode.field_2133;
            var12 = undefined;
            return;
        }
        if (var1_2 !== undefined) {
            method_7814(arg2, var1_2);
            var3 = FacingMode.field_2132;
            return;
        }
    };

    const method_7813 = (arg0: unknown, arg1: unknown, arg2: Float32Array | undefined): void => {
        const var1 = {
            field_2174: arg0,
            field_2172: arg1,
            field_2173: var2,
            field_2175: arg2
        };
        if (var6 === null) {
            var6 = (FacingRotation as ((arg0: typeof var1) => FacingRotation) & typeof FacingRotation)(var1);
        } else {
            (
                var6.method_1689 as ((arg0: typeof var1) =>
                    | {
                          method_1684: (arg0: unknown) => void;
                          method_1685: () => unknown;
                          method_1686: () => number;
                          method_1687: () => boolean;
                          method_1688: (arg0?: number[], arg1?: number[], arg2?: unknown) => Float32Array;
                          rotate: () => Float32Array;
                          method_1083: () => boolean;
                          method_1689: (arg0: {
                              field_2172: unknown;
                              field_2173: number;
                              field_2174: unknown;
                              field_2175: unknown;
                              field_2176: number;
                          }) => unknown;
                      }
                    | undefined) &
                    typeof var6.method_1689
            )(var1);
        }
    };

    const method_7814 = (arg0: unknown, arg1: unknown): void => {
        const var1 = {
            field_2172: arg0,
            field_2173: var2,
            field_2176: arg1
        };
        if (var6 === null) {
            var6 = (FacingRotation as ((arg0: typeof var1) => FacingRotation) & typeof FacingRotation)(var1);
        } else {
            (
                var6.method_1689 as ((arg0: typeof var1) =>
                    | {
                          method_1684: (arg0: unknown) => void;
                          method_1685: () => unknown;
                          method_1686: () => number;
                          method_1687: () => boolean;
                          method_1688: (arg0?: number[], arg1?: number[], arg2?: unknown) => Float32Array;
                          rotate: () => Float32Array;
                          method_1083: () => boolean;
                          method_1689: (arg0: {
                              field_2172: unknown;
                              field_2173: number;
                              field_2174: unknown;
                              field_2175: unknown;
                              field_2176: number;
                          }) => unknown;
                      }
                    | undefined) &
                    typeof var6.method_1689
            )(var1);
        }
    };

    const method_7815 = (arg0: unknown, arg1: unknown) => {
        if (var6 === null) {
            return arg1;
        }
        if (var3 === FacingMode.field_2130) {
            let var1_2: NPCEntity | undefined = undefined;
            if (var8) {
                var1_2 = (
                    var1.field_2177.method_1699 as ((arg0: typeof var7) => ReturnType<typeof var1.field_2177.method_1699>) &
                        typeof var1.field_2177.method_1699
                )(var7);
            } else {
                var1_2 = (
                    var1.field_2178.method_1690 as ((arg0: typeof var7) => ReturnType<typeof var1.field_2178.method_1690>) &
                        typeof var1.field_2178.method_1690
                )(var7) as NPCEntity | undefined;
            }
            if (var1_2 !== undefined) {
                var1_2.method_942(var9);
                return (
                    var6.method_1688 as ((arg0_2: typeof var9, arg1_2: typeof arg0, arg2: typeof arg1) => Float32Array<ArrayBufferLike>) &
                        typeof var6.method_1688
                )(var9, arg0, arg1);
            }
            return (
                var6.method_1688 as ((arg0_2: undefined, arg1_2: typeof arg0, arg2: typeof arg1) => Float32Array<ArrayBufferLike>) &
                    typeof var6.method_1688
            )(undefined, arg0, arg1);
        }
        return var6.rotate();
    };

    const var17: FacingController = {
        // 831 obf: bootstrap.blo._ccb
        method_1691(arg0: number): void {
            var2 = AngleConversion.method_1630(arg0);
        },

        // 831 obf: bootstrap.blo._ccd
        method_1692(): boolean {
            return var3 === FacingMode.field_2130;
        },

        // 831 obf: bootstrap.blo._cce
        method_1693(arg0: unknown): void {
            var7 = arg0;
            var8 = false;
        },

        // 831 obf: bootstrap.blo._ccf
        method_1694(arg0: unknown): void {
            var7 = arg0;
            var8 = true;
        },

        // 831 obf: bootstrap.blo._ccg
        method_1695(arg0: unknown, arg1: unknown): void {
            (var10 as number[] | unknown[] | undefined) = [arg0, 0, arg1];
        },

        // 831 obf: bootstrap.blo._cci
        method_1696(arg0: unknown): void {
            var11 = arg0;
        },

        // 831 obf: bootstrap.blo._cck
        method_1697(arg0: unknown): void {
            var12 = arg0;
        },

        // 831 obf: bootstrap.blo._ccl
        method_1698(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) {
            method_7812(arg0, arg1, arg2, arg3);
            return method_7815(arg1, arg2);
        },

        // 831 obf: bootstrap.blo._cda
        method_1684(arg0: Float32Array | number[]) {
            if (var6 !== null) {
                var6.method_1684(arg0);
            }
            return arg0;
        },

        // 831 obf: bootstrap.blo._cdb
        method_1685() {
            if (var6 !== null) {
                return var6.method_1685();
            } else {
                return 0;
            }
        },

        // 831 obf: bootstrap.blo._ie
        method_1083(): boolean {
            if (var6 === null) {
                return true;
            }
            return var6.method_1083();
        },

        // 831 obf: bootstrap.blo._cdc
        method_1687(): boolean {
            if (var6 === null) {
                return false;
            }
            return var6.method_1687();
        }
    };
    return var17;
};
