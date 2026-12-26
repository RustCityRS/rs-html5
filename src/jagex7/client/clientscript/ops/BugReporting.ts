import { Packet } from '../../../bytepacking/Packet';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 780 obf: bootstrap.bam.a
let method_4969: (
    arg0: number,
    arg1: {
        // 780 obf: bootstrap.length
        length: number;
    },
    arg2: {
        // 780 obf: bootstrap.length
        length: number;
    }
) => void;

// 780 obf: bootstrap.bam.b
let field_6398: {
    // 780 obf: bootstrap._clm
    field_2013: { method_1555: () => unknown };
};

// 780 obf: bootstrap.bam.c
// 780 obf: bootstrap.bam
export class BugReporting {
    private constructor() {}

    // 780 obf: bootstrap.bam._bi
    static method_7(arg0: {
        // 780 obf: bootstrap._clm
        field_2013: { method_1555: () => unknown };
    }): void {
        field_6398 = arg0;
    }
}

// 780 obf: bootstrap.bfm._rae._bce
ClientScriptOpCode._bug_report.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    arg0.field_2001 -= 2;
    const var2 = arg0.field_2000[arg0.field_2001];
    const var3 = arg0.field_2000[arg0.field_2001 + 1];
    if (var2.length > 500) {
        return;
    }
    if (var3.length > 500) {
        return;
    }
    method_4969(var1, var2, var3);
};

// 780 obf: bootstrap.bam.a
method_4969 = (arg0: number, arg1, arg2): void => {
    if (field_6398.field_2013.method_1555() !== undefined) {
        const var1 = field_6398.field_2013.method_1555();
        const var2 = (var1 as { method_1557: (arg0: { field_1535: number; field_1477: number }) => unknown }).method_1557(
            ClientProt.field_1824
        );
        (var2 as { packet: { method_288: (arg0: number) => void } }).packet.method_288(
            1 + Packet.method_280(arg1, true) + Packet.method_280(arg2, true)
        );
        (
            var2 as {
                packet: {
                    method_297: (
                        arg0: {
                            // 780 obf: bootstrap.length
                            length: number;
                        },
                        arg1: boolean
                    ) => void;
                };
            }
        ).packet.method_297(arg2, true);
        (var2 as { packet: { method_286: (arg0: number) => void } }).packet.method_286(arg0);
        (
            var2 as {
                packet: {
                    method_297: (
                        arg0: {
                            // 780 obf: bootstrap.length
                            length: number;
                        },
                        arg1: boolean
                    ) => void;
                };
            }
        ).packet.method_297(arg1, true);
        (var1 as { method_1558: (arg0: unknown) => void }).method_1558(var2);
    }
};
