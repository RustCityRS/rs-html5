// 858 bootstrap.jl (module 616)
import type { PlayerEntity } from '../../scene/entities/PlayerEntity';
import { client } from '../ScriptContext';
import { ClientScriptOpCode } from '../../../game/runetek5/script/ClientScriptOpCode';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
import { Packet } from '../../../bytepacking/Packet';
import { LocalisedText } from '../../../core/stringtools/LocalisedText';
import { ChatType } from '../../../game/shared/framework/chat/ChatType';
import { AddFriendReply } from '../../logic/social/AddFriendReply';
import { StringTools } from '../../../core/stringtools/StringTools';
import { RemoveFriendReply } from '../../logic/social/RemoveFriendReply';

export const Friends = {
    member9326: b,
    member9327: j,
    member9328: i,
    member9331: h
};

ClientScriptOpCode._friend_count.execute = (state) => {
    if (client.relationshipManager.member7133() === client.relationshipManager.member7130) {
        state.intStack[state.intStackPointer++] = -2;
    } else if (client.relationshipManager.member7133() === client.relationshipManager.member7131) {
        state.intStack[state.intStackPointer++] = -1;
    } else {
        state.intStack[state.intStackPointer++] = client.relationshipManager.member7106();
    }
};
ClientScriptOpCode._friend_getname.execute = (state) => {
    const k = state.intStack[--state.intStackPointer];
    if (client.relationshipManager.member7133() === client.relationshipManager.member7132 && k < client.relationshipManager.member7106()) {
        const n = client.relationshipManager.member7103(k);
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
ClientScriptOpCode._friend_getworld.execute = (state) => {
    if (client.relationshipManager.member7133() === client.relationshipManager.member7132) {
        const k = state.intStack[--state.intStackPointer];
        if (k < client.relationshipManager.member7106()) {
            state.intStack[state.intStackPointer++] = client.relationshipManager.member7103(k).status;
            return;
        }
    }
    state.intStack[state.intStackPointer++] = 0;
};
ClientScriptOpCode._friend_getrank.execute = (state) => {
    if (client.relationshipManager.member7133() === client.relationshipManager.member7132) {
        const k = state.intStack[--state.intStackPointer];
        if (k < client.relationshipManager.member7106()) {
            state.intStack[state.intStackPointer++] = client.relationshipManager.member7103(k).member8321;
            return;
        }
    }
    state.intStack[state.intStackPointer++] = 0;
};
ClientScriptOpCode._friend_getworldflags.execute = (state) => {
    if (client.relationshipManager.member7133() === client.relationshipManager.member7132) {
        const k = state.intStack[--state.intStackPointer];
        if (k < client.relationshipManager.member7106()) {
            state.intStack[state.intStackPointer++] = client.relationshipManager.member7103(k).member9325;
            return;
        }
    }
    state.intStack[state.intStackPointer++] = 0;
};
ClientScriptOpCode._friend_getnotes.execute = (state) => {
    if (client.relationshipManager.member7133() === client.relationshipManager.member7132) {
        const k = state.intStack[--state.intStackPointer];
        if (k < client.relationshipManager.member7106()) {
            state.objectStack[state.objectStackPointer++] = client.relationshipManager.member7103(k).member7143;
            return;
        }
    }
    state.objectStack[state.objectStackPointer++] = 0;
};
ClientScriptOpCode._friend_setrank.execute = (state) => {
    const k = state.popString();
    const n = state.intStack[--state.intStackPointer];
    b(k, n);
};
function b(k: string, n: number) {
    const connection = client.connectionManager.getConnection();
    const m = connection.createGameMessage(ClientProt.FRIEND_SETRANK);
    m.packet.p1(1 + Packet.sizejstr(k));
    m.packet.pjstr(k);
    m.packet.p1_alt2(n);
    connection.sendClientMessage(m);
}

ClientScriptOpCode._friend_add.execute = (state) => {
    const k = state.popString();
    j(k);
};
function j(o: string) {
    const n = client.relationshipManager.member7092();
    if (o === undefined) {
        return;
    }
    if (client.relationshipManager.member7106() >= client.relationshipManager.member7107) {
        const k = client.getUserDetails().isPlayerMember()
            ? LocalisedText._FRIENDS_LIST_FULL_MEMBERS[client.clientParameters.LANG.value.id]
            : LocalisedText._FRIENDS_LIST_FULL[client.clientParameters.LANG.value.id];
        client.chatHistory.addChat(ChatType.ENGINE, 0, '', '', '', k);
        client.relationshipManager.member7094({
            member8754: AddFriendReply.member6106.id,
            member3463: k
        });
        return;
    }
    StringTools.toBaseDisplayName(o, n);
    if (client.relationshipManager.member7140(client.getUserDetails().getDisplayName(), o)) {
        client.chatHistory.addChat(ChatType.ENGINE, 0, '', '', '', LocalisedText._YOURSELF_FRIEND_LIST[client.clientParameters.LANG.value.id]);
        client.relationshipManager.member7094({
            member8754: AddFriendReply.member6104.id,
            member3463: LocalisedText._YOURSELF_FRIEND_LIST[client.clientParameters.LANG.value.id]
        });
        return;
    }
    if (client.relationshipManager.member7115(o)) {
        client.chatHistory.addChat(
            ChatType.ENGINE,
            0,
            '',
            '',
            '',
            o.concat(LocalisedText._FRIENDLISTDUPE[client.clientParameters.LANG.value.id])
        );
        client.relationshipManager.member7094({
            member8754: AddFriendReply.member6105.id,
            member3463: o.concat(LocalisedText._FRIENDLISTDUPE[client.clientParameters.LANG.value.id])
        });
        return;
    }
    if (client.relationshipManager.member7125(o)) {
        client.chatHistory.addChat(
            ChatType.ENGINE,
            0,
            '',
            '',
            '',
            LocalisedText._PLEASE_REMOVE_FRIEND[client.clientParameters.LANG.value.id].concat(
                o,
                LocalisedText._FROM_IGNORE_LIST[client.clientParameters.LANG.value.id]
            )
        );
        client.relationshipManager.member7094({
            member8754: AddFriendReply.member6107.id,
            member3463: LocalisedText._PLEASE_REMOVE_FRIEND[client.clientParameters.LANG.value.id].concat(
                o,
                LocalisedText._FROM_IGNORE_LIST[client.clientParameters.LANG.value.id]
            )
        });
        return;
    }
    const connection = client.connectionManager.getConnection();
    const q = connection.createGameMessage(ClientProt.FRIENDLIST_ADD);
    q.packet.p1(o.length + 1);
    q.packet.pjstr(o);
    connection.sendClientMessage(q);
}

ClientScriptOpCode._friend_del.execute = (state) => {
    const k = state.popString();
    i(k);
};
function i(n: string) {
    const m = client.relationshipManager.member7092();
    if (n === null) {
        client.relationshipManager.member7096({
            member8754: RemoveFriendReply.member6721.id,
            member3463: LocalisedText._DELETE_FRIEND_UNKNOWN_PLAYER[client.clientParameters.LANG.value.id]
        });
        return;
    }
    const r = StringTools.toBaseDisplayName(n, m);
    if (r === null) {
        client.relationshipManager.member7096({
            member8754: RemoveFriendReply.member6721.id,
            member3463: LocalisedText._DELETE_FRIEND_UNKNOWN_PLAYER[client.clientParameters.LANG.value.id]
        });
        return;
    }
    for (let k = 0; k < client.relationshipManager.member7106(); k++) {
        const q = client.relationshipManager.member7103(k);
        if (client.relationshipManager.member7140(n, q.name)) {
            client.relationshipManager.member7105(k);
            client.transmissionManager.setFriendTransmitted();
            client.playerList.iteratePlayers(d);
            client.relationshipManager.member7138();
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
        member3463: LocalisedText._DELETE_FRIEND_UNKNOWN_PLAYER[client.clientParameters.LANG.value.id]
    });
}

function d(k: PlayerEntity) {
    k.member7911();
}
ClientScriptOpCode._friend_test.execute = (state) => {
    let k = state.popString();
    if (k.indexOf(StringTools.member3695(0)) === 0 || k.indexOf(StringTools.member3695(1)) === 0) {
        k = k.slice(7, k.length);
    }
    state.intStack[state.intStackPointer++] = client.relationshipManager.member7115(k) ? 1 : 0;
};
ClientScriptOpCode._friend_getworldname.execute = (state) => {
    if (client.relationshipManager.member7133() === client.relationshipManager.member7132) {
        const k = state.intStack[--state.intStackPointer];
        if (k < client.relationshipManager.member7106()) {
            state.objectStack[state.objectStackPointer++] = client.relationshipManager.member7103(k).member9329;
            return;
        }
    } else {
        state.objectStack[state.objectStackPointer++] = '';
    }
};
ClientScriptOpCode._friend_platform.execute = (state) => {
    if (client.relationshipManager.member7133() === client.relationshipManager.member7132) {
        const k = state.intStack[--state.intStackPointer];
        if (k < client.relationshipManager.member7106()) {
            state.intStack[state.intStackPointer++] = client.relationshipManager.member7103(k).member9330;
            return;
        }
    } else {
        state.objectStack[state.objectStackPointer++] = '';
    }
};
ClientScriptOpCode._friend_is_referrer.execute = (state) => {
    if (client.relationshipManager.member7133() === client.relationshipManager.member7132) {
        const k = state.intStack[--state.intStackPointer];
        if (k < client.relationshipManager.member7106()) {
            state.intStack[state.intStackPointer++] = client.relationshipManager.member7103(k).member7112 ? 1 : 0;
            return;
        }
    }
    state.objectStack[state.objectStackPointer++] = '';
};
ClientScriptOpCode._friend_is_referred.execute = (state) => {
    if (client.relationshipManager.member7133() === client.relationshipManager.member7132) {
        const k = state.intStack[--state.intStackPointer];
        if (k < client.relationshipManager.member7106()) {
            state.intStack[state.intStackPointer++] = client.relationshipManager.member7103(k).member7113 ? 1 : 0;
            return;
        }
    }
    state.objectStack[state.objectStackPointer++] = '';
};
ClientScriptOpCode._friend_getslotfromname.execute = (state) => {
    let k = state.popString();
    if (k.indexOf(StringTools.member3695(0)) === 0 || k.indexOf(StringTools.member3695(1)) === 0) {
        k = k.slice(7, k.length);
    }
    state.intStack[state.intStackPointer++] = h(k);
};
function h(m: string) {
    for (let k = 0; k < client.relationshipManager.member7106(); k++) {
        if (client.relationshipManager.member7103(k).name == m) {
            return k;
        }
    }
    return -1;
}

ClientScriptOpCode._friend_setnotes.execute = (state) => {
    state.objectStackPointer -= 2;
    const m = state.stringAt(state.objectStackPointer);
    let k = state.stringAt(state.objectStackPointer + 1);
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
