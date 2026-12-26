import { Packet } from '../../../bytepacking/Packet';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 831 obf: bootstrap.brr.a
let method_4968: (
    arg0: number,
    arg1: {
        // 831 obf: bootstrap.length
        length: number;
    },
    arg2: {
        // 831 obf: bootstrap.length
        length: number;
    }
) => void;

// 831 obf: bootstrap.brr.b
let field_6452: {
    // 831 obf: bootstrap._cms
    field_3318: { method_2754: () => unknown };
};

// 831 obf: bootstrap.brr.c
// 831 obf: bootstrap.brr
export class BugReporting {
    private constructor() {}

    // 831 obf: bootstrap.brr._bg
    static method_21(arg0: {
        // 831 obf: bootstrap._cms
        field_3318: { method_2754: () => unknown };
    }): void {
        field_6452 = arg0;
    }
}

// 831 obf: bootstrap.re._scs._bcq
ClientScriptOpCode._bug_report.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_639[--arg0.field_640];
    arg0.field_642 -= 2;
    const var2 = arg0.field_641[arg0.field_642];
    const var3 = arg0.field_641[arg0.field_642 + 1];
    if (var2.length > 500) {
        return;
    }
    if (var3.length > 500) {
        return;
    }
    method_4968(var1, var2, var3);
};

// 831 obf: bootstrap.brr.a
method_4968 = (arg0: number, arg1, arg2): void => {
    if (field_6452.field_3318.method_2754() !== undefined) {
        const var1 = field_6452.field_3318.method_2754();
        const var2 = (var1 as { method_2384: (arg0: { field_105: number; field_106: number }) => unknown }).method_2384(
            ClientProt.field_3294
        );
        (var2 as { packet: { method_212: (arg0: number) => void } }).packet.method_212(
            1 + Packet.method_205(arg1, true) + Packet.method_205(arg2, true)
        );
        (var2 as { packet: { method_254: (arg0: number) => void } }).packet.method_254(arg0);
        (
            var2 as {
                packet: {
                    method_221: (
                        arg0: {
                            // 831 obf: bootstrap.length
                            length: number;
                        },
                        arg1: boolean
                    ) => void;
                };
            }
        ).packet.method_221(arg1, true);
        (
            var2 as {
                packet: {
                    method_221: (
                        arg0: {
                            // 831 obf: bootstrap.length
                            length: number;
                        },
                        arg1: boolean
                    ) => void;
                };
            }
        ).packet.method_221(arg2, true);
        (var1 as { method_2385: (arg0: unknown) => void }).method_2385(var2);
    }
};
