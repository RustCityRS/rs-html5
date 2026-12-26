import { Packet } from '../../../bytepacking/Packet';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 822 obf: bootstrap.buf.a
let method_5026: (
    arg0: number,
    arg1: {
        // 822 obf: bootstrap.length
        length: number;
    },
    arg2: {
        // 822 obf: bootstrap.length
        length: number;
    }
) => void;

// 822 obf: bootstrap.buf.b
let field_6513: {
    // 822 obf: bootstrap._clv
    field_2356: { method_2343: () => unknown };
};

// 822 obf: bootstrap.buf.c
// 822 obf: bootstrap.buf
export class BugReporting {
    private constructor() {}

    // 822 obf: bootstrap.buf._bg
    static method_1(arg0: {
        // 822 obf: bootstrap._clv
        field_2356: { method_2343: () => unknown };
    }): void {
        field_6513 = arg0;
    }
}

// 822 obf: bootstrap.wt._rtn._bcg
ClientScriptOpCode._bug_report.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    arg0.field_2682 -= 2;
    const var2 = arg0.field_2681[arg0.field_2682];
    const var3 = arg0.field_2681[arg0.field_2682 + 1];
    if (var2.length > 500) {
        return;
    }
    if (var3.length > 500) {
        return;
    }
    method_5026(var1, var2, var3);
};

// 822 obf: bootstrap.buf.a
method_5026 = (arg0: number, arg1, arg2): void => {
    if (field_6513.field_2356.method_2343() !== undefined) {
        const var1 = field_6513.field_2356.method_2343();
        const var2 = (var1 as { method_2087: (arg0: { field_1902: number; field_1903: number }) => unknown }).method_2087(
            ClientProt.field_2000
        );
        (var2 as { packet: { method_118: (arg0: number) => void } }).packet.method_118(
            1 + Packet.method_813(arg1, true) + Packet.method_813(arg2, true)
        );
        (
            var2 as {
                packet: {
                    method_825: (
                        arg0: {
                            // 822 obf: bootstrap.length
                            length: number;
                        },
                        arg1: boolean
                    ) => void;
                };
            }
        ).packet.method_825(arg2, true);
        (
            var2 as {
                packet: {
                    method_825: (
                        arg0: {
                            // 822 obf: bootstrap.length
                            length: number;
                        },
                        arg1: boolean
                    ) => void;
                };
            }
        ).packet.method_825(arg1, true);
        (var2 as { packet: { method_855: (arg0: number) => void } }).packet.method_855(arg0);
        (var1 as { method_2088: (arg0: unknown) => void }).method_2088(var2);
    }
};
