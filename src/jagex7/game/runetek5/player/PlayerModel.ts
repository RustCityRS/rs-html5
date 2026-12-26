import type { class_72 } from '../../../unidentified/class_72';
import type { SeqType } from '../config/seqtype/SeqType';
import type { RT7Core } from '../../../graphics/runetek7/RT7Core';
import type { ConfigProvider } from '../../../client/config/ConfigProvider';
import type { class_84 } from '../../../unidentified/class_84';
import { LRUCache } from '../../../datastructure/LRUCache';
import { Model } from '../../../graphics/runetek5/model/Model';
import { ModelRT7 } from '../../../graphics/runetek7/model/ModelRT7';
import { AssetPriority } from '../assetbuilder/AssetPriority';
import { Js5ConfigGroup_ } from '../config/Js5ConfigGroup';
import { PlayerGender } from './PlayerGender';
import { PlayerModelCache } from './PlayerModelCache';

// 780 obf: bootstrap.bc
export interface PlayerModel {
    // 780 obf: bootstrap.bc._pcd
    method_2056: () => number;

    // 780 obf: bootstrap.bc._pcf
    method_2057: (arg0: unknown) => boolean;

    // 780 obf: bootstrap.bc._pci
    method_2058: (
        arg0: class_84,
        arg1: (number | undefined)[],
        arg2: (number | undefined)[],
        arg3: number[],
        arg4: unknown,
        arg5: number
    ) => void;

    // 780 obf: bootstrap.bc._pcj
    method_2059: (arg0: number, arg1: number) => boolean | undefined;

    // 780 obf: bootstrap.bc._pcn
    method_2060: (arg0: number, arg1: number) => undefined;

    // 780 obf: bootstrap.bc._pcp
    method_2061: (arg0: number) => void;

    // 780 obf: bootstrap.bc._pcr
    method_2062: () => number;

    // 780 obf: bootstrap.bc._pct
    method_2063: (arg0: number, arg1: number) => undefined;

    // 780 obf: bootstrap.bc._jxo
    method_2038: (arg0?: unknown) => Model | null;

    // 780 obf: bootstrap.bc._nos
    method_2064: (arg0: unknown) => ModelRT7 | null | undefined;

    // 780 obf: bootstrap.bc._jxr
    method_2040: (arg0?: (number | undefined)[]) => Model | null;

    // 780 obf: bootstrap.bc._nou
    method_2065: (arg0: unknown) => ModelRT7 | null | undefined;

    // 780 obf: bootstrap.bc._pcu
    method_2045: (arg0: Model | null) => void;

    // 780 obf: bootstrap.bc._pcw
    method_2066: (arg0: { method_1471: (arg0: typeof ConfigProvider) => void; method_1465: () => SeqType }) => undefined;

    // 780 obf: bootstrap.bc._pcx
    method_2067: () => void;

    // 780 obf: bootstrap.bc._iq
    method_607: () => void;

    // 780 obf: bootstrap.bc._pde
    method_2042: (arg0: number) => ModelRT7 | null;

    // 780 obf: bootstrap.bc._pdf
    method_2046: (arg0: number, arg1: ModelRT7) => void;
}

// 780 obf: bootstrap.bc.a
const field_5402 = -1;

// 780 obf: bootstrap.bc.b
// 780 obf: bootstrap.bc
export const PlayerModel = (arg0: {
    // 780 obf: bootstrap._bo
    js5ResourceProvider: unknown;
    // 780 obf: bootstrap._ib
    field_1427: typeof ConfigProvider;
    // 780 obf: bootstrap._pch
    field_2727: class_72;
    // 780 obf: bootstrap._ckf
    field_1458: unknown;
}) => {
    let var1: (arg0: Model | null) => void;
    let method_7587: () => {
        field_2718: number;
        field_2719: { field_2720: number; field_2721: number }[];
        field_2722: (number | undefined)[];
        field_2723: number[];
    };

    let var3: typeof ConfigProvider;
    let var4: unknown;
    let var5: class_72;
    let var6: class_84;
    let var7: (number | undefined)[] | null = null;
    let var8: (number | undefined)[] | undefined = undefined;
    let var9: number[] | null = null;
    let var10: number = PlayerGender.field_2724;
    let var11 = -1;

    let var12 = false;

    let var13 = field_5402;
    let var14 = field_5402;
    let var15 = field_5402;
    let var16 = field_5402;
    const var17 = [8, 11, 4, 6, 9, 7, 10, 0];
    const var18 = new PlayerModelCache();
    const var19 = new PlayerModelCache();
    const var20 = null;
    const var21 = new LRUCache<ModelRT7>({
        cacheSize: 100,

        // 780 obf: bootstrap.bc._qd
        method_527(arg0: ModelRT7): void {
            arg0.method_574();
        },

        // 780 obf: bootstrap.bc._qe
        method_526(arg0: ModelRT7): void {
            arg0.method_582();
        }
    });
    let var22: Model | null = null;
    let var23: ModelRT7 | null = null;
    let var24: Model | null = null;
    let var25: ModelRT7 | null = null;
    if (arg0.js5ResourceProvider !== undefined && arg0.field_1427 !== undefined && arg0.field_2727 !== undefined && arg0.field_1458 !== undefined) {
        const var26: unknown = arg0.js5ResourceProvider;
        var3 = arg0.field_1427;
        var4 = arg0.field_1458;
        var5 = arg0.field_2727;
    } else {
        throw new Error('1302 ');
    }
    const method_7581 = (): void => {
        var23 = var22 = null;
        var25 = var24 = null;
        var12 = true;
    };

    const method_7582 = (): void => {
        var21.method_179();
    };

    const var29 = {
        // 780 obf: bootstrap.bc._pcd
        method_2056(): number {
            return var11;
        },

        // 780 obf: bootstrap.bc._pcf
        method_2057(arg0: unknown): boolean {
            if (!var12 || !arg0) {
                return var12;
            }
            var12 = false;
            return true;
        },

        // 780 obf: bootstrap.bc._pci
        method_2058(
            arg0: class_84,
            arg1: (number | undefined)[],
            arg2: (number | undefined)[],
            arg3: number[],
            arg4: unknown,
            arg5: number
        ): void {
            var6 = arg0;
            var7 = arg1;
            var8 = arg2;
            var9 = arg3;
            var10 = arg4 ? PlayerGender.field_2726 : PlayerGender.field_2725;
            var11 = arg5;
            var13 = field_5402;
            var14 = field_5402;
            var15 = field_5402;
            var16 = field_5402;
            method_7581();
            method_7582();
        },

        // 780 obf: bootstrap.bc._pcj
        method_2059(arg0: number, arg1: number) {
            const var1 = var17[arg0];
            if (var7![var1] !== undefined && (var7![var1] as number & { field_2721: unknown }).field_2721 !== undefined && (var7![var1] as number & { field_2720: unknown }).field_2720 === undefined && (var7![var1] as number & { field_2721: number }).field_2721 === arg1) {
                return;
            }
            (var7![var1] as number | { field_2721: number } | undefined) = { field_2721: arg1 };
            method_7581();
            return true;
        },

        method_2060(arg0: number, arg1: number) {
            if (var9![arg0] === arg1) {
                return;
            }
            var9![arg0] = arg1;
            method_7581();
            method_7582();
        },

        method_2061(arg0: number): void {
            var10 = arg0;
            method_7581();
        },

        method_2062: (): number => var10,

        method_2063(arg0: number, arg1: number) {
            if (arg1 === -1 && var7![arg0] === undefined) {
                return;
            }
            if (var7![arg0] !== undefined && (var7![arg0] as number & { field_2720: unknown }).field_2720 !== undefined && (var7![arg0] as number & { field_2721: unknown }).field_2721 === undefined && (var7![arg0] as number & { field_2720: number }).field_2720 === arg1) {
                return;
            }
            if (arg1 === -1) {
                var7![arg0] = undefined;
            } else {
                (var7![arg0] as number | { field_2720: number } | undefined) = { field_2720: arg1 };
            }
            method_7581();
        },

        method_2038(arg0?: unknown) {
            let var1_2: number | undefined = undefined;

            if (var11 !== -1) {
                const var2 = var3.method_1446(Js5ConfigGroup_.field_336.field_327, var11);
                if (var2 === null) {
                    return null;
                }
                return (
                    var2 as typeof var2 & { method_2038: (arg0: unknown, arg1: unknown, arg2: number, arg3: unknown) => Model | null }
                ).method_2038(arg0, var4, AssetPriority.field_513, undefined);
            }
            if (var22 !== null) {
                return var22;
            }
            if (method_7583() && var22 !== null) {
                return var22;
            }
            let var3_2 = true;
            for (let var4_2 = 0; var4_2 < var7!.length; var4_2++) {
                if (var7![var4_2] === undefined) {
                    continue;
                } else if ((var7![var4_2] as (number | undefined) & { field_2721: unknown }).field_2721 !== undefined) {
                    const var5 = var3.method_1446(
                        Js5ConfigGroup_.field_329.field_327,
                        (var7![var4_2] as (number | undefined) & { field_2721: number }).field_2721
                    ) as {
                        // 780 obf: bootstrap._jxm
                        method_2035: () => unknown;

                        // 780 obf: bootstrap._jxo
                        method_2038: () => unknown;
                    };
                    if (var5 === null) {
                        var3_2 = false;
                    } else if (!var5.method_2035()) {
                        var3_2 = false;
                    }
                } else if ((var7![var4_2] as (number | undefined) & { field_2720: unknown }).field_2720 !== undefined) {
                    const var6 = var3.method_1446(
                        Js5ConfigGroup_.field_337.field_327,
                        (var7![var4_2] as (number | undefined) & { field_2720: number }).field_2720
                    ) as {
                        // 780 obf: bootstrap._jxm
                        method_2035: (arg0: boolean, arg1: number | undefined) => unknown;

                        // 780 obf: bootstrap._jxo
                        method_2038: (arg0: boolean, arg1: number | undefined) => Model | null;
                    };

                    if (var8 !== undefined) {
                        var1_2 = var8[var4_2];
                    }
                    if (var6 === null) {
                        var3_2 = false;
                    } else if (!var6.method_2035(var10 === PlayerGender.field_2726, var1_2)) {
                        var3_2 = false;
                    }
                }
            }
            if (!var3_2) {
                return null;
            }
            const var7_2 = new Array<unknown>(var7!.length);
            for (let var8_2 = 0; var8_2 < var7!.length; var8_2++) {
                if (var7![var8_2] === undefined) {
                    continue;
                } else if ((var7![var8_2] as (number | undefined) & { field_2721: unknown }).field_2721 !== undefined) {
                    const var9 = var3.method_1446(
                        Js5ConfigGroup_.field_329.field_327,
                        (var7![var8_2] as (number | undefined) & { field_2721: number }).field_2721
                    ) as {
                        // 780 obf: bootstrap._jxm
                        method_2035: () => unknown;

                        // 780 obf: bootstrap._jxo
                        method_2038: () => unknown;
                    };
                    var7_2[var8_2] = var9.method_2038();
                } else if ((var7![var8_2] as (number | undefined) & { field_2720: unknown }).field_2720 !== undefined) {
                    const var10_2 = var3.method_1446(
                        Js5ConfigGroup_.field_337.field_327,
                        (var7![var8_2] as (number | undefined) & { field_2720: number }).field_2720
                    ) as {
                        // 780 obf: bootstrap._jxm
                        method_2035: (arg0: boolean, arg1: number | undefined) => unknown;

                        // 780 obf: bootstrap._jxo
                        method_2038: (arg0: boolean, arg1: number | undefined) => Model | null;
                    };

                    if (var8 !== undefined) {
                        var1_2 = var8[var8_2];
                    }
                    var7_2[var8_2] = var10_2.method_2038(var10 === PlayerGender.field_2726, var1_2);
                }
            }
            var22 = new (Model as (new (arg0: undefined, arg1: typeof var7_2) => Model) & typeof Model)(undefined, var7_2);
            var1(var22);
            var22.method_1909(64);
            return var22;
        },

        // 780 obf: bootstrap.bc._nos
        method_2064(arg0?: typeof RT7Core) {
            if (var11 !== -1) {
                const var1 = var3.method_1446(Js5ConfigGroup_.field_336.field_327, var11);
                if (var1 === null) {
                    return null;
                }
                return (
                    var1 as typeof var1 & {
                        method_2064: (arg0: unknown, arg1: unknown, arg2: number, arg3: unknown) => ModelRT7 | null | undefined;
                    }
                ).method_2064(arg0, var4, AssetPriority.field_513, undefined);
            }
            if (var23 !== null) {
                return var23;
            }
            if (method_7583() && var23 !== null) {
                return var23;
            }
            var37();
            if (var22 === null) {
                return null;
            }
            if (var22 === undefined) {
                return undefined;
            }
            var23 = new ModelRT7(var22, undefined, arg0);
            if (var23 !== null && var22 !== null) {
                (
                    var18.method_2051 as ((
                        arg0: typeof var23,
                        arg1: typeof var22,
                        arg2: {
                            field_2718: number;
                            field_2719: { field_2720: number; field_2721: number }[];
                            field_2722: (number | undefined)[];
                            field_2723: number[];
                        }
                    ) => ReturnType<typeof var18.method_2051>) &
                        typeof var18.method_2051
                )(var23, var22, method_7587());
            }
            var12 = true;
            return var23;
        },

        // 780 obf: bootstrap.bc._jxr
        method_2040(arg0?: (number | undefined)[]) {
            let var1_2: number | undefined = undefined;

            if (var11 !== -1) {
                const var2 = var3.method_1446(Js5ConfigGroup_.field_336.field_327, var11);
                if (var2 === null) {
                    return null;
                }
                return (var2 as typeof var2 & { method_2040: (arg0: unknown) => Model | null }).method_2040(undefined);
            }
            if (var24 !== null) {
                return var24;
            }
            if (method_7584() && var24 !== null) {
                return var24;
            }
            let var3_2 = arg0;
            if (var3_2 === undefined) {
                var3_2 = var7!;
            }
            let var4 = true;
            for (let var5 = 0; var5 < var3_2.length; var5++) {
                if (var3_2[var5] === undefined) {
                    continue;
                } else if ((var3_2[var5] as (number | undefined) & { field_2721: unknown }).field_2721 !== undefined) {
                    const var6 = var3.method_1446(
                        Js5ConfigGroup_.field_329.field_327,
                        (var3_2[var5] as (number | undefined) & { field_2721: number }).field_2721
                    ) as {
                        // 780 obf: bootstrap._jxq
                        method_2039: () => unknown;

                        // 780 obf: bootstrap._jxr
                        method_2040: () => unknown;
                    };
                    if (var6 === null) {
                        var4 = false;
                    } else if (!var6.method_2039()) {
                        var4 = false;
                    }
                } else if ((var3_2[var5] as (number | undefined) & { field_2720: unknown }).field_2720 !== undefined) {
                    const var7_2 = var3.method_1446(
                        Js5ConfigGroup_.field_337.field_327,
                        (var3_2[var5] as (number | undefined) & { field_2720: number }).field_2720
                    ) as {
                        // 780 obf: bootstrap._jxq
                        method_2039: (arg0: boolean, arg1: number | undefined) => unknown;

                        // 780 obf: bootstrap._jxr
                        method_2040: (arg0: boolean, arg1: number | undefined) => Model | null;
                    };

                    if (arg0 === undefined && var8 !== undefined) {
                        var1_2 = var8[var5];
                    }
                    if (var7_2 === null) {
                        var4 = false;
                    } else if (!var7_2.method_2039(var10 === PlayerGender.field_2726, var1_2)) {
                        var4 = false;
                    }
                }
            }
            if (!var4) {
                return null;
            }
            const var8_2 = new Array<unknown>(var3_2.length);
            for (let var9 = 0; var9 < var3_2.length; var9++) {
                if (var3_2[var9] === undefined) {
                    continue;
                } else if ((var3_2[var9] as (number | undefined) & { field_2721: unknown }).field_2721 !== undefined) {
                    const var10_2 = var3.method_1446(
                        Js5ConfigGroup_.field_329.field_327,
                        (var3_2[var9] as (number | undefined) & { field_2721: number }).field_2721
                    ) as {
                        // 780 obf: bootstrap._jxq
                        method_2039: () => unknown;

                        // 780 obf: bootstrap._jxr
                        method_2040: () => unknown;
                    };
                    var8_2[var9] = var10_2.method_2040();
                } else if ((var3_2[var9] as (number | undefined) & { field_2720: unknown }).field_2720 !== undefined) {
                    const var11_2 = var3.method_1446(
                        Js5ConfigGroup_.field_337.field_327,
                        (var3_2[var9] as (number | undefined) & { field_2720: number }).field_2720
                    ) as {
                        // 780 obf: bootstrap._jxq
                        method_2039: (arg0: boolean, arg1: number | undefined) => unknown;

                        // 780 obf: bootstrap._jxr
                        method_2040: (arg0: boolean, arg1: number | undefined) => Model | null;
                    };

                    if (arg0 === undefined && var8 !== undefined) {
                        var1_2 = var8[var9];
                    }
                    var8_2[var9] = var11_2.method_2040(var10 === PlayerGender.field_2726, var1_2);
                }
            }
            const var12 = new (Model as (new (arg0: undefined, arg1: typeof var8_2) => Model) & typeof Model)(undefined, var8_2);
            var1(var12);
            var12.method_1909(64);
            if (arg0 === undefined) {
                var24 = var12;
            }
            return var12;
        },

        // 780 obf: bootstrap.bc._nou
        method_2065(arg0?: typeof RT7Core) {
            if (var11 !== -1) {
                const var1 = var3.method_1446(Js5ConfigGroup_.field_336.field_327, var11);
                if (var1 === null) {
                    return null;
                }
                return (var1 as typeof var1 & { method_2065: (arg0: unknown, arg1: unknown) => ModelRT7 | null | undefined }).method_2065(
                    arg0,
                    undefined
                );
            }
            if (var25 !== null) {
                return var25;
            }
            if (method_7584() && var25 !== null) {
                return var25;
            }
            var38();
            if (var24 === null) {
                return null;
            }
            if (var24 === undefined) {
                return undefined;
            }
            var25 = new ModelRT7(var24, undefined, arg0);
            if (var25 !== null && var24 !== null) {
                (
                    var19.method_2051 as ((
                        arg0: typeof var25,
                        arg1: typeof var24,
                        arg2: {
                            field_2718: number;
                            field_2719: { field_2720: number; field_2721: number }[];
                            field_2722: (number | undefined)[];
                            field_2723: number[];
                        }
                    ) => ReturnType<typeof var19.method_2051>) &
                        typeof var19.method_2051
                )(var25, var24, method_7587());
            }
            return var25;
        },

        // 780 obf: bootstrap.bc._pcu
        method_2045(arg0: Model | null): void {
            const var1 = var5.method_2054();
            const var2 = var5.method_2055();
            for (let var3 = 0; var3 < 10; var3++) {
                for (let var4 = 0; var4 < var1[var3].length; var4++) {
                    if (var9![var3] < var2[var3][var4].length) {
                        arg0!.method_1907(var1[var3][var4], var2[var3][var4][var9![var3]]);
                    }
                }
            }
        },

        method_2066(arg0) {
            if (arg0 === null) {
                return;
            }
            arg0.method_1471(var3);
            const var1 = arg0.method_1465();
            if (var1 === null) {
                return;
            }
            if (var1.method_1799() !== -1) {
                method_7585(var1.method_1799(), true);
            } else {
                method_7586(true);
            }
            if (var1.method_1800() !== -1) {
                method_7585(var1.method_1800(), false);
            } else {
                method_7586(false);
            }
        },

        method_2067(): void {
            method_7586(true);
            method_7586(false);
        },

        // 780 obf: bootstrap.bc._iq
        method_607(): void {
            var18.method_607();
            var19.method_607();
            var21.method_179();
        },

        // 780 obf: bootstrap.bc._pde
        method_2042(arg0: number) {
            return var21.find(arg0);
        },

        // 780 obf: bootstrap.bc._pdf
        method_2046(arg0: number, arg1: ModelRT7): void {
            var21.put(arg1, 1, arg0);
        }
    } as PlayerModel;

    const var30 = var29.method_2059;

    const var31 = var29.method_2060;

    const var32 = var29.method_2061;

    const var33 = var29.method_2061;

    const var34 = var29.method_2063;
    const method_7583 = (): boolean => {
        const var1 = (
            var18.method_2052 as ((arg0: {
                field_2718: number;
                field_2719: { field_2720: number; field_2721: number }[];
                field_2722: (number | undefined)[];
                field_2723: number[];
            }) => {
                settings: {
                    field_2718: unknown;
                    field_2719: { field_2720: unknown; field_2721: unknown }[];
                    field_2722: { method_779: (arg0: { method_779: unknown }) => unknown }[];
                    field_2723: unknown[];
                };
                renderModel: { method_582: () => void };
                sourceModel: unknown;
            } | null) &
                typeof var18.method_2052
        )(method_7587());
        if (var1 === null) {
            return false;
        }
        var22 = (var1 as { sourceModel: Model | null }).sourceModel;
        var23 = (var1 as typeof var1 & { renderModel: ModelRT7 | null }).renderModel;
        return true;
    };

    const method_7584 = (): boolean => {
        const var1 = (
            var19.method_2052 as ((arg0: {
                field_2718: number;
                field_2719: { field_2720: number; field_2721: number }[];
                field_2722: (number | undefined)[];
                field_2723: number[];
            }) => {
                settings: {
                    field_2718: unknown;
                    field_2719: { field_2720: unknown; field_2721: unknown }[];
                    field_2722: { method_779: (arg0: { method_779: unknown }) => unknown }[];
                    field_2723: unknown[];
                };
                renderModel: { method_582: () => void };
                sourceModel: unknown;
            } | null) &
                typeof var19.method_2052
        )(method_7587());
        if (var1 === null) {
            return false;
        }
        var24 = (var1 as { sourceModel: Model | null }).sourceModel;
        var25 = (var1 as typeof var1 & { renderModel: ModelRT7 | null }).renderModel;
        return true;
    };

    const var37 = var29.method_2038;

    const var38 = var29.method_2040;

    var1 = var29.method_2045;
    const method_7585 = (arg0: number, arg1: boolean): boolean => {
        if (arg0 < 0) {
            return false;
        }
        let var1 = false;
        let var2: number;
        let var3: number[];
        if (arg1) {
            var2 = var6.method_2068();
            var3 = var6.method_2069() as number[];
        } else {
            var2 = var6.method_2070();
            var3 = var6.method_2071() as number[];
        }
        if (var2 === -1) {
            return false;
        }
        if (arg1) {
            if (var13 === field_5402) {
                var13 = var7![var2]!;
                var14 = var8![var2]!;
            }
        } else if (var15 === field_5402) {
            var15 = var7![var2]!;
            var16 = var8![var2]!;
        }

        if (arg0 === 65535) {
            if (var7![var2] !== undefined) {
                var1 = true;
            }
            var7![var2] = undefined;
        } else {
            if (var7![var2] === undefined || (var7![var2] as (number | undefined) & { field_2720: number }).field_2720 !== arg0 || var8![var2] !== undefined) {
                var1 = true;
            }
            (var7![var2] as number | { field_2720: number } | undefined) = { field_2720: arg0 };
        }
        var8![var2] = undefined;
        if (var3 !== null && var3.length > 0) {
            for (let var4 = 0; var4 < var3.length; var4++) {
                if (var7![var3[var4]] !== undefined) {
                    var1 = true;
                }
                var7![var3[var4]] = undefined;
            }
        }
        if (var1) {
            method_7581();
        }
        return var1;
    };

    const method_7586 = (arg0: boolean): boolean => {
        if ((arg0 && var13 === field_5402) || (!arg0 && var15 === field_5402)) {
            return false;
        }
        let var1 = false;

        if (arg0) {
            const var2 = var6.method_2068();
            if (var7![var2] !== var13 || var14 !== field_5402) {
                if (var7![var2] !== var13) {
                    var7![var2] = var13;
                }
                if (var14 !== field_5402) {
                    var8![var2] = var14;
                }
                var13 = field_5402;
                var14 = field_5402;
                var1 = true;
            }
        } else {
            const var3 = var6.method_2070();
            if (var7![var3] !== var15 || var16 !== field_5402) {
                if (var7![var3] !== var15) {
                    var7![var3] = var15;
                }
                if (var16 !== field_5402) {
                    var8![var3] = var16;
                }
                var15 = field_5402;
                var16 = field_5402;
                var1 = true;
            }
        }
        if (var1) {
            method_7581();
        }
        return var1;
    };

    const var41 = var29.method_2066;

    const var42 = var29.method_2067;
    method_7587 = () => {
        const var1 = new Array<{ field_2720: number; field_2721: number }>(var7!.length);
        for (let var2 = 0; var2 < var7!.length; var2++) {
            if (var7![var2] !== undefined) {
                if ((var7![var2] as (number | undefined) & { field_2720: unknown }).field_2720 !== undefined && (var7![var2] as (number | undefined) & { field_2720: number }).field_2720 !== -1) {
                    (var1[var2] as { field_2720: number; field_2721: number } | { field_2720: number }) = {
                        field_2720: (var7![var2] as (number | undefined) & { field_2720: number }).field_2720
                    };
                } else if ((var7![var2] as (number | undefined) & { field_2721: unknown }).field_2721 !== undefined && (var7![var2] as (number | undefined) & { field_2721: number }).field_2721 !== -1) {
                    (var1[var2] as { field_2720: number; field_2721: number } | { field_2721: number }) = {
                        field_2721: (var7![var2] as (number | undefined) & { field_2721: number }).field_2721
                    };
                }
            }
        }
        return {
            field_2718: var10,
            field_2719: var1,
            field_2722: var8!.slice(0),
            field_2723: var9!.slice(0)
        };
    };

    return var29;
};
