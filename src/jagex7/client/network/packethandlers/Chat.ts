// 858 bootstrap.bfz (module 705)
import { client } from '../PacketContext';
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';
import { ChatCrownType } from '../../../game/shared/framework/chat/ChatCrownType';
import { Js5ConfigGroup } from '../../../game/runetek5/config/Js5ConfigGroup';
import { FontRenderer } from '../../../graphics/runetek7/fonts/FontRenderer';
import { ChatType } from '../../../game/shared/framework/chat/ChatType';
import { StringTools } from '../../../core/stringtools/StringTools';

const d = 32768;
const g = 32767;

ServerProt.MESSAGE_PUBLIC.handler = (packet, size) => {
    if (!client.wordPack.ready()) {
        return true;
    }
    const s = packet.g2();
    const player = client.playerList.getPlayer(s);
    if (player === undefined) {
        return;
    }
    let r = packet.g2();
    const k = (r & d) !== 0;
    const byID = ChatCrownType.getByID(packet.g1());
    let t: string;
    let j: number;
    if (k) {
        r &= g;
        j = packet.g2();
        const configType = client.configProvider.getConfigType(Js5ConfigGroup.CHATPHRASETYPE.groupId, j);
        if (configType === null) {
            return true;
        }
        t = configType.getText(packet);
    } else {
        t = FontRenderer.member3585(client.wordPack.decode(packet));
    }
    if (byID.ignorable) {
        const userDetails = client.getUserDetails();
        if (
            userDetails !== undefined &&
            ((userDetails.getUnder13() && !userDetails.getQuickChat()) || client.getServerDetails().isMapQuickchat())
        ) {
            return;
        }
        if (client.relationshipManager.member7125(player.getUnfilteredName())) {
            return;
        }
    }
    player.showChat(t.trim(), r >> 8, r & 255);
    let o: number;
    if (byID.moderator) {
        o = k ? ChatType.PUBLICQUICKCHAT : ChatType.MODCHAT;
    } else {
        o = k ? ChatType.PUBLICQUICKCHAT : ChatType.PUBLICCHAT;
    }
    if (byID.id !== -1) {
        client.chatHistory.addChat(
            o,
            0,
            StringTools.member3695(byID.id).concat(player.member7674(true)),
            StringTools.member3695(byID.id).concat(player.getDisplayName(false)),
            player.getDisplayName(false),
            t,
            byID,
            undefined,
            j
        );
    } else {
        client.chatHistory.addChat(
            o,
            0,
            player.member7674(true),
            player.getDisplayName(false),
            player.getDisplayName(false),
            t,
            byID,
            undefined,
            j
        );
    }
};
ServerProt.MESSAGE_GAME.handler = (packet, size) => {
    const n = packet.gSmart1or2();
    const k = packet.g4();
    const m = packet.g1();
    let r = '',
        q = r;
    if ((m & 1) != 0) {
        r = packet.gjstr();
        if ((m & 2) != 0) {
            q = packet.gjstr();
        } else {
            q = r;
        }
    }
    const j = packet.gjstr();
    if (n === ChatType.CONSOLE) {
        client.console.addMessage(j);
    } else if (n === ChatType.CONSOLEAUTOFILL) {
        client.console.member9618(j);
    } else {
        if (q !== '' && client.relationshipManager.member7125(q)) {
            return;
        }
        client.chatHistory.addChat(n, k, r, q, r, j);
    }
};
ServerProt.CHAT_FILTER_SETTINGS.handler = (packet, size) => {
    client.chatHistory.setTradeChatFilter(packet.g1_alt2());
    client.chatHistory.setPublicChatFilter(packet.g1_alt1());
};
const MESSAGE_HISTORY_SIZE = 100;
let nextMessageIndex = 0;
const recentMessageIds: number[] = [];
ServerProt.MESSAGE_PRIVATE.handler = (packet, size) => {
    if (!client.wordPack.ready()) {
        return true;
    }
    const j = packet.g1() === 1;
    const y = packet.gjstr();
    let s = y;
    if (j) {
        s = packet.gjstr();
    }
    const t = packet.g2();
    const v = packet.g3();
    const byID = ChatCrownType.getByID(packet.g1());
    const o = t * Math.pow(2, 24) + v;
    for (let n = 0; n < recentMessageIds.length; n++) {
        if (recentMessageIds[n] === o) {
            return;
        }
    }
    if (byID.ignorable) {
        const userDetails = client.getUserDetails();
        if (
            userDetails !== undefined &&
            ((userDetails.getUnder13() && !userDetails.getQuickChat()) || client.getServerDetails().isMapQuickchat())
        ) {
            return;
        }
        if (client.relationshipManager.member7125(s)) {
            return;
        }
    }
    recentMessageIds[nextMessageIndex] = o;
    nextMessageIndex = (nextMessageIndex + 1) % MESSAGE_HISTORY_SIZE;
    const q = FontRenderer.member3585(client.wordPack.decode(packet));
    const k = byID.moderator ? ChatType.MODPRIVATECHAT : ChatType.PRIVATECHAT;
    if (byID.id !== -1) {
        client.chatHistory.addChat(k, 0, StringTools.member3695(byID.id).concat(y), StringTools.member3695(byID.id).concat(s), y, q, byID);
    } else {
        client.chatHistory.addChat(k, 0, y, s, y, q, byID);
    }
};
ServerProt.MESSAGE_PRIVATE_ECHO.handler = (packet, size) => {
    if (!client.wordPack.ready()) {
        return true;
    }
    const j = packet.gjstr();
    const n = FontRenderer.member3585(client.wordPack.decode(packet));
    client.chatHistory.addChat(ChatType.PRIVATECHATOUT, 0, j, j, j, n);
};
ServerProt.MESSAGE_FRIENDCHANNEL.handler = (packet, size) => {
    if (!client.wordPack.ready()) {
        return true;
    }
    const j = packet.g1() === 1;
    const y = packet.gjstr();
    let r = y;
    if (j) {
        r = packet.gjstr();
    }
    const u = packet.gjstr();
    const s = packet.g2();
    const v = packet.g3();
    const byID = ChatCrownType.getByID(packet.g1());
    const n = s * Math.pow(2, 24) + v;
    for (let m = 0; m < recentMessageIds.length; m++) {
        if (recentMessageIds[m] === n) {
            return;
        }
    }
    if (byID.ignorable) {
        const userDetails = client.getUserDetails();
        if (
            userDetails !== undefined &&
            ((userDetails.getUnder13() && !userDetails.getQuickChat()) || client.getServerDetails().isMapQuickchat())
        ) {
            return;
        }
        if (client.relationshipManager.member7125(r)) {
            return;
        }
    }
    recentMessageIds[nextMessageIndex] = n;
    nextMessageIndex = (nextMessageIndex + 1) % MESSAGE_HISTORY_SIZE;
    const o = FontRenderer.member3585(client.wordPack.decode(packet));
    if (byID.id !== -1) {
        client.chatHistory.addChat(
            ChatType.FRIENDSCHAT,
            0,
            StringTools.member3695(byID.id).concat(y),
            StringTools.member3695(byID.id).concat(r),
            y,
            o,
            byID,
            u
        );
    } else {
        client.chatHistory.addChat(ChatType.FRIENDSCHAT, 0, y, r, y, o, byID, u);
    }
};
ServerProt.MESSAGE_CLANCHANNEL.handler = (packet, size) => {
    if (!client.wordPack.ready()) {
        return true;
    }
    const j = packet.g1() === 1;
    const x = packet.gjstr();
    const s = packet.g2();
    const u = packet.g3();
    const byID = ChatCrownType.getByID(packet.g1());
    const o = s * Math.pow(2, 24) + u;
    const y = j ? client.clanManager.getAffinedClanChannel() : client.clanManager.getListenedClanChannel();
    if (y === undefined) {
        return;
    }
    for (let n = 0; n < recentMessageIds.length; n++) {
        if (recentMessageIds[n] === o) {
            return;
        }
    }
    if (byID.ignorable) {
        const userDetails = client.getUserDetails();
        if (
            userDetails !== undefined &&
            ((userDetails.getUnder13() && !userDetails.getQuickChat()) || client.getServerDetails().isMapQuickchat())
        ) {
            return;
        }
        if (client.relationshipManager.member7125(x)) {
            return;
        }
    }
    recentMessageIds[nextMessageIndex] = o;
    nextMessageIndex = (nextMessageIndex + 1) % MESSAGE_HISTORY_SIZE;
    const q = FontRenderer.member3585(client.wordPack.decode(packet));
    const k = j ? ChatType.CLANCHAT : ChatType.CLANGUESTCHAT;
    if (byID.id !== -1) {
        client.chatHistory.addChat(
            k,
            0,
            StringTools.member3695(byID.id).concat(x),
            StringTools.member3695(byID.id).concat(x),
            x,
            q,
            byID,
            y.getClanName()
        );
    } else {
        client.chatHistory.addChat(k, 0, x, x, x, q, byID, y.getClanName());
    }
};
ServerProt.MESSAGE_CLANCHANNEL_SYSTEM.handler = (packet, size) => {
    if (!client.wordPack.ready()) {
        return true;
    }
    const j = packet.g1() === 1;
    const s = packet.g2();
    const t = packet.g3();
    const n = s * Math.pow(2, 24) + t;
    const u = j ? client.clanManager.getAffinedClanChannel() : client.clanManager.getListenedClanChannel();
    if (u === undefined) {
        return;
    }
    for (let o = 0; o < recentMessageIds.length; o++) {
        if (recentMessageIds[o] === n) {
            return;
        }
    }
    recentMessageIds[nextMessageIndex] = n;
    nextMessageIndex = (nextMessageIndex + 1) % MESSAGE_HISTORY_SIZE;
    const q = client.wordPack.decode(packet);
    const k = j ? ChatType.CLANMESSAGE : ChatType.CLANGUESTMESSAGE;
    client.chatHistory.addChat(k, 0, '', '', '', q, undefined, u.getClanName());
};
ServerProt.MESSAGE_PLAYER_GROUP.handler = (packet, size) => {
    if (!client.wordPack.ready()) {
        return true;
    }
    const y = packet.gjstr();
    const s = packet.g2();
    const v = packet.g3();
    const byID = ChatCrownType.getByID(packet.g1());
    const o = s * Math.pow(2, 24) + v;
    const j = packet.g1() === 1;
    const u = client.playerGroupManager.member8327();
    if (u === undefined) {
        return;
    }
    for (let n = 0; n < recentMessageIds.length; n++) {
        if (recentMessageIds[n] === o) {
            return;
        }
    }
    if (byID.ignorable) {
        const userDetails = client.getUserDetails();
        if (
            userDetails !== undefined &&
            ((userDetails.getUnder13() && !userDetails.getQuickChat()) || client.getServerDetails().isMapQuickchat())
        ) {
            return;
        }
        if (client.relationshipManager.member7125(y)) {
            return;
        }
    }
    recentMessageIds[nextMessageIndex] = o;
    nextMessageIndex = (nextMessageIndex + 1) % MESSAGE_HISTORY_SIZE;
    const q = FontRenderer.member3585(client.wordPack.decode(packet));
    const k = j ? ChatType.GROUPCHAT : ChatType.GROUPGUESTCHAT;
    if (byID.id !== -1) {
        client.chatHistory.addChat(
            k,
            0,
            StringTools.member3695(byID.id).concat(y),
            StringTools.member3695(byID.id).concat(y),
            y,
            q,
            byID,
            u.getDisplayName()
        );
    } else {
        client.chatHistory.addChat(k, 0, y, y, y, q, byID, u.getDisplayName());
    }
};
ServerProt.MESSAGE_QUICKCHAT_PRIVATE_ECHO.handler = (packet, size) => {
    const k = packet.gjstr();
    const n = packet.g2();
    const configType = client.configProvider.getConfigType(Js5ConfigGroup.CHATPHRASETYPE.groupId, n);
    if (configType === null) {
        return true;
    }
    const q = configType.getText(packet);
    client.chatHistory.addChat(ChatType.PRIVATEQUICKCHATOUT, 0, k, k, k, q, undefined, undefined, n);
};
ServerProt.MESSAGE_QUICKCHAT_PRIVATE.handler = (packet, size) => {
    const k = packet.g1() === 1;
    const y = packet.gjstr();
    let t = y;
    if (k) {
        t = packet.gjstr();
    }
    const u = packet.g2();
    const x = packet.g3();
    const byID = ChatCrownType.getByID(packet.g1());
    const j = packet.g2();
    const q = u * Math.pow(2, 24) + x;
    for (let o = 0; o < recentMessageIds.length; o++) {
        if (recentMessageIds[o] === q) {
            return;
        }
    }
    if (byID.ignorable && client.relationshipManager.member7125(t)) {
        return;
    }
    const configType = client.configProvider.getConfigType(Js5ConfigGroup.CHATPHRASETYPE.groupId, j);
    if (configType === null) {
        return true;
    }
    recentMessageIds[nextMessageIndex] = q;
    nextMessageIndex = (nextMessageIndex + 1) % MESSAGE_HISTORY_SIZE;
    const r = configType.getText(packet);
    if (byID.id !== -1) {
        client.chatHistory.addChat(
            ChatType.PRIVATEQUICKCHAT,
            0,
            StringTools.member3695(byID.id).concat(y),
            StringTools.member3695(byID.id).concat(t),
            y,
            r,
            byID,
            undefined,
            j
        );
    } else {
        client.chatHistory.addChat(ChatType.PRIVATEQUICKCHAT, 0, y, t, y, r, byID, undefined, j);
    }
};
ServerProt.MESSAGE_QUICKCHAT_FRIENDCHAT.handler = (packet, size) => {
    const k = packet.g1() === 1;
    const z = packet.gjstr();
    let t = z;
    if (k) {
        t = packet.gjstr();
    }
    const y = packet.gjstr();
    const u = packet.g2();
    const x = packet.g3();
    const byID = ChatCrownType.getByID(packet.g1());
    const j = packet.g2();
    const q = u * Math.pow(2, 24) + x;
    for (let o = 0; o < recentMessageIds.length; o++) {
        if (recentMessageIds[o] === q) {
            return;
        }
    }
    if (byID.ignorable && client.relationshipManager.member7125(t)) {
        return;
    }
    const configType = client.configProvider.getConfigType(Js5ConfigGroup.CHATPHRASETYPE.groupId, j);
    if (configType === null) {
        return true;
    }
    recentMessageIds[nextMessageIndex] = q;
    nextMessageIndex = (nextMessageIndex + 1) % MESSAGE_HISTORY_SIZE;
    const r = configType.getText(packet);
    if (byID.id !== -1) {
        client.chatHistory.addChat(
            ChatType.FRIENDSQUICKCHAT,
            0,
            StringTools.member3695(byID.id).concat(z),
            StringTools.member3695(byID.id).concat(t),
            z,
            r,
            byID,
            y,
            j
        );
    } else {
        client.chatHistory.addChat(ChatType.FRIENDSQUICKCHAT, 0, z, t, z, r, byID, y, j);
    }
};
ServerProt.MESSAGE_QUICKCHAT_CLANCHANNEL.handler = (packet, size) => {
    const o = packet.g1() === 1;
    const z = packet.gjstr();
    const u = packet.g2();
    const y = packet.g3();
    const byID = ChatCrownType.getByID(packet.g1());
    const j = packet.g2();
    const A = o ? client.clanManager.getAffinedClanChannel() : client.clanManager.getListenedClanChannel();
    if (A === undefined) {
        return;
    }
    const r = u * Math.pow(2, 24) + y;
    for (let q = 0; q < recentMessageIds.length; q++) {
        if (recentMessageIds[q] === r) {
            return;
        }
    }
    if (byID.ignorable && client.relationshipManager.member7125(z)) {
        return;
    }
    const configType = client.configProvider.getConfigType(Js5ConfigGroup.CHATPHRASETYPE.groupId, j);
    if (configType === null) {
        return true;
    }
    recentMessageIds[nextMessageIndex] = r;
    nextMessageIndex = (nextMessageIndex + 1) % MESSAGE_HISTORY_SIZE;
    const s = configType.getText(packet);
    const m = o ? ChatType.CLANQUICKCHAT : ChatType.CLANGUESTQUICKCHAT;
    const clanName = A.getClanName();
    if (byID.id !== -1) {
        client.chatHistory.addChat(
            m,
            0,
            StringTools.member3695(byID.id).concat(z),
            StringTools.member3695(byID.id).concat(z),
            z,
            s,
            byID,
            clanName,
            j
        );
    } else {
        client.chatHistory.addChat(m, 0, z, z, z, s, byID, clanName, j);
    }
};
ServerProt.MESSAGE_QUICKCHAT_PLAYER_GROUP.handler = (packet, size) => {
    const z = packet.gjstr();
    const u = packet.g2();
    const x = packet.g3();
    const byID = ChatCrownType.getByID(packet.g1());
    const k = packet.g1() === 1;
    const j = packet.g2();
    const y = client.playerGroupManager.member8327();
    if (y === undefined) {
        return;
    }
    const r = u * Math.pow(2, 24) + x;
    for (let q = 0; q < recentMessageIds.length; q++) {
        if (recentMessageIds[q] === r) {
            return;
        }
    }
    if (byID.ignorable && client.relationshipManager.member7125(z)) {
        return;
    }
    const configType = client.configProvider.getConfigType(Js5ConfigGroup.CHATPHRASETYPE.groupId, j);
    if (configType === null) {
        return true;
    }
    recentMessageIds[nextMessageIndex] = r;
    nextMessageIndex = (nextMessageIndex + 1) % MESSAGE_HISTORY_SIZE;
    const s = configType.getText(packet);
    const n = k ? ChatType.GROUPQUICKCHAT : ChatType.GROUPGUESTQUICKCHAT;
    if (byID.id !== -1) {
        client.chatHistory.addChat(
            n,
            0,
            StringTools.member3695(byID.id).concat(z),
            StringTools.member3695(byID.id).concat(z),
            z,
            s,
            byID,
            y.getDisplayName(),
            j
        );
    } else {
        client.chatHistory.addChat(n, 0, z, z, z, s, byID, y.getDisplayName(), j);
    }
};
