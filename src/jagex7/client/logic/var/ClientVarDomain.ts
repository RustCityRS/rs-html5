import type { class_72 } from '../../../unidentified/class_72';
import type { ConfigProvider } from '../../config/ConfigProvider';
import type { ConnectionManager } from '../../network/ConnectionManager';
import { BaseVarType } from '../../../game/runetek5/config/vartype/BaseVarType';
import { VarDomainType } from '../../../game/runetek5/config/vartype/constants/VarDomainType';
import { VarLifetime } from '../../../game/runetek5/config/vartype/constants/VarLifetime';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
import { LocalStoragePath } from '../../../hal/paths/LocalStoragePath';
import { class_132 } from '../../../unidentified/class_132';

// 789 obf: bootstrap.blg
export interface ClientVarDomain {
    // 789 obf: bootstrap.blg._uqj
    method_2240: () => unknown;

    // 789 obf: bootstrap.blg._uql
    method_2751: () => void;

    // 789 obf: bootstrap.blg._lff
    method_1643: (arg0: {
        // 789 obf: bootstrap._ber
        getID: () => number;

        // 789 obf: bootstrap._iti
        method_2750: () => unknown;

        // 789 obf: bootstrap._itg
        method_1807: () => { field_1599: unknown };
    }) => unknown;

    // 789 obf: bootstrap.blg._lfi
    method_1644: (
        arg0: {
            // 789 obf: bootstrap._iti
            method_2750: () => unknown;

            // 789 obf: bootstrap._ber
            getID: () => number;
            // 789 obf: bootstrap._itk
            field_1755: { field_1599: unknown };
        },
        arg1: string
    ) => void;

    // 789 obf: bootstrap.blg._lfm
    method_1647: (arg0: {
        // 789 obf: bootstrap._hf
        method_1639: (arg0: unknown) => unknown;

        // 789 obf: bootstrap._gz
        method_1640: () => class_72;
    }) => unknown;

    // 789 obf: bootstrap.blg._lfo
    method_1648: (
        arg0: {
            method_1640: () => { method_2750: () => unknown; getID: () => number; field_1755: { field_1599: unknown } };
            method_1642: (arg0: unknown, arg1: unknown) => string;
        },
        arg1: unknown
    ) => void;

    // 789 obf: bootstrap.blg._uqn
    method_2752: () => void;

    // 789 obf: bootstrap.blg._ph
    method_138: () => void;

    // 789 obf: bootstrap.blg._uqp
    method_2753: () => void;
}

// 789 obf: bootstrap.blg
export const ClientVarDomain = (arg0: {
    // 789 obf: bootstrap._hk
    field_1481: {
        field_1523: { method_2238: () => unknown };
        field_2370: {
            method_2081: () => { method_2749: () => number; method_2082: (arg0: unknown) => unknown; method_2083: (arg0: unknown) => void };
        };
    };
    // 789 obf: bootstrap._ih
    field_1523: unknown;
}) => {
    let var1: typeof arg0.field_1481;

    let var2: class_132;

    let var3: boolean[];
    let var4 = 0;
    let var5: boolean[] = [];
    let var6 = -1;
    let var7: { id: string; value: unknown }[] | undefined = undefined;
    let var8 = 0;
    const method_7728 = (): void => {
        var2 = new class_132();
        var3 = [];
        var4 = 0;
        var5 = [];
        var6 = -1;
        var7 = undefined;
    };

    if (arg0.field_1481 !== undefined && arg0.field_1523 !== undefined) {
        var1 = arg0.field_1481;
        const var10: unknown = arg0.field_1523;
        method_7728();
    } else {
        throw new Error('1280 ');
    }
    const method_7729 = (arg0: {
        // 789 obf: bootstrap._ber
        getID: () => number;

        // 789 obf: bootstrap._iti
        method_2750: () => unknown;

        // 789 obf: bootstrap._itg
        method_1807: () => { field_1599: unknown };
    }) => {
        const var1 = arg0.getID();
        if (var3[var1] === undefined) {
            if (arg0.method_2750() === VarLifetime.PERMANENT) {
                let var2_2 = localStorage.getItem(method_7731(var1));
                if (var2_2 !== null) {
                    if (arg0.method_1807().field_1599 === BaseVarType.field_1593 || arg0.method_1807().field_1599 === BaseVarType.field_1594) {
                        (var2_2 as string | number | null) = parseInt(var2_2);
                    }
                    var2.method_1644(arg0, var2_2);
                }
            }
            var3[var1] = true;
        }
        return (var2.method_1643 as ((arg0_2: typeof arg0) => ReturnType<typeof var2.method_1643>) & typeof var2.method_1643)(arg0);
    };

    const method_7730 = (
        arg0: {
            // 789 obf: bootstrap._iti
            method_2750: () => unknown;

            // 789 obf: bootstrap._ber
            getID: () => number;
            // 789 obf: bootstrap._itk
            field_1755: { field_1599: unknown };
        },
        arg1: string
    ): void => {
        if (arg0.method_2750() === VarLifetime.PERMANENT) {
            localStorage.setItem(method_7731(arg0.getID()), arg1);
        } else if (arg0.method_2750() === VarLifetime.field_3176) {
            if (arg0.field_1755.field_1599 === BaseVarType.field_1595) {
                if (arg1.length > 80) {
                    arg1 = arg1.substring(0, 80);
                }
            }
            if (!var5[arg0.getID()] && (var2.method_1643 as ((arg0_2: typeof arg0, arg1: string) => ReturnType<typeof var2.method_1643>) & typeof var2.method_1643)(arg0, arg1) !== arg1) {
                var4++;
                var5[arg0.getID()] = true;
            }
        }

        var2.method_1644(arg0, arg1);
    };

    const method_7731 = (arg0: number): string => LocalStoragePath.method_472('vt') + VarDomainType.field_1756.serialID + '.' + arg0;

    const var14: ClientVarDomain = {
        // 789 obf: bootstrap.blg._uqj
        method_2240() {
            return var2;
        },
        method_2751: method_7728,
        method_1643: method_7729,
        method_1644: method_7730,

        // 789 obf: bootstrap.blg._lfm
        method_1647(arg0) {
            return arg0.method_1639(
                method_7729(
                    arg0.method_1640() as {
                        // 789 obf: bootstrap._ber
                        getID: () => number;

                        // 789 obf: bootstrap._iti
                        method_2750: () => unknown;

                        // 789 obf: bootstrap._itg
                        method_1807: () => { field_1599: unknown };
                    }
                )
            );
        },

        // 789 obf: bootstrap.blg._lfo
        method_1648(arg0, arg1: unknown): void {
            const var1 = arg0.method_1640();
            method_7730(
                var1,
                arg0.method_1642((method_7729 as ((arg0: typeof var1) => ReturnType<typeof method_7729>) & typeof method_7729)(var1), arg1)
            );
        },

        // 789 obf: bootstrap.blg._uqn
        method_2752(): void {
            var8 = 0;
        },

        // 789 obf: bootstrap.blg._ph
        method_138() {
            if (Date.now() < var6) {
                return;
            }
            if (var7 === undefined) {
                if (var4 === 0) {
                    return;
                }
                var7 = new Array(var4);
                let var1_2 = 0;
                const var2_2 = var1.field_1523.method_2238() as {
                    // 789 obf: bootstrap._twq
                    method_2754: (
                        arg0: { id: unknown; value: unknown },
                        arg1: { method_186: (arg0: number) => void; pos: number; method_291: (arg0: number) => void; field_554: number[] }
                    ) => void;
                };
                for (const var3 in var5) {
                    if (var5.hasOwnProperty(var3)) {
                        var7[var1_2++] = {
                            id: var3,
                            value: (var2.method_1645 as ((arg0: string) => ReturnType<typeof var2.method_1645>) & typeof var2.method_1645)(
                                var3
                            )
                        };
                    }
                }
                var8 = 0;
                var4 = 0;
                var5 = [];
            }
            if (var7 !== undefined && var8 < var7.length) {
                const var4_2 = var1.field_2370.method_2081();
                if (var4_2 !== undefined) {
                    const var5_2 = var4_2.method_2749();
                    if (var5_2 > 1200) {
                        return;
                    }
                    const var6_2 = var4_2.method_2082(ClientProt.field_2356);
                    (var6_2 as { packet: { method_186: (arg0: number) => void } }).packet.method_186(0);
                    const var7_2 = ((var6_2 as { packet: { pos: unknown } }).packet as { pos: number }).pos;
                    ((var6_2 as { packet: { pos: number } }).packet as { pos: number }).pos += 1;
                    const var8_2 = var1.field_1523.method_2238() as {
                        // 789 obf: bootstrap._twq
                        method_2754: (
                            arg0: { id: unknown; value: unknown },
                            arg1: {
                                method_186: (arg0: number) => void;
                                pos: number;
                                method_291: (arg0: number) => void;
                                field_554: number[];
                            }
                        ) => void;
                    };
                    while (var8 < var7.length) {
                        const var9 = var7[var8];
                        if (var5_2 + (var6_2 as { packet: { pos: number } }).packet.pos > 1500) {
                            break;
                        }
                        var8_2.method_2754(
                            var9,
                            (
                                var6_2 as {
                                    packet: {
                                        method_186: (arg0: number) => void;
                                        pos: number;
                                        method_291: (arg0: number) => void;
                                        field_554: number[];
                                    };
                                }
                            ).packet
                        );
                        var8++;
                    }
                    (var6_2 as { packet: { method_291: (arg0: number) => void } }).packet.method_291(
                        (var6_2 as { packet: { pos: number } }).packet.pos - var7_2
                    );
                    if (var8 >= var7.length) {
                        (var6_2 as { packet: { field_554: number[] } }).packet.field_554[var7_2] = 1;
                    } else {
                        (var6_2 as { packet: { field_554: number[] } }).packet.field_554[var7_2] = 0;
                    }
                    var4_2.method_2083(var6_2);
                    var6 = Date.now() + 1e3;
                }
            }
        },

        // 789 obf: bootstrap.blg._uqp
        method_2753(): void {
            if (var7 !== undefined && var8 >= var7.length) {
                var7 = undefined;
                var8 = 0;
            }
        }
    };
    return var14;
};
