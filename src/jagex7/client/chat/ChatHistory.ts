import type { Client } from '../../../Client';
import { LinkedList } from '../../datastructure/LinkedList';
import { ChatType } from '../../game/shared/framework/chat/ChatType';
import { SystemTimer } from '../../hal/time/SystemTimer';
import { ChatLine } from './ChatLine';

// 858 obf: bootstrap.hq.k
let method_3495: (
    arg0: number,
    arg1: number,
    arg2: string,
    arg3: string,
    arg4: string,
    arg5: unknown,
    arg6?: unknown,
    arg7?: unknown,
    arg8?: unknown
) => void;
// 858 obf: bootstrap.hq.j
let method_3496: () => void;

// 858 obf: bootstrap.hq.e
// 858 obf: bootstrap.hq
export class ChatHistory {
    // 858 obf: bootstrap.hq.b
    static #field_4040: typeof Client;

    // 858 obf: bootstrap.hq.g
    static #field_4041 = 0;

    // 858 obf: bootstrap.hq.q
    static #field_4042 = 0;

    // 858 obf: bootstrap.hq.d
    static #field_4043 = 0;

    // 858 obf: bootstrap.hq.h
    static readonly #field_4044 = 0;

    // 858 obf: bootstrap.hq.a
    static readonly #field_4045 = 100;

    // 858 obf: bootstrap.hq.i
    static #field_4046: Record<number, { length: number; history: unknown[] }>;

    // 858 obf: bootstrap.hq.r
    static #field_4047: Record<number, { prev: { getID: () => number }; next: { getID: () => number } }>;

    // 858 obf: bootstrap.hq.n
    static readonly #field_4048 = new LinkedList();

    private constructor() {}

    // 858 obf: bootstrap.hq._uro
    static getPublicChatFilter(): number {
        return ChatHistory.#field_4041;
    }

    // 858 obf: bootstrap.hq._urp
    static setPublicChatFilter(arg0: number): void {
        ChatHistory.#field_4041 = arg0;
    }

    // 858 obf: bootstrap.hq._urr
    static getTradeChatFilter(): number {
        return ChatHistory.#field_4042;
    }

    // 858 obf: bootstrap.hq._urt
    static setTradeChatFilter(arg0: number): void {
        ChatHistory.#field_4042 = arg0;
    }

    // 858 obf: bootstrap.hq.c
    // 858 obf: bootstrap.hq._bf
    static method_7(arg0: typeof Client): void {
        ChatHistory.#field_4040 = arg0;
        method_3496();
    }

    // 858 obf: bootstrap.hq.m
    // 858 obf: bootstrap.hq._cbq
    static changeMainState(arg0?: unknown, arg1?: unknown): void {}

    // 858 obf: bootstrap.hq.o
    // 858 obf: bootstrap.hq._urv
    static addGameMessage(arg0: unknown): void {
        method_3495(ChatType.GAMEMESSAGE, 0, '', '', '', arg0);
    }

    // 858 obf: bootstrap.hq._urw
    static readonly method_1641:
        | ((arg0: {
              getID: () => number;
              method_40: (arg0: {
                  id: number;
                  field_34: unknown;
                  field_35: unknown;
                  type: number;
                  flags: number;
                  field_36: string;
                  field_37: string;
                  field_38: string;
                  field_39: unknown;
                  field_40: unknown;
                  field_41: unknown;
                  field_42: unknown;
              }) => void;
              prev: { getID: () => number };
              next: { getID: () => number };
          }) => void)
        | null = null;

    // 858 obf: bootstrap.hq._ury
    static addChat(
        arg0: number,
        arg1: number,
        arg2: string,
        arg3: string,
        arg4: string,
        arg5: unknown,
        arg6?: unknown,
        arg7?: unknown,
        arg8?: unknown
    ): void {
        let var1 = ChatHistory.#field_4046[arg0];
        if (var1 === undefined) {
            var1 = ChatHistory.#field_4046[arg0] = {
                history: new Array<unknown>(ChatHistory.#field_4045),
                length: 0
            };
        }
        let var2 = var1.history[ChatHistory.#field_4045 - 1];
        for (let var3 = var1.length; var3 > 0; var3--) {
            if (var3 === ChatHistory.#field_4045) {
                continue;
            }
            var1.history[var3] = var1.history[var3 - 1];
        }
        const var4 = {
            id: ChatHistory.#field_4043++,
            field_34: ChatHistory.#field_4040.field_1434.method_1634(),
            field_35: SystemTimer.method_1639(),
            type: arg0,
            flags: arg1,
            field_36: arg2,
            field_37: arg3,
            field_38: arg4,
            field_39: arg7,
            field_40: arg8,
            field_41: arg5,
            field_42: arg6
        };
        if (var2 !== undefined) {
            delete ChatHistory.#field_4047[(var2 as typeof var2 & { getID: () => number }).getID()];
            (ChatHistory.#field_4048 as { unlink: (arg0: {} | null) => void }).unlink(var2);
            (
                var2 as typeof var2 & {
                    method_40: (arg0: {
                        id: number;
                        field_34: unknown;
                        field_35: unknown;
                        type: number;
                        flags: number;
                        field_36: string;
                        field_37: string;
                        field_38: string;
                        field_39: unknown;
                        field_40: unknown;
                        field_41: unknown;
                        field_42: unknown;
                    }) => void;
                }
            ).method_40(var4);
        } else {
            var2 = (ChatLine as ((arg0: typeof var4) => ChatLine) & typeof ChatLine)(var4);
        }
        var1.history[0] = var2;
        ChatHistory.#field_4047[var4.id] = var2 as { prev: { getID: () => number }; next: { getID: () => number } };
        (ChatHistory.#field_4048 as { addLast: (arg0: unknown) => void }).addLast(var2);
        if (var1.length < ChatHistory.#field_4045) {
            var1.length++;
        }
        ChatHistory.#field_4040.transmissionManager.method_1640();
        if (ChatHistory.method_1641 !== null) {
            ChatHistory.method_1641(
                var2 as {
                    getID: () => number;
                    method_40: (arg0: {
                        id: number;
                        field_34: unknown;
                        field_35: unknown;
                        type: number;
                        flags: number;
                        field_36: string;
                        field_37: string;
                        field_38: string;
                        field_39: unknown;
                        field_40: unknown;
                        field_41: unknown;
                        field_42: unknown;
                    }) => void;
                    prev: { getID: () => number };
                    next: { getID: () => number };
                }
            );
        }
    }

    // 858 obf: bootstrap.hq._usa
    static getHistoryLength(arg0: number): number {
        if (ChatHistory.#field_4046[arg0] === undefined) {
            return 0;
        } else {
            return ChatHistory.#field_4046[arg0].length;
        }
    }

    // 858 obf: bootstrap.hq._usb
    static method_1642(arg0: number, arg1: number): unknown {
        if (ChatHistory.#field_4046[arg0] === undefined) {
            return undefined;
        } else {
            return ChatHistory.#field_4046[arg0].history[arg1];
        }
    }

    // 858 obf: bootstrap.hq._usd
    static getMessage(arg0: number): { prev: { getID: () => unknown }; next: { getID: () => unknown } } {
        return ChatHistory.#field_4047[arg0];
    }

    // 858 obf: bootstrap.hq._usf
    static getPrevUID(arg0: number): number {
        if (ChatHistory.#field_4047[arg0] === undefined) {
            return -1;
        }
        if (ChatHistory.#field_4047[arg0].prev === (ChatHistory.#field_4048 as { head: unknown }).head) {
            return -1;
        } else {
            return ChatHistory.#field_4047[arg0].prev.getID();
        }
    }

    // 858 obf: bootstrap.hq._usg
    static getNextUID(arg0: number): number {
        if (ChatHistory.#field_4047[arg0] === undefined) {
            return -1;
        }
        if (ChatHistory.#field_4047[arg0].next === (ChatHistory.#field_4048 as { head: unknown }).head) {
            return -1;
        } else {
            return ChatHistory.#field_4047[arg0].next.getID();
        }
    }

    // 858 obf: bootstrap.hq._ush
    static method_1643(): unknown {
        return ChatHistory.#field_4048.getLength();
    }

    // 858 obf: bootstrap.hq._usj
    static method_1644(): unknown {
        return ChatHistory.#field_4048.getFirst();
    }

    // 858 obf: bootstrap.hq._bff
    static reset(): void {
        ChatHistory.#field_4046 = {};
        ChatHistory.#field_4047 = {};
        ChatHistory.#field_4048.reset();
        ChatHistory.#field_4043 = 0;
    }
}

// 858 obf: bootstrap.hq.k
method_3495 = ChatHistory.addChat;

// 858 obf: bootstrap.hq.j
method_3496 = ChatHistory.reset;
