// 858 bootstrap.oz (module 700)
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';
export const NPCInfo = {} as { init: typeof init };
let a;
const init = function (d) {
    a = d;
};
NPCInfo.init = init;
ServerProt.NPC_INFO.handler = function (packet, size) {
    a.npcList.member9882(packet, size);
};
ServerProt.NPC_HEADICON_SPECIFIC.handler = function (packet, size) {
    const j = packet.g4s_alt3();
    const h = packet.g2s();
    const e = packet.g1_alt3();
    const g = packet.g2();
    const npc = a.npcList.getNPC(g);
    if (npc !== undefined && npc !== null) {
        npc.member9883(e, j, h);
    }
};
