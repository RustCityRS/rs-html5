import type { NPCEntity } from '../../../../../client/scene/entities/NPCEntity';
import type { NPCList } from '../../../../../client/scene/NPCList';
import { vec3 } from '../../../../../glMatrix/vec3';
import { AngleConversion } from '../../../../../math/conversion/AngleConversion';
import { FacingMode } from './FacingMode';
import { FacingRotation } from './FacingRotation';

// 780 obf: bootstrap.bou
export interface FacingController {
    // 780 obf: bootstrap.bou._cay
    method_1832: (arg0: number) => void;

    // 780 obf: bootstrap.bou._cba
    method_1833: () => boolean;

    // 780 obf: bootstrap.bou._cbc
    method_1834: (arg0: unknown) => void;

    // 780 obf: bootstrap.bou._cbd
    method_1835: (arg0: unknown) => void;

    // 780 obf: bootstrap.bou._cbf
    method_1836: (arg0: unknown, arg1: unknown) => void;

    // 780 obf: bootstrap.bou._cbg
    method_1837: (arg0: unknown) => void;

    // 780 obf: bootstrap.bou._cbh
    method_1838: (arg0: unknown) => void;

    // 780 obf: bootstrap.bou._cbj
    method_1839: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;

    // 780 obf: bootstrap.bou._cbz
    method_1826: (arg0: Float32Array | number[]) => unknown;

    // 780 obf: bootstrap.bou._ccb
    method_1827: () => number;

    // 780 obf: bootstrap.bou._hu
    method_1139: () => boolean;

    // 780 obf: bootstrap.bou._ccc
    method_1829: () => boolean;
}

// 780 obf: bootstrap.bou.a
// 780 obf: bootstrap.bou
export const FacingController = (arg0?: {
    // 780 obf: bootstrap._nv
    field_1461: typeof NPCList;
    // 780 obf: bootstrap._cmm
    field_1460: { method_1481: (arg0: undefined) => unknown };
}) => {
    if (arg0 === undefined) {
        throw new Error('669 ');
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

    const method_7558 = (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => {
        const var1_2 = var11;
        var11 = undefined;
        if (var7 !== undefined) {
            let var2: NPCEntity;
            if (var8) {
                var2 = (
                    var1.field_1461.method_1482 as ((arg0: typeof var7) => ReturnType<typeof var1.field_1461.method_1482>) &
                        typeof var1.field_1461.method_1482
                )(var7) as NPCEntity;
            } else {
                var2 = (
                    var1.field_1460.method_1481 as ((arg0: typeof var7) => ReturnType<typeof var1.field_1460.method_1481>) &
                        typeof var1.field_1460.method_1481
                )(var7) as NPCEntity;
            }
            if (var2 === undefined) {
                var7 = undefined;
            } else {
                if (var3 !== FacingMode.field_2321 || var4 !== var7 || var5 !== var8) {
                    var2.method_842(var9);
                    method_7559(arg1, arg2, var9);
                    var3 = FacingMode.field_2321;
                    var4 = var7;
                    var5 = var8;
                }
                return;
            }
        }
        if (var10 !== undefined && !arg3) {
            (method_7559 as ((arg0_2: typeof arg0, arg1: typeof arg2, arg2_2: typeof var10) => void) & typeof method_7559)(
                arg0,
                arg2,
                var10
            );
            var3 = FacingMode.field_2322;
            var10 = undefined;
            return;
        }
        if (var12 !== undefined && !arg3) {
            method_7560(arg2, var12);
            var3 = FacingMode.field_2324;
            var12 = undefined;
            return;
        }
        if (var1_2 !== undefined) {
            method_7560(arg2, var1_2);
            var3 = FacingMode.field_2323;
            return;
        }
    };

    const method_7559 = (arg0: unknown, arg1: unknown, arg2: Float32Array | undefined): void => {
        const var1 = {
            field_2330: arg0,
            field_2328: arg1,
            field_2329: var2,
            field_2331: arg2
        };
        if (var6 === null) {
            var6 = (FacingRotation as ((arg0: typeof var1) => FacingRotation) & typeof FacingRotation)(var1);
        } else {
            (
                var6.method_1831 as ((arg0: typeof var1) =>
                    | {
                          method_1826: (arg0: unknown) => void;
                          method_1827: () => unknown;
                          method_1828: () => number;
                          method_1829: () => boolean;
                          method_1830: (arg0?: number[], arg1?: number[], arg2?: unknown) => Float32Array;
                          rotate: () => Float32Array;
                          method_1139: () => boolean;
                          method_1831: (arg0: {
                              field_2328: unknown;
                              field_2329: number;
                              field_2330: unknown;
                              field_2331: unknown;
                              field_2332: number;
                          }) => unknown;
                      }
                    | undefined) &
                    typeof var6.method_1831
            )(var1);
        }
    };

    const method_7560 = (arg0: unknown, arg1: unknown): void => {
        const var1 = {
            field_2328: arg0,
            field_2329: var2,
            field_2332: arg1
        };
        if (var6 === null) {
            var6 = (FacingRotation as ((arg0: typeof var1) => FacingRotation) & typeof FacingRotation)(var1);
        } else {
            (
                var6.method_1831 as ((arg0: typeof var1) =>
                    | {
                          method_1826: (arg0: unknown) => void;
                          method_1827: () => unknown;
                          method_1828: () => number;
                          method_1829: () => boolean;
                          method_1830: (arg0?: number[], arg1?: number[], arg2?: unknown) => Float32Array;
                          rotate: () => Float32Array;
                          method_1139: () => boolean;
                          method_1831: (arg0: {
                              field_2328: unknown;
                              field_2329: number;
                              field_2330: unknown;
                              field_2331: unknown;
                              field_2332: number;
                          }) => unknown;
                      }
                    | undefined) &
                    typeof var6.method_1831
            )(var1);
        }
    };

    const method_7561 = (arg0: unknown, arg1: unknown) => {
        if (var6 === null) {
            return arg1;
        }
        if (var3 === FacingMode.field_2321) {
            let var1_2: NPCEntity | undefined = undefined;
            if (var8) {
                var1_2 = (
                    var1.field_1461.method_1482 as ((arg0: typeof var7) => ReturnType<typeof var1.field_1461.method_1482>) &
                        typeof var1.field_1461.method_1482
                )(var7);
            } else {
                var1_2 = (
                    var1.field_1460.method_1481 as ((arg0: typeof var7) => ReturnType<typeof var1.field_1460.method_1481>) &
                        typeof var1.field_1460.method_1481
                )(var7) as NPCEntity | undefined;
            }
            if (var1_2 !== undefined) {
                var1_2.method_842(var9);
                return (
                    var6.method_1830 as ((arg0_2: typeof var9, arg1_2: typeof arg0, arg2: typeof arg1) => Float32Array<ArrayBufferLike>) &
                        typeof var6.method_1830
                )(var9, arg0, arg1);
            }
            return (
                var6.method_1830 as ((arg0_2: undefined, arg1_2: typeof arg0, arg2: typeof arg1) => Float32Array<ArrayBufferLike>) &
                    typeof var6.method_1830
            )(undefined, arg0, arg1);
        }
        return var6.rotate();
    };

    const var17: FacingController = {
        // 780 obf: bootstrap.bou._cay
        method_1832(arg0: number): void {
            var2 = AngleConversion.method_1821(arg0);
        },

        // 780 obf: bootstrap.bou._cba
        method_1833(): boolean {
            return var3 === FacingMode.field_2321;
        },

        // 780 obf: bootstrap.bou._cbc
        method_1834(arg0: unknown): void {
            var7 = arg0;
            var8 = false;
        },

        // 780 obf: bootstrap.bou._cbd
        method_1835(arg0: unknown): void {
            var7 = arg0;
            var8 = true;
        },

        // 780 obf: bootstrap.bou._cbf
        method_1836(arg0: unknown, arg1: unknown): void {
            (var10 as number[] | unknown[] | undefined) = [arg0, 0, arg1];
        },

        // 780 obf: bootstrap.bou._cbg
        method_1837(arg0: unknown): void {
            var11 = arg0;
        },

        // 780 obf: bootstrap.bou._cbh
        method_1838(arg0: unknown): void {
            var12 = arg0;
        },

        // 780 obf: bootstrap.bou._cbj
        method_1839(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) {
            method_7558(arg0, arg1, arg2, arg3);
            return method_7561(arg1, arg2);
        },

        // 780 obf: bootstrap.bou._cbz
        method_1826(arg0: Float32Array | number[]) {
            if (var6 !== null) {
                var6.method_1826(arg0);
            }
            return arg0;
        },

        // 780 obf: bootstrap.bou._ccb
        method_1827() {
            if (var6 !== null) {
                return var6.method_1827();
            } else {
                return 0;
            }
        },

        // 780 obf: bootstrap.bou._hu
        method_1139(): boolean {
            if (var6 === null) {
                return true;
            }
            return var6.method_1139();
        },

        // 780 obf: bootstrap.bou._ccc
        method_1829(): boolean {
            if (var6 === null) {
                return false;
            }
            return var6.method_1829();
        }
    };
    return var17;
};
