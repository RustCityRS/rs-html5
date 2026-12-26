import type { class_69 } from '../../../unidentified/class_69';
import type { SeqType } from '../config/seqtype/SeqType';
import type { RT7Core } from '../../../graphics/runetek7/RT7Core';
import type { ConfigProvider } from '../../../client/config/ConfigProvider';
import type { class_65 } from '../../../unidentified/class_65';
import { LRUCache } from '../../../datastructure/LRUCache';
import { Model } from '../../../graphics/runetek5/model/Model';
import { ModelRT7 } from '../../../graphics/runetek7/model/ModelRT7';
import { AssetPriority } from '../assetbuilder/AssetPriority';
import { Js5ConfigGroup_ } from '../config/Js5ConfigGroup';
import { PlayerGender } from './PlayerGender';
import { PlayerModelCache } from './PlayerModelCache';

// 822 obf: bootstrap.bax
export interface PlayerModel {
    // 822 obf: bootstrap.bax._pqz
    method_1571: () => number;

    // 822 obf: bootstrap.bax._pra
    method_1572: (arg0: unknown) => boolean;

    // 822 obf: bootstrap.bax._prd
    method_1573: (
        arg0: class_65,
        arg1: (number | undefined)[],
        arg2: (number | undefined)[],
        arg3: number[],
        arg4: unknown,
        arg5: number
    ) => void;

    // 822 obf: bootstrap.bax._pre
    method_1574: (arg0: number, arg1: number) => boolean | undefined;

    // 822 obf: bootstrap.bax._prg
    method_1575: (arg0: number, arg1: number) => undefined;

    // 822 obf: bootstrap.bax._prj
    method_1576: (arg0: number) => void;

    // 822 obf: bootstrap.bax._prk
    method_1577: () => number;

    // 822 obf: bootstrap.bax._prm
    method_1578: (arg0: number, arg1: number) => undefined;

    // 822 obf: bootstrap.bax._kfh
    method_1111: (arg0?: unknown) => Model | null;

    // 822 obf: bootstrap.bax._odu
    method_1579: (arg0: unknown) => ModelRT7 | null | undefined;

    // 822 obf: bootstrap.bax._kfk
    method_1113: (arg0?: (number | undefined)[]) => Model | null;

    // 822 obf: bootstrap.bax._ody
    method_1580: (arg0: unknown) => ModelRT7 | null | undefined;

    // 822 obf: bootstrap.bax._prn
    method_1581: (arg0: Model | null) => void;

    // 822 obf: bootstrap.bax._prp
    method_1582: (arg0: { method_1530: (arg0: typeof ConfigProvider) => void; method_1524: () => SeqType }) => undefined;

    // 822 obf: bootstrap.bax._prq
    method_1585: () => void;

    // 822 obf: bootstrap.bax._jk
    method_150: () => void;

    // 822 obf: bootstrap.bax._pry
    method_1586: (arg0: number) => ModelRT7 | null;

    // 822 obf: bootstrap.bax._prz
    method_1587: (arg0: number, arg1: ModelRT7) => void;
}

// 822 obf: bootstrap.bax.a
const field_5407 = -1;

// 822 obf: bootstrap.bax.b
// 822 obf: bootstrap.bax
export const PlayerModel = (arg0: {
    // 822 obf: bootstrap._bj
    js5ResourceProvider: unknown;
    // 822 obf: bootstrap._ir
    field_1488: typeof ConfigProvider;
    // 822 obf: bootstrap._prc
    field_1560: class_69;
    // 822 obf: bootstrap._ckv
    field_1503: unknown;
}) => {
    let var1: (arg0: Model | null) => void;
    let method_7846: () => {
        field_1092: number;
        field_1093: { field_1094: number; field_1095: number }[];
        field_1096: (number | undefined)[];
        field_1097: number[];
    };

    let var3: typeof ConfigProvider;
    let var4: unknown;
    let var5: class_69;
    let var6: class_65;
    let var7: (number | undefined)[] | null = null;
    let var8: (number | undefined)[] | undefined = undefined;
    let var9: number[] | null = null;
    let var10: number = PlayerGender.field_1557;
    let var11 = -1;

    let var12 = false;

    let var13 = field_5407;
    let var14 = field_5407;
    let var15 = field_5407;
    let var16 = field_5407;
    const var17 = [8, 11, 4, 6, 9, 7, 10, 0];
    const var18 = new PlayerModelCache();
    const var19 = new PlayerModelCache();
    const var20 = null;
    const var21 = new LRUCache<ModelRT7>({
        cacheSize: 100,

        // 822 obf: bootstrap.bax._qd
        method_484(arg0: ModelRT7): void {
            arg0.method_155();
        },

        // 822 obf: bootstrap.bax._qe
        method_483(arg0: ModelRT7): void {
            arg0.method_156();
        }
    });
    let var22: Model | null = null;
    let var23: ModelRT7 | null = null;
    let var24: Model | null = null;
    let var25: ModelRT7 | null = null;
    if (arg0.js5ResourceProvider !== undefined && arg0.field_1488 !== undefined && arg0.field_1560 !== undefined && arg0.field_1503 !== undefined) {
        const var26: unknown = arg0.js5ResourceProvider;
        var3 = arg0.field_1488;
        var4 = arg0.field_1503;
        var5 = arg0.field_1560;
    } else {
        throw new Error('1436 ');
    }
    const method_7840 = (): void => {
        var23 = var22 = null;
        var25 = var24 = null;
        var12 = true;
    };

    const method_7841 = (): void => {
        var21.method_33();
    };

    const var29 = {
        // 822 obf: bootstrap.bax._pqz
        method_1571(): number {
            return var11;
        },

        // 822 obf: bootstrap.bax._pra
        method_1572(arg0: unknown): boolean {
            if (!var12 || !arg0) {
                return var12;
            }
            var12 = false;
            return true;
        },

        // 822 obf: bootstrap.bax._prd
        method_1573(
            arg0: class_65,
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
            var10 = arg4 ? PlayerGender.field_1559 : PlayerGender.field_1558;
            var11 = arg5;
            var13 = field_5407;
            var14 = field_5407;
            var15 = field_5407;
            var16 = field_5407;
            method_7840();
            method_7841();
        },

        // 822 obf: bootstrap.bax._pre
        method_1574(arg0: number, arg1: number) {
            const var1 = var17[arg0];
            if (var7![var1] !== undefined && (var7![var1] as number & { field_1095: unknown }).field_1095 !== undefined && (var7![var1] as number & { field_1094: unknown }).field_1094 === undefined && (var7![var1] as number & { field_1095: number }).field_1095 === arg1) {
                return;
            }
            (var7![var1] as number | { field_1095: number } | undefined) = { field_1095: arg1 };
            method_7840();
            return true;
        },

        method_1575(arg0: number, arg1: number) {
            if (var9![arg0] === arg1) {
                return;
            }
            var9![arg0] = arg1;
            method_7840();
            method_7841();
        },

        method_1576(arg0: number): void {
            var10 = arg0;
            method_7840();
        },

        method_1577: (): number => var10,

        method_1578(arg0: number, arg1: number) {
            if (arg1 === -1 && var7![arg0] === undefined) {
                return;
            }
            if (var7![arg0] !== undefined && (var7![arg0] as number & { field_1094: unknown }).field_1094 !== undefined && (var7![arg0] as number & { field_1095: unknown }).field_1095 === undefined && (var7![arg0] as number & { field_1094: number }).field_1094 === arg1) {
                return;
            }
            if (arg1 === -1) {
                var7![arg0] = undefined;
            } else {
                (var7![arg0] as number | { field_1094: number } | undefined) = { field_1094: arg1 };
            }
            method_7840();
        },

        method_1111(arg0?: unknown) {
            let var1_2: number | undefined = undefined;

            if (var11 !== -1) {
                const var2 = var3.method_1505(Js5ConfigGroup_.field_623.field_614, var11);
                if (var2 === null) {
                    return null;
                }
                return (
                    var2 as typeof var2 & { method_1111: (arg0: unknown, arg1: unknown, arg2: number, arg3: unknown) => Model | null }
                ).method_1111(arg0, var4, AssetPriority.field_1185, undefined);
            }
            if (var22 !== null) {
                return var22;
            }
            if (method_7842() && var22 !== null) {
                return var22;
            }
            let var3_2 = true;
            for (let var4_2 = 0; var4_2 < var7!.length; var4_2++) {
                if (var7![var4_2] === undefined) {
                    continue;
                } else if ((var7![var4_2] as (number | undefined) & { field_1095: unknown }).field_1095 !== undefined) {
                    const var5 = var3.method_1505(
                        Js5ConfigGroup_.field_616.field_614,
                        (var7![var4_2] as (number | undefined) & { field_1095: number }).field_1095
                    ) as {
                        // 822 obf: bootstrap._kfg
                        method_1110: () => unknown;

                        // 822 obf: bootstrap._kfh
                        method_1111: () => unknown;
                    };
                    if (var5 === null) {
                        var3_2 = false;
                    } else if (!var5.method_1110()) {
                        var3_2 = false;
                    }
                } else if ((var7![var4_2] as (number | undefined) & { field_1094: unknown }).field_1094 !== undefined) {
                    const var6 = var3.method_1505(
                        Js5ConfigGroup_.field_624.field_614,
                        (var7![var4_2] as (number | undefined) & { field_1094: number }).field_1094
                    ) as {
                        // 822 obf: bootstrap._kfg
                        method_1110: (arg0: boolean, arg1: number | undefined) => unknown;

                        // 822 obf: bootstrap._kfh
                        method_1111: (arg0: boolean, arg1: number | undefined) => Model | null;
                    };

                    if (var8 !== undefined) {
                        var1_2 = var8[var4_2];
                    }
                    if (var6 === null) {
                        var3_2 = false;
                    } else if (!var6.method_1110(var10 === PlayerGender.field_1559, var1_2)) {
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
                } else if ((var7![var8_2] as (number | undefined) & { field_1095: unknown }).field_1095 !== undefined) {
                    const var9 = var3.method_1505(
                        Js5ConfigGroup_.field_616.field_614,
                        (var7![var8_2] as (number | undefined) & { field_1095: number }).field_1095
                    ) as {
                        // 822 obf: bootstrap._kfg
                        method_1110: () => unknown;

                        // 822 obf: bootstrap._kfh
                        method_1111: () => unknown;
                    };
                    var7_2[var8_2] = var9.method_1111();
                } else if ((var7![var8_2] as (number | undefined) & { field_1094: unknown }).field_1094 !== undefined) {
                    const var10_2 = var3.method_1505(
                        Js5ConfigGroup_.field_624.field_614,
                        (var7![var8_2] as (number | undefined) & { field_1094: number }).field_1094
                    ) as {
                        // 822 obf: bootstrap._kfg
                        method_1110: (arg0: boolean, arg1: number | undefined) => unknown;

                        // 822 obf: bootstrap._kfh
                        method_1111: (arg0: boolean, arg1: number | undefined) => Model | null;
                    };

                    if (var8 !== undefined) {
                        var1_2 = var8[var8_2];
                    }
                    var7_2[var8_2] = var10_2.method_1111(var10 === PlayerGender.field_1559, var1_2);
                }
            }
            var22 = new (Model as (new (arg0: undefined, arg1: typeof var7_2) => Model) & typeof Model)(undefined, var7_2);
            var1(var22);
            var22.method_1105(64);
            return var22;
        },

        // 822 obf: bootstrap.bax._odu
        method_1579(arg0?: typeof RT7Core) {
            if (var11 !== -1) {
                const var1 = var3.method_1505(Js5ConfigGroup_.field_623.field_614, var11);
                if (var1 === null) {
                    return null;
                }
                return (
                    var1 as typeof var1 & {
                        method_1579: (arg0: unknown, arg1: unknown, arg2: number, arg3: unknown) => ModelRT7 | null | undefined;
                    }
                ).method_1579(arg0, var4, AssetPriority.field_1185, undefined);
            }
            if (var23 !== null) {
                return var23;
            }
            if (method_7842() && var23 !== null) {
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
                    var18.method_1126 as ((
                        arg0: typeof var23,
                        arg1: typeof var22,
                        arg2: {
                            field_1092: number;
                            field_1093: { field_1094: number; field_1095: number }[];
                            field_1096: (number | undefined)[];
                            field_1097: number[];
                        }
                    ) => ReturnType<typeof var18.method_1126>) &
                        typeof var18.method_1126
                )(var23, var22, method_7846());
            }
            var12 = true;
            return var23;
        },

        // 822 obf: bootstrap.bax._kfk
        method_1113(arg0?: (number | undefined)[]) {
            let var1_2: number | undefined = undefined;

            if (var11 !== -1) {
                const var2 = var3.method_1505(Js5ConfigGroup_.field_623.field_614, var11);
                if (var2 === null) {
                    return null;
                }
                return (var2 as typeof var2 & { method_1113: (arg0: unknown) => Model | null }).method_1113(undefined);
            }
            if (var24 !== null) {
                return var24;
            }
            if (method_7843() && var24 !== null) {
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
                } else if ((var3_2[var5] as (number | undefined) & { field_1095: unknown }).field_1095 !== undefined) {
                    const var6 = var3.method_1505(
                        Js5ConfigGroup_.field_616.field_614,
                        (var3_2[var5] as (number | undefined) & { field_1095: number }).field_1095
                    ) as {
                        // 822 obf: bootstrap._kfj
                        method_1112: () => unknown;

                        // 822 obf: bootstrap._kfk
                        method_1113: () => unknown;
                    };
                    if (var6 === null) {
                        var4 = false;
                    } else if (!var6.method_1112()) {
                        var4 = false;
                    }
                } else if ((var3_2[var5] as (number | undefined) & { field_1094: unknown }).field_1094 !== undefined) {
                    const var7_2 = var3.method_1505(
                        Js5ConfigGroup_.field_624.field_614,
                        (var3_2[var5] as (number | undefined) & { field_1094: number }).field_1094
                    ) as {
                        // 822 obf: bootstrap._kfj
                        method_1112: (arg0: boolean, arg1: number | undefined) => unknown;

                        // 822 obf: bootstrap._kfk
                        method_1113: (arg0: boolean, arg1: number | undefined) => Model | null;
                    };

                    if (arg0 === undefined && var8 !== undefined) {
                        var1_2 = var8[var5];
                    }
                    if (var7_2 === null) {
                        var4 = false;
                    } else if (!var7_2.method_1112(var10 === PlayerGender.field_1559, var1_2)) {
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
                } else if ((var3_2[var9] as (number | undefined) & { field_1095: unknown }).field_1095 !== undefined) {
                    const var10_2 = var3.method_1505(
                        Js5ConfigGroup_.field_616.field_614,
                        (var3_2[var9] as (number | undefined) & { field_1095: number }).field_1095
                    ) as {
                        // 822 obf: bootstrap._kfj
                        method_1112: () => unknown;

                        // 822 obf: bootstrap._kfk
                        method_1113: () => unknown;
                    };
                    var8_2[var9] = var10_2.method_1113();
                } else if ((var3_2[var9] as (number | undefined) & { field_1094: unknown }).field_1094 !== undefined) {
                    const var11_2 = var3.method_1505(
                        Js5ConfigGroup_.field_624.field_614,
                        (var3_2[var9] as (number | undefined) & { field_1094: number }).field_1094
                    ) as {
                        // 822 obf: bootstrap._kfj
                        method_1112: (arg0: boolean, arg1: number | undefined) => unknown;

                        // 822 obf: bootstrap._kfk
                        method_1113: (arg0: boolean, arg1: number | undefined) => Model | null;
                    };

                    if (arg0 === undefined && var8 !== undefined) {
                        var1_2 = var8[var9];
                    }
                    var8_2[var9] = var11_2.method_1113(var10 === PlayerGender.field_1559, var1_2);
                }
            }
            const var12 = new (Model as (new (arg0: undefined, arg1: typeof var8_2) => Model) & typeof Model)(undefined, var8_2);
            var1(var12);
            var12.method_1105(64);
            if (arg0 === undefined) {
                var24 = var12;
            }
            return var12;
        },

        // 822 obf: bootstrap.bax._ody
        method_1580(arg0?: typeof RT7Core) {
            if (var11 !== -1) {
                const var1 = var3.method_1505(Js5ConfigGroup_.field_623.field_614, var11);
                if (var1 === null) {
                    return null;
                }
                return (var1 as typeof var1 & { method_1580: (arg0: unknown, arg1: unknown) => ModelRT7 | null | undefined }).method_1580(
                    arg0,
                    undefined
                );
            }
            if (var25 !== null) {
                return var25;
            }
            if (method_7843() && var25 !== null) {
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
                    var19.method_1126 as ((
                        arg0: typeof var25,
                        arg1: typeof var24,
                        arg2: {
                            field_1092: number;
                            field_1093: { field_1094: number; field_1095: number }[];
                            field_1096: (number | undefined)[];
                            field_1097: number[];
                        }
                    ) => ReturnType<typeof var19.method_1126>) &
                        typeof var19.method_1126
                )(var25, var24, method_7846());
            }
            return var25;
        },

        // 822 obf: bootstrap.bax._prn
        method_1581(arg0: Model | null): void {
            const var1 = var5.method_1569();
            const var2 = var5.method_1570();
            for (let var3 = 0; var3 < 10; var3++) {
                for (let var4 = 0; var4 < var1[var3].length; var4++) {
                    if (var9![var3] < var2[var3][var4].length) {
                        arg0!.method_1103(var1[var3][var4], var2[var3][var4][var9![var3]]);
                    }
                }
            }
        },

        method_1582(arg0) {
            if (arg0 === null) {
                return;
            }
            arg0.method_1530(var3);
            const var1 = arg0.method_1524();
            if (var1 === null) {
                return;
            }
            if (var1.method_1583() !== -1) {
                method_7844(var1.method_1583(), true);
            } else {
                method_7845(true);
            }
            if (var1.method_1584() !== -1) {
                method_7844(var1.method_1584(), false);
            } else {
                method_7845(false);
            }
        },

        method_1585(): void {
            method_7845(true);
            method_7845(false);
        },

        // 822 obf: bootstrap.bax._jk
        method_150(): void {
            var18.method_150();
            var19.method_150();
            var21.method_33();
        },

        // 822 obf: bootstrap.bax._pry
        method_1586(arg0: number) {
            return var21.find(arg0);
        },

        // 822 obf: bootstrap.bax._prz
        method_1587(arg0: number, arg1: ModelRT7): void {
            var21.put(arg1, 1, arg0);
        }
    } as PlayerModel;

    const var30 = var29.method_1574;

    const var31 = var29.method_1575;

    const var32 = var29.method_1576;

    const var33 = var29.method_1576;

    const var34 = var29.method_1578;
    const method_7842 = (): boolean => {
        const var1 = (
            var18.method_1127 as ((arg0: {
                field_1092: number;
                field_1093: { field_1094: number; field_1095: number }[];
                field_1096: (number | undefined)[];
                field_1097: number[];
            }) => {
                settings: {
                    field_1092: unknown;
                    field_1093: { field_1094: unknown; field_1095: unknown }[];
                    field_1096: { method_1124: (arg0: { method_1124: unknown }) => unknown }[];
                    field_1097: unknown[];
                };
                renderModel: { method_156: () => void };
                sourceModel: unknown;
            } | null) &
                typeof var18.method_1127
        )(method_7846());
        if (var1 === null) {
            return false;
        }
        var22 = (var1 as { sourceModel: Model | null }).sourceModel;
        var23 = (var1 as typeof var1 & { renderModel: ModelRT7 | null }).renderModel;
        return true;
    };

    const method_7843 = (): boolean => {
        const var1 = (
            var19.method_1127 as ((arg0: {
                field_1092: number;
                field_1093: { field_1094: number; field_1095: number }[];
                field_1096: (number | undefined)[];
                field_1097: number[];
            }) => {
                settings: {
                    field_1092: unknown;
                    field_1093: { field_1094: unknown; field_1095: unknown }[];
                    field_1096: { method_1124: (arg0: { method_1124: unknown }) => unknown }[];
                    field_1097: unknown[];
                };
                renderModel: { method_156: () => void };
                sourceModel: unknown;
            } | null) &
                typeof var19.method_1127
        )(method_7846());
        if (var1 === null) {
            return false;
        }
        var24 = (var1 as { sourceModel: Model | null }).sourceModel;
        var25 = (var1 as typeof var1 & { renderModel: ModelRT7 | null }).renderModel;
        return true;
    };

    const var37 = var29.method_1111;

    const var38 = var29.method_1113;

    var1 = var29.method_1581;
    const method_7844 = (arg0: number, arg1: boolean): boolean => {
        if (arg0 < 0) {
            return false;
        }
        let var1 = false;
        let var2: number;
        let var3: number[];
        if (arg1) {
            var2 = var6.method_1588();
            var3 = var6.method_1589() as number[];
        } else {
            var2 = var6.method_1590();
            var3 = var6.method_1591() as number[];
        }
        if (var2 === -1) {
            return false;
        }
        if (arg1) {
            if (var13 === field_5407) {
                var13 = var7![var2]!;
                var14 = var8![var2]!;
            }
        } else if (var15 === field_5407) {
            var15 = var7![var2]!;
            var16 = var8![var2]!;
        }

        if (arg0 === 65535) {
            if (var7![var2] !== undefined) {
                var1 = true;
            }
            var7![var2] = undefined;
        } else {
            if (var7![var2] === undefined || (var7![var2] as (number | undefined) & { field_1094: number }).field_1094 !== arg0 || var8![var2] !== undefined) {
                var1 = true;
            }
            (var7![var2] as number | { field_1094: number } | undefined) = { field_1094: arg0 };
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
            method_7840();
        }
        return var1;
    };

    const method_7845 = (arg0: boolean): boolean => {
        if ((arg0 && var13 === field_5407) || (!arg0 && var15 === field_5407)) {
            return false;
        }
        let var1 = false;

        if (arg0) {
            const var2 = var6.method_1588();
            if (var7![var2] !== var13 || var14 !== field_5407) {
                if (var7![var2] !== var13) {
                    var7![var2] = var13;
                }
                if (var14 !== field_5407) {
                    var8![var2] = var14;
                }
                var13 = field_5407;
                var14 = field_5407;
                var1 = true;
            }
        } else {
            const var3 = var6.method_1590();
            if (var7![var3] !== var15 || var16 !== field_5407) {
                if (var7![var3] !== var15) {
                    var7![var3] = var15;
                }
                if (var16 !== field_5407) {
                    var8![var3] = var16;
                }
                var15 = field_5407;
                var16 = field_5407;
                var1 = true;
            }
        }
        if (var1) {
            method_7840();
        }
        return var1;
    };

    const var41 = var29.method_1582;

    const var42 = var29.method_1585;
    method_7846 = () => {
        const var1 = new Array<{ field_1094: number; field_1095: number }>(var7!.length);
        for (let var2 = 0; var2 < var7!.length; var2++) {
            if (var7![var2] !== undefined) {
                if ((var7![var2] as (number | undefined) & { field_1094: unknown }).field_1094 !== undefined && (var7![var2] as (number | undefined) & { field_1094: number }).field_1094 !== -1) {
                    (var1[var2] as { field_1094: number; field_1095: number } | { field_1094: number }) = {
                        field_1094: (var7![var2] as (number | undefined) & { field_1094: number }).field_1094
                    };
                } else if ((var7![var2] as (number | undefined) & { field_1095: unknown }).field_1095 !== undefined && (var7![var2] as (number | undefined) & { field_1095: number }).field_1095 !== -1) {
                    (var1[var2] as { field_1094: number; field_1095: number } | { field_1095: number }) = {
                        field_1095: (var7![var2] as (number | undefined) & { field_1095: number }).field_1095
                    };
                }
            }
        }
        return {
            field_1092: var10,
            field_1093: var1,
            field_1096: var8!.slice(0),
            field_1097: var9!.slice(0)
        };
    };

    return var29;
};
