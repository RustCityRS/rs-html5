// 858 bootstrap.bwm (module 725)
import { client } from '../PacketContext';
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';
import { ServerReplyType } from '../ServerReplyType';

export interface ServerReply {
    member8754: number;
    member3463: string;
}

ServerProt.SERVER_REPLY.handler = (packet, size) => {
    const type = packet.g2();
    const reply: ServerReply = {
        member8754: packet.g1(),
        member3463: packet.gjstr()
    };
    if (type === ServerReplyType.member10053.member10054) {
        client.relationshipManager.member7094(reply);
    } else if (type === ServerReplyType.member10055.member10054) {
        client.relationshipManager.member7096(reply);
    } else if (type === ServerReplyType.member10056.member10054) {
        client.relationshipManager.member7098(reply);
    } else if (type === ServerReplyType.member10057.member10054) {
        client.relationshipManager.member7100(reply);
    } else if (type === ServerReplyType.member10058.member10054) {
        client.relationshipManager.member7102(reply);
    } else if (type === ServerReplyType.member10059.member10054) {
        client.friendChatManager.handleJoinReply(reply);
    } else if (type === ServerReplyType.member10060.member10054) {
        client.friendChatManager.handleLeaveReply(reply);
    } else if (type === ServerReplyType.member10061.member10054) {
        client.friendChatManager.handleChannelReply(reply);
    } else if (type === ServerReplyType.member10062.member10054) {
        client.friendChatManager.handleKickReply(reply);
    } else if (type === ServerReplyType.member10063.member10054) {
        client.clanManager.member9763(reply);
    } else if (type === ServerReplyType.member10064.member10054) {
        client.friendChatManager.handleChatReply(reply);
    } else {
        return;
    }
};
