// 858 bootstrap.hq (module 437)
import { LinkedList } from '../../datastructure/LinkedList';
import { ChatType } from '../../game/shared/framework/chat/ChatType';
import { SystemTimer } from '../../hal/time/SystemTimer';
import { ChatLine } from './ChatLine';
export class ChatHistory {
    declare static member7068: any;
    static getPublicChatFilter() {
        return publicChatFilter;
    }
    static setPublicChatFilter(_publicChatFilter) {
        publicChatFilter = _publicChatFilter;
    }
    static getTradeChatFilter() {
        return tradeChatFilter;
    }
    static setTradeChatFilter(_tradeChatFilter) {
        tradeChatFilter = _tradeChatFilter;
    }
    static init(s) {
        b = s;
        j();
    }
    static changeMainState(t, s) {}
    static addGameMessage(s) {
        addChat(ChatType.GAMEMESSAGE, 0, '', '', '', s);
    }
    static addChat(x, v, u, D, B, C, z?: any, A?: any, y?: any) {
        let t = i[x];
        if (t === undefined) {
            t = i[x] = {
                history: new Array(a),
                length: 0
            };
        }
        let F = t.history[a - 1];
        for (let s = t.length; s > 0; s--) {
            if (s === a) {
                continue;
            }
            t.history[s] = t.history[s - 1];
        }
        const E = {
            id: d++,
            member2785: b.gameStateManager.getGameCycle(),
            member2786: SystemTimer.member7061(),
            type: x,
            flags: v,
            member2787: u,
            member2788: D,
            member2789: B,
            member2790: A,
            member2791: y,
            member2792: C,
            member2793: z
        };
        if (F !== undefined) {
            delete messages[F.getID()];
            n.unlink(F);
            F.member2784(E);
        } else {
            F = ChatLine(E);
        }
        t.history[0] = F;
        messages[E.id] = F;
        n.addLast(F);
        if (t.length < a) {
            t.length++;
        }
        b.transmissionManager.member7071();
        if (ChatHistory.member7068 !== null) {
            ChatHistory.member7068(F);
        }
    }
    static getHistoryLength(s) {
        if (i[s] === undefined) {
            return 0;
        } else {
            return i[s].length;
        }
    }
    static member7073(s, t) {
        if (i[s] === undefined) {
            return undefined;
        } else {
            return i[s].history[t];
        }
    }
    static getMessage(uid) {
        return messages[uid];
    }
    static getPrevUID(uid) {
        if (messages[uid] === undefined) {
            return -1;
        }
        if (messages[uid].prev === n.head) {
            return -1;
        } else {
            return messages[uid].prev.getID();
        }
    }
    static getNextUID(uid) {
        if (messages[uid] === undefined) {
            return -1;
        }
        if (messages[uid].next === n.head) {
            return -1;
        } else {
            return messages[uid].next.getID();
        }
    }
    static member7077() {
        return n.getLength();
    }
    static member7078() {
        return n.getFirst();
    }
    static reset() {
        i = {};
        messages = {};
        n.reset();
        d = 0;
    }
}
var b;
var publicChatFilter = 0;
var tradeChatFilter = 0;
var d = 0;
const h = 0;
var a = 100;
var i;
var messages;
var n = new LinkedList();
const c = ChatHistory.init;
const m = ChatHistory.changeMainState;
const o = ChatHistory.addGameMessage;
ChatHistory.member7068 = null;
var addChat = ChatHistory.addChat;
var j = ChatHistory.reset;
