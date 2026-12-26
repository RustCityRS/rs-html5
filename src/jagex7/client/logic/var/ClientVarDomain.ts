import type { class_144 } from '../../../unidentified/class_144';
import type { ConfigProvider } from '../../config/ConfigProvider';
import type { ConnectionManager } from '../../network/ConnectionManager';
import { BaseVarType } from '../../../game/runetek5/config/vartype/BaseVarType';
import { VarDomainType } from '../../../game/runetek5/config/vartype/constants/VarDomainType';
import { VarLifetime } from '../../../game/runetek5/config/vartype/constants/VarLifetime';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
import { LocalStoragePath } from '../../../hal/paths/LocalStoragePath';
import { class_74 } from '../../../unidentified/class_74';

// 822 obf: bootstrap.eg
export interface ClientVarDomain {
    // 822 obf: bootstrap.eg._vfv
    method_2985: () => unknown;

    // 822 obf: bootstrap.eg._vfw
    method_2986: () => void;

    // 822 obf: bootstrap.eg._ljj
    method_1698: (arg0: {
        // 822 obf: bootstrap._bfm
        getID: () => number;

        // 822 obf: bootstrap._iyn
        method_2984: () => unknown;

        // 822 obf: bootstrap._iyl
        method_1836: () => { field_1528: unknown };
    }) => unknown;

    // 822 obf: bootstrap.eg._ljn
    method_1699: (
        arg0: {
            // 822 obf: bootstrap._iyn
            method_2984: () => unknown;

            // 822 obf: bootstrap._bfm
            getID: () => number;
            // 822 obf: bootstrap._iyp
            field_1552: { field_1528: unknown };
        },
        arg1: string
    ) => void;

    // 822 obf: bootstrap.eg._ljp
    method_1702: (arg0: {
        // 822 obf: bootstrap._hh
        method_1695: (arg0: unknown) => unknown;

        // 822 obf: bootstrap._hc
        method_1696: () => class_144;
    }) => unknown;

    // 822 obf: bootstrap.eg._ljr
    method_1703: (
        arg0: {
            method_1696: () => { method_2984: () => unknown; getID: () => number; field_1552: { field_1528: unknown } };
            method_1697: (arg0: unknown, arg1: unknown) => string;
        },
        arg1: unknown
    ) => void;

    // 822 obf: bootstrap.eg._vfy
    method_2987: () => void;

    // 822 obf: bootstrap.eg._pj
    service: () => void;

    // 822 obf: bootstrap.eg._vfz
    method_2988: () => void;
}

// 822 obf: bootstrap.eg
export const ClientVarDomain = (arg0: {
    // 822 obf: bootstrap._hn
    field_1611: {
        field_1488: { method_2982: () => unknown };
        field_2356: {
            method_2343: () => { method_2983: () => number; method_2087: (arg0: unknown) => unknown; method_2088: (arg0: unknown) => void };
        };
    };
    // 822 obf: bootstrap._ir
    field_1488: unknown;
}) => {
    let var1: typeof arg0.field_1611;

    let var2: class_74;

    let var3: boolean[];
    let var4 = 0;
    let var5: boolean[] = [];
    let var6 = -1;
    let var7: { id: string; value: unknown }[] | undefined = undefined;
    let var8 = 0;
    const method_7892 = (): void => {
        var2 = new class_74();
        var3 = [];
        var4 = 0;
        var5 = [];
        var6 = -1;
        var7 = undefined;
    };

    if (arg0.field_1611 !== undefined && arg0.field_1488 !== undefined) {
        var1 = arg0.field_1611;
        const var10: unknown = arg0.field_1488;
        method_7892();
    } else {
        throw new Error('1597 ');
    }
    const method_7893 = (arg0: {
        // 822 obf: bootstrap._bfm
        getID: () => number;

        // 822 obf: bootstrap._iyn
        method_2984: () => unknown;

        // 822 obf: bootstrap._iyl
        method_1836: () => { field_1528: unknown };
    }) => {
        const var1 = arg0.getID();
        if (var3[var1] === undefined) {
            if (arg0.method_2984() === VarLifetime.PERMANENT) {
                let var2_2 = localStorage.getItem(method_7895(var1));
                if (var2_2 !== null) {
                    if (arg0.method_1836().field_1528 === BaseVarType.field_1522 || arg0.method_1836().field_1528 === BaseVarType.field_1523) {
                        (var2_2 as string | number | null) = parseInt(var2_2);
                    }
                    var2.method_1699(arg0, var2_2);
                }
            }
            var3[var1] = true;
        }
        return (var2.method_1698 as ((arg0_2: typeof arg0) => ReturnType<typeof var2.method_1698>) & typeof var2.method_1698)(arg0);
    };

    const method_7894 = (
        arg0: {
            // 822 obf: bootstrap._iyn
            method_2984: () => unknown;

            // 822 obf: bootstrap._bfm
            getID: () => number;
            // 822 obf: bootstrap._iyp
            field_1552: { field_1528: unknown };
        },
        arg1: string
    ): void => {
        if (arg0.method_2984() === VarLifetime.PERMANENT) {
            localStorage.setItem(method_7895(arg0.getID()), arg1);
        } else if (arg0.method_2984() === VarLifetime.field_3350) {
            if (arg0.field_1552.field_1528 === BaseVarType.field_1524) {
                if (arg1.length > 80) {
                    arg1 = arg1.substring(0, 80);
                }
            }
            if (!var5[arg0.getID()] && (var2.method_1698 as ((arg0_2: typeof arg0, arg1: string) => ReturnType<typeof var2.method_1698>) & typeof var2.method_1698)(arg0, arg1) !== arg1) {
                var4++;
                var5[arg0.getID()] = true;
            }
        }

        var2.method_1699(arg0, arg1);
    };

    const method_7895 = (arg0: number): string => LocalStoragePath.method_263('vt') + VarDomainType.field_1553.serialID + '.' + arg0;

    const var14: ClientVarDomain = {
        // 822 obf: bootstrap.eg._vfv
        method_2985() {
            return var2;
        },
        method_2986: method_7892,
        method_1698: method_7893,
        method_1699: method_7894,

        // 822 obf: bootstrap.eg._ljp
        method_1702(arg0) {
            return arg0.method_1695(
                method_7893(
                    arg0.method_1696() as {
                        // 822 obf: bootstrap._bfm
                        getID: () => number;

                        // 822 obf: bootstrap._iyn
                        method_2984: () => unknown;

                        // 822 obf: bootstrap._iyl
                        method_1836: () => { field_1528: unknown };
                    }
                )
            );
        },

        // 822 obf: bootstrap.eg._ljr
        method_1703(arg0, arg1: unknown): void {
            const var1 = arg0.method_1696();
            method_7894(
                var1,
                arg0.method_1697((method_7893 as ((arg0: typeof var1) => ReturnType<typeof method_7893>) & typeof method_7893)(var1), arg1)
            );
        },

        // 822 obf: bootstrap.eg._vfy
        method_2987(): void {
            var8 = 0;
        },

        // 822 obf: bootstrap.eg._pj
        service() {
            if (Date.now() < var6) {
                return;
            }
            if (var7 === undefined) {
                if (var4 === 0) {
                    return;
                }
                var7 = new Array(var4);
                let var1_2 = 0;
                const var2_2 = var1.field_1488.method_2982() as {
                    // 822 obf: bootstrap._ulg
                    method_2989: (
                        arg0: { id: unknown; value: unknown },
                        arg1: { method_118: (arg0: number) => void; pos: number; method_828: (arg0: number) => void; field_963: number[] }
                    ) => void;
                };
                for (const var3 in var5) {
                    if (var5.hasOwnProperty(var3)) {
                        var7[var1_2++] = {
                            id: var3,
                            value: (var2.method_1700 as ((arg0: string) => ReturnType<typeof var2.method_1700>) & typeof var2.method_1700)(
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
                const var4_2 = var1.field_2356.method_2343();
                if (var4_2 !== undefined) {
                    const var5_2 = var4_2.method_2983();
                    if (var5_2 > 1200) {
                        return;
                    }
                    const var6_2 = var4_2.method_2087(ClientProt.field_2007);
                    (var6_2 as { packet: { method_118: (arg0: number) => void } }).packet.method_118(0);
                    const var7_2 = ((var6_2 as { packet: { pos: unknown } }).packet as { pos: number }).pos;
                    ((var6_2 as { packet: { pos: number } }).packet as { pos: number }).pos += 1;
                    const var8_2 = var1.field_1488.method_2982() as {
                        // 822 obf: bootstrap._ulg
                        method_2989: (
                            arg0: { id: unknown; value: unknown },
                            arg1: {
                                method_118: (arg0: number) => void;
                                pos: number;
                                method_828: (arg0: number) => void;
                                field_963: number[];
                            }
                        ) => void;
                    };
                    while (var8 < var7.length) {
                        const var9 = var7[var8];
                        if (var5_2 + (var6_2 as { packet: { pos: number } }).packet.pos > 1500) {
                            break;
                        }
                        var8_2.method_2989(
                            var9,
                            (
                                var6_2 as {
                                    packet: {
                                        method_118: (arg0: number) => void;
                                        pos: number;
                                        method_828: (arg0: number) => void;
                                        field_963: number[];
                                    };
                                }
                            ).packet
                        );
                        var8++;
                    }
                    (var6_2 as { packet: { method_828: (arg0: number) => void } }).packet.method_828(
                        (var6_2 as { packet: { pos: number } }).packet.pos - var7_2
                    );
                    if (var8 >= var7.length) {
                        (var6_2 as { packet: { field_963: number[] } }).packet.field_963[var7_2] = 1;
                    } else {
                        (var6_2 as { packet: { field_963: number[] } }).packet.field_963[var7_2] = 0;
                    }
                    var4_2.method_2088(var6_2);
                    var6 = Date.now() + 1e3;
                }
            }
        },

        // 822 obf: bootstrap.eg._vfz
        method_2988(): void {
            if (var7 !== undefined && var8 >= var7.length) {
                var7 = undefined;
                var8 = 0;
            }
        }
    };
    return var14;
};
