import type { class_87 } from '../../../unidentified/class_87';
import type { SeqType } from '../config/seqtype/SeqType';
import type { RT7Core } from '../../../graphics/runetek7/RT7Core';
import type { ConfigProvider } from '../../../client/config/ConfigProvider';
import type { class_73 } from '../../../unidentified/class_73';
import { LRUCache } from '../../../datastructure/LRUCache';
import { Model } from '../../../graphics/runetek5/model/Model';
import { ModelRT7 } from '../../../graphics/runetek7/model/ModelRT7';
import { AssetPriority } from '../assetbuilder/AssetPriority';
import { Js5ConfigGroup_ } from '../config/Js5ConfigGroup';
import { PlayerGender } from './PlayerGender';
import { PlayerModelCache } from './PlayerModelCache';

// 783 obf: bootstrap.bfr
export interface PlayerModel {
    // 783 obf: bootstrap.bfr._pbl
    method_2460: () => number;

    // 783 obf: bootstrap.bfr._pbn
    method_2461: (arg0: unknown) => boolean;

    // 783 obf: bootstrap.bfr._pbp
    method_2462: (
        arg0: class_73,
        arg1: (number | undefined)[],
        arg2: (number | undefined)[],
        arg3: number[],
        arg4: unknown,
        arg5: number
    ) => void;

    // 783 obf: bootstrap.bfr._pbr
    method_2463: (arg0: number, arg1: number) => boolean | undefined;

    // 783 obf: bootstrap.bfr._pbu
    method_2464: (arg0: number, arg1: number) => undefined;

    // 783 obf: bootstrap.bfr._pbw
    method_2465: (arg0: number) => void;

    // 783 obf: bootstrap.bfr._pby
    method_2466: () => number;

    // 783 obf: bootstrap.bfr._pca
    method_2467: (arg0: number, arg1: number) => undefined;

    // 783 obf: bootstrap.bfr._jyb
    method_1887: (arg0?: unknown) => Model | null;

    // 783 obf: bootstrap.bfr._nom
    method_1888: (arg0: unknown) => ModelRT7 | null | undefined;

    // 783 obf: bootstrap.bfr._jye
    method_1889: (arg0?: (number | undefined)[]) => Model | null;

    // 783 obf: bootstrap.bfr._noo
    method_1890: (arg0: unknown) => ModelRT7 | null | undefined;

    // 783 obf: bootstrap.bfr._pcc
    method_2468: (arg0: Model | null) => void;

    // 783 obf: bootstrap.bfr._pce
    method_2374: (arg0: { method_2044: (arg0: typeof ConfigProvider) => void; method_2038: () => SeqType }) => undefined;

    // 783 obf: bootstrap.bfr._pcg
    method_2375: () => void;

    // 783 obf: bootstrap.bfr._it
    method_68: () => void;

    // 783 obf: bootstrap.bfr._pcp
    method_2471: (arg0: number) => ModelRT7 | null;

    // 783 obf: bootstrap.bfr._pcq
    method_2472: (arg0: number, arg1: ModelRT7) => void;
}

// 783 obf: bootstrap.bfr.a
const field_5581 = -1;

// 783 obf: bootstrap.bfr.b
// 783 obf: bootstrap.bfr
export const PlayerModel = (arg0: {
    // 783 obf: bootstrap._bi
    js5ResourceProvider: unknown;
    // 783 obf: bootstrap._ie
    field_2052: typeof ConfigProvider;
    // 783 obf: bootstrap._pbo
    field_2920: class_87;
    // 783 obf: bootstrap._cju
    field_2517: unknown;
}) => {
    let var1: (arg0: Model | null) => void;
    let method_7601: () => {
        field_2881: number;
        field_2882: { field_2883: number; field_2884: number }[];
        field_2885: (number | undefined)[];
        field_2886: number[];
    };

    let var3: typeof ConfigProvider;
    let var4: unknown;
    let var5: class_87;
    let var6: class_73;
    let var7: (number | undefined)[] | null = null;
    let var8: (number | undefined)[] | undefined = undefined;
    let var9: number[] | null = null;
    let var10: number = PlayerGender.field_2888;
    let var11 = -1;

    let var12 = false;

    let var13 = field_5581;
    let var14 = field_5581;
    let var15 = field_5581;
    let var16 = field_5581;
    const var17 = [8, 11, 4, 6, 9, 7, 10, 0];
    const var18 = new PlayerModelCache();
    const var19 = new PlayerModelCache();
    const var20 = null;
    const var21 = new LRUCache<ModelRT7>({
        cacheSize: 100,

        // 783 obf: bootstrap.bfr._qc
        method_432(arg0: ModelRT7): void {
            arg0.method_65();
        },

        // 783 obf: bootstrap.bfr._qd
        method_431(arg0: ModelRT7): void {
            arg0.method_66();
        }
    });
    let var22: Model | null = null;
    let var23: ModelRT7 | null = null;
    let var24: Model | null = null;
    let var25: ModelRT7 | null = null;
    if (arg0.js5ResourceProvider !== undefined && arg0.field_2052 !== undefined && arg0.field_2920 !== undefined && arg0.field_2517 !== undefined) {
        const var26: unknown = arg0.js5ResourceProvider;
        var3 = arg0.field_2052;
        var4 = arg0.field_2517;
        var5 = arg0.field_2920;
    } else {
        throw new Error('1586 ');
    }
    const method_7595 = (): void => {
        var23 = var22 = null;
        var25 = var24 = null;
        var12 = true;
    };

    const method_7596 = (): void => {
        var21.method_388();
    };

    const var29 = {
        // 783 obf: bootstrap.bfr._pbl
        method_2460(): number {
            return var11;
        },

        // 783 obf: bootstrap.bfr._pbn
        method_2461(arg0: unknown): boolean {
            if (!var12 || !arg0) {
                return var12;
            }
            var12 = false;
            return true;
        },

        // 783 obf: bootstrap.bfr._pbp
        method_2462(
            arg0: class_73,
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
            var10 = arg4 ? PlayerGender.field_2890 : PlayerGender.field_2889;
            var11 = arg5;
            var13 = field_5581;
            var14 = field_5581;
            var15 = field_5581;
            var16 = field_5581;
            method_7595();
            method_7596();
        },

        // 783 obf: bootstrap.bfr._pbr
        method_2463(arg0: number, arg1: number) {
            const var1 = var17[arg0];
            if (var7![var1] !== undefined && (var7![var1] as number & { field_2884: unknown }).field_2884 !== undefined && (var7![var1] as number & { field_2883: unknown }).field_2883 === undefined && (var7![var1] as number & { field_2884: number }).field_2884 === arg1) {
                return;
            }
            (var7![var1] as number | { field_2884: number } | undefined) = { field_2884: arg1 };
            method_7595();
            return true;
        },

        method_2464(arg0: number, arg1: number) {
            if (var9![arg0] === arg1) {
                return;
            }
            var9![arg0] = arg1;
            method_7595();
            method_7596();
        },

        method_2465(arg0: number): void {
            var10 = arg0;
            method_7595();
        },

        method_2466: (): number => var10,

        method_2467(arg0: number, arg1: number) {
            if (arg1 === -1 && var7![arg0] === undefined) {
                return;
            }
            if (var7![arg0] !== undefined && (var7![arg0] as number & { field_2883: unknown }).field_2883 !== undefined && (var7![arg0] as number & { field_2884: unknown }).field_2884 === undefined && (var7![arg0] as number & { field_2883: number }).field_2883 === arg1) {
                return;
            }
            if (arg1 === -1) {
                var7![arg0] = undefined;
            } else {
                (var7![arg0] as number | { field_2883: number } | undefined) = { field_2883: arg1 };
            }
            method_7595();
        },

        method_1887(arg0?: unknown) {
            let var1_2: number | undefined = undefined;

            if (var11 !== -1) {
                const var2 = var3.method_2019(Js5ConfigGroup_.field_1125.field_634, var11);
                if (var2 === null) {
                    return null;
                }
                return (
                    var2 as typeof var2 & { method_1887: (arg0: unknown, arg1: unknown, arg2: number, arg3: unknown) => Model | null }
                ).method_1887(arg0, var4, AssetPriority.field_2237, undefined);
            }
            if (var22 !== null) {
                return var22;
            }
            if (method_7597() && var22 !== null) {
                return var22;
            }
            let var3_2 = true;
            for (let var4_2 = 0; var4_2 < var7!.length; var4_2++) {
                if (var7![var4_2] === undefined) {
                    continue;
                } else if ((var7![var4_2] as (number | undefined) & { field_2884: unknown }).field_2884 !== undefined) {
                    const var5 = var3.method_2019(
                        Js5ConfigGroup_.field_1118.field_634,
                        (var7![var4_2] as (number | undefined) & { field_2884: number }).field_2884
                    ) as {
                        // 783 obf: bootstrap._jxz
                        method_2451: () => unknown;

                        // 783 obf: bootstrap._jyb
                        method_1887: () => unknown;
                    };
                    if (var5 === null) {
                        var3_2 = false;
                    } else if (!var5.method_2451()) {
                        var3_2 = false;
                    }
                } else if ((var7![var4_2] as (number | undefined) & { field_2883: unknown }).field_2883 !== undefined) {
                    const var6 = var3.method_2019(
                        Js5ConfigGroup_.field_1126.field_634,
                        (var7![var4_2] as (number | undefined) & { field_2883: number }).field_2883
                    ) as {
                        // 783 obf: bootstrap._jxz
                        method_2451: (arg0: boolean, arg1: number | undefined) => unknown;

                        // 783 obf: bootstrap._jyb
                        method_1887: (arg0: boolean, arg1: number | undefined) => Model | null;
                    };

                    if (var8 !== undefined) {
                        var1_2 = var8[var4_2];
                    }
                    if (var6 === null) {
                        var3_2 = false;
                    } else if (!var6.method_2451(var10 === PlayerGender.field_2890, var1_2)) {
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
                } else if ((var7![var8_2] as (number | undefined) & { field_2884: unknown }).field_2884 !== undefined) {
                    const var9 = var3.method_2019(
                        Js5ConfigGroup_.field_1118.field_634,
                        (var7![var8_2] as (number | undefined) & { field_2884: number }).field_2884
                    ) as {
                        // 783 obf: bootstrap._jxz
                        method_2451: () => unknown;

                        // 783 obf: bootstrap._jyb
                        method_1887: () => unknown;
                    };
                    var7_2[var8_2] = var9.method_1887();
                } else if ((var7![var8_2] as (number | undefined) & { field_2883: unknown }).field_2883 !== undefined) {
                    const var10_2 = var3.method_2019(
                        Js5ConfigGroup_.field_1126.field_634,
                        (var7![var8_2] as (number | undefined) & { field_2883: number }).field_2883
                    ) as {
                        // 783 obf: bootstrap._jxz
                        method_2451: (arg0: boolean, arg1: number | undefined) => unknown;

                        // 783 obf: bootstrap._jyb
                        method_1887: (arg0: boolean, arg1: number | undefined) => Model | null;
                    };

                    if (var8 !== undefined) {
                        var1_2 = var8[var8_2];
                    }
                    var7_2[var8_2] = var10_2.method_1887(var10 === PlayerGender.field_2890, var1_2);
                }
            }
            var22 = new (Model as (new (arg0: undefined, arg1: typeof var7_2) => Model) & typeof Model)(undefined, var7_2);
            var1(var22);
            var22.method_1828(64);
            return var22;
        },

        // 783 obf: bootstrap.bfr._nom
        method_1888(arg0?: typeof RT7Core) {
            if (var11 !== -1) {
                const var1 = var3.method_2019(Js5ConfigGroup_.field_1125.field_634, var11);
                if (var1 === null) {
                    return null;
                }
                return (
                    var1 as typeof var1 & {
                        method_1888: (arg0: unknown, arg1: unknown, arg2: number, arg3: unknown) => ModelRT7 | null | undefined;
                    }
                ).method_1888(arg0, var4, AssetPriority.field_2237, undefined);
            }
            if (var23 !== null) {
                return var23;
            }
            if (method_7597() && var23 !== null) {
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
                    var18.method_2453 as ((
                        arg0: typeof var23,
                        arg1: typeof var22,
                        arg2: {
                            field_2881: number;
                            field_2882: { field_2883: number; field_2884: number }[];
                            field_2885: (number | undefined)[];
                            field_2886: number[];
                        }
                    ) => ReturnType<typeof var18.method_2453>) &
                        typeof var18.method_2453
                )(var23, var22, method_7601());
            }
            var12 = true;
            return var23;
        },

        // 783 obf: bootstrap.bfr._jye
        method_1889(arg0?: (number | undefined)[]) {
            let var1_2: number | undefined = undefined;

            if (var11 !== -1) {
                const var2 = var3.method_2019(Js5ConfigGroup_.field_1125.field_634, var11);
                if (var2 === null) {
                    return null;
                }
                return (var2 as typeof var2 & { method_1889: (arg0: unknown) => Model | null }).method_1889(undefined);
            }
            if (var24 !== null) {
                return var24;
            }
            if (method_7598() && var24 !== null) {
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
                } else if ((var3_2[var5] as (number | undefined) & { field_2884: unknown }).field_2884 !== undefined) {
                    const var6 = var3.method_2019(
                        Js5ConfigGroup_.field_1118.field_634,
                        (var3_2[var5] as (number | undefined) & { field_2884: number }).field_2884
                    ) as {
                        // 783 obf: bootstrap._jyc
                        method_2452: () => unknown;

                        // 783 obf: bootstrap._jye
                        method_1889: () => unknown;
                    };
                    if (var6 === null) {
                        var4 = false;
                    } else if (!var6.method_2452()) {
                        var4 = false;
                    }
                } else if ((var3_2[var5] as (number | undefined) & { field_2883: unknown }).field_2883 !== undefined) {
                    const var7_2 = var3.method_2019(
                        Js5ConfigGroup_.field_1126.field_634,
                        (var3_2[var5] as (number | undefined) & { field_2883: number }).field_2883
                    ) as {
                        // 783 obf: bootstrap._jyc
                        method_2452: (arg0: boolean, arg1: number | undefined) => unknown;

                        // 783 obf: bootstrap._jye
                        method_1889: (arg0: boolean, arg1: number | undefined) => Model | null;
                    };

                    if (arg0 === undefined && var8 !== undefined) {
                        var1_2 = var8[var5];
                    }
                    if (var7_2 === null) {
                        var4 = false;
                    } else if (!var7_2.method_2452(var10 === PlayerGender.field_2890, var1_2)) {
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
                } else if ((var3_2[var9] as (number | undefined) & { field_2884: unknown }).field_2884 !== undefined) {
                    const var10_2 = var3.method_2019(
                        Js5ConfigGroup_.field_1118.field_634,
                        (var3_2[var9] as (number | undefined) & { field_2884: number }).field_2884
                    ) as {
                        // 783 obf: bootstrap._jyc
                        method_2452: () => unknown;

                        // 783 obf: bootstrap._jye
                        method_1889: () => unknown;
                    };
                    var8_2[var9] = var10_2.method_1889();
                } else if ((var3_2[var9] as (number | undefined) & { field_2883: unknown }).field_2883 !== undefined) {
                    const var11_2 = var3.method_2019(
                        Js5ConfigGroup_.field_1126.field_634,
                        (var3_2[var9] as (number | undefined) & { field_2883: number }).field_2883
                    ) as {
                        // 783 obf: bootstrap._jyc
                        method_2452: (arg0: boolean, arg1: number | undefined) => unknown;

                        // 783 obf: bootstrap._jye
                        method_1889: (arg0: boolean, arg1: number | undefined) => Model | null;
                    };

                    if (arg0 === undefined && var8 !== undefined) {
                        var1_2 = var8[var9];
                    }
                    var8_2[var9] = var11_2.method_1889(var10 === PlayerGender.field_2890, var1_2);
                }
            }
            const var12 = new (Model as (new (arg0: undefined, arg1: typeof var8_2) => Model) & typeof Model)(undefined, var8_2);
            var1(var12);
            var12.method_1828(64);
            if (arg0 === undefined) {
                var24 = var12;
            }
            return var12;
        },

        // 783 obf: bootstrap.bfr._noo
        method_1890(arg0?: typeof RT7Core) {
            if (var11 !== -1) {
                const var1 = var3.method_2019(Js5ConfigGroup_.field_1125.field_634, var11);
                if (var1 === null) {
                    return null;
                }
                return (var1 as typeof var1 & { method_1890: (arg0: unknown, arg1: unknown) => ModelRT7 | null | undefined }).method_1890(
                    arg0,
                    undefined
                );
            }
            if (var25 !== null) {
                return var25;
            }
            if (method_7598() && var25 !== null) {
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
                    var19.method_2453 as ((
                        arg0: typeof var25,
                        arg1: typeof var24,
                        arg2: {
                            field_2881: number;
                            field_2882: { field_2883: number; field_2884: number }[];
                            field_2885: (number | undefined)[];
                            field_2886: number[];
                        }
                    ) => ReturnType<typeof var19.method_2453>) &
                        typeof var19.method_2453
                )(var25, var24, method_7601());
            }
            return var25;
        },

        // 783 obf: bootstrap.bfr._pcc
        method_2468(arg0: Model | null): void {
            const var1 = var5.method_2458();
            const var2 = var5.method_2459();
            for (let var3 = 0; var3 < 10; var3++) {
                for (let var4 = 0; var4 < var1[var3].length; var4++) {
                    if (var9![var3] < var2[var3][var4].length) {
                        arg0!.method_1826(var1[var3][var4], var2[var3][var4][var9![var3]]);
                    }
                }
            }
        },

        method_2374(arg0) {
            if (arg0 === null) {
                return;
            }
            arg0.method_2044(var3);
            const var1 = arg0.method_2038();
            if (var1 === null) {
                return;
            }
            if (var1.method_2469() !== -1) {
                method_7599(var1.method_2469(), true);
            } else {
                method_7600(true);
            }
            if (var1.method_2470() !== -1) {
                method_7599(var1.method_2470(), false);
            } else {
                method_7600(false);
            }
        },

        method_2375(): void {
            method_7600(true);
            method_7600(false);
        },

        // 783 obf: bootstrap.bfr._it
        method_68(): void {
            var18.method_68();
            var19.method_68();
            var21.method_388();
        },

        // 783 obf: bootstrap.bfr._pcp
        method_2471(arg0: number) {
            return var21.find(arg0);
        },

        // 783 obf: bootstrap.bfr._pcq
        method_2472(arg0: number, arg1: ModelRT7): void {
            var21.put(arg1, 1, arg0);
        }
    } as PlayerModel;

    const var30 = var29.method_2463;

    const var31 = var29.method_2464;

    const var32 = var29.method_2465;

    const var33 = var29.method_2465;

    const var34 = var29.method_2467;
    const method_7597 = (): boolean => {
        const var1 = (
            var18.method_2454 as ((arg0: {
                field_2881: number;
                field_2882: { field_2883: number; field_2884: number }[];
                field_2885: (number | undefined)[];
                field_2886: number[];
            }) => {
                settings: {
                    field_2881: unknown;
                    field_2882: { field_2883: unknown; field_2884: unknown }[];
                    field_2885: { method_1759: (arg0: { method_1759: unknown }) => unknown }[];
                    field_2886: unknown[];
                };
                renderModel: { method_66: () => void };
                sourceModel: unknown;
            } | null) &
                typeof var18.method_2454
        )(method_7601());
        if (var1 === null) {
            return false;
        }
        var22 = (var1 as { sourceModel: Model | null }).sourceModel;
        var23 = (var1 as typeof var1 & { renderModel: ModelRT7 | null }).renderModel;
        return true;
    };

    const method_7598 = (): boolean => {
        const var1 = (
            var19.method_2454 as ((arg0: {
                field_2881: number;
                field_2882: { field_2883: number; field_2884: number }[];
                field_2885: (number | undefined)[];
                field_2886: number[];
            }) => {
                settings: {
                    field_2881: unknown;
                    field_2882: { field_2883: unknown; field_2884: unknown }[];
                    field_2885: { method_1759: (arg0: { method_1759: unknown }) => unknown }[];
                    field_2886: unknown[];
                };
                renderModel: { method_66: () => void };
                sourceModel: unknown;
            } | null) &
                typeof var19.method_2454
        )(method_7601());
        if (var1 === null) {
            return false;
        }
        var24 = (var1 as { sourceModel: Model | null }).sourceModel;
        var25 = (var1 as typeof var1 & { renderModel: ModelRT7 | null }).renderModel;
        return true;
    };

    const var37 = var29.method_1887;

    const var38 = var29.method_1889;

    var1 = var29.method_2468;
    const method_7599 = (arg0: number, arg1: boolean): boolean => {
        if (arg0 < 0) {
            return false;
        }
        let var1 = false;
        let var2: number;
        let var3: number[];
        if (arg1) {
            var2 = var6.method_2473();
            var3 = var6.method_2474() as number[];
        } else {
            var2 = var6.method_2475();
            var3 = var6.method_2476() as number[];
        }
        if (var2 === -1) {
            return false;
        }
        if (arg1) {
            if (var13 === field_5581) {
                var13 = var7![var2]!;
                var14 = var8![var2]!;
            }
        } else if (var15 === field_5581) {
            var15 = var7![var2]!;
            var16 = var8![var2]!;
        }

        if (arg0 === 65535) {
            if (var7![var2] !== undefined) {
                var1 = true;
            }
            var7![var2] = undefined;
        } else {
            if (var7![var2] === undefined || (var7![var2] as (number | undefined) & { field_2883: number }).field_2883 !== arg0 || var8![var2] !== undefined) {
                var1 = true;
            }
            (var7![var2] as number | { field_2883: number } | undefined) = { field_2883: arg0 };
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
            method_7595();
        }
        return var1;
    };

    const method_7600 = (arg0: boolean): boolean => {
        if ((arg0 && var13 === field_5581) || (!arg0 && var15 === field_5581)) {
            return false;
        }
        let var1 = false;

        if (arg0) {
            const var2 = var6.method_2473();
            if (var7![var2] !== var13 || var14 !== field_5581) {
                if (var7![var2] !== var13) {
                    var7![var2] = var13;
                }
                if (var14 !== field_5581) {
                    var8![var2] = var14;
                }
                var13 = field_5581;
                var14 = field_5581;
                var1 = true;
            }
        } else {
            const var3 = var6.method_2475();
            if (var7![var3] !== var15 || var16 !== field_5581) {
                if (var7![var3] !== var15) {
                    var7![var3] = var15;
                }
                if (var16 !== field_5581) {
                    var8![var3] = var16;
                }
                var15 = field_5581;
                var16 = field_5581;
                var1 = true;
            }
        }
        if (var1) {
            method_7595();
        }
        return var1;
    };

    const var41 = var29.method_2374;

    const var42 = var29.method_2375;
    method_7601 = () => {
        const var1 = new Array<{ field_2883: number; field_2884: number }>(var7!.length);
        for (let var2 = 0; var2 < var7!.length; var2++) {
            if (var7![var2] !== undefined) {
                if ((var7![var2] as (number | undefined) & { field_2883: unknown }).field_2883 !== undefined && (var7![var2] as (number | undefined) & { field_2883: number }).field_2883 !== -1) {
                    (var1[var2] as { field_2883: number; field_2884: number } | { field_2883: number }) = {
                        field_2883: (var7![var2] as (number | undefined) & { field_2883: number }).field_2883
                    };
                } else if ((var7![var2] as (number | undefined) & { field_2884: unknown }).field_2884 !== undefined && (var7![var2] as (number | undefined) & { field_2884: number }).field_2884 !== -1) {
                    (var1[var2] as { field_2883: number; field_2884: number } | { field_2884: number }) = {
                        field_2884: (var7![var2] as (number | undefined) & { field_2884: number }).field_2884
                    };
                }
            }
        }
        return {
            field_2881: var10,
            field_2882: var1,
            field_2885: var8!.slice(0),
            field_2886: var9!.slice(0)
        };
    };

    return var29;
};
