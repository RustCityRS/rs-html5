// 858 bootstrap.bqq (module 741)
import { FriendChatUser } from '../../chat/FriendChatUser';
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';
import { FriendChatReply } from '../../chat/FriendChatReply';
import { LocalisedText } from '../../../core/stringtools/LocalisedText';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
import { Packet } from '../../../bytepacking/Packet';
export class FriendChatManager {
    declare static init: typeof init;
    declare static reset: typeof reset;
    declare static joinFriendChat: typeof joinFriendChat;
    declare static kickFriendChatUser: typeof kickFriendChatUser;
    declare static leaveFriendChat: typeof leaveFriendChat;
    static member8170() {
        return y;
    }
    static member8172() {
        return A;
    }
    static member8173() {
        return b;
    }
    static member8171() {
        return r;
    }
    static member8174() {
        return j;
    }
    static getUserCount() {
        return h;
    }
    static member10099(C) {
        B = C;
    }
    static member8168() {
        return y !== undefined;
    }
    static member10100(C) {
        k = C;
    }
    static member10065(C) {
        if (k !== null) {
            k(C);
        }
    }
    static member10101(C) {
        a = C;
    }
    static member10066(C) {
        if (a !== null) {
            a(C);
        }
    }
    static member9762(C) {
        m = C;
    }
    static member9763(C) {
        if (m !== null) {
            m(C);
        }
    }
    static member10102(C) {
        i = C;
    }
    static member10067(C) {
        if (i !== null) {
            i(C);
        }
    }
    static member10103(C) {
        d = C;
    }
    static member10068(C) {
        if (d !== null) {
            d(C);
        }
    }
}
let client;
const g = false;
const n = 100;
const init = function (C) {
    client = C;
};
FriendChatManager.init = init;
var y;
var A;
var b;
var r;
var j;
var h = 0;
let B = null;
const e = FriendChatManager.member8168;
const reset = function () {
    y = undefined;
    A = undefined;
    h = 0;
    j = undefined;
};
FriendChatManager.reset = reset;
var k = null;
var a = null;
var m = null;
var i = null;
var d = null;
const handler = function (packet, J) {
    client.transmissionManager.member9037();
    if (J === 0) {
        reset();
        return;
    }
    A = packet.gjstr();
    if (packet.g1() === 1) {
        packet.gjstr();
    }
    y = packet.gjstr();
    r = packet.g1s();
    const H = packet.g1();
    if (H === 255) {
        return;
    }
    h = H;
    j = [];
    for (let C = 0; C < h; C++) {
        const G = packet.gjstr();
        if (packet.g1() == 1) {
            packet.gjstr();
        }
        const I = packet.g2();
        const D = packet.g1s();
        const F = packet.gjstr();
        j[C] = new FriendChatUser(G, I, D, F);
        if (G === client.getUserDetails().getDisplayName()) {
            b = D;
        }
    }
    j.sort(function (L, K) {
        return L.member10098().localeCompare(K.member10098());
    });
    if (B !== null) {
        B();
    }
};
ServerProt.UPDATE_FRIENDCHAT_CHANNEL_FULL.handler = handler;
const v = function (packet, J) {
    client.transmissionManager.member9037();
    const H = packet.gjstr();
    if (packet.g1() === 1) {
        packet.gjstr();
    }
    const D = packet.g2();
    const C = packet.g1s();
    let L = false;
    if (C === -128) {
        L = true;
    }
    if (L) {
        if (h === 0) {
            return;
        }
        var K;
        for (K = 0; K < h; K++) {
            if (j[K].getDisplayName() === H && j[K].getWorld() === D) {
                break;
            }
        }
        if (K < h) {
            j.splice(K, 1);
            h--;
        }
        if (B !== null) {
            B();
        }
    } else {
        const G = packet.gjstr();
        const friendChatUser = new FriendChatUser(H, D, C, G);
        if (H === client.getUserDetails().getDisplayName()) {
            b = C;
        }
        if (h === 0) {
            if (j === undefined) {
                j = [];
            }
            j[0] = friendChatUser;
            h = 1;
        } else {
            var I;
            for (I = 0; I < h; I++) {
                const F = j[I].member10098().localeCompare(friendChatUser.member10098());
                if (F === 0) {
                    j[I] = friendChatUser;
                    if (B !== null) {
                        B();
                    }
                    return;
                } else if (F > 0) {
                    break;
                }
            }
            if (h >= n) {
                return;
            }
            j.splice(I, 0, friendChatUser);
            h++;
        }
        if (B !== null) {
            B();
        }
    }
};
ServerProt.UPDATE_FRIENDCHAT_CHANNEL_SINGLEUSER.handler = v;
const joinFriendChat = function (owner) {
    if (owner === '' || owner === undefined) {
        FriendChatManager.member10065({
            member8754: FriendChatReply.member9898.id,
            member3463: LocalisedText.member6770[client.clientParameters.LANG.value.id]
        });
        return;
    }
    const connection = client.connectionManager.getConnection();
    const message = connection.createGameMessage(ClientProt.CLAN_JOINCHAT_LEAVECHAT);
    message.packet.p1(Packet.sizejstr(owner));
    message.packet.pjstr(owner);
    connection.sendClientMessage(message);
};
FriendChatManager.joinFriendChat = joinFriendChat;
const kickFriendChatUser = function (user) {
    if (!e()) {
        FriendChatManager.member10067({
            member8754: FriendChatReply.member9909.id,
            member3463: LocalisedText.member6786[client.clientParameters.LANG.value.id]
        });
        return;
    }
    if (user === '' || user === undefined) {
        FriendChatManager.member10067({
            member8754: FriendChatReply.member6786.id,
            member3463: LocalisedText.member6786[client.clientParameters.LANG.value.id]
        });
        return;
    }
    const connection = client.connectionManager.getConnection();
    const message = connection.createGameMessage(ClientProt.CLAN_KICKUSER);
    message.packet.p1(Packet.sizejstr(user));
    message.packet.pjstr(user);
    connection.sendClientMessage(message);
};
FriendChatManager.kickFriendChatUser = kickFriendChatUser;
const leaveFriendChat = function () {
    const connection = client.connectionManager.getConnection();
    const message = connection.createGameMessage(ClientProt.CLAN_JOINCHAT_LEAVECHAT);
    message.packet.p1(0);
    connection.sendClientMessage(message);
};
FriendChatManager.leaveFriendChat = leaveFriendChat;
