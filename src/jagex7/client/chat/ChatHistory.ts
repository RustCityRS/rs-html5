import type { Client } from '../../../Client';
import { LinkedList } from '../../datastructure/LinkedList';
import { ChatType } from '../../game/shared/framework/chat/ChatType';
import { SystemTimer } from '../../hal/time/SystemTimer';
import { ChatLine } from './ChatLine';

// 855 obf: bootstrap.bfk.g
let method_4742: (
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
// 855 obf: bootstrap.bfk.k
let method_4743: () => void;

// 855 obf: bootstrap.bfk.d
// 855 obf: bootstrap.bfk
export class ChatHistory {
    // Candidate method: _utv = getPrevUID
    // Candidate method: _utw = getNextUID
    // 855 obf: bootstrap.bfk.n
    static #field_5799: typeof Client;

    // 855 obf: bootstrap.bfk.e
    static #field_5800 = 0;

    // 855 obf: bootstrap.bfk.q
    static #field_5801 = 0;

    // 855 obf: bootstrap.bfk.c
    static #field_5802 = 0;

    // 855 obf: bootstrap.bfk.m
    static readonly #field_5803 = 0;

    // 855 obf: bootstrap.bfk.a
    static readonly #field_5804 = 100;

    // 855 obf: bootstrap.bfk.i
    static #field_5805: Record<number, { length: number; history: unknown[] }>;

    // 855 obf: bootstrap.bfk.r
    static #field_5806: Record<number, { field_791: { getID: () => number }; next: { getID: () => number } }>;

    // 855 obf: bootstrap.bfk.o
    static readonly #field_5807 = new LinkedList();

    private constructor() {}

    // 855 obf: bootstrap.bfk._utc
    static getPublicChatFilter(): number {
        return ChatHistory.#field_5800;
    }

    // 855 obf: bootstrap.bfk._ute
    static method_2430(arg0: number): void {
        ChatHistory.#field_5800 = arg0;
    }

    // 855 obf: bootstrap.bfk._utg
    static method_2431(): number {
        return ChatHistory.#field_5801;
    }

    // 855 obf: bootstrap.bfk._uti
    static method_2432(arg0: number): void {
        ChatHistory.#field_5801 = arg0;
    }

    // 855 obf: bootstrap.bfk.b
    // 855 obf: bootstrap.bfk._bg
    static method_1(arg0: typeof Client): void {
        ChatHistory.#field_5799 = arg0;
        method_4743();
    }

    // 855 obf: bootstrap.bfk.h
    // 855 obf: bootstrap.bfk._cag
    static changeMainState(arg0?: unknown, arg1?: unknown): void {}

    // 855 obf: bootstrap.bfk.j
    // 855 obf: bootstrap.bfk._utk
    static addGameMessage(arg0: unknown): void {
        method_4742(ChatType.field_2699, 0, '', '', '', arg0);
    }

    // 855 obf: bootstrap.bfk._utm
    static readonly method_2433:
        | ((arg0: {
              getID: () => number;
              method_2428: (arg0: {
                  id: number;
                  field_2690: unknown;
                  field_2691: unknown;
                  type: number;
                  flags: number;
                  field_2692: string;
                  field_2693: string;
                  field_2694: string;
                  field_2695: unknown;
                  field_2696: unknown;
                  field_2697: unknown;
                  field_2698: unknown;
              }) => void;
              field_791: { getID: () => number };
              next: { getID: () => number };
          }) => void)
        | null = null;

    // 855 obf: bootstrap.bfk._uto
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
        let var1 = ChatHistory.#field_5805[arg0];
        if (var1 === undefined) {
            var1 = ChatHistory.#field_5805[arg0] = {
                history: new Array<unknown>(ChatHistory.#field_5804),
                length: 0
            };
        }
        let var2 = var1.history[ChatHistory.#field_5804 - 1];
        for (let var3 = var1.length; var3 > 0; var3--) {
            if (var3 === ChatHistory.#field_5804) {
                continue;
            }
            var1.history[var3] = var1.history[var3 - 1];
        }
        const var4 = {
            id: ChatHistory.#field_5802++,
            field_2690: ChatHistory.#field_5799.field_1322.method_2287(),
            field_2691: SystemTimer.method_2418(),
            type: arg0,
            flags: arg1,
            field_2692: arg2,
            field_2693: arg3,
            field_2694: arg4,
            field_2695: arg7,
            field_2696: arg8,
            field_2697: arg5,
            field_2698: arg6
        };
        if (var2 !== undefined) {
            delete ChatHistory.#field_5806[(var2 as typeof var2 & { getID: () => number }).getID()];
            (ChatHistory.#field_5807 as { unlink: (arg0: {} | null) => void }).unlink(var2);
            (
                var2 as typeof var2 & {
                    method_2428: (arg0: {
                        id: number;
                        field_2690: unknown;
                        field_2691: unknown;
                        type: number;
                        flags: number;
                        field_2692: string;
                        field_2693: string;
                        field_2694: string;
                        field_2695: unknown;
                        field_2696: unknown;
                        field_2697: unknown;
                        field_2698: unknown;
                    }) => void;
                }
            ).method_2428(var4);
        } else {
            var2 = (ChatLine as ((arg0: typeof var4) => ChatLine) & typeof ChatLine)(var4);
        }
        var1.history[0] = var2;
        ChatHistory.#field_5806[var4.id] = var2 as { field_791: { getID: () => number }; next: { getID: () => number } };
        (ChatHistory.#field_5807 as { method_446: (arg0: unknown) => void }).method_446(var2);
        if (var1.length < ChatHistory.#field_5804) {
            var1.length++;
        }
        ChatHistory.#field_5799.field_2489.method_2429();
        if (ChatHistory.method_2433 !== null) {
            ChatHistory.method_2433(
                var2 as {
                    getID: () => number;
                    method_2428: (arg0: {
                        id: number;
                        field_2690: unknown;
                        field_2691: unknown;
                        type: number;
                        flags: number;
                        field_2692: string;
                        field_2693: string;
                        field_2694: string;
                        field_2695: unknown;
                        field_2696: unknown;
                        field_2697: unknown;
                        field_2698: unknown;
                    }) => void;
                    field_791: { getID: () => number };
                    next: { getID: () => number };
                }
            );
        }
    }

    // 855 obf: bootstrap.bfk._utq
    static method_2434(arg0: number): number {
        if (ChatHistory.#field_5805[arg0] === undefined) {
            return 0;
        } else {
            return ChatHistory.#field_5805[arg0].length;
        }
    }

    // 855 obf: bootstrap.bfk._uts
    static method_2435(arg0: number, arg1: number): unknown {
        if (ChatHistory.#field_5805[arg0] === undefined) {
            return undefined;
        } else {
            return ChatHistory.#field_5805[arg0].history[arg1];
        }
    }

    // 855 obf: bootstrap.bfk._utt
    static getMessage(arg0: number): { field_791: { getID: () => unknown }; next: { getID: () => unknown } } {
        return ChatHistory.#field_5806[arg0];
    }

    // 855 obf: bootstrap.bfk._utv
    static method_2436(arg0: number): number {
        if (ChatHistory.#field_5806[arg0] === undefined) {
            return -1;
        }
        if (ChatHistory.#field_5806[arg0].field_791 === (ChatHistory.#field_5807 as { field_792: unknown }).field_792) {
            return -1;
        } else {
            return ChatHistory.#field_5806[arg0].field_791.getID();
        }
    }

    // 855 obf: bootstrap.bfk._utw
    static method_2437(arg0: number): number {
        if (ChatHistory.#field_5806[arg0] === undefined) {
            return -1;
        }
        if (ChatHistory.#field_5806[arg0].next === (ChatHistory.#field_5807 as { field_792: unknown }).field_792) {
            return -1;
        } else {
            return ChatHistory.#field_5806[arg0].next.getID();
        }
    }

    // 855 obf: bootstrap.bfk._uty
    static method_2438(): unknown {
        return ChatHistory.#field_5807.method_449();
    }

    // 855 obf: bootstrap.bfk._uua
    static method_2439(): unknown {
        return ChatHistory.#field_5807.getFirst();
    }

    // 855 obf: bootstrap.bfk._bel
    static method_380(): void {
        ChatHistory.#field_5805 = {};
        ChatHistory.#field_5806 = {};
        ChatHistory.#field_5807.method_380();
        ChatHistory.#field_5802 = 0;
    }
}

// 855 obf: bootstrap.bfk.g
method_4742 = ChatHistory.addChat;

// 855 obf: bootstrap.bfk.k
method_4743 = ChatHistory.method_380;
