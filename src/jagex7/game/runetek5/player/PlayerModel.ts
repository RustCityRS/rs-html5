import type { class_79 } from '../../../unidentified/class_79';
import type { SeqType } from '../config/seqtype/SeqType';
import type { RT7Core } from '../../../graphics/runetek7/RT7Core';
import type { ConfigProvider } from '../../../client/config/ConfigProvider';
import type { class_123 } from '../../../unidentified/class_123';
import { LRUCache } from '../../../datastructure/LRUCache';
import { Model } from '../../../graphics/runetek5/model/Model';
import { ModelRT7 } from '../../../graphics/runetek7/model/ModelRT7';
import { AssetPriority } from '../assetbuilder/AssetPriority';
import { Js5ConfigGroup_ } from '../config/Js5ConfigGroup';
import { PlayerGender } from './PlayerGender';
import { PlayerModelCache } from './PlayerModelCache';

// 855 obf: bootstrap.cbe
export interface PlayerModel {
    // 855 obf: bootstrap.cbe._qac
    method_3061: () => number;

    // 855 obf: bootstrap.cbe._qad
    method_3062: (arg0: unknown) => boolean;

    // 855 obf: bootstrap.cbe._qaf
    method_3063: (
        arg0: class_123,
        arg1: (number | undefined)[],
        arg2: (number | undefined)[],
        arg3: number[],
        arg4: number[],
        arg5: unknown,
        arg6: number
    ) => void;

    // 855 obf: bootstrap.cbe._qag
    method_2512: (arg0: number, arg1: number) => boolean | undefined;

    // 855 obf: bootstrap.cbe._qaj
    method_2513: (arg0: number, arg1: number) => undefined;

    // 855 obf: bootstrap.cbe._qak
    method_2514: (arg0: number, arg1: number) => undefined;

    // 855 obf: bootstrap.cbe._qam
    method_2515: (arg0: number) => void;

    // 855 obf: bootstrap.cbe._qao
    method_2508: () => number;

    // 855 obf: bootstrap.cbe._qaq
    method_2516: (arg0: number, arg1: number) => undefined;

    // 855 obf: bootstrap.cbe._kjm
    method_2478: (arg0?: unknown) => Model | null;

    // 855 obf: bootstrap.cbe._oke
    method_2847: (arg0: unknown) => ModelRT7 | null | undefined;

    // 855 obf: bootstrap.cbe._kjp
    method_2480: (arg0?: (number | undefined)[]) => Model | null;

    // 855 obf: bootstrap.cbe._oki
    method_2844: (arg0: unknown) => ModelRT7 | null | undefined;

    // 855 obf: bootstrap.cbe._qar
    method_3064: (arg0: Model | null) => void;

    // 855 obf: bootstrap.cbe._qat
    method_3065: (arg0: Model | null) => void;

    // 855 obf: bootstrap.cbe._qau
    method_2845: (arg0: { method_1713: (arg0: typeof ConfigProvider) => void; method_1707: () => SeqType }) => undefined;

    // 855 obf: bootstrap.cbe._qav
    method_2846: () => void;

    // 855 obf: bootstrap.cbe._jd
    method_93: () => void;

    // 855 obf: bootstrap.cbe._qbh
    method_3068: (arg0: number) => ModelRT7 | null;

    // 855 obf: bootstrap.cbe._qbj
    method_3069: (arg0: number, arg1: ModelRT7) => void;
}

// 855 obf: bootstrap.cbe.a
const field_5967 = -1;

// 855 obf: bootstrap.cbe.b
// 855 obf: bootstrap.cbe
export const PlayerModel = (arg0: {
    // 855 obf: bootstrap._bj
    js5ResourceProvider: unknown;
    // 855 obf: bootstrap._il
    field_1634: typeof ConfigProvider;
    // 855 obf: bootstrap._qae
    field_3298: class_79;
    // 855 obf: bootstrap._ckr
    field_2016: unknown;
}) => {
    let var1: (arg0: Model | null) => void;
    let var2: (arg0: Model | null) => void;
    let method_7888: () => {
        field_3292: number;
        field_3293: { field_3294: number; field_3098: number }[];
        field_3295: (number | undefined)[];
        field_3296: number[];
        field_3297: number[];
    };

    let var4: typeof ConfigProvider;
    let var5: unknown;
    let var6: class_79;
    let var7: class_123;
    let var8: (number | undefined)[] | null = null;
    let var9: (number | undefined)[] | undefined = undefined;
    let var10: number[] | null = null;
    let var11: number[] | null = null;
    let var12: number = PlayerGender.field_3192;
    let var13 = -1;

    let var14 = false;

    let var15 = field_5967;
    let var16 = field_5967;
    let var17 = field_5967;
    let var18 = field_5967;
    const var19 = [8, 11, 4, 6, 9, 7, 10, 0];
    const var20 = new PlayerModelCache();
    const var21 = new PlayerModelCache();
    const var22 = null;
    const var23 = new LRUCache<ModelRT7>({
        cacheSize: 100,

        // 855 obf: bootstrap.cbe._qk
        method_452(arg0: ModelRT7): void {
            arg0.method_90();
        },

        // 855 obf: bootstrap.cbe._ql
        method_451(arg0: ModelRT7): void {
            arg0.method_91();
        }
    });
    let var24: Model | null = null;
    let var25: ModelRT7 | null = null;
    let var26: Model | null = null;
    let var27: ModelRT7 | null = null;
    if (arg0.js5ResourceProvider !== undefined && arg0.field_1634 !== undefined && arg0.field_3298 !== undefined && arg0.field_2016 !== undefined) {
        const var28: unknown = arg0.js5ResourceProvider;
        var4 = arg0.field_1634;
        var5 = arg0.field_2016;
        var6 = arg0.field_3298;
    } else {
        throw new Error('1495 ');
    }
    const method_7882 = (): void => {
        var25 = var24 = null;
        var27 = var26 = null;
        var14 = true;
    };

    const method_7883 = (): void => {
        var23.method_380();
    };

    const var31 = {
        // 855 obf: bootstrap.cbe._qac
        method_3061(): number {
            return var13;
        },

        // 855 obf: bootstrap.cbe._qad
        method_3062(arg0: unknown): boolean {
            if (!var14 || !arg0) {
                return var14;
            }
            var14 = false;
            return true;
        },

        // 855 obf: bootstrap.cbe._qaf
        method_3063(
            arg0: class_123,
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
            var12 = arg5 ? PlayerGender.field_3194 : PlayerGender.field_3193;
            var13 = arg6;
            var15 = field_5967;
            var16 = field_5967;
            var17 = field_5967;
            var18 = field_5967;
            method_7882();
            method_7883();
        },

        // 855 obf: bootstrap.cbe._qag
        method_2512(arg0: number, arg1: number) {
            const var1 = var19[arg0];
            if (var8![var1] !== undefined && (var8![var1] as number & { field_3098: unknown }).field_3098 !== undefined && (var8![var1] as number & { field_3294: unknown }).field_3294 === undefined && (var8![var1] as number & { field_3098: number }).field_3098 === arg1) {
                return;
            }
            (var8![var1] as number | { field_3098: number } | undefined) = { field_3098: arg1 };
            method_7882();
            return true;
        },

        method_2513(arg0: number, arg1: number) {
            if (var10![arg0] === arg1) {
                return;
            }
            var10![arg0] = arg1;
            method_7882();
            method_7883();
        },

        method_2514(arg0: number, arg1: number) {
            if (var11![arg0] === arg1) {
                return;
            }
            var11![arg0] = arg1;
            method_7882();
            method_7883();
        },

        method_2515(arg0: number): void {
            var12 = arg0;
            method_7882();
        },

        method_2508: (): number => var12,

        method_2516(arg0: number, arg1: number) {
            if (arg1 === -1 && var8![arg0] === undefined) {
                return;
            }
            if (var8![arg0] !== undefined && (var8![arg0] as number & { field_3294: unknown }).field_3294 !== undefined && (var8![arg0] as number & { field_3098: unknown }).field_3098 === undefined && (var8![arg0] as number & { field_3294: number }).field_3294 === arg1) {
                return;
            }
            if (arg1 === -1) {
                var8![arg0] = undefined;
            } else {
                (var8![arg0] as number | { field_3294: number } | undefined) = { field_3294: arg1 };
            }
            method_7882();
        },

        method_2478(arg0?: unknown) {
            let var1_2: number | undefined = undefined;

            if (var13 !== -1) {
                const var2_2 = var4.method_1317(Js5ConfigGroup_.field_339.field_330, var13);
                if (var2_2 === null) {
                    return null;
                }
                return (
                    var2_2 as typeof var2_2 & { method_2478: (arg0: unknown, arg1: unknown, arg2: number, arg3: unknown) => Model | null }
                ).method_2478(arg0, var5, AssetPriority.field_2000, undefined);
            }
            if (var24 !== null) {
                return var24;
            }
            if (method_7884() && var24 !== null) {
                return var24;
            }
            let var3 = true;
            for (let var4_2 = 0; var4_2 < var8!.length; var4_2++) {
                if (var8![var4_2] === undefined) {
                    continue;
                } else if ((var8![var4_2] as (number | undefined) & { field_3098: unknown }).field_3098 !== undefined) {
                    const var5_2 = var4.method_1317(
                        Js5ConfigGroup_.field_332.field_330,
                        (var8![var4_2] as (number | undefined) & { field_3098: number }).field_3098
                    ) as {
                        // 855 obf: bootstrap._kjk
                        method_2477: () => unknown;

                        // 855 obf: bootstrap._kjm
                        method_2478: () => unknown;
                    };
                    if (var5_2 === null) {
                        var3 = false;
                    } else if (!var5_2.method_2477()) {
                        var3 = false;
                    }
                } else if ((var8![var4_2] as (number | undefined) & { field_3294: unknown }).field_3294 !== undefined) {
                    const var6 = var4.method_1317(
                        Js5ConfigGroup_.field_340.field_330,
                        (var8![var4_2] as (number | undefined) & { field_3294: number }).field_3294
                    ) as {
                        // 855 obf: bootstrap._kjk
                        method_2477: (arg0: boolean, arg1: number | undefined) => unknown;

                        // 855 obf: bootstrap._kjm
                        method_2478: (arg0: boolean, arg1: number | undefined) => Model | null;
                    };

                    if (var9 !== undefined) {
                        var1_2 = var9[var4_2];
                    }
                    if (var6 === null) {
                        var3 = false;
                    } else if (!var6.method_2477(var12 === PlayerGender.field_3194, var1_2)) {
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
                } else if ((var8![var8_2] as (number | undefined) & { field_3098: unknown }).field_3098 !== undefined) {
                    const var9_2 = var4.method_1317(
                        Js5ConfigGroup_.field_332.field_330,
                        (var8![var8_2] as (number | undefined) & { field_3098: number }).field_3098
                    ) as {
                        // 855 obf: bootstrap._kjk
                        method_2477: () => unknown;

                        // 855 obf: bootstrap._kjm
                        method_2478: () => unknown;
                    };
                    var7[var8_2] = var9_2.method_2478();
                } else if ((var8![var8_2] as (number | undefined) & { field_3294: unknown }).field_3294 !== undefined) {
                    const var10 = var4.method_1317(
                        Js5ConfigGroup_.field_340.field_330,
                        (var8![var8_2] as (number | undefined) & { field_3294: number }).field_3294
                    ) as {
                        // 855 obf: bootstrap._kjk
                        method_2477: (arg0: boolean, arg1: number | undefined) => unknown;

                        // 855 obf: bootstrap._kjm
                        method_2478: (arg0: boolean, arg1: number | undefined) => Model | null;
                    };

                    if (var9 !== undefined) {
                        var1_2 = var9[var8_2];
                    }
                    var7[var8_2] = var10.method_2478(var12 === PlayerGender.field_3194, var1_2);
                }
            }
            var24 = new (Model as (new (arg0: undefined, arg1: typeof var7) => Model) & typeof Model)(undefined, var7);
            var1(var24);
            var2(var24);
            var24.method_1948(64);
            return var24;
        },

        // 855 obf: bootstrap.cbe._oke
        method_2847(arg0?: typeof RT7Core) {
            if (var13 !== -1) {
                const var1 = var4.method_1317(Js5ConfigGroup_.field_339.field_330, var13);
                if (var1 === null) {
                    return null;
                }
                return (
                    var1 as typeof var1 & {
                        method_2847: (arg0: unknown, arg1: unknown, arg2: number, arg3: unknown) => ModelRT7 | null | undefined;
                    }
                ).method_2847(arg0, var5, AssetPriority.field_2000, undefined);
            }
            if (var25 !== null) {
                return var25;
            }
            if (method_7884() && var25 !== null) {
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
                    var20.method_3054 as ((
                        arg0: typeof var25,
                        arg1: typeof var24,
                        arg2: {
                            field_3292: number;
                            field_3293: { field_3294: number; field_3098: number }[];
                            field_3295: (number | undefined)[];
                            field_3296: number[];
                            field_3297: number[];
                        }
                    ) => ReturnType<typeof var20.method_3054>) &
                        typeof var20.method_3054
                )(var25, var24, method_7888());
            }
            var14 = true;
            return var25;
        },

        // 855 obf: bootstrap.cbe._kjp
        method_2480(arg0?: (number | undefined)[]) {
            let var1_2: number | undefined = undefined;

            if (var13 !== -1) {
                const var2_2 = var4.method_1317(Js5ConfigGroup_.field_339.field_330, var13);
                if (var2_2 === null) {
                    return null;
                }
                return (var2_2 as typeof var2_2 & { method_2480: (arg0: unknown) => Model | null }).method_2480(undefined);
            }
            if (var26 !== null) {
                return var26;
            }
            if (method_7885() && var26 !== null) {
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
                } else if ((var3[var5] as (number | undefined) & { field_3098: unknown }).field_3098 !== undefined) {
                    const var6 = var4.method_1317(
                        Js5ConfigGroup_.field_332.field_330,
                        (var3[var5] as (number | undefined) & { field_3098: number }).field_3098
                    ) as {
                        // 855 obf: bootstrap._kjn
                        method_2479: () => unknown;

                        // 855 obf: bootstrap._kjp
                        method_2480: () => unknown;
                    };
                    if (var6 === null) {
                        var4_2 = false;
                    } else if (!var6.method_2479()) {
                        var4_2 = false;
                    }
                } else if ((var3[var5] as (number | undefined) & { field_3294: unknown }).field_3294 !== undefined) {
                    const var7 = var4.method_1317(
                        Js5ConfigGroup_.field_340.field_330,
                        (var3[var5] as (number | undefined) & { field_3294: number }).field_3294
                    ) as {
                        // 855 obf: bootstrap._kjn
                        method_2479: (arg0: boolean, arg1: number | undefined) => unknown;

                        // 855 obf: bootstrap._kjp
                        method_2480: (arg0: boolean, arg1: number | undefined) => Model | null;
                    };

                    if (arg0 === undefined && var9 !== undefined) {
                        var1_2 = var9[var5];
                    }
                    if (var7 === null) {
                        var4_2 = false;
                    } else if (!var7.method_2479(var12 === PlayerGender.field_3194, var1_2)) {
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
                } else if ((var3[var9_2] as (number | undefined) & { field_3098: unknown }).field_3098 !== undefined) {
                    const var10 = var4.method_1317(
                        Js5ConfigGroup_.field_332.field_330,
                        (var3[var9_2] as (number | undefined) & { field_3098: number }).field_3098
                    ) as {
                        // 855 obf: bootstrap._kjn
                        method_2479: () => unknown;

                        // 855 obf: bootstrap._kjp
                        method_2480: () => unknown;
                    };
                    var8_2[var9_2] = var10.method_2480();
                } else if ((var3[var9_2] as (number | undefined) & { field_3294: unknown }).field_3294 !== undefined) {
                    const var11 = var4.method_1317(
                        Js5ConfigGroup_.field_340.field_330,
                        (var3[var9_2] as (number | undefined) & { field_3294: number }).field_3294
                    ) as {
                        // 855 obf: bootstrap._kjn
                        method_2479: (arg0: boolean, arg1: number | undefined) => unknown;

                        // 855 obf: bootstrap._kjp
                        method_2480: (arg0: boolean, arg1: number | undefined) => Model | null;
                    };

                    if (arg0 === undefined && var9 !== undefined) {
                        var1_2 = var9[var9_2];
                    }
                    var8_2[var9_2] = var11.method_2480(var12 === PlayerGender.field_3194, var1_2);
                }
            }
            const var12_2 = new (Model as (new (arg0: undefined, arg1: typeof var8_2) => Model) & typeof Model)(undefined, var8_2);
            var1(var12_2);
            var2(var24);
            var12_2.method_1948(64);
            if (arg0 === undefined) {
                var26 = var12_2;
            }
            return var12_2;
        },

        // 855 obf: bootstrap.cbe._oki
        method_2844(arg0?: typeof RT7Core) {
            if (var13 !== -1) {
                const var1 = var4.method_1317(Js5ConfigGroup_.field_339.field_330, var13);
                if (var1 === null) {
                    return null;
                }
                return (var1 as typeof var1 & { method_2844: (arg0: unknown, arg1: unknown) => ModelRT7 | null | undefined }).method_2844(
                    arg0,
                    undefined
                );
            }
            if (var27 !== null) {
                return var27;
            }
            if (method_7885() && var27 !== null) {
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
                    var21.method_3054 as ((
                        arg0: typeof var27,
                        arg1: typeof var26,
                        arg2: {
                            field_3292: number;
                            field_3293: { field_3294: number; field_3098: number }[];
                            field_3295: (number | undefined)[];
                            field_3296: number[];
                            field_3297: number[];
                        }
                    ) => ReturnType<typeof var21.method_3054>) &
                        typeof var21.method_3054
                )(var27, var26, method_7888());
            }
            return var27;
        },

        // 855 obf: bootstrap.cbe._qar
        method_3064(arg0: Model | null): void {
            const var1 = var6.method_3057();
            const var2 = var6.method_3058();
            for (let var3 = 0; var3 < 10; var3++) {
                for (let var4 = 0; var4 < var1[var3].length; var4++) {
                    if (var10![var3] < var2[var3][var4].length) {
                        arg0!.method_1945(var1[var3][var4], var2[var3][var4][var10![var3]]);
                    }
                }
            }
        },

        method_3065(arg0: Model | null): void {
            const var1 = var6.method_3059();
            const var2 = var6.method_3060();
            for (let var3 = 0; var3 < 10; var3++) {
                for (let var4 = 0; var4 < var1[var3].length; var4++) {
                    if (var11![var3] < var2[var3][var4].length) {
                        arg0!.method_1947(var1[var3][var4], var2[var3][var4][var11![var3]]);
                    }
                }
            }
        },

        method_2845(arg0) {
            if (arg0 === null) {
                return;
            }
            arg0.method_1713(var4);
            const var1 = arg0.method_1707();
            if (var1 === null) {
                return;
            }
            if (var1.method_3066() !== -1) {
                method_7886(var1.method_3066(), true);
            } else {
                method_7887(true);
            }
            if (var1.method_3067() !== -1) {
                method_7886(var1.method_3067(), false);
            } else {
                method_7887(false);
            }
        },

        method_2846(): void {
            method_7887(true);
            method_7887(false);
        },

        // 855 obf: bootstrap.cbe._jd
        method_93(): void {
            var20.method_93();
            var21.method_93();
            var23.method_380();
        },

        // 855 obf: bootstrap.cbe._qbh
        method_3068(arg0: number) {
            return var23.find(arg0);
        },

        // 855 obf: bootstrap.cbe._qbj
        method_3069(arg0: number, arg1: ModelRT7): void {
            var23.put(arg1, 1, arg0);
        }
    } as PlayerModel;

    const var32 = var31.method_2512;

    const var33 = var31.method_2513;

    const var34 = var31.method_2514;

    const var35 = var31.method_2515;

    const var36 = var31.method_2515;

    const var37 = var31.method_2516;
    const method_7884 = (): boolean => {
        const var1 = (
            var20.method_3055 as ((arg0: {
                field_3292: number;
                field_3293: { field_3294: number; field_3098: number }[];
                field_3295: (number | undefined)[];
                field_3296: number[];
                field_3297: number[];
            }) => {
                settings: {
                    field_3292: unknown;
                    field_3293: { field_3294: unknown; field_3098: unknown }[];
                    field_3295: { method_1781: (arg0: { method_1781: unknown }) => unknown }[];
                    field_3296: unknown;
                    field_3297: unknown;
                };
                renderModel: { method_91: () => void };
                sourceModel: unknown;
            } | null) &
                typeof var20.method_3055
        )(method_7888());
        if (var1 === null) {
            return false;
        }
        var24 = (var1 as { sourceModel: Model | null }).sourceModel;
        var25 = (var1 as typeof var1 & { renderModel: ModelRT7 | null }).renderModel;
        return true;
    };

    const method_7885 = (): boolean => {
        const var1 = (
            var21.method_3055 as ((arg0: {
                field_3292: number;
                field_3293: { field_3294: number; field_3098: number }[];
                field_3295: (number | undefined)[];
                field_3296: number[];
                field_3297: number[];
            }) => {
                settings: {
                    field_3292: unknown;
                    field_3293: { field_3294: unknown; field_3098: unknown }[];
                    field_3295: { method_1781: (arg0: { method_1781: unknown }) => unknown }[];
                    field_3296: unknown;
                    field_3297: unknown;
                };
                renderModel: { method_91: () => void };
                sourceModel: unknown;
            } | null) &
                typeof var21.method_3055
        )(method_7888());
        if (var1 === null) {
            return false;
        }
        var26 = (var1 as { sourceModel: Model | null }).sourceModel;
        var27 = (var1 as typeof var1 & { renderModel: ModelRT7 | null }).renderModel;
        return true;
    };

    const var40 = var31.method_2478;

    const var41 = var31.method_2480;

    var1 = var31.method_3064;

    var2 = var31.method_3065;
    const method_7886 = (arg0: number, arg1: boolean): boolean => {
        if (arg0 < 0) {
            return false;
        }
        let var1 = false;
        let var2: number;
        let var3: number[];
        if (arg1) {
            var2 = var7.method_3070();
            var3 = var7.method_3071() as number[];
        } else {
            var2 = var7.method_3072();
            var3 = var7.method_3073() as number[];
        }
        if (var2 === -1) {
            return false;
        }
        if (arg1) {
            if (var15 === field_5967) {
                var15 = var8![var2]!;
                var16 = var9![var2]!;
            }
        } else if (var17 === field_5967) {
            var17 = var8![var2]!;
            var18 = var9![var2]!;
        }

        if (arg0 === 65535) {
            if (var8![var2] !== undefined) {
                var1 = true;
            }
            var8![var2] = undefined;
        } else {
            if (var8![var2] === undefined || (var8![var2] as (number | undefined) & { field_3294: number }).field_3294 !== arg0 || var9![var2] !== undefined) {
                var1 = true;
            }
            (var8![var2] as number | { field_3294: number } | undefined) = { field_3294: arg0 };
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
            method_7882();
        }
        return var1;
    };

    const method_7887 = (arg0: boolean): boolean => {
        if ((arg0 && var15 === field_5967) || (!arg0 && var17 === field_5967)) {
            return false;
        }
        let var1 = false;

        if (arg0) {
            const var2 = var7.method_3070();
            if (var8![var2] !== var15 || var16 !== field_5967) {
                if (var8![var2] !== var15) {
                    var8![var2] = var15;
                }
                if (var16 !== field_5967) {
                    var9![var2] = var16;
                }
                var15 = field_5967;
                var16 = field_5967;
                var1 = true;
            }
        } else {
            const var3 = var7.method_3072();
            if (var8![var3] !== var17 || var18 !== field_5967) {
                if (var8![var3] !== var17) {
                    var8![var3] = var17;
                }
                if (var18 !== field_5967) {
                    var9![var3] = var18;
                }
                var17 = field_5967;
                var18 = field_5967;
                var1 = true;
            }
        }
        if (var1) {
            method_7882();
        }
        return var1;
    };

    const var44 = var31.method_2845;

    const var45 = var31.method_2846;
    method_7888 = () => {
        const var1 = new Array<{ field_3294: number; field_3098: number }>(var8!.length);
        for (let var2 = 0; var2 < var8!.length; var2++) {
            if (var8![var2] !== undefined) {
                if ((var8![var2] as (number | undefined) & { field_3294: unknown }).field_3294 !== undefined && (var8![var2] as (number | undefined) & { field_3294: number }).field_3294 !== -1) {
                    (var1[var2] as { field_3294: number; field_3098: number } | { field_3294: number }) = {
                        field_3294: (var8![var2] as (number | undefined) & { field_3294: number }).field_3294
                    };
                } else if ((var8![var2] as (number | undefined) & { field_3098: unknown }).field_3098 !== undefined && (var8![var2] as (number | undefined) & { field_3098: number }).field_3098 !== -1) {
                    (var1[var2] as { field_3294: number; field_3098: number } | { field_3098: number }) = {
                        field_3098: (var8![var2] as (number | undefined) & { field_3098: number }).field_3098
                    };
                }
            }
        }
        return {
            field_3292: var12,
            field_3293: var1,
            field_3295: var9!.slice(0),
            field_3296: var10!.slice(0),
            field_3297: var11!.slice(0)
        };
    };

    return var31;
};
