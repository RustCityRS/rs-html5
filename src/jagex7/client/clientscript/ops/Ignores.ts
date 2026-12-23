// 858 bootstrap.um (module 557)
import { client } from '../ScriptContext';
import { ClientScriptOpCode } from '../../../game/runetek5/script/ClientScriptOpCode';
import { StringTools } from '../../../core/stringtools/StringTools';
import { LocalisedText } from '../../../core/stringtools/LocalisedText';
import { ChatType } from '../../../game/shared/framework/chat/ChatType';
import { AddIgnoreReply } from '../../logic/social/AddIgnoreReply';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
import { RemoveIgnoreReply } from '../../logic/social/RemoveIgnoreReply';
import { Packet } from '../../../bytepacking/Packet';

export const Ignores = {
    member8755: e,
    member8756: c
};

ClientScriptOpCode._ignore_getname.execute = (state) => {
    const j = state.intStack[--state.intStackPointer];
    if (client.relationshipManager.member7133() === client.relationshipManager.member7132 && j < client.relationshipManager.member7121()) {
        const i = client.relationshipManager.member7118(j);
        state.objectStack[state.objectStackPointer++] = i.name;
        if (i.member7117 !== null) {
            state.objectStack[state.objectStackPointer++] = i.member7117;
        } else {
            state.objectStack[state.objectStackPointer++] = '';
        }
    } else {
        state.objectStack[state.objectStackPointer++] = '';
        state.objectStack[state.objectStackPointer++] = '';
    }
};
ClientScriptOpCode._ignore_test.execute = (state) => {
    let i = state.popString();
    if (i.indexOf(StringTools.member3695(0)) === 0 || i.indexOf(StringTools.member3695(1)) === 0) {
        i = i.slice(7, i.length);
    }
    state.intStack[state.intStackPointer++] = b(i) !== -1 ? 1 : 0;
};
ClientScriptOpCode._ignore_add.execute = (state) => {
    const i = state.popString();
    return e(i, false);
};
ClientScriptOpCode._ignore_add_temp.execute = (state) => {
    const i = state.popString();
    return e(i, true);
};
function e(j: string, n: boolean) {
    if (j === undefined) {
        return;
    }
    if (client.relationshipManager.member7121() >= client.relationshipManager.member7122) {
        const i = client.getUserDetails().isPlayerMember()
            ? LocalisedText._IGNORELISTFULL_MEMBERS[client.clientParameters.LANG.value.id]
            : LocalisedText._IGNORE_LIST_FULL[client.clientParameters.LANG.value.id];
        client.chatHistory.addChat(ChatType.ENGINE, 0, '', '', '', i);
        client.relationshipManager.member7098({
            member8754: AddIgnoreReply.member8752.id,
            member3463: i
        });
        return;
    }
    const m = StringTools.toBaseDisplayName(j, client.relationshipManager.member7092());
    if (m === null) {
        return;
    }
    if (client.relationshipManager.member7140(client.getUserDetails().getDisplayName(), j)) {
        client.chatHistory.addChat(ChatType.ENGINE, 0, '', '', '', LocalisedText._YOURSELF_IGNORE_LIST[client.clientParameters.LANG.value.id]);
        client.relationshipManager.member7098({
            member8754: AddIgnoreReply.member6104.id,
            member3463: LocalisedText._YOURSELF_IGNORE_LIST[client.clientParameters.LANG.value.id]
        });
        return;
    }
    if (client.relationshipManager.member7125(j)) {
        client.chatHistory.addChat(
            ChatType.ENGINE,
            0,
            '',
            '',
            '',
            j.concat(LocalisedText._ALREADY_ON_IGNORE_LIST[client.clientParameters.LANG.value.id])
        );
        client.relationshipManager.member7098({
            member8754: AddIgnoreReply.member6105.id,
            member3463: j.concat(LocalisedText._ALREADY_ON_IGNORE_LIST[client.clientParameters.LANG.value.id])
        });
        return;
    }
    if (client.relationshipManager.member7115(j)) {
        client.chatHistory.addChat(
            ChatType.ENGINE,
            0,
            '',
            '',
            '',
            LocalisedText._PLEASE_REMOVE_PREFIX[client.clientParameters.LANG.value.id].concat(
                j,
                LocalisedText._FROM_FRIENDS_LIST[client.clientParameters.LANG.value.id]
            )
        );
        client.relationshipManager.member7098({
            member8754: AddIgnoreReply.member8753.id,
            member3463: LocalisedText._PLEASE_REMOVE_PREFIX[client.clientParameters.LANG.value.id].concat(
                j,
                LocalisedText._FROM_FRIENDS_LIST[client.clientParameters.LANG.value.id]
            )
        });
        return;
    }
    const connection = client.connectionManager.getConnection();
    const k = connection.createGameMessage(ClientProt.IGNORELIST_ADD);
    k.packet.p1(j.length + 2);
    k.packet.pjstr(j);
    k.packet.p1(n ? 1 : 0);
    connection.sendClientMessage(k);
}

ClientScriptOpCode._ignore_del.execute = (state) => {
    const i = state.popString();
    c(i);
};
function c(k: string) {
    const j = client.relationshipManager.member7092();
    if (k === null) {
        client.relationshipManager.member7100({
            member8754: RemoveIgnoreReply.member6721.id,
            member3463: LocalisedText._DELETE_IGNORE_UNKNOWN_PLAYER[client.clientParameters.LANG.value.id]
        });
        return;
    }
    const n = StringTools.toBaseDisplayName(k, j);
    if (n === null) {
        client.relationshipManager.member7100({
            member8754: RemoveIgnoreReply.member6721.id,
            member3463: LocalisedText._DELETE_IGNORE_UNKNOWN_PLAYER[client.clientParameters.LANG.value.id]
        });
        return;
    }
    for (let i = 0; i < client.relationshipManager.member7121(); i++) {
        if (client.relationshipManager.member7140(k, client.relationshipManager.member7118(i).name)) {
            client.relationshipManager.member7120(i);
            client.transmissionManager.setFriendTransmitted();
            client.relationshipManager.member7138();
            const connection = client.connectionManager.getConnection();
            const m = connection.createGameMessage(ClientProt.IGNORELIST_DEL);
            m.packet.p1(k.length + 1);
            m.packet.pjstr(k);
            connection.sendClientMessage(m);
            return;
        }
    }
    client.relationshipManager.member7100({
        member8754: RemoveIgnoreReply.member8751.id,
        member3463: LocalisedText._DELETE_IGNORE_UNKNOWN_PLAYER[client.clientParameters.LANG.value.id]
    });
}

ClientScriptOpCode._ignore_count.execute = (state) => {
    if (client.relationshipManager.member7133() === client.relationshipManager.member7130) {
        state.intStack[state.intStackPointer++] = -2;
    } else if (client.relationshipManager.member7133() === client.relationshipManager.member7131) {
        state.intStack[state.intStackPointer++] = -1;
    } else {
        state.intStack[state.intStackPointer++] = client.relationshipManager.member7121();
    }
};
ClientScriptOpCode._ignore_getnotes.execute = (state) => {
    if (client.relationshipManager.member7133() === client.relationshipManager.member7132) {
        const i = state.intStack[--state.intStackPointer];
        if (i < client.relationshipManager.member7121()) {
            state.objectStack[state.objectStackPointer++] = client.relationshipManager.member7118(i).member7143;
            return;
        }
    }
    state.objectStack[state.objectStackPointer++] = 0;
};
ClientScriptOpCode._ignore_is_temp.execute = (state) => {
    if (client.relationshipManager.member7133() === client.relationshipManager.member7132) {
        const i = state.intStack[--state.intStackPointer];
        if (i < client.relationshipManager.member7121()) {
            state.intStack[state.intStackPointer++] = client.relationshipManager.member7118(i).temp ? 1 : 0;
            return;
        }
    }
    state.intStack[state.intStackPointer++] = 0;
};
ClientScriptOpCode._ignore_getname_unfiltered.execute = (state) => {
    if (client.relationshipManager.member7133() === client.relationshipManager.member7132) {
        const i = state.intStack[--state.intStackPointer];
        if (i < client.relationshipManager.member7121()) {
            state.objectStack[state.objectStackPointer++] = client.relationshipManager.member7118(i).name;
            return;
        }
    }
    state.objectStack[state.objectStackPointer++] = '';
};
ClientScriptOpCode._ignore_getslotfromname.execute = (state) => {
    let i = state.popString();
    if (i.indexOf(StringTools.member3695(0)) === 0 || i.indexOf(StringTools.member3695(1)) === 0) {
        i = i.slice(7, i.length);
    }
    state.intStack[state.intStackPointer++] = b(i);
};
function b(k: string) {
    const j = client.relationshipManager.member7092();
    const m = StringTools.toBaseDisplayName(k, j);
    if (m === null) {
        return -1;
    }
    for (let i = 0; i < client.relationshipManager.member7121(); i++) {
        if (client.relationshipManager.member7140(client.relationshipManager.member7118(i).name, k)) {
            return i;
        }
    }
    return -1;
}
ClientScriptOpCode._ignore_setnotes.execute = (state) => {
    state.objectStackPointer -= 2;
    const j = state.stringAt(state.objectStackPointer);
    let i = state.stringAt(state.objectStackPointer + 1);
    const connection = client.connectionManager.getConnection();
    const k = connection.createGameMessage(ClientProt.IGNORE_SETNOTES);
    if (i.length > 30) {
        i = i.substring(0, 30);
    }
    k.packet.p1(Packet.sizejstr(j) + Packet.sizejstr(i));
    k.packet.pjstr(i);
    k.packet.pjstr(j);
    connection.sendClientMessage(k);
};
