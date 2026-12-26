import type { ServerConnection } from '../../../game/runetek5/network/ServerConnection';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';

// 855 obf: bootstrap.hp.a
let field_6282: {
    // 855 obf: bootstrap._clt
    field_1579: {
        method_1256: () => ServerConnection;
    };
};

// 855 obf: bootstrap.hp.b
// 855 obf: bootstrap.hp
export class Cutscene {
    private constructor() {}

    // 855 obf: bootstrap.hp._bg
    static method_1(arg0: {
        // 855 obf: bootstrap._clt
        field_1579: {
            method_1256: () => ServerConnection;
        };
    }): void {
        field_6282 = arg0;
    }
}

// 855 obf: bootstrap.zs._fnm._bdo
ServerProt.field_2204.handler = (arg0, arg1): void => {
    const var1 = field_6282.field_1579.method_1256();
    const var2 = var1.method_1157(ClientProt.field_1526);
    var2.packet.method_179(1);
    var1.method_1156(var2);
};
