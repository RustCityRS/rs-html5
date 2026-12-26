import { Packet } from '../../../bytepacking/Packet';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 789 obf: bootstrap.bqj.a
let method_5147: (
    arg0: number,
    arg1: {
        // 789 obf: bootstrap.length
        length: number;
    },
    arg2: {
        // 789 obf: bootstrap.length
        length: number;
    }
) => void;

// 789 obf: bootstrap.bqj.b
let field_6507: {
    // 789 obf: bootstrap._clq
    field_2370: { method_2081: () => unknown };
};

// 789 obf: bootstrap.bqj.c
// 789 obf: bootstrap.bqj
export class BugReporting {
    private constructor() {}

    // 789 obf: bootstrap.bqj._bi
    static method_27(arg0: {
        // 789 obf: bootstrap._clq
        field_2370: { method_2081: () => unknown };
    }): void {
        field_6507 = arg0;
    }
}

// 789 obf: bootstrap.ww._rjf._bbn
ClientScriptOpCode._bug_report.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    arg0.field_2156 -= 2;
    const var2 = arg0.field_2155[arg0.field_2156];
    const var3 = arg0.field_2155[arg0.field_2156 + 1];
    if (var2.length > 500) {
        return;
    }
    if (var3.length > 500) {
        return;
    }
    method_5147(var1, var2, var3);
};

// 789 obf: bootstrap.bqj.a
method_5147 = (arg0: number, arg1, arg2): void => {
    if (field_6507.field_2370.method_2081() !== undefined) {
        const var1 = field_6507.field_2370.method_2081();
        const var2 = (var1 as { method_2082: (arg0: { field_2251: number; field_2252: number }) => unknown }).method_2082(
            ClientProt.field_2349
        );
        (var2 as { packet: { method_186: (arg0: number) => void } }).packet.method_186(
            1 + Packet.method_273(arg1, true) + Packet.method_273(arg2, true)
        );
        (
            var2 as {
                packet: {
                    method_287: (
                        arg0: {
                            // 789 obf: bootstrap.length
                            length: number;
                        },
                        arg1: boolean
                    ) => void;
                };
            }
        ).packet.method_287(arg1, true);
        (
            var2 as {
                packet: {
                    method_287: (
                        arg0: {
                            // 789 obf: bootstrap.length
                            length: number;
                        },
                        arg1: boolean
                    ) => void;
                };
            }
        ).packet.method_287(arg2, true);
        (var2 as { packet: { method_319: (arg0: number) => void } }).packet.method_319(arg0);
        (var1 as { method_2083: (arg0: unknown) => void }).method_2083(var2);
    }
};
