import { Packet } from '../../../bytepacking/Packet';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 783 obf: bootstrap.bll.a
let method_5079: (
    arg0: number,
    arg1: {
        // 783 obf: bootstrap.length
        length: number;
    },
    arg2: {
        // 783 obf: bootstrap.length
        length: number;
    }
) => void;

// 783 obf: bootstrap.bll.b
let field_6470: {
    // 783 obf: bootstrap._clb
    field_2649: { method_2620: () => unknown };
};

// 783 obf: bootstrap.bll.c
// 783 obf: bootstrap.bll
export class BugReporting {
    private constructor() {}

    // 783 obf: bootstrap.bll._bg
    static method_1(arg0: {
        // 783 obf: bootstrap._clb
        field_2649: { method_2620: () => unknown };
    }): void {
        field_6470 = arg0;
    }
}

// 783 obf: bootstrap.bfl._rbh._bbq
ClientScriptOpCode._bug_report.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_822[--arg0.field_823];
    arg0.field_825 -= 2;
    const var2 = arg0.field_824[arg0.field_825];
    const var3 = arg0.field_824[arg0.field_825 + 1];
    if (var2.length > 500) {
        return;
    }
    if (var3.length > 500) {
        return;
    }
    method_5079(var1, var2, var3);
};

// 783 obf: bootstrap.bll.a
method_5079 = (arg0: number, arg1, arg2): void => {
    if (field_6470.field_2649.method_2620() !== undefined) {
        const var1 = field_6470.field_2649.method_2620();
        const var2 = (var1 as { method_2172: (arg0: { field_2066: number; field_2067: number }) => unknown }).method_2172(
            ClientProt.field_2465
        );
        (var2 as { packet: { method_456: (arg0: number) => void } }).packet.method_456(
            1 + Packet.method_449(arg1, true) + Packet.method_449(arg2, true)
        );
        (
            var2 as {
                packet: {
                    method_465: (
                        arg0: {
                            // 783 obf: bootstrap.length
                            length: number;
                        },
                        arg1: boolean
                    ) => void;
                };
            }
        ).packet.method_465(arg2, true);
        (
            var2 as {
                packet: {
                    method_465: (
                        arg0: {
                            // 783 obf: bootstrap.length
                            length: number;
                        },
                        arg1: boolean
                    ) => void;
                };
            }
        ).packet.method_465(arg1, true);
        (var2 as { packet: { method_454: (arg0: number) => void } }).packet.method_454(arg0);
        (var1 as { method_2173: (arg0: unknown) => void }).method_2173(var2);
    }
};
