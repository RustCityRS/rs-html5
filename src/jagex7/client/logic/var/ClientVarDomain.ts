import type { class_114 } from '../../../unidentified/class_114';
import type { ConfigProvider } from '../../config/ConfigProvider';
import type { ConnectionManager } from '../../network/ConnectionManager';
import { BaseVarType } from '../../../game/runetek5/config/vartype/BaseVarType';
import { VarContainerSparse } from '../../../game/runetek5/config/vartype/VarContainerSparse';
import { VarDomainType } from '../../../game/runetek5/config/vartype/constants/VarDomainType';
import { VarLifetime } from '../../../game/runetek5/config/vartype/constants/VarLifetime';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
import { LocalStoragePath } from '../../../hal/paths/LocalStoragePath';

// 854 obf: bootstrap.cau
export interface ClientVarDomain {
    // 854 obf: bootstrap.cau._vsw
    method_2968: () => unknown;

    // 854 obf: bootstrap.cau._vsy
    method_2969: () => void;

    // 854 obf: bootstrap.cau._loe
    getVarValue: (arg0: {
        // 854 obf: bootstrap._bfe
        getID: () => number;

        // 854 obf: bootstrap._jce
        method_2966: () => unknown;

        // 854 obf: bootstrap._jcd
        method_2967: () => { field_1921: unknown };
    }) => unknown;

    // 854 obf: bootstrap.cau._loh
    setVarValue: (
        arg0: {
            // 854 obf: bootstrap._jce
            method_2966: () => unknown;

            // 854 obf: bootstrap._bfe
            getID: () => number;
            // 854 obf: bootstrap._jcf
            field_2005: { field_1921: unknown };
        },
        arg1: string
    ) => void;

    // 854 obf: bootstrap.cau._lok
    getVarBitValue: (arg0: {
        // 854 obf: bootstrap._hl
        method_2790: (arg0: unknown) => unknown;

        // 854 obf: bootstrap._hf
        method_2791: () => class_114;
    }) => unknown;

    // 854 obf: bootstrap.cau._lom
    setVarBitValue: (
        arg0: {
            method_2791: () => { method_2966: () => unknown; getID: () => number; field_2005: { field_1921: unknown } };
            method_2792: (arg0: unknown, arg1: unknown) => string;
        },
        arg1: unknown
    ) => void;

    // 854 obf: bootstrap.cau._vta
    method_2970: () => void;

    // 854 obf: bootstrap.cau._pu
    service: () => void;

    // 854 obf: bootstrap.cau._vtb
    method_2971: () => void;
}

// 854 obf: bootstrap.cau
export const ClientVarDomain = (arg0: {
    // 854 obf: bootstrap._hq
    field_2833: {
        field_1662: { method_2964: () => unknown };
        field_3052: {
            getConnection: () => {
                method_2965: () => number;
                method_2435: (arg0: unknown) => unknown;
                method_2436: (arg0: unknown) => void;
            };
        };
    };
    // 854 obf: bootstrap._iv
    field_1662: unknown;
}) => {
    let var1: typeof arg0.field_2833;

    let var2: VarContainerSparse;

    let var3: boolean[];
    let var4 = 0;
    let var5: boolean[] = [];
    let var6 = -1;
    let var7: { id: string; value: unknown }[] | undefined = undefined;
    let var8 = 0;
    const method_7882 = (): void => {
        var2 = VarContainerSparse();
        var3 = [];
        var4 = 0;
        var5 = [];
        var6 = -1;
        var7 = undefined;
    };

    if (arg0.field_2833 !== undefined && arg0.field_1662 !== undefined) {
        var1 = arg0.field_2833;
        const var10: unknown = arg0.field_1662;
        method_7882();
    } else {
        throw new Error('1876 ');
    }
    const method_7883 = (arg0: {
        // 854 obf: bootstrap._bfe
        getID: () => number;

        // 854 obf: bootstrap._jce
        method_2966: () => unknown;

        // 854 obf: bootstrap._jcd
        method_2967: () => { field_1921: unknown };
    }) => {
        const var1 = arg0.getID();
        if (var3[var1] === undefined) {
            if (arg0.method_2966() === VarLifetime.PERMANENT) {
                let var2_2 = localStorage.getItem(method_7885(var1));
                if (var2_2 !== null) {
                    if (arg0.method_2967().field_1921 === BaseVarType.field_1915 || arg0.method_2967().field_1921 === BaseVarType.field_1916) {
                        (var2_2 as string | number | null) = parseInt(var2_2);
                    }
                    var2.setVarValue(arg0, var2_2);
                }
            }
            var3[var1] = true;
        }
        return (var2.getVarValue as ((arg0_2: typeof arg0) => ReturnType<typeof var2.getVarValue>) & typeof var2.getVarValue)(arg0);
    };

    const method_7884 = (
        arg0: {
            // 854 obf: bootstrap._jce
            method_2966: () => unknown;

            // 854 obf: bootstrap._bfe
            getID: () => number;
            // 854 obf: bootstrap._jcf
            field_2005: { field_1921: unknown };
        },
        arg1: string
    ): void => {
        if (arg0.method_2966() === VarLifetime.PERMANENT) {
            localStorage.setItem(method_7885(arg0.getID()), arg1);
        } else if (arg0.method_2966() === VarLifetime.field_3398) {
            if (arg0.field_2005.field_1921 === BaseVarType.field_1917) {
                if (arg1.length > 80) {
                    arg1 = arg1.substring(0, 80);
                }
            }
            if (!var5[arg0.getID()] && (var2.getVarValue as ((arg0_2: typeof arg0, arg1: string) => ReturnType<typeof var2.getVarValue>) & typeof var2.getVarValue)(arg0, arg1) !== arg1) {
                var4++;
                var5[arg0.getID()] = true;
            }
        }

        var2.setVarValue(arg0, arg1);
    };

    const method_7885 = (arg0: number): string => LocalStoragePath.method_258('vt') + VarDomainType.field_2006.serialID + '.' + arg0;

    const var14: ClientVarDomain = {
        // 854 obf: bootstrap.cau._vsw
        method_2968() {
            return var2;
        },
        method_2969: method_7882,
        getVarValue: method_7883,
        setVarValue: method_7884,

        // 854 obf: bootstrap.cau._lok
        getVarBitValue(arg0) {
            return arg0.method_2790(
                method_7883(
                    arg0.method_2791() as {
                        // 854 obf: bootstrap._bfe
                        getID: () => number;

                        // 854 obf: bootstrap._jce
                        method_2966: () => unknown;

                        // 854 obf: bootstrap._jcd
                        method_2967: () => { field_1921: unknown };
                    }
                )
            );
        },

        // 854 obf: bootstrap.cau._lom
        setVarBitValue(arg0, arg1: unknown): void {
            const var1 = arg0.method_2791();
            method_7884(
                var1,
                arg0.method_2792((method_7883 as ((arg0: typeof var1) => ReturnType<typeof method_7883>) & typeof method_7883)(var1), arg1)
            );
        },

        // 854 obf: bootstrap.cau._vta
        method_2970(): void {
            var8 = 0;
        },

        // 854 obf: bootstrap.cau._pu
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
                const var2_2 = var1.field_1662.method_2964() as {
                    // 854 obf: bootstrap._uyk
                    method_2972: (
                        arg0: { id: unknown; value: unknown },
                        arg1: { method_151: (arg0: number) => void; pos: number; method_162: (arg0: number) => void; field_301: number[] }
                    ) => void;
                };
                for (const var3 in var5) {
                    if (var5.hasOwnProperty(var3)) {
                        var7[var1_2++] = {
                            id: var3,
                            value: (var2.method_2794 as ((arg0: string) => ReturnType<typeof var2.method_2794>) & typeof var2.method_2794)(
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
                const var4_2 = var1.field_3052.getConnection();
                if (var4_2 !== undefined) {
                    const var5_2 = var4_2.method_2965();
                    if (var5_2 > 1200) {
                        return;
                    }
                    const var6_2 = var4_2.method_2435(ClientProt.field_3035);
                    (var6_2 as { packet: { method_151: (arg0: number) => void } }).packet.method_151(0);
                    const var7_2 = ((var6_2 as { packet: { pos: unknown } }).packet as { pos: number }).pos;
                    ((var6_2 as { packet: { pos: number } }).packet as { pos: number }).pos += 1;
                    const var8_2 = var1.field_1662.method_2964() as {
                        // 854 obf: bootstrap._uyk
                        method_2972: (
                            arg0: { id: unknown; value: unknown },
                            arg1: {
                                method_151: (arg0: number) => void;
                                pos: number;
                                method_162: (arg0: number) => void;
                                field_301: number[];
                            }
                        ) => void;
                    };
                    while (var8 < var7.length) {
                        const var9 = var7[var8];
                        if (var5_2 + (var6_2 as { packet: { pos: number } }).packet.pos > 1500) {
                            break;
                        }
                        var8_2.method_2972(
                            var9,
                            (
                                var6_2 as {
                                    packet: {
                                        method_151: (arg0: number) => void;
                                        pos: number;
                                        method_162: (arg0: number) => void;
                                        field_301: number[];
                                    };
                                }
                            ).packet
                        );
                        var8++;
                    }
                    (var6_2 as { packet: { method_162: (arg0: number) => void } }).packet.method_162(
                        (var6_2 as { packet: { pos: number } }).packet.pos - var7_2
                    );
                    if (var8 >= var7.length) {
                        (var6_2 as { packet: { field_301: number[] } }).packet.field_301[var7_2] = 1;
                    } else {
                        (var6_2 as { packet: { field_301: number[] } }).packet.field_301[var7_2] = 0;
                    }
                    var4_2.method_2436(var6_2);
                    var6 = Date.now() + 1e3;
                }
            }
        },

        // 854 obf: bootstrap.cau._vtb
        method_2971(): void {
            if (var7 !== undefined && var8 >= var7.length) {
                var7 = undefined;
                var8 = 0;
            }
        }
    };
    return var14;
};
