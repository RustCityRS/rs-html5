// 858 bootstrap.bgb (module 670)
import type { ServerReply } from './ServerReply';
import { client } from '../PacketContext';
import { ChatRank } from '../../../game/shared/framework/chat/ChatRank';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
import { Packet } from '../../../bytepacking/Packet';
import { ClanSettings } from '../../logic/clans/ClanSettings';
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';
import { ClanSettingsDelta } from '../../logic/clans/ClanSettingsDelta';
import { ClanChannel } from '../../logic/clans/ClanChannel';
import { ClanChannelDelta } from '../../logic/clans/ClanChannelDelta';

export class ClanManager {
    static reset() {
        affinedClanSettings = undefined;
        listenedClanSettings = undefined;
        affinedClanChannel = undefined;
        listenedClanChannel = undefined;
    }

    static addBannedFromChannel(x: number) {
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
    }

    static kickUser(affined: boolean, slot: number) {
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
    }

    static setMutedFromChannel(slot: number, muted: boolean) {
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
    }

    static getAffinedClanSettings() {
        return affinedClanSettings;
    }

    static getListenedClanSettings() {
        return listenedClanSettings;
    }

    static getAffinedClanChannel() {
        return affinedClanChannel;
    }

    static member9761(callback: (() => void) | null) {
        onChannelChanged = callback;
    }

    static member9762(callback: ((reply: ServerReply) => void) | null) {
        onReply = callback;
    }

    static member9763(reply: ServerReply) {
        if (onReply !== null) {
            onReply(reply);
        }
    }

    static getListenedClanChannel() {
        return listenedClanChannel;
    }
}
let affinedClanSettings: ClanSettings | undefined;
let listenedClanSettings: ClanSettings | undefined;
let affinedClanChannel: ClanChannel | undefined;
let onChannelChanged: (() => void) | null = null;
let onReply: ((reply: ServerReply) => void) | null = null;
let listenedClanChannel: ClanChannel | undefined;

ServerProt.CLANSETTINGS_FULL.handler = (packet: Packet, length: number) => {
    client.transmissionManager.setClanSettingsTransmitted();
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
        affinedClanSettings = new ClanSettings(packet);
    } else {
        listenedClanSettings = new ClanSettings(packet);
    }
};
ServerProt.CLANSETTINGS_DELTA.handler = (packet: Packet, length: number) => {
    client.transmissionManager.setClanSettingsTransmitted();
    const affined = packet.g1() === 1;
    const delta = new ClanSettingsDelta(packet);
    if (affined) {
        delta.applyToClanSettings(affinedClanSettings);
    } else {
        delta.applyToClanSettings(listenedClanSettings);
    }
};
ServerProt.CLANCHANNEL_FULL.handler = (packet: Packet, length: number) => {
    client.transmissionManager.setClanChannelTransmitted();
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
        affinedClanChannel = new ClanChannel(packet);
        if (onChannelChanged !== null) {
            onChannelChanged();
        }
    } else {
        listenedClanChannel = new ClanChannel(packet);
    }
};
ServerProt.CLANCHANNEL_DELTA.handler = (packet: Packet, length: number) => {
    client.transmissionManager.setClanChannelTransmitted();
    const affined = packet.g1() === 1;
    const delta = new ClanChannelDelta(packet);
    if (affined) {
        delta.applyToClanChannel(affinedClanChannel);
        if (onChannelChanged !== null) {
            onChannelChanged();
        }
    } else {
        delta.applyToClanChannel(listenedClanChannel);
    }
};
