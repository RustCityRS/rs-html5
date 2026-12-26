import { Packet } from '../../../bytepacking/Packet';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 858 obf: bootstrap.ee.b
let method_3905: (
    arg0: number,
    arg1: {
        // 858 obf: bootstrap.length
        length: number;
    },
    arg2: {
        // 858 obf: bootstrap.length
        length: number;
    }
) => void;

// 858 obf: bootstrap.ee.a
let field_4568: {
    // 858 obf: bootstrap._cnd
    connectionManager: { getConnection: () => unknown };
};

// 858 obf: bootstrap.ee.c
// 858 obf: bootstrap.ee
export class BugReporting {
    private constructor() {}

    // 858 obf: bootstrap.ee._bf
    static method_7(arg0: {
        // 858 obf: bootstrap._cnd
        connectionManager: { getConnection: () => unknown };
    }): void {
        field_4568 = arg0;
    }
}

// 858 obf: bootstrap.bli._scd._bcc
ClientScriptOpCode._bug_report.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    arg0.objectStackPointer -= 2;
    const var2 = arg0.objectStack[arg0.objectStackPointer];
    const var3 = arg0.objectStack[arg0.objectStackPointer + 1];
    if (var2.length > 500) {
        return;
    }
    if (var3.length > 500) {
        return;
    }
    method_3905(var1, var2, var3);
};

// 858 obf: bootstrap.ee.b
method_3905 = (arg0: number, arg1, arg2): void => {
    if (field_4568.connectionManager.getConnection() !== undefined) {
        const var1 = field_4568.connectionManager.getConnection();
        const var2 = (var1 as { createGameMessage: (arg0: { protID: number; protSize: number }) => unknown }).createGameMessage(
            ClientProt.BUG_REPORT
        );
        (var2 as { packet: { p2: (arg0: number) => void } }).packet.p2(1 + Packet.sizejstr(arg1, true) + Packet.sizejstr(arg2, true));
        (
            var2 as {
                packet: {
                    pjstr: (
                        arg0: {
                            // 858 obf: bootstrap.length
                            length: number;
                        },
                        arg1: boolean
                    ) => void;
                };
            }
        ).packet.pjstr(arg2, true);
        (
            var2 as {
                packet: {
                    pjstr: (
                        arg0: {
                            // 858 obf: bootstrap.length
                            length: number;
                        },
                        arg1: boolean
                    ) => void;
                };
            }
        ).packet.pjstr(arg1, true);
        (var2 as { packet: { p1_alt3: (arg0: number) => void } }).packet.p1_alt3(arg0);
        (var1 as { sendClientMessage: (arg0: unknown) => void }).sendClientMessage(var2);
    }
};
