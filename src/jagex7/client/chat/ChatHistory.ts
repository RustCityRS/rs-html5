// 858 bootstrap.hq (module 437)
import type { Client } from '../../../Client';
import type { ChatCrownType } from '../../game/shared/framework/chat/ChatCrownType';
import { LinkedList } from '../../datastructure/LinkedList';
import { ChatType } from '../../game/shared/framework/chat/ChatType';
import { SystemTimer } from '../../hal/time/SystemTimer';
import { ChatLine } from './ChatLine';

interface ChatChannel {
    history: ChatLine[];
    length: number;
}

export class ChatHistory {
    static readonly onMessage: ((message: ChatLine) => void) | null = null;

    static getPublicChatFilter(): number {
        return publicChatFilter;
    }

    static setPublicChatFilter(filter: number): void {
        publicChatFilter = filter;
    }

    static getTradeChatFilter(): number {
        return tradeChatFilter;
    }

    static setTradeChatFilter(filter: number): void {
        tradeChatFilter = filter;
    }

    static init(gameClient: typeof Client): void {
        client = gameClient;
        ChatHistory.reset();
    }

    static changeMainState(_from: number, _to: number): void {}

    static addGameMessage(message: string): void {
        ChatHistory.addChat(ChatType.GAMEMESSAGE, 0, '', '', '', message);
    }

    static addChat(
        type: number,
        flags: number,
        name: string,
        nameUnfiltered: string,
        nameSimple: string,
        message: string,
        crown?: ChatCrownType | null,
        clanName?: string,
        phraseId?: number
    ): void {
        let channel = channels[type];
        if (channel === undefined) {
            channel = channels[type] = {
                history: new Array<ChatLine>(HISTORY_LIMIT),
                length: 0
            };
        }
        // Reuse the oldest line when this channel reaches capacity.
        let line = channel.history[HISTORY_LIMIT - 1];
        for (let index = Math.min(channel.length, HISTORY_LIMIT - 1); index > 0; index--) {
            channel.history[index] = channel.history[index - 1];
        }
        const data = {
            id: nextUid++,
            gameCycle: client.gameStateManager.getGameCycle(),
            time: SystemTimer.currentTimeMillis(),
            type,
            flags,
            name,
            nameUnfiltered,
            nameSimple,
            clanName,
            phraseId,
            message,
            crown
        };
        if (line !== undefined) {
            delete messages[line.getID()];
            messageList.unlink(line);
            line.set(data);
        } else {
            line = new ChatLine(data);
        }
        channel.history[0] = line;
        messages[data.id] = line;
        messageList.addLast(line);
        if (channel.length < HISTORY_LIMIT) {
            channel.length++;
        }
        client.transmissionManager.setChatTransmitted();
        if (ChatHistory.onMessage !== null) {
            ChatHistory.onMessage(line);
        }
    }

    static getHistoryLength(type: number): number {
        return channels[type]?.length ?? 0;
    }

    static getByTypeAndLine(type: number, index: number): ChatLine | undefined {
        return channels[type]?.history[index];
    }

    static getMessage(uid: number): ChatLine | undefined {
        return messages[uid];
    }

    static getPrevUID(uid: number): number {
        if (messages[uid] === undefined) {
            return -1;
        }
        if (messages[uid].prev === messageList.head) {
            return -1;
        } else {
            return messages[uid].prev.getID();
        }
    }

    static getNextUID(uid: number): number {
        if (messages[uid] === undefined) {
            return -1;
        }
        if (messages[uid].next === messageList.head) {
            return -1;
        } else {
            return messages[uid].next.getID();
        }
    }

    static getMessageCount(): number {
        return messageList.getLength();
    }

    static getFirstMessage(): ChatLine | null {
        return messageList.getFirst();
    }

    static reset(): void {
        channels = {};
        messages = {};
        messageList.reset();
        nextUid = 0;
    }
}

let client: typeof Client;
let publicChatFilter = 0;
let tradeChatFilter = 0;
let nextUid = 0;

const HISTORY_LIMIT = 100;
let channels: Record<number, ChatChannel>;
let messages: Record<number, ChatLine>;
const messageList = new LinkedList<ChatLine>();
