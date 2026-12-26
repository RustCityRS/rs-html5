import type { class_80 } from '../../../unidentified/class_80';
import type { SeqType } from '../config/seqtype/SeqType';
import type { RT7Core } from '../../../graphics/runetek7/RT7Core';
import type { ConfigProvider } from '../../../client/config/ConfigProvider';
import type { class_60 } from '../../../unidentified/class_60';
import { LRUCache } from '../../../datastructure/LRUCache';
import { Model } from '../../../graphics/runetek5/model/Model';
import { ModelRT7 } from '../../../graphics/runetek7/model/ModelRT7';
import { AssetPriority } from '../assetbuilder/AssetPriority';
import { Js5ConfigGroup_ } from '../config/Js5ConfigGroup';
import { PlayerGender } from './PlayerGender';
import { PlayerModelCache } from './PlayerModelCache';

// 789 obf: bootstrap.blc
export interface PlayerModel {
    // 789 obf: bootstrap.blc._piz
    method_1550: () => number;

    // 789 obf: bootstrap.blc._pja
    method_1551: (arg0: unknown) => boolean;

    // 789 obf: bootstrap.blc._pje
    method_1552: (
        arg0: class_60,
        arg1: (number | undefined)[],
        arg2: (number | undefined)[],
        arg3: number[],
        arg4: unknown,
        arg5: number
    ) => void;

    // 789 obf: bootstrap.blc._pjg
    method_1553: (arg0: number, arg1: number) => boolean | undefined;

    // 789 obf: bootstrap.blc._pjj
    method_1554: (arg0: number, arg1: number) => undefined;

    // 789 obf: bootstrap.blc._pjl
    method_1555: (arg0: number) => void;

    // 789 obf: bootstrap.blc._pjn
    method_1556: () => number;

    // 789 obf: bootstrap.blc._pjp
    method_1557: (arg0: number, arg1: number) => undefined;

    // 789 obf: bootstrap.blc._kas
    method_1558: (arg0?: unknown) => Model | null;

    // 789 obf: bootstrap.blc._nwa
    method_1559: (arg0: unknown) => ModelRT7 | null | undefined;

    // 789 obf: bootstrap.blc._kaw
    method_1560: (arg0?: (number | undefined)[]) => Model | null;

    // 789 obf: bootstrap.blc._nwc
    method_1561: (arg0: unknown) => ModelRT7 | null | undefined;

    // 789 obf: bootstrap.blc._pjr
    method_1562: (arg0: Model | null) => void;

    // 789 obf: bootstrap.blc._pjs
    method_1563: (arg0: { method_1538: (arg0: typeof ConfigProvider) => void; method_1532: () => SeqType }) => undefined;

    // 789 obf: bootstrap.blc._pjt
    method_1566: () => void;

    // 789 obf: bootstrap.blc._jc
    method_135: () => void;

    // 789 obf: bootstrap.blc._pkb
    method_1567: (arg0: number) => ModelRT7 | null;

    // 789 obf: bootstrap.blc._pkc
    method_1568: (arg0: number, arg1: ModelRT7) => void;
}

// 789 obf: bootstrap.blc.a
const field_5256 = -1;

// 789 obf: bootstrap.blc.b
// 789 obf: bootstrap.blc
export const PlayerModel = (arg0: {
    // 789 obf: bootstrap._bk
    js5ResourceProvider: unknown;
    // 789 obf: bootstrap._ih
    field_1523: typeof ConfigProvider;
    // 789 obf: bootstrap._pjc
    field_1584: class_80;
    // 789 obf: bootstrap._ckn
    field_1585: unknown;
}) => {
    let var1: (arg0: Model | null) => void;
    let method_7673: () => {
        field_1559: number;
        field_1560: { field_1561: number; field_1562: number }[];
        field_1563: (number | undefined)[];
        field_1564: number[];
    };

    let var3: typeof ConfigProvider;
    let var4: unknown;
    let var5: class_80;
    let var6: class_60;
    let var7: (number | undefined)[] | null = null;
    let var8: (number | undefined)[] | undefined = undefined;
    let var9: number[] | null = null;
    let var10: number = PlayerGender.field_1581;
    let var11 = -1;

    let var12 = false;

    let var13 = field_5256;
    let var14 = field_5256;
    let var15 = field_5256;
    let var16 = field_5256;
    const var17 = [8, 11, 4, 6, 9, 7, 10, 0];
    const var18 = new PlayerModelCache();
    const var19 = new PlayerModelCache();
    const var20 = null;
    const var21 = new LRUCache<ModelRT7>({
        cacheSize: 100,

        // 789 obf: bootstrap.blc._qb
        method_586(arg0: ModelRT7): void {
            arg0.method_166();
        },

        // 789 obf: bootstrap.blc._qc
        method_585(arg0: ModelRT7): void {
            arg0.method_167();
        }
    });
    let var22: Model | null = null;
    let var23: ModelRT7 | null = null;
    let var24: Model | null = null;
    let var25: ModelRT7 | null = null;
    if (arg0.js5ResourceProvider !== undefined && arg0.field_1523 !== undefined && arg0.field_1584 !== undefined && arg0.field_1585 !== undefined) {
        const var26: unknown = arg0.js5ResourceProvider;
        var3 = arg0.field_1523;
        var4 = arg0.field_1585;
        var5 = arg0.field_1584;
    } else {
        throw new Error('1126 ');
    }
    const method_7667 = (): void => {
        var23 = var22 = null;
        var25 = var24 = null;
        var12 = true;
    };

    const method_7668 = (): void => {
        var21.method_444();
    };

    const var29 = {
        // 789 obf: bootstrap.blc._piz
        method_1550(): number {
            return var11;
        },

        // 789 obf: bootstrap.blc._pja
        method_1551(arg0: unknown): boolean {
            if (!var12 || !arg0) {
                return var12;
            }
            var12 = false;
            return true;
        },

        // 789 obf: bootstrap.blc._pje
        method_1552(
            arg0: class_60,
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
            var10 = arg4 ? PlayerGender.field_1583 : PlayerGender.field_1582;
            var11 = arg5;
            var13 = field_5256;
            var14 = field_5256;
            var15 = field_5256;
            var16 = field_5256;
            method_7667();
            method_7668();
        },

        // 789 obf: bootstrap.blc._pjg
        method_1553(arg0: number, arg1: number) {
            const var1 = var17[arg0];
            if (var7![var1] !== undefined && (var7![var1] as number & { field_1562: unknown }).field_1562 !== undefined && (var7![var1] as number & { field_1561: unknown }).field_1561 === undefined && (var7![var1] as number & { field_1562: number }).field_1562 === arg1) {
                return;
            }
            (var7![var1] as number | { field_1562: number } | undefined) = { field_1562: arg1 };
            method_7667();
            return true;
        },

        method_1554(arg0: number, arg1: number) {
            if (var9![arg0] === arg1) {
                return;
            }
            var9![arg0] = arg1;
            method_7667();
            method_7668();
        },

        method_1555(arg0: number): void {
            var10 = arg0;
            method_7667();
        },

        method_1556: (): number => var10,

        method_1557(arg0: number, arg1: number) {
            if (arg1 === -1 && var7![arg0] === undefined) {
                return;
            }
            if (var7![arg0] !== undefined && (var7![arg0] as number & { field_1561: unknown }).field_1561 !== undefined && (var7![arg0] as number & { field_1562: unknown }).field_1562 === undefined && (var7![arg0] as number & { field_1561: number }).field_1561 === arg1) {
                return;
            }
            if (arg1 === -1) {
                var7![arg0] = undefined;
            } else {
                (var7![arg0] as number | { field_1561: number } | undefined) = { field_1561: arg1 };
            }
            method_7667();
        },

        method_1558(arg0?: unknown) {
            let var1_2: number | undefined = undefined;

            if (var11 !== -1) {
                const var2 = var3.method_1493(Js5ConfigGroup_.field_489.field_480, var11);
                if (var2 === null) {
                    return null;
                }
                return (
                    var2 as typeof var2 & { method_1558: (arg0: unknown, arg1: unknown, arg2: number, arg3: unknown) => Model | null }
                ).method_1558(arg0, var4, AssetPriority.field_1565, undefined);
            }
            if (var22 !== null) {
                return var22;
            }
            if (method_7669() && var22 !== null) {
                return var22;
            }
            let var3_2 = true;
            for (let var4_2 = 0; var4_2 < var7!.length; var4_2++) {
                if (var7![var4_2] === undefined) {
                    continue;
                } else if ((var7![var4_2] as (number | undefined) & { field_1562: unknown }).field_1562 !== undefined) {
                    const var5 = var3.method_1493(
                        Js5ConfigGroup_.field_482.field_480,
                        (var7![var4_2] as (number | undefined) & { field_1562: number }).field_1562
                    ) as {
                        // 789 obf: bootstrap._kaq
                        method_1569: () => unknown;

                        // 789 obf: bootstrap._kas
                        method_1558: () => unknown;
                    };
                    if (var5 === null) {
                        var3_2 = false;
                    } else if (!var5.method_1569()) {
                        var3_2 = false;
                    }
                } else if ((var7![var4_2] as (number | undefined) & { field_1561: unknown }).field_1561 !== undefined) {
                    const var6 = var3.method_1493(
                        Js5ConfigGroup_.field_490.field_480,
                        (var7![var4_2] as (number | undefined) & { field_1561: number }).field_1561
                    ) as {
                        // 789 obf: bootstrap._kaq
                        method_1569: (arg0: boolean, arg1: number | undefined) => unknown;

                        // 789 obf: bootstrap._kas
                        method_1558: (arg0: boolean, arg1: number | undefined) => Model | null;
                    };

                    if (var8 !== undefined) {
                        var1_2 = var8[var4_2];
                    }
                    if (var6 === null) {
                        var3_2 = false;
                    } else if (!var6.method_1569(var10 === PlayerGender.field_1583, var1_2)) {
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
                } else if ((var7![var8_2] as (number | undefined) & { field_1562: unknown }).field_1562 !== undefined) {
                    const var9 = var3.method_1493(
                        Js5ConfigGroup_.field_482.field_480,
                        (var7![var8_2] as (number | undefined) & { field_1562: number }).field_1562
                    ) as {
                        // 789 obf: bootstrap._kaq
                        method_1569: () => unknown;

                        // 789 obf: bootstrap._kas
                        method_1558: () => unknown;
                    };
                    var7_2[var8_2] = var9.method_1558();
                } else if ((var7![var8_2] as (number | undefined) & { field_1561: unknown }).field_1561 !== undefined) {
                    const var10_2 = var3.method_1493(
                        Js5ConfigGroup_.field_490.field_480,
                        (var7![var8_2] as (number | undefined) & { field_1561: number }).field_1561
                    ) as {
                        // 789 obf: bootstrap._kaq
                        method_1569: (arg0: boolean, arg1: number | undefined) => unknown;

                        // 789 obf: bootstrap._kas
                        method_1558: (arg0: boolean, arg1: number | undefined) => Model | null;
                    };

                    if (var8 !== undefined) {
                        var1_2 = var8[var8_2];
                    }
                    var7_2[var8_2] = var10_2.method_1558(var10 === PlayerGender.field_1583, var1_2);
                }
            }
            var22 = new (Model as (new (arg0: undefined, arg1: typeof var7_2) => Model) & typeof Model)(undefined, var7_2);
            var1(var22);
            var22.method_1479(64);
            return var22;
        },

        // 789 obf: bootstrap.blc._nwa
        method_1559(arg0?: typeof RT7Core) {
            if (var11 !== -1) {
                const var1 = var3.method_1493(Js5ConfigGroup_.field_489.field_480, var11);
                if (var1 === null) {
                    return null;
                }
                return (
                    var1 as typeof var1 & {
                        method_1559: (arg0: unknown, arg1: unknown, arg2: number, arg3: unknown) => ModelRT7 | null | undefined;
                    }
                ).method_1559(arg0, var4, AssetPriority.field_1565, undefined);
            }
            if (var23 !== null) {
                return var23;
            }
            if (method_7669() && var23 !== null) {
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
                    var18.method_1545 as ((
                        arg0: typeof var23,
                        arg1: typeof var22,
                        arg2: {
                            field_1559: number;
                            field_1560: { field_1561: number; field_1562: number }[];
                            field_1563: (number | undefined)[];
                            field_1564: number[];
                        }
                    ) => ReturnType<typeof var18.method_1545>) &
                        typeof var18.method_1545
                )(var23, var22, method_7673());
            }
            var12 = true;
            return var23;
        },

        // 789 obf: bootstrap.blc._kaw
        method_1560(arg0?: (number | undefined)[]) {
            let var1_2: number | undefined = undefined;

            if (var11 !== -1) {
                const var2 = var3.method_1493(Js5ConfigGroup_.field_489.field_480, var11);
                if (var2 === null) {
                    return null;
                }
                return (var2 as typeof var2 & { method_1560: (arg0: unknown) => Model | null }).method_1560(undefined);
            }
            if (var24 !== null) {
                return var24;
            }
            if (method_7670() && var24 !== null) {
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
                } else if ((var3_2[var5] as (number | undefined) & { field_1562: unknown }).field_1562 !== undefined) {
                    const var6 = var3.method_1493(
                        Js5ConfigGroup_.field_482.field_480,
                        (var3_2[var5] as (number | undefined) & { field_1562: number }).field_1562
                    ) as {
                        // 789 obf: bootstrap._kau
                        method_1570: () => unknown;

                        // 789 obf: bootstrap._kaw
                        method_1560: () => unknown;
                    };
                    if (var6 === null) {
                        var4 = false;
                    } else if (!var6.method_1570()) {
                        var4 = false;
                    }
                } else if ((var3_2[var5] as (number | undefined) & { field_1561: unknown }).field_1561 !== undefined) {
                    const var7_2 = var3.method_1493(
                        Js5ConfigGroup_.field_490.field_480,
                        (var3_2[var5] as (number | undefined) & { field_1561: number }).field_1561
                    ) as {
                        // 789 obf: bootstrap._kau
                        method_1570: (arg0: boolean, arg1: number | undefined) => unknown;

                        // 789 obf: bootstrap._kaw
                        method_1560: (arg0: boolean, arg1: number | undefined) => Model | null;
                    };

                    if (arg0 === undefined && var8 !== undefined) {
                        var1_2 = var8[var5];
                    }
                    if (var7_2 === null) {
                        var4 = false;
                    } else if (!var7_2.method_1570(var10 === PlayerGender.field_1583, var1_2)) {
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
                } else if ((var3_2[var9] as (number | undefined) & { field_1562: unknown }).field_1562 !== undefined) {
                    const var10_2 = var3.method_1493(
                        Js5ConfigGroup_.field_482.field_480,
                        (var3_2[var9] as (number | undefined) & { field_1562: number }).field_1562
                    ) as {
                        // 789 obf: bootstrap._kau
                        method_1570: () => unknown;

                        // 789 obf: bootstrap._kaw
                        method_1560: () => unknown;
                    };
                    var8_2[var9] = var10_2.method_1560();
                } else if ((var3_2[var9] as (number | undefined) & { field_1561: unknown }).field_1561 !== undefined) {
                    const var11_2 = var3.method_1493(
                        Js5ConfigGroup_.field_490.field_480,
                        (var3_2[var9] as (number | undefined) & { field_1561: number }).field_1561
                    ) as {
                        // 789 obf: bootstrap._kau
                        method_1570: (arg0: boolean, arg1: number | undefined) => unknown;

                        // 789 obf: bootstrap._kaw
                        method_1560: (arg0: boolean, arg1: number | undefined) => Model | null;
                    };

                    if (arg0 === undefined && var8 !== undefined) {
                        var1_2 = var8[var9];
                    }
                    var8_2[var9] = var11_2.method_1560(var10 === PlayerGender.field_1583, var1_2);
                }
            }
            const var12 = new (Model as (new (arg0: undefined, arg1: typeof var8_2) => Model) & typeof Model)(undefined, var8_2);
            var1(var12);
            var12.method_1479(64);
            if (arg0 === undefined) {
                var24 = var12;
            }
            return var12;
        },

        // 789 obf: bootstrap.blc._nwc
        method_1561(arg0?: typeof RT7Core) {
            if (var11 !== -1) {
                const var1 = var3.method_1493(Js5ConfigGroup_.field_489.field_480, var11);
                if (var1 === null) {
                    return null;
                }
                return (var1 as typeof var1 & { method_1561: (arg0: unknown, arg1: unknown) => ModelRT7 | null | undefined }).method_1561(
                    arg0,
                    undefined
                );
            }
            if (var25 !== null) {
                return var25;
            }
            if (method_7670() && var25 !== null) {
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
                    var19.method_1545 as ((
                        arg0: typeof var25,
                        arg1: typeof var24,
                        arg2: {
                            field_1559: number;
                            field_1560: { field_1561: number; field_1562: number }[];
                            field_1563: (number | undefined)[];
                            field_1564: number[];
                        }
                    ) => ReturnType<typeof var19.method_1545>) &
                        typeof var19.method_1545
                )(var25, var24, method_7673());
            }
            return var25;
        },

        // 789 obf: bootstrap.blc._pjr
        method_1562(arg0: Model | null): void {
            const var1 = var5.method_1548();
            const var2 = var5.method_1549();
            for (let var3 = 0; var3 < 10; var3++) {
                for (let var4 = 0; var4 < var1[var3].length; var4++) {
                    if (var9![var3] < var2[var3][var4].length) {
                        arg0!.method_1477(var1[var3][var4], var2[var3][var4][var9![var3]]);
                    }
                }
            }
        },

        method_1563(arg0) {
            if (arg0 === null) {
                return;
            }
            arg0.method_1538(var3);
            const var1 = arg0.method_1532();
            if (var1 === null) {
                return;
            }
            if (var1.method_1564() !== -1) {
                method_7671(var1.method_1564(), true);
            } else {
                method_7672(true);
            }
            if (var1.method_1565() !== -1) {
                method_7671(var1.method_1565(), false);
            } else {
                method_7672(false);
            }
        },

        method_1566(): void {
            method_7672(true);
            method_7672(false);
        },

        // 789 obf: bootstrap.blc._jc
        method_135(): void {
            var18.method_135();
            var19.method_135();
            var21.method_444();
        },

        // 789 obf: bootstrap.blc._pkb
        method_1567(arg0: number) {
            return var21.find(arg0);
        },

        // 789 obf: bootstrap.blc._pkc
        method_1568(arg0: number, arg1: ModelRT7): void {
            var21.put(arg1, 1, arg0);
        }
    } as PlayerModel;

    const var30 = var29.method_1553;

    const var31 = var29.method_1554;

    const var32 = var29.method_1555;

    const var33 = var29.method_1555;

    const var34 = var29.method_1557;
    const method_7669 = (): boolean => {
        const var1 = (
            var18.method_1546 as ((arg0: {
                field_1559: number;
                field_1560: { field_1561: number; field_1562: number }[];
                field_1563: (number | undefined)[];
                field_1564: number[];
            }) => {
                settings: {
                    field_1559: unknown;
                    field_1560: { field_1561: unknown; field_1562: unknown }[];
                    field_1563: { method_41: (arg0: { method_41: unknown }) => unknown }[];
                    field_1564: unknown[];
                };
                renderModel: { method_167: () => void };
                sourceModel: unknown;
            } | null) &
                typeof var18.method_1546
        )(method_7673());
        if (var1 === null) {
            return false;
        }
        var22 = (var1 as { sourceModel: Model | null }).sourceModel;
        var23 = (var1 as typeof var1 & { renderModel: ModelRT7 | null }).renderModel;
        return true;
    };

    const method_7670 = (): boolean => {
        const var1 = (
            var19.method_1546 as ((arg0: {
                field_1559: number;
                field_1560: { field_1561: number; field_1562: number }[];
                field_1563: (number | undefined)[];
                field_1564: number[];
            }) => {
                settings: {
                    field_1559: unknown;
                    field_1560: { field_1561: unknown; field_1562: unknown }[];
                    field_1563: { method_41: (arg0: { method_41: unknown }) => unknown }[];
                    field_1564: unknown[];
                };
                renderModel: { method_167: () => void };
                sourceModel: unknown;
            } | null) &
                typeof var19.method_1546
        )(method_7673());
        if (var1 === null) {
            return false;
        }
        var24 = (var1 as { sourceModel: Model | null }).sourceModel;
        var25 = (var1 as typeof var1 & { renderModel: ModelRT7 | null }).renderModel;
        return true;
    };

    const var37 = var29.method_1558;

    const var38 = var29.method_1560;

    var1 = var29.method_1562;
    const method_7671 = (arg0: number, arg1: boolean): boolean => {
        if (arg0 < 0) {
            return false;
        }
        let var1 = false;
        let var2: number;
        let var3: number[];
        if (arg1) {
            var2 = var6.method_1571();
            var3 = var6.method_1572() as number[];
        } else {
            var2 = var6.method_1573();
            var3 = var6.method_1574() as number[];
        }
        if (var2 === -1) {
            return false;
        }
        if (arg1) {
            if (var13 === field_5256) {
                var13 = var7![var2]!;
                var14 = var8![var2]!;
            }
        } else if (var15 === field_5256) {
            var15 = var7![var2]!;
            var16 = var8![var2]!;
        }

        if (arg0 === 65535) {
            if (var7![var2] !== undefined) {
                var1 = true;
            }
            var7![var2] = undefined;
        } else {
            if (var7![var2] === undefined || (var7![var2] as (number | undefined) & { field_1561: number }).field_1561 !== arg0 || var8![var2] !== undefined) {
                var1 = true;
            }
            (var7![var2] as number | { field_1561: number } | undefined) = { field_1561: arg0 };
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
            method_7667();
        }
        return var1;
    };

    const method_7672 = (arg0: boolean): boolean => {
        if ((arg0 && var13 === field_5256) || (!arg0 && var15 === field_5256)) {
            return false;
        }
        let var1 = false;

        if (arg0) {
            const var2 = var6.method_1571();
            if (var7![var2] !== var13 || var14 !== field_5256) {
                if (var7![var2] !== var13) {
                    var7![var2] = var13;
                }
                if (var14 !== field_5256) {
                    var8![var2] = var14;
                }
                var13 = field_5256;
                var14 = field_5256;
                var1 = true;
            }
        } else {
            const var3 = var6.method_1573();
            if (var7![var3] !== var15 || var16 !== field_5256) {
                if (var7![var3] !== var15) {
                    var7![var3] = var15;
                }
                if (var16 !== field_5256) {
                    var8![var3] = var16;
                }
                var15 = field_5256;
                var16 = field_5256;
                var1 = true;
            }
        }
        if (var1) {
            method_7667();
        }
        return var1;
    };

    const var41 = var29.method_1563;

    const var42 = var29.method_1566;
    method_7673 = () => {
        const var1 = new Array<{ field_1561: number; field_1562: number }>(var7!.length);
        for (let var2 = 0; var2 < var7!.length; var2++) {
            if (var7![var2] !== undefined) {
                if ((var7![var2] as (number | undefined) & { field_1561: unknown }).field_1561 !== undefined && (var7![var2] as (number | undefined) & { field_1561: number }).field_1561 !== -1) {
                    (var1[var2] as { field_1561: number; field_1562: number } | { field_1561: number }) = {
                        field_1561: (var7![var2] as (number | undefined) & { field_1561: number }).field_1561
                    };
                } else if ((var7![var2] as (number | undefined) & { field_1562: unknown }).field_1562 !== undefined && (var7![var2] as (number | undefined) & { field_1562: number }).field_1562 !== -1) {
                    (var1[var2] as { field_1561: number; field_1562: number } | { field_1562: number }) = {
                        field_1562: (var7![var2] as (number | undefined) & { field_1562: number }).field_1562
                    };
                }
            }
        }
        return {
            field_1559: var10,
            field_1560: var1,
            field_1563: var8!.slice(0),
            field_1564: var9!.slice(0)
        };
    };

    return var29;
};
