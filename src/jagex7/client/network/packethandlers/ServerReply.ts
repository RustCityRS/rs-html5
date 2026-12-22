// 858 bootstrap.bwm (module 725)
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';
import { ServerReplyType } from '../ServerReplyType';
export const ServerReply = {} as { init: typeof init };
let a;
const init = function (d) {
    a = d;
};
ServerReply.init = init;
ServerProt.SERVER_REPLY.handler = function (packet, size) {
    const g = packet.g2();
    const e = packet.g1();
    const d = packet.gjstr();
    const j = {
        member8754: e,
        member3463: d
    };
    switch (g) {
        case ServerReplyType.member10053.member10054:
            a.relationshipManager.member7094(j);
            break;
        case ServerReplyType.member10055.member10054:
            a.relationshipManager.member7096(j);
            break;
        case ServerReplyType.member10056.member10054:
            a.relationshipManager.member7098(j);
            break;
        case ServerReplyType.member10057.member10054:
            a.relationshipManager.member7100(j);
            break;
        case ServerReplyType.member10058.member10054:
            a.relationshipManager.member7102(j);
            break;
        case ServerReplyType.member10059.member10054:
            a.friendChatManager.member10065(j);
            break;
        case ServerReplyType.member10060.member10054:
            a.friendChatManager.member10066(j);
            break;
        case ServerReplyType.member10061.member10054:
            a.friendChatManager.member9763(j);
            break;
        case ServerReplyType.member10062.member10054:
            a.friendChatManager.member10067(j);
            break;
        case ServerReplyType.member10063.member10054:
            a.clanManager.member9763(j);
            break;
        case ServerReplyType.member10064.member10054:
            a.friendChatManager.member10068(j);
            break;
        default:
            return;
    }
};
