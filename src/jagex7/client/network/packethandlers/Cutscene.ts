import type { ServerConnection } from '../../../game/runetek5/network/ServerConnection';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';

// 854 obf: bootstrap.bmv.a
let field_5866: {
    // 854 obf: bootstrap._cmn
    field_3052: {
        getConnection: () => ServerConnection;
    };
};

// 854 obf: bootstrap.bmv.b
// 854 obf: bootstrap.bmv
export class Cutscene {
    private constructor() {}

    // 854 obf: bootstrap.bmv._bg
    static method_1(arg0: {
        // 854 obf: bootstrap._cmn
        field_3052: {
            getConnection: () => ServerConnection;
        };
    }): void {
        field_5866 = arg0;
    }
}

// 854 obf: bootstrap.vu._fns._bds
ServerProt.field_1815.handler = (arg0, arg1): void => {
    const var1 = field_5866.field_3052.getConnection();
    const var2 = var1.method_2435(ClientProt.field_3022);
    var2.packet.method_149(1);
    var1.method_2436(var2);
};
