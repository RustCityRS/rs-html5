// 858 bootstrap.mk (module 699)
import { client } from '../PacketContext';
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
import { GameShell } from '../../../framework/baseapp/GameShell';
import { InterfaceManager } from '../../interface/InterfaceManager';

ServerProt.SEND_PING.handler = (packet, size) => {
    const e = packet.g4();
    const g = packet.g4();
    const connection = client.connectionManager.getConnection();
    const d = connection.createGameMessage(ClientProt.SEND_PING_REPLY);
    d.packet.p4_alt2(e);
    d.packet.p4_alt2(g);
    d.packet.p1_alt3(GameShell.getMeanFPS());
    connection.sendClientMessage(d);
};
ServerProt.WORLDLIST_FETCH_REPLY.handler = (packet, size) => {
    client.worldSwitcher.decodeWorldList(packet, size - 1);
};
ServerProt.MINIMAP_TOGGLE.handler = (packet, size) => {
    const e = packet.g1();
    client.minimapOverlay.member9881(e % 3);
    if (e >= 3) {
        InterfaceManager.member9123(false);
    } else {
        InterfaceManager.member9123(true);
    }
};
ServerProt.SETDRAWORDER.handler = (packet, size) => {
    client.mainLogicManager.member8958(packet.g1_alt3());
    client.delayedStateChange.incrementVerifyID();
};
ServerProt.DO_CHEAT.handler = (packet, size) => {
    const g = packet.gjstr();
    client.console.executeCommand(g, false, false);
};
ServerProt.SHOW_FACE_HERE.handler = (packet, size) => {
    packet.g1_alt1();
    client.delayedStateChange.incrementVerifyID();
};
