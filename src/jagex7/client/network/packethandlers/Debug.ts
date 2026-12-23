// 858 bootstrap.bri (module 656)
import { client } from '../PacketContext';
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';

ServerProt.DEBUG_SERVER_TRIGGERS.handler = (packet, size) => {
    client.delayedStateChange.incrementVerifyID();
};
ServerProt.CONSOLE_FEEDBACK.handler = (packet, size) => {};
