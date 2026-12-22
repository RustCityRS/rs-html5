// 858 bootstrap.bgb (module 670)
import { ChatRank } from '../../../game/shared/framework/chat/ChatRank';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
import { Packet } from '../../../bytepacking/Packet';
import { ClanSettings } from '../../logic/clans/ClanSettings';
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';
import { ClanSettingsDelta } from '../../logic/clans/ClanSettingsDelta';
import { ClanChannel } from '../../logic/clans/ClanChannel';
import { ClanChannelDelta } from '../../logic/clans/ClanChannelDelta';
export class ClanManager {
    declare static init: typeof init;
    declare static reset: typeof reset;
    declare static addBannedFromChannel: typeof addBannedFromChannel;
    declare static kickUser: typeof kickUser;
    declare static setMutedFromChannel: typeof setMutedFromChannel;
    static getAffinedClanSettings() {
        return affinedClanSettings;
    }
    static getListenedClanSettings() {
        return listenedClanSettings;
    }
    static getAffinedClanChannel() {
        return affinedClanChannel;
    }
    static member9761(u) {
        b = u;
    }
    static member9762(u) {
        r = u;
    }
    static member9763(u) {
        if (r !== null) {
            r(u);
        }
    }
    static getListenedClanChannel() {
        return listenedClanChannel;
    }
}
let client;
var affinedClanSettings;
var listenedClanSettings;
var affinedClanChannel;
let b = null;
var r = null;
var listenedClanChannel;
const init = function (_client) {
    client = _client;
};
ClanManager.init = init;
const reset = function () {
    affinedClanSettings = undefined;
    listenedClanSettings = undefined;
    affinedClanChannel = undefined;
    listenedClanChannel = undefined;
};
ClanManager.reset = reset;
const addBannedFromChannel = function (x) {
    if (affinedClanChannel === undefined) {
        return;
    }
    if (x < 0 || x >= affinedClanChannel.getUserCount()) {
        return;
    }
    const user = affinedClanChannel.getUser(x);
    if (user.getRank() !== ChatRank.member8395) {
        return;
    }
    const connection = client.connectionManager.getConnection();
    const message = connection.createGameMessage(ClientProt.AFFINEDCLANSETTINGS_ADDBANNED_FROMCHANNEL);
    message.packet.p1(2 + Packet.sizejstr(user.getDisplayName()));
    message.packet.p2(x);
    message.packet.pjstr(user.getDisplayName());
    connection.sendClientMessage(message);
};
ClanManager.addBannedFromChannel = addBannedFromChannel;
const kickUser = function (affined, slot) {
    const channel = affined ? affinedClanChannel : listenedClanChannel;
    if (channel === undefined || slot < 0 || slot >= channel.getUserCount()) {
        return false;
    }
    const user = channel.getUser(slot);
    if (user.getRank() !== ChatRank.member8395) {
        return false;
    }
    const connection = client.connectionManager.getConnection();
    const message = connection.createGameMessage(ClientProt.CLANCHANNEL_KICKUSER);
    message.packet.p1(1 + 2 + Packet.sizejstr(user.getDisplayName()));
    message.packet.p1(affined ? 1 : 0);
    message.packet.p2(slot);
    message.packet.pjstr(user.getDisplayName());
    connection.sendClientMessage(message);
    return true;
};
ClanManager.kickUser = kickUser;
const setMutedFromChannel = function (slot, muted) {
    if (affinedClanChannel === undefined) {
        return;
    }
    if (slot < 0 || slot >= affinedClanChannel.getUserCount()) {
        return;
    }
    const user = affinedClanChannel.getUser(slot);
    const connection = client.connectionManager.getConnection();
    const message = connection.createGameMessage(ClientProt.AFFINEDCLANSETTINGS_SETMUTED_FROMCHANNEL);
    message.packet.p1(3 + Packet.sizejstr(user.getDisplayName()));
    message.packet.p2(slot);
    message.packet.p1(muted ? 1 : 0);
    message.packet.pjstr(user.getDisplayName());
    connection.sendClientMessage(message);
};
ClanManager.setMutedFromChannel = setMutedFromChannel;
var handler = function (packet, length) {
    client.transmissionManager.member9039();
    const affined = packet.g1() === 1;
    if (length === 1) {
        if (affined) {
            affinedClanSettings = undefined;
        } else {
            listenedClanSettings = undefined;
        }
        return;
    }
    if (affined) {
        affinedClanSettings = ClanSettings(packet);
    } else {
        listenedClanSettings = ClanSettings(packet);
    }
};
ServerProt.CLANSETTINGS_FULL.handler = handler;
var handler = function (packet, length) {
    client.transmissionManager.member9039();
    const affined = packet.g1() === 1;
    const delta = ClanSettingsDelta(packet);
    if (affined) {
        delta.applyToClanSettings(affinedClanSettings);
    } else {
        delta.applyToClanSettings(listenedClanSettings);
    }
};
ServerProt.CLANSETTINGS_DELTA.handler = handler;
var handler = function (packet, length) {
    client.transmissionManager.member9041();
    const affined = packet.g1() === 1;
    if (length === 1) {
        if (affined) {
            affinedClanChannel = undefined;
        } else {
            listenedClanChannel = undefined;
        }
        return;
    }
    if (affined) {
        affinedClanChannel = ClanChannel(packet);
        if (b !== null) {
            b();
        }
    } else {
        listenedClanChannel = ClanChannel(packet);
    }
};
ServerProt.CLANCHANNEL_FULL.handler = handler;
var handler = function (packet, length) {
    client.transmissionManager.member9041();
    const affined = packet.g1() === 1;
    const delta = ClanChannelDelta(packet);
    if (affined) {
        delta.applyToClanChannel(affinedClanChannel);
        if (b !== null) {
            b();
        }
    } else {
        delta.applyToClanChannel(listenedClanChannel);
    }
};
ServerProt.CLANCHANNEL_DELTA.handler = handler;
