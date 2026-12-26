import type { Client } from '../../../Client';
import { LinkedList } from '../../datastructure/LinkedList';
import { ChatType } from '../../game/shared/framework/chat/ChatType';
import { class_99 } from '../../unidentified/class_99';

// 831 obf: bootstrap.bec.e
let method_4689: (
    arg0: number,
    arg1: number,
    arg2: string,
    arg3: string,
    arg4: string,
    arg5: unknown,
    arg6?: unknown,
    arg7?: unknown
) => void;
// 831 obf: bootstrap.bec.d
let method_4690: () => void;

// 831 obf: bootstrap.bec.h
// 831 obf: bootstrap.bec
export class ChatHistory {
    // Candidate method: _uqy = getPrevUID
    // Candidate method: _ura = getNextUID
    // 831 obf: bootstrap.bec.n
    static #field_5807: typeof Client;

    // 831 obf: bootstrap.bec.i
    static #field_5808 = 0;

    // 831 obf: bootstrap.bec.q
    static #field_5809 = 0;

    // 831 obf: bootstrap.bec.c
    static #field_5810 = 0;

    // 831 obf: bootstrap.bec.g
    static readonly #field_5811 = 0;

    // 831 obf: bootstrap.bec.a
    static readonly #field_5812 = 100;

    // 831 obf: bootstrap.bec.k
    static #field_5813: Record<number, { length: number; history: unknown[] }>;

    // 831 obf: bootstrap.bec.r
    static #field_5814: Record<number, { field_847: { getID: () => number }; next: { getID: () => number } }>;

    // 831 obf: bootstrap.bec.o
    static readonly #field_5815 = new LinkedList();

    private constructor() {}

    // 831 obf: bootstrap.bec._uqj
    static method_1868(): number {
        return ChatHistory.#field_5808;
    }

    // 831 obf: bootstrap.bec._uqk
    static method_2064(arg0: number): void {
        ChatHistory.#field_5808 = arg0;
    }

    // 831 obf: bootstrap.bec._uqm
    static method_2065(): number {
        return ChatHistory.#field_5809;
    }

    // 831 obf: bootstrap.bec._uqn
    static method_2066(arg0: number): void {
        ChatHistory.#field_5809 = arg0;
    }

    // 831 obf: bootstrap.bec.b
    // 831 obf: bootstrap.bec._bg
    static method_21(arg0: typeof Client): void {
        ChatHistory.#field_5807 = arg0;
        method_4690();
    }

    // 831 obf: bootstrap.bec.m
    // 831 obf: bootstrap.bec._cbr
    static method_1898(arg0?: unknown, arg1?: unknown): void {}

    // 831 obf: bootstrap.bec.j
    // 831 obf: bootstrap.bec._uqp
    static method_2067(arg0: unknown): void {
        method_4689(ChatType.field_1572, 0, '', '', '', arg0);
    }

    // 831 obf: bootstrap.bec._uqr
    static readonly method_2068:
        | ((arg0: {
              getID: () => number;
              method_2062: (arg0: {
                  id: number;
                  field_2686: unknown;
                  type: number;
                  flags: number;
                  field_2687: string;
                  field_2688: string;
                  field_2689: string;
                  field_2690: unknown;
                  field_2691: unknown;
                  field_2692: unknown;
              }) => void;
              field_847: { getID: () => number };
              next: { getID: () => number };
          }) => void)
        | null = null;

    // 831 obf: bootstrap.bec._uqt
    static method_1874(
        arg0: number,
        arg1: number,
        arg2: string,
        arg3: string,
        arg4: string,
        arg5: unknown,
        arg6?: unknown,
        arg7?: unknown
    ): void {
        let var1 = ChatHistory.#field_5813[arg0];
        if (var1 === undefined) {
            var1 = ChatHistory.#field_5813[arg0] = {
                history: new Array<unknown>(ChatHistory.#field_5812),
                length: 0
            };
        }
        let var2 = var1.history[ChatHistory.#field_5812 - 1];
        for (let var3 = var1.length; var3 > 0; var3--) {
            if (var3 === ChatHistory.#field_5812) {
                continue;
            }
            var1.history[var3] = var1.history[var3 - 1];
        }
        const var4 = {
            id: ChatHistory.#field_5810++,
            field_2686: ChatHistory.#field_5807.field_2119.method_1607(),
            type: arg0,
            flags: arg1,
            field_2687: arg2,
            field_2688: arg3,
            field_2689: arg4,
            field_2690: arg6,
            field_2691: arg7,
            field_2692: arg5
        };
        if (var2 !== undefined) {
            delete ChatHistory.#field_5814[(var2 as typeof var2 & { getID: () => number }).getID()];
            (ChatHistory.#field_5815 as { unlink: (arg0: {} | null) => void }).unlink(var2);
            (
                var2 as typeof var2 & {
                    method_2062: (arg0: {
                        id: number;
                        field_2686: unknown;
                        type: number;
                        flags: number;
                        field_2687: string;
                        field_2688: string;
                        field_2689: string;
                        field_2690: unknown;
                        field_2691: unknown;
                        field_2692: unknown;
                    }) => void;
                }
            ).method_2062(var4);
        } else {
            var2 = (class_99 as ((arg0: typeof var4) => class_99) & typeof class_99)(var4);
        }
        var1.history[0] = var2;
        ChatHistory.#field_5814[var4.id] = var2 as { field_847: { getID: () => number }; next: { getID: () => number } };
        (ChatHistory.#field_5815 as { method_151: (arg0: unknown) => void }).method_151(var2);
        if (var1.length < ChatHistory.#field_5812) {
            var1.length++;
        }
        ChatHistory.#field_5807.field_2485.method_2063();
        if (ChatHistory.method_2068 !== null) {
            ChatHistory.method_2068(
                var2 as {
                    getID: () => number;
                    method_2062: (arg0: {
                        id: number;
                        field_2686: unknown;
                        type: number;
                        flags: number;
                        field_2687: string;
                        field_2688: string;
                        field_2689: string;
                        field_2690: unknown;
                        field_2691: unknown;
                        field_2692: unknown;
                    }) => void;
                    field_847: { getID: () => number };
                    next: { getID: () => number };
                }
            );
        }
    }

    // 831 obf: bootstrap.bec._uqu
    static method_2069(arg0: number): number {
        if (ChatHistory.#field_5813[arg0] === undefined) {
            return 0;
        } else {
            return ChatHistory.#field_5813[arg0].length;
        }
    }

    // 831 obf: bootstrap.bec._uqv
    static method_2070(arg0: number, arg1: number): unknown {
        if (ChatHistory.#field_5813[arg0] === undefined) {
            return undefined;
        } else {
            return ChatHistory.#field_5813[arg0].history[arg1];
        }
    }

    // 831 obf: bootstrap.bec._uqx
    static method_2071(arg0: number): { field_847: { getID: () => unknown }; next: { getID: () => unknown } } {
        return ChatHistory.#field_5814[arg0];
    }

    // 831 obf: bootstrap.bec._uqy
    static method_2072(arg0: number): number {
        if (ChatHistory.#field_5814[arg0] === undefined) {
            return -1;
        }
        if (ChatHistory.#field_5814[arg0].field_847 === (ChatHistory.#field_5815 as { field_848: unknown }).field_848) {
            return -1;
        } else {
            return ChatHistory.#field_5814[arg0].field_847.getID();
        }
    }

    // 831 obf: bootstrap.bec._ura
    static method_2073(arg0: number): number {
        if (ChatHistory.#field_5814[arg0] === undefined) {
            return -1;
        }
        if (ChatHistory.#field_5814[arg0].next === (ChatHistory.#field_5815 as { field_848: unknown }).field_848) {
            return -1;
        } else {
            return ChatHistory.#field_5814[arg0].next.getID();
        }
    }

    // 831 obf: bootstrap.bec._urc
    static method_2074(): unknown {
        return ChatHistory.#field_5815.method_155();
    }

    // 831 obf: bootstrap.bec._ure
    static method_2075(): unknown {
        return ChatHistory.#field_5815.getFirst();
    }

    // 831 obf: bootstrap.bec._bfn
    static method_154(): void {
        ChatHistory.#field_5813 = {};
        ChatHistory.#field_5814 = {};
        ChatHistory.#field_5815.method_154();
        ChatHistory.#field_5810 = 0;
    }
}

// 831 obf: bootstrap.bec.e
method_4689 = ChatHistory.method_1874;

// 831 obf: bootstrap.bec.d
method_4690 = ChatHistory.method_154;
