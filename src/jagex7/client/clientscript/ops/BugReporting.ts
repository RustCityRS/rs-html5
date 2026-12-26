import { Packet } from '../../../bytepacking/Packet';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 855 obf: bootstrap.bgo.a
let method_5206: (
    arg0: number,
    arg1: {
        // 855 obf: bootstrap.length
        length: number;
    },
    arg2: {
        // 855 obf: bootstrap.length
        length: number;
    }
) => void;

// 855 obf: bootstrap.bgo.b
let field_6548: {
    // 855 obf: bootstrap._clt
    field_1579: { method_1256: () => unknown };
};

// 855 obf: bootstrap.bgo.c
// 855 obf: bootstrap.bgo
export class BugReporting {
    private constructor() {}

    // 855 obf: bootstrap.bgo._bg
    static method_1(arg0: {
        // 855 obf: bootstrap._clt
        field_1579: { method_1256: () => unknown };
    }): void {
        field_6548 = arg0;
    }
}

// 855 obf: bootstrap.cbk._sdc._bbz
ClientScriptOpCode._bug_report.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    arg0.field_2761 -= 2;
    const var2 = arg0.field_2760[arg0.field_2761];
    const var3 = arg0.field_2760[arg0.field_2761 + 1];
    if (var2.length > 500) {
        return;
    }
    if (var3.length > 500) {
        return;
    }
    method_5206(var1, var2, var3);
};

// 855 obf: bootstrap.bgo.a
method_5206 = (arg0: number, arg1, arg2): void => {
    if (field_6548.field_1579.method_1256() !== undefined) {
        const var1 = field_6548.field_1579.method_1256();
        const var2 = (var1 as { method_1157: (arg0: { field_1435: number; field_1436: number }) => unknown }).method_1157(
            ClientProt.field_1532
        );
        (var2 as { packet: { method_178: (arg0: number) => void } }).packet.method_178(
            1 + Packet.method_630(arg1, true) + Packet.method_630(arg2, true)
        );
        (
            var2 as {
                packet: {
                    method_643: (
                        arg0: {
                            // 855 obf: bootstrap.length
                            length: number;
                        },
                        arg1: boolean
                    ) => void;
                };
            }
        ).packet.method_643(arg1, true);
        (var2 as { packet: { method_179: (arg0: number) => void } }).packet.method_179(arg0);
        (
            var2 as {
                packet: {
                    method_643: (
                        arg0: {
                            // 855 obf: bootstrap.length
                            length: number;
                        },
                        arg1: boolean
                    ) => void;
                };
            }
        ).packet.method_643(arg2, true);
        (var1 as { method_1156: (arg0: unknown) => void }).method_1156(var2);
    }
};
