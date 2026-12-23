// 858 bootstrap.oz (module 700)
import { client } from '../PacketContext';
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';

ServerProt.NPC_INFO.handler = (packet, size) => {
    client.npcList.member9882(packet, size);
};
ServerProt.NPC_HEADICON_SPECIFIC.handler = (packet, size) => {
    const j = packet.g4s_alt3();
    const h = packet.g2s();
    const e = packet.g1_alt3();
    const g = packet.g2();
    const npc = client.npcList.getNPC(g);
    if (npc !== undefined && npc !== null) {
        npc.member9883(e, j, h);
    }
};
