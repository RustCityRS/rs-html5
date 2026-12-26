import type { class_87 } from '../../../unidentified/class_87';
import type { ConfigProvider } from '../../config/ConfigProvider';
import type { ConnectionManager } from '../../network/ConnectionManager';
import { BaseVarType } from '../../../game/runetek5/config/vartype/BaseVarType';
import { VarContainerSparse } from '../../../game/runetek5/config/vartype/VarContainerSparse';
import { VarDomainType } from '../../../game/runetek5/config/vartype/constants/VarDomainType';
import { VarLifetime } from '../../../game/runetek5/config/vartype/constants/VarLifetime';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
import { LocalStoragePath } from '../../../hal/paths/LocalStoragePath';

// 855 obf: bootstrap.vq
export interface ClientVarDomain {
    // 855 obf: bootstrap.vq._vsi
    method_3537: () => unknown;

    // 855 obf: bootstrap.vq._vsk
    method_3538: () => void;

    // 855 obf: bootstrap.vq._lop
    getVarValue: (arg0: {
        // 855 obf: bootstrap._bfd
        getID: () => number;

        // 855 obf: bootstrap._jce
        method_2775: () => unknown;

        // 855 obf: bootstrap._jcd
        method_2774: () => { field_2169: unknown };
    }) => unknown;

    // 855 obf: bootstrap.vq._lot
    setVarValue: (
        arg0: {
            // 855 obf: bootstrap._jce
            method_2775: () => unknown;

            // 855 obf: bootstrap._bfd
            getID: () => number;
            // 855 obf: bootstrap._jcf
            field_2255: { field_2169: unknown };
        },
        arg1: string
    ) => void;

    // 855 obf: bootstrap.vq._lox
    getVarBitValue: (arg0: {
        // 855 obf: bootstrap._hh
        method_2914: (arg0: unknown) => unknown;

        // 855 obf: bootstrap._hd
        method_2915: () => class_87;
    }) => unknown;

    // 855 obf: bootstrap.vq._loy
    setVarBitValue: (
        arg0: {
            method_2915: () => { method_2775: () => unknown; getID: () => number; field_2255: { field_2169: unknown } };
            method_2916: (arg0: unknown, arg1: unknown) => string;
        },
        arg1: unknown
    ) => void;

    // 855 obf: bootstrap.vq._vsl
    method_3539: () => void;

    // 855 obf: bootstrap.vq._pn
    service: () => void;

    // 855 obf: bootstrap.vq._vsm
    method_3540: () => void;
}

// 855 obf: bootstrap.vq
export const ClientVarDomain = (arg0: {
    // 855 obf: bootstrap._hn
    field_3189: {
        field_1634: { method_3535: () => unknown };
        field_1579: {
            method_1256: () => { method_3536: () => number; method_1157: (arg0: unknown) => unknown; method_1156: (arg0: unknown) => void };
        };
    };
    // 855 obf: bootstrap._il
    field_1634: unknown;
}) => {
    let var1: typeof arg0.field_3189;

    let var2: VarContainerSparse;

    let var3: boolean[];
    let var4 = 0;
    let var5: boolean[] = [];
    let var6 = -1;
    let var7: { id: string; value: unknown }[] | undefined = undefined;
    let var8 = 0;
    const method_7936 = (): void => {
        var2 = VarContainerSparse();
        var3 = [];
        var4 = 0;
        var5 = [];
        var6 = -1;
        var7 = undefined;
    };

    if (arg0.field_3189 !== undefined && arg0.field_1634 !== undefined) {
        var1 = arg0.field_3189;
        const var10: unknown = arg0.field_1634;
        method_7936();
    } else {
        throw new Error('1667 ');
    }
    const method_7937 = (arg0: {
        // 855 obf: bootstrap._bfd
        getID: () => number;

        // 855 obf: bootstrap._jce
        method_2775: () => unknown;

        // 855 obf: bootstrap._jcd
        method_2774: () => { field_2169: unknown };
    }) => {
        const var1 = arg0.getID();
        if (var3[var1] === undefined) {
            if (arg0.method_2775() === VarLifetime.PERMANENT) {
                let var2_2 = localStorage.getItem(method_7939(var1));
                if (var2_2 !== null) {
                    if (arg0.method_2774().field_2169 === BaseVarType.field_2143 || arg0.method_2774().field_2169 === BaseVarType.field_2144) {
                        (var2_2 as string | number | null) = parseInt(var2_2);
                    }
                    var2.setVarValue(arg0, var2_2);
                }
            }
            var3[var1] = true;
        }
        return (var2.getVarValue as ((arg0_2: typeof arg0) => ReturnType<typeof var2.getVarValue>) & typeof var2.getVarValue)(arg0);
    };

    const method_7938 = (
        arg0: {
            // 855 obf: bootstrap._jce
            method_2775: () => unknown;

            // 855 obf: bootstrap._bfd
            getID: () => number;
            // 855 obf: bootstrap._jcf
            field_2255: { field_2169: unknown };
        },
        arg1: string
    ): void => {
        if (arg0.method_2775() === VarLifetime.PERMANENT) {
            localStorage.setItem(method_7939(arg0.getID()), arg1);
        } else if (arg0.method_2775() === VarLifetime.field_2783) {
            if (arg0.field_2255.field_2169 === BaseVarType.field_2145) {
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

    const method_7939 = (arg0: number): string => LocalStoragePath.method_250('vt') + VarDomainType.field_2256.serialID + '.' + arg0;

    const var14: ClientVarDomain = {
        // 855 obf: bootstrap.vq._vsi
        method_3537() {
            return var2;
        },
        method_3538: method_7936,
        getVarValue: method_7937,
        setVarValue: method_7938,

        // 855 obf: bootstrap.vq._lox
        getVarBitValue(arg0) {
            return arg0.method_2914(
                method_7937(
                    arg0.method_2915() as {
                        // 855 obf: bootstrap._bfd
                        getID: () => number;

                        // 855 obf: bootstrap._jce
                        method_2775: () => unknown;

                        // 855 obf: bootstrap._jcd
                        method_2774: () => { field_2169: unknown };
                    }
                )
            );
        },

        // 855 obf: bootstrap.vq._loy
        setVarBitValue(arg0, arg1: unknown): void {
            const var1 = arg0.method_2915();
            method_7938(
                var1,
                arg0.method_2916((method_7937 as ((arg0: typeof var1) => ReturnType<typeof method_7937>) & typeof method_7937)(var1), arg1)
            );
        },

        // 855 obf: bootstrap.vq._vsl
        method_3539(): void {
            var8 = 0;
        },

        // 855 obf: bootstrap.vq._pn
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
                const var2_2 = var1.field_1634.method_3535() as {
                    // 855 obf: bootstrap._uyd
                    method_3541: (
                        arg0: { id: unknown; value: unknown },
                        arg1: { method_178: (arg0: number) => void; pos: number; method_646: (arg0: number) => void; field_840: number[] }
                    ) => void;
                };
                for (const var3 in var5) {
                    if (var5.hasOwnProperty(var3)) {
                        var7[var1_2++] = {
                            id: var3,
                            value: (var2.method_2918 as ((arg0: string) => ReturnType<typeof var2.method_2918>) & typeof var2.method_2918)(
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
                const var4_2 = var1.field_1579.method_1256();
                if (var4_2 !== undefined) {
                    const var5_2 = var4_2.method_3536();
                    if (var5_2 > 1200) {
                        return;
                    }
                    const var6_2 = var4_2.method_1157(ClientProt.field_1539);
                    (var6_2 as { packet: { method_178: (arg0: number) => void } }).packet.method_178(0);
                    const var7_2 = ((var6_2 as { packet: { pos: unknown } }).packet as { pos: number }).pos;
                    ((var6_2 as { packet: { pos: number } }).packet as { pos: number }).pos += 1;
                    const var8_2 = var1.field_1634.method_3535() as {
                        // 855 obf: bootstrap._uyd
                        method_3541: (
                            arg0: { id: unknown; value: unknown },
                            arg1: {
                                method_178: (arg0: number) => void;
                                pos: number;
                                method_646: (arg0: number) => void;
                                field_840: number[];
                            }
                        ) => void;
                    };
                    while (var8 < var7.length) {
                        const var9 = var7[var8];
                        if (var5_2 + (var6_2 as { packet: { pos: number } }).packet.pos > 1500) {
                            break;
                        }
                        var8_2.method_3541(
                            var9,
                            (
                                var6_2 as {
                                    packet: {
                                        method_178: (arg0: number) => void;
                                        pos: number;
                                        method_646: (arg0: number) => void;
                                        field_840: number[];
                                    };
                                }
                            ).packet
                        );
                        var8++;
                    }
                    (var6_2 as { packet: { method_646: (arg0: number) => void } }).packet.method_646(
                        (var6_2 as { packet: { pos: number } }).packet.pos - var7_2
                    );
                    if (var8 >= var7.length) {
                        (var6_2 as { packet: { field_840: number[] } }).packet.field_840[var7_2] = 1;
                    } else {
                        (var6_2 as { packet: { field_840: number[] } }).packet.field_840[var7_2] = 0;
                    }
                    var4_2.method_1156(var6_2);
                    var6 = Date.now() + 1e3;
                }
            }
        },

        // 855 obf: bootstrap.vq._vsm
        method_3540(): void {
            if (var7 !== undefined && var8 >= var7.length) {
                var7 = undefined;
                var8 = 0;
            }
        }
    };
    return var14;
};
