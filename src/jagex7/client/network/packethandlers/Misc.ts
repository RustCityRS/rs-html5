// 858 bootstrap.mk (module 699)
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
import { GameShell } from '../../../framework/baseapp/GameShell';
import { InterfaceManager } from '../../interface/InterfaceManager';
export const Misc = {} as { init: typeof init };
let a;
const init = function (d) {
    a = d;
};
Misc.init = init;
ServerProt.SEND_PING.handler = function (packet, size) {
    const e = packet.g4();
    const g = packet.g4();
    const connection = a.connectionManager.getConnection();
    const d = connection.createGameMessage(ClientProt.SEND_PING_REPLY);
    d.packet.p4_alt2(e);
    d.packet.p4_alt2(g);
    d.packet.p1_alt3(GameShell.getMeanFPS());
    connection.sendClientMessage(d);
};
ServerProt.WORLDLIST_FETCH_REPLY.handler = function (packet, size) {
    a.worldSwitcher.decodeWorldList(packet, size - 1);
};
ServerProt.MINIMAP_TOGGLE.handler = function (packet, size) {
    const e = packet.g1();
    a.minimapOverlay.member9881(e % 3);
    if (e >= 3) {
        InterfaceManager.member9123(false);
    } else {
        InterfaceManager.member9123(true);
    }
};
ServerProt.SETDRAWORDER.handler = function (packet, size) {
    a.mainLogicManager.member8958(packet.g1_alt3());
    a.delayedStateChange.incrementVerifyID();
};
ServerProt.DO_CHEAT.handler = function (packet, size) {
    const g = packet.gjstr();
    a.console.executeCommand(g, false, false);
};
ServerProt.SHOW_FACE_HERE.handler = function (packet, size) {
    const d = packet.g1_alt1() === 1;
    a.delayedStateChange.incrementVerifyID();
};
