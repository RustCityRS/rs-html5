import type { class_75 } from '../../../unidentified/class_75';
import type { ConfigProvider } from '../../config/ConfigProvider';
import type { ConnectionManager } from '../../network/ConnectionManager';
import { BaseVarType } from '../../../game/runetek5/config/vartype/BaseVarType';
import { VarContainerSparse } from '../../../game/runetek5/config/vartype/VarContainerSparse';
import { VarDomainType } from '../../../game/runetek5/config/vartype/constants/VarDomainType';
import { VarLifetime } from '../../../game/runetek5/config/vartype/constants/VarLifetime';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
import { LocalStoragePath } from '../../../hal/paths/LocalStoragePath';

// 831 obf: bootstrap.hn
export interface ClientVarDomain {
    // 831 obf: bootstrap.hn._vqb
    method_3878: () => unknown;

    // 831 obf: bootstrap.hn._vqc
    method_3879: () => void;

    // 831 obf: bootstrap.hn._lpl
    getVarValue: (arg0: {
        // 831 obf: bootstrap._bgb
        getID: () => number;

        // 831 obf: bootstrap._jej
        method_3877: () => unknown;

        // 831 obf: bootstrap._jeh
        method_1851: () => { field_1998: unknown };
    }) => unknown;

    // 831 obf: bootstrap.hn._lpp
    setVarValue: (
        arg0: {
            // 831 obf: bootstrap._jej
            method_3877: () => unknown;

            // 831 obf: bootstrap._bgb
            getID: () => number;
            // 831 obf: bootstrap._jel
            field_2126: { field_1998: unknown };
        },
        arg1: string
    ) => void;

    // 831 obf: bootstrap.hn._lpt
    getVarBitValue: (arg0: {
        // 831 obf: bootstrap._hh
        method_1592: (arg0: unknown) => unknown;

        // 831 obf: bootstrap._hd
        method_1593: () => class_75;
    }) => unknown;

    // 831 obf: bootstrap.hn._lpv
    setVarBitValue: (
        arg0: {
            method_1593: () => { method_3877: () => unknown; getID: () => number; field_2126: { field_1998: unknown } };
            method_1594: (arg0: unknown, arg1: unknown) => string;
        },
        arg1: unknown
    ) => void;

    // 831 obf: bootstrap.hn._vqe
    method_3880: () => void;

    // 831 obf: bootstrap.hn._pz
    service: () => void;

    // 831 obf: bootstrap.hn._vqf
    method_3609: () => void;
}

// 831 obf: bootstrap.hn
export const ClientVarDomain = (arg0: {
    // 831 obf: bootstrap._hn
    field_2118: {
        field_1946: { method_3876: () => unknown };
        field_3318: {
            method_2754: () => { method_2370: () => number; method_2384: (arg0: unknown) => unknown; method_2385: (arg0: unknown) => void };
        };
    };
    // 831 obf: bootstrap._il
    field_1946: unknown;
}) => {
    let var1: typeof arg0.field_2118;

    let var2: VarContainerSparse;

    let var3: boolean[];
    let var4 = 0;
    let var5: boolean[] = [];
    let var6 = -1;
    let var7: { id: string; value: unknown }[] | undefined = undefined;
    let var8 = 0;
    const method_8003 = (): void => {
        var2 = VarContainerSparse();
        var3 = [];
        var4 = 0;
        var5 = [];
        var6 = -1;
        var7 = undefined;
    };

    if (arg0.field_2118 !== undefined && arg0.field_1946 !== undefined) {
        var1 = arg0.field_2118;
        const var10: unknown = arg0.field_1946;
        method_8003();
    } else {
        throw new Error('859 ');
    }
    const method_8004 = (arg0: {
        // 831 obf: bootstrap._bgb
        getID: () => number;

        // 831 obf: bootstrap._jej
        method_3877: () => unknown;

        // 831 obf: bootstrap._jeh
        method_1851: () => { field_1998: unknown };
    }) => {
        const var1 = arg0.getID();
        if (var3[var1] === undefined) {
            if (arg0.method_3877() === VarLifetime.PERMANENT) {
                let var2_2 = localStorage.getItem(method_8006(var1));
                if (var2_2 !== null) {
                    if (arg0.method_1851().field_1998 === BaseVarType.field_1992 || arg0.method_1851().field_1998 === BaseVarType.field_1993) {
                        (var2_2 as string | number | null) = parseInt(var2_2);
                    }
                    var2.setVarValue(arg0, var2_2);
                }
            }
            var3[var1] = true;
        }
        return (var2.getVarValue as ((arg0_2: typeof arg0) => ReturnType<typeof var2.getVarValue>) & typeof var2.getVarValue)(arg0);
    };

    const method_8005 = (
        arg0: {
            // 831 obf: bootstrap._jej
            method_3877: () => unknown;

            // 831 obf: bootstrap._bgb
            getID: () => number;
            // 831 obf: bootstrap._jel
            field_2126: { field_1998: unknown };
        },
        arg1: string
    ): void => {
        if (arg0.method_3877() === VarLifetime.PERMANENT) {
            localStorage.setItem(method_8006(arg0.getID()), arg1);
        } else if (arg0.method_3877() === VarLifetime.field_4129) {
            if (arg0.field_2126.field_1998 === BaseVarType.field_1994) {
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

    const method_8006 = (arg0: number): string => LocalStoragePath.method_61('vt') + VarDomainType.field_2127.serialID + '.' + arg0;

    const var14: ClientVarDomain = {
        // 831 obf: bootstrap.hn._vqb
        method_3878() {
            return var2;
        },
        method_3879: method_8003,
        getVarValue: method_8004,
        setVarValue: method_8005,

        // 831 obf: bootstrap.hn._lpt
        getVarBitValue(arg0) {
            return arg0.method_1592(
                method_8004(
                    arg0.method_1593() as {
                        // 831 obf: bootstrap._bgb
                        getID: () => number;

                        // 831 obf: bootstrap._jej
                        method_3877: () => unknown;

                        // 831 obf: bootstrap._jeh
                        method_1851: () => { field_1998: unknown };
                    }
                )
            );
        },

        // 831 obf: bootstrap.hn._lpv
        setVarBitValue(arg0, arg1: unknown): void {
            const var1 = arg0.method_1593();
            method_8005(
                var1,
                arg0.method_1594((method_8004 as ((arg0: typeof var1) => ReturnType<typeof method_8004>) & typeof method_8004)(var1), arg1)
            );
        },

        // 831 obf: bootstrap.hn._vqe
        method_3880(): void {
            var8 = 0;
        },

        // 831 obf: bootstrap.hn._pz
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
                const var2_2 = var1.field_1946.method_3876() as {
                    // 831 obf: bootstrap._uvr
                    method_3881: (
                        arg0: { id: unknown; value: unknown },
                        arg1: { method_212: (arg0: number) => void; pos: number; method_224: (arg0: number) => void; field_877: number[] }
                    ) => void;
                };
                for (const var3 in var5) {
                    if (var5.hasOwnProperty(var3)) {
                        var7[var1_2++] = {
                            id: var3,
                            value: (var2.method_1596 as ((arg0: string) => ReturnType<typeof var2.method_1596>) & typeof var2.method_1596)(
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
                const var4_2 = var1.field_3318.method_2754();
                if (var4_2 !== undefined) {
                    const var5_2 = var4_2.method_2370();
                    if (var5_2 > 1200) {
                        return;
                    }
                    const var6_2 = var4_2.method_2384(ClientProt.field_3301);
                    (var6_2 as { packet: { method_212: (arg0: number) => void } }).packet.method_212(0);
                    const var7_2 = ((var6_2 as { packet: { pos: unknown } }).packet as { pos: number }).pos;
                    ((var6_2 as { packet: { pos: number } }).packet as { pos: number }).pos += 1;
                    const var8_2 = var1.field_1946.method_3876() as {
                        // 831 obf: bootstrap._uvr
                        method_3881: (
                            arg0: { id: unknown; value: unknown },
                            arg1: {
                                method_212: (arg0: number) => void;
                                pos: number;
                                method_224: (arg0: number) => void;
                                field_877: number[];
                            }
                        ) => void;
                    };
                    while (var8 < var7.length) {
                        const var9 = var7[var8];
                        if (var5_2 + (var6_2 as { packet: { pos: number } }).packet.pos > 1500) {
                            break;
                        }
                        var8_2.method_3881(
                            var9,
                            (
                                var6_2 as {
                                    packet: {
                                        method_212: (arg0: number) => void;
                                        pos: number;
                                        method_224: (arg0: number) => void;
                                        field_877: number[];
                                    };
                                }
                            ).packet
                        );
                        var8++;
                    }
                    (var6_2 as { packet: { method_224: (arg0: number) => void } }).packet.method_224(
                        (var6_2 as { packet: { pos: number } }).packet.pos - var7_2
                    );
                    if (var8 >= var7.length) {
                        (var6_2 as { packet: { field_877: number[] } }).packet.field_877[var7_2] = 1;
                    } else {
                        (var6_2 as { packet: { field_877: number[] } }).packet.field_877[var7_2] = 0;
                    }
                    var4_2.method_2385(var6_2);
                    var6 = Date.now() + 1e3;
                }
            }
        },

        // 831 obf: bootstrap.hn._vqf
        method_3609(): void {
            if (var7 !== undefined && var8 >= var7.length) {
                var7 = undefined;
                var8 = 0;
            }
        }
    };
    return var14;
};
