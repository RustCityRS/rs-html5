import type { Client } from '../../../../Client';
import type { Packet } from '../../../bytepacking/Packet';
import type { RelationshipManager } from '../../logic/social/RelationshipManager';
import type { FriendChatManager } from './FriendChatManager';
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';
import { ServerReplyType } from '../ServerReplyType';

// 858 obf: bootstrap.bwm.a
let field_4955: typeof Client;

// 858 obf: bootstrap.bwm.b
// 858 obf: bootstrap.bwm
export class ServerReply {
    private constructor() {}

    // 858 obf: bootstrap.bwm._bf
    static method_7(arg0: typeof Client): void {
        field_4955 = arg0;
    }
}

// 858 obf: bootstrap.bih._fpi._bec
ServerProt.SERVER_REPLY.handler = (arg0: Packet, arg1) => {
    const var1 = arg0.g2();
    const var2 = arg0.g1();
    const var3 = arg0.gjstr();
    const var4 = {
        field_1928: var2,
        field_860: var3
    };
    const selector = var1;
    if (selector === ServerReplyType.field_2313.field_2314) {
        field_4955.relationshipManager.method_1648(var4);
    } else if (selector === ServerReplyType.field_2315.field_2314) {
        field_4955.relationshipManager.method_1650(var4);
    } else if (selector === ServerReplyType.field_2316.field_2314) {
        field_4955.relationshipManager.method_1652(var4);
    } else if (selector === ServerReplyType.field_2317.field_2314) {
        field_4955.relationshipManager.method_1654(var4);
    } else if (selector === ServerReplyType.field_2318.field_2314) {
        field_4955.relationshipManager.method_1656(var4);
    } else if (selector === ServerReplyType.field_2319.field_2314) {
        field_4955.friendChatManager.method_2767(var4);
    } else if (selector === ServerReplyType.field_2320.field_2314) {
        field_4955.friendChatManager.method_2768(var4);
    } else if (selector === ServerReplyType.field_2321.field_2314) {
        field_4955.friendChatManager.method_2675(var4);
    } else if (selector === ServerReplyType.field_2322.field_2314) {
        field_4955.friendChatManager.method_2769(var4);
    } else if (selector === ServerReplyType.field_2323.field_2314) {
        field_4955.clanManager.method_2675(var4);
    } else if (selector === ServerReplyType.field_2324.field_2314) {
        field_4955.friendChatManager.method_2770(var4);
    }
};
