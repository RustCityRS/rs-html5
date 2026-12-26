import type { ServerConnection } from '../../../game/runetek5/network/ServerConnection';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';

// 858 obf: bootstrap.bex.a
let field_4228: {
    // 858 obf: bootstrap._cnd
    connectionManager: {
        getConnection: () => ServerConnection;
    };
};

// 858 obf: bootstrap.bex.b
// 858 obf: bootstrap.bex
export class Cutscene {
    private constructor() {}

    // 858 obf: bootstrap.bex._bf
    static method_7(arg0: {
        // 858 obf: bootstrap._cnd
        connectionManager: {
            getConnection: () => ServerConnection;
        };
    }): void {
        field_4228 = arg0;
    }
}

// 858 obf: bootstrap.bih._fnc._bec
ServerProt.CUTSCENE.handler = (arg0, arg1): void => {
    const var1 = field_4228.connectionManager.getConnection();
    const var2 = var1.createGameMessage(ClientProt.CUTSCENE_FINISHED);
    var2.packet.p1(1);
    var1.sendClientMessage(var2);
};
