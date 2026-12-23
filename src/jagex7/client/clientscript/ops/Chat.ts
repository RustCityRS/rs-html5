// 858 bootstrap.dh (module 652)
import { client } from '../ScriptContext';
import { ClientScriptOpCode } from '../../../game/runetek5/script/ClientScriptOpCode';
import { ChatType } from '../../../game/shared/framework/chat/ChatType';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
import { TimeFormatter } from '../../../game/runetek5/time/TimeFormatter';
import { LocalisedText } from '../../../core/stringtools/LocalisedText';
import { Packet } from '../../../bytepacking/Packet';
import { Js5ConfigGroup } from '../../../game/runetek5/config/Js5ConfigGroup';
import { QuickChatPhrase } from '../../../game/runetek5/config/quickchatphrasetype/QuickChatPhrase';

export const Chat = {
    member9619: m,
    member9624: j,
    member9625: g,
    member9626: e
};

ClientScriptOpCode._chat_playername.execute = (state) => {
    const userDetails = client.getUserDetails();
    const n = userDetails !== undefined ? userDetails.getPlayer() : undefined;
    state.objectStack[state.objectStackPointer++] =
        n !== undefined ? n.member7674(true) : userDetails !== undefined ? userDetails.getDisplayName() || '' : '';
};
ClientScriptOpCode._mes.execute = (state) => {
    const n = state.popString();
    client.chatHistory.addGameMessage(n);
};
ClientScriptOpCode._mes_typed.execute = (state) => {
    state.intStackPointer -= 2;
    const r = state.intStack[state.intStackPointer];
    const n = state.intStack[state.intStackPointer + 1];
    const o = state.popString();
    if (r === ChatType.CONSOLE) {
        client.console.addMessage(o);
    } else if (r === ChatType.CONSOLEAUTOFILL) {
        client.console.member9618(o);
    } else {
        client.chatHistory.addChat(r, n, '', '', '', o);
    }
};
ClientScriptOpCode._chat_getfilter_public.execute = (state) => {
    state.intStack[state.intStackPointer++] = client.chatHistory.getPublicChatFilter();
};
ClientScriptOpCode._chat_getfilter_trade.execute = (state) => {
    state.intStack[state.intStackPointer++] = client.chatHistory.getTradeChatFilter();
};
ClientScriptOpCode._chat_getfilter_private.execute = (state) => {
    state.intStack[state.intStackPointer++] = client.relationshipManager.member7135();
};
ClientScriptOpCode._chat_setfilter.execute = (state) => {
    const tradeChatFilter = state.intStack[--state.intStackPointer];
    const privateChatFilter = state.intStack[--state.intStackPointer];
    const o = state.intStack[--state.intStackPointer];
    client.chatHistory.setPublicChatFilter(o);
    client.relationshipManager.setPrivateChatFilter(privateChatFilter);
    client.chatHistory.setTradeChatFilter(tradeChatFilter);
    const connection = client.connectionManager.getConnection();
    const message = connection.createGameMessage(ClientProt.SET_CHATFILTERSETTINGS);
    message.packet.p1(o);
    message.packet.p1(privateChatFilter);
    message.packet.p1(tradeChatFilter);
    connection.sendClientMessage(message);
};
ClientScriptOpCode._chat_gethistory_bytypeandline.execute = (state) => {
    state.intStackPointer -= 2;
    const type = state.intStack[state.intStackPointer];
    const index = state.intStack[state.intStackPointer + 1];
    const message = client.chatHistory.getByTypeAndLine(type, index);
    if (message !== undefined) {
        state.intStack[state.intStackPointer++] = message.getID();
        state.objectStack[state.objectStackPointer++] = TimeFormatter.formatTime(message.getTime());
        state.intStack[state.intStackPointer++] = message.getFlags();
        state.objectStack[state.objectStackPointer++] = message.getName() !== undefined ? message.getName() : '';
        state.objectStack[state.objectStackPointer++] = message.getNameUnfiltered() !== undefined ? message.getNameUnfiltered() : '';
        state.objectStack[state.objectStackPointer++] = message.getNameSimple() !== undefined ? message.getNameSimple() : '';
        state.objectStack[state.objectStackPointer++] = message.getClanName() !== undefined ? message.getClanName() : '';
        state.intStack[state.intStackPointer++] = message.getPhraseId();
        state.objectStack[state.objectStackPointer++] = message.getMessage() !== undefined ? message.getMessage() : '';
        state.intStack[state.intStackPointer++] = message.getCrown() !== undefined ? message.getCrown().serialID : -1;
    } else {
        state.intStack[state.intStackPointer++] = -1;
        state.objectStack[state.objectStackPointer++] = '';
        state.intStack[state.intStackPointer++] = 0;
        state.objectStack[state.objectStackPointer++] = '';
        state.objectStack[state.objectStackPointer++] = '';
        state.objectStack[state.objectStackPointer++] = '';
        state.objectStack[state.objectStackPointer++] = '';
        state.intStack[state.intStackPointer++] = 0;
        state.objectStack[state.objectStackPointer++] = '';
        state.intStack[state.intStackPointer++] = -1;
    }
};
ClientScriptOpCode._chat_gethistory_byuid.execute = (state) => {
    state.intStackPointer -= 1;
    const uid = state.intStack[state.intStackPointer];
    const message = client.chatHistory.getMessage(uid);
    if (message !== undefined) {
        state.intStack[state.intStackPointer++] = message.getType();
        state.objectStack[state.objectStackPointer++] = TimeFormatter.formatTime(message.getTime());
        state.intStack[state.intStackPointer++] = message.getFlags();
        state.objectStack[state.objectStackPointer++] = message.getName() !== undefined ? message.getName() : '';
        state.objectStack[state.objectStackPointer++] = message.getNameUnfiltered() !== undefined ? message.getNameUnfiltered() : '';
        state.objectStack[state.objectStackPointer++] = message.getNameSimple() !== undefined ? message.getNameSimple() : '';
        state.objectStack[state.objectStackPointer++] = message.getClanName() !== undefined ? message.getClanName() : '';
        state.intStack[state.intStackPointer++] = message.getPhraseId();
        state.objectStack[state.objectStackPointer++] = message.getMessage() !== undefined ? message.getMessage() : '';
        state.intStack[state.intStackPointer++] = message.getCrown() !== undefined ? message.getCrown().serialID : -1;
    } else {
        state.intStack[state.intStackPointer++] = -1;
        state.objectStack[state.objectStackPointer++] = '';
        state.intStack[state.intStackPointer++] = 0;
        state.objectStack[state.objectStackPointer++] = '';
        state.objectStack[state.objectStackPointer++] = '';
        state.objectStack[state.objectStackPointer++] = '';
        state.objectStack[state.objectStackPointer++] = '';
        state.intStack[state.intStackPointer++] = 0;
        state.objectStack[state.objectStackPointer++] = '';
        state.intStack[state.intStackPointer++] = -1;
    }
};
ClientScriptOpCode._chat_gethistorylength.execute = (state) => {
    state.intStackPointer--;
    const uid = state.intStack[state.intStackPointer];
    state.intStack[state.intStackPointer++] = client.chatHistory.getHistoryLength(uid);
};
ClientScriptOpCode._chat_getnextuid.execute = (state) => {
    state.intStackPointer--;
    const n = state.intStack[state.intStackPointer];
    state.intStack[state.intStackPointer++] = client.chatHistory.getNextUID(n);
};
ClientScriptOpCode._chat_getprevuid.execute = (state) => {
    state.intStackPointer--;
    const n = state.intStack[state.intStackPointer];
    state.intStack[state.intStackPointer++] = client.chatHistory.getPrevUID(n);
};
ClientScriptOpCode._chat_setmode.execute = (state) => {
    const n = state.intStack[--state.intStackPointer];
    m(n);
};
function m(mode: number) {
    const connection = client.connectionManager.getConnection();
    const o = connection.createGameMessage(ClientProt.CHAT_SETMODE);
    o.packet.p1(mode);
    connection.sendClientMessage(o);
}

ClientScriptOpCode._chat_sendpublic.execute = (state) => {
    if (!client.wordPack.ready()) {
        return true;
    }
    const message = state.popString();
    j(message);
};
function j(v: string) {
    const userDetails = client.getUserDetails();
    if (
        userDetails !== undefined &&
        userDetails.getStaffModLevel() === 0 &&
        ((userDetails.getUnder13() && !userDetails.getQuickChat()) || client.getServerDetails().isMapQuickchat())
    ) {
        return;
    }
    const u = b(v);
    v = u.member2792;
    const q = u.member9621;
    const n = u.member9622;
    const connection = client.connectionManager.getConnection();
    const o = connection.createGameMessage(ClientProt.MESSAGE_PUBLIC);
    o.packet.p1(0);
    const pos = o.packet.getPos();
    o.packet.p1(q);
    o.packet.p1(n);
    client.wordPack.encode$1(o.packet, v);
    o.packet.psize1(o.packet.getPos() - pos);
    connection.sendClientMessage(o);
}

const chatColours = [
    LocalisedText._CHATCOL0,
    LocalisedText._CHATCOL1,
    LocalisedText._CHATCOL2,
    LocalisedText._CHATCOL3,
    LocalisedText._CHATCOL4,
    LocalisedText._CHATCOL5,
    LocalisedText._CHATCOL6,
    LocalisedText._CHATCOL7,
    LocalisedText._CHATCOL8,
    LocalisedText._CHATCOL9,
    LocalisedText._CHATCOL10,
    LocalisedText._CHATCOL11
];
const chatEffects = [
    LocalisedText._CHATEFFECT1,
    LocalisedText._CHATEFFECT2,
    LocalisedText._CHATEFFECT3,
    LocalisedText._CHATEFFECT4,
    LocalisedText._CHATEFFECT5
];

function b(s: string) {
    const languageId = client.clientParameters.LANG.value.id;
    const q = {
        member2792: s,
        member9621: 0,
        member9622: 0
    };
    let u = 0;
    for (let t = 0; t < s.length; t++) {
        if (s.charAt(t) === ':') {
            let r = false;
            const o = s.slice(u, t + 1).toLowerCase();
            for (let n = 0; n < chatColours.length; n++) {
                if (o === chatColours[n][languageId]) {
                    if (q.member9621 !== 0) {
                        return q;
                    }
                    q.member9621 = n;
                    u = t + 1;
                    q.member2792 = s.slice(u, s.length);
                    r = true;
                }
            }
            if (!r) {
                for (let n = 0; n < chatEffects.length; n++) {
                    if (o === chatEffects[n][languageId]) {
                        if (q.member9622 !== 0) {
                            return q;
                        }
                        q.member9622 = n + 1;
                        u = t + 1;
                        q.member2792 = s.slice(u, s.length);
                        r = true;
                    }
                }
            }
            if (!r) {
                return q;
            }
            if (q.member9622 !== 0 && q.member9621 !== 0) {
                return q;
            }
        }
    }
    return q;
}
ClientScriptOpCode._chat_sendprivate.execute = (state) => {
    if (!client.wordPack.ready()) {
        return true;
    }
    const q = state.popString();
    const n = state.popString();
    g(n, q);
};
function g(r: string, t: string) {
    const userDetails = client.getUserDetails();
    if (
        userDetails !== undefined &&
        userDetails.getStaffModLevel() === 0 &&
        ((userDetails.getUnder13() && !userDetails.getQuickChat()) || client.getServerDetails().isMapQuickchat())
    ) {
        return;
    }
    const connection = client.connectionManager.getConnection();
    const n = connection.createGameMessage(ClientProt.MESSAGE_PRIVATE);
    n.packet.p2(0);
    const pos = n.packet.getPos();
    n.packet.pjstr(r);
    client.wordPack.encode$1(n.packet, t);
    n.packet.psize2(n.packet.getPos() - pos);
    connection.sendClientMessage(n);
}

ClientScriptOpCode._chat_sendabusereport.execute = (state) => {
    state.objectStackPointer -= 2;
    const n = state.stringAt(state.objectStackPointer);
    const s = state.stringAt(state.objectStackPointer + 1);
    state.intStackPointer -= 2;
    const q = state.intStack[state.intStackPointer];
    const r = state.intStack[state.intStackPointer + 1];
    e(n, s, q, r);
};
function e(o: string, t: string, r: number, s: number) {
    if (t === undefined) {
        t = '';
    }
    if (t.length > 80) {
        t = t.substring(0, 80);
    }
    const connection = client.connectionManager.getConnection();
    const message = connection.createGameMessage(ClientProt.SEND_SNAPSHOT);
    message.packet.p1(Packet.sizejstr(o) + 2 + Packet.sizejstr(t));
    message.packet.pjstr(o);
    message.packet.p1(r - 1);
    message.packet.p1(s);
    message.packet.pjstr(t);
    connection.sendClientMessage(message);
}

ClientScriptOpCode._activechatphrase_prepare.execute = (state) => {
    const q = state.intStack[--state.intStackPointer];
    const configType = client.configProvider.getConfigType(Js5ConfigGroup.CHATPHRASETYPE.groupId, q);
    if (configType === null) {
        state.intStackPointer++;
        return true;
    }
    state.activeChatPhrase = new QuickChatPhrase(q, configType);
};
ClientScriptOpCode._activechatphrase_sendprivate.execute = (state) => {
    const q = state.popString();
    const connection = client.connectionManager.getConnection();
    const message = connection.createGameMessage(ClientProt.MESSAGE_QUICKCHAT_PRIVATE);
    message.packet.p1(0);
    const pos = message.packet.getPos();
    message.packet.pjstr(q);
    state.activeChatPhrase.encode(message.packet);
    message.packet.psize1(message.packet.getPos() - pos);
    connection.sendClientMessage(message);
};
ClientScriptOpCode._activechatphrase_send.execute = (state) => {
    const n = state.intStack[--state.intStackPointer];
    const connection = client.connectionManager.getConnection();
    const message = connection.createGameMessage(ClientProt.MESSAGE_QUICKCHAT_PUBLIC);
    message.packet.p1(0);
    const start = message.packet.getPos();
    message.packet.p1(n);
    state.activeChatPhrase.encode(message.packet);
    message.packet.psize1(message.packet.getPos() - start);
    connection.sendClientMessage(message);
};
ClientScriptOpCode._activechatphrase_setdynamicint.execute = (state) => {
    state.intStackPointer -= 2;
    const message = state.intStack[state.intStackPointer];
    const q = state.intStack[state.intStackPointer + 1];
    state.activeChatPhrase.setDynamicValue(message, q);
};
ClientScriptOpCode._activechatphrase_setdynamicobj.execute = (state) => {
    state.intStackPointer -= 2;
    const o = state.intStack[state.intStackPointer];
    const q = state.intStack[state.intStackPointer + 1];
    state.activeChatPhrase.setDynamicValue(o, q);
};
ClientScriptOpCode._chatcat_findphrasebyshortcut.execute = (state) => {
    state.intStackPointer -= 2;
    const r = state.intStack[state.intStackPointer];
    const o = state.intStack[state.intStackPointer + 1];
    if (o === -1) {
        state.intStack[state.intStackPointer++] = -1;
    } else {
        const configType = client.configProvider.getConfigType(Js5ConfigGroup.CHATCATTYPE.groupId, r);
        if (configType === null) {
            state.intStackPointer += 2;
            return true;
        }
        state.intStack[state.intStackPointer++] = configType.member8628(o);
    }
};
ClientScriptOpCode._chatcat_findsubcatbyshortcut.execute = (state) => {
    state.intStackPointer -= 2;
    const r = state.intStack[state.intStackPointer];
    const o = state.intStack[state.intStackPointer + 1];
    if (o === -1) {
        state.intStack[state.intStackPointer++] = -1;
    } else {
        const configType = client.configProvider.getConfigType(Js5ConfigGroup.CHATCATTYPE.groupId, r);
        if (configType === null) {
            state.intStackPointer += 2;
            return true;
        }
        state.intStack[state.intStackPointer++] = configType.member8627(o);
    }
};
ClientScriptOpCode._chatcat_getdesc.execute = (state) => {
    const q = state.intStack[--state.intStackPointer];
    const configType = client.configProvider.getConfigType(Js5ConfigGroup.CHATCATTYPE.groupId, q);
    if (configType === null) {
        state.intStackPointer++;
        return true;
    }
    state.objectStack[state.objectStackPointer++] = configType.member8625();
};
ClientScriptOpCode._chatcat_getphrase.execute = (state) => {
    state.intStackPointer -= 2;
    const r = state.intStack[state.intStackPointer];
    const o = state.intStack[state.intStackPointer + 1];
    const configType = client.configProvider.getConfigType(Js5ConfigGroup.CHATCATTYPE.groupId, r);
    if (configType === null) {
        state.intStackPointer += 2;
        return true;
    }
    state.intStack[state.intStackPointer++] = configType.member8467(o);
};
ClientScriptOpCode._chatcat_getphrasecount.execute = (state) => {
    const q = state.intStack[--state.intStackPointer];
    const configType = client.configProvider.getConfigType(Js5ConfigGroup.CHATCATTYPE.groupId, q);
    if (configType === null) {
        state.intStackPointer++;
        return true;
    }
    state.intStack[state.intStackPointer++] = configType.member8630();
};
ClientScriptOpCode._chatcat_getphraseshortcut.execute = (state) => {
    state.intStackPointer -= 2;
    const r = state.intStack[state.intStackPointer];
    const o = state.intStack[state.intStackPointer + 1];
    const configType = client.configProvider.getConfigType(Js5ConfigGroup.CHATCATTYPE.groupId, r);
    if (configType === null) {
        state.intStackPointer += 2;
        return true;
    }
    state.intStack[state.intStackPointer++] = configType.member8633(o);
};
ClientScriptOpCode._chatcat_getsubcat.execute = (state) => {
    state.intStackPointer -= 2;
    const r = state.intStack[state.intStackPointer];
    const o = state.intStack[state.intStackPointer + 1];
    const configType = client.configProvider.getConfigType(Js5ConfigGroup.CHATCATTYPE.groupId, r);
    if (configType === null) {
        state.intStackPointer += 2;
        return true;
    }
    state.intStack[state.intStackPointer++] = configType.member8626(o);
};
ClientScriptOpCode._chatcat_getsubcatcount.execute = (state) => {
    const q = state.intStack[--state.intStackPointer];
    const configType = client.configProvider.getConfigType(Js5ConfigGroup.CHATCATTYPE.groupId, q);
    if (configType === null) {
        state.intStackPointer++;
        return true;
    }
    state.intStack[state.intStackPointer++] = configType.member8631();
};
ClientScriptOpCode._chatcat_getsubcatshortcut.execute = (state) => {
    state.intStackPointer -= 2;
    const r = state.intStack[state.intStackPointer];
    const o = state.intStack[state.intStackPointer + 1];
    const configType = client.configProvider.getConfigType(Js5ConfigGroup.CHATCATTYPE.groupId, r);
    if (configType === null) {
        state.intStackPointer += 2;
        return true;
    }
    state.intStack[state.intStackPointer++] = configType.member8632(o);
};
ClientScriptOpCode._chatphrase_find.execute = (state) => {
    const q = state.popString();
    const n = state.intStack[--state.intStackPointer] === 1;
    if (!client.configProvider.getChatPhraseTypeList().isSearchReady()) {
        state.intStackPointer++;
        state.objectStackPointer++;
        return true;
    }
    client.quickChatManager.find(q, n);
    state.intStack[state.intStackPointer++] = client.quickChatManager.getResultCount();
};
ClientScriptOpCode._chatphrase_findnext.execute = (state) => {
    state.intStack[state.intStackPointer++] = client.quickChatManager.findNext();
};
ClientScriptOpCode._chatphrase_findrestart.execute = (state) => {
    client.quickChatManager.restartSearch();
};
ClientScriptOpCode._chatphrase_getautoresponse.execute = (state) => {
    state.intStackPointer -= 2;
    const s = state.intStack[state.intStackPointer];
    const r = state.intStack[state.intStackPointer + 1];
    const configType = client.configProvider.getConfigType(Js5ConfigGroup.CHATPHRASETYPE.groupId, s);
    if (configType === null) {
        state.intStackPointer += 2;
        return true;
    }
    const o = configType.getAutoResponse(r);
    if (o < 0) {
        throw new Error('1660 ');
    }
    state.intStack[state.intStackPointer++] = o;
};
ClientScriptOpCode._chatphrase_getautoresponsecount.execute = (state) => {
    const q = state.intStack[--state.intStackPointer];
    const configType = client.configProvider.getConfigType(Js5ConfigGroup.CHATPHRASETYPE.groupId, q);
    if (configType === null) {
        state.intStackPointer++;
        return true;
    }
    state.intStack[state.intStackPointer++] = configType.getAutoResponseCount();
};
ClientScriptOpCode._chatphrase_getdynamiccommand.execute = (state) => {
    state.intStackPointer -= 2;
    const r = state.intStack[state.intStackPointer];
    const q = state.intStack[state.intStackPointer + 1];
    const configType = client.configProvider.getConfigType(Js5ConfigGroup.CHATPHRASETYPE.groupId, r);
    if (configType === null) {
        state.intStackPointer += 2;
        return true;
    }
    const s = configType.getDynamicCommand(q);
    if (s === undefined) {
        throw new Error('1661 ');
    }
    state.intStack[state.intStackPointer++] = s.id;
};
ClientScriptOpCode._chatphrase_getdynamiccommandcount.execute = (state) => {
    const q = state.intStack[--state.intStackPointer];
    const configType = client.configProvider.getConfigType(Js5ConfigGroup.CHATPHRASETYPE.groupId, q);
    if (configType === null) {
        state.intStackPointer++;
        return true;
    }
    state.intStack[state.intStackPointer++] = configType.commandCount();
};
ClientScriptOpCode._chatphrase_getdynamiccommandparam_enum.execute = (state) => {
    state.intStackPointer -= 3;
    const s = state.intStack[state.intStackPointer];
    const o = state.intStack[state.intStackPointer + 1];
    const r = state.intStack[state.intStackPointer + 2];
    const configType = client.configProvider.getConfigType(Js5ConfigGroup.CHATPHRASETYPE.groupId, s);
    if (configType === null) {
        state.intStackPointer += 3;
        return true;
    }
    const t = configType.getDynamicCommand(o);
    if (t === undefined) {
        throw new Error('1662 ');
    }
    if (t.id !== 0) {
        throw new Error('1663 ' + t.id);
    }
    state.intStack[state.intStackPointer++] = configType.getDynamicCommandParameter(o, r);
};
ClientScriptOpCode._chatphrase_gettext.execute = (state) => {
    const q = state.intStack[--state.intStackPointer];
    const configType = client.configProvider.getConfigType(Js5ConfigGroup.CHATPHRASETYPE.groupId, q);
    if (configType === null) {
        state.intStackPointer++;
        return true;
    }
    state.objectStack[state.objectStackPointer++] = configType.getTextDisplay();
};
ClientScriptOpCode._emoji_add.execute = (state) => {
    state.intStackPointer -= 2;
};
ClientScriptOpCode._emoji_remove.execute = (state) => {
    --state.intStackPointer;
};
ClientScriptOpCode._emoji_removeall.execute = (state) => {};
ClientScriptOpCode._emoji_substitute.execute = (state) => {};
ClientScriptOpCode._emoji_enable_auto_chatline.execute = (state) => {
    --state.intStackPointer;
};
