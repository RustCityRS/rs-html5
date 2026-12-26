import type { GameStateManager } from '../GameStateManager';
import { LinkedList } from '../../datastructure/LinkedList';
import { ChatType } from '../../game/shared/framework/chat/ChatType';
import { class_18 } from '../../unidentified/class_18';

// 822 obf: bootstrap.cbn.r
let method_4706: (
    arg0: number,
    arg1: number,
    arg2: string,
    arg3: string,
    arg4: string,
    arg5: unknown,
    arg6?: unknown,
    arg7?: unknown
) => void;
// 822 obf: bootstrap.cbn.g
let method_4707: () => void;

// 822 obf: bootstrap.cbn.h
// 822 obf: bootstrap.cbn
export class ChatHistory {
    // Candidate method: _ugv = getPrevUID
    // Candidate method: _ugw = getNextUID
    // 822 obf: bootstrap.cbn.n
    static #field_5778: {
        // 822 obf: bootstrap._bwx
        field_1612: typeof GameStateManager;
    };

    // 822 obf: bootstrap.cbn.i
    static #field_5779 = 0;

    // 822 obf: bootstrap.cbn.q
    static #field_5780 = 0;

    // 822 obf: bootstrap.cbn.e
    static #field_5781 = 0;

    // 822 obf: bootstrap.cbn.k
    static readonly #field_5782 = 0;

    // 822 obf: bootstrap.cbn.b
    static readonly #field_5783 = 100;

    // 822 obf: bootstrap.cbn.m
    static #field_5784: Record<number, { length: number; history: unknown[] }>;

    // 822 obf: bootstrap.cbn.s
    static #field_5785: Record<number, { field_601: { getID: () => number }; next: { getID: () => number } }>;

    // 822 obf: bootstrap.cbn.o
    static readonly #field_5786 = new LinkedList();

    // 822 obf: bootstrap.cbn.j
    static #field_5787 = 0;

    private constructor() {}

    // 822 obf: bootstrap.cbn._ugf
    static method_1853(): number {
        return ChatHistory.#field_5779;
    }

    // 822 obf: bootstrap.cbn._ugh
    static method_2251(arg0: number): void {
        ChatHistory.#field_5779 = arg0;
    }

    // 822 obf: bootstrap.cbn._ugj
    static method_2252(): number {
        return ChatHistory.#field_5780;
    }

    // 822 obf: bootstrap.cbn._ugk
    static method_2253(arg0: number): void {
        ChatHistory.#field_5780 = arg0;
    }

    // 822 obf: bootstrap.cbn._ugl
    static method_2254(): number {
        return ChatHistory.#field_5787;
    }

    // 822 obf: bootstrap.cbn.d
    // 822 obf: bootstrap.cbn._bg
    static method_1(arg0: {
        // 822 obf: bootstrap._bwx
        field_1612: typeof GameStateManager;
    }): void {
        ChatHistory.#field_5778 = arg0;
        method_4707();
    }

    // 822 obf: bootstrap.cbn.a
    // 822 obf: bootstrap.cbn._car
    static method_2255(arg0?: unknown, arg1?: unknown): void {}

    // 822 obf: bootstrap.cbn.c
    // 822 obf: bootstrap.cbn._ugm
    static method_2166(arg0: unknown): void {
        method_4706(ChatType.field_1758, 0, '', '', '', arg0);
    }

    // 822 obf: bootstrap.cbn._ugn
    static readonly method_2256:
        | ((arg0: {
              getID: () => number;
              method_31: (arg0: {
                  id: number;
                  field_44: number;
                  type: number;
                  flags: number;
                  field_45: string;
                  field_46: string;
                  field_47: string;
                  field_48: unknown;
                  field_49: unknown;
                  field_50: unknown;
              }) => void;
              field_601: { getID: () => number };
              next: { getID: () => number };
          }) => void)
        | null = null;

    // 822 obf: bootstrap.cbn._ugo
    static method_1861(
        arg0: number,
        arg1: number,
        arg2: string,
        arg3: string,
        arg4: string,
        arg5: unknown,
        arg6?: unknown,
        arg7?: unknown
    ): void {
        let var1 = ChatHistory.#field_5784[arg0];
        if (var1 === undefined) {
            var1 = ChatHistory.#field_5784[arg0] = {
                history: new Array<unknown>(ChatHistory.#field_5783),
                length: 0
            };
        }
        let var2 = var1.history[ChatHistory.#field_5783 - 1];
        for (let var3 = var1.length; var3 > 0; var3--) {
            if (var3 === ChatHistory.#field_5783) {
                continue;
            }
            var1.history[var3] = var1.history[var3 - 1];
        }
        const var4 = {
            id: ChatHistory.#field_5781++,
            field_44: ChatHistory.#field_5778.field_1612.method_1681(),
            type: arg0,
            flags: arg1,
            field_45: arg2,
            field_46: arg3,
            field_47: arg4,
            field_48: arg6,
            field_49: arg7,
            field_50: arg5
        };
        if (var2 !== undefined) {
            delete ChatHistory.#field_5785[(var2 as typeof var2 & { getID: () => number }).getID()];
            (ChatHistory.#field_5786 as { unlink: (arg0: {} | null) => void }).unlink(var2);
            (
                var2 as typeof var2 & {
                    method_31: (arg0: {
                        id: number;
                        field_44: number;
                        type: number;
                        flags: number;
                        field_45: string;
                        field_46: string;
                        field_47: string;
                        field_48: unknown;
                        field_49: unknown;
                        field_50: unknown;
                    }) => void;
                }
            ).method_31(var4);
        } else {
            var2 = (class_18 as ((arg0: typeof var4) => class_18) & typeof class_18)(var4);
        }
        var1.history[0] = var2;
        ChatHistory.#field_5785[var4.id] = var2 as { field_601: { getID: () => number }; next: { getID: () => number } };
        (ChatHistory.#field_5786 as { method_478: (arg0: unknown) => void }).method_478(var2);
        if (var1.length < ChatHistory.#field_5783) {
            var1.length++;
        }
        ChatHistory.#field_5787 = var4.field_44;
        if (ChatHistory.method_2256 !== null) {
            ChatHistory.method_2256(
                var2 as {
                    getID: () => number;
                    method_31: (arg0: {
                        id: number;
                        field_44: number;
                        type: number;
                        flags: number;
                        field_45: string;
                        field_46: string;
                        field_47: string;
                        field_48: unknown;
                        field_49: unknown;
                        field_50: unknown;
                    }) => void;
                    field_601: { getID: () => number };
                    next: { getID: () => number };
                }
            );
        }
    }

    // 822 obf: bootstrap.cbn._ugq
    static method_2257(arg0: number): number {
        if (ChatHistory.#field_5784[arg0] === undefined) {
            return 0;
        } else {
            return ChatHistory.#field_5784[arg0].length;
        }
    }

    // 822 obf: bootstrap.cbn._ugs
    static method_2258(arg0: number, arg1: number): unknown {
        if (ChatHistory.#field_5784[arg0] === undefined) {
            return undefined;
        } else {
            return ChatHistory.#field_5784[arg0].history[arg1];
        }
    }

    // 822 obf: bootstrap.cbn._ugu
    static method_2259(arg0: number): { field_601: { getID: () => unknown }; next: { getID: () => unknown } } {
        return ChatHistory.#field_5785[arg0];
    }

    // 822 obf: bootstrap.cbn._ugv
    static method_2260(arg0: number): number {
        if (ChatHistory.#field_5785[arg0] === undefined) {
            return -1;
        }
        if (ChatHistory.#field_5785[arg0].field_601 === (ChatHistory.#field_5786 as { field_602: unknown }).field_602) {
            return -1;
        } else {
            return ChatHistory.#field_5785[arg0].field_601.getID();
        }
    }

    // 822 obf: bootstrap.cbn._ugw
    static method_2261(arg0: number): number {
        if (ChatHistory.#field_5785[arg0] === undefined) {
            return -1;
        }
        if (ChatHistory.#field_5785[arg0].next === (ChatHistory.#field_5786 as { field_602: unknown }).field_602) {
            return -1;
        } else {
            return ChatHistory.#field_5785[arg0].next.getID();
        }
    }

    // 822 obf: bootstrap.cbn._ugy
    static method_2262(): unknown {
        return ChatHistory.#field_5786.method_481();
    }

    // 822 obf: bootstrap.cbn._ugz
    static method_2263(): unknown {
        return ChatHistory.#field_5786.method_474();
    }

    // 822 obf: bootstrap.cbn._bkr
    static method_33(): void {
        ChatHistory.#field_5784 = {};
        ChatHistory.#field_5785 = {};
        ChatHistory.#field_5786.method_33();
        ChatHistory.#field_5781 = 0;
    }
}

// 822 obf: bootstrap.cbn.r
method_4706 = ChatHistory.method_1861;

// 822 obf: bootstrap.cbn.g
method_4707 = ChatHistory.method_33;
