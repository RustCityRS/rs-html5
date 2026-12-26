import type { NPCEntity } from '../../../../../client/scene/entities/NPCEntity';
import type { NPCList } from '../../../../../client/scene/NPCList';
import { vec3 } from '../../../../../glMatrix/vec3';
import { AngleConversion } from '../../../../../math/conversion/AngleConversion';
import { FacingMode } from './FacingMode';
import { FacingRotation } from './FacingRotation';

// 854 obf: bootstrap.bdf
export interface FacingController {
    // 854 obf: bootstrap.bdf._cbc
    method_3797: (arg0: number) => void;

    // 854 obf: bootstrap.bdf._cbd
    method_3798: () => boolean;

    // 854 obf: bootstrap.bdf._cbf
    method_3799: (arg0: unknown) => void;

    // 854 obf: bootstrap.bdf._cbh
    method_3800: (arg0: unknown) => void;

    // 854 obf: bootstrap.bdf._cbi
    method_3801: (arg0: unknown, arg1: unknown) => void;

    // 854 obf: bootstrap.bdf._cbk
    method_3802: (arg0: unknown) => void;

    // 854 obf: bootstrap.bdf._cbm
    method_3803: (arg0: unknown) => void;

    // 854 obf: bootstrap.bdf._cbn
    method_3804: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;

    // 854 obf: bootstrap.bdf._cce
    method_3736: (arg0: Float32Array | number[]) => unknown;

    // 854 obf: bootstrap.bdf._ccg
    method_3646: () => number;

    // 854 obf: bootstrap.bdf._ir
    method_789: () => boolean;

    // 854 obf: bootstrap.bdf._cch
    method_3738: () => boolean;
}

// 854 obf: bootstrap.bdf.a
// 854 obf: bootstrap.bdf
export const FacingController = (arg0?: {
    // 854 obf: bootstrap._oi
    field_2341: typeof NPCList;
    // 854 obf: bootstrap._cns
    field_2342: { method_2315: (arg0: undefined) => unknown };
}) => {
    if (arg0 === undefined) {
        throw new Error('1036 ');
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

    const method_8012 = (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => {
        const var1_2 = var11;
        var11 = undefined;
        if (var7 !== undefined) {
            let var2: NPCEntity;
            if (var8) {
                var2 = (
                    var1.field_2341.method_2314 as ((arg0: typeof var7) => ReturnType<typeof var1.field_2341.method_2314>) &
                        typeof var1.field_2341.method_2314
                )(var7) as NPCEntity;
            } else {
                var2 = (
                    var1.field_2342.method_2315 as ((arg0: typeof var7) => ReturnType<typeof var1.field_2342.method_2315>) &
                        typeof var1.field_2342.method_2315
                )(var7) as NPCEntity;
            }
            if (var2 === undefined) {
                var7 = undefined;
            } else {
                if (var3 !== FacingMode.field_2906 || var4 !== var7 || var5 !== var8) {
                    var2.method_828(var9);
                    method_8013(arg1, arg2, var9);
                    var3 = FacingMode.field_2906;
                    var4 = var7;
                    var5 = var8;
                }
                return;
            }
        }
        if (var10 !== undefined && !arg3) {
            (method_8013 as ((arg0_2: typeof arg0, arg1: typeof arg2, arg2_2: typeof var10) => void) & typeof method_8013)(
                arg0,
                arg2,
                var10
            );
            var3 = FacingMode.field_3929;
            var10 = undefined;
            return;
        }
        if (var12 !== undefined && !arg3) {
            method_8014(arg2, var12);
            var3 = FacingMode.field_3931;
            var12 = undefined;
            return;
        }
        if (var1_2 !== undefined) {
            method_8014(arg2, var1_2);
            var3 = FacingMode.field_3930;
            return;
        }
    };

    const method_8013 = (arg0: unknown, arg1: unknown, arg2: Float32Array | undefined): void => {
        const var1 = {
            field_3687: arg0,
            field_3874: arg1,
            field_3875: var2,
            field_3876: arg2
        };
        if (var6 === null) {
            var6 = (FacingRotation as ((arg0: typeof var1) => FacingRotation) & typeof FacingRotation)(var1);
        } else {
            (
                var6.method_3740 as ((arg0: typeof var1) =>
                    | {
                          method_3736: (arg0: unknown) => void;
                          method_3646: () => unknown;
                          method_3737: () => number;
                          method_3738: () => boolean;
                          method_3739: (arg0?: number[], arg1?: number[], arg2?: unknown) => Float32Array;
                          rotate: () => Float32Array;
                          method_789: () => boolean;
                          method_3740: (arg0: {
                              field_3874: unknown;
                              field_3875: number;
                              field_3687: unknown;
                              field_3876: unknown;
                              field_3877: number;
                          }) => unknown;
                      }
                    | undefined) &
                    typeof var6.method_3740
            )(var1);
        }
    };

    const method_8014 = (arg0: unknown, arg1: unknown): void => {
        const var1 = {
            field_3874: arg0,
            field_3875: var2,
            field_3877: arg1
        };
        if (var6 === null) {
            var6 = (FacingRotation as ((arg0: typeof var1) => FacingRotation) & typeof FacingRotation)(var1);
        } else {
            (
                var6.method_3740 as ((arg0: typeof var1) =>
                    | {
                          method_3736: (arg0: unknown) => void;
                          method_3646: () => unknown;
                          method_3737: () => number;
                          method_3738: () => boolean;
                          method_3739: (arg0?: number[], arg1?: number[], arg2?: unknown) => Float32Array;
                          rotate: () => Float32Array;
                          method_789: () => boolean;
                          method_3740: (arg0: {
                              field_3874: unknown;
                              field_3875: number;
                              field_3687: unknown;
                              field_3876: unknown;
                              field_3877: number;
                          }) => unknown;
                      }
                    | undefined) &
                    typeof var6.method_3740
            )(var1);
        }
    };

    const method_8015 = (arg0: unknown, arg1: unknown) => {
        if (var6 === null) {
            return arg1;
        }
        if (var3 === FacingMode.field_2906) {
            let var1_2: NPCEntity | undefined = undefined;
            if (var8) {
                var1_2 = (
                    var1.field_2341.method_2314 as ((arg0: typeof var7) => ReturnType<typeof var1.field_2341.method_2314>) &
                        typeof var1.field_2341.method_2314
                )(var7);
            } else {
                var1_2 = (
                    var1.field_2342.method_2315 as ((arg0: typeof var7) => ReturnType<typeof var1.field_2342.method_2315>) &
                        typeof var1.field_2342.method_2315
                )(var7) as NPCEntity | undefined;
            }
            if (var1_2 !== undefined) {
                var1_2.method_828(var9);
                return (
                    var6.method_3739 as ((arg0_2: typeof var9, arg1_2: typeof arg0, arg2: typeof arg1) => Float32Array<ArrayBufferLike>) &
                        typeof var6.method_3739
                )(var9, arg0, arg1);
            }
            return (
                var6.method_3739 as ((arg0_2: undefined, arg1_2: typeof arg0, arg2: typeof arg1) => Float32Array<ArrayBufferLike>) &
                    typeof var6.method_3739
            )(undefined, arg0, arg1);
        }
        return var6.rotate();
    };

    const var17: FacingController = {
        // 854 obf: bootstrap.bdf._cbc
        method_3797(arg0: number): void {
            var2 = AngleConversion.method_1848(arg0);
        },

        // 854 obf: bootstrap.bdf._cbd
        method_3798(): boolean {
            return var3 === FacingMode.field_2906;
        },

        // 854 obf: bootstrap.bdf._cbf
        method_3799(arg0: unknown): void {
            var7 = arg0;
            var8 = false;
        },

        // 854 obf: bootstrap.bdf._cbh
        method_3800(arg0: unknown): void {
            var7 = arg0;
            var8 = true;
        },

        // 854 obf: bootstrap.bdf._cbi
        method_3801(arg0: unknown, arg1: unknown): void {
            (var10 as number[] | unknown[] | undefined) = [arg0, 0, arg1];
        },

        // 854 obf: bootstrap.bdf._cbk
        method_3802(arg0: unknown): void {
            var11 = arg0;
        },

        // 854 obf: bootstrap.bdf._cbm
        method_3803(arg0: unknown): void {
            var12 = arg0;
        },

        // 854 obf: bootstrap.bdf._cbn
        method_3804(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) {
            method_8012(arg0, arg1, arg2, arg3);
            return method_8015(arg1, arg2);
        },

        // 854 obf: bootstrap.bdf._cce
        method_3736(arg0: Float32Array | number[]) {
            if (var6 !== null) {
                var6.method_3736(arg0);
            }
            return arg0;
        },

        // 854 obf: bootstrap.bdf._ccg
        method_3646() {
            if (var6 !== null) {
                return var6.method_3646();
            } else {
                return 0;
            }
        },

        // 854 obf: bootstrap.bdf._ir
        method_789(): boolean {
            if (var6 === null) {
                return true;
            }
            return var6.method_789();
        },

        // 854 obf: bootstrap.bdf._cch
        method_3738(): boolean {
            if (var6 === null) {
                return false;
            }
            return var6.method_3738();
        }
    };
    return var17;
};
