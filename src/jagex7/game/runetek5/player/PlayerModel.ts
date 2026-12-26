import type { class_5 } from '../../../unidentified/class_5';
import type { SeqType } from '../config/seqtype/SeqType';
import type { RT7Core } from '../../../graphics/runetek7/RT7Core';
import type { ConfigProvider } from '../../../client/config/ConfigProvider';
import type { class_44 } from '../../../unidentified/class_44';
import { LRUCache } from '../../../datastructure/LRUCache';
import { Model } from '../../../graphics/runetek5/model/Model';
import { ModelRT7 } from '../../../graphics/runetek7/model/ModelRT7';
import { AssetPriority } from '../assetbuilder/AssetPriority';
import { Js5ConfigGroup_ } from '../config/Js5ConfigGroup';
import { PlayerGender } from './PlayerGender';
import { PlayerModelCache } from './PlayerModelCache';

// 831 obf: bootstrap.bjp
export interface PlayerModel {
    // 831 obf: bootstrap.bjp._pyj
    method_1834: () => number;

    // 831 obf: bootstrap.bjp._pyl
    method_1835: (arg0: unknown) => boolean;

    // 831 obf: bootstrap.bjp._pyo
    method_1836: (
        arg0: class_44,
        arg1: (number | undefined)[],
        arg2: (number | undefined)[],
        arg3: number[],
        arg4: unknown,
        arg5: number
    ) => void;

    // 831 obf: bootstrap.bjp._pyq
    method_1837: (arg0: number, arg1: number) => boolean | undefined;

    // 831 obf: bootstrap.bjp._pys
    method_1838: (arg0: number, arg1: number) => undefined;

    // 831 obf: bootstrap.bjp._pyu
    method_1839: (arg0: number) => void;

    // 831 obf: bootstrap.bjp._pyw
    method_1840: () => number;

    // 831 obf: bootstrap.bjp._pyx
    method_1841: (arg0: number, arg1: number) => undefined;

    // 831 obf: bootstrap.bjp._klj
    method_1586: (arg0?: unknown) => Model | null;

    // 831 obf: bootstrap.bjp._ojt
    method_1736: (arg0: unknown) => ModelRT7 | null | undefined;

    // 831 obf: bootstrap.bjp._kln
    method_1588: (arg0?: (number | undefined)[]) => Model | null;

    // 831 obf: bootstrap.bjp._ojx
    method_1737: (arg0: unknown) => ModelRT7 | null | undefined;

    // 831 obf: bootstrap.bjp._pyy
    method_1842: (arg0: Model | null) => void;

    // 831 obf: bootstrap.bjp._pyz
    method_1738: (arg0: { method_1508: (arg0: typeof ConfigProvider) => void; method_1502: () => SeqType }) => undefined;

    // 831 obf: bootstrap.bjp._pzb
    method_1739: () => void;

    // 831 obf: bootstrap.bjp._je
    method_420: () => void;

    // 831 obf: bootstrap.bjp._pzh
    method_1845: (arg0: number) => ModelRT7 | null;

    // 831 obf: bootstrap.bjp._pzj
    method_1846: (arg0: number, arg1: ModelRT7) => void;
}

// 831 obf: bootstrap.bjp.a
const field_5537 = -1;

// 831 obf: bootstrap.bjp.b
// 831 obf: bootstrap.bjp
export const PlayerModel = (arg0: {
    // 831 obf: bootstrap._bi
    js5ResourceProvider: unknown;
    // 831 obf: bootstrap._il
    field_1946: typeof ConfigProvider;
    // 831 obf: bootstrap._pym
    field_2298: class_5;
    // 831 obf: bootstrap._clp
    field_1973: unknown;
}) => {
    let var1: (arg0: Model | null) => void;
    let method_7828: () => {
        field_2191: number;
        field_2192: { field_2193: number; field_2194: number }[];
        field_2195: (number | undefined)[];
        field_2196: number[];
    };

    let var3: typeof ConfigProvider;
    let var4: unknown;
    let var5: class_5;
    let var6: class_44;
    let var7: (number | undefined)[] | null = null;
    let var8: (number | undefined)[] | undefined = undefined;
    let var9: number[] | null = null;
    let var10: number = PlayerGender.field_2295;
    let var11 = -1;

    let var12 = false;

    let var13 = field_5537;
    let var14 = field_5537;
    let var15 = field_5537;
    let var16 = field_5537;
    const var17 = [8, 11, 4, 6, 9, 7, 10, 0];
    const var18 = new PlayerModelCache();
    const var19 = new PlayerModelCache();
    const var20 = null;
    const var21 = new LRUCache<ModelRT7>({
        cacheSize: 100,

        // 831 obf: bootstrap.bjp._qr
        method_158(arg0: ModelRT7): void {
            arg0.method_417();
        },

        // 831 obf: bootstrap.bjp._qs
        method_157(arg0: ModelRT7): void {
            arg0.method_418();
        }
    });
    let var22: Model | null = null;
    let var23: ModelRT7 | null = null;
    let var24: Model | null = null;
    let var25: ModelRT7 | null = null;
    if (arg0.js5ResourceProvider !== undefined && arg0.field_1946 !== undefined && arg0.field_2298 !== undefined && arg0.field_1973 !== undefined) {
        const var26: unknown = arg0.js5ResourceProvider;
        var3 = arg0.field_1946;
        var4 = arg0.field_1973;
        var5 = arg0.field_2298;
    } else {
        throw new Error('699 ');
    }
    const method_7822 = (): void => {
        var23 = var22 = null;
        var25 = var24 = null;
        var12 = true;
    };

    const method_7823 = (): void => {
        var21.method_154();
    };

    const var29 = {
        // 831 obf: bootstrap.bjp._pyj
        method_1834(): number {
            return var11;
        },

        // 831 obf: bootstrap.bjp._pyl
        method_1835(arg0: unknown): boolean {
            if (!var12 || !arg0) {
                return var12;
            }
            var12 = false;
            return true;
        },

        // 831 obf: bootstrap.bjp._pyo
        method_1836(
            arg0: class_44,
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
            var10 = arg4 ? PlayerGender.field_2297 : PlayerGender.field_2296;
            var11 = arg5;
            var13 = field_5537;
            var14 = field_5537;
            var15 = field_5537;
            var16 = field_5537;
            method_7822();
            method_7823();
        },

        // 831 obf: bootstrap.bjp._pyq
        method_1837(arg0: number, arg1: number) {
            const var1 = var17[arg0];
            if (var7![var1] !== undefined && (var7![var1] as number & { field_2194: unknown }).field_2194 !== undefined && (var7![var1] as number & { field_2193: unknown }).field_2193 === undefined && (var7![var1] as number & { field_2194: number }).field_2194 === arg1) {
                return;
            }
            (var7![var1] as number | { field_2194: number } | undefined) = { field_2194: arg1 };
            method_7822();
            return true;
        },

        method_1838(arg0: number, arg1: number) {
            if (var9![arg0] === arg1) {
                return;
            }
            var9![arg0] = arg1;
            method_7822();
            method_7823();
        },

        method_1839(arg0: number): void {
            var10 = arg0;
            method_7822();
        },

        method_1840: (): number => var10,

        method_1841(arg0: number, arg1: number) {
            if (arg1 === -1 && var7![arg0] === undefined) {
                return;
            }
            if (var7![arg0] !== undefined && (var7![arg0] as number & { field_2193: unknown }).field_2193 !== undefined && (var7![arg0] as number & { field_2194: unknown }).field_2194 === undefined && (var7![arg0] as number & { field_2193: number }).field_2193 === arg1) {
                return;
            }
            if (arg1 === -1) {
                var7![arg0] = undefined;
            } else {
                (var7![arg0] as number | { field_2193: number } | undefined) = { field_2193: arg1 };
            }
            method_7822();
        },

        method_1586(arg0?: unknown) {
            let var1_2: number | undefined = undefined;

            if (var11 !== -1) {
                const var2 = var3.method_1483(Js5ConfigGroup_.field_1276.field_1267, var11);
                if (var2 === null) {
                    return null;
                }
                return (
                    var2 as typeof var2 & { method_1586: (arg0: unknown, arg1: unknown, arg2: number, arg3: unknown) => Model | null }
                ).method_1586(arg0, var4, AssetPriority.field_1957, undefined);
            }
            if (var22 !== null) {
                return var22;
            }
            if (method_7824() && var22 !== null) {
                return var22;
            }
            let var3_2 = true;
            for (let var4_2 = 0; var4_2 < var7!.length; var4_2++) {
                if (var7![var4_2] === undefined) {
                    continue;
                } else if ((var7![var4_2] as (number | undefined) & { field_2194: unknown }).field_2194 !== undefined) {
                    const var5 = var3.method_1483(
                        Js5ConfigGroup_.field_1269.field_1267,
                        (var7![var4_2] as (number | undefined) & { field_2194: number }).field_2194
                    ) as {
                        // 831 obf: bootstrap._klh
                        method_1585: () => unknown;

                        // 831 obf: bootstrap._klj
                        method_1586: () => unknown;
                    };
                    if (var5 === null) {
                        var3_2 = false;
                    } else if (!var5.method_1585()) {
                        var3_2 = false;
                    }
                } else if ((var7![var4_2] as (number | undefined) & { field_2193: unknown }).field_2193 !== undefined) {
                    const var6 = var3.method_1483(
                        Js5ConfigGroup_.field_1277.field_1267,
                        (var7![var4_2] as (number | undefined) & { field_2193: number }).field_2193
                    ) as {
                        // 831 obf: bootstrap._klh
                        method_1585: (arg0: boolean, arg1: number | undefined) => unknown;

                        // 831 obf: bootstrap._klj
                        method_1586: (arg0: boolean, arg1: number | undefined) => Model | null;
                    };

                    if (var8 !== undefined) {
                        var1_2 = var8[var4_2];
                    }
                    if (var6 === null) {
                        var3_2 = false;
                    } else if (!var6.method_1585(var10 === PlayerGender.field_2297, var1_2)) {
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
                } else if ((var7![var8_2] as (number | undefined) & { field_2194: unknown }).field_2194 !== undefined) {
                    const var9 = var3.method_1483(
                        Js5ConfigGroup_.field_1269.field_1267,
                        (var7![var8_2] as (number | undefined) & { field_2194: number }).field_2194
                    ) as {
                        // 831 obf: bootstrap._klh
                        method_1585: () => unknown;

                        // 831 obf: bootstrap._klj
                        method_1586: () => unknown;
                    };
                    var7_2[var8_2] = var9.method_1586();
                } else if ((var7![var8_2] as (number | undefined) & { field_2193: unknown }).field_2193 !== undefined) {
                    const var10_2 = var3.method_1483(
                        Js5ConfigGroup_.field_1277.field_1267,
                        (var7![var8_2] as (number | undefined) & { field_2193: number }).field_2193
                    ) as {
                        // 831 obf: bootstrap._klh
                        method_1585: (arg0: boolean, arg1: number | undefined) => unknown;

                        // 831 obf: bootstrap._klj
                        method_1586: (arg0: boolean, arg1: number | undefined) => Model | null;
                    };

                    if (var8 !== undefined) {
                        var1_2 = var8[var8_2];
                    }
                    var7_2[var8_2] = var10_2.method_1586(var10 === PlayerGender.field_2297, var1_2);
                }
            }
            var22 = new (Model as (new (arg0: undefined, arg1: typeof var7_2) => Model) & typeof Model)(undefined, var7_2);
            var1(var22);
            var22.method_1581(64);
            return var22;
        },

        // 831 obf: bootstrap.bjp._ojt
        method_1736(arg0?: typeof RT7Core) {
            if (var11 !== -1) {
                const var1 = var3.method_1483(Js5ConfigGroup_.field_1276.field_1267, var11);
                if (var1 === null) {
                    return null;
                }
                return (
                    var1 as typeof var1 & {
                        method_1736: (arg0: unknown, arg1: unknown, arg2: number, arg3: unknown) => ModelRT7 | null | undefined;
                    }
                ).method_1736(arg0, var4, AssetPriority.field_1957, undefined);
            }
            if (var23 !== null) {
                return var23;
            }
            if (method_7824() && var23 !== null) {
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
                    var18.method_1704 as ((
                        arg0: typeof var23,
                        arg1: typeof var22,
                        arg2: {
                            field_2191: number;
                            field_2192: { field_2193: number; field_2194: number }[];
                            field_2195: (number | undefined)[];
                            field_2196: number[];
                        }
                    ) => ReturnType<typeof var18.method_1704>) &
                        typeof var18.method_1704
                )(var23, var22, method_7828());
            }
            var12 = true;
            return var23;
        },

        // 831 obf: bootstrap.bjp._kln
        method_1588(arg0?: (number | undefined)[]) {
            let var1_2: number | undefined = undefined;

            if (var11 !== -1) {
                const var2 = var3.method_1483(Js5ConfigGroup_.field_1276.field_1267, var11);
                if (var2 === null) {
                    return null;
                }
                return (var2 as typeof var2 & { method_1588: (arg0: unknown) => Model | null }).method_1588(undefined);
            }
            if (var24 !== null) {
                return var24;
            }
            if (method_7825() && var24 !== null) {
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
                } else if ((var3_2[var5] as (number | undefined) & { field_2194: unknown }).field_2194 !== undefined) {
                    const var6 = var3.method_1483(
                        Js5ConfigGroup_.field_1269.field_1267,
                        (var3_2[var5] as (number | undefined) & { field_2194: number }).field_2194
                    ) as {
                        // 831 obf: bootstrap._kll
                        method_1587: () => unknown;

                        // 831 obf: bootstrap._kln
                        method_1588: () => unknown;
                    };
                    if (var6 === null) {
                        var4 = false;
                    } else if (!var6.method_1587()) {
                        var4 = false;
                    }
                } else if ((var3_2[var5] as (number | undefined) & { field_2193: unknown }).field_2193 !== undefined) {
                    const var7_2 = var3.method_1483(
                        Js5ConfigGroup_.field_1277.field_1267,
                        (var3_2[var5] as (number | undefined) & { field_2193: number }).field_2193
                    ) as {
                        // 831 obf: bootstrap._kll
                        method_1587: (arg0: boolean, arg1: number | undefined) => unknown;

                        // 831 obf: bootstrap._kln
                        method_1588: (arg0: boolean, arg1: number | undefined) => Model | null;
                    };

                    if (arg0 === undefined && var8 !== undefined) {
                        var1_2 = var8[var5];
                    }
                    if (var7_2 === null) {
                        var4 = false;
                    } else if (!var7_2.method_1587(var10 === PlayerGender.field_2297, var1_2)) {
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
                } else if ((var3_2[var9] as (number | undefined) & { field_2194: unknown }).field_2194 !== undefined) {
                    const var10_2 = var3.method_1483(
                        Js5ConfigGroup_.field_1269.field_1267,
                        (var3_2[var9] as (number | undefined) & { field_2194: number }).field_2194
                    ) as {
                        // 831 obf: bootstrap._kll
                        method_1587: () => unknown;

                        // 831 obf: bootstrap._kln
                        method_1588: () => unknown;
                    };
                    var8_2[var9] = var10_2.method_1588();
                } else if ((var3_2[var9] as (number | undefined) & { field_2193: unknown }).field_2193 !== undefined) {
                    const var11_2 = var3.method_1483(
                        Js5ConfigGroup_.field_1277.field_1267,
                        (var3_2[var9] as (number | undefined) & { field_2193: number }).field_2193
                    ) as {
                        // 831 obf: bootstrap._kll
                        method_1587: (arg0: boolean, arg1: number | undefined) => unknown;

                        // 831 obf: bootstrap._kln
                        method_1588: (arg0: boolean, arg1: number | undefined) => Model | null;
                    };

                    if (arg0 === undefined && var8 !== undefined) {
                        var1_2 = var8[var9];
                    }
                    var8_2[var9] = var11_2.method_1588(var10 === PlayerGender.field_2297, var1_2);
                }
            }
            const var12 = new (Model as (new (arg0: undefined, arg1: typeof var8_2) => Model) & typeof Model)(undefined, var8_2);
            var1(var12);
            var12.method_1581(64);
            if (arg0 === undefined) {
                var24 = var12;
            }
            return var12;
        },

        // 831 obf: bootstrap.bjp._ojx
        method_1737(arg0?: typeof RT7Core) {
            if (var11 !== -1) {
                const var1 = var3.method_1483(Js5ConfigGroup_.field_1276.field_1267, var11);
                if (var1 === null) {
                    return null;
                }
                return (var1 as typeof var1 & { method_1737: (arg0: unknown, arg1: unknown) => ModelRT7 | null | undefined }).method_1737(
                    arg0,
                    undefined
                );
            }
            if (var25 !== null) {
                return var25;
            }
            if (method_7825() && var25 !== null) {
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
                    var19.method_1704 as ((
                        arg0: typeof var25,
                        arg1: typeof var24,
                        arg2: {
                            field_2191: number;
                            field_2192: { field_2193: number; field_2194: number }[];
                            field_2195: (number | undefined)[];
                            field_2196: number[];
                        }
                    ) => ReturnType<typeof var19.method_1704>) &
                        typeof var19.method_1704
                )(var25, var24, method_7828());
            }
            return var25;
        },

        // 831 obf: bootstrap.bjp._pyy
        method_1842(arg0: Model | null): void {
            const var1 = var5.method_1832();
            const var2 = var5.method_1833();
            for (let var3 = 0; var3 < 10; var3++) {
                for (let var4 = 0; var4 < var1[var3].length; var4++) {
                    if (var9![var3] < var2[var3][var4].length) {
                        arg0!.method_1579(var1[var3][var4], var2[var3][var4][var9![var3]]);
                    }
                }
            }
        },

        method_1738(arg0) {
            if (arg0 === null) {
                return;
            }
            arg0.method_1508(var3);
            const var1 = arg0.method_1502();
            if (var1 === null) {
                return;
            }
            if (var1.method_1843() !== -1) {
                method_7826(var1.method_1843(), true);
            } else {
                method_7827(true);
            }
            if (var1.method_1844() !== -1) {
                method_7826(var1.method_1844(), false);
            } else {
                method_7827(false);
            }
        },

        method_1739(): void {
            method_7827(true);
            method_7827(false);
        },

        // 831 obf: bootstrap.bjp._je
        method_420(): void {
            var18.method_420();
            var19.method_420();
            var21.method_154();
        },

        // 831 obf: bootstrap.bjp._pzh
        method_1845(arg0: number) {
            return var21.find(arg0);
        },

        // 831 obf: bootstrap.bjp._pzj
        method_1846(arg0: number, arg1: ModelRT7): void {
            var21.put(arg1, 1, arg0);
        }
    } as PlayerModel;

    const var30 = var29.method_1837;

    const var31 = var29.method_1838;

    const var32 = var29.method_1839;

    const var33 = var29.method_1839;

    const var34 = var29.method_1841;
    const method_7824 = (): boolean => {
        const var1 = (
            var18.method_1705 as ((arg0: {
                field_2191: number;
                field_2192: { field_2193: number; field_2194: number }[];
                field_2195: (number | undefined)[];
                field_2196: number[];
            }) => {
                settings: {
                    field_2191: unknown;
                    field_2192: { field_2193: unknown; field_2194: unknown }[];
                    field_2195: { method_336: (arg0: { method_336: unknown }) => unknown }[];
                    field_2196: unknown[];
                };
                renderModel: { method_418: () => void };
                sourceModel: unknown;
            } | null) &
                typeof var18.method_1705
        )(method_7828());
        if (var1 === null) {
            return false;
        }
        var22 = (var1 as { sourceModel: Model | null }).sourceModel;
        var23 = (var1 as typeof var1 & { renderModel: ModelRT7 | null }).renderModel;
        return true;
    };

    const method_7825 = (): boolean => {
        const var1 = (
            var19.method_1705 as ((arg0: {
                field_2191: number;
                field_2192: { field_2193: number; field_2194: number }[];
                field_2195: (number | undefined)[];
                field_2196: number[];
            }) => {
                settings: {
                    field_2191: unknown;
                    field_2192: { field_2193: unknown; field_2194: unknown }[];
                    field_2195: { method_336: (arg0: { method_336: unknown }) => unknown }[];
                    field_2196: unknown[];
                };
                renderModel: { method_418: () => void };
                sourceModel: unknown;
            } | null) &
                typeof var19.method_1705
        )(method_7828());
        if (var1 === null) {
            return false;
        }
        var24 = (var1 as { sourceModel: Model | null }).sourceModel;
        var25 = (var1 as typeof var1 & { renderModel: ModelRT7 | null }).renderModel;
        return true;
    };

    const var37 = var29.method_1586;

    const var38 = var29.method_1588;

    var1 = var29.method_1842;
    const method_7826 = (arg0: number, arg1: boolean): boolean => {
        if (arg0 < 0) {
            return false;
        }
        let var1 = false;
        let var2: number;
        let var3: number[];
        if (arg1) {
            var2 = var6.method_1847();
            var3 = var6.method_1848() as number[];
        } else {
            var2 = var6.method_1849();
            var3 = var6.method_1850() as number[];
        }
        if (var2 === -1) {
            return false;
        }
        if (arg1) {
            if (var13 === field_5537) {
                var13 = var7![var2]!;
                var14 = var8![var2]!;
            }
        } else if (var15 === field_5537) {
            var15 = var7![var2]!;
            var16 = var8![var2]!;
        }

        if (arg0 === 65535) {
            if (var7![var2] !== undefined) {
                var1 = true;
            }
            var7![var2] = undefined;
        } else {
            if (var7![var2] === undefined || (var7![var2] as (number | undefined) & { field_2193: number }).field_2193 !== arg0 || var8![var2] !== undefined) {
                var1 = true;
            }
            (var7![var2] as number | { field_2193: number } | undefined) = { field_2193: arg0 };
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
            method_7822();
        }
        return var1;
    };

    const method_7827 = (arg0: boolean): boolean => {
        if ((arg0 && var13 === field_5537) || (!arg0 && var15 === field_5537)) {
            return false;
        }
        let var1 = false;

        if (arg0) {
            const var2 = var6.method_1847();
            if (var7![var2] !== var13 || var14 !== field_5537) {
                if (var7![var2] !== var13) {
                    var7![var2] = var13;
                }
                if (var14 !== field_5537) {
                    var8![var2] = var14;
                }
                var13 = field_5537;
                var14 = field_5537;
                var1 = true;
            }
        } else {
            const var3 = var6.method_1849();
            if (var7![var3] !== var15 || var16 !== field_5537) {
                if (var7![var3] !== var15) {
                    var7![var3] = var15;
                }
                if (var16 !== field_5537) {
                    var8![var3] = var16;
                }
                var15 = field_5537;
                var16 = field_5537;
                var1 = true;
            }
        }
        if (var1) {
            method_7822();
        }
        return var1;
    };

    const var41 = var29.method_1738;

    const var42 = var29.method_1739;
    method_7828 = () => {
        const var1 = new Array<{ field_2193: number; field_2194: number }>(var7!.length);
        for (let var2 = 0; var2 < var7!.length; var2++) {
            if (var7![var2] !== undefined) {
                if ((var7![var2] as (number | undefined) & { field_2193: unknown }).field_2193 !== undefined && (var7![var2] as (number | undefined) & { field_2193: number }).field_2193 !== -1) {
                    (var1[var2] as { field_2193: number; field_2194: number } | { field_2193: number }) = {
                        field_2193: (var7![var2] as (number | undefined) & { field_2193: number }).field_2193
                    };
                } else if ((var7![var2] as (number | undefined) & { field_2194: unknown }).field_2194 !== undefined && (var7![var2] as (number | undefined) & { field_2194: number }).field_2194 !== -1) {
                    (var1[var2] as { field_2193: number; field_2194: number } | { field_2194: number }) = {
                        field_2194: (var7![var2] as (number | undefined) & { field_2194: number }).field_2194
                    };
                }
            }
        }
        return {
            field_2191: var10,
            field_2192: var1,
            field_2195: var8!.slice(0),
            field_2196: var9!.slice(0)
        };
    };

    return var29;
};
