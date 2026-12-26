import type { GraphicsDefaults } from '../config/defaults/GraphicsDefaults';
import type { SeqType } from '../config/seqtype/SeqType';
import type { RT7Core } from '../../../graphics/runetek7/RT7Core';
import type { ConfigProvider } from '../../../client/config/ConfigProvider';
import type { WearposDefaults } from '../config/defaults/WearposDefaults';
import { LRUCache } from '../../../datastructure/LRUCache';
import { Model } from '../../../graphics/runetek5/model/Model';
import { ModelRT7 } from '../../../graphics/runetek7/model/ModelRT7';
import { AssetPriority } from '../assetbuilder/AssetPriority';
import { Js5ConfigGroup_ } from '../config/Js5ConfigGroup';
import { PlayerGender } from './PlayerGender';
import { PlayerModelCache } from './PlayerModelCache';

// 858 obf: bootstrap.bwa
export interface PlayerModel {
    // 858 obf: bootstrap.bwa._pza
    method_1943: () => number;

    // 858 obf: bootstrap.bwa._pzb
    method_1944: (arg0: unknown) => boolean;

    // 858 obf: bootstrap.bwa._pze
    method_1945: (
        arg0: WearposDefaults,
        arg1: (number | undefined)[],
        arg2: (number | undefined)[],
        arg3: number[],
        arg4: number[],
        arg5: unknown,
        arg6: number
    ) => void;

    // 858 obf: bootstrap.bwa._pzf
    method_1946: (arg0: number, arg1: number) => boolean | undefined;

    // 858 obf: bootstrap.bwa._pzh
    method_1947: (arg0: number, arg1: number) => undefined;

    // 858 obf: bootstrap.bwa._pzi
    method_1948: (arg0: number, arg1: number) => undefined;

    // 858 obf: bootstrap.bwa._pzj
    method_1949: (arg0: number) => void;

    // 858 obf: bootstrap.bwa._pzk
    method_1950: () => number;

    // 858 obf: bootstrap.bwa._pzl
    method_1951: (arg0: number, arg1: number) => undefined;

    // 858 obf: bootstrap.bwa._kji
    getBodyModel: (arg0?: unknown) => Model | null;

    // 858 obf: bootstrap.bwa._oiz
    method_1710: (arg0: unknown) => ModelRT7 | null | undefined;

    // 858 obf: bootstrap.bwa._kjl
    getHeadModel: (arg0?: (number | undefined)[]) => Model | null;

    // 858 obf: bootstrap.bwa._ojb
    method_1707: (arg0: unknown) => ModelRT7 | null | undefined;

    // 858 obf: bootstrap.bwa._pzm
    method_1952: (arg0: Model | null) => void;

    // 858 obf: bootstrap.bwa._pzn
    method_1953: (arg0: Model | null) => void;

    // 858 obf: bootstrap.bwa._pzo
    method_1708: (arg0: { method_1223: (arg0: typeof ConfigProvider) => void; method_1218: () => SeqType }) => undefined;

    // 858 obf: bootstrap.bwa._pzq
    method_1709: () => void;

    // 858 obf: bootstrap.bwa._iv
    destroy: () => void;

    // 858 obf: bootstrap.bwa._pzy
    getCachedObjModel: (arg0: number) => ModelRT7 | null;

    // 858 obf: bootstrap.bwa._pzz
    cacheObjModel: (arg0: number, arg1: ModelRT7) => void;
}

// 858 obf: bootstrap.bwa.a
const field_4111 = -1;

// 858 obf: bootstrap.bwa.b
// 858 obf: bootstrap.bwa
export const PlayerModel = (arg0: {
    // 858 obf: bootstrap._bi
    js5ResourceProvider: unknown;
    // 858 obf: bootstrap._ib
    configProvider: typeof ConfigProvider;
    // 858 obf: bootstrap._pzc
    field_1728: GraphicsDefaults;
    // 858 obf: bootstrap._cmc
    field_1194: unknown;
}) => {
    let var1: (arg0: Model | null) => void;
    let var2: (arg0: Model | null) => void;
    let method_6584: () => {
        field_1722: number;
        field_1723: { field_1724: number; field_1615: number }[];
        field_1725: (number | undefined)[];
        field_1726: number[];
        field_1727: number[];
    };

    let var4: typeof ConfigProvider;
    let var5: unknown;
    let var6: GraphicsDefaults;
    let var7: WearposDefaults;
    let var8: (number | undefined)[] | null = null;
    let var9: (number | undefined)[] | undefined = undefined;
    let var10: number[] | null = null;
    let var11: number[] | null = null;
    let var12: number = PlayerGender.field_1721;
    let var13 = -1;

    let var14 = false;

    let var15 = field_4111;
    let var16 = field_4111;
    let var17 = field_4111;
    let var18 = field_4111;
    const var19 = [8, 11, 4, 6, 9, 7, 10, 0];
    const var20 = new PlayerModelCache();
    const var21 = new PlayerModelCache();
    const var22 = null;
    const var23 = new LRUCache<ModelRT7>({
        cacheSize: 100,

        // 858 obf: bootstrap.bwa._qg
        cacheAddListener(arg0: ModelRT7): void {
            arg0.incRefCount();
        },

        // 858 obf: bootstrap.bwa._qh
        cacheRemoveListener(arg0: ModelRT7): void {
            arg0.decRefCount();
        }
    });
    let var24: Model | null = null;
    let var25: ModelRT7 | null = null;
    let var26: Model | null = null;
    let var27: ModelRT7 | null = null;
    if (arg0.js5ResourceProvider !== undefined && arg0.configProvider !== undefined && arg0.field_1728 !== undefined && arg0.field_1194 !== undefined) {
        const var28: unknown = arg0.js5ResourceProvider;
        var4 = arg0.configProvider;
        var5 = arg0.field_1194;
        var6 = arg0.field_1728;
    } else {
        throw new Error('1568 ');
    }
    const method_6578 = (): void => {
        var25 = var24 = null;
        var27 = var26 = null;
        var14 = true;
    };

    const method_6579 = (): void => {
        var23.reset();
    };

    const var31 = {
        // 858 obf: bootstrap.bwa._pza
        method_1943(): number {
            return var13;
        },

        // 858 obf: bootstrap.bwa._pzb
        method_1944(arg0: unknown): boolean {
            if (!var14 || !arg0) {
                return var14;
            }
            var14 = false;
            return true;
        },

        // 858 obf: bootstrap.bwa._pze
        method_1945(
            arg0: WearposDefaults,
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
            var12 = arg5 ? PlayerGender.FEMALE : PlayerGender.MALE;
            var13 = arg6;
            var15 = field_4111;
            var16 = field_4111;
            var17 = field_4111;
            var18 = field_4111;
            method_6578();
            method_6579();
        },

        // 858 obf: bootstrap.bwa._pzf
        method_1946(arg0: number, arg1: number) {
            const var1 = var19[arg0];
            if (var8![var1] !== undefined && (var8![var1] as number & { field_1615: unknown }).field_1615 !== undefined && (var8![var1] as number & { field_1724: unknown }).field_1724 === undefined && (var8![var1] as number & { field_1615: number }).field_1615 === arg1) {
                return;
            }
            (var8![var1] as number | { field_1615: number } | undefined) = { field_1615: arg1 };
            method_6578();
            return true;
        },

        method_1947(arg0: number, arg1: number) {
            if (var10![arg0] === arg1) {
                return;
            }
            var10![arg0] = arg1;
            method_6578();
            method_6579();
        },

        method_1948(arg0: number, arg1: number) {
            if (var11![arg0] === arg1) {
                return;
            }
            var11![arg0] = arg1;
            method_6578();
            method_6579();
        },

        method_1949(arg0: number): void {
            var12 = arg0;
            method_6578();
        },

        method_1950: (): number => var12,

        method_1951(arg0: number, arg1: number) {
            if (arg1 === -1 && var8![arg0] === undefined) {
                return;
            }
            if (var8![arg0] !== undefined && (var8![arg0] as number & { field_1724: unknown }).field_1724 !== undefined && (var8![arg0] as number & { field_1615: unknown }).field_1615 === undefined && (var8![arg0] as number & { field_1724: number }).field_1724 === arg1) {
                return;
            }
            if (arg1 === -1) {
                var8![arg0] = undefined;
            } else {
                (var8![arg0] as number | { field_1724: number } | undefined) = { field_1724: arg1 };
            }
            method_6578();
        },

        getBodyModel(arg0?: unknown) {
            let var1_2: number | undefined = undefined;

            if (var13 !== -1) {
                const var2_2 = var4.getConfigType(Js5ConfigGroup_.NPCTYPE.groupId, var13);
                if (var2_2 === null) {
                    return null;
                }
                return (
                    var2_2 as typeof var2_2 & { getBodyModel: (arg0: unknown, arg1: unknown, arg2: number, arg3: unknown) => Model | null }
                ).getBodyModel(arg0, var5, AssetPriority.field_1182, undefined);
            }
            if (var24 !== null) {
                return var24;
            }
            if (method_6580() && var24 !== null) {
                return var24;
            }
            let var3 = true;
            for (let var4_2 = 0; var4_2 < var8!.length; var4_2++) {
                if (var8![var4_2] === undefined) {
                    continue;
                } else if ((var8![var4_2] as (number | undefined) & { field_1615: unknown }).field_1615 !== undefined) {
                    const var5_2 = var4.getConfigType(
                        Js5ConfigGroup_.IDKTYPE.groupId,
                        (var8![var4_2] as (number | undefined) & { field_1615: number }).field_1615
                    ) as {
                        // 858 obf: bootstrap._kjg
                        areBodyModelsReady: () => unknown;

                        // 858 obf: bootstrap._kji
                        getBodyModel: () => unknown;
                    };
                    if (var5_2 === null) {
                        var3 = false;
                    } else if (!var5_2.areBodyModelsReady()) {
                        var3 = false;
                    }
                } else if ((var8![var4_2] as (number | undefined) & { field_1724: unknown }).field_1724 !== undefined) {
                    const var6 = var4.getConfigType(
                        Js5ConfigGroup_.OBJTYPE.groupId,
                        (var8![var4_2] as (number | undefined) & { field_1724: number }).field_1724
                    ) as {
                        // 858 obf: bootstrap._kjg
                        areBodyModelsReady: (arg0: boolean, arg1: number | undefined) => unknown;

                        // 858 obf: bootstrap._kji
                        getBodyModel: (arg0: boolean, arg1: number | undefined) => Model | null;
                    };

                    if (var9 !== undefined) {
                        var1_2 = var9[var4_2];
                    }
                    if (var6 === null) {
                        var3 = false;
                    } else if (!var6.areBodyModelsReady(var12 === PlayerGender.FEMALE, var1_2)) {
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
                } else if ((var8![var8_2] as (number | undefined) & { field_1615: unknown }).field_1615 !== undefined) {
                    const var9_2 = var4.getConfigType(
                        Js5ConfigGroup_.IDKTYPE.groupId,
                        (var8![var8_2] as (number | undefined) & { field_1615: number }).field_1615
                    ) as {
                        // 858 obf: bootstrap._kjg
                        areBodyModelsReady: () => unknown;

                        // 858 obf: bootstrap._kji
                        getBodyModel: () => unknown;
                    };
                    var7[var8_2] = var9_2.getBodyModel();
                } else if ((var8![var8_2] as (number | undefined) & { field_1724: unknown }).field_1724 !== undefined) {
                    const var10 = var4.getConfigType(
                        Js5ConfigGroup_.OBJTYPE.groupId,
                        (var8![var8_2] as (number | undefined) & { field_1724: number }).field_1724
                    ) as {
                        // 858 obf: bootstrap._kjg
                        areBodyModelsReady: (arg0: boolean, arg1: number | undefined) => unknown;

                        // 858 obf: bootstrap._kji
                        getBodyModel: (arg0: boolean, arg1: number | undefined) => Model | null;
                    };

                    if (var9 !== undefined) {
                        var1_2 = var9[var8_2];
                    }
                    var7[var8_2] = var10.getBodyModel(var12 === PlayerGender.FEMALE, var1_2);
                }
            }
            var24 = new (Model as (new (arg0: undefined, arg1: typeof var7) => Model) & typeof Model)(undefined, var7);
            var1(var24);
            var2(var24);
            var24.method_1200(64);
            return var24;
        },

        // 858 obf: bootstrap.bwa._oiz
        method_1710(arg0?: typeof RT7Core) {
            if (var13 !== -1) {
                const var1 = var4.getConfigType(Js5ConfigGroup_.NPCTYPE.groupId, var13);
                if (var1 === null) {
                    return null;
                }
                return (
                    var1 as typeof var1 & {
                        method_1710: (arg0: unknown, arg1: unknown, arg2: number, arg3: unknown) => ModelRT7 | null | undefined;
                    }
                ).method_1710(arg0, var5, AssetPriority.field_1182, undefined);
            }
            if (var25 !== null) {
                return var25;
            }
            if (method_6580() && var25 !== null) {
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
                    var20.method_1936 as ((
                        arg0: typeof var25,
                        arg1: typeof var24,
                        arg2: {
                            field_1722: number;
                            field_1723: { field_1724: number; field_1615: number }[];
                            field_1725: (number | undefined)[];
                            field_1726: number[];
                            field_1727: number[];
                        }
                    ) => ReturnType<typeof var20.method_1936>) &
                        typeof var20.method_1936
                )(var25, var24, method_6584());
            }
            var14 = true;
            return var25;
        },

        // 858 obf: bootstrap.bwa._kjl
        getHeadModel(arg0?: (number | undefined)[]) {
            let var1_2: number | undefined = undefined;

            if (var13 !== -1) {
                const var2_2 = var4.getConfigType(Js5ConfigGroup_.NPCTYPE.groupId, var13);
                if (var2_2 === null) {
                    return null;
                }
                return var2_2.getHeadModel(undefined);
            }
            if (var26 !== null) {
                return var26;
            }
            if (method_6581() && var26 !== null) {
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
                } else if ((var3[var5] as (number | undefined) & { field_1615: unknown }).field_1615 !== undefined) {
                    const var6 = var4.getConfigType(
                        Js5ConfigGroup_.IDKTYPE.groupId,
                        (var3[var5] as (number | undefined) & { field_1615: number }).field_1615
                    ) as {
                        // 858 obf: bootstrap._kjk
                        areHeadModelsReady: () => unknown;

                        // 858 obf: bootstrap._kjl
                        getHeadModel: () => unknown;
                    };
                    if (var6 === null) {
                        var4_2 = false;
                    } else if (!var6.areHeadModelsReady()) {
                        var4_2 = false;
                    }
                } else if ((var3[var5] as (number | undefined) & { field_1724: unknown }).field_1724 !== undefined) {
                    const var7 = var4.getConfigType(
                        Js5ConfigGroup_.OBJTYPE.groupId,
                        (var3[var5] as (number | undefined) & { field_1724: number }).field_1724
                    ) as {
                        // 858 obf: bootstrap._kjk
                        areHeadModelsReady: (arg0: boolean, arg1: number | undefined) => unknown;

                        // 858 obf: bootstrap._kjl
                        getHeadModel: (arg0: boolean, arg1: number | undefined) => Model | null;
                    };

                    if (arg0 === undefined && var9 !== undefined) {
                        var1_2 = var9[var5];
                    }
                    if (var7 === null) {
                        var4_2 = false;
                    } else if (!var7.areHeadModelsReady(var12 === PlayerGender.FEMALE, var1_2)) {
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
                } else if ((var3[var9_2] as (number | undefined) & { field_1615: unknown }).field_1615 !== undefined) {
                    const var10 = var4.getConfigType(
                        Js5ConfigGroup_.IDKTYPE.groupId,
                        (var3[var9_2] as (number | undefined) & { field_1615: number }).field_1615
                    ) as {
                        // 858 obf: bootstrap._kjk
                        areHeadModelsReady: () => unknown;

                        // 858 obf: bootstrap._kjl
                        getHeadModel: () => unknown;
                    };
                    var8_2[var9_2] = var10.getHeadModel();
                } else if ((var3[var9_2] as (number | undefined) & { field_1724: unknown }).field_1724 !== undefined) {
                    const var11 = var4.getConfigType(
                        Js5ConfigGroup_.OBJTYPE.groupId,
                        (var3[var9_2] as (number | undefined) & { field_1724: number }).field_1724
                    ) as {
                        // 858 obf: bootstrap._kjk
                        areHeadModelsReady: (arg0: boolean, arg1: number | undefined) => unknown;

                        // 858 obf: bootstrap._kjl
                        getHeadModel: (arg0: boolean, arg1: number | undefined) => Model | null;
                    };

                    if (arg0 === undefined && var9 !== undefined) {
                        var1_2 = var9[var9_2];
                    }
                    var8_2[var9_2] = var11.getHeadModel(var12 === PlayerGender.FEMALE, var1_2);
                }
            }
            const var12_2 = new (Model as (new (arg0: undefined, arg1: typeof var8_2) => Model) & typeof Model)(undefined, var8_2);
            var1(var12_2);
            var2(var24);
            var12_2.method_1200(64);
            if (arg0 === undefined) {
                var26 = var12_2;
            }
            return var12_2;
        },

        // 858 obf: bootstrap.bwa._ojb
        method_1707(arg0?: typeof RT7Core) {
            if (var13 !== -1) {
                const var1 = var4.getConfigType(Js5ConfigGroup_.NPCTYPE.groupId, var13);
                if (var1 === null) {
                    return null;
                }
                return var1.method_1707(arg0, undefined);
            }
            if (var27 !== null) {
                return var27;
            }
            if (method_6581() && var27 !== null) {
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
                    var21.method_1936 as ((
                        arg0: typeof var27,
                        arg1: typeof var26,
                        arg2: {
                            field_1722: number;
                            field_1723: { field_1724: number; field_1615: number }[];
                            field_1725: (number | undefined)[];
                            field_1726: number[];
                            field_1727: number[];
                        }
                    ) => ReturnType<typeof var21.method_1936>) &
                        typeof var21.method_1936
                )(var27, var26, method_6584());
            }
            return var27;
        },

        // 858 obf: bootstrap.bwa._pzm
        method_1952(arg0: Model | null): void {
            const var1 = var6.method_1939();
            const var2 = var6.method_1940();
            for (let var3 = 0; var3 < 10; var3++) {
                for (let var4 = 0; var4 < var1[var3].length; var4++) {
                    if (var10![var3] < var2[var3][var4].length) {
                        arg0!.method_1198(var1[var3][var4], var2[var3][var4][var10![var3]]);
                    }
                }
            }
        },

        method_1953(arg0: Model | null): void {
            const var1 = var6.method_1941();
            const var2 = var6.method_1942();
            for (let var3 = 0; var3 < 10; var3++) {
                for (let var4 = 0; var4 < var1[var3].length; var4++) {
                    if (var11![var3] < var2[var3][var4].length) {
                        arg0!.method_1199(var1[var3][var4], var2[var3][var4][var11![var3]]);
                    }
                }
            }
        },

        method_1708(arg0) {
            if (arg0 === null) {
                return;
            }
            arg0.method_1223(var4);
            const var1 = arg0.method_1218();
            if (var1 === null) {
                return;
            }
            if (var1.method_626() !== -1) {
                method_6582(var1.method_626(), true);
            } else {
                method_6583(true);
            }
            if (var1.method_627() !== -1) {
                method_6582(var1.method_627(), false);
            } else {
                method_6583(false);
            }
        },

        method_1709(): void {
            method_6583(true);
            method_6583(false);
        },

        // 858 obf: bootstrap.bwa._iv
        destroy(): void {
            var20.destroy();
            var21.destroy();
            var23.reset();
        },

        // 858 obf: bootstrap.bwa._pzy
        getCachedObjModel(arg0: number) {
            return var23.find(arg0);
        },

        // 858 obf: bootstrap.bwa._pzz
        cacheObjModel(arg0: number, arg1: ModelRT7): void {
            var23.put(arg1, 1, arg0);
        }
    } as PlayerModel;

    const var32 = var31.method_1946;

    const var33 = var31.method_1947;

    const var34 = var31.method_1948;

    const var35 = var31.method_1949;

    const var36 = var31.method_1949;

    const var37 = var31.method_1951;
    const method_6580 = (): boolean => {
        const var1 = (
            var20.method_1937 as ((arg0: {
                field_1722: number;
                field_1723: { field_1724: number; field_1615: number }[];
                field_1725: (number | undefined)[];
                field_1726: number[];
                field_1727: number[];
            }) => {
                settings: {
                    field_1722: unknown;
                    field_1723: { field_1724: unknown; field_1615: unknown }[];
                    field_1725: { equals: (arg0: { equals: unknown }) => unknown }[];
                    field_1726: unknown;
                    field_1727: unknown;
                };
                renderModel: { decRefCount: () => void };
                sourceModel: unknown;
            } | null) &
                typeof var20.method_1937
        )(method_6584());
        if (var1 === null) {
            return false;
        }
        var24 = (var1 as { sourceModel: Model | null }).sourceModel;
        var25 = (var1 as typeof var1 & { renderModel: ModelRT7 | null }).renderModel;
        return true;
    };

    const method_6581 = (): boolean => {
        const var1 = (
            var21.method_1937 as ((arg0: {
                field_1722: number;
                field_1723: { field_1724: number; field_1615: number }[];
                field_1725: (number | undefined)[];
                field_1726: number[];
                field_1727: number[];
            }) => {
                settings: {
                    field_1722: unknown;
                    field_1723: { field_1724: unknown; field_1615: unknown }[];
                    field_1725: { equals: (arg0: { equals: unknown }) => unknown }[];
                    field_1726: unknown;
                    field_1727: unknown;
                };
                renderModel: { decRefCount: () => void };
                sourceModel: unknown;
            } | null) &
                typeof var21.method_1937
        )(method_6584());
        if (var1 === null) {
            return false;
        }
        var26 = (var1 as { sourceModel: Model | null }).sourceModel;
        var27 = (var1 as typeof var1 & { renderModel: ModelRT7 | null }).renderModel;
        return true;
    };

    const var40 = var31.getBodyModel;

    const var41 = var31.getHeadModel;

    var1 = var31.method_1952;

    var2 = var31.method_1953;
    const method_6582 = (arg0: number, arg1: boolean): boolean => {
        if (arg0 < 0) {
            return false;
        }
        let var1 = false;
        let var2: number;
        let var3: number[];
        if (arg1) {
            var2 = var7.method_1954();
            var3 = var7.method_1955() as number[];
        } else {
            var2 = var7.method_1956();
            var3 = var7.method_1957() as number[];
        }
        if (var2 === -1) {
            return false;
        }
        if (arg1) {
            if (var15 === field_4111) {
                var15 = var8![var2]!;
                var16 = var9![var2]!;
            }
        } else if (var17 === field_4111) {
            var17 = var8![var2]!;
            var18 = var9![var2]!;
        }

        if (arg0 === 65535) {
            if (var8![var2] !== undefined) {
                var1 = true;
            }
            var8![var2] = undefined;
        } else {
            if (var8![var2] === undefined || (var8![var2] as (number | undefined) & { field_1724: number }).field_1724 !== arg0 || var9![var2] !== undefined) {
                var1 = true;
            }
            (var8![var2] as number | { field_1724: number } | undefined) = { field_1724: arg0 };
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
            method_6578();
        }
        return var1;
    };

    const method_6583 = (arg0: boolean): boolean => {
        if ((arg0 && var15 === field_4111) || (!arg0 && var17 === field_4111)) {
            return false;
        }
        let var1 = false;

        if (arg0) {
            const var2 = var7.method_1954();
            if (var8![var2] !== var15 || var16 !== field_4111) {
                if (var8![var2] !== var15) {
                    var8![var2] = var15;
                }
                if (var16 !== field_4111) {
                    var9![var2] = var16;
                }
                var15 = field_4111;
                var16 = field_4111;
                var1 = true;
            }
        } else {
            const var3 = var7.method_1956();
            if (var8![var3] !== var17 || var18 !== field_4111) {
                if (var8![var3] !== var17) {
                    var8![var3] = var17;
                }
                if (var18 !== field_4111) {
                    var9![var3] = var18;
                }
                var17 = field_4111;
                var18 = field_4111;
                var1 = true;
            }
        }
        if (var1) {
            method_6578();
        }
        return var1;
    };

    const var44 = var31.method_1708;

    const var45 = var31.method_1709;
    method_6584 = () => {
        const var1 = new Array<{ field_1724: number; field_1615: number }>(var8!.length);
        for (let var2 = 0; var2 < var8!.length; var2++) {
            if (var8![var2] !== undefined) {
                if ((var8![var2] as (number | undefined) & { field_1724: unknown }).field_1724 !== undefined && (var8![var2] as (number | undefined) & { field_1724: number }).field_1724 !== -1) {
                    (var1[var2] as { field_1724: number; field_1615: number } | { field_1724: number }) = {
                        field_1724: (var8![var2] as (number | undefined) & { field_1724: number }).field_1724
                    };
                } else if ((var8![var2] as (number | undefined) & { field_1615: unknown }).field_1615 !== undefined && (var8![var2] as (number | undefined) & { field_1615: number }).field_1615 !== -1) {
                    (var1[var2] as { field_1724: number; field_1615: number } | { field_1615: number }) = {
                        field_1615: (var8![var2] as (number | undefined) & { field_1615: number }).field_1615
                    };
                }
            }
        }
        return {
            field_1722: var12,
            field_1723: var1,
            field_1725: var9!.slice(0),
            field_1726: var10!.slice(0),
            field_1727: var11!.slice(0)
        };
    };

    return var31;
};
