// 858 bootstrap.dh (module 652)
import { ClientScriptOpCode } from '../../../game/runetek5/script/ClientScriptOpCode';
import { ChatType } from '../../../game/shared/framework/chat/ChatType';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
import { TimeFormatter } from '../../../game/runetek5/time/TimeFormatter';
import { LocalisedText } from '../../../core/stringtools/LocalisedText';
import { Packet } from '../../../bytepacking/Packet';
import { Js5ConfigGroup } from '../../../game/runetek5/config/Js5ConfigGroup';
import { QuickChatPhrase } from '../../../game/runetek5/config/quickchatphrasetype/QuickChatPhrase';
export const Chat = {} as { init: typeof c; member9619: typeof m; member9624: typeof j; member9625: typeof g; member9626: typeof e };
let client;
let h = 0;
const c = function (n) {
    client = n;
    h = client.clientParameters.LANG.value.id;
};
Chat.init = c;
ClientScriptOpCode._chat_playername.execute = function (state) {
    const userDetails = client.getUserDetails();
    const n = userDetails !== undefined ? userDetails.getPlayer() : undefined;
    state.objectStack[state.objectStackPointer++] =
        n !== undefined ? n.member7674(true) : userDetails !== undefined ? userDetails.getDisplayName() || '' : '';
};
ClientScriptOpCode._mes.execute = function (state) {
    const n = state.objectStack[--state.objectStackPointer];
    client.chatHistory.addGameMessage(n);
};
ClientScriptOpCode._mes_typed.execute = function (state) {
    state.intStackPointer -= 2;
    const r = state.intStack[state.intStackPointer];
    const n = state.intStack[state.intStackPointer + 1];
    const o = state.objectStack[--state.objectStackPointer];
    if (r === ChatType.CONSOLE) {
        client.console.addMessage(o);
    } else if (r === ChatType.CONSOLEAUTOFILL) {
        client.console.member9618(o);
    } else {
        client.chatHistory.addChat(r, n, '', '', '', o);
    }
};
ClientScriptOpCode._chat_getfilter_public.execute = function (state) {
    state.intStack[state.intStackPointer++] = client.chatHistory.getPublicChatFilter();
};
ClientScriptOpCode._chat_getfilter_trade.execute = function (state) {
    state.intStack[state.intStackPointer++] = client.chatHistory.getTradeChatFilter();
};
ClientScriptOpCode._chat_getfilter_private.execute = function (state) {
    state.intStack[state.intStackPointer++] = client.relationshipManager.member7135();
};
ClientScriptOpCode._chat_setfilter.execute = function (state) {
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
ClientScriptOpCode._chat_gethistory_bytypeandline.execute = function (state) {
    state.intStackPointer -= 2;
    const q = state.intStack[state.intStackPointer];
    const r = state.intStack[state.intStackPointer + 1];
    const n = client.chatHistory.member7073(q, r);
    if (n !== undefined) {
        state.intStack[state.intStackPointer++] = n.getID();
        state.objectStack[state.objectStackPointer++] = TimeFormatter.member9346(n.member2775());
        state.intStack[state.intStackPointer++] = n.getFlags();
        state.objectStack[state.objectStackPointer++] = n.member2777() !== undefined ? n.member2777() : '';
        state.objectStack[state.objectStackPointer++] = n.member2778() !== undefined ? n.member2778() : '';
        state.objectStack[state.objectStackPointer++] = n.member2779() !== undefined ? n.member2779() : '';
        state.objectStack[state.objectStackPointer++] = n.getClanName() !== undefined ? n.getClanName() : '';
        state.intStack[state.intStackPointer++] = n.member2781();
        state.objectStack[state.objectStackPointer++] = n.member2782() !== undefined ? n.member2782() : '';
        state.intStack[state.intStackPointer++] = n.member2783() !== undefined ? n.member2783().serialID : -1;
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
ClientScriptOpCode._chat_gethistory_byuid.execute = function (state) {
    state.intStackPointer -= 1;
    const o = state.intStack[state.intStackPointer];
    const message = client.chatHistory.getMessage(o);
    if (message !== undefined) {
        state.intStack[state.intStackPointer++] = message.member2776();
        state.objectStack[state.objectStackPointer++] = TimeFormatter.member9346(message.member2775());
        state.intStack[state.intStackPointer++] = message.getFlags();
        state.objectStack[state.objectStackPointer++] = message.member2777() !== undefined ? message.member2777() : '';
        state.objectStack[state.objectStackPointer++] = message.member2778() !== undefined ? message.member2778() : '';
        state.objectStack[state.objectStackPointer++] = message.member2779() !== undefined ? message.member2779() : '';
        state.objectStack[state.objectStackPointer++] = message.getClanName() !== undefined ? message.getClanName() : '';
        state.intStack[state.intStackPointer++] = message.member2781();
        state.objectStack[state.objectStackPointer++] = message.member2782() !== undefined ? message.member2782() : '';
        state.intStack[state.intStackPointer++] = message.member2783() !== undefined ? message.member2783().serialID : -1;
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
ClientScriptOpCode._chat_gethistorylength.execute = function (state) {
    state.intStackPointer--;
    const uid = state.intStack[state.intStackPointer];
    state.intStack[state.intStackPointer++] = client.chatHistory.getHistoryLength(uid);
};
ClientScriptOpCode._chat_getnextuid.execute = function (state) {
    state.intStackPointer--;
    const n = state.intStack[state.intStackPointer];
    state.intStack[state.intStackPointer++] = client.chatHistory.getNextUID(n);
};
ClientScriptOpCode._chat_getprevuid.execute = function (state) {
    state.intStackPointer--;
    const n = state.intStack[state.intStackPointer];
    state.intStack[state.intStackPointer++] = client.chatHistory.getPrevUID(n);
};
ClientScriptOpCode._chat_setmode.execute = function (state) {
    const n = state.intStack[--state.intStackPointer];
    m(n);
};
var m = function (mode) {
    const connection = client.connectionManager.getConnection();
    const o = connection.createGameMessage(ClientProt.CHAT_SETMODE);
    o.packet.p1(mode);
    connection.sendClientMessage(o);
};
Chat.member9619 = m;
ClientScriptOpCode._chat_sendpublic.execute = function (state) {
    if (!client.wordPack.ready()) {
        return true;
    }
    const message = state.objectStack[--state.objectStackPointer];
    j(message);
};
var j = function (v) {
    const userDetails = client.getUserDetails();
    if (
        userDetails !== undefined &&
        userDetails.member7909() === 0 &&
        ((userDetails.member8058() && !userDetails.member8064()) || client.getServerDetails().isMapQuickchat())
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
};
Chat.member9624 = j;
const k = [
    LocalisedText.member6856[h],
    LocalisedText.member6857[h],
    LocalisedText.member6858[h],
    LocalisedText.member6859[h],
    LocalisedText.member6860[h],
    LocalisedText.member6861[h],
    LocalisedText.member6862[h],
    LocalisedText.member6863[h],
    LocalisedText.member6864[h],
    LocalisedText.member6865[h],
    LocalisedText.member6866[h],
    LocalisedText.member6867[h]
];
const i = [
    LocalisedText.member6868[h],
    LocalisedText.member6869[h],
    LocalisedText.member6870[h],
    LocalisedText.member6871[h],
    LocalisedText.member6872[h]
];
var b = function (s) {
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
            for (var n = 0; n < k.length; n++) {
                if (o === k[n]) {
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
                for (var n = 0; n < i.length; n++) {
                    if (o === i[n]) {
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
};
ClientScriptOpCode._chat_sendprivate.execute = function (state) {
    if (!client.wordPack.ready()) {
        return true;
    }
    const q = state.objectStack[--state.objectStackPointer];
    const n = state.objectStack[--state.objectStackPointer];
    g(n, q);
};
var g = function (r, t) {
    const userDetails = client.getUserDetails();
    if (
        userDetails !== undefined &&
        userDetails.member7909() === 0 &&
        ((userDetails.member8058() && !userDetails.member8064()) || client.getServerDetails().isMapQuickchat())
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
};
Chat.member9625 = g;
ClientScriptOpCode._chat_sendabusereport.execute = function (state) {
    state.objectStackPointer -= 2;
    const n = state.objectStack[state.objectStackPointer];
    const s = state.objectStack[state.objectStackPointer + 1];
    state.intStackPointer -= 2;
    const q = state.intStack[state.intStackPointer];
    const r = state.intStack[state.intStackPointer + 1];
    e(n, s, q, r);
};
var e = function (o, t, r, s) {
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
};
Chat.member9626 = e;
ClientScriptOpCode._activechatphrase_prepare.execute = function (state) {
    const q = state.intStack[--state.intStackPointer];
    const configType = client.configProvider.getConfigType(Js5ConfigGroup.CHATPHRASETYPE.groupId, q);
    if (configType === null) {
        state.intStackPointer++;
        return true;
    }
    state.activeChatPhrase = QuickChatPhrase({
        member8471: q,
        member8472: configType,
        member8473: new Array(configType.member8607())
    });
};
ClientScriptOpCode._activechatphrase_sendprivate.execute = function (state) {
    const q = state.objectStack[--state.objectStackPointer];
    const connection = client.connectionManager.getConnection();
    const message = connection.createGameMessage(ClientProt.MESSAGE_QUICKCHAT_PRIVATE);
    message.packet.p1(0);
    const pos = message.packet.getPos();
    message.packet.pjstr(q);
    message.packet.p2(state.activeChatPhrase.member8467());
    state.activeChatPhrase.member8468().member8615(message.packet, state.activeChatPhrase.member8469());
    message.packet.psize1(message.packet.getPos() - pos);
    connection.sendClientMessage(message);
};
ClientScriptOpCode._activechatphrase_send.execute = function (state) {
    const n = state.intStack[--state.intStackPointer];
    const connection = client.connectionManager.getConnection();
    const message = connection.createGameMessage(ClientProt.MESSAGE_QUICKCHAT_PUBLIC);
    message.packet.p1(0);
    const start = message.packet.getPos();
    message.packet.p1(n);
    message.packet.p2(state.activeChatPhrase.member8467());
    state.activeChatPhrase.member8468().member8615(message.packet, state.activeChatPhrase.member8469());
    message.packet.psize1(message.packet.getPos() - start);
    connection.sendClientMessage(message);
};
ClientScriptOpCode._activechatphrase_setdynamicint.execute = function (state) {
    state.intStackPointer -= 2;
    const message = state.intStack[state.intStackPointer];
    const q = state.intStack[state.intStackPointer + 1];
    state.activeChatPhrase.setDynamicValue(message, q);
};
ClientScriptOpCode._activechatphrase_setdynamicobj.execute = function (state) {
    state.intStackPointer -= 2;
    const o = state.intStack[state.intStackPointer];
    const q = state.intStack[state.intStackPointer + 1];
    state.activeChatPhrase.setDynamicValue(o, q);
};
ClientScriptOpCode._chatcat_findphrasebyshortcut.execute = function (state) {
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
ClientScriptOpCode._chatcat_findsubcatbyshortcut.execute = function (state) {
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
ClientScriptOpCode._chatcat_getdesc.execute = function (state) {
    const q = state.intStack[--state.intStackPointer];
    const configType = client.configProvider.getConfigType(Js5ConfigGroup.CHATCATTYPE.groupId, q);
    if (configType === null) {
        state.intStackPointer++;
        return true;
    }
    state.objectStack[state.objectStackPointer++] = configType.member8625();
};
ClientScriptOpCode._chatcat_getphrase.execute = function (state) {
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
ClientScriptOpCode._chatcat_getphrasecount.execute = function (state) {
    const q = state.intStack[--state.intStackPointer];
    const configType = client.configProvider.getConfigType(Js5ConfigGroup.CHATCATTYPE.groupId, q);
    if (configType === null) {
        state.intStackPointer++;
        return true;
    }
    state.intStack[state.intStackPointer++] = configType.member8630();
};
ClientScriptOpCode._chatcat_getphraseshortcut.execute = function (state) {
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
ClientScriptOpCode._chatcat_getsubcat.execute = function (state) {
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
ClientScriptOpCode._chatcat_getsubcatcount.execute = function (state) {
    const q = state.intStack[--state.intStackPointer];
    const configType = client.configProvider.getConfigType(Js5ConfigGroup.CHATCATTYPE.groupId, q);
    if (configType === null) {
        state.intStackPointer++;
        return true;
    }
    state.intStack[state.intStackPointer++] = configType.member8631();
};
ClientScriptOpCode._chatcat_getsubcatshortcut.execute = function (state) {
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
ClientScriptOpCode._chatphrase_find.execute = function (state) {
    const q = state.objectStack[--state.objectStackPointer];
    const n = state.intStack[--state.intStackPointer] === 1;
    if (!client.configProvider.getChatPhraseTypeList().member9628()) {
        state.intStackPointer++;
        state.objectStackPointer++;
        return true;
    }
    client.quickChatManager.member9630(q, n);
    state.intStack[state.intStackPointer++] = client.quickChatManager.member9631();
};
ClientScriptOpCode._chatphrase_findnext.execute = function (state) {
    state.intStack[state.intStackPointer++] = client.quickChatManager.member9632();
};
ClientScriptOpCode._chatphrase_findrestart.execute = function (state) {
    client.quickChatManager.member9633();
};
ClientScriptOpCode._chatphrase_getautoresponse.execute = function (state) {
    state.intStackPointer -= 2;
    const s = state.intStack[state.intStackPointer];
    const r = state.intStack[state.intStackPointer + 1];
    const configType = client.configProvider.getConfigType(Js5ConfigGroup.CHATPHRASETYPE.groupId, s);
    if (configType === null) {
        state.intStackPointer += 2;
        return true;
    }
    const o = configType.member8610(r);
    if (o < 0) {
        throw new Error('1660 ');
    }
    state.intStack[state.intStackPointer++] = o;
};
ClientScriptOpCode._chatphrase_getautoresponsecount.execute = function (state) {
    const q = state.intStack[--state.intStackPointer];
    const configType = client.configProvider.getConfigType(Js5ConfigGroup.CHATPHRASETYPE.groupId, q);
    if (configType === null) {
        state.intStackPointer++;
        return true;
    }
    state.intStack[state.intStackPointer++] = configType.member8611();
};
ClientScriptOpCode._chatphrase_getdynamiccommand.execute = function (state) {
    state.intStackPointer -= 2;
    const r = state.intStack[state.intStackPointer];
    const q = state.intStack[state.intStackPointer + 1];
    const configType = client.configProvider.getConfigType(Js5ConfigGroup.CHATPHRASETYPE.groupId, r);
    if (configType === null) {
        state.intStackPointer += 2;
        return true;
    }
    const s = configType.member8608(q);
    if (s === undefined) {
        throw new Error('1661 ');
    }
    state.intStack[state.intStackPointer++] = s.id;
};
ClientScriptOpCode._chatphrase_getdynamiccommandcount.execute = function (state) {
    const q = state.intStack[--state.intStackPointer];
    const configType = client.configProvider.getConfigType(Js5ConfigGroup.CHATPHRASETYPE.groupId, q);
    if (configType === null) {
        state.intStackPointer++;
        return true;
    }
    state.intStack[state.intStackPointer++] = configType.member8607();
};
ClientScriptOpCode._chatphrase_getdynamiccommandparam_enum.execute = function (state) {
    state.intStackPointer -= 3;
    const s = state.intStack[state.intStackPointer];
    const o = state.intStack[state.intStackPointer + 1];
    const r = state.intStack[state.intStackPointer + 2];
    const configType = client.configProvider.getConfigType(Js5ConfigGroup.CHATPHRASETYPE.groupId, s);
    if (configType === null) {
        state.intStackPointer += 3;
        return true;
    }
    const t = configType.member8608(o);
    if (t === undefined) {
        throw new Error('1662 ');
    }
    if (t.id !== 0) {
        throw new Error('1663 ' + t.id);
    }
    state.intStack[state.intStackPointer++] = configType.member8609(o, r);
};
ClientScriptOpCode._chatphrase_gettext.execute = function (state) {
    const q = state.intStack[--state.intStackPointer];
    const configType = client.configProvider.getConfigType(Js5ConfigGroup.CHATPHRASETYPE.groupId, q);
    if (configType === null) {
        state.intStackPointer++;
        return true;
    }
    state.objectStack[state.objectStackPointer++] = configType.member8614();
};
ClientScriptOpCode._emoji_add.execute = function (state) {
    state.intStackPointer -= 2;
};
ClientScriptOpCode._emoji_remove.execute = function (state) {
    --state.intStackPointer;
};
ClientScriptOpCode._emoji_removeall.execute = function (state) {};
ClientScriptOpCode._emoji_substitute.execute = function (state) {};
ClientScriptOpCode._emoji_enable_auto_chatline.execute = function (state) {
    --state.intStackPointer;
};
