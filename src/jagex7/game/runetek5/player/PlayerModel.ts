import type { class_22 } from '../../../unidentified/class_22';
import type { SeqType } from '../config/seqtype/SeqType';
import type { RT7Core } from '../../../graphics/runetek7/RT7Core';
import type { ConfigProvider } from '../../../client/config/ConfigProvider';
import type { class_13 } from '../../../unidentified/class_13';
import { LRUCache } from '../../../datastructure/LRUCache';
import { Model } from '../../../graphics/runetek5/model/Model';
import { ModelRT7 } from '../../../graphics/runetek7/model/ModelRT7';
import { AssetPriority } from '../assetbuilder/AssetPriority';
import { Js5ConfigGroup_ } from '../config/Js5ConfigGroup';
import { PlayerGender } from './PlayerGender';
import { PlayerModelCache } from './PlayerModelCache';

// 854 obf: bootstrap.ga
export interface PlayerModel {
    // 854 obf: bootstrap.ga._pzk
    method_3758: () => number;

    // 854 obf: bootstrap.ga._pzl
    method_3759: (arg0: unknown) => boolean;

    // 854 obf: bootstrap.ga._pzp
    method_3760: (
        arg0: class_13,
        arg1: (number | undefined)[],
        arg2: (number | undefined)[],
        arg3: number[],
        arg4: number[],
        arg5: unknown,
        arg6: number
    ) => void;

    // 854 obf: bootstrap.ga._pzq
    method_3641: (arg0: number, arg1: number) => boolean | undefined;

    // 854 obf: bootstrap.ga._pzt
    method_3642: (arg0: number, arg1: number) => undefined;

    // 854 obf: bootstrap.ga._pzv
    method_3643: (arg0: number, arg1: number) => undefined;

    // 854 obf: bootstrap.ga._pzx
    method_3644: (arg0: number) => void;

    // 854 obf: bootstrap.ga._pzy
    method_3479: () => number;

    // 854 obf: bootstrap.ga._qaa
    method_3645: (arg0: number, arg1: number) => undefined;

    // 854 obf: bootstrap.ga._kis
    method_2063: (arg0?: unknown) => Model | null;

    // 854 obf: bootstrap.ga._ojb
    method_2064: (arg0: unknown) => ModelRT7 | null | undefined;

    // 854 obf: bootstrap.ga._kiw
    method_2065: (arg0?: (number | undefined)[]) => Model | null;

    // 854 obf: bootstrap.ga._ojf
    method_2066: (arg0: unknown) => ModelRT7 | null | undefined;

    // 854 obf: bootstrap.ga._qac
    method_2233: (arg0: Model | null) => void;

    // 854 obf: bootstrap.ga._qad
    method_2234: (arg0: Model | null) => void;

    // 854 obf: bootstrap.ga._qae
    method_3099: (arg0: { method_1617: (arg0: typeof ConfigProvider) => void; method_1611: () => SeqType }) => undefined;

    // 854 obf: bootstrap.ga._qag
    method_3100: () => void;

    // 854 obf: bootstrap.ga._jl
    method_302: () => void;

    // 854 obf: bootstrap.ga._qap
    method_3731: (arg0: number) => ModelRT7 | null;

    // 854 obf: bootstrap.ga._qar
    method_3732: (arg0: number, arg1: ModelRT7) => void;
}

// 854 obf: bootstrap.ga.a
const field_6537 = -1;

// 854 obf: bootstrap.ga.b
// 854 obf: bootstrap.ga
export const PlayerModel = (arg0: {
    // 854 obf: bootstrap._bj
    js5ResourceProvider: unknown;
    // 854 obf: bootstrap._iv
    field_1662: typeof ConfigProvider;
    // 854 obf: bootstrap._pzn
    field_3893: class_22;
    // 854 obf: bootstrap._cli
    field_1679: unknown;
}) => {
    let var1: (arg0: Model | null) => void;
    let var2: (arg0: Model | null) => void;
    let method_7971: () => {
        field_3888: number;
        field_3889: { field_3524: number; field_3487: number }[];
        field_3890: (number | undefined)[];
        field_3891: number[];
        field_3892: number[];
    };

    let var4: typeof ConfigProvider;
    let var5: unknown;
    let var6: class_22;
    let var7: class_13;
    let var8: (number | undefined)[] | null = null;
    let var9: (number | undefined)[] | undefined = undefined;
    let var10: number[] | null = null;
    let var11: number[] | null = null;
    let var12: number = PlayerGender.field_2718;
    let var13 = -1;

    let var14 = false;

    let var15 = field_6537;
    let var16 = field_6537;
    let var17 = field_6537;
    let var18 = field_6537;
    const var19 = [8, 11, 4, 6, 9, 7, 10, 0];
    const var20 = new PlayerModelCache();
    const var21 = new PlayerModelCache();
    const var22 = null;
    const var23 = new LRUCache<ModelRT7>({
        cacheSize: 100,

        // 854 obf: bootstrap.ga._qq
        method_521(arg0: ModelRT7): void {
            arg0.method_129();
        },

        // 854 obf: bootstrap.ga._qr
        method_520(arg0: ModelRT7): void {
            arg0.method_128();
        }
    });
    let var24: Model | null = null;
    let var25: ModelRT7 | null = null;
    let var26: Model | null = null;
    let var27: ModelRT7 | null = null;
    if (arg0.js5ResourceProvider !== undefined && arg0.field_1662 !== undefined && arg0.field_3893 !== undefined && arg0.field_1679 !== undefined) {
        const var28: unknown = arg0.js5ResourceProvider;
        var4 = arg0.field_1662;
        var5 = arg0.field_1679;
        var6 = arg0.field_3893;
    } else {
        throw new Error('1704 ');
    }
    const method_7965 = (): void => {
        var25 = var24 = null;
        var27 = var26 = null;
        var14 = true;
    };

    const method_7966 = (): void => {
        var23.method_64();
    };

    const var31 = {
        // 854 obf: bootstrap.ga._pzk
        method_3758(): number {
            return var13;
        },

        // 854 obf: bootstrap.ga._pzl
        method_3759(arg0: unknown): boolean {
            if (!var14 || !arg0) {
                return var14;
            }
            var14 = false;
            return true;
        },

        // 854 obf: bootstrap.ga._pzp
        method_3760(
            arg0: class_13,
            arg1: (number | undefined)[],
            arg2: (number | undefined)[],
            arg3: number[],
            arg4: number[],
            arg5: unknown,
            arg6: number
        ): void {
            var7 = arg0;
            var8 = arg1;
            var9 = arg2;
            var10 = arg3;
            var11 = arg4;
            var12 = arg5 ? PlayerGender.field_2720 : PlayerGender.field_2719;
            var13 = arg6;
            var15 = field_6537;
            var16 = field_6537;
            var17 = field_6537;
            var18 = field_6537;
            method_7965();
            method_7966();
        },

        // 854 obf: bootstrap.ga._pzq
        method_3641(arg0: number, arg1: number) {
            const var1 = var19[arg0];
            if (var8![var1] !== undefined && (var8![var1] as number & { field_3487: unknown }).field_3487 !== undefined && (var8![var1] as number & { field_3524: unknown }).field_3524 === undefined && (var8![var1] as number & { field_3487: number }).field_3487 === arg1) {
                return;
            }
            (var8![var1] as number | { field_3487: number } | undefined) = { field_3487: arg1 };
            method_7965();
            return true;
        },

        method_3642(arg0: number, arg1: number) {
            if (var10![arg0] === arg1) {
                return;
            }
            var10![arg0] = arg1;
            method_7965();
            method_7966();
        },

        method_3643(arg0: number, arg1: number) {
            if (var11![arg0] === arg1) {
                return;
            }
            var11![arg0] = arg1;
            method_7965();
            method_7966();
        },

        method_3644(arg0: number): void {
            var12 = arg0;
            method_7965();
        },

        method_3479: (): number => var12,

        method_3645(arg0: number, arg1: number) {
            if (arg1 === -1 && var8![arg0] === undefined) {
                return;
            }
            if (var8![arg0] !== undefined && (var8![arg0] as number & { field_3524: unknown }).field_3524 !== undefined && (var8![arg0] as number & { field_3487: unknown }).field_3487 === undefined && (var8![arg0] as number & { field_3524: number }).field_3524 === arg1) {
                return;
            }
            if (arg1 === -1) {
                var8![arg0] = undefined;
            } else {
                (var8![arg0] as number | { field_3524: number } | undefined) = { field_3524: arg1 };
            }
            method_7965();
        },

        method_2063(arg0?: unknown) {
            let var1_2: number | undefined = undefined;

            if (var13 !== -1) {
                const var2_2 = var4.method_1522(Js5ConfigGroup_.field_596.field_587, var13);
                if (var2_2 === null) {
                    return null;
                }
                return (
                    var2_2 as typeof var2_2 & { method_2063: (arg0: unknown, arg1: unknown, arg2: number, arg3: unknown) => Model | null }
                ).method_2063(arg0, var5, AssetPriority.field_1483, undefined);
            }
            if (var24 !== null) {
                return var24;
            }
            if (method_7967() && var24 !== null) {
                return var24;
            }
            let var3 = true;
            for (let var4_2 = 0; var4_2 < var8!.length; var4_2++) {
                if (var8![var4_2] === undefined) {
                    continue;
                } else if ((var8![var4_2] as (number | undefined) & { field_3487: unknown }).field_3487 !== undefined) {
                    const var5_2 = var4.method_1522(
                        Js5ConfigGroup_.field_589.field_587,
                        (var8![var4_2] as (number | undefined) & { field_3487: number }).field_3487
                    ) as {
                        // 854 obf: bootstrap._kir
                        method_2235: () => unknown;

                        // 854 obf: bootstrap._kis
                        method_2063: () => unknown;
                    };
                    if (var5_2 === null) {
                        var3 = false;
                    } else if (!var5_2.method_2235()) {
                        var3 = false;
                    }
                } else if ((var8![var4_2] as (number | undefined) & { field_3524: unknown }).field_3524 !== undefined) {
                    const var6 = var4.method_1522(
                        Js5ConfigGroup_.field_597.field_587,
                        (var8![var4_2] as (number | undefined) & { field_3524: number }).field_3524
                    ) as {
                        // 854 obf: bootstrap._kir
                        method_2235: (arg0: boolean, arg1: number | undefined) => unknown;

                        // 854 obf: bootstrap._kis
                        method_2063: (arg0: boolean, arg1: number | undefined) => Model | null;
                    };

                    if (var9 !== undefined) {
                        var1_2 = var9[var4_2];
                    }
                    if (var6 === null) {
                        var3 = false;
                    } else if (!var6.method_2235(var12 === PlayerGender.field_2720, var1_2)) {
                        var3 = false;
                    }
                }
            }
            if (!var3) {
                return null;
            }
            const var7 = new Array<unknown>(var8!.length);
            for (let var8_2 = 0; var8_2 < var8!.length; var8_2++) {
                if (var8![var8_2] === undefined) {
                    continue;
                } else if ((var8![var8_2] as (number | undefined) & { field_3487: unknown }).field_3487 !== undefined) {
                    const var9_2 = var4.method_1522(
                        Js5ConfigGroup_.field_589.field_587,
                        (var8![var8_2] as (number | undefined) & { field_3487: number }).field_3487
                    ) as {
                        // 854 obf: bootstrap._kir
                        method_2235: () => unknown;

                        // 854 obf: bootstrap._kis
                        method_2063: () => unknown;
                    };
                    var7[var8_2] = var9_2.method_2063();
                } else if ((var8![var8_2] as (number | undefined) & { field_3524: unknown }).field_3524 !== undefined) {
                    const var10 = var4.method_1522(
                        Js5ConfigGroup_.field_597.field_587,
                        (var8![var8_2] as (number | undefined) & { field_3524: number }).field_3524
                    ) as {
                        // 854 obf: bootstrap._kir
                        method_2235: (arg0: boolean, arg1: number | undefined) => unknown;

                        // 854 obf: bootstrap._kis
                        method_2063: (arg0: boolean, arg1: number | undefined) => Model | null;
                    };

                    if (var9 !== undefined) {
                        var1_2 = var9[var8_2];
                    }
                    var7[var8_2] = var10.method_2063(var12 === PlayerGender.field_2720, var1_2);
                }
            }
            var24 = new (Model as (new (arg0: undefined, arg1: typeof var7) => Model) & typeof Model)(undefined, var7);
            var1(var24);
            var2(var24);
            var24.method_1751(64);
            return var24;
        },

        // 854 obf: bootstrap.ga._ojb
        method_2064(arg0?: typeof RT7Core) {
            if (var13 !== -1) {
                const var1 = var4.method_1522(Js5ConfigGroup_.field_596.field_587, var13);
                if (var1 === null) {
                    return null;
                }
                return (
                    var1 as typeof var1 & {
                        method_2064: (arg0: unknown, arg1: unknown, arg2: number, arg3: unknown) => ModelRT7 | null | undefined;
                    }
                ).method_2064(arg0, var5, AssetPriority.field_1483, undefined);
            }
            if (var25 !== null) {
                return var25;
            }
            if (method_7967() && var25 !== null) {
                return var25;
            }
            var40();
            if (var24 === null) {
                return null;
            }
            if (var24 === undefined) {
                return undefined;
            }
            var25 = new ModelRT7(var24, undefined, arg0);
            if (var25 !== null && var24 !== null) {
                (
                    var20.method_3753 as ((
                        arg0: typeof var25,
                        arg1: typeof var24,
                        arg2: {
                            field_3888: number;
                            field_3889: { field_3524: number; field_3487: number }[];
                            field_3890: (number | undefined)[];
                            field_3891: number[];
                            field_3892: number[];
                        }
                    ) => ReturnType<typeof var20.method_3753>) &
                        typeof var20.method_3753
                )(var25, var24, method_7971());
            }
            var14 = true;
            return var25;
        },

        // 854 obf: bootstrap.ga._kiw
        method_2065(arg0?: (number | undefined)[]) {
            let var1_2: number | undefined = undefined;

            if (var13 !== -1) {
                const var2_2 = var4.method_1522(Js5ConfigGroup_.field_596.field_587, var13);
                if (var2_2 === null) {
                    return null;
                }
                return (var2_2 as typeof var2_2 & { method_2065: (arg0: unknown) => Model | null }).method_2065(undefined);
            }
            if (var26 !== null) {
                return var26;
            }
            if (method_7968() && var26 !== null) {
                return var26;
            }
            let var3 = arg0;
            if (var3 === undefined) {
                var3 = var8!;
            }
            let var4_2 = true;
            for (let var5 = 0; var5 < var3.length; var5++) {
                if (var3[var5] === undefined) {
                    continue;
                } else if ((var3[var5] as (number | undefined) & { field_3487: unknown }).field_3487 !== undefined) {
                    const var6 = var4.method_1522(
                        Js5ConfigGroup_.field_589.field_587,
                        (var3[var5] as (number | undefined) & { field_3487: number }).field_3487
                    ) as {
                        // 854 obf: bootstrap._kiu
                        method_3305: () => unknown;

                        // 854 obf: bootstrap._kiw
                        method_2065: () => unknown;
                    };
                    if (var6 === null) {
                        var4_2 = false;
                    } else if (!var6.method_3305()) {
                        var4_2 = false;
                    }
                } else if ((var3[var5] as (number | undefined) & { field_3524: unknown }).field_3524 !== undefined) {
                    const var7 = var4.method_1522(
                        Js5ConfigGroup_.field_597.field_587,
                        (var3[var5] as (number | undefined) & { field_3524: number }).field_3524
                    ) as {
                        // 854 obf: bootstrap._kiu
                        method_3305: (arg0: boolean, arg1: number | undefined) => unknown;

                        // 854 obf: bootstrap._kiw
                        method_2065: (arg0: boolean, arg1: number | undefined) => Model | null;
                    };

                    if (arg0 === undefined && var9 !== undefined) {
                        var1_2 = var9[var5];
                    }
                    if (var7 === null) {
                        var4_2 = false;
                    } else if (!var7.method_3305(var12 === PlayerGender.field_2720, var1_2)) {
                        var4_2 = false;
                    }
                }
            }
            if (!var4_2) {
                return null;
            }
            const var8_2 = new Array<unknown>(var3.length);
            for (let var9_2 = 0; var9_2 < var3.length; var9_2++) {
                if (var3[var9_2] === undefined) {
                    continue;
                } else if ((var3[var9_2] as (number | undefined) & { field_3487: unknown }).field_3487 !== undefined) {
                    const var10 = var4.method_1522(
                        Js5ConfigGroup_.field_589.field_587,
                        (var3[var9_2] as (number | undefined) & { field_3487: number }).field_3487
                    ) as {
                        // 854 obf: bootstrap._kiu
                        method_3305: () => unknown;

                        // 854 obf: bootstrap._kiw
                        method_2065: () => unknown;
                    };
                    var8_2[var9_2] = var10.method_2065();
                } else if ((var3[var9_2] as (number | undefined) & { field_3524: unknown }).field_3524 !== undefined) {
                    const var11 = var4.method_1522(
                        Js5ConfigGroup_.field_597.field_587,
                        (var3[var9_2] as (number | undefined) & { field_3524: number }).field_3524
                    ) as {
                        // 854 obf: bootstrap._kiu
                        method_3305: (arg0: boolean, arg1: number | undefined) => unknown;

                        // 854 obf: bootstrap._kiw
                        method_2065: (arg0: boolean, arg1: number | undefined) => Model | null;
                    };

                    if (arg0 === undefined && var9 !== undefined) {
                        var1_2 = var9[var9_2];
                    }
                    var8_2[var9_2] = var11.method_2065(var12 === PlayerGender.field_2720, var1_2);
                }
            }
            const var12_2 = new (Model as (new (arg0: undefined, arg1: typeof var8_2) => Model) & typeof Model)(undefined, var8_2);
            var1(var12_2);
            var2(var24);
            var12_2.method_1751(64);
            if (arg0 === undefined) {
                var26 = var12_2;
            }
            return var12_2;
        },

        // 854 obf: bootstrap.ga._ojf
        method_2066(arg0?: typeof RT7Core) {
            if (var13 !== -1) {
                const var1 = var4.method_1522(Js5ConfigGroup_.field_596.field_587, var13);
                if (var1 === null) {
                    return null;
                }
                return (var1 as typeof var1 & { method_2066: (arg0: unknown, arg1: unknown) => ModelRT7 | null | undefined }).method_2066(
                    arg0,
                    undefined
                );
            }
            if (var27 !== null) {
                return var27;
            }
            if (method_7968() && var27 !== null) {
                return var27;
            }
            var41();
            if (var26 === null) {
                return null;
            }
            if (var26 === undefined) {
                return undefined;
            }
            var27 = new ModelRT7(var26, undefined, arg0);
            if (var27 !== null && var26 !== null) {
                (
                    var21.method_3753 as ((
                        arg0: typeof var27,
                        arg1: typeof var26,
                        arg2: {
                            field_3888: number;
                            field_3889: { field_3524: number; field_3487: number }[];
                            field_3890: (number | undefined)[];
                            field_3891: number[];
                            field_3892: number[];
                        }
                    ) => ReturnType<typeof var21.method_3753>) &
                        typeof var21.method_3753
                )(var27, var26, method_7971());
            }
            return var27;
        },

        // 854 obf: bootstrap.ga._qac
        method_2233(arg0: Model | null): void {
            const var1 = var6.method_2939();
            const var2 = var6.method_2940();
            for (let var3 = 0; var3 < 10; var3++) {
                for (let var4 = 0; var4 < var1[var3].length; var4++) {
                    if (var10![var3] < var2[var3][var4].length) {
                        arg0!.method_1748(var1[var3][var4], var2[var3][var4][var10![var3]]);
                    }
                }
            }
        },

        method_2234(arg0: Model | null): void {
            const var1 = var6.method_2941();
            const var2 = var6.method_2942();
            for (let var3 = 0; var3 < 10; var3++) {
                for (let var4 = 0; var4 < var1[var3].length; var4++) {
                    if (var11![var3] < var2[var3][var4].length) {
                        arg0!.method_1750(var1[var3][var4], var2[var3][var4][var11![var3]]);
                    }
                }
            }
        },

        method_3099(arg0) {
            if (arg0 === null) {
                return;
            }
            arg0.method_1617(var4);
            const var1 = arg0.method_1611();
            if (var1 === null) {
                return;
            }
            if (var1.method_3256() !== -1) {
                method_7969(var1.method_3256(), true);
            } else {
                method_7970(true);
            }
            if (var1.method_3257() !== -1) {
                method_7969(var1.method_3257(), false);
            } else {
                method_7970(false);
            }
        },

        method_3100(): void {
            method_7970(true);
            method_7970(false);
        },

        // 854 obf: bootstrap.ga._jl
        method_302(): void {
            var20.method_302();
            var21.method_302();
            var23.method_64();
        },

        // 854 obf: bootstrap.ga._qap
        method_3731(arg0: number) {
            return var23.find(arg0);
        },

        // 854 obf: bootstrap.ga._qar
        method_3732(arg0: number, arg1: ModelRT7): void {
            var23.put(arg1, 1, arg0);
        }
    } as PlayerModel;

    const var32 = var31.method_3641;

    const var33 = var31.method_3642;

    const var34 = var31.method_3643;

    const var35 = var31.method_3644;

    const var36 = var31.method_3644;

    const var37 = var31.method_3645;
    const method_7967 = (): boolean => {
        const var1 = (
            var20.method_3754 as ((arg0: {
                field_3888: number;
                field_3889: { field_3524: number; field_3487: number }[];
                field_3890: (number | undefined)[];
                field_3891: number[];
                field_3892: number[];
            }) => {
                settings: {
                    field_3888: unknown;
                    field_3889: { field_3524: unknown; field_3487: unknown }[];
                    field_3890: { method_1494: (arg0: { method_1494: unknown }) => unknown }[];
                    field_3891: unknown;
                    field_3892: unknown;
                };
                renderModel: { method_128: () => void };
                sourceModel: unknown;
            } | null) &
                typeof var20.method_3754
        )(method_7971());
        if (var1 === null) {
            return false;
        }
        var24 = (var1 as { sourceModel: Model | null }).sourceModel;
        var25 = (var1 as typeof var1 & { renderModel: ModelRT7 | null }).renderModel;
        return true;
    };

    const method_7968 = (): boolean => {
        const var1 = (
            var21.method_3754 as ((arg0: {
                field_3888: number;
                field_3889: { field_3524: number; field_3487: number }[];
                field_3890: (number | undefined)[];
                field_3891: number[];
                field_3892: number[];
            }) => {
                settings: {
                    field_3888: unknown;
                    field_3889: { field_3524: unknown; field_3487: unknown }[];
                    field_3890: { method_1494: (arg0: { method_1494: unknown }) => unknown }[];
                    field_3891: unknown;
                    field_3892: unknown;
                };
                renderModel: { method_128: () => void };
                sourceModel: unknown;
            } | null) &
                typeof var21.method_3754
        )(method_7971());
        if (var1 === null) {
            return false;
        }
        var26 = (var1 as { sourceModel: Model | null }).sourceModel;
        var27 = (var1 as typeof var1 & { renderModel: ModelRT7 | null }).renderModel;
        return true;
    };

    const var40 = var31.method_2063;

    const var41 = var31.method_2065;

    var1 = var31.method_2233;

    var2 = var31.method_2234;
    const method_7969 = (arg0: number, arg1: boolean): boolean => {
        if (arg0 < 0) {
            return false;
        }
        let var1 = false;
        let var2: number;
        let var3: number[];
        if (arg1) {
            var2 = var7.method_2927();
            var3 = var7.method_2929() as number[];
        } else {
            var2 = var7.method_2928();
            var3 = var7.method_2930() as number[];
        }
        if (var2 === -1) {
            return false;
        }
        if (arg1) {
            if (var15 === field_6537) {
                var15 = var8![var2]!;
                var16 = var9![var2]!;
            }
        } else if (var17 === field_6537) {
            var17 = var8![var2]!;
            var18 = var9![var2]!;
        }

        if (arg0 === 65535) {
            if (var8![var2] !== undefined) {
                var1 = true;
            }
            var8![var2] = undefined;
        } else {
            if (var8![var2] === undefined || (var8![var2] as (number | undefined) & { field_3524: number }).field_3524 !== arg0 || var9![var2] !== undefined) {
                var1 = true;
            }
            (var8![var2] as number | { field_3524: number } | undefined) = { field_3524: arg0 };
        }
        var9![var2] = undefined;
        if (var3 !== null && var3.length > 0) {
            for (let var4 = 0; var4 < var3.length; var4++) {
                if (var8![var3[var4]] !== undefined) {
                    var1 = true;
                }
                var8![var3[var4]] = undefined;
            }
        }
        if (var1) {
            method_7965();
        }
        return var1;
    };

    const method_7970 = (arg0: boolean): boolean => {
        if ((arg0 && var15 === field_6537) || (!arg0 && var17 === field_6537)) {
            return false;
        }
        let var1 = false;

        if (arg0) {
            const var2 = var7.method_2927();
            if (var8![var2] !== var15 || var16 !== field_6537) {
                if (var8![var2] !== var15) {
                    var8![var2] = var15;
                }
                if (var16 !== field_6537) {
                    var9![var2] = var16;
                }
                var15 = field_6537;
                var16 = field_6537;
                var1 = true;
            }
        } else {
            const var3 = var7.method_2928();
            if (var8![var3] !== var17 || var18 !== field_6537) {
                if (var8![var3] !== var17) {
                    var8![var3] = var17;
                }
                if (var18 !== field_6537) {
                    var9![var3] = var18;
                }
                var17 = field_6537;
                var18 = field_6537;
                var1 = true;
            }
        }
        if (var1) {
            method_7965();
        }
        return var1;
    };

    const var44 = var31.method_3099;

    const var45 = var31.method_3100;
    method_7971 = () => {
        const var1 = new Array<{ field_3524: number; field_3487: number }>(var8!.length);
        for (let var2 = 0; var2 < var8!.length; var2++) {
            if (var8![var2] !== undefined) {
                if ((var8![var2] as (number | undefined) & { field_3524: unknown }).field_3524 !== undefined && (var8![var2] as (number | undefined) & { field_3524: number }).field_3524 !== -1) {
                    (var1[var2] as { field_3524: number; field_3487: number } | { field_3524: number }) = {
                        field_3524: (var8![var2] as (number | undefined) & { field_3524: number }).field_3524
                    };
                } else if ((var8![var2] as (number | undefined) & { field_3487: unknown }).field_3487 !== undefined && (var8![var2] as (number | undefined) & { field_3487: number }).field_3487 !== -1) {
                    (var1[var2] as { field_3524: number; field_3487: number } | { field_3487: number }) = {
                        field_3487: (var8![var2] as (number | undefined) & { field_3487: number }).field_3487
                    };
                }
            }
        }
        return {
            field_3888: var12,
            field_3889: var1,
            field_3890: var9!.slice(0),
            field_3891: var10!.slice(0),
            field_3892: var11!.slice(0)
        };
    };

    return var31;
};
