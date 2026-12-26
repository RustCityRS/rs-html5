import type { class_44 } from '../../../unidentified/class_44';
import type { ConfigProvider } from '../../config/ConfigProvider';
import type { ConnectionManager } from '../../network/ConnectionManager';
import { BaseVarType } from '../../../game/runetek5/config/vartype/BaseVarType';
import { VarDomainType } from '../../../game/runetek5/config/vartype/constants/VarDomainType';
import { VarLifetime } from '../../../game/runetek5/config/vartype/constants/VarLifetime';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
import { LocalStoragePath } from '../../../hal/paths/LocalStoragePath';
import { class_19 } from '../../../unidentified/class_19';

// 783 obf: bootstrap.bbn
export interface ClientVarDomain {
    // 783 obf: bootstrap.bbn._uen
    method_2623: () => unknown;

    // 783 obf: bootstrap.bbn._uep
    method_2624: () => void;

    // 783 obf: bootstrap.bbn._lao
    method_1885: (arg0: {
        // 783 obf: bootstrap._bev
        getID: () => number;

        // 783 obf: bootstrap._irb
        method_2622: () => unknown;

        // 783 obf: bootstrap._ira
        method_2477: () => { field_1792: unknown };
    }) => unknown;

    // 783 obf: bootstrap.bbn._las
    method_2312: (
        arg0: {
            // 783 obf: bootstrap._irb
            method_2622: () => unknown;

            // 783 obf: bootstrap._bev
            getID: () => number;
            // 783 obf: bootstrap._ird
            field_1816: { field_1792: unknown };
        },
        arg1: string
    ) => void;

    // 783 obf: bootstrap.bbn._lav
    method_1883: (arg0: {
        // 783 obf: bootstrap._he
        method_2309: (arg0: unknown) => unknown;

        // 783 obf: bootstrap._gy
        method_2310: () => class_44;
    }) => unknown;

    // 783 obf: bootstrap.bbn._lax
    method_2314: (
        arg0: {
            method_2310: () => { method_2622: () => unknown; getID: () => number; field_1816: { field_1792: unknown } };
            method_2311: (arg0: unknown, arg1: unknown) => string;
        },
        arg1: unknown
    ) => void;

    // 783 obf: bootstrap.bbn._ueq
    method_2625: () => void;

    // 783 obf: bootstrap.bbn._pf
    method_46: () => void;

    // 783 obf: bootstrap.bbn._uer
    method_1914: () => void;
}

// 783 obf: bootstrap.bbn
export const ClientVarDomain = (arg0: {
    // 783 obf: bootstrap._hk
    field_2814: {
        field_2052: { method_2619: () => unknown };
        field_2649: {
            method_2620: () => { method_2621: () => number; method_2172: (arg0: unknown) => unknown; method_2173: (arg0: unknown) => void };
        };
    };
    // 783 obf: bootstrap._ie
    field_2052: unknown;
}) => {
    let var1: typeof arg0.field_2814;

    let var2: class_19;

    let var3: boolean[];
    let var4 = 0;
    let var5: boolean[] = [];
    let var6 = -1;
    let var7: { id: string; value: unknown }[] | undefined = undefined;
    let var8 = 0;
    const method_7611 = (): void => {
        var2 = new class_19();
        var3 = [];
        var4 = 0;
        var5 = [];
        var6 = -1;
        var7 = undefined;
    };

    if (arg0.field_2814 !== undefined && arg0.field_2052 !== undefined) {
        var1 = arg0.field_2814;
        const var10: unknown = arg0.field_2052;
        method_7611();
    } else {
        throw new Error('1739 ');
    }
    const method_7612 = (arg0: {
        // 783 obf: bootstrap._bev
        getID: () => number;

        // 783 obf: bootstrap._irb
        method_2622: () => unknown;

        // 783 obf: bootstrap._ira
        method_2477: () => { field_1792: unknown };
    }) => {
        const var1 = arg0.getID();
        if (var3[var1] === undefined) {
            if (arg0.method_2622() === VarLifetime.PERMANENT) {
                let var2_2 = localStorage.getItem(method_7614(var1));
                if (var2_2 !== null) {
                    if (arg0.method_2477().field_1792 === BaseVarType.field_1786 || arg0.method_2477().field_1792 === BaseVarType.field_1787) {
                        (var2_2 as string | number | null) = parseInt(var2_2);
                    }
                    var2.method_2312(arg0, var2_2);
                }
            }
            var3[var1] = true;
        }
        return (var2.method_1885 as ((arg0_2: typeof arg0) => ReturnType<typeof var2.method_1885>) & typeof var2.method_1885)(arg0);
    };

    const method_7613 = (
        arg0: {
            // 783 obf: bootstrap._irb
            method_2622: () => unknown;

            // 783 obf: bootstrap._bev
            getID: () => number;
            // 783 obf: bootstrap._ird
            field_1816: { field_1792: unknown };
        },
        arg1: string
    ): void => {
        if (arg0.method_2622() === VarLifetime.PERMANENT) {
            localStorage.setItem(method_7614(arg0.getID()), arg1);
        } else if (arg0.method_2622() === VarLifetime.field_3057) {
            if (arg0.field_1816.field_1792 === BaseVarType.field_1788) {
                if (arg1.length > 80) {
                    arg1 = arg1.substring(0, 80);
                }
            }
            if (!var5[arg0.getID()] && (var2.method_1885 as ((arg0_2: typeof arg0, arg1: string) => ReturnType<typeof var2.method_1885>) & typeof var2.method_1885)(arg0, arg1) !== arg1) {
                var4++;
                var5[arg0.getID()] = true;
            }
        }

        var2.method_2312(arg0, arg1);
    };

    const method_7614 = (arg0: number): string => LocalStoragePath.method_340('vt') + VarDomainType.field_1817.serialID + '.' + arg0;

    const var14: ClientVarDomain = {
        // 783 obf: bootstrap.bbn._uen
        method_2623() {
            return var2;
        },
        method_2624: method_7611,
        method_1885: method_7612,
        method_2312: method_7613,

        // 783 obf: bootstrap.bbn._lav
        method_1883(arg0) {
            return arg0.method_2309(
                method_7612(
                    arg0.method_2310() as {
                        // 783 obf: bootstrap._bev
                        getID: () => number;

                        // 783 obf: bootstrap._irb
                        method_2622: () => unknown;

                        // 783 obf: bootstrap._ira
                        method_2477: () => { field_1792: unknown };
                    }
                )
            );
        },

        // 783 obf: bootstrap.bbn._lax
        method_2314(arg0, arg1: unknown): void {
            const var1 = arg0.method_2310();
            method_7613(
                var1,
                arg0.method_2311((method_7612 as ((arg0: typeof var1) => ReturnType<typeof method_7612>) & typeof method_7612)(var1), arg1)
            );
        },

        // 783 obf: bootstrap.bbn._ueq
        method_2625(): void {
            var8 = 0;
        },

        // 783 obf: bootstrap.bbn._pf
        method_46() {
            if (Date.now() < var6) {
                return;
            }
            if (var7 === undefined) {
                if (var4 === 0) {
                    return;
                }
                var7 = new Array(var4);
                let var1_2 = 0;
                const var2_2 = var1.field_2052.method_2619() as {
                    // 783 obf: bootstrap._tlp
                    method_2626: (
                        arg0: { id: unknown; value: unknown },
                        arg1: { method_456: (arg0: number) => void; pos: number; method_469: (arg0: number) => void; field_589: number[] }
                    ) => void;
                };
                for (const var3 in var5) {
                    if (var5.hasOwnProperty(var3)) {
                        var7[var1_2++] = {
                            id: var3,
                            value: (var2.method_2313 as ((arg0: string) => ReturnType<typeof var2.method_2313>) & typeof var2.method_2313)(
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
                const var4_2 = var1.field_2649.method_2620();
                if (var4_2 !== undefined) {
                    const var5_2 = var4_2.method_2621();
                    if (var5_2 > 1200) {
                        return;
                    }
                    const var6_2 = var4_2.method_2172(ClientProt.field_2472);
                    (var6_2 as { packet: { method_456: (arg0: number) => void } }).packet.method_456(0);
                    const var7_2 = ((var6_2 as { packet: { pos: unknown } }).packet as { pos: number }).pos;
                    ((var6_2 as { packet: { pos: number } }).packet as { pos: number }).pos += 1;
                    const var8_2 = var1.field_2052.method_2619() as {
                        // 783 obf: bootstrap._tlp
                        method_2626: (
                            arg0: { id: unknown; value: unknown },
                            arg1: {
                                method_456: (arg0: number) => void;
                                pos: number;
                                method_469: (arg0: number) => void;
                                field_589: number[];
                            }
                        ) => void;
                    };
                    while (var8 < var7.length) {
                        const var9 = var7[var8];
                        if (var5_2 + (var6_2 as { packet: { pos: number } }).packet.pos > 1500) {
                            break;
                        }
                        var8_2.method_2626(
                            var9,
                            (
                                var6_2 as {
                                    packet: {
                                        method_456: (arg0: number) => void;
                                        pos: number;
                                        method_469: (arg0: number) => void;
                                        field_589: number[];
                                    };
                                }
                            ).packet
                        );
                        var8++;
                    }
                    (var6_2 as { packet: { method_469: (arg0: number) => void } }).packet.method_469(
                        (var6_2 as { packet: { pos: number } }).packet.pos - var7_2
                    );
                    if (var8 >= var7.length) {
                        (var6_2 as { packet: { field_589: number[] } }).packet.field_589[var7_2] = 1;
                    } else {
                        (var6_2 as { packet: { field_589: number[] } }).packet.field_589[var7_2] = 0;
                    }
                    var4_2.method_2173(var6_2);
                    var6 = Date.now() + 1e3;
                }
            }
        },

        // 783 obf: bootstrap.bbn._uer
        method_1914(): void {
            if (var7 !== undefined && var8 >= var7.length) {
                var7 = undefined;
                var8 = 0;
            }
        }
    };
    return var14;
};
