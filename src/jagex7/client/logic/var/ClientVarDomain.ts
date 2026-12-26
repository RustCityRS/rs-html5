import type { VarType } from '../../../game/runetek5/config/vartype/VarType';
import type { ConfigProvider } from '../../config/ConfigProvider';
import type { ConnectionManager } from '../../network/ConnectionManager';
import { BaseVarType } from '../../../game/runetek5/config/vartype/BaseVarType';
import { VarContainerSparse } from '../../../game/runetek5/config/vartype/VarContainerSparse';
import { VarDomainType } from '../../../game/runetek5/config/vartype/constants/VarDomainType';
import { VarLifetime } from '../../../game/runetek5/config/vartype/constants/VarLifetime';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
import { LocalStoragePath } from '../../../hal/paths/LocalStoragePath';

// 858 obf: bootstrap.bgk
export interface ClientVarDomain {
    // 858 obf: bootstrap.bgk._vrm
    method_2810: () => unknown;

    // 858 obf: bootstrap.bgk._vrn
    method_2811: () => void;

    // 858 obf: bootstrap.bgk._loi
    getVarValue: (arg0: {
        // 858 obf: bootstrap._bfv
        getID: () => number;

        // 858 obf: bootstrap._jcb
        getLifetime: () => unknown;

        // 858 obf: bootstrap._jbz
        getScriptVarType: () => { baseVarType: unknown };
    }) => unknown;

    // 858 obf: bootstrap.bgk._lol
    setVarValue: (
        arg0: {
            // 858 obf: bootstrap._jcb
            getLifetime: () => unknown;

            // 858 obf: bootstrap._bfv
            getID: () => number;
            // 858 obf: bootstrap._jcc
            scriptVarType: { baseVarType: unknown };
        },
        arg1: string
    ) => void;

    // 858 obf: bootstrap.bgk._lop
    getVarBitValue: (arg0: {
        // 858 obf: bootstrap._hc
        getVarbitValue: (arg0: unknown) => unknown;

        // 858 obf: bootstrap._gx
        getBaseVar: () => VarType;
    }) => unknown;

    // 858 obf: bootstrap.bgk._loq
    setVarBitValue: (
        arg0: {
            getBaseVar: () => { getLifetime: () => unknown; getID: () => number; scriptVarType: { baseVarType: unknown } };
            setVarbitValue: (arg0: unknown, arg1: unknown) => string;
        },
        arg1: unknown
    ) => void;

    // 858 obf: bootstrap.bgk._vro
    method_2812: () => void;

    // 858 obf: bootstrap.bgk._pk
    service: () => void;

    // 858 obf: bootstrap.bgk._vrp
    method_2785: () => void;
}

// 858 obf: bootstrap.bgk
export const ClientVarDomain = (arg0: {
    // 858 obf: bootstrap._hf
    field_1686: {
        configProvider: { getVarClientTypeList: () => unknown };
        connectionManager: {
            getConnection: () => {
                method_2779: () => number;
                createGameMessage: (arg0: unknown) => unknown;
                sendClientMessage: (arg0: unknown) => void;
            };
        };
    };
    // 858 obf: bootstrap._ib
    configProvider: unknown;
}) => {
    let var1: typeof arg0.field_1686;

    let var2: VarContainerSparse;

    let var3: boolean[];
    let var4 = 0;
    let var5: boolean[] = [];
    let var6 = -1;
    let var7: { id: string; value: unknown }[] | undefined = undefined;
    let var8 = 0;
    const method_6714 = (): void => {
        var2 = VarContainerSparse();
        var3 = [];
        var4 = 0;
        var5 = [];
        var6 = -1;
        var7 = undefined;
    };

    if (arg0.field_1686 !== undefined && arg0.configProvider !== undefined) {
        var1 = arg0.field_1686;
        const var10: unknown = arg0.configProvider;
        method_6714();
    } else {
        throw new Error('1742 ');
    }
    const method_6715 = (arg0: {
        // 858 obf: bootstrap._bfv
        getID: () => number;

        // 858 obf: bootstrap._jcb
        getLifetime: () => unknown;

        // 858 obf: bootstrap._jbz
        getScriptVarType: () => { baseVarType: unknown };
    }) => {
        const var1 = arg0.getID();
        if (var3[var1] === undefined) {
            if (arg0.getLifetime() === VarLifetime.PERMANENT) {
                let var2_2 = localStorage.getItem(method_6717(var1));
                if (var2_2 !== null) {
                    if (arg0.getScriptVarType().baseVarType === BaseVarType.INTEGER || arg0.getScriptVarType().baseVarType === BaseVarType.LONG) {
                        (var2_2 as string | number | null) = parseInt(var2_2);
                    }
                    var2.setVarValue(arg0, var2_2);
                }
            }
            var3[var1] = true;
        }
        return (var2.getVarValue as ((arg0_2: typeof arg0) => ReturnType<typeof var2.getVarValue>) & typeof var2.getVarValue)(arg0);
    };

    const method_6716 = (
        arg0: {
            // 858 obf: bootstrap._jcb
            getLifetime: () => unknown;

            // 858 obf: bootstrap._bfv
            getID: () => number;
            // 858 obf: bootstrap._jcc
            scriptVarType: { baseVarType: unknown };
        },
        arg1: string
    ): void => {
        if (arg0.getLifetime() === VarLifetime.PERMANENT) {
            localStorage.setItem(method_6717(arg0.getID()), arg1);
        } else if (arg0.getLifetime() === VarLifetime.SERVERPERMANENT) {
            if (arg0.scriptVarType.baseVarType === BaseVarType.STRING) {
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

    const method_6717 = (arg0: number): string => LocalStoragePath.resolve('vt') + VarDomainType.CLIENT.serialID + '.' + arg0;

    const var14: ClientVarDomain = {
        // 858 obf: bootstrap.bgk._vrm
        method_2810() {
            return var2;
        },
        method_2811: method_6714,
        getVarValue: method_6715,
        setVarValue: method_6716,

        // 858 obf: bootstrap.bgk._lop
        getVarBitValue(arg0) {
            return arg0.getVarbitValue(
                method_6715(
                    arg0.getBaseVar() as {
                        // 858 obf: bootstrap._bfv
                        getID: () => number;

                        // 858 obf: bootstrap._jcb
                        getLifetime: () => unknown;

                        // 858 obf: bootstrap._jbz
                        getScriptVarType: () => { baseVarType: unknown };
                    }
                )
            );
        },

        // 858 obf: bootstrap.bgk._loq
        setVarBitValue(arg0, arg1: unknown): void {
            const var1 = arg0.getBaseVar();
            method_6716(
                var1,
                arg0.setVarbitValue(
                    (method_6715 as ((arg0: typeof var1) => ReturnType<typeof method_6715>) & typeof method_6715)(var1),
                    arg1
                )
            );
        },

        // 858 obf: bootstrap.bgk._vro
        method_2812(): void {
            var8 = 0;
        },

        // 858 obf: bootstrap.bgk._pk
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
                const var2_2 = var1.configProvider.getVarClientTypeList() as {
                    // 858 obf: bootstrap._uwr
                    method_2813: (
                        arg0: { id: unknown; value: unknown },
                        arg1: { p2: (arg0: number) => void; pos: number; psize2: (arg0: number) => void; arr: number[] }
                    ) => void;
                };
                for (const var3 in var5) {
                    if (var5.hasOwnProperty(var3)) {
                        var7[var1_2++] = {
                            id: var3,
                            value: (var2.method_640 as ((arg0: string) => ReturnType<typeof var2.method_640>) & typeof var2.method_640)(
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
                const var4_2 = var1.connectionManager.getConnection();
                if (var4_2 !== undefined) {
                    const var5_2 = var4_2.method_2779();
                    if (var5_2 > 1200) {
                        return;
                    }
                    const var6_2 = var4_2.createGameMessage(ClientProt.STORE_SERVERPERM_VARCS);
                    (var6_2 as { packet: { p2: (arg0: number) => void } }).packet.p2(0);
                    const var7_2 = ((var6_2 as { packet: { pos: unknown } }).packet as { pos: number }).pos;
                    ((var6_2 as { packet: { pos: number } }).packet as { pos: number }).pos += 1;
                    const var8_2 = var1.configProvider.getVarClientTypeList() as {
                        // 858 obf: bootstrap._uwr
                        method_2813: (
                            arg0: { id: unknown; value: unknown },
                            arg1: { p2: (arg0: number) => void; pos: number; psize2: (arg0: number) => void; arr: number[] }
                        ) => void;
                    };
                    while (var8 < var7.length) {
                        const var9 = var7[var8];
                        if (var5_2 + (var6_2 as { packet: { pos: number } }).packet.pos > 1500) {
                            break;
                        }
                        var8_2.method_2813(
                            var9,
                            (
                                var6_2 as {
                                    packet: { p2: (arg0: number) => void; pos: number; psize2: (arg0: number) => void; arr: number[] };
                                }
                            ).packet
                        );
                        var8++;
                    }
                    (var6_2 as { packet: { psize2: (arg0: number) => void } }).packet.psize2(
                        (var6_2 as { packet: { pos: number } }).packet.pos - var7_2
                    );
                    if (var8 >= var7.length) {
                        (var6_2 as { packet: { arr: number[] } }).packet.arr[var7_2] = 1;
                    } else {
                        (var6_2 as { packet: { arr: number[] } }).packet.arr[var7_2] = 0;
                    }
                    var4_2.sendClientMessage(var6_2);
                    var6 = Date.now() + 1e3;
                }
            }
        },

        // 858 obf: bootstrap.bgk._vrp
        method_2785(): void {
            if (var7 !== undefined && var8 >= var7.length) {
                var7 = undefined;
                var8 = 0;
            }
        }
    };
    return var14;
};
