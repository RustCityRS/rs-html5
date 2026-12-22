// 858 bootstrap.um (module 557)
import { ClientScriptOpCode } from '../../../game/runetek5/script/ClientScriptOpCode';
import { StringTools } from '../../../core/stringtools/StringTools';
import { LocalisedText } from '../../../core/stringtools/LocalisedText';
import { ChatType } from '../../../game/shared/framework/chat/ChatType';
import { AddIgnoreReply } from '../../logic/social/AddIgnoreReply';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
import { RemoveIgnoreReply } from '../../logic/social/RemoveIgnoreReply';
import { Packet } from '../../../bytepacking/Packet';
export const Ignores = {} as { init: typeof h; member8755: typeof e; member8756: typeof c };
let g;
let client;
const h = function (j, i) {
    client = j;
    g = i;
};
Ignores.init = h;
ClientScriptOpCode._ignore_getname.execute = function (state) {
    const j = state.intStack[--state.intStackPointer];
    if (g.member7133() === g.member7132 && j < g.member7121()) {
        const i = g.member7118(j);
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
ClientScriptOpCode._ignore_test.execute = function (state) {
    let i = state.objectStack[--state.objectStackPointer];
    if (i.indexOf(StringTools.member3695(0)) === 0 || i.indexOf(StringTools.member3695(1)) === 0) {
        i = i.slice(7, i.length);
    }
    state.intStack[state.intStackPointer++] = b(i) !== -1 ? 1 : 0;
};
ClientScriptOpCode._ignore_add.execute = function (state) {
    const i = state.objectStack[--state.objectStackPointer];
    return e(i, false);
};
ClientScriptOpCode._ignore_add_temp.execute = function (state) {
    const i = state.objectStack[--state.objectStackPointer];
    return e(i, true);
};
var e = function (j, n) {
    if (j === undefined) {
        return;
    }
    if (g.member7121() >= g.member7122) {
        const i = client.getUserDetails().isPlayerMember()
            ? LocalisedText.member6847[client.clientParameters.LANG.value.id]
            : LocalisedText.member6846[client.clientParameters.LANG.value.id];
        client.chatHistory.addChat(ChatType.ENGINE, 0, '', '', '', i);
        client.relationshipManager.member7098({
            member8754: AddIgnoreReply.member8752.id,
            member3463: i
        });
        return;
    }
    const m = StringTools.toBaseDisplayName(j, g.member7092());
    if (m === null) {
        return;
    }
    if (g.member7140(client.getUserDetails().getDisplayName(), j)) {
        client.chatHistory.addChat(ChatType.ENGINE, 0, '', '', '', LocalisedText.member6850[client.clientParameters.LANG.value.id]);
        client.relationshipManager.member7098({
            member8754: AddIgnoreReply.member6104.id,
            member3463: LocalisedText.member6850[client.clientParameters.LANG.value.id]
        });
        return;
    }
    if (g.member7125(j)) {
        client.chatHistory.addChat(
            ChatType.ENGINE,
            0,
            '',
            '',
            '',
            j.concat(LocalisedText.member6848[client.clientParameters.LANG.value.id])
        );
        client.relationshipManager.member7098({
            member8754: AddIgnoreReply.member6105.id,
            member3463: j.concat(LocalisedText.member6848[client.clientParameters.LANG.value.id])
        });
        return;
    }
    if (g.member7115(j)) {
        client.chatHistory.addChat(
            ChatType.ENGINE,
            0,
            '',
            '',
            '',
            LocalisedText.member6854[client.clientParameters.LANG.value.id].concat(
                j,
                LocalisedText.member6855[client.clientParameters.LANG.value.id]
            )
        );
        client.relationshipManager.member7098({
            member8754: AddIgnoreReply.member8753.id,
            member3463: LocalisedText.member6854[client.clientParameters.LANG.value.id].concat(
                j,
                LocalisedText.member6855[client.clientParameters.LANG.value.id]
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
};
Ignores.member8755 = e;
ClientScriptOpCode._ignore_del.execute = function (state) {
    const i = state.objectStack[--state.objectStackPointer];
    c(i);
};
var c = function (k) {
    const j = g.member7092();
    if (k === null) {
        client.relationshipManager.member7100({
            member8754: RemoveIgnoreReply.member6721.id,
            member3463: LocalisedText.member6737[client.clientParameters.LANG.value.id]
        });
        return;
    }
    const n = StringTools.toBaseDisplayName(k, j);
    if (n === null) {
        client.relationshipManager.member7100({
            member8754: RemoveIgnoreReply.member6721.id,
            member3463: LocalisedText.member6737[client.clientParameters.LANG.value.id]
        });
        return;
    }
    for (let i = 0; i < g.member7121(); i++) {
        if (g.member7140(k, g.member7118(i).name)) {
            g.member7120(i);
            client.transmissionManager.member7144();
            g.member7138();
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
        member3463: LocalisedText.member6737[client.clientParameters.LANG.value.id]
    });
};
Ignores.member8756 = c;
ClientScriptOpCode._ignore_count.execute = function (state) {
    if (g.member7133() === g.member7130) {
        state.intStack[state.intStackPointer++] = -2;
    } else if (g.member7133() === g.member7131) {
        state.intStack[state.intStackPointer++] = -1;
    } else {
        state.intStack[state.intStackPointer++] = g.member7121();
    }
};
ClientScriptOpCode._ignore_getnotes.execute = function (state) {
    if (g.member7133() === g.member7132) {
        const i = state.intStack[--state.intStackPointer];
        if (i < g.member7121()) {
            state.objectStack[state.objectStackPointer++] = g.member7118(i).member7143;
            return;
        }
    }
    state.objectStack[state.objectStackPointer++] = 0;
};
ClientScriptOpCode._ignore_is_temp.execute = function (state) {
    if (g.member7133() === g.member7132) {
        const i = state.intStack[--state.intStackPointer];
        if (i < g.member7121()) {
            state.intStack[state.intStackPointer++] = g.member7118(i).temp;
            return;
        }
    }
    state.intStack[state.intStackPointer++] = 0;
};
ClientScriptOpCode._ignore_getname_unfiltered.execute = function (state) {
    if (g.member7133() === g.member7132) {
        const i = state.intStack[--state.intStackPointer];
        if (i < g.member7121()) {
            state.objectStack[state.objectStackPointer++] = g.member7118(i).name;
            return;
        }
    }
    state.objectStack[state.objectStackPointer++] = '';
};
ClientScriptOpCode._ignore_getslotfromname.execute = function (state) {
    let i = state.objectStack[--state.objectStackPointer];
    if (i.indexOf(StringTools.member3695(0)) === 0 || i.indexOf(StringTools.member3695(1)) === 0) {
        i = i.slice(7, i.length);
    }
    state.intStack[state.intStackPointer++] = b(i);
};
var b = function (k) {
    const j = g.member7092();
    const m = StringTools.toBaseDisplayName(k, j);
    if (m === null) {
        return -1;
    }
    for (let i = 0; i < g.member7121(); i++) {
        if (g.member7140(g.member7118(i).name, k)) {
            return i;
        }
    }
    return -1;
};
ClientScriptOpCode._ignore_setnotes.execute = function (state) {
    state.objectStackPointer -= 2;
    const j = state.objectStack[state.objectStackPointer];
    let i = state.objectStack[state.objectStackPointer + 1];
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
