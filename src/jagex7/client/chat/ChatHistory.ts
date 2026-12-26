import type { GameStateManager } from '../GameStateManager';
import { LinkedList } from '../../datastructure/LinkedList';
import { ChatType } from '../../game/shared/framework/chat/ChatType';
import { class_120 } from '../../unidentified/class_120';

// 789 obf: bootstrap.bg.g
let method_5048: (
    arg0: number,
    arg1: number,
    arg2: string,
    arg3: string,
    arg4: string,
    arg5: unknown,
    arg6?: unknown,
    arg7?: unknown
) => void;
// 789 obf: bootstrap.bg.h
let method_5049: () => void;

// 789 obf: bootstrap.bg.c
// 789 obf: bootstrap.bg
export class ChatHistory {
    // Candidate method: _tse = getPrevUID
    // Candidate method: _tsg = getNextUID
    // 789 obf: bootstrap.bg.j
    static #field_6310: {
        // 789 obf: bootstrap._bxb
        field_1482: typeof GameStateManager;
    };

    // 789 obf: bootstrap.bg.d
    static #field_6311 = 0;

    // 789 obf: bootstrap.bg.o
    static #field_6312 = 0;

    // 789 obf: bootstrap.bg.b
    static #field_6313 = 0;

    // 789 obf: bootstrap.bg.n
    static readonly #field_6314 = 0;

    // 789 obf: bootstrap.bg.a
    static readonly #field_6315 = 100;

    // 789 obf: bootstrap.bg.f
    static #field_6316: Record<number, { length: number; field_3985: unknown[] }>;

    // 789 obf: bootstrap.bg.r
    static #field_6317: Record<number, { field_728: { getID: () => number }; next: { getID: () => number } }>;

    // 789 obf: bootstrap.bg.i
    static readonly #field_6318 = new LinkedList();

    // 789 obf: bootstrap.bg.e
    static #field_6319 = 0;

    private constructor() {}

    // 789 obf: bootstrap.bg._trj
    static method_1823(): number {
        return ChatHistory.#field_6311;
    }

    // 789 obf: bootstrap.bg._trl
    static method_3725(arg0: number): void {
        ChatHistory.#field_6311 = arg0;
    }

    // 789 obf: bootstrap.bg._trm
    static method_3726(): number {
        return ChatHistory.#field_6312;
    }

    // 789 obf: bootstrap.bg._trn
    static method_3727(arg0: number): void {
        ChatHistory.#field_6312 = arg0;
    }

    // 789 obf: bootstrap.bg._tro
    static method_3542(): number {
        return ChatHistory.#field_6319;
    }

    // 789 obf: bootstrap.bg.q
    // 789 obf: bootstrap.bg._bi
    static method_27(arg0: {
        // 789 obf: bootstrap._bxb
        field_1482: typeof GameStateManager;
    }): void {
        ChatHistory.#field_6310 = arg0;
        method_5049();
    }

    // 789 obf: bootstrap.bg.m
    // 789 obf: bootstrap.bg._cav
    static method_1923(arg0?: unknown, arg1?: unknown): void {}

    // 789 obf: bootstrap.bg.k
    // 789 obf: bootstrap.bg._trq
    static method_3728(arg0: unknown): void {
        method_5048(ChatType.field_1759, 0, '', '', '', arg0);
    }

    // 789 obf: bootstrap.bg._trs
    static readonly method_3729:
        | ((arg0: {
              getID: () => number;
              method_3175: (arg0: {
                  id: number;
                  field_3522: number;
                  type: number;
                  flags: number;
                  field_3523: string;
                  field_3524: string;
                  field_3525: string;
                  field_2731: unknown;
                  field_3526: unknown;
                  field_3527: unknown;
              }) => void;
              field_728: { getID: () => number };
              next: { getID: () => number };
          }) => void)
        | null = null;

    // 789 obf: bootstrap.bg._tru
    static method_1830(
        arg0: number,
        arg1: number,
        arg2: string,
        arg3: string,
        arg4: string,
        arg5: unknown,
        arg6?: unknown,
        arg7?: unknown
    ): void {
        let var1 = ChatHistory.#field_6316[arg0];
        if (var1 === undefined) {
            var1 = ChatHistory.#field_6316[arg0] = {
                field_3985: new Array<unknown>(ChatHistory.#field_6315),
                length: 0
            };
        }
        let var2 = var1.field_3985[ChatHistory.#field_6315 - 1];
        for (let var3 = var1.length; var3 > 0; var3--) {
            if (var3 === ChatHistory.#field_6315) {
                continue;
            }
            var1.field_3985[var3] = var1.field_3985[var3 - 1];
        }
        const var4 = {
            id: ChatHistory.#field_6313++,
            field_3522: ChatHistory.#field_6310.field_1482.method_1492(),
            type: arg0,
            flags: arg1,
            field_3523: arg2,
            field_3524: arg3,
            field_3525: arg4,
            field_2731: arg6,
            field_3526: arg7,
            field_3527: arg5
        };
        if (var2 !== undefined) {
            delete ChatHistory.#field_6317[(var2 as typeof var2 & { getID: () => number }).getID()];
            (ChatHistory.#field_6318 as { unlink: (arg0: {} | null) => void }).unlink(var2);
            (
                var2 as typeof var2 & {
                    method_3175: (arg0: {
                        id: number;
                        field_3522: number;
                        type: number;
                        flags: number;
                        field_3523: string;
                        field_3524: string;
                        field_3525: string;
                        field_2731: unknown;
                        field_3526: unknown;
                        field_3527: unknown;
                    }) => void;
                }
            ).method_3175(var4);
        } else {
            var2 = (class_120 as ((arg0: typeof var4) => class_120) & typeof class_120)(var4);
        }
        var1.field_3985[0] = var2;
        ChatHistory.#field_6317[var4.id] = var2 as { field_728: { getID: () => number }; next: { getID: () => number } };
        (ChatHistory.#field_6318 as { method_580: (arg0: unknown) => void }).method_580(var2);
        if (var1.length < ChatHistory.#field_6315) {
            var1.length++;
        }
        ChatHistory.#field_6319 = var4.field_3522;
        if (ChatHistory.method_3729 !== null) {
            ChatHistory.method_3729(
                var2 as {
                    getID: () => number;
                    method_3175: (arg0: {
                        id: number;
                        field_3522: number;
                        type: number;
                        flags: number;
                        field_3523: string;
                        field_3524: string;
                        field_3525: string;
                        field_2731: unknown;
                        field_3526: unknown;
                        field_3527: unknown;
                    }) => void;
                    field_728: { getID: () => number };
                    next: { getID: () => number };
                }
            );
        }
    }

    // 789 obf: bootstrap.bg._trw
    static method_3730(arg0: number): number {
        if (ChatHistory.#field_6316[arg0] === undefined) {
            return 0;
        } else {
            return ChatHistory.#field_6316[arg0].length;
        }
    }

    // 789 obf: bootstrap.bg._tsa
    static method_3731(arg0: number, arg1: number): unknown {
        if (ChatHistory.#field_6316[arg0] === undefined) {
            return undefined;
        } else {
            return ChatHistory.#field_6316[arg0].field_3985[arg1];
        }
    }

    // 789 obf: bootstrap.bg._tsc
    static method_3732(arg0: number): { field_728: { getID: () => unknown }; next: { getID: () => unknown } } {
        return ChatHistory.#field_6317[arg0];
    }

    // 789 obf: bootstrap.bg._tse
    static method_3733(arg0: number): number {
        if (ChatHistory.#field_6317[arg0] === undefined) {
            return -1;
        }
        if (ChatHistory.#field_6317[arg0].field_728 === (ChatHistory.#field_6318 as { field_729: unknown }).field_729) {
            return -1;
        } else {
            return ChatHistory.#field_6317[arg0].field_728.getID();
        }
    }

    // 789 obf: bootstrap.bg._tsg
    static method_3734(arg0: number): number {
        if (ChatHistory.#field_6317[arg0] === undefined) {
            return -1;
        }
        if (ChatHistory.#field_6317[arg0].next === (ChatHistory.#field_6318 as { field_729: unknown }).field_729) {
            return -1;
        } else {
            return ChatHistory.#field_6317[arg0].next.getID();
        }
    }

    // 789 obf: bootstrap.bg._tsi
    static method_3735(): unknown {
        return ChatHistory.#field_6318.method_527();
    }

    // 789 obf: bootstrap.bg._tsj
    static method_3736(): unknown {
        return ChatHistory.#field_6318.method_150();
    }

    // 789 obf: bootstrap.bg._bkh
    static method_444(): void {
        ChatHistory.#field_6316 = {};
        ChatHistory.#field_6317 = {};
        ChatHistory.#field_6313 = 0;
    }
}

// 789 obf: bootstrap.bg.g
method_5048 = ChatHistory.method_1830;

// 789 obf: bootstrap.bg.h
method_5049 = ChatHistory.method_444;
