import type { NPCEntity } from '../../../../../client/scene/entities/NPCEntity';
import type { NPCList } from '../../../../../client/scene/NPCList';
import { vec3 } from '../../../../../glMatrix/vec3';
import { AngleConversion } from '../../../../../math/conversion/AngleConversion';
import { FacingMode } from './FacingMode';
import { FacingRotation } from './FacingRotation';

// 855 obf: bootstrap.bkj
export interface FacingController {
    // 855 obf: bootstrap.bkj._caq
    method_2949: (arg0: number) => void;

    // 855 obf: bootstrap.bkj._car
    method_2950: () => boolean;

    // 855 obf: bootstrap.bkj._cau
    method_2951: (arg0: unknown) => void;

    // 855 obf: bootstrap.bkj._cav
    method_2952: (arg0: unknown) => void;

    // 855 obf: bootstrap.bkj._caw
    method_2953: (arg0: unknown, arg1: unknown) => void;

    // 855 obf: bootstrap.bkj._cay
    method_2954: (arg0: unknown) => void;

    // 855 obf: bootstrap.bkj._cba
    method_2955: (arg0: unknown) => void;

    // 855 obf: bootstrap.bkj._cbb
    method_2956: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;

    // 855 obf: bootstrap.bkj._cbs
    method_2928: (arg0: Float32Array | number[]) => unknown;

    // 855 obf: bootstrap.bkj._cbu
    method_2517: () => number;

    // 855 obf: bootstrap.bkj._ic
    method_1053: () => boolean;

    // 855 obf: bootstrap.bkj._cbv
    method_2930: () => boolean;
}

// 855 obf: bootstrap.bkj.a
// 855 obf: bootstrap.bkj
export const FacingController = (arg0?: {
    // 855 obf: bootstrap._ol
    field_2318: typeof NPCList;
    // 855 obf: bootstrap._cmw
    field_1583: { method_1150: (arg0: undefined) => unknown };
}) => {
    if (arg0 === undefined) {
        throw new Error('827 ');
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

    const method_7872 = (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => {
        const var1_2 = var11;
        var11 = undefined;
        if (var7 !== undefined) {
            let var2: NPCEntity;
            if (var8) {
                var2 = (
                    var1.field_2318.method_2010 as ((arg0: typeof var7) => ReturnType<typeof var1.field_2318.method_2010>) &
                        typeof var1.field_2318.method_2010
                )(var7) as NPCEntity;
            } else {
                var2 = (
                    var1.field_1583.method_1150 as ((arg0: typeof var7) => ReturnType<typeof var1.field_1583.method_1150>) &
                        typeof var1.field_1583.method_1150
                )(var7) as NPCEntity;
            }
            if (var2 === undefined) {
                var7 = undefined;
            } else {
                if (var3 !== FacingMode.field_2308 || var4 !== var7 || var5 !== var8) {
                    var2.method_229(var9);
                    method_7873(arg1, arg2, var9);
                    var3 = FacingMode.field_2308;
                    var4 = var7;
                    var5 = var8;
                }
                return;
            }
        }
        if (var10 !== undefined && !arg3) {
            (method_7873 as ((arg0_2: typeof arg0, arg1: typeof arg2, arg2_2: typeof var10) => void) & typeof method_7873)(
                arg0,
                arg2,
                var10
            );
            var3 = FacingMode.field_3184;
            var10 = undefined;
            return;
        }
        if (var12 !== undefined && !arg3) {
            method_7874(arg2, var12);
            var3 = FacingMode.field_3186;
            var12 = undefined;
            return;
        }
        if (var1_2 !== undefined) {
            method_7874(arg2, var1_2);
            var3 = FacingMode.field_3185;
            return;
        }
    };

    const method_7873 = (arg0: unknown, arg1: unknown, arg2: Float32Array | undefined): void => {
        const var1 = {
            field_2437: arg0,
            field_3169: arg1,
            field_3170: var2,
            field_3171: arg2
        };
        if (var6 === null) {
            var6 = (FacingRotation as ((arg0: typeof var1) => FacingRotation) & typeof FacingRotation)(var1);
        } else {
            (
                var6.method_2932 as ((arg0: typeof var1) =>
                    | {
                          method_2928: (arg0: unknown) => void;
                          method_2517: () => unknown;
                          method_2929: () => number;
                          method_2930: () => boolean;
                          method_2931: (arg0?: number[], arg1?: number[], arg2?: unknown) => Float32Array;
                          rotate: () => Float32Array;
                          method_1053: () => boolean;
                          method_2932: (arg0: {
                              field_3169: unknown;
                              field_3170: number;
                              field_2437: unknown;
                              field_3171: unknown;
                              field_3172: number;
                          }) => unknown;
                      }
                    | undefined) &
                    typeof var6.method_2932
            )(var1);
        }
    };

    const method_7874 = (arg0: unknown, arg1: unknown): void => {
        const var1 = {
            field_3169: arg0,
            field_3170: var2,
            field_3172: arg1
        };
        if (var6 === null) {
            var6 = (FacingRotation as ((arg0: typeof var1) => FacingRotation) & typeof FacingRotation)(var1);
        } else {
            (
                var6.method_2932 as ((arg0: typeof var1) =>
                    | {
                          method_2928: (arg0: unknown) => void;
                          method_2517: () => unknown;
                          method_2929: () => number;
                          method_2930: () => boolean;
                          method_2931: (arg0?: number[], arg1?: number[], arg2?: unknown) => Float32Array;
                          rotate: () => Float32Array;
                          method_1053: () => boolean;
                          method_2932: (arg0: {
                              field_3169: unknown;
                              field_3170: number;
                              field_2437: unknown;
                              field_3171: unknown;
                              field_3172: number;
                          }) => unknown;
                      }
                    | undefined) &
                    typeof var6.method_2932
            )(var1);
        }
    };

    const method_7875 = (arg0: unknown, arg1: unknown) => {
        if (var6 === null) {
            return arg1;
        }
        if (var3 === FacingMode.field_2308) {
            let var1_2: NPCEntity | undefined = undefined;
            if (var8) {
                var1_2 = (
                    var1.field_2318.method_2010 as ((arg0: typeof var7) => ReturnType<typeof var1.field_2318.method_2010>) &
                        typeof var1.field_2318.method_2010
                )(var7);
            } else {
                var1_2 = (
                    var1.field_1583.method_1150 as ((arg0: typeof var7) => ReturnType<typeof var1.field_1583.method_1150>) &
                        typeof var1.field_1583.method_1150
                )(var7) as NPCEntity | undefined;
            }
            if (var1_2 !== undefined) {
                var1_2.method_229(var9);
                return (
                    var6.method_2931 as ((arg0_2: typeof var9, arg1_2: typeof arg0, arg2: typeof arg1) => Float32Array<ArrayBufferLike>) &
                        typeof var6.method_2931
                )(var9, arg0, arg1);
            }
            return (
                var6.method_2931 as ((arg0_2: undefined, arg1_2: typeof arg0, arg2: typeof arg1) => Float32Array<ArrayBufferLike>) &
                    typeof var6.method_2931
            )(undefined, arg0, arg1);
        }
        return var6.rotate();
    };

    const var17: FacingController = {
        // 855 obf: bootstrap.bkj._caq
        method_2949(arg0: number): void {
            var2 = AngleConversion.method_311(arg0);
        },

        // 855 obf: bootstrap.bkj._car
        method_2950(): boolean {
            return var3 === FacingMode.field_2308;
        },

        // 855 obf: bootstrap.bkj._cau
        method_2951(arg0: unknown): void {
            var7 = arg0;
            var8 = false;
        },

        // 855 obf: bootstrap.bkj._cav
        method_2952(arg0: unknown): void {
            var7 = arg0;
            var8 = true;
        },

        // 855 obf: bootstrap.bkj._caw
        method_2953(arg0: unknown, arg1: unknown): void {
            (var10 as number[] | unknown[] | undefined) = [arg0, 0, arg1];
        },

        // 855 obf: bootstrap.bkj._cay
        method_2954(arg0: unknown): void {
            var11 = arg0;
        },

        // 855 obf: bootstrap.bkj._cba
        method_2955(arg0: unknown): void {
            var12 = arg0;
        },

        // 855 obf: bootstrap.bkj._cbb
        method_2956(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) {
            method_7872(arg0, arg1, arg2, arg3);
            return method_7875(arg1, arg2);
        },

        // 855 obf: bootstrap.bkj._cbs
        method_2928(arg0: Float32Array | number[]) {
            if (var6 !== null) {
                var6.method_2928(arg0);
            }
            return arg0;
        },

        // 855 obf: bootstrap.bkj._cbu
        method_2517() {
            if (var6 !== null) {
                return var6.method_2517();
            } else {
                return 0;
            }
        },

        // 855 obf: bootstrap.bkj._ic
        method_1053(): boolean {
            if (var6 === null) {
                return true;
            }
            return var6.method_1053();
        },

        // 855 obf: bootstrap.bkj._cbv
        method_2930(): boolean {
            if (var6 === null) {
                return false;
            }
            return var6.method_2930();
        }
    };
    return var17;
};
