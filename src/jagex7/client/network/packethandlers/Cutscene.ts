// 858 bootstrap.bex (module 524)
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
export const Cutscene = {} as { init: typeof init };
let client;
const init = function (_client) {
    client = _client;
};
Cutscene.init = init;
ServerProt.CUTSCENE.handler = function (packet, size) {
    const connection = client.connectionManager.getConnection();
    const message = connection.createGameMessage(ClientProt.CUTSCENE_FINISHED);
    message.packet.p1(1);
    connection.sendClientMessage(message);
};
