// 858 bootstrap.bex (module 524)
import { client } from '../PacketContext';
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';

ServerProt.CUTSCENE.handler = (packet, size) => {
    const connection = client.connectionManager.getConnection();
    const message = connection.createGameMessage(ClientProt.CUTSCENE_FINISHED);
    message.packet.p1(1);
    connection.sendClientMessage(message);
};
