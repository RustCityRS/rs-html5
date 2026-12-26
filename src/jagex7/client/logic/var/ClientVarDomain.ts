import type { class_156 } from '../../../unidentified/class_156';
import type { ConfigProvider } from '../../config/ConfigProvider';
import type { ConnectionManager } from '../../network/ConnectionManager';
import { BaseVarType } from '../../../game/runetek5/config/vartype/BaseVarType';
import { VarDomainType } from '../../../game/runetek5/config/vartype/constants/VarDomainType';
import { VarLifetime } from '../../../game/runetek5/config/vartype/constants/VarLifetime';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
import { LocalStoragePath } from '../../../hal/paths/LocalStoragePath';
import { class_102 } from '../../../unidentified/class_102';

// 780 obf: bootstrap.xg
export interface ClientVarDomain {
    // 780 obf: bootstrap.xg._udg
    method_3332: () => unknown;

    // 780 obf: bootstrap.xg._udi
    method_3714: () => void;

    // 780 obf: bootstrap.xg._lax
    method_1976: (arg0: {
        // 780 obf: bootstrap._bfj
        getID: () => number;

        // 780 obf: bootstrap._irh
        method_2193: () => unknown;

        // 780 obf: bootstrap._irf
        method_2192: () => { field_2543: unknown };
    }) => unknown;

    // 780 obf: bootstrap.xg._laz
    method_2932: (
        arg0: {
            // 780 obf: bootstrap._irh
            method_2193: () => unknown;

            // 780 obf: bootstrap._bfj
            getID: () => number;
            // 780 obf: bootstrap._iri
            field_2564: { field_2543: unknown };
        },
        arg1: string
    ) => void;

    // 780 obf: bootstrap.xg._lbc
    method_1974: (arg0: {
        // 780 obf: bootstrap._gy
        method_2225: (arg0: unknown) => unknown;

        // 780 obf: bootstrap._gu
        method_2224: () => class_156;
    }) => unknown;

    // 780 obf: bootstrap.xg._lbe
    method_2935: (
        arg0: {
            method_2224: () => { method_2193: () => unknown; getID: () => number; field_2564: { field_2543: unknown } };
            method_2226: (arg0: unknown, arg1: unknown) => string;
        },
        arg1: unknown
    ) => void;

    // 780 obf: bootstrap.xg._udk
    method_3715: () => void;

    // 780 obf: bootstrap.xg._oy
    method_452: () => void;

    // 780 obf: bootstrap.xg._udm
    method_3401: () => void;
}

// 780 obf: bootstrap.xg
export const ClientVarDomain = (arg0: {
    // 780 obf: bootstrap._hd
    field_1457: {
        field_1427: { method_2262: () => unknown };
        field_2013: {
            method_1555: () => { method_2918: () => number; method_1557: (arg0: unknown) => unknown; method_1558: (arg0: unknown) => void };
        };
    };
    // 780 obf: bootstrap._ib
    field_1427: unknown;
}) => {
    let var1: typeof arg0.field_1457;

    let var2: class_102;

    let var3: boolean[];
    let var4 = 0;
    let var5: boolean[] = [];
    let var6 = -1;
    let var7: { id: string; value: unknown }[] | undefined = undefined;
    let var8 = 0;
    const method_7692 = (): void => {
        var2 = new class_102();
        var3 = [];
        var4 = 0;
        var5 = [];
        var6 = -1;
        var7 = undefined;
    };

    if (arg0.field_1457 !== undefined && arg0.field_1427 !== undefined) {
        var1 = arg0.field_1457;
        const var10: unknown = arg0.field_1427;
        method_7692();
    } else {
        throw new Error('1454 ');
    }
    const method_7693 = (arg0: {
        // 780 obf: bootstrap._bfj
        getID: () => number;

        // 780 obf: bootstrap._irh
        method_2193: () => unknown;

        // 780 obf: bootstrap._irf
        method_2192: () => { field_2543: unknown };
    }) => {
        const var1 = arg0.getID();
        if (var3[var1] === undefined) {
            if (arg0.method_2193() === VarLifetime.PERMANENT) {
                let var2_2 = localStorage.getItem(method_7695(var1));
                if (var2_2 !== null) {
                    if (arg0.method_2192().field_2543 === BaseVarType.field_2537 || arg0.method_2192().field_2543 === BaseVarType.field_2538) {
                        (var2_2 as string | number | null) = parseInt(var2_2);
                    }
                    var2.method_2932(arg0, var2_2);
                }
            }
            var3[var1] = true;
        }
        return (var2.method_1976 as ((arg0_2: typeof arg0) => ReturnType<typeof var2.method_1976>) & typeof var2.method_1976)(arg0);
    };

    const method_7694 = (
        arg0: {
            // 780 obf: bootstrap._irh
            method_2193: () => unknown;

            // 780 obf: bootstrap._bfj
            getID: () => number;
            // 780 obf: bootstrap._iri
            field_2564: { field_2543: unknown };
        },
        arg1: string
    ): void => {
        if (arg0.method_2193() === VarLifetime.PERMANENT) {
            localStorage.setItem(method_7695(arg0.getID()), arg1);
        } else if (arg0.method_2193() === VarLifetime.field_2789) {
            if (arg0.field_2564.field_2543 === BaseVarType.field_2539) {
                if (arg1.length > 80) {
                    arg1 = arg1.substring(0, 80);
                }
            }
            if (!var5[arg0.getID()] && (var2.method_1976 as ((arg0_2: typeof arg0, arg1: string) => ReturnType<typeof var2.method_1976>) & typeof var2.method_1976)(arg0, arg1) !== arg1) {
                var4++;
                var5[arg0.getID()] = true;
            }
        }

        var2.method_2932(arg0, arg1);
    };

    const method_7695 = (arg0: number): string => LocalStoragePath.method_441('vt') + VarDomainType.field_2565.serialID + '.' + arg0;

    const var14: ClientVarDomain = {
        // 780 obf: bootstrap.xg._udg
        method_3332() {
            return var2;
        },
        method_3714: method_7692,
        method_1976: method_7693,
        method_2932: method_7694,

        // 780 obf: bootstrap.xg._lbc
        method_1974(arg0) {
            return arg0.method_2225(
                method_7693(
                    arg0.method_2224() as {
                        // 780 obf: bootstrap._bfj
                        getID: () => number;

                        // 780 obf: bootstrap._irh
                        method_2193: () => unknown;

                        // 780 obf: bootstrap._irf
                        method_2192: () => { field_2543: unknown };
                    }
                )
            );
        },

        // 780 obf: bootstrap.xg._lbe
        method_2935(arg0, arg1: unknown): void {
            const var1 = arg0.method_2224();
            method_7694(
                var1,
                arg0.method_2226((method_7693 as ((arg0: typeof var1) => ReturnType<typeof method_7693>) & typeof method_7693)(var1), arg1)
            );
        },

        // 780 obf: bootstrap.xg._udk
        method_3715(): void {
            var8 = 0;
        },

        // 780 obf: bootstrap.xg._oy
        method_452() {
            if (Date.now() < var6) {
                return;
            }
            if (var7 === undefined) {
                if (var4 === 0) {
                    return;
                }
                var7 = new Array(var4);
                let var1_2 = 0;
                const var2_2 = var1.field_1427.method_2262() as {
                    // 780 obf: bootstrap._tkp
                    method_2195: (
                        arg0: { id: unknown; value: unknown },
                        arg1: { method_288: (arg0: number) => void; pos: number; method_301: (arg0: number) => void; field_533: number[] }
                    ) => void;
                };
                for (const var3 in var5) {
                    if (var5.hasOwnProperty(var3)) {
                        var7[var1_2++] = {
                            id: var3,
                            value: (var2.method_2933 as ((arg0: string) => ReturnType<typeof var2.method_2933>) & typeof var2.method_2933)(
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
                const var4_2 = var1.field_2013.method_1555();
                if (var4_2 !== undefined) {
                    const var5_2 = var4_2.method_2918();
                    if (var5_2 > 1200) {
                        return;
                    }
                    const var6_2 = var4_2.method_1557(ClientProt.field_1831);
                    (var6_2 as { packet: { method_288: (arg0: number) => void } }).packet.method_288(0);
                    const var7_2 = ((var6_2 as { packet: { pos: unknown } }).packet as { pos: number }).pos;
                    ((var6_2 as { packet: { pos: number } }).packet as { pos: number }).pos += 1;
                    const var8_2 = var1.field_1427.method_2262() as {
                        // 780 obf: bootstrap._tkp
                        method_2195: (
                            arg0: { id: unknown; value: unknown },
                            arg1: {
                                method_288: (arg0: number) => void;
                                pos: number;
                                method_301: (arg0: number) => void;
                                field_533: number[];
                            }
                        ) => void;
                    };
                    while (var8 < var7.length) {
                        const var9 = var7[var8];
                        if (var5_2 + (var6_2 as { packet: { pos: number } }).packet.pos > 1500) {
                            break;
                        }
                        var8_2.method_2195(
                            var9,
                            (
                                var6_2 as {
                                    packet: {
                                        method_288: (arg0: number) => void;
                                        pos: number;
                                        method_301: (arg0: number) => void;
                                        field_533: number[];
                                    };
                                }
                            ).packet
                        );
                        var8++;
                    }
                    (var6_2 as { packet: { method_301: (arg0: number) => void } }).packet.method_301(
                        (var6_2 as { packet: { pos: number } }).packet.pos - var7_2
                    );
                    if (var8 >= var7.length) {
                        (var6_2 as { packet: { field_533: number[] } }).packet.field_533[var7_2] = 1;
                    } else {
                        (var6_2 as { packet: { field_533: number[] } }).packet.field_533[var7_2] = 0;
                    }
                    var4_2.method_1558(var6_2);
                    var6 = Date.now() + 1e3;
                }
            }
        },

        // 780 obf: bootstrap.xg._udm
        method_3401(): void {
            if (var7 !== undefined && var8 >= var7.length) {
                var7 = undefined;
                var8 = 0;
            }
        }
    };
    return var14;
};
