import type { ServerConnection } from '../../../game/runetek5/network/ServerConnection';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';

// 831 obf: bootstrap.ge.a
let field_6433: {
    // 831 obf: bootstrap._cms
    field_3318: {
        method_2754: () => ServerConnection;
    };
};

// 831 obf: bootstrap.ge.b
// 831 obf: bootstrap.ge
export class Cutscene {
    private constructor() {}

    // 831 obf: bootstrap.ge._bg
    static method_21(arg0: {
        // 831 obf: bootstrap._cms
        field_3318: {
            method_2754: () => ServerConnection;
        };
    }): void {
        field_6433 = arg0;
    }
}

// 831 obf: bootstrap.cbl._frg._bel
ServerProt.field_242.handler = (arg0, arg1): void => {
    const var1 = field_6433.field_3318.method_2754();
    const var2 = var1.method_2384(ClientProt.field_3288);
    var2.packet.method_210(1);
    var1.method_2385(var2);
};
