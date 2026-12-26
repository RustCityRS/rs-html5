import { Packet } from '../../../bytepacking/Packet';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 854 obf: bootstrap.byp.b
let method_5169: (
    arg0: number,
    arg1: {
        // 854 obf: bootstrap.length
        length: number;
    },
    arg2: {
        // 854 obf: bootstrap.length
        length: number;
    }
) => void;

// 854 obf: bootstrap.byp.a
let field_6488: {
    // 854 obf: bootstrap._cmn
    field_3052: { getConnection: () => unknown };
};

// 854 obf: bootstrap.byp.c
// 854 obf: bootstrap.byp
export class BugReporting {
    private constructor() {}

    // 854 obf: bootstrap.byp._bg
    static method_1(arg0: {
        // 854 obf: bootstrap._cmn
        field_3052: { getConnection: () => unknown };
    }): void {
        field_6488 = arg0;
    }
}

// 854 obf: bootstrap.zv._sdt._bcb
ClientScriptOpCode._bug_report.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    arg0.field_2646 -= 2;
    const var2 = arg0.field_2645[arg0.field_2646];
    const var3 = arg0.field_2645[arg0.field_2646 + 1];
    if (var2.length > 500) {
        return;
    }
    if (var3.length > 500) {
        return;
    }
    method_5169(var1, var2, var3);
};

// 854 obf: bootstrap.byp.b
method_5169 = (arg0: number, arg1, arg2): void => {
    if (field_6488.field_3052.getConnection() !== undefined) {
        const var1 = field_6488.field_3052.getConnection();
        const var2 = (var1 as { method_2435: (arg0: { field_2390: number; field_2391: number }) => unknown }).method_2435(
            ClientProt.field_3028
        );
        (var2 as { packet: { method_151: (arg0: number) => void } }).packet.method_151(
            1 + Packet.method_144(arg1, true) + Packet.method_144(arg2, true)
        );
        (var2 as { packet: { method_188: (arg0: number) => void } }).packet.method_188(arg0);
        (
            var2 as {
                packet: {
                    method_159: (
                        arg0: {
                            // 854 obf: bootstrap.length
                            length: number;
                        },
                        arg1: boolean
                    ) => void;
                };
            }
        ).packet.method_159(arg2, true);
        (
            var2 as {
                packet: {
                    method_159: (
                        arg0: {
                            // 854 obf: bootstrap.length
                            length: number;
                        },
                        arg1: boolean
                    ) => void;
                };
            }
        ).packet.method_159(arg1, true);
        (var1 as { method_2436: (arg0: unknown) => void }).method_2436(var2);
    }
};
