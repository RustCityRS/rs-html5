import type { Client } from '../../../Client';
import { LinkedList } from '../../datastructure/LinkedList';
import { ChatType } from '../../game/shared/framework/chat/ChatType';
import { SystemTimer } from '../../hal/time/SystemTimer';
import { ChatLine } from './ChatLine';

// 854 obf: bootstrap.cai.i
let method_5265: (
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
// 854 obf: bootstrap.cai.g
let method_5266: () => void;

// 854 obf: bootstrap.cai.d
// 854 obf: bootstrap.cai
export class ChatHistory {
    // Candidate method: _utv = getPrevUID
    // Candidate method: _utx = getNextUID
    // 854 obf: bootstrap.cai.k
    static #field_6741: typeof Client;

    // 854 obf: bootstrap.cai.e
    static #field_6742 = 0;

    // 854 obf: bootstrap.cai.q
    static #field_6743 = 0;

    // 854 obf: bootstrap.cai.c
    static #field_6744 = 0;

    // 854 obf: bootstrap.cai.h
    static readonly #field_6745 = 0;

    // 854 obf: bootstrap.cai.a
    static readonly #field_6746 = 100;

    // 854 obf: bootstrap.cai.j
    static #field_6747: Record<number, { length: number; history: unknown[] }>;

    // 854 obf: bootstrap.cai.r
    static #field_6748: Record<number, { field_577: { getID: () => number }; next: { getID: () => number } }>;

    // 854 obf: bootstrap.cai.n
    static readonly #field_6749 = new LinkedList();

    private constructor() {}

    // 854 obf: bootstrap.cai._utg
    static getPublicChatFilter(): number {
        return ChatHistory.#field_6742;
    }

    // 854 obf: bootstrap.cai._uth
    static setPublicChatFilter(arg0: number): void {
        ChatHistory.#field_6742 = arg0;
    }

    // 854 obf: bootstrap.cai._uti
    static method_3673(): number {
        return ChatHistory.#field_6743;
    }

    // 854 obf: bootstrap.cai._utj
    static setTradeChatFilter(arg0: number): void {
        ChatHistory.#field_6743 = arg0;
    }

    // 854 obf: bootstrap.cai.b
    // 854 obf: bootstrap.cai._bg
    static method_1(arg0: typeof Client): void {
        ChatHistory.#field_6741 = arg0;
        method_5266();
    }

    // 854 obf: bootstrap.cai.o
    // 854 obf: bootstrap.cai._cau
    static changeMainState(arg0?: unknown, arg1?: unknown): void {}

    // 854 obf: bootstrap.cai.m
    // 854 obf: bootstrap.cai._utk
    static addGameMessage(arg0: unknown): void {
        method_5265(ChatType.field_2863, 0, '', '', '', arg0);
    }

    // 854 obf: bootstrap.cai._utm
    static readonly method_3943:
        | ((arg0: {
              getID: () => number;
              method_3942: (arg0: {
                  id: number;
                  field_4105: unknown;
                  field_4106: unknown;
                  type: number;
                  flags: number;
                  field_4107: string;
                  field_4108: string;
                  field_4109: string;
                  field_64: unknown;
                  field_4110: unknown;
                  field_3841: unknown;
                  field_4111: unknown;
              }) => void;
              field_577: { getID: () => number };
              next: { getID: () => number };
          }) => void)
        | null = null;

    // 854 obf: bootstrap.cai._utn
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
        let var1 = ChatHistory.#field_6747[arg0];
        if (var1 === undefined) {
            var1 = ChatHistory.#field_6747[arg0] = {
                history: new Array<unknown>(ChatHistory.#field_6746),
                length: 0
            };
        }
        let var2 = var1.history[ChatHistory.#field_6746 - 1];
        for (let var3 = var1.length; var3 > 0; var3--) {
            if (var3 === ChatHistory.#field_6746) {
                continue;
            }
            var1.history[var3] = var1.history[var3 - 1];
        }
        const var4 = {
            id: ChatHistory.#field_6744++,
            field_4105: ChatHistory.#field_6741.field_2329.method_2107(),
            field_4106: SystemTimer.method_2155(),
            type: arg0,
            flags: arg1,
            field_4107: arg2,
            field_4108: arg3,
            field_4109: arg4,
            field_64: arg7,
            field_4110: arg8,
            field_3841: arg5,
            field_4111: arg6
        };
        if (var2 !== undefined) {
            delete ChatHistory.#field_6748[(var2 as typeof var2 & { getID: () => number }).getID()];
            (ChatHistory.#field_6749 as { unlink: (arg0: {} | null) => void }).unlink(var2);
            (
                var2 as typeof var2 & {
                    method_3942: (arg0: {
                        id: number;
                        field_4105: unknown;
                        field_4106: unknown;
                        type: number;
                        flags: number;
                        field_4107: string;
                        field_4108: string;
                        field_4109: string;
                        field_64: unknown;
                        field_4110: unknown;
                        field_3841: unknown;
                        field_4111: unknown;
                    }) => void;
                }
            ).method_3942(var4);
        } else {
            var2 = (ChatLine as ((arg0: typeof var4) => ChatLine) & typeof ChatLine)(var4);
        }
        var1.history[0] = var2;
        ChatHistory.#field_6748[var4.id] = var2 as { field_577: { getID: () => number }; next: { getID: () => number } };
        (ChatHistory.#field_6749 as { method_514: (arg0: unknown) => void }).method_514(var2);
        if (var1.length < ChatHistory.#field_6746) {
            var1.length++;
        }
        ChatHistory.#field_6741.field_3351.method_3349();
        if (ChatHistory.method_3943 !== null) {
            ChatHistory.method_3943(
                var2 as {
                    getID: () => number;
                    method_3942: (arg0: {
                        id: number;
                        field_4105: unknown;
                        field_4106: unknown;
                        type: number;
                        flags: number;
                        field_4107: string;
                        field_4108: string;
                        field_4109: string;
                        field_64: unknown;
                        field_4110: unknown;
                        field_3841: unknown;
                        field_4111: unknown;
                    }) => void;
                    field_577: { getID: () => number };
                    next: { getID: () => number };
                }
            );
        }
    }

    // 854 obf: bootstrap.cai._utp
    static method_3682(arg0: number): number {
        if (ChatHistory.#field_6747[arg0] === undefined) {
            return 0;
        } else {
            return ChatHistory.#field_6747[arg0].length;
        }
    }

    // 854 obf: bootstrap.cai._utr
    static method_3674(arg0: number, arg1: number): unknown {
        if (ChatHistory.#field_6747[arg0] === undefined) {
            return undefined;
        } else {
            return ChatHistory.#field_6747[arg0].history[arg1];
        }
    }

    // 854 obf: bootstrap.cai._utt
    static getMessage(arg0: number): { field_577: { getID: () => unknown }; next: { getID: () => unknown } } {
        return ChatHistory.#field_6748[arg0];
    }

    // 854 obf: bootstrap.cai._utv
    static method_3684(arg0: number): number {
        if (ChatHistory.#field_6748[arg0] === undefined) {
            return -1;
        }
        if (ChatHistory.#field_6748[arg0].field_577 === (ChatHistory.#field_6749 as { field_578: unknown }).field_578) {
            return -1;
        } else {
            return ChatHistory.#field_6748[arg0].field_577.getID();
        }
    }

    // 854 obf: bootstrap.cai._utx
    static method_3683(arg0: number): number {
        if (ChatHistory.#field_6748[arg0] === undefined) {
            return -1;
        }
        if (ChatHistory.#field_6748[arg0].next === (ChatHistory.#field_6749 as { field_578: unknown }).field_578) {
            return -1;
        } else {
            return ChatHistory.#field_6748[arg0].next.getID();
        }
    }

    // 854 obf: bootstrap.cai._uty
    static method_3944(): unknown {
        return ChatHistory.#field_6749.method_68();
    }

    // 854 obf: bootstrap.cai._uua
    static method_3945(): unknown {
        return ChatHistory.#field_6749.method_517();
    }

    // 854 obf: bootstrap.cai._beq
    static method_64(): void {
        ChatHistory.#field_6747 = {};
        ChatHistory.#field_6748 = {};
        ChatHistory.#field_6749.method_64();
        ChatHistory.#field_6744 = 0;
    }
}

// 854 obf: bootstrap.cai.i
method_5265 = ChatHistory.addChat;

// 854 obf: bootstrap.cai.g
method_5266 = ChatHistory.method_64;
