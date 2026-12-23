// 858 bootstrap.bqq (module 741)
import type { ServerReply } from './ServerReply';
import { client } from '../PacketContext';
import { FriendChatUser } from '../../chat/FriendChatUser';
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';
import { FriendChatReply } from '../../chat/FriendChatReply';
import { LocalisedText } from '../../../core/stringtools/LocalisedText';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
import { Packet } from '../../../bytepacking/Packet';

export class FriendChatManager {
    static reset(): void {
        channelName = undefined;
        ownerName = undefined;
        userCount = 0;
        users = undefined;
    }

    static joinFriendChat(owner: string): void {
        if (owner === '' || owner === undefined) {
            FriendChatManager.handleJoinReply({
                member8754: FriendChatReply.member9898.id,
                member3463: LocalisedText._FRIENDS_CHAT_JOIN_NOTEXIST[client.clientParameters.LANG.value.id]
            });
            return;
        }
        const connection = client.connectionManager.getConnection();
        const message = connection.createGameMessage(ClientProt.CLAN_JOINCHAT_LEAVECHAT);
        message.packet.p1(Packet.sizejstr(owner));
        message.packet.pjstr(owner);
        connection.sendClientMessage(message);
    }

    static kickFriendChatUser(user: string): void {
        if (!FriendChatManager.inChannel()) {
            FriendChatManager.handleKickReply({
                member8754: FriendChatReply.member9909.id,
                member3463: LocalisedText._FRIENDS_CHAT_KICK_NOT_FOUND[client.clientParameters.LANG.value.id]
            });
            return;
        }
        if (user === '' || user === undefined) {
            FriendChatManager.handleKickReply({
                member8754: FriendChatReply.member6786.id,
                member3463: LocalisedText._FRIENDS_CHAT_KICK_NOT_FOUND[client.clientParameters.LANG.value.id]
            });
            return;
        }
        const connection = client.connectionManager.getConnection();
        const message = connection.createGameMessage(ClientProt.CLAN_KICKUSER);
        message.packet.p1(Packet.sizejstr(user));
        message.packet.pjstr(user);
        connection.sendClientMessage(message);
    }

    static leaveFriendChat(): void {
        const connection = client.connectionManager.getConnection();
        const message = connection.createGameMessage(ClientProt.CLAN_JOINCHAT_LEAVECHAT);
        message.packet.p1(0);
        connection.sendClientMessage(message);
    }

    static getChannelName(): string | undefined {
        return channelName;
    }

    static getOwnerName(): string | undefined {
        return ownerName;
    }

    static getLocalRank(): number | undefined {
        return localRank;
    }

    static getMinKickRank(): number | undefined {
        return minKickRank;
    }

    static getUsers(): FriendChatUser[] | undefined {
        return users;
    }

    static getUserCount(): number {
        return userCount;
    }

    static setChannelChangedHandler(callback: (() => void) | null): void {
        onChannelChanged = callback;
    }

    static inChannel(): boolean {
        return channelName !== undefined;
    }

    static setJoinReplyHandler(callback: ((reply: ServerReply) => void) | null): void {
        onJoinReply = callback;
    }

    static handleJoinReply(reply: ServerReply): void {
        if (onJoinReply !== null) {
            onJoinReply(reply);
        }
    }

    static setLeaveReplyHandler(callback: ((reply: ServerReply) => void) | null): void {
        onLeaveReply = callback;
    }

    static handleLeaveReply(reply: ServerReply): void {
        if (onLeaveReply !== null) {
            onLeaveReply(reply);
        }
    }

    static setChannelReplyHandler(callback: ((reply: ServerReply) => void) | null): void {
        onChannelReply = callback;
    }

    static handleChannelReply(reply: ServerReply): void {
        if (onChannelReply !== null) {
            onChannelReply(reply);
        }
    }

    static setKickReplyHandler(callback: ((reply: ServerReply) => void) | null): void {
        onKickReply = callback;
    }

    static handleKickReply(reply: ServerReply): void {
        if (onKickReply !== null) {
            onKickReply(reply);
        }
    }

    static setChatReplyHandler(callback: ((reply: ServerReply) => void) | null): void {
        onChatReply = callback;
    }

    static handleChatReply(reply: ServerReply): void {
        if (onChatReply !== null) {
            onChatReply(reply);
        }
    }
}

const MAX_USERS = 100;

let channelName: string | undefined;
let ownerName: string | undefined;
let localRank: number | undefined;
let minKickRank: number | undefined;
let users: FriendChatUser[] | undefined;
let userCount = 0;
let onChannelChanged: (() => void) | null = null;

let onJoinReply: ((reply: ServerReply) => void) | null = null;
let onLeaveReply: ((reply: ServerReply) => void) | null = null;
let onChannelReply: ((reply: ServerReply) => void) | null = null;
let onKickReply: ((reply: ServerReply) => void) | null = null;
let onChatReply: ((reply: ServerReply) => void) | null = null;

function updateChannel(packet: Packet, size: number): void {
    client.transmissionManager.setFriendChatTransmitted();
    if (size === 0) {
        FriendChatManager.reset();
        return;
    }
    ownerName = packet.gjstr();
    if (packet.g1() === 1) {
        packet.gjstr();
    }
    channelName = packet.gjstr();
    minKickRank = packet.g1s();
    const count = packet.g1();
    if (count === 255) {
        return;
    }
    userCount = count;
    users = [];
    for (let index = 0; index < userCount; index++) {
        const name = packet.gjstr();
        if (packet.g1() == 1) {
            packet.gjstr();
        }
        const world = packet.g2();
        const rank = packet.g1s();
        const worldName = packet.gjstr();
        users[index] = new FriendChatUser(name, world, rank, worldName);
        if (name === client.getUserDetails().getDisplayName()) {
            localRank = rank;
        }
    }
    users.sort((left, right) => {
        return left.getSortName().localeCompare(right.getSortName());
    });
    if (onChannelChanged !== null) {
        onChannelChanged();
    }
}
ServerProt.UPDATE_FRIENDCHAT_CHANNEL_FULL.handler = updateChannel;
function updateUser(packet: Packet): void {
    client.transmissionManager.setFriendChatTransmitted();
    const name = packet.gjstr();
    if (packet.g1() === 1) {
        packet.gjstr();
    }
    const world = packet.g2();
    const rank = packet.g1s();
    let remove = false;
    if (rank === -128) {
        remove = true;
    }
    if (remove) {
        if (userCount === 0) {
            return;
        }
        let index: number;
        for (index = 0; index < userCount; index++) {
            if (users[index].getDisplayName() === name && users[index].getWorld() === world) {
                break;
            }
        }
        if (index < userCount) {
            users.splice(index, 1);
            userCount--;
        }
        if (onChannelChanged !== null) {
            onChannelChanged();
        }
    } else {
        const worldName = packet.gjstr();
        const friendChatUser = new FriendChatUser(name, world, rank, worldName);
        if (name === client.getUserDetails().getDisplayName()) {
            localRank = rank;
        }
        if (userCount === 0) {
            if (users === undefined) {
                users = [];
            }
            users[0] = friendChatUser;
            userCount = 1;
        } else {
            let index: number;
            for (index = 0; index < userCount; index++) {
                const comparison = users[index].getSortName().localeCompare(friendChatUser.getSortName());
                if (comparison === 0) {
                    users[index] = friendChatUser;
                    if (onChannelChanged !== null) {
                        onChannelChanged();
                    }
                    return;
                } else if (comparison > 0) {
                    break;
                }
            }
            if (userCount >= MAX_USERS) {
                return;
            }
            users.splice(index, 0, friendChatUser);
            userCount++;
        }
        if (onChannelChanged !== null) {
            onChannelChanged();
        }
    }
}
ServerProt.UPDATE_FRIENDCHAT_CHANNEL_SINGLEUSER.handler = updateUser;
