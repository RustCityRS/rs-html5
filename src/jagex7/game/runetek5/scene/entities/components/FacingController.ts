import type { NPCEntity } from '../../../../../client/scene/entities/NPCEntity';
import type { NPCList } from '../../../../../client/scene/NPCList';
import { vec3 } from '../../../../../glMatrix/vec3';
import { AngleConversion } from '../../../../../math/conversion/AngleConversion';
import { FacingMode } from './FacingMode';
import { FacingRotation } from './FacingRotation';

// 783 obf: bootstrap.tu
export interface FacingController {
    // 783 obf: bootstrap.tu._cao
    method_2335: (arg0: number) => void;

    // 783 obf: bootstrap.tu._cap
    method_2336: () => boolean;

    // 783 obf: bootstrap.tu._car
    method_2337: (arg0: unknown) => void;

    // 783 obf: bootstrap.tu._cau
    method_2338: (arg0: unknown) => void;

    // 783 obf: bootstrap.tu._cav
    method_2339: (arg0: unknown, arg1: unknown) => void;

    // 783 obf: bootstrap.tu._caw
    method_2340: (arg0: unknown) => void;

    // 783 obf: bootstrap.tu._cay
    method_2341: (arg0: unknown) => void;

    // 783 obf: bootstrap.tu._cba
    method_2342: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;

    // 783 obf: bootstrap.tu._cbm
    method_2329: (arg0: Float32Array | number[]) => unknown;

    // 783 obf: bootstrap.tu._cbn
    method_2330: () => number;

    // 783 obf: bootstrap.tu._hy
    method_1350: () => boolean;

    // 783 obf: bootstrap.tu._cbp
    method_2332: () => boolean;
}

// 783 obf: bootstrap.tu.a
// 783 obf: bootstrap.tu
export const FacingController = (arg0?: {
    // 783 obf: bootstrap._od
    field_2701: typeof NPCList;
    // 783 obf: bootstrap._clx
    field_2702: { method_1748: (arg0: undefined) => unknown };
}) => {
    if (arg0 === undefined) {
        throw new Error('945 ');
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

    const method_7583 = (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => {
        const var1_2 = var11;
        var11 = undefined;
        if (var7 !== undefined) {
            let var2: NPCEntity;
            if (var8) {
                var2 = (
                    var1.field_2701.method_2343 as ((arg0: typeof var7) => ReturnType<typeof var1.field_2701.method_2343>) &
                        typeof var1.field_2701.method_2343
                )(var7) as NPCEntity;
            } else {
                var2 = (
                    var1.field_2702.method_1748 as ((arg0: typeof var7) => ReturnType<typeof var1.field_2702.method_1748>) &
                        typeof var1.field_2702.method_1748
                )(var7) as NPCEntity;
            }
            if (var2 === undefined) {
                var7 = undefined;
            } else {
                if (var3 !== FacingMode.field_384 || var4 !== var7 || var5 !== var8) {
                    var2.method_745(var9);
                    method_7584(arg1, arg2, var9);
                    var3 = FacingMode.field_384;
                    var4 = var7;
                    var5 = var8;
                }
                return;
            }
        }
        if (var10 !== undefined && !arg3) {
            (method_7584 as ((arg0_2: typeof arg0, arg1: typeof arg2, arg2_2: typeof var10) => void) & typeof method_7584)(
                arg0,
                arg2,
                var10
            );
            var3 = FacingMode.field_2827;
            var10 = undefined;
            return;
        }
        if (var12 !== undefined && !arg3) {
            method_7585(arg2, var12);
            var3 = FacingMode.field_2829;
            var12 = undefined;
            return;
        }
        if (var1_2 !== undefined) {
            method_7585(arg2, var1_2);
            var3 = FacingMode.field_2828;
            return;
        }
    };

    const method_7584 = (arg0: unknown, arg1: unknown, arg2: Float32Array | undefined): void => {
        const var1 = {
            field_2832: arg0,
            field_2830: arg1,
            field_2831: var2,
            field_2833: arg2
        };
        if (var6 === null) {
            var6 = (FacingRotation as ((arg0: typeof var1) => FacingRotation) & typeof FacingRotation)(var1);
        } else {
            (
                var6.method_2334 as ((arg0: typeof var1) =>
                    | {
                          method_2329: (arg0: unknown) => void;
                          method_2330: () => unknown;
                          method_2331: () => number;
                          method_2332: () => boolean;
                          method_2333: (arg0?: number[], arg1?: number[], arg2?: unknown) => Float32Array;
                          rotate: () => Float32Array;
                          method_1350: () => boolean;
                          method_2334: (arg0: {
                              field_2830: unknown;
                              field_2831: number;
                              field_2832: unknown;
                              field_2833: unknown;
                              field_2834: number;
                          }) => unknown;
                      }
                    | undefined) &
                    typeof var6.method_2334
            )(var1);
        }
    };

    const method_7585 = (arg0: unknown, arg1: unknown): void => {
        const var1 = {
            field_2830: arg0,
            field_2831: var2,
            field_2834: arg1
        };
        if (var6 === null) {
            var6 = (FacingRotation as ((arg0: typeof var1) => FacingRotation) & typeof FacingRotation)(var1);
        } else {
            (
                var6.method_2334 as ((arg0: typeof var1) =>
                    | {
                          method_2329: (arg0: unknown) => void;
                          method_2330: () => unknown;
                          method_2331: () => number;
                          method_2332: () => boolean;
                          method_2333: (arg0?: number[], arg1?: number[], arg2?: unknown) => Float32Array;
                          rotate: () => Float32Array;
                          method_1350: () => boolean;
                          method_2334: (arg0: {
                              field_2830: unknown;
                              field_2831: number;
                              field_2832: unknown;
                              field_2833: unknown;
                              field_2834: number;
                          }) => unknown;
                      }
                    | undefined) &
                    typeof var6.method_2334
            )(var1);
        }
    };

    const method_7586 = (arg0: unknown, arg1: unknown) => {
        if (var6 === null) {
            return arg1;
        }
        if (var3 === FacingMode.field_384) {
            let var1_2: NPCEntity | undefined = undefined;
            if (var8) {
                var1_2 = (
                    var1.field_2701.method_2343 as ((arg0: typeof var7) => ReturnType<typeof var1.field_2701.method_2343>) &
                        typeof var1.field_2701.method_2343
                )(var7);
            } else {
                var1_2 = (
                    var1.field_2702.method_1748 as ((arg0: typeof var7) => ReturnType<typeof var1.field_2702.method_1748>) &
                        typeof var1.field_2702.method_1748
                )(var7) as NPCEntity | undefined;
            }
            if (var1_2 !== undefined) {
                var1_2.method_745(var9);
                return (
                    var6.method_2333 as ((arg0_2: typeof var9, arg1_2: typeof arg0, arg2: typeof arg1) => Float32Array<ArrayBufferLike>) &
                        typeof var6.method_2333
                )(var9, arg0, arg1);
            }
            return (
                var6.method_2333 as ((arg0_2: undefined, arg1_2: typeof arg0, arg2: typeof arg1) => Float32Array<ArrayBufferLike>) &
                    typeof var6.method_2333
            )(undefined, arg0, arg1);
        }
        return var6.rotate();
    };

    const var17: FacingController = {
        // 783 obf: bootstrap.tu._cao
        method_2335(arg0: number): void {
            var2 = AngleConversion.method_1326(arg0);
        },

        // 783 obf: bootstrap.tu._cap
        method_2336(): boolean {
            return var3 === FacingMode.field_384;
        },

        // 783 obf: bootstrap.tu._car
        method_2337(arg0: unknown): void {
            var7 = arg0;
            var8 = false;
        },

        // 783 obf: bootstrap.tu._cau
        method_2338(arg0: unknown): void {
            var7 = arg0;
            var8 = true;
        },

        // 783 obf: bootstrap.tu._cav
        method_2339(arg0: unknown, arg1: unknown): void {
            (var10 as number[] | unknown[] | undefined) = [arg0, 0, arg1];
        },

        // 783 obf: bootstrap.tu._caw
        method_2340(arg0: unknown): void {
            var11 = arg0;
        },

        // 783 obf: bootstrap.tu._cay
        method_2341(arg0: unknown): void {
            var12 = arg0;
        },

        // 783 obf: bootstrap.tu._cba
        method_2342(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) {
            method_7583(arg0, arg1, arg2, arg3);
            return method_7586(arg1, arg2);
        },

        // 783 obf: bootstrap.tu._cbm
        method_2329(arg0: Float32Array | number[]) {
            if (var6 !== null) {
                var6.method_2329(arg0);
            }
            return arg0;
        },

        // 783 obf: bootstrap.tu._cbn
        method_2330() {
            if (var6 !== null) {
                return var6.method_2330();
            } else {
                return 0;
            }
        },

        // 783 obf: bootstrap.tu._hy
        method_1350(): boolean {
            if (var6 === null) {
                return true;
            }
            return var6.method_1350();
        },

        // 783 obf: bootstrap.tu._cbp
        method_2332(): boolean {
            if (var6 === null) {
                return false;
            }
            return var6.method_2332();
        }
    };
    return var17;
};
