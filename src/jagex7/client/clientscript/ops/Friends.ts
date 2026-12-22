// 858 bootstrap.jl (module 616)
import { ClientScriptOpCode } from '../../../game/runetek5/script/ClientScriptOpCode';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
import { Packet } from '../../../bytepacking/Packet';
import { LocalisedText } from '../../../core/stringtools/LocalisedText';
import { ChatType } from '../../../game/shared/framework/chat/ChatType';
import { AddFriendReply } from '../../logic/social/AddFriendReply';
import { StringTools } from '../../../core/stringtools/StringTools';
import { RemoveFriendReply } from '../../logic/social/RemoveFriendReply';
export const Friends = {} as { init: typeof init; member9326: typeof b; member9327: typeof j; member9328: typeof i; member9331: typeof h };
let client;
let relationshipManager;
const init = function (_client, _relationshipManager) {
    client = _client;
    relationshipManager = _relationshipManager;
};
Friends.init = init;
ClientScriptOpCode._friend_count.execute = function (state) {
    if (relationshipManager.member7133() === relationshipManager.member7130) {
        state.intStack[state.intStackPointer++] = -2;
    } else if (relationshipManager.member7133() === relationshipManager.member7131) {
        state.intStack[state.intStackPointer++] = -1;
    } else {
        state.intStack[state.intStackPointer++] = relationshipManager.member7106();
    }
};
ClientScriptOpCode._friend_getname.execute = function (state) {
    const k = state.intStack[--state.intStackPointer];
    if (relationshipManager.member7133() === relationshipManager.member7132 && k < relationshipManager.member7106()) {
        const n = relationshipManager.member7103(k);
        state.objectStack[state.objectStackPointer++] = n.name;
        if (n.member7117 !== null) {
            state.objectStack[state.objectStackPointer++] = n.member7117;
        } else {
            state.objectStack[state.objectStackPointer++] = '';
        }
    } else {
        state.objectStack[state.objectStackPointer++] = '';
        state.objectStack[state.objectStackPointer++] = '';
    }
};
ClientScriptOpCode._friend_getworld.execute = function (state) {
    if (relationshipManager.member7133() === relationshipManager.member7132) {
        const k = state.intStack[--state.intStackPointer];
        if (k < relationshipManager.member7106()) {
            state.intStack[state.intStackPointer++] = relationshipManager.member7103(k).status;
            return;
        }
    }
    state.intStack[state.intStackPointer++] = 0;
};
ClientScriptOpCode._friend_getrank.execute = function (state) {
    if (relationshipManager.member7133() === relationshipManager.member7132) {
        const k = state.intStack[--state.intStackPointer];
        if (k < relationshipManager.member7106()) {
            state.intStack[state.intStackPointer++] = relationshipManager.member7103(k).member8321;
            return;
        }
    }
    state.intStack[state.intStackPointer++] = 0;
};
ClientScriptOpCode._friend_getworldflags.execute = function (state) {
    if (relationshipManager.member7133() === relationshipManager.member7132) {
        const k = state.intStack[--state.intStackPointer];
        if (k < relationshipManager.member7106()) {
            state.intStack[state.intStackPointer++] = relationshipManager.member7103(k).member9325;
            return;
        }
    }
    state.intStack[state.intStackPointer++] = 0;
};
ClientScriptOpCode._friend_getnotes.execute = function (state) {
    if (relationshipManager.member7133() === relationshipManager.member7132) {
        const k = state.intStack[--state.intStackPointer];
        if (k < relationshipManager.member7106()) {
            state.objectStack[state.objectStackPointer++] = relationshipManager.member7103(k).member7143;
            return;
        }
    }
    state.objectStack[state.objectStackPointer++] = 0;
};
ClientScriptOpCode._friend_setrank.execute = function (state) {
    const k = state.objectStack[--state.objectStackPointer];
    const n = state.intStack[--state.intStackPointer];
    b(k, n);
};
var b = function (k, n) {
    const connection = client.connectionManager.getConnection();
    const m = connection.createGameMessage(ClientProt.FRIEND_SETRANK);
    m.packet.p1(1 + Packet.sizejstr(k));
    m.packet.pjstr(k);
    m.packet.p1_alt2(n);
    connection.sendClientMessage(m);
};
Friends.member9326 = b;
ClientScriptOpCode._friend_add.execute = function (state) {
    const k = state.objectStack[--state.objectStackPointer];
    j(k);
};
var j = function (o) {
    const m = 0;
    const n = relationshipManager.member7092();
    if (o === undefined) {
        return;
    }
    if (relationshipManager.member7106() >= relationshipManager.member7107) {
        const k = client.getUserDetails().isPlayerMember()
            ? LocalisedText.member6733[client.clientParameters.LANG.value.id]
            : LocalisedText.member6732[client.clientParameters.LANG.value.id];
        client.chatHistory.addChat(ChatType.ENGINE, 0, '', '', '', k);
        client.relationshipManager.member7094({
            member8754: AddFriendReply.member6106.id,
            member3463: k
        });
        return;
    }
    const r = StringTools.toBaseDisplayName(o, n);
    if (relationshipManager.member7140(client.getUserDetails().getDisplayName(), o)) {
        client.chatHistory.addChat(ChatType.ENGINE, 0, '', '', '', LocalisedText.member6849[client.clientParameters.LANG.value.id]);
        client.relationshipManager.member7094({
            member8754: AddFriendReply.member6104.id,
            member3463: LocalisedText.member6849[client.clientParameters.LANG.value.id]
        });
        return;
    }
    if (relationshipManager.member7115(o)) {
        client.chatHistory.addChat(
            ChatType.ENGINE,
            0,
            '',
            '',
            '',
            o.concat(LocalisedText.member6845[client.clientParameters.LANG.value.id])
        );
        client.relationshipManager.member7094({
            member8754: AddFriendReply.member6105.id,
            member3463: o.concat(LocalisedText.member6845[client.clientParameters.LANG.value.id])
        });
        return;
    }
    if (relationshipManager.member7125(o)) {
        client.chatHistory.addChat(
            ChatType.ENGINE,
            0,
            '',
            '',
            '',
            LocalisedText.member6852[client.clientParameters.LANG.value.id].concat(
                o,
                LocalisedText.member6853[client.clientParameters.LANG.value.id]
            )
        );
        client.relationshipManager.member7094({
            member8754: AddFriendReply.member6107.id,
            member3463: LocalisedText.member6852[client.clientParameters.LANG.value.id].concat(
                o,
                LocalisedText.member6853[client.clientParameters.LANG.value.id]
            )
        });
        return;
    }
    const connection = client.connectionManager.getConnection();
    const q = connection.createGameMessage(ClientProt.FRIENDLIST_ADD);
    q.packet.p1(o.length + 1);
    q.packet.pjstr(o);
    connection.sendClientMessage(q);
};
Friends.member9327 = j;
ClientScriptOpCode._friend_del.execute = function (state) {
    const k = state.objectStack[--state.objectStackPointer];
    i(k);
};
var i = function (n) {
    const m = relationshipManager.member7092();
    if (n === null) {
        client.relationshipManager.member7096({
            member8754: RemoveFriendReply.member6721.id,
            member3463: LocalisedText.member6735[client.clientParameters.LANG.value.id]
        });
        return;
    }
    const r = StringTools.toBaseDisplayName(n, m);
    if (r === null) {
        client.relationshipManager.member7096({
            member8754: RemoveFriendReply.member6721.id,
            member3463: LocalisedText.member6735[client.clientParameters.LANG.value.id]
        });
        return;
    }
    for (let k = 0; k < relationshipManager.member7106(); k++) {
        const q = relationshipManager.member7103(k);
        if (relationshipManager.member7140(n, q.name)) {
            relationshipManager.member7105(k);
            client.transmissionManager.member7144();
            client.playerList.iteratePlayers(d);
            relationshipManager.member7138();
            const connection = client.connectionManager.getConnection();
            const o = connection.createGameMessage(ClientProt.FRIENDLIST_DEL);
            o.packet.p1(n.length + 1);
            o.packet.pjstr(n);
            connection.sendClientMessage(o);
            return;
        }
    }
    client.relationshipManager.member7096({
        member8754: RemoveFriendReply.member8751.id,
        member3463: LocalisedText.member6735[client.clientParameters.LANG.value.id]
    });
};
Friends.member9328 = i;
var d = function (k) {
    k.member7911();
};
ClientScriptOpCode._friend_test.execute = function (state) {
    let k = state.objectStack[--state.objectStackPointer];
    if (k.indexOf(StringTools.member3695(0)) === 0 || k.indexOf(StringTools.member3695(1)) === 0) {
        k = k.slice(7, k.length);
    }
    state.intStack[state.intStackPointer++] = relationshipManager.member7115(k) ? 1 : 0;
};
ClientScriptOpCode._friend_getworldname.execute = function (state) {
    if (relationshipManager.member7133() === relationshipManager.member7132) {
        const k = state.intStack[--state.intStackPointer];
        if (k < relationshipManager.member7106()) {
            state.objectStack[state.objectStackPointer++] = relationshipManager.member7103(k).member9329;
            return;
        }
    } else {
        state.objectStack[state.objectStackPointer++] = '';
    }
};
ClientScriptOpCode._friend_platform.execute = function (state) {
    if (relationshipManager.member7133() === relationshipManager.member7132) {
        const k = state.intStack[--state.intStackPointer];
        if (k < relationshipManager.member7106()) {
            state.intStack[state.intStackPointer++] = relationshipManager.member7103(k).member9330;
            return;
        }
    } else {
        state.objectStack[state.objectStackPointer++] = '';
    }
};
ClientScriptOpCode._friend_is_referrer.execute = function (state) {
    if (relationshipManager.member7133() === relationshipManager.member7132) {
        const k = state.intStack[--state.intStackPointer];
        if (k < relationshipManager.member7106()) {
            state.intStack[state.intStackPointer++] = relationshipManager.member7103(k).member7112;
            return;
        }
    }
    state.objectStack[state.objectStackPointer++] = '';
};
ClientScriptOpCode._friend_is_referred.execute = function (state) {
    if (relationshipManager.member7133() === relationshipManager.member7132) {
        const k = state.intStack[--state.intStackPointer];
        if (k < relationshipManager.member7106()) {
            state.intStack[state.intStackPointer++] = relationshipManager.member7103(k).member7113;
            return;
        }
    }
    state.objectStack[state.objectStackPointer++] = '';
};
ClientScriptOpCode._friend_getslotfromname.execute = function (state) {
    let k = state.objectStack[--state.objectStackPointer];
    if (k.indexOf(StringTools.member3695(0)) === 0 || k.indexOf(StringTools.member3695(1)) === 0) {
        k = k.slice(7, k.length);
    }
    state.intStack[state.intStackPointer++] = h(k);
};
var h = function (m) {
    for (let k = 0; k < relationshipManager.member7106(); k++) {
        if (relationshipManager.member7103(k).name == m) {
            return k;
        }
    }
    return -1;
};
Friends.member9331 = h;
ClientScriptOpCode._friend_setnotes.execute = function (state) {
    state.objectStackPointer -= 2;
    const m = state.objectStack[state.objectStackPointer];
    let k = state.objectStack[state.objectStackPointer + 1];
    const connection = client.connectionManager.getConnection();
    const n = connection.createGameMessage(ClientProt.FRIEND_SETNOTES);
    if (k.length > 30) {
        k = k.substring(0, 30);
    }
    n.packet.p1(Packet.sizejstr(m) + Packet.sizejstr(k));
    n.packet.pjstr(k);
    n.packet.pjstr(m);
    connection.sendClientMessage(n);
};
